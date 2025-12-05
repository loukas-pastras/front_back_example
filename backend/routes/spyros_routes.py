"""
Posts API routes - Spyros' domain.
Spyros can work on this file independently without conflicts with Loukas.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database.database import get_db
from database.schemas import PostCreate, PostResponse, PostWithComments
from services.crud_stuff import (
    get_post, get_posts, create_post, update_post, delete_post
)
from services.buisness_logic import validate_post_author

router = APIRouter(prefix="/posts", tags=["posts"])


@router.get("/", response_model=List[PostResponse])
def read_posts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all posts with pagination."""
    posts = get_posts(db, skip=skip, limit=limit)
    return posts


@router.get("/{post_id}", response_model=PostWithComments)
def read_post(post_id: int, db: Session = Depends(get_db)):
    """Get a single post with its comments."""
    post = get_post(db, post_id)
    if post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} not found"
        )
    return post


@router.post("/", response_model=PostResponse, status_code=status.HTTP_201_CREATED)
def create_new_post(post: PostCreate, db: Session = Depends(get_db)):
    """Create a new post."""
    post_data = post.model_dump()
    return create_post(db, post_data)


@router.put("/{post_id}", response_model=PostResponse)
def update_existing_post(
    post_id: int, 
    post: PostCreate, 
    author: str,  # In real app, get from authentication
    db: Session = Depends(get_db)
):
    """Update an existing post (only by author)."""
    # Business logic validation
    if not validate_post_author(db, post_id, author):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own posts"
        )
    
    post_data = post.model_dump()
    updated_post = update_post(db, post_id, post_data)
    if updated_post is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} not found"
        )
    return updated_post


@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_post(
    post_id: int,
    author: str,  # In real app, get from authentication
    db: Session = Depends(get_db)
):
    """Delete a post (only by author)."""
    # Business logic validation
    if not validate_post_author(db, post_id, author):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own posts"
        )
    
    success = delete_post(db, post_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Post with id {post_id} not found"
        )

