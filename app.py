
import streamlit as st
import os
import json
import requests
from datetime import date, datetime

st.set_page_config(
    page_title="JobPilot AI",
    page_icon="🚀",
    layout="wide"
)

# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

st.title("🚀 JobPilot AI")
st.subheader("Your intelligent job discovery and application assistant")

st.caption(
    "Helping job seekers discover opportunities, "
    "present their skills and prepare stronger applications."
)

def get_secret(name, default=None):
    try:
        return st.secrets.get(name, default)
    except Exception:
        return os.getenv(name, default)


def gemini_generate(prompt):
    key = get_secret("GOOGLE_API_KEY")

    if not key:
        return None, "Gemini is not configured. Add GOOGLE_API_KEY in Streamlit Secrets."

    try:
        from google import genai

        client = genai.Client(api_key=key)
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        return response.text, None

    except Exception as error:
        return None, f"AI request failed: {error}"


def register_candidate(candidate):
    endpoint = get_secret("JOBPILOT_SHEETS_URL")
    token = get_secret("JOBPILOT_SHEETS_TOKEN")

    if not endpoint or not token:
        return False, "Registration connection is not configured."

    payload = {
        "token": token,
        "full_name": candidate["name"],
        "email": candidate["email"],
        "whatsapp": candidate["whatsapp"],
        "country": candidate["country"],
        "preferred_jobs": candidate["roles"],
        "skills": candidate["skills"],
        "experience": candidate["experience"],
        "education": candidate["education"],
        "cv_link": candidate["cv_link"],
        "consent": "Yes"
    }

    try:
        response = requests.post(
            endpoint,
            json=payload,
            timeout=30
        )
        response.raise_for_status()

        result = response.json()

        if result.get("success"):
            return True, "Your registration has been received successfully."

        return False, result.get("error", "Registration was not accepted.")

    except Exception as error:
        return False, f"Registration failed: {error}"


# --------------------------------------------------
# SESSION DATA
# --------------------------------------------------

if "applications" not in st.session_state:
    st.session_state.applications = []

if "profile" not in st.session_state:
    st.session_state.profile = {}

# --------------------------------------------------
# SAMPLE VACANCIES
# --------------------------------------------------

SAMPLE_JOBS = [
    {
        "id": "JP001",
        "title": "Operations Assistant",
        "company": "Lagos Digital Services",
        "location": "Lagos, Nigeria",
        "type": "Full-time",
        "description": (
            "Coordinate schedules, maintain records, prepare reports, "
            "support office operations, communicate with stakeholders, "
            "and improve administrative processes. Requires organisation, "
            "written communication, spreadsheets, and administrative experience."
        )
    },
    {
        "id": "JP002",
        "title": "Junior Python Automation Developer",
        "company": "Workflow Labs",
        "location": "Remote, Nigeria",
        "type": "Full-time",
        "description": (
            "Build Python scripts and workflow automations, integrate APIs, "
            "document processes, troubleshoot errors, and work with tools "
            "such as n8n. Requires Python fundamentals and problem solving."
        )
    },
    {
        "id": "JP003",
        "title": "Customer Success Associate",
        "company": "PayBridge",
        "location": "Lagos, Nigeria",
        "type": "Full-time",
        "description": (
            "Support customers, resolve enquiries, maintain CRM records, "
            "explain digital products, and collaborate with product teams. "
            "Requires customer communication, empathy and organisation."
        )
    },
    {
        "id": "JP004",
        "title": "Executive Assistant",
        "company": "Northstar Consulting",
        "location": "Hybrid, Lagos",
        "type": "Full-time",
        "description": (
            "Manage calendars, prepare correspondence, coordinate meetings, "
            "handle confidential documents, track action items, and support "
            "senior leadership."
        )
    }
]

# --------------------------------------------------
# MAIN NAVIGATION
# --------------------------------------------------

tabs = st.tabs([
    "1. Candidate registration",
    "2. Discover jobs",
    "3. Create application",
    "4. Track applications"
])

# --------------------------------------------------
# 1. CANDIDATE REGISTRATION
# --------------------------------------------------

with tabs[0]:
    st.header("Candidate registration")

    st.write(
        "Create your JobPilot candidate profile to help us understand "
        "your skills, experience and career interests."
    )

    with st.form("candidate_registration_form"):

        name = st.text_input("Full name *")
        email = st.text_input("Email address *")
        whatsapp = st.text_input(
            "WhatsApp number *",
            placeholder="+2348012345678"
        )

        country = st.text_input(
            "Country of residence *",
            value="Nigeria"
        )

        roles = st.text_input(
            "Preferred job titles *",
            placeholder="e.g. Virtual Assistant, Operations Manager"
        )

        skills = st.text_area(
            "Skills *",
            placeholder="List your actual skills."
        )

        experience = st.text_area(
            "Work experience",
            placeholder="Describe your previous roles and responsibilities."
        )

        education = st.text_area(
            "Education and qualifications",
            placeholder="Enter your actual qualifications."
        )

        cv_link = st.text_input(
            "CV link (optional)",
            placeholder="Paste a shareable Google Drive or other CV link."
        )

        consent = st.checkbox(
            "I consent to JobPilot AI collecting and using these details "
            "to support my job search and career assistance."
        )

        submitted = st.form_submit_button(
            "Submit candidate registration",
            type="primary",
            use_container_width=True
        )

    if submitted:
        if not all([
            name.strip(),
            email.strip(),
            whatsapp.strip(),
            country.strip(),
            roles.strip(),
            skills.strip()
        ]):
            st.error("Please complete all fields marked with *.")

        elif "@" not in email or "." not in email:
            st.error("Please enter a valid email address.")

        elif not consent:
            st.error("Please provide consent before submitting.")

        else:
            candidate = {
                "name": name.strip(),
                "email": email.strip(),
                "whatsapp": whatsapp.strip(),
                "country": country.strip(),
                "roles": roles.strip(),
                "skills": skills.strip(),
                "experience": experience.strip(),
                "education": education.strip(),
                "cv_link": cv_link.strip()
            }

            with st.spinner("Submitting your registration..."):
                success, message = register_candidate(candidate)

            if success:
                st.session_state.profile = {
                    "name": candidate["name"],
                    "email": candidate["email"],
                    "location": candidate["country"],
                    "roles": candidate["roles"],
                    "skills": candidate["skills"],
                    "experience": candidate["experience"],
                    "education": candidate["education"]
                }

                st.success(message)
                st.info(
                    "You can now explore the job discovery and "
                    "application preparation features."
                )
            else:
                st.error(message)


# --------------------------------------------------
# 2. DISCOVER JOBS
# --------------------------------------------------

with tabs[1]:
    st.header("Discover and match vacancies")

    profile = st.session_state.profile

    if not profile:
        st.warning(
            "Register and save your candidate profile first. "
            "You can still inspect the demonstration vacancies."
        )

    query = st.text_input(
        "Filter vacancies by title, company or keyword"
    )

    jobs = [
        job for job in SAMPLE_JOBS
        if query.lower() in (
            job["title"] + job["company"] + job["description"]
        ).lower()
    ] if query else SAMPLE_JOBS

    if not jobs:
        st.info("No matching demonstration vacancies found.")

    for job in jobs:
        with st.container(border=True):

            col1, col2 = st.columns([4, 1])

            with col1:
                st.subheader(job["title"])
                st.write(
                    f'**{job["company"]}** · '
                    f'{job["location"]} · {job["type"]}'
                )
                st.write(job["description"])

            with col2:
                if st.button(
                    "Assess match",
                    key=f'match_{job["id"]}'
                ):
                    if not profile:
                        st.error("Register a candidate profile first.")
                    else:
                        prompt = f"""
                        Compare this candidate with the vacancy.

                        Candidate:
                        {json.dumps(profile)}

                        Vacancy:
                        {json.dumps(job)}

                        Provide:
                        1. Estimated match percentage.
                        2. Matching evidence.
                        3. Skill and experience gaps.
                        4. Practical next steps.

                        Do not invent qualifications or assume
                        information that the candidate has not supplied.
                        """

                        result, error = gemini_generate(prompt)

                        if result:
                            st.session_state[f'result_{job["id"]}'] = result
                        else:
                            st.session_state[f'result_{job["id"]}'] = (
                                "AI assessment unavailable. " + str(error)
                            )

            if st.session_state.get(f'result_{job["id"]}'):
                st.markdown("**Match assessment**")
                st.write(st.session_state[f'result_{job["id"]}'])


# --------------------------------------------------
# 3. CREATE APPLICATION
# --------------------------------------------------

with tabs[2]:
    st.header("Generate a tailored application")

    profile = st.session_state.profile

    selected = st.selectbox(
        "Choose a demonstration vacancy",
        SAMPLE_JOBS,
        format_func=lambda job: (
            f'{job["title"]} — {job["company"]}'
        )
    )

    if st.button(
        "Generate CV summary and cover letter",
        type="primary"
    ):
        if not profile:
            st.error("Register a candidate profile first.")

        else:
            prompt = f"""
            Create a truthful job application pack.

            Candidate profile:
            {json.dumps(profile)}

            Vacancy:
            {json.dumps(selected)}

            Produce:
            1. A tailored professional CV summary.
            2. A relevant skills section.
            3. A tailored cover letter.

            Use only facts supplied by the candidate.
            Never invent employers, dates, degrees, achievements,
            metrics or skills. Mark missing information as [ADD DETAILS].
            """

            with st.spinner("Preparing your application documents..."):
                result, error = gemini_generate(prompt)

            if result:
                st.session_state.generated = result
                st.success("Application pack generated.")
            else:
                st.error(error)

    if st.session_state.get("generated"):
        st.markdown(st.session_state.generated)

        st.download_button(
            "Download application pack",
            st.session_state.generated,
            file_name="jobpilot_application_pack.txt"
        )

    if st.button("Add selected vacancy to tracker"):
        st.session_state.applications.append({
            "date_added": str(date.today()),
            "title": selected["title"],
            "company": selected["company"],
            "status": "To review"
        })

        st.success("Vacancy added to your application tracker.")


# --------------------------------------------------
# 4. APPLICATION TRACKER
# --------------------------------------------------

with tabs[3]:
    st.header("Application tracker")

    if st.session_state.applications:

        statuses = [
            "To review",
            "Applied",
            "Interview",
            "Offer",
            "Rejected",
            "Withdrawn"
        ]

        for index, item in enumerate(st.session_state.applications):

            with st.container(border=True):
                st.write(
                    f'**{item["title"]}** — {item["company"]}'
                )

                st.caption(f'Added {item["date_added"]}')

                current = statuses.index(item["status"])

                st.session_state.applications[index]["status"] = (
                    st.selectbox(
                        "Application status",
                        statuses,
                        index=current,
                        key=f"status_{index}"
                    )
                )

    else:
        st.write(
            "No applications tracked yet. "
            "Add a vacancy from the Create application tab."
        )

    st.caption(
        "Application tracking currently lasts for the active app session."
    )


# --------------------------------------------------
# SIDEBAR
# --------------------------------------------------

with st.sidebar:
    st.header("About JobPilot AI")

    st.write(
        "JobPilot AI helps candidates discover opportunities, "
        "assess job fit and prepare truthful application documents."
    )

    st.write("**Current features**")
    st.write("- Candidate registration")
    st.write("- Google Sheets registration storage")
    st.write("- Demonstration job listings")
    st.write("- AI-assisted job matching")
    st.write("- AI-generated application documents")
    st.write("- Application tracking")

    st.warning(
        "The displayed vacancies are illustrative demonstrations, "
        "not verified live job openings."
    )

    st.caption(
        "JobPilot AI does not submit job applications automatically."
    )
