/**
 * Comments API service - Loukas' domain
 * Corresponds to backend/routes/loukas_routes.py
 * Loukas can work on this file independently without conflicts with Spyros.
 */

const API_BASE_URL = '/api';

/**
 * Comments API - Loukas' domain
 */
export const commentsAPI = {
  // Get all comments
  getAll: async (skip = 0, limit = 100) => {
    const response = await fetch(`${API_BASE_URL}/comments/?skip=${skip}&limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to fetch comments');
    }
    return response.json();
  },

  // Get comments for a specific post
  getByPostId: async (postId) => {
    const response = await fetch(`${API_BASE_URL}/comments/post/${postId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch comments');
    }
    return response.json();
  },

  // Get a single comment
  getById: async (commentId) => {
    const response = await fetch(`${API_BASE_URL}/comments/${commentId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch comment');
    }
    return response.json();
  },

  // Create a new comment
  create: async (commentData) => {
    const response = await fetch(`${API_BASE_URL}/comments/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commentData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to create comment');
    }
    return response.json();
  },

  // Delete a comment
  delete: async (commentId, author) => {
    const response = await fetch(`${API_BASE_URL}/comments/${commentId}?author=${encodeURIComponent(author)}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to delete comment');
    }
  },
};

