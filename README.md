# Personal Project Showcase App

A responsive React application for a creative agency to present a portfolio of completed work, add new projects dynamically, and filter entries with live search.

## Features

- Landing page layout inspired by a project showcase mock-up
- Add new projects dynamically using a form
- Search portfolio projects by title or description
- Responsive design for desktop and mobile screens
- Reusable component structure for easy maintenance
- Jest + React Testing Library unit tests for core interactions

## Project Structure

- `src/App.jsx` — main application shell and state container
- `src/components/ProjectForm.jsx` — form to submit new projects
- `src/components/SearchBar.jsx` — live search input
- `src/components/ProjectList.jsx` — list container for project cards
- `src/components/ProjectCard.jsx` — individual project card layout
- `src/App.test.jsx` — test coverage for adding and searching projects

## Setup

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the URL shown in the terminal to view the app.

## Testing

Run unit tests with Jest:

```bash
npm test
```

Watch tests locally:

```bash
npm run test:watch
```

## Notes

- The app uses local state with `useState` for project data and search state.
- New projects appear immediately in the portfolio list after submission.
- Search filtering is case-insensitive and updates instantly.
- The styling is designed to be clean, modern, and responsive.
