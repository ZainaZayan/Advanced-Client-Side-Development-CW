# Status log

Read this file first, whichever account or computer you are working from. It says where the project is, what has been decided, and what comes next. Update it at the end of every work session.

## Rules

1. Study before deciding. No decision is made without a written study of the options and the evidence behind it.
2. The student makes the decisions, based on the studies in docs/
3. Work goes one step at a time, with an explanation of what was done and why.
4. The coursework brief (5COSC026W CW1, 2026/27) is the source of truth. Lecture material comes second.
5. Every session ends with an update to this log.

## Where we are

- **Stage:** 0, study. No application code exists yet.
- **Waiting on:** approval of the tools (D3, D5 to D10); the Week 08 files for D4; and Section 14 of the original brief from Blackboard, which is missing from our copy.
- **Requirements and marking checklist:** docs/02-brief-in-full.md. Check work against Part D before calling any stage finished.
- **Next step:** once the tools are approved and Section 14 has been checked, set up the project (stage 1).

## Decisions

| No. | Decision | Status | Study |
|---|---|---|---|
| D1 | Application domain | **Decided: Recipe Collection** (student, 2026-12-31) | docs/01-brief-study.md |
| D2 | Data model and JSON file | **Decided: recommended model** (student, 2026-12-31) | docs/03-data-model-study.md |
| D3 | Styling: Bootstrap or custom CSS | Studied, waiting for the student | docs/04-tools-study.md |
| D4 | Server state: service layer with hooks, TanStack Query or Zustand | Waiting for the Week 08 material | |
| D5 | Forms: useState or React Hook Form with Zod | Studied, waiting for the student | docs/04-tools-study.md |
| D6 | Token storage | Studied, waiting for the student | docs/04-tools-study.md |
| D7 | Routing strategy on GitHub Pages | Studied, waiting for the student | docs/04-tools-study.md |
| D8 | Test runner: Vitest or Jest | Studied, waiting for the student | docs/04-tools-study.md |
| D9 | Package versions | Studied, waiting for the student | docs/04-tools-study.md |
| D10 | Deployment method: gh-pages package or GitHub Actions | Studied, waiting for the student | docs/04-tools-study.md |

## Plan

| Stage | Work | Criteria |
|---|---|---|
| 0 | Study the brief, choose the domain | all |
| 1 | Set up Vite, React, TypeScript, tests and a first deployment | 1, 9, 10 |
| 2 | Types, JSON data and service layer | 1, 2 |
| 3 | Layout, routes and not-found page | 3 |
| 4 | List and detail pages with loading, error and empty states | 2, 3 |
| 5 | Login, protected routes and logout | 6, 7 |
| 6 | Create, edit and delete, with validated forms | 4, 5 |
| 7 | Search and filters, responsive and accessibility checks | 8 |
| 8 | Complete the tests and review the code | 9 |
| 9 | README, evidence PDF, reflection and submission.txt | 10 |

## Log

### 2026-12-31, session 1

- Read the whole brief and the text of the 12 lecture and tutorial files received so far.
- Wrote docs/01-brief-study.md: requirements, places where the taught material would cost marks, and a comparison of the five domains.
- Not yet received: `campus frontend.zip`, `requiredFiles.zip`, `Vitest notes.txt`, the Week 02, 03, 04, 05, 08 and 12 material, and the tutorial 03 recording. D4 should wait for the Week 08 state management files.
- No application code written.

### 2026-12-31, session 1, second part

- Studied the brief in three passes: full text, every page as an image, then a word-by-word comparison of our notes against it.
- Went through the marking scheme in five passes, each with a different question.
- Wrote docs/02-brief-in-full.md: every requirement, the full marking scheme, the analysis, and a 100/100 checklist.
- Found that our copy of the brief has no Section 14, although its front page refers to one for vivas and authenticity.
- No application code written.

### 2026-12-31, session 1, third part

- The student chose Recipe Collection (D1).
- Wrote docs/03-data-model-study.md, with a proposed recipe model for approval (D2).
- No application code written.

### 2026-12-31, session 1, fourth part

- The student approved the recommended data model (D2).
- Tested the current package versions together in a throwaway project: tests, build, base path, routes and console were all clean.
- Wrote docs/04-tools-study.md, with recommendations for D3 and D5 to D10.
- No application code written.
