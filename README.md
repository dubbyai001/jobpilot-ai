# JobPilot AI

A Streamlit prototype for AI-assisted job discovery, matching, truthful CV/cover-letter drafting, and application tracking.

## Run locally
```bash
pip install -r requirements.txt
streamlit run app.py
```

## Enable Gemini
Set `GOOGLE_API_KEY` as an environment variable, or add this to `.streamlit/secrets.toml`:
```toml
GOOGLE_API_KEY = "your-api-key"
```
Never commit API keys or secrets to GitHub.

## Deploy
1. Create a GitHub repository named `jobpilot-ai`.
2. Upload `app.py`, `requirements.txt`, and `README.md`.
3. In Streamlit Community Cloud, create an app from that repository.
4. Set the main file path to `app.py`.
5. Add `GOOGLE_API_KEY` under the app's Secrets settings if you want live Gemini generation.
6. Deploy and test the public URL.

## Important
The included vacancies are illustrative demo data, not live job openings. The matching fallback is explicitly labelled as keyword-based. The app does not submit job applications automatically.
