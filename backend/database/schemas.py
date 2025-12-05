"""
Pydantic schemas for request/response validation.
Each team member can add schemas for their own features.
"""
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


# Post schemas (Spyros' domain)
class PostBase(BaseModel):
    title: str
    content: str
    author: str


class PostCreate(PostBase):
    pass


class PostResponse(PostBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class PostWithComments(PostResponse):
    comments: List['CommentResponse'] = []


# Comment schemas (Loukas' domain)
class CommentBase(BaseModel):
    content: str
    author: str


class CommentCreate(CommentBase):
    post_id: int


class CommentResponse(CommentBase):
    id: int
    post_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# Update PostWithComments to properly reference CommentResponse
PostWithComments.model_rebuild()

