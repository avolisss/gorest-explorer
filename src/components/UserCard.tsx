import React from 'react';
import { User } from '../types';

interface UserCardProps {
  user: User;
  onBack: () => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onBack }) => {
  const getGenderEmoji = (gender: string) => {
    return gender === 'male' ? '👨' : gender === 'female' ? '👩' : '👤';
  };

  const getGenderText = (gender: string) => {
    return gender === 'male' ? 'Мужской' : gender === 'female' ? 'Женский' : gender;
  };

  const getStatusText = (status: string) => {
    return status === 'active' ? 'Активен' : status === 'inactive' ? 'Неактивен' : status;
  };

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        ← Назад к списку
      </button>
      
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="user-avatar">
              {getGenderEmoji(user.gender)}
            </div>
            <div>
              <h2 className="card-title">{user.name}</h2>
              <p style={{ color: '#999', fontSize: '13px', marginTop: '2px' }}>{user.email}</p>
            </div>
          </div>
        </div>
        
        <div className="info-grid">
          <div className="info-item">
            <div className="info-label">Имя</div>
            <div className="info-value">{user.name.split(' ')[0] || '—'}</div>
          </div>
          
          <div className="info-item">
            <div className="info-label">Фамилия</div>
            <div className="info-value">{user.name.split(' ').slice(1).join(' ') || '—'}</div>
          </div>
          
          <div className="info-item">
            <div className="info-label">Email</div>
            <div className="info-value" style={{ color: '#4a9eff' }}>{user.email}</div>
          </div>
          
          <div className="info-item">
            <div className="info-label">Пол</div>
            <div className="info-value">{getGenderText(user.gender)}</div>
          </div>
          
          <div className="info-item">
            <div className="info-label">Статус</div>
            <div>
              <span className={`status-badge ${user.status}`}>
                <span className={`status-dot ${user.status}`}></span>
                {getStatusText(user.status)}
              </span>
            </div>
          </div>
          
          <div className="info-item">
            <div className="info-label">ID</div>
            <div className="info-value" style={{ color: '#666', fontFamily: 'var(--font-mono)' }}>
              {user.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};