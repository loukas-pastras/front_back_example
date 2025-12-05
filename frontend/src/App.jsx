import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import PostsPage from './components/pages/page_1';
import PostDetailPage from './components/pages/page_2';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="app-nav">
          <Link to="/posts" className="nav-logo">
            <h1>Discussions</h1>
          </Link>
          <div className="nav-links">
            <Link to="/posts">Posts</Link>
          </div>
        </nav>

        <main className="app-main">
          <Routes>
            {/* Redirect root to /posts */}
            <Route path="/" element={<Navigate to="/posts" replace />} />
            {/* Posts list page */}
            <Route path="/posts" element={<PostsPage />} />
            {/* Individual post detail page */}
            <Route path="/posts/:postId" element={<PostDetailPage />} />
            {/* Catch-all route - redirect to posts */}
            <Route path="*" element={<Navigate to="/posts" replace />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>
            Example API demonstrating parallel development workflow
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
