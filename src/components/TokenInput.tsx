import React, { useState } from 'react';

interface TokenInputProps {
  onTokenSubmit: (token: string) => void;
}

export const TokenInput: React.FC<TokenInputProps> = ({ onTokenSubmit }) => {
  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!token.trim()) {
      setError('Введите токен');
      return;
    }
    
    setError(null);
    onTokenSubmit(token.trim());
  };

  return (
    <div>
      <h2 className="token-title">Вход</h2>
      <p className="token-subtitle">
        Введите токен от GoREST API
      </p>
      
      <form onSubmit={handleSubmit} className="token-form">
        <input
          type="password"
          value={token}
          onChange={(e) => {
            setToken(e.target.value);
            setError(null);
          }}
          placeholder="Введите токен"
          className="token-input"
          autoFocus
        />
        
        {error && <div className="token-error">{error}</div>}
        
        <button type="submit" className="token-submit">
          Войти
        </button>
      </form>
    </div>
  );
};