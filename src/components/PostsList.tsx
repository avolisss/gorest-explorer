import React, { useEffect, useState, useCallback } from 'react';
import { useApi } from '../hooks/useApi';
import { Post, PaginationMeta } from '../types';
import { PaginationComponent } from './Pagination';

interface PostsListProps {
  onPostClick: (post: Post) => void;
}

export const PostsList: React.FC<PostsListProps> = ({ onPostClick }) => {
  const { client, loading, error, execute } = useApi();
  const [posts, setPosts] = useState<Post[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    total: 0,
    pages: 0,
    page: 1,
    limit: 10,
  });

  const loadPosts = useCallback(async (page: number, perPage: number) => {
    if (!client) return;
    const result = await execute(() => client.getPosts(page, perPage));
    if (result) {
      setPosts(result.posts);
      setMeta(result.meta);
    }
  }, [client, execute]);

  useEffect(() => {
    if (client) {
      loadPosts(meta.page, meta.limit);
    }
  }, [client, loadPosts, meta.page, meta.limit]);

  const handlePageChange = (page: number) => {
    loadPosts(page, meta.limit);
  };

  const handlePerPageChange = (perPage: number) => {
    loadPosts(1, perPage);
  };

  return (
    <div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ width: '80px' }}>ID</th>
              <th>Заголовок</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={2} style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="loader-container">
                    <div className="loader"></div>
                    Загрузка постов...
                  </div>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={2} style={{ padding: '0' }}>
                  <div className="error-container" style={{ margin: '16px', borderRadius: '0' }}>
                    <span className="error-icon">!</span>
                    <div>
                      <strong>Ошибка загрузки</strong>
                      <br />
                      {error}
                    </div>
                  </div>
                </td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan={2} style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="empty-state">
                    <div className="empty-state-icon">—</div>
                    <div className="empty-state-text">Нет данных</div>
                    <div className="empty-state-hint">Попробуйте позже</div>
                  </div>
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} onClick={() => onPostClick(post)}>
                  <td className="id-cell">{post.id}</td>
                  <td>{post.title}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <PaginationComponent
        meta={meta}
        onPageChange={handlePageChange}
        onPerPageChange={handlePerPageChange}
      />
    </div>
  );
};