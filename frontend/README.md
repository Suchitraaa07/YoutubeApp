# Streamline frontend

React + Vite client for the repository's Express video API.

## Run locally

1. Copy `.env.example` to `.env` and set `VITE_API_URL` to the backend API root, including `/api/v1` (for example `http://localhost:8000/api/v1`).
2. Start the backend and configure its `CORS_ORIGIN` to the frontend origin, such as `http://localhost:5173`. Credentialed requests are required for its HTTP-only auth cookies.
3. Run `npm install` and `npm run dev` from this folder.

## API integration

The client uses the existing `/users/register`, `/users/login`, `/users/logout`, `/users/getuser`, `/videos`, and `/videos/:id` routes. Video cards and the watch page use the backend's `videos`, `videoFile`, and `thumbnail` fields; registration submits the required avatar as multipart form data and signs in after the existing registration response.

The backend's `/users/getuser` handler reads `req.user` but previously had no JWT middleware on its route. Its route now applies the existing `verifyJWT` middleware so the client can restore its HTTP-only cookie session after refresh. Search filters the fetched feed locally because no search endpoint exists.
