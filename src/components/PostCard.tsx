import React, { useEffect, useState } from 'react';
import { Post, Comment } from '../types';
import { useApi } from '../hooks/useApi';

interface PostCardProps {
  post: Post;
  onBack: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onBack }) => {
  const { client, execute } = useApi();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadComments = async () => {
      if (!client) return;
      setLoading(true);
      const result = await execute(() => client.getPostComments(post.id));
      if (result) {
        setComments(result);
      }
      setLoading(false);
    };
    loadComments();
  }, [post.id, client, execute]);

  const getInitials = (name: string) => {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        ← Назад к списку
      </button>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">{post.title}</h2>
          <span style={{ color: '#666', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
            ID: {post.id}
          </span>
        </div>
        
        <div className="post-content-block">
          <div className="post-content-label">Содержание</div>
          <div className="post-content-text">{post.body}</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Комментарии</h3>
          <span style={{ color: '#666', fontSize: '13px' }}>
            {comments.length}
          </span>
        </div>
        
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
            Загрузка комментариев...
          </div>
        ) : comments.length > 0 ? (
          <div className="comments-section">
            {comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <div className="comment-header">
                  <div className="comment-avatar">
                    {getInitials(comment.name)}
                  </div>
                  <div>
                    <div className="comment-name">{comment.name}</div>
                    <div className="comment-email">{comment.email}</div>
                  </div>
                </div>
                <div className="comment-body">{comment.body}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state" style={{ padding: '32px' }}>
            <div className="empty-state-text">Комментариев пока нет Sad...</div>
          </div>
        )}
      </div>
    </div>
  );
};