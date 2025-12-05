# Discussions App - Full-Stack Parallel Development Example

A complete full-stack application (FastAPI + React) demonstrating how team members can work safely in parallel on different files while building the same API and frontend.

## 🎯 Project Overview

This project demonstrates a **parallel development workflow** where team members can work independently on different features without merge conflicts. The architecture is designed to enable:

- **Spyros** working on Posts features (backend routes + frontend pages)
- **Loukas** working on Comments features (backend routes + frontend pages)
- Both sharing common infrastructure (database, services, UI components)

## 📁 Project Structure

```
Discussions/
├── backend/                    # FastAPI backend
│   ├── main.py                 # Main FastAPI app (imports all routes)
│   ├── database/               # Database-related code (shared)
│   │   ├── __init__.py
│   │   ├── database.py        # Database setup and session management
│   │   ├── models.py          # SQLAlchemy models (coordinate changes!)
│   │   └── schemas.py         # Pydantic schemas
│   ├── services/              # Business logic and CRUD operations
│   │   ├── crud_stuff.py      # Database CRUD operations (shared)
│   │   └── buisness_logic.py  # Business logic validation (shared)
│   └── routes/                # API routes (team members work here independently)
│       ├── spyros_routes.py   # Spyros' domain: Posts API
│       └── loukas_routes.py   # Loukas' domain: Comments API
│
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── pages/         # Page components (team members work here independently)
│   │   │   │   ├── page_1.jsx # Posts page (Spyros' domain)
│   │   │   │   └── page_2.jsx # Post detail with comments (Loukas' domain)
│   │   │   └── ui/            # Reusable UI components (shared)
│   │   │       ├── Button.jsx
│   │   │       ├── Card.jsx
│   │   │       ├── Input.jsx
│   │   │       └── Loading.jsx
│   │   ├── services/          # API service functions
│   │   │   ├── posts_api.js   # Posts API (Spyros' domain) - matches backend/routes/spyros_routes.py
│   │   │   ├── comments_api.js # Comments API (Loukas' domain) - matches backend/routes/loukas_routes.py
│   │   │   └── index.js       # Re-exports for convenience
│   │   ├── App.jsx            # Main app with routing
│   │   └── main.jsx            # Entry point
│   ├── dist/                   # Production build output (gitignored)
│   ├── vite.config.js          # Vite configuration with API proxy
│   ├── package.json
│   ├── server.js               # Express server for production (optional)
│   ├── serve.py                # Python HTTP server (optional)
│   └── nginx.conf              # Nginx configuration (optional)
│
├── .gitignore                  # Comprehensive gitignore for Python + Node.js
├── .gitattributes              # Line ending normalization
└── README.md                   # This file
```

## 🏗️ Architecture Decisions

### Backend Architecture

#### 1. **Separate Route Files** (Parallel Development)
- **`routes/spyros_routes.py`**: All Posts endpoints (`/api/posts/*`)
- **`routes/loukas_routes.py`**: All Comments endpoints (`/api/comments/*`)
- Each team member owns their route file completely
- Routes are combined in `main.py` with `/api` prefix

#### 2. **Shared Services Layer**
- **`services/crud_stuff.py`**: Reusable CRUD operations for both Posts and Comments
- **`services/buisness_logic.py`**: Business logic validation (e.g., checking if post exists before creating comment)
- Both team members use these shared services

#### 3. **Database Organization**
- **`database/`** directory contains all database-related code:
  - `database.py`: SQLAlchemy setup and session management
  - `models.py`: SQLAlchemy models (Post, Comment)
  - `schemas.py`: Pydantic schemas for request/response validation
- Team members coordinate changes to shared database files

### Frontend Architecture

#### 1. **1:1 Correspondence with Backend Routes**
- **`services/posts_api.js`** ↔ `backend/routes/spyros_routes.py`
- **`services/comments_api.js`** ↔ `backend/routes/loukas_routes.py`
- Each API service file matches exactly one backend route file
- Enables parallel development: Spyros updates `posts_api.js` and `spyros_routes.py` independently

#### 2. **Separate Page Components**
- **`components/pages/page_1.jsx`**: Posts list page (Spyros' domain)
- **`components/pages/page_2.jsx`**: Post detail page with comments (Loukas' domain)
- Each team member can work on their page without conflicts

#### 3. **Shared UI Components**
- **`components/ui/`**: Reusable components (Button, Card, Input, Loading)
- Used by both team members
- Changes require coordination

#### 4. **Clear URL Structure**
- `/posts` - Posts list page
- `/posts/:postId` - Individual post detail page
- Root (`/`) redirects to `/posts`
- All routes are semantic and RESTful

## 🚀 Setup & Development

### Prerequisites

- **Python 3.8+**
- **Node.js 16+** and npm
- **Git** (for version control)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the development server:**
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at:
   - **API**: http://localhost:8000
   - **Interactive docs**: http://localhost:8000/docs
   - **Alternative docs**: http://localhost:8000/redoc

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

   The frontend will be available at http://localhost:3000

### Running Both Together

**Terminal 1 (Backend):**
```bash
cd backend
uvicorn main:app --reload
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then visit http://localhost:3000 to see the full-stack application!

## 📡 API Endpoints

### Posts API (Spyros' domain)
- `GET /api/posts/` - List all posts (with pagination: `?skip=0&limit=100`)
- `GET /api/posts/{post_id}` - Get a single post with its comments
- `POST /api/posts/` - Create a new post
- `PUT /api/posts/{post_id}?author={author}` - Update a post (only by author)
- `DELETE /api/posts/{post_id}?author={author}` - Delete a post (only by author)

### Comments API (Loukas' domain)
- `GET /api/comments/` - List all comments (with pagination)
- `GET /api/comments/post/{post_id}` - Get all comments for a specific post
- `GET /api/comments/{comment_id}` - Get a single comment
- `POST /api/comments/` - Create a new comment
- `DELETE /api/comments/{comment_id}?author={author}` - Delete a comment (only by author)

## 🔄 How Parallel Development Works

### ✅ Safe to Work Independently:

**Backend:**
- **Spyros** works on `backend/routes/spyros_routes.py` (Posts endpoints)
- **Loukas** works on `backend/routes/loukas_routes.py` (Comments endpoints)
- Both can work simultaneously without merge conflicts!

**Frontend:**
- **Spyros** works on:
  - `frontend/src/services/posts_api.js` (Posts API calls)
  - `frontend/src/components/pages/page_1.jsx` (Posts page)
- **Loukas** works on:
  - `frontend/src/services/comments_api.js` (Comments API calls)
  - `frontend/src/components/pages/page_2.jsx` (Post detail/comments page)
- Both can work simultaneously without conflicts!

### ⚠️ Coordinate Changes:

**Backend:**
- `database/models.py` - When adding new models
- `database/schemas.py` - When adding new schemas
- `services/crud_stuff.py` - When adding new CRUD functions
- `services/buisness_logic.py` - When adding business rules
- `main.py` - When adding new routers or middleware

**Frontend:**
- `components/ui/*` - When adding/modifying shared UI components
- `App.jsx` - When adding new routes
- `vite.config.js` - When changing build configuration

## 🗄️ Database

The API uses **SQLite** (`discussions.db`) which is created automatically on first run. The database is initialized when the FastAPI app starts.

**Database Schema:**
- **Posts** table: `id`, `title`, `content`, `author`, `created_at`
- **Comments** table: `id`, `content`, `author`, `post_id`, `created_at`
- Relationship: Comments belong to Posts (foreign key)

## 🚢 Production Deployment

### Production Server Options

We've discussed and prepared several production server options:

#### 🥇 **1. Nginx (Most Recommended)**

**Best for:** Production deployments, high traffic, enterprise applications

**Why Nginx:**
- ✅ High performance and low memory footprint
- ✅ Built-in caching and compression
- ✅ Excellent for serving static files
- ✅ Can proxy API requests
- ✅ Industry standard for production

**Setup:**
1. Build your app: `cd frontend && npm run build`
2. Copy `dist` folder to server
3. Configure Nginx using `frontend/nginx.conf` as reference
4. Restart Nginx: `sudo systemctl restart nginx`

**Example Nginx Config:**
```nginx
server {
    listen 80;
    root /var/www/discussions/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api/ {
        proxy_pass http://localhost:8000/api/;
    }
}
```

#### 🥈 **2. Express/Node.js Server**

**Best for:** Node.js environments, simple deployments, Docker containers

**Why Express:**
- ✅ Easy to set up
- ✅ Good for Node.js ecosystems
- ✅ Can integrate with other Node.js services
- ✅ Works well in Docker

**Setup:**
1. Install dependencies: `cd frontend && npm install express http-proxy-middleware`
2. Build: `npm run build`
3. Run: `npm run serve` or `node server.js`

**Note:** For high-traffic production, use Nginx in front of Express or use a process manager like PM2.

#### 🥉 **3. Cloud Platforms (Vercel/Netlify)**

**Best for:** Quick deployments, CI/CD, serverless environments

**Why Cloud Platforms:**
- ✅ Zero configuration
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Easy CI/CD integration
- ✅ Free tiers available

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### 4. **FastAPI (Current Setup)**

**Best for:** When you want to serve frontend and API from the same server

**Why FastAPI:**
- ✅ Single server for frontend + API
- ✅ Python ecosystem
- ✅ Already configured in `backend/main.py`

**Setup:**
1. Build frontend: `cd frontend && npm run build`
2. Start backend: `cd backend && uvicorn main:app --reload`
3. Visit: http://localhost:8000

**Note:** For production, use Gunicorn/Uvicorn with Nginx reverse proxy:
```bash
# Install Gunicorn
pip install gunicorn

# Run with Gunicorn
gunicorn backend.main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### 5. **Python HTTP Server (Simple)**

**Best for:** Quick testing, local previews

**Setup:**
```bash
cd frontend
python serve.py
```

Serves the `dist` folder on port 3000.

### Production Checklist

- [ ] Build optimized production bundle: `npm run build`
- [ ] Test production build locally: `npm run preview` or `npm run serve`
- [ ] Enable HTTPS/SSL
- [ ] Set up proper caching headers
- [ ] Configure compression (gzip/brotli)
- [ ] Set up environment variables for API URLs
- [ ] Configure CORS properly
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Configure CDN (Cloudflare, AWS CloudFront)
- [ ] Set up CI/CD pipeline
- [ ] Use process manager (PM2 for Node.js, systemd for others)

### Environment Variables

Create `.env.production` for production-specific settings:
```env
VITE_API_URL=https://api.yourdomain.com
```

Access in code:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
```

**Important:** Never commit `.env` files with sensitive data. Use `.env.example` as a template.

## 🔧 Key Features

### Backend Features
- ✅ FastAPI with automatic API documentation
- ✅ SQLAlchemy ORM with SQLite database
- ✅ Pydantic schemas for request/response validation
- ✅ CORS middleware for frontend integration
- ✅ Business logic validation layer
- ✅ Reusable CRUD operations

### Frontend Features
- ✅ React 18 with Vite
- ✅ React Router for client-side routing
- ✅ Hot Module Replacement (HMR) in development
- ✅ API proxy configuration for development
- ✅ Reusable UI component library
- ✅ Error handling and loading states
- ✅ Responsive design

## 📝 Development Workflow Example

### Scenario: Spyros wants to add a "Like" feature to Posts

1. **Backend (Spyros' domain):**
   - Add `likes` field to `database/models.py` (coordinate with team)
   - Add like endpoint to `routes/spyros_routes.py` (independent work)
   - Add CRUD function to `services/crud_stuff.py` (shared, coordinate)

2. **Frontend (Spyros' domain):**
   - Add like function to `services/posts_api.js` (independent work)
   - Update `components/pages/page_1.jsx` to show like button (independent work)
   - Use shared `Button` component from `components/ui/` (no changes needed)

3. **No conflicts with Loukas:**
   - Loukas can continue working on Comments features
   - Both can commit and push independently
   - Merge conflicts only occur if both modify shared files (database models, UI components)

## 🧪 Testing the Application

### Create a Post
```bash
curl -X POST "http://localhost:8000/api/posts/" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "content": "This is the content",
    "author": "Spyros"
  }'
```

### Create a Comment
```bash
curl -X POST "http://localhost:8000/api/comments/" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Great post!",
    "author": "Loukas",
    "post_id": 1
  }'
```

### Get Post with Comments
```bash
curl "http://localhost:8000/api/posts/1"
```

## 🔐 Security Considerations

- **Authentication:** Currently uses simple `author` query parameter. In production, implement proper authentication (JWT, OAuth, etc.)
- **Authorization:** Business logic validates ownership before allowing updates/deletes
- **CORS:** Configured to allow requests from `http://localhost:3000` in development
- **Environment Variables:** Never commit `.env` files with secrets
- **SQL Injection:** SQLAlchemy ORM protects against SQL injection
- **Input Validation:** Pydantic schemas validate all inputs

## 📚 Key Principles for Parallel Development

### Backend:
1. **Separate Route Files**: Each team member has their own route file
2. **Shared Services**: Common CRUD and business logic in shared service files
3. **Shared Database**: Database models and schemas are shared but well-organized
4. **Clear Ownership**: Each route file has clear ownership (Spyros = Posts, Loukas = Comments)
5. **Minimal Dependencies**: Routes depend on shared services, not on each other

### Frontend:
1. **Separate Page Components**: Each team member can work on their own page component
2. **Separate API Services**: API service files match backend route files 1:1
3. **Shared UI Components**: Reusable components in `components/ui/` directory
4. **Clear Ownership**: Pages and API services can be owned by different team members
5. **Independent Development**: Team members can work on different pages without conflicts

## 🐛 Troubleshooting

### Backend Issues

**Database not found:**
- The database is created automatically on first run
- Check that `backend/database/database.py` has correct path

**Import errors:**
- Make sure you're running from the project root or backend directory
- Check that all dependencies are installed: `pip install -r requirements.txt`

**CORS errors:**
- Verify CORS middleware is configured in `main.py`
- Check that frontend URL matches `allow_origins` in CORS config

### Frontend Issues

**API calls failing:**
- Ensure backend is running on port 8000
- Check that API proxy is configured in `vite.config.js`
- Verify API endpoints use `/api` prefix

**Build errors:**
- Clear cache: `rm -rf node_modules dist && npm install`
- Check Node.js version: `node --version` (should be 16+)

**Routing not working:**
- Ensure React Router is properly configured in `App.jsx`
- Check that server is configured for SPA routing (serve `index.html` for all routes)

## 📖 Additional Resources

- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/
- **Vite Docs**: https://vitejs.dev/
- **React Router Docs**: https://reactrouter.com/
- **SQLAlchemy Docs**: https://www.sqlalchemy.org/

## 🤝 Contributing

This is an example project demonstrating parallel development workflows. When contributing:

1. Work on your assigned domain (Posts or Comments)
2. Coordinate changes to shared files (database, services, UI components)
3. Test your changes locally before committing
4. Follow the existing code structure and patterns

## 📄 License

This project is provided as an educational example. Feel free to use it as a template for your own projects.

---

**Built with ❤️ to demonstrate parallel development workflows**
