"""
CRUD operations for database models.
This file contains reusable database operations that both Spyros and Loukas can use.
"""
from sqlalchemy.orm import Session
from typing import List, Optional
from database.models import Post, Comment


# Post CRUD operations (used by Spyros)
def get_post(db: Session, post_id: int) -> Optional[Post]:
    """Get a single post by ID."""
    return db.query(Post).filter(Post.id == post_id).first()


def get_posts(db: Session, skip: int = 0, limit: int = 100) -> List[Post]:
    """Get all posts with pagination."""
    return db.query(Post).offset(skip).limit(limit).all()


def create_post(db: Session, post_data: dict) -> Post:
    """Create a new post."""
    db_post = Post(**post_data)
    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post


def update_post(db: Session, post_id: int, post_data: dict) -> Optional[Post]:
    """Update an existing post."""
    db_post = get_post(db, post_id)
    if db_post:
        for key, value in post_data.items():
            setattr(db_post, key, value)
        db.commit()
        db.refresh(db_post)
    return db_post


def delete_post(db: Session, post_id: int) -> bool:
    """Delete a post."""
    db_post = get_post(db, post_id)
    if db_post:
        db.delete(db_post)
        db.commit()
        return True
    return False


# Comment CRUD operations (used by Loukas)
def get_comment(db: Session, comment_id: int) -> Optional[Comment]:
    """Get a single comment by ID."""
    return db.query(Comment).filter(Comment.id == comment_id).first()


def get_comments_by_post(db: Session, post_id: int) -> List[Comment]:
    """Get all comments for a specific post."""
    return db.query(Comment).filter(Comment.post_id == post_id).all()


def get_all_comments(db: Session, skip: int = 0, limit: int = 100) -> List[Comment]:
    """Get all comments with pagination."""
    return db.query(Comment).offset(skip).limit(limit).all()


def create_comment(db: Session, comment_data: dict) -> Comment:
    """Create a new comment."""
    db_comment = Comment(**comment_data)
    db.add(db_comment)
    db.commit()
    db.refresh(db_comment)
    return db_comment


def delete_comment(db: Session, comment_id: int) -> bool:
    """Delete a comment."""
    db_comment = get_comment(db, comment_id)
    if db_comment:
        db.delete(db_comment)
        db.commit()
        return True
    return False
