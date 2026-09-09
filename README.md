# Holo-Learn

Holo-Learn is a browser-based immersive learning platform for exploring science and technology concepts through focused lessons, study materials, quizzes, and an AI-style tutor.

## Features

- Learner dashboard with progress, streak, quiz accuracy, and recommended lessons
- Concept library for biology, physics, space science, mathematics, and AI
- Study Materials page with search and topic filters
- Concept lesson guides with learning goals and key takeaways
- YouTube-based explainer video links for every concept
- Multilingual tutor responses in English, Hindi, and Telugu
- Interactive tutor chat with study plans, explanations, and quiz prompts
- Personalized practice quiz generation with randomized questions
- Saved quiz scores using browser local storage
- Light/dark theme support
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome icons
- YouTube learning resources

## Run Locally

This is a static frontend project. No package installation or backend is required.

1. Open a terminal in the project folder.
2. Start a local server:

   ```powershell
   python -m http.server 8000
   ```

3. Open [http://localhost:8000/index.html](http://localhost:8000/index.html).

## Main Pages

- `index.html` - Landing page
- `auth.html` - Login and sign-up demo
- `dashboard.html` - Learning dashboard and tutor chat
- `materials.html` - Searchable study materials library
- `concept.html?topic=human-heart` - Concept lesson view
- `quiz.html?topic=human-heart` - Practice quiz
- `settings.html` - Profile and preference settings

## Demo Flow

1. Open the landing page.
2. Select **Login** or **Sign Up**.
3. Open the dashboard.
4. Continue the recommended Human Heart lesson.
5. Use the tutor to ask a question in English, Hindi, or Telugu.
6. Open the study materials or take the personalized quiz.
7. Submit the quiz to save the score locally.

## Notes

- The app is a frontend demo and uses local browser storage for theme preferences and quiz results.
- Video lessons open YouTube search results for Khan Academy explainers.
- The project does not currently include a production backend, database, or external AI API.

## Contributors

- Mohammed Shahed Afrid Khan - Project Lead / Developer

## License

MIT License.
