import React, { useRef } from "react";
import "./ExerciseModal.css";

const ExerciseModal = ({ exercise, isOpen, onClose }) => {
  const videoRef = useRef(null);

  if (!isOpen) return null;

  // Función para activar pantalla completa
  const handleFullscreen = () => {
    const video = videoRef.current;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) { // Safari
      video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) { // IE11
      video.msRequestFullscreen();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        {/* Botón de cierre */}
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          ×
        </button>

        {/* Encabezado */}
        <div className="modal-header">
          <h2>{exercise?.title || "Respiración 4-7-8"}</h2>
        </div>

        {/* Cuerpo */}
        <div className="modal-body">
          
          {/* Sección instrucciones */}
          <div className="instructions-section">
            <h3>Instrucciones</h3>
            <p>
              Sigue estos pasos con atención y respira de forma consciente para
              calmar tu sistema nervioso.
            </p>

            <ol className="instructions-list">
              <li>Inhala por la nariz durante 4 segundos.</li>
              <li>Retén la respiración por 7 segundos.</li>
              <li>Exhala lentamente por la boca durante 8 segundos.</li>
            </ol>

            <p className="repeat-text">Repite 4 ciclos.</p>
          </div>

          {/* Sección guía de respiración */}
          <div className="guide-section">
            <div className="video-container">
              <video 
                ref={videoRef}
                controls 
                className="breathing-video"
                src={exercise?.video || "src/assets/video/meditacion.mp4"} 
              >
                Tu navegador no soporta el video.
              </video>
              <button 
                className="fullscreen-btn" 
                onClick={handleFullscreen}
              >
                Pantalla completa
              </button>
            </div>

            <div className="guide-info">
              <span className="guide-label">Guía de respiración</span>
              <span className="guide-time">{exercise?.duration || "02:14"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseModal;
