import React, { useEffect, useState, useCallback } from 'react';
import { useApi } from '../hooks/useApi';
import { User, PaginationMeta } from '../types';
import { PaginationComponent } from './Pagination';

interface UsersListProps {
  onUserClick: (user: User) => void;
}

export const UsersList: React.FC<UsersListProps> = ({ onUserClick }) => {
  const { client, loading, error, execute } = useApi();
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    total: 0,
    pages: 0,
    page: 1,
    limit: 10,
  });

  const loadUsers = useCallback(async (page: number, perPage: number) => {
    if (!client) return;
    const result = await execute(() => client.getUsers(page, perPage));
    if (result) {
      setUsers(result.users);
      setMeta(result.meta);
    }
  }, [client, execute]);

  useEffect(() => {
    if (client) {
      loadUsers(meta.page, meta.limit);
    }
  }, [client, loadUsers, meta.page, meta.limit]);

  const handlePageChange = (page: number) => {
    loadUsers(page, meta.limit);
  };

  const handlePerPageChange = (perPage: number) => {
    loadUsers(1, perPage);
  };

  return (
    <div>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Имя</th>
              <th>Фамилия</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="loader-container">
                    <div className="loader"></div>
                    Грузим пользователей
                  </div>
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={3} style={{ padding: '0' }}>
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
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="empty-state">
                    <div className="empty-state-icon">—</div>
                    <div className="empty-state-text">Нет данных, увы и ах</div>
                  </div>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} onClick={() => onUserClick(user)}>
                  <td>{user.name.split(' ')[0] || '—'}</td>
                  <td>{user.name.split(' ').slice(1).join(' ') || '—'}</td>
                  <td className="email-cell">{user.email}</td>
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