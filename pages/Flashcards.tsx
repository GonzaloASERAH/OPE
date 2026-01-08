import React, { useState, useMemo } from 'react';
import { RefreshCw, Check, X, RotateCw } from 'lucide-react';
import { TOPICS } from '../constants';
import { SubTopic } from '../types';

interface Card {
  topicId: number;
  question: string;
  answer: string;
}

const Flashcards: React.FC = () => {
  // Generate cards from subtopics on the fly for this demo
  const cards: Card[] = useMemo(() => {
    const generated: Card[] = [];
    TOPICS.forEach(topic => {
      topic.subtopics.forEach(sub => {
        generated.push({
          topicId: topic.id,
          question: `¿De qué trata el apartado "${sub.title}" del Tema ${topic.id}?`,
          answer: sub.content.length > 200 ? sub.content.substring(0, 200) + '...' : sub.content
        });
      });
    });
    // Shuffle
    return generated.sort(() => Math.random() - 0.5);
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [sessionScore, setSessionScore] = useState({ correct: 0, wrong: 0 });

  const currentCard = cards[currentIndex];

  const handleNext = (correct: boolean) => {
    setSessionScore(prev => ({ 
      correct: prev.correct + (correct ? 1 : 0), 
      wrong: prev.wrong + (correct ? 0 : 1) 
    }));
    setIsFlipped(false);
    
    if (currentIndex < cards.length - 1) {
      setTimeout(() => setCurrentIndex(prev => prev + 1), 200);
    } else {
      // End of session logic could go here
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setSessionScore({ correct: 0, wrong: 0 });
    setIsFlipped(false);
  };

  if (!currentCard) return <div className="p-8 text-center">Cargando tarjetas...</div>;

  return (
    <div className="max-w-2xl mx-auto h-[calc(100vh-140px)] flex flex-col justify-center">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Modo Repaso</h2>
        <p className="text-gray-500 dark:text-slate-400">
          Tarjeta {currentIndex + 1} de {cards.length}
        </p>
      </div>

      {/* Card Container */}
      <div 
        className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`
          relative w-full h-full transition-all duration-500 transform-style-3d shadow-xl rounded-2xl border border-gray-200 dark:border-slate-700
          ${isFlipped ? 'rotate-y-180' : ''}
        `}>
          
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white dark:bg-slate-800 p-8 flex flex-col items-center justify-center text-center rounded-2xl">
            <span className="mb-4 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-sermas-blue dark:text-blue-400 rounded-full text-xs font-bold uppercase">
              Pregunta
            </span>
            <h3 className="text-xl md:text-2xl font-medium text-gray-800 dark:text-slate-100 leading-relaxed">
              {currentCard.question}
            </h3>
            <p className="absolute bottom-8 text-sm text-gray-400 flex items-center gap-2">
              <RotateCw size={14} /> Toca para ver respuesta
            </p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-sermas-blue dark:bg-slate-700 p-8 flex flex-col items-center justify-center text-center rounded-2xl text-white">
            <span className="mb-4 px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase">
              Respuesta
            </span>
            <p className="text-lg leading-relaxed opacity-90">
              {currentCard.answer}
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <button
          onClick={(e) => { e.stopPropagation(); handleNext(false); }}
          className="flex items-center justify-center gap-2 p-4 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-bold hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
        >
          <X size={20} />
          Difícil
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleNext(true); }}
          className="flex items-center justify-center gap-2 p-4 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 font-bold hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
        >
          <Check size={20} />
          Fácil
        </button>
      </div>

      {/* Score */}
      <div className="mt-6 flex justify-center gap-8 text-sm font-medium">
        <span className="text-green-600 dark:text-green-400">Aciertos: {sessionScore.correct}</span>
        <span className="text-red-600 dark:text-red-400">Repasar: {sessionScore.wrong}</span>
        {currentIndex === cards.length - 1 && (
            <button onClick={reset} className="text-sermas-blue flex items-center gap-1"><RefreshCw size={14}/> Reiniciar</button>
        )}
      </div>
    </div>
  );
};

export default Flashcards;