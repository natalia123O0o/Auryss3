import React, { useState } from 'react';
import '../styles/AfrontamientoEmociones.css';
import ActionButtons from '../components/AfrontamientoEmociones/ActionButtons';
import ExerciseModal from '../components/AfrontamientoEmociones/ExerciseModal'; // ✅ Importar el modal

const AfrontamientoEmociones = () => {
  const [likes, setLikes] = useState({});
  const [ratings, setRatings] = useState({});
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLike = (id) => {
    setLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleRating = (id, rating) => {
    setRatings(prev => ({
      ...prev,
      [id]: rating
    }));
  };

  const handlePlay = (exerciseId) => {
    console.log('Reproduciendo ejercicio:', exerciseId);
  };

  const handleDetails = (exercise) => {
    setSelectedExercise(exercise);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedExercise(null);
  };

  const exercises = [
    { 
      id: 1, 
      title: "Respiración 4-7-8", 
      description: "Técnica de respiración para reducir ansiedad y promover relajación", 
      rating: 4.5, 
      duration: "10 MIN",
      fullDescription: "Una técnica rápida para reducir la ansiedad. Sigue estos pasos con atención y respira de forma consciente para calmar tu sistema nervioso."
    },
    { id: 2, title: "Mindfulness en la vida diaria", description: "Aprende técnicas de mindfulness para aplicar en tu día a día", rating: 4.2, duration: "15 MIN" },
    { id: 3, title: "Respiración consciente", description: "Ejercicios de respiración para calmar la ansiedad", rating: 4.8, duration: "08 MIN" },
    { id: 4, title: "Meditación guiada", description: "Sesiones de meditación para principiantes y avanzados", rating: 4.7, duration: "22 MIN" }
  ];

  const filteredExercises = showFavorites
    ? exercises.filter(ex => likes[ex.id])
    : exercises;

  return (
    <div className="emociones-container">
      {/* 🔹 HEADER */}
      <header className="emociones-header">
        <div className="header-text">
          <h1>Afrontamiento de emociones</h1>
          <p>Herramientas para cuando las emociones abruman</p>
        </div>

        <button 
          className={`favorites-btn ${showFavorites ? 'active' : ''}`}
          onClick={() => setShowFavorites(prev => !prev)}
        >
          {showFavorites ? "Mostrar todos" : "❤️ Ver favoritos"}
        </button>
      </header>

      <div className="separator"></div>

      {/* 🔹 GRID DE CARDS */}
      <div className="cards-grid">
        {filteredExercises.length > 0 ? (
          filteredExercises.map((exercise, index) => (
            <div key={exercise.id} className={`exercise-card ${index % 2 === 0 ? 'first-row' : 'second-row'}`}>
              
              <div className="duration-circle">
                <span>{exercise.duration}</span>
              </div>
              
              <div className="card-content">
                <h2>{exercise.title}</h2>
                <p>{exercise.description}</p>
                
                <div className="card-footer">
                  <div className="rating-section">
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span 
                          key={star}
                          className={`star ${star <= (ratings[exercise.id] || exercise.rating) ? 'filled' : ''}`}
                          onClick={() => handleRating(exercise.id, star)}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <div 
                      className={`heart ${likes[exercise.id] ? 'liked' : ''}`}
                      onClick={() => handleLike(exercise.id)}
                    >
                      ♥
                    </div>
                  </div>
                  
                  <ActionButtons 
                    onPlay={() => handlePlay(exercise.id)}
                    onDetails={() => handleDetails(exercise)}
                  />
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-favorites">No tienes favoritos aún ❤️</p>
        )}
      </div>

      {/* 🔹 MODAL */}
      <ExerciseModal 
        exercise={selectedExercise}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default AfrontamientoEmociones;