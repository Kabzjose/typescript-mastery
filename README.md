# TypeScript Mastery

A static learning website for a structured TypeScript course, from foundations through advanced type patterns, backend modeling, frontend architecture, and expert-level typing.

## Project Structure

- `index.html` - Main page markup and layout containers.
- `styles.css` - Site styling, responsive layout, sidebar, lesson cards, code blocks, quizzes, and modal UI.
- `lessons.js` - Course content, lesson HTML, challenges, and quiz data.
- `app.js` - Lesson navigation, sidebar generation, quiz handling, copy buttons, and progress tracking.

## How to Run

Open `index.html` directly in a browser.

No build step is required because this is a static HTML/CSS/JavaScript site.

## Features

- Module and lesson sidebar navigation
- Dynamic lesson rendering from `lessons.js`
- Code block copy buttons
- Quiz modal for each lesson
- Local progress tracking with `localStorage`
- Responsive layout for desktop and mobile

## Editing Content

To add or update lessons, edit the `LESSONS` array in `lessons.js`.

Each lesson should include:

- `title`
- `content`
- `quiz.question`
- `quiz.options`
- `quiz.answer`
- `quiz.explanation`

The sidebar is generated automatically from the lesson data, so changes in `lessons.js` will appear in the navigation after refreshing the page.
