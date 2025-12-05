"""
Business logic layer - contains validation and business rules.
Team members can add their own business logic functions here.
"""
from sqlalchemy.orm import Session
from typing import Optional
from database.models import Post, Comment
from services.crud_stuff import get_post, get_comment


def validate_post_exists(db: Session, post_id: int) -> Optional[Post]:
    """
    Business logic: Validate that a post exists.
    Used by Loukas when creating comments.
    """
    post = get_post(db, post_id)
    if not post:
        raise ValueError(f"Post with id {post_id} does not exist")
    return post


def validate_comment_author(db: Session, comment_id: int, author: str) -> bool:
    """
    Business logic: Validate that a user is the author of a comment.
    Used for authorization checks.
    """
    comment = get_comment(db, comment_id)
    if not comment:
        raise ValueError(f"Comment with id {comment_id} does not exist")
    return comment.author == author


def validate_post_author(db: Session, post_id: int, author: str) -> bool:
    """
    Business logic: Validate that a user is the author of a post.
    Used for authorization checks.
    """
    post = get_post(db, post_id)
    if not post:
        raise ValueError(f"Post with id {post_id} does not exist")
    return post.author == author

