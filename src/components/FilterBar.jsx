import React from 'react';
import './FilterBar.css';

function FilterBar({ filter, setFilter, onClearCompleted, hasCompleted }) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-button ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-button ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>
      
      {hasCompleted && (
        <button className="clear-button" onClick={onClearCompleted}>
          Clear Completed
        </button>
      )}
    </div>
  );
}

export default FilterBar;
