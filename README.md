# Quick Notes

A responsive, single-page note-taking application built with Node.js, Express, HTML, CSS and vanilla JavaScript. Notes are created, listed and deleted through a REST API and saved in a local JSON file.

**Live app:** Add your deployed Render URL here after deployment.

**Built for:** Workora Full Stack Development — Task 1: Quick Note Application.

## Features

- Create notes with a 500-character limit.
- View saved notes, newest first.
- Delete notes.
- Update the page asynchronously with `fetch()` without a reload.
- Validate empty and oversized notes on the server.
- Display user-entered text safely using `textContent`.
- Responsive layout for desktop and mobile screens.

## Tech stack

- Frontend: HTML5, CSS3, vanilla JavaScript
- Backend: Node.js and Express 5
- Storage: JSON file (`data/notes.json`)
- Testing: included API checker (`check-api.mjs`)

## Run locally

1. Install Node.js 22 or newer.
2. Open a terminal in this project folder.
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
5. Visit `http://localhost:3000`.

## API routes

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/notes` | List notes, newest first | `200` with JSON array |
| POST | `/api/notes` | Create a note; JSON body: `{ "text": "Your note" }` | `201` with created note |
| DELETE | `/api/notes/:id` | Delete a note by ID | `204` with no body |

Invalid note text returns `400` with an `{ "error": "..." }` response. Deleting an unknown ID returns `404`.

## Test the API

With the server running in one terminal, open another terminal in this folder and run:

```bash
npm run check
```

To check a deployed application:

```bash
node check-api.mjs https://YOUR-APP-NAME.onrender.com
```

## Deployment on Render

- Push this project folder to a public GitHub repository.
- In Render, create a **New Web Service** and connect the repository.
- Set **Root Directory** to the project folder if the repository contains other folders; otherwise leave it blank.
- Set **Build Command** to `npm install`.
- Set **Start Command** to `npm start`.
- Choose the free instance if available, then deploy.
- Add the final Render URL above and run the live API checker.

## Storage note

This practice version uses a local JSON file. The file is suitable for learning and local testing, but files on many free hosting instances may be temporary and can be cleared on restarts or redeploys. Use a persistent database or disk for production data.

## What I learned

This project helped me understand how a browser sends asynchronous requests to an Express REST API, how the server validates and stores data, and how HTTP status codes communicate success or errors. I also practised responsive CSS, safe DOM updates and API testing.
