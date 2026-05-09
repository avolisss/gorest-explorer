import React from 'react';
import { PaginationMeta } from '../types';

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
}

export const PaginationComponent: React.FC<PaginationProps> = ({ 
  meta, 
  onPageChange, 
  onPerPageChange 
}) => {
  const pages = Array.from({ length: meta.pages }, (_, i) => i + 1);
  
  const getVisiblePages = () => {
    const current = meta.page;
    const total = meta.pages;
    
    if (total <= 7) return pages;
    if (current <= 4) return [...pages.slice(0, 5), '...', total];
    if (current >= total - 3) return [1, '...', ...pages.slice(total - 5)];
    return [1, '...', current - 1, current, current + 1, '...', total];
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="pagination-container">
      <div className="page-size-select">
        Показывать по
        <select 
          value={meta.limit}
          onChange={(e) => onPerPageChange(Number(e.target.value))}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </div>
      
      <div className="pagination-buttons">
        <button
          className="page-btn"
          onClick={() => onPageChange(meta.page - 1)}
          disabled={meta.page <= 1}
        >
          Предыдущая
        </button>
        
        <div className="page-numbers">
          {visiblePages.map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span style={{ 
                  padding: '0 6px', 
                  color: '#666',
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '13px'
                }}>…</span>
              ) : (
                <button
                  className={`page-number ${page === meta.page ? 'active' : ''}`}
                  onClick={() => onPageChange(page as number)}
                >
                  {page}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>
        
        <button
          className="page-btn"
          onClick={() => onPageChange(meta.page + 1)}
          disabled={meta.page >= meta.pages}
        >
          Следующая
        </button>
      </div>
      
      <div className="pagination-info">
        Всего: {meta.total}
      </div>
    </div>
  );
};