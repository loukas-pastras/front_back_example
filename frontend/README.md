# Discussions Frontend

React + Vite frontend application for the Discussions API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will be available at http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Proxy Configuration

The Vite dev server is configured to proxy API requests to the backend:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API requests from `/api/*` will be proxied to `http://localhost:8000/*`

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx          # Main App component
│   ├── App.css          # App styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

