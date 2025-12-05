/**
 * Post Detail Page - Shows post with comments
 * Demonstrates integration of Spyros' (Posts) and Loukas' (Comments) work
 */
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { postsAPI } from '../../services/posts_api';
import { commentsAPI } from '../../services/comments_api';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Loading from '../ui/Loading';
import './page_2.css';

function PostDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [commentData, setCommentData] = useState({
    content: '',
    author: '',
  });

  useEffect(() => {
    loadPost();
    loadComments();
  }, [postId]);

  const loadPost = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await postsAPI.getById(postId);
      setPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      const data = await commentsAPI.getByPostId(postId);
      setComments(data);
    } catch (err) {
      console.error('Failed to load comments:', err);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentData.content || !commentData.author) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setError(null);
      await commentsAPI.create({
        ...commentData,
        post_id: parseInt(postId),
      });
      setCommentData({ content: '', author: '' });
      setShowCommentForm(false);
      loadComments(); // Reload comments after creation
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCommentDelete = async (commentId, author) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await commentsAPI.delete(commentId, author);
      loadComments(); // Reload comments after deletion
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
    return <Loading message="Loading post..." />;
  }

  if (error && !post) {
    return (
      <div className="post-detail-page">
        <div className="error-message">{error}</div>
        <Button onClick={() => navigate('/posts')}>Back to Posts</Button>
      </div>
    );
  }

  return (
    <div className="post-detail-page">
      <Button variant="secondary" onClick={() => navigate('/posts')}>
        ← Back to Posts
      </Button>

      {error && <div className="error-message">{error}</div>}

      {post && (
        <>
          <Card className="post-detail-card">
            <div className="post-header">
              <h1 className="post-title">{post.title}</h1>
              <span className="post-date">{formatDate(post.created_at)}</span>
            </div>
            <div className="post-author">By {post.author}</div>
            <div className="post-content">{post.content}</div>
          </Card>

          <div className="comments-section">
            <div className="comments-header">
              <h2>Comments ({comments.length})</h2>
              <Button onClick={() => setShowCommentForm(!showCommentForm)}>
                {showCommentForm ? 'Cancel' : 'Add Comment'}
              </Button>
            </div>

            {showCommentForm && (
              <Card className="comment-form-card">
                <h3>New Comment</h3>
                <form onSubmit={handleCommentSubmit}>
                  <Input
                    label="Your Name"
                    type="text"
                    value={commentData.author}
                    onChange={(e) =>
                      setCommentData({ ...commentData, author: e.target.value })
                    }
                    placeholder="Your name"
                    required
                  />
                  <div className="input-group">
                    <label className="input-label">Comment</label>
                    <textarea
                      className="input"
                      value={commentData.content}
                      onChange={(e) =>
                        setCommentData({ ...commentData, content: e.target.value })
                      }
                      placeholder="Write your comment here..."
                      rows="4"
                      required
                    />
                  </div>
                  <div className="form-actions">
                    <Button type="submit">Post Comment</Button>
                  </div>
                </form>
              </Card>
            )}

            <div className="comments-list">
              {comments.length === 0 ? (
                <Card>
                  <p>No comments yet. Be the first to comment!</p>
                </Card>
              ) : (
                comments.map((comment) => (
                  <Card key={comment.id} className="comment-card">
                    <div className="comment-header">
                      <span className="comment-author">{comment.author}</span>
                      <span className="comment-date">
                        {formatDate(comment.created_at)}
                      </span>
                    </div>
                    <div className="comment-content">{comment.content}</div>
                    <div className="comment-footer">
                      <Button
                        variant="danger"
                        onClick={() =>
                          handleCommentDelete(comment.id, comment.author)
                        }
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
        </>
      )}
    </div>
  );
}

export default PostDetailPage;

