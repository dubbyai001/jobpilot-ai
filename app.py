import streamlit as st
import os
import json
from datetime import date

st.set_page_config(page_title="JobPilot AI", page_icon="🚀", layout="wide")

st.title("🚀 JobPilot AI")
st.subheader("Your intelligent job discovery and application assistant")
st.caption("Challenge prototype • Human-reviewed applications • Never invents candidate credentials")

st.info("Prototype mode: sample vacancies are included so reviewers can test the workflow. Connect a Gemini API key to enable AI-generated assessments and application documents.")

# Gemini is optional for a first smoke test; AI features explain how to enable it.
def gemini_generate(prompt):
    key = None
    try:
        key = st.secrets.get("GOOGLE_API_KEY")
    except Exception:
        key = os.getenv("GOOGLE_API_KEY")
    if not key:
        return None, "Gemini is not configured. Add GOOGLE_API_KEY in Streamlit app Secrets to enable live AI generation."
    try:
        from google import genai
        client = genai.Client(api_key=key)
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        return response.text, None
    except Exception as e:
        return None, f"AI request failed: {e}"

SAMPLE_JOBS = [
    {
        "id": "JP001", "title": "Operations Assistant", "company": "Lagos Digital Services",
        "location": "Lagos, Nigeria", "type": "Full-time",
        "description": "Coordinate schedules, maintain records, prepare reports, support office operations, communicate with stakeholders, and improve administrative processes. Requires organisation, written communication, spreadsheets, and 1+ year administrative experience."
    },
    {
        "id": "JP002", "title": "Junior Python Automation Developer", "company": "Workflow Labs",
        "location": "Remote, Nigeria", "type": "Full-time",
        "description": "Build Python scripts and workflow automations, integrate APIs, document processes, troubleshoot errors, and work with tools such as n8n. Requires Python fundamentals, problem solving, and interest in AI automation."
    },
    {
        "id": "JP003", "title": "Customer Success Associate", "company": "PayBridge",
        "location": "Lagos, Nigeria", "type": "Full-time",
        "description": "Support customers, resolve enquiries, maintain CRM records, explain digital products, and collaborate with product teams. Requires customer communication, empathy, organisation, and basic digital skills."
    },
    {
        "id": "JP004", "title": "Executive Assistant", "company": "Northstar Consulting",
        "location": "Hybrid, Lagos", "type": "Full-time",
        "description": "Manage calendars, prepare correspondence, coordinate meetings, handle confidential documents, track action items, and support senior leadership. Requires discretion, attention to detail, and strong administration skills."
    }
]

if "applications" not in st.session_state:
    st.session_state.applications = []

tabs = st.tabs(["1. My profile", "2. Discover jobs", "3. Create application", "4. Track applications"])

with tabs[0]:
    st.header("Build your candidate profile")
    name = st.text_input("Full name", placeholder="Your name")
    email = st.text_input("Email address", placeholder="you@example.com")
    location = st.text_input("Preferred location", value="Lagos, Nigeria")
    roles = st.text_input("Preferred job titles", placeholder="e.g. Operations Assistant, Executive Assistant")
    skills = st.text_area("Skills", placeholder="List your real skills, separated by commas")
    experience = st.text_area("Work experience", placeholder="Describe your actual roles, responsibilities and achievements.")
    education = st.text_area("Education and qualifications", placeholder="Enter your actual qualifications.")
    if st.button("Save profile", type="primary"):
        st.session_state.profile = {
            "name": name, "email": email, "location": location, "roles": roles,
            "skills": skills, "experience": experience, "education": education
        }
        st.success("Profile saved for this session.")

with tabs[1]:
    st.header("Discover and match vacancies")
    profile = st.session_state.get("profile", {})
    if not profile:
        st.warning("Complete and save your profile first. You can still inspect the sample vacancies below.")
    query = st.text_input("Filter vacancies by title, company or keyword")
    jobs = [j for j in SAMPLE_JOBS if query.lower() in (j["title"] + j["company"] + j["description"]).lower()] if query else SAMPLE_JOBS
    for job in jobs:
        with st.container(border=True):
            c1, c2 = st.columns([4, 1])
            with c1:
                st.subheader(job["title"])
                st.write(f'**{job["company"]}** · {job["location"]} · {job["type"]}')
                st.write(job["description"])
            with c2:
                if st.button("Assess match", key=f'match_{job["id"]}'):
                    if not profile:
                        st.error("Save a candidate profile first.")
                    else:
                        prompt = f"""You are a careful career matching assistant. Compare this candidate with this vacancy.
Candidate profile: {json.dumps(profile)}
Vacancy: {json.dumps(job)}
Return: estimated match percentage from 0-100; matching evidence; gaps; and practical next steps.
Do not invent qualifications or assume missing information. Clearly state uncertainty."""
                        result, err = gemini_generate(prompt)
                        if result:
                            st.session_state[f'result_{job["id"]}'] = result
                        else:
                            # Transparent keyword-based fallback for testing the interface.
                            terms = set((profile.get("skills","") + " " + profile.get("experience","") + " " + profile.get("roles","")).lower().replace(",", " ").split())
                            job_terms = set(job["description"].lower().replace(",", " ").replace(".", " ").split())
                            score = min(95, max(15, round(100 * len(terms & job_terms) / max(1, len(job_terms)) * 5)))
                            st.session_state[f'result_{job["id"]}'] = f"Demo matching estimate: {score}% (keyword-based, not an AI assessment). {err}"
            if st.session_state.get(f'result_{job["id"]}'):
                st.markdown("**Match assessment**")
                st.write(st.session_state[f'result_{job["id"]}'])

with tabs[2]:
    st.header("Generate a tailored application")
    profile = st.session_state.get("profile", {})
    selected = st.selectbox("Choose a vacancy", SAMPLE_JOBS, format_func=lambda j: f'{j["title"]} — {j["company"]}')
    if st.button("Generate CV summary and cover letter", type="primary"):
        if not profile:
            st.error("Save your candidate profile first.")
        else:
            prompt = f"""Create a truthful job application pack for this candidate and vacancy.
Candidate profile: {json.dumps(profile)}
Vacancy: {json.dumps(selected)}
Produce: (1) a concise tailored professional CV summary and relevant skills section, (2) a tailored cover letter.
Strict rules: use only facts present in the profile; do not invent employers, dates, degrees, achievements, metrics, or skills. Mark missing information as [ADD DETAILS]."""
            result, err = gemini_generate(prompt)
            if result:
                st.session_state.generated = result
                st.success("Application pack generated.")
            else:
                st.warning(err)
                st.write("Add your Google Gemini API key in Streamlit Secrets to generate tailored documents.")
    if st.session_state.get("generated"):
        st.markdown(st.session_state.generated)
        st.download_button("Download application pack", st.session_state.generated, file_name="jobpilot_application_pack.txt")
    if st.button("Add selected vacancy to tracker"):
        st.session_state.applications.append({
            "date_added": str(date.today()), "title": selected["title"],
            "company": selected["company"], "status": "To review"
        })
        st.success("Vacancy added to your application tracker.")

with tabs[3]:
    st.header("Application tracker")
    if st.session_state.applications:
        for i, item in enumerate(st.session_state.applications):
            with st.container(border=True):
                st.write(f'**{item["title"]}** — {item["company"]}')
                st.caption(f'Added {item["date_added"]}')
                statuses = ["To review", "Applied", "Interview", "Offer", "Rejected", "Withdrawn"]
                current = statuses.index(item["status"]) if item["status"] in statuses else 0
                st.session_state.applications[i]["status"] = st.selectbox(
                    "Status", statuses, index=current, key=f"status_{i}"
                )
    else:
        st.write("No applications tracked yet. Add a vacancy from the Create application tab.")
    st.caption("Tracker data is stored in the current app session in this prototype. Persistent accounts and database storage are planned for a later version.")

with st.sidebar:
    st.header("About this prototype")
    st.write("JobPilot AI helps candidates discover relevant roles, assess fit, prepare truthful application documents and track progress.")
    st.write("**Current demo scope**")
    st.write("- Sample job listings")
    st.write("- Candidate profile")
    st.write("- Matching workflow")
    st.write("- AI document generation when Gemini is configured")
    st.write("- Application tracker")
    st.warning("This is an early prototype, not a live job board. Sample vacancies are illustrative and must not be treated as active openings.")
