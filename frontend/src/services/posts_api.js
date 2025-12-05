/**
 * Posts API service - Spyros' domain
 * Corresponds to backend/routes/spyros_routes.py
 * Spyros can work on this file independently without conflicts with Loukas.
 */

const API_BASE_URL = '/api';

/**
 * Posts API - Spyros' domain
 */
export const postsAPI = {
  // Get all posts
  getAll: async (skip = 0, limit = 100) => {
    const response = await fetch(`${API_BASE_URL}/posts/?skip=${skip}&limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }
    return response.json();
  },

  // Get a single post with comments
  getById: async (postId) => {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch post');
    }
    return response.json();
  },

  // Create a new post
  create: async (postData) => {
    const response = await fetch(`${API_BASE_URL}/posts/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to create post');
    }
    return response.json();
  },

  // Update a post
  update: async (postId, postData, author) => {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}?author=${encodeURIComponent(author)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(postData),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to update post');
    }
    return response.json();
  },

  // Delete a post
  delete: async (postId, author) => {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}?author=${encodeURIComponent(author)}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to delete post');
    }
  },
};

