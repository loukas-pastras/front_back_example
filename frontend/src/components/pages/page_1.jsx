/**
 * Posts Page - Spyros' domain
 * This page displays all posts and allows creating new ones
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../../services/posts_api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Loading from '../ui/Loading';
import './page_1.css';

function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await postsAPI.getAll();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content || !formData.author) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError(null);
      await postsAPI.create(formData);
      setFormData({ title: '', content: '', author: '' });
      setShowForm(false);
      loadPosts(); // Reload posts after creation
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (postId, author) => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await postsAPI.delete(postId, author);
      loadPosts(); // Reload posts after deletion
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return <Loading message="Loading posts..." />;
  }

  return (
    <div className="posts-page">
      <div className="posts-header">
        <h1>Discussions</h1>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'New Post'}
        </Button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <Card className="post-form-card">
          <h2>Create New Post</h2>
          <form onSubmit={handleSubmit}>
            <Input
              label="Author"
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder="Your name"
              required
            />
            <Input
              label="Title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Post title"
              required
            />
            <div className="input-group">
              <label className="input-label">Content</label>
              <textarea
                className="input"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Write your post content here..."
                rows="5"
                required
              />
            </div>
            <div className="form-actions">
              <Button type="submit">Create Post</Button>
            </div>
          </form>
        </Card>
      )}

      <div className="posts-list">
        {posts.length === 0 ? (
          <Card>
            <p>No posts yet. Be the first to create one!</p>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="post-card">
              <div className="post-header">
                <h3 className="post-title">{post.title}</h3>
                <span className="post-date">{formatDate(post.created_at)}</span>
              </div>
              <div className="post-author">By {post.author}</div>
              <div className="post-content">{post.content}</div>
              <div className="post-footer">
                <Button
                  variant="primary"
                  onClick={() => navigate(`/posts/${post.id}`)}
                >
                  View Details ({post.comments?.length || 0} comments)
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(post.id, post.author)}
                  className="btn-small"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

export default PostsPage;

