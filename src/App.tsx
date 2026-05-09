import React, { useState } from 'react';
import { useApi } from './hooks/useApi';
import { TokenInput } from './components/TokenInput';
import { UsersList } from './components/UsersList';
import { PostsList } from './components/PostsList';
import { UserCard } from './components/UserCard';
import { PostCard } from './components/PostCard';
import { User, Post, ViewMode } from './types';
import './styles/global.css';
import './styles/components.css';

const App: React.FC = () => {
  const { client, setToken } = useApi();
  const [viewMode, setViewMode] = useState<ViewMode>('users');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [homeKey, setHomeKey] = useState(0);

  const handleTokenSubmit = (token: string) => {
    setToken(token);
    setSelectedUser(null);
    setSelectedPost(null);
  };

  const handleGoHome = () => {
    setToken('');
    setSelectedUser(null);
    setSelectedPost(null);
    setViewMode('users');
    setHomeKey(prev => prev + 1);
  };

  const renderContent = () => {
    // Карточка пользователя
    if (selectedUser) {
      return (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <UserCard user={selectedUser} onBack={() => setSelectedUser(null)} />
        </div>
      );
    }

    // Карточка поста
    if (selectedPost) {
      return (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <PostCard post={selectedPost} onBack={() => setSelectedPost(null)} />
        </div>
      );
    }

    // Экран ввода токена
    if (!client) {
      return (
        <div key={homeKey} style={{ animation: 'fadeIn 0.4s ease-out' }}>
          <div className="token-section">
            <TokenInput onTokenSubmit={handleTokenSubmit} />
          </div>
        </div>
      );
    }

    // Основной экран с таблицами
    return (
      <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
        <div className="mode-switcher">
          <button
            className={`mode-btn ${viewMode === 'users' ? 'active' : ''}`}
            onClick={() => setViewMode('users')}
          >
            Пользователи
          </button>
          <button
            className={`mode-btn ${viewMode === 'posts' ? 'active' : ''}`}
            onClick={() => setViewMode('posts')}
          >
            Посты
          </button>
        </div>

        {viewMode === 'users' ? (
          <UsersList onUserClick={setSelectedUser} />
        ) : (
          <PostsList onPostClick={setSelectedPost} />
        )}
      </div>
    );
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <a 
            href="/" 
            className="header-logo"
            onClick={(e) => {
              e.preventDefault();
              handleGoHome();
            }}
            title="На главную"
            style={{ cursor: 'pointer' }}
          >
            <img className="logo-img" src="8fb6ff7808fa1168cf5e14b61635c26c.jpg" alt="Logo" />
            <span className="logo-text">Тестовое</span>
          </a>
        </div>
      </header>
      <main className="app-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;