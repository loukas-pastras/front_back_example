# Production Deployment Guide

## Recommended Production Servers for Vite/React

### 🥇 **1. Nginx (Most Recommended)**

**Best for:** Production deployments, high traffic, enterprise applications

**Why Nginx:**
- ✅ High performance and low memory footprint
- ✅ Built-in caching and compression
- ✅ Excellent for serving static files
- ✅ Can proxy API requests
- ✅ Industry standard for production

**Setup:**
1. Build your app: `npm run build`
2. Copy `dist` folder to server
3. Configure Nginx (see `nginx.conf`)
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

---

### 🥈 **2. Express/Node.js Server**

**Best for:** Node.js environments, simple deployments, Docker containers

**Why Express:**
- ✅ Easy to set up
- ✅ Good for Node.js ecosystems
- ✅ Can integrate with other Node.js services
- ✅ Works well in Docker

**Setup:**
1. Install: `npm install express`
2. Build: `npm run build`
3. Run: `npm run serve` or `node server.js`

**Note:** For high-traffic production, use Nginx in front of Express or use a process manager like PM2.

---

### 🥉 **3. Cloud Platforms (Vercel/Netlify)**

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

---

### 4. **FastAPI (Current Setup)**

**Best for:** When you want to serve frontend and API from the same server

**Why FastAPI:**
- ✅ Single server for frontend + API
- ✅ Python ecosystem
- ✅ Already configured in `backend/main.py`

**Setup:**
1. Build frontend: `cd frontend && npm run build`
2. Start backend: `cd backend && uvicorn main:app --reload`
3. Visit: http://localhost:8000

**Note:** For production, use Gunicorn/Uvicorn with Nginx reverse proxy.

---

### 5. **Apache HTTP Server**

**Best for:** Traditional hosting environments, shared hosting

**Why Apache:**
- ✅ Widely available
- ✅ Good module ecosystem
- ✅ Familiar to many sysadmins

**Setup:**
1. Enable mod_rewrite
2. Configure `.htaccess` for SPA routing
3. Point DocumentRoot to `dist` folder

---

## Production Checklist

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

## Environment Variables

Create `.env.production`:
```env
VITE_API_URL=https://api.yourdomain.com
```

Access in code:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
```

## Performance Optimization

1. **Code Splitting:** Already handled by Vite
2. **Tree Shaking:** Automatic with Vite
3. **Asset Optimization:** Vite handles minification
4. **CDN:** Use CDN for static assets
5. **Caching:** Configure proper cache headers
6. **Compression:** Enable gzip/brotli

## Recommended Stack for Production

**Option A (Separate Servers):**
- Frontend: Nginx serving `dist` folder
- Backend: FastAPI with Gunicorn/Uvicorn
- Reverse Proxy: Nginx in front of backend

**Option B (Single Server):**
- FastAPI serving both frontend and API (current setup)
- Nginx as reverse proxy in front

**Option C (Cloud):**
- Frontend: Vercel/Netlify
- Backend: Railway/Render/Fly.io
- Database: Managed PostgreSQL/SQLite

