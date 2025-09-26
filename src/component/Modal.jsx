// src/components/Modal.jsx
import React from "react";
import "../pages/survey.css"; // modal styles included in survey.css

export default function Modal({ children, onClose }) {
  return (
    <div className="modal-overlay" role="dialog">
      <div className="modal-card">
        {children}
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
      </div>
    </div>
  );
}
