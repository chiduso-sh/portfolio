# Requirements

Personal portfolio for Chiduso David Arinze, a full-stack developer in Lagos. It should get a recruiter or client from "who is this?" to "let's talk" in one visit.

## Functional

| ID  | Requirement                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | Hero with name, headline, location, one-line intro and links to projects and contact.                                                                                                 |
| F2  | About, Experience and Skills sections, rendered from one typed content file (`src/content/profile.ts`).                                                                               |
| F3  | Project slider. On hover (or tap on touch screens), a project with a live site tilts flat and a screenshot of the site swings down on a string. Private projects show "Private repo". |
| F4  | Contact form validated on the server. Valid messages are stored in Postgres and emailed to the owner.                                                                                 |
| F5  | Spam protection: a honeypot field, plus at most 5 messages per hashed IP per hour.                                                                                                    |
| F6  | `/admin` inbox, reachable only by the owner's GitHub account, to read messages and mark them read.                                                                                    |

## Non-functional

- **Motion**: subtle. Respects `prefers-reduced-motion`. The 3D hero loads only on screens ≥768px with motion allowed.
- **Theme**: dark by default, light when the OS prefers it. One accent colour, defined once in `globals.css`.
- **Accessibility**: semantic landmarks, labelled form fields, and error messages linked with `aria-describedby`.
- **Privacy**: IPs are never stored raw (salted SHA-256). Notification emails are plain text, and there's no auto-reply to visitors.
- **Maintainability**: no CMS. Editing content means editing `profile.ts` and pushing. No dead code, one tool per job.

## Out of scope

Live GitHub stats, a blog, CV download, analytics.
