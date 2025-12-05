"""
Comments API routes - Loukas' domain.
Loukas can work on this file independently without conflicts with Spyros.
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database.database import get_db
from database.schemas import CommentCreate, CommentResponse
from services.crud_stuff import (
    get_comment, get_comments_by_post, get_all_comments,
    create_comment, delete_comment
)
from services.buisness_logic import validate_post_exists, validate_comment_author

router = APIRouter(prefix="/comments", tags=["comments"])


@router.get("/", response_model=List[CommentResponse])
def read_all_comments(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all comments with pagination."""
    comments = get_all_comments(db, skip=skip, limit=limit)
    return comments


@router.get("/post/{post_id}", response_model=List[CommentResponse])
def read_comments_by_post(post_id: int, db: Session = Depends(get_db)):
    """Get all comments for a specific post."""
    # Business logic validation
    validate_post_exists(db, post_id)
    comments = get_comments_by_post(db, post_id)
    return comments


@router.get("/{comment_id}", response_model=CommentResponse)
def read_comment(comment_id: int, db: Session = Depends(get_db)):
    """Get a single comment by ID."""
    comment = get_comment(db, comment_id)
    if comment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Comment with id {comment_id} not found"
        )
    return comment


@router.post("/", response_model=CommentResponse, status_code=status.HTTP_201_CREATED)
def create_new_comment(comment: CommentCreate, db: Session = Depends(get_db)):
    """Create a new comment on a post."""
    # Business logic validation - ensure post exists
    validate_post_exists(db, comment.post_id)
    
    comment_data = comment.model_dump()
    return create_comment(db, comment_data)


@router.delete("/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_comment(
    comment_id: int,
    author: str,  # In real app, get from authentication
    db: Session = Depends(get_db)
):
    """Delete a comment (only by author)."""
    # Business logic validation
    if not validate_comment_author(db, comment_id, author):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own comments"
        )
    
    success = delete_comment(db, comment_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Comment with id {comment_id} not found"
        )

