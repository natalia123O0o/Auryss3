import React from 'react';
import './ActionButtons.css';

const ActionButtons = ({ onPlay, onDetails }) => {
  return (
    <div className="action-buttons">
      <button className="btn primary" onClick={onPlay}>
        Reproducir
      </button>
      <button className="btn secondary" onClick={onDetails}>
        Ver detalles
      </button>
    </div>
  );
};

export default ActionButtons;