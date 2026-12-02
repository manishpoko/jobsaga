# JobSaga — Job Sources

## Goal

Collect public job and internship listings relevant to students,
freshers, and early-career tech professionals in India.

## Initial source shortlist

| Source | Focus | Initial approach | Priority |
|---|---|---|---|
| Adzuna India | General jobs | Official API | First |
| Cutshort | Tech and startups | Public listings | High |
| Hirist | IT and tech jobs | Public listings | High |
| Instahyre | Tech and startup roles | Public listings | High |
| Internshala | Internships and fresher roles | Public listings | High |
| Naukri | Broad job market | Investigate public listings | Later |
| Foundit | Broad job market | Investigate public listings | Later |
| Unstop | Student and fresher opportunities | Public listings | Later |

## Data to collect

- Job title
- Company
- Location
- Description
- Employment type
- Experience level, if available
- Remote status, if available
- Original job URL
- Source job ID, if available
- Posted date, if available

## Implementation notes

- Start with one source and make its adapter reliable.
- Use stable source IDs where available.
- Normalize source data into a common Job format.
- Avoid duplicate listings.
- Keep the original job URL so users can apply on the source website.
- Record source-specific limitations and failures.
- If a source blocks automated access, pause and choose another approach.