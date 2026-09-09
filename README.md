# Holo-Learn

> **Learn difficult concepts. Ask better questions. Practice with confidence.**

Holo-Learn is a lightweight, browser-based AI learning assistant built for students and hackathon demonstrations. It turns complex science and technology topics into a guided learning journey with:

- A personalized learning dashboard
- Topic-based lessons and study materials
- A multilingual Holo Tutor for English, Hindi, and Telugu
- YouTube explainers for visual learning
- Randomized practice quizzes with saved scores

## Why Holo-Learn?

Students often understand a topic faster when explanation, visual learning, and practice are connected in one place. Holo-Learn brings those steps together without requiring an installation, backend, or special hardware.

## Quick Start

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000/index.html](http://localhost:8000/index.html).

## Hackathon Demo

Open the dashboard, continue the Human Heart lesson, ask Holo Tutor a question, open the related YouTube explainer, and finish with the practice quiz. This demonstrates the complete learner flow in a few minutes.

## Product Goal

Help learners understand difficult science and technology topics through short explanations, guided study materials, interactive tutoring, and immediate practice.

## Core User Journey

1. Open the landing page.
2. Sign in through the demo authentication screen.
3. Enter the learning dashboard.
4. Continue the recommended lesson or search the concept library.
5. Open a concept lesson and review its learning goals and key takeaway.
6. Ask Holo Tutor a question in English, Hindi, or Telugu.
7. Watch a related YouTube explainer.
8. Take a randomized practice quiz.
9. Submit the quiz and save the score in the browser.

## Main Features

### AI Study Assistant

The dashboard includes Holo Tutor, a local browser-based assistant that can:

- Explain the human heart, DNA, cells, and biology topics
- Create a short study plan
- Ask a quick revision question
- Respond in English, Hindi, and Telugu
- Detect Hindi and Telugu script when language is set to Auto
- Provide a helpful fallback for unsupported questions

The current tutor is a frontend demo. It uses predefined responses and does not call an external AI API.

### Learning Dashboard

The dashboard provides:

- Personalized welcome section
- Recommended next lesson
- Course completion percentage
- Lessons explored count
- Learning streak
- Quiz accuracy
- Searchable concept cards
- Light/dark theme preference

### Concept Lessons

Each concept page contains:

- Topic description
- Learning goals
- Key takeaway
- YouTube explainer button
- Holo Tutor chat
- Study Materials link
- Practice Quiz link

Supported topic examples include:

- Cell Structure
- DNA & Genetics
- Human Brain
- Ecosystems
- Evolution
- Solar System
- Human Heart
- Periodic Table
- Electric Circuits
- Photosynthesis
- Artificial Intelligence Basics
- Quantum Computing
- Climate Change
- Mathematical Graphs

### Study Materials

`materials.html` provides a searchable and filterable resource library with Biology, STEM, and Practice categories. Each resource links to a concept lesson, quiz, or YouTube explainer search.

### Practice Quizzes

Quiz pages support:

- Topic-specific multiple-choice questions for supported quiz topics
- Randomized practice question order
- Score calculation
- Percentage result
- Encouraging result message
- Local score storage using `localStorage`

### Settings and Theme

The settings page includes demo profile, preference, and security forms. The light/dark preference is shared across pages through browser `localStorage`.

## Project Structure

This repository intentionally uses a flat static structure. Do not move files into new folders unless the implementation is deliberately migrated.

| File | Responsibility |
| --- | --- |
| `index.html` | Landing page and product introduction |
| `auth.html` | Demo login and sign-up forms |
| `dashboard.html` | Main learning dashboard and Holo Tutor chat |
| `materials.html` | Searchable study materials library |
| `concept.html` | Dynamic concept lesson page selected by `?topic=` |
| `quiz.html` | Dynamic topic quiz selected by `?topic=` |
| `settings.html` | Profile, preferences, and security settings |
| `script.js` | Shared theme, search, form, and dashboard tutor behavior |
| `stye.css` | Shared responsive visual system and page styles |
| `HumanHeart.mp4` | Existing project media asset |
| `Electric Circuits.mp4` | Existing project media asset |
| `ArtificialINtellegence.mp4` | Existing project media asset |

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome 6
- YouTube learning resources
- Browser `localStorage`
- Python static HTTP server for local development

## Run Locally

No npm installation, build step, database, or backend is required.

```powershell
python -m http.server 8000
```

Open:

```text
http://localhost:8000/index.html
```

The server must be started from the project root so all HTML, CSS, JavaScript, and media paths resolve correctly.

## Important Implementation Notes

- Keep the existing flat folder structure.
- Preserve the spelling of `stye.css` because every page currently references that filename.
- Concept pages use the `topic` query parameter, for example `concept.html?topic=human-heart`.
- Quiz pages use the same `topic` query parameter, for example `quiz.html?topic=human-heart`.
- Video buttons open YouTube search results for Khan Academy explainers; the app does not embed or host videos in the user-facing lesson flow.
- Authentication is a frontend demo and does not validate users against a server.
- Holo Tutor is currently rule-based and local; connect a secure backend before using a production AI API.
- Never expose API keys in frontend HTML or JavaScript.
- Quiz results and theme preferences are stored only in the current browser.

## Safe Extension Guide For AI Task Assistants

When making future changes:

1. Inspect the current file before editing because this is a small static project with shared page behavior.
2. Reuse existing classes, colors, buttons, and query-parameter patterns.
3. Keep changes focused and avoid introducing a framework or build system unless explicitly requested.
4. Update the relevant page and shared `stye.css` together when adding UI.
5. Validate the edited HTML, CSS, and JavaScript after changes.
6. Test the main journey: dashboard, concept page, tutor, materials, and quiz.
7. Do not remove user data or overwrite unrelated changes.

## Current Demo Status

| Area | Current implementation |
| --- | --- |
| Concept lessons | 14 topics with descriptions, goals, and takeaways |
| Tutor | Rule-based local responses in English, Hindi, and Telugu |
| Quizzes | Full quiz data for Cell Structure, DNA, Human Brain, Ecosystems, Evolution, and Human Heart |
| Other topics | Concept pages and YouTube study links with quiz fallback behavior |
| Data persistence | Theme preference and submitted scores stored in browser `localStorage` |
| Video source | YouTube search links for Khan Academy explainers |

## Demo Limitations

This is an MVP frontend prototype. It does not yet include:

- Real user accounts
- A production AI model connection
- Cloud progress synchronization
- Teacher or administrator dashboards
- Server-side quiz analytics
- Offline video downloads

## Contributors

- Mohammed Shahed Afrid Khan - Project Lead / Developer

## License

MIT License.
