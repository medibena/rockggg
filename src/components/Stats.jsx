import React from 'react';
import './Stats.css';

function Stats({ todos }) {
  const total = todos.length;
  const completed = todos.filter(todo => todo.completed).length;
  const active = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats">
      <div className="stat-item">
        <div className="stat-value">{total}</div>
        <div className="stat-label">Total</div>
      </div>
      
      <div className="stat-divider"></div>
      
      <div className="stat-item">
        <div className="stat-value active-color">{active}</div>
        <div className="stat-label">Active</div>
      </div>
      
      <div className="stat-divider"></div>
      
      <div className="stat-item">
        <div className="stat-value completed-color">{completed}</div>
        <div className="stat-label">Completed</div>
      </div>
      
      <div className="stat-divider"></div>
      
      <div className="stat-item">
        <div className="progress-circle">
          <svg width="60" height="60" viewBox="0 0 60 60">
            <circle
              cx="30"
              cy="30"
              r="25"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="6"
            />
            <circle
              cx="30"
              cy="30"
              r="25"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="6"
              strokeDasharray={`${percentage * 1.57} 157`}
              strokeLinecap="round"
              transform="rotate(-90 30 30)"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
            <text
              x="30"
              y="35"
              textAnchor="middle"
              fontSize="14"
              fontWeight="bold"
              fill="#667eea"
            >
              {percentage}%
            </text>
          </svg>
        </div>
        <div className="stat-label">Progress</div>
      </div>
    </div>
  );
}

export default Stats;
