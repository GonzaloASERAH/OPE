import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Pause, Square, ChevronLeft, Check, BookOpen, Share2, Printer, FastForward, CheckCircle } from 'lucide-react';
import { TOPICS } from '../constants';
import { getSettings, saveProgress, getProgress } from '../services/storage';

const TopicDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const topic = TOPICS.find(t => t.id === Number(id));
  const settings = getSettings();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const [status, setStatus] = useState<'pending' | 'reviewing' | 'completed'>('pending');

  // Font size classes based on settings
  const fontSizeClass = {
    'sm': 'prose-sm',
    'base': 'prose-base',
    'lg': 'prose-lg',
    'xl': 'prose-xl'
  }[settings.fontSize];

  useEffect(() => {
    if (topic) {
      const p = getProgress()[topic.id];
      if (p) setStatus(p.status);
    }
  }, [topic]);

  useEffect(() => {
    // Cleanup TTS on unmount
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  if (!topic) return <div className="p-8">Tema no encontrado</div>;

  const handleStatusChange = (newStatus: 'pending' | 'reviewing' | 'completed') => {
    setStatus(newStatus);
    saveProgress(topic.id, { status: newStatus, timesStudied: (getProgress()[topic.id]?.timesStudied || 0) + 1 });
  };

  const getTextContent = () => {
    return topic.subtopics.map(s => `${s.title}. ${s.content.replace(/[#*]/g, '')}`).join('\n\n');
  };

  const toggleSpeech = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      const text = getTextContent();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = settings.readingSpeed || 1;
      
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      
      setCurrentUtterance(utterance);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Navigation & Actions */}
      <div className="flex items-center justify-between mb-6 no-print">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 dark:text-slate-300 hover:text-sermas-blue dark:hover:text-blue-400 transition-colors"
        >
          <ChevronLeft size={20} />
          <span className="font-medium">Volver al temario</span>
        </button>

        <div className="flex items-center gap-2">
           <button 
            onClick={handlePrint}
            title="Exportar PDF / Imprimir"
            className="p-2 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
          >
            <Printer size={20} />
          </button>
        </div>
      </div>

      {/* Content Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
        
        {/* Topic Header */}
        <div className="p-6 md:p-8 border-b border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-sm font-semibold text-sermas-blue dark:text-blue-400 uppercase tracking-wide">
                Tema {topic.id}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {topic.title}
              </h1>
              <p className="text-gray-500 dark:text-slate-400 mt-2">{topic.category}</p>
            </div>

            {/* Status Toggles */}
            <div className="flex gap-2 no-print">
              {(['pending', 'reviewing', 'completed'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  className={`
                    px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors capitalize
                    ${status === s 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : 'bg-white dark:bg-slate-700 text-gray-600 dark:text-slate-300 border-gray-200 dark:border-slate-600 hover:border-blue-400'}
                  `}
                >
                  {s === 'completed' ? 'Estudiado' : s === 'reviewing' ? 'Repaso' : 'Pendiente'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Audio Player Bar (Sticky) */}
        <div className="sticky top-0 z-30 bg-white/95 dark:bg-slate-800/95 backdrop-blur border-b border-gray-100 dark:border-slate-700 p-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSpeech}
              className={`
                flex items-center justify-center w-10 h-10 rounded-full text-white shadow-lg hover:scale-105 transition-transform
                ${isPlaying ? 'bg-red-500' : 'bg-sermas-blue'}
              `}
            >
              {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
            </button>
            <div className="text-sm">
              <p className="font-medium text-gray-900 dark:text-white">Modo Audio</p>
              <p className="text-xs text-gray-500 dark:text-slate-400">{isPlaying ? 'Reproduciendo...' : 'Pulsa para escuchar'}</p>
            </div>
          </div>
          
          <div className="text-xs text-gray-400 hidden md:block">
            Velocidad: {settings.readingSpeed}x
          </div>
        </div>

        {/* Markdown Content */}
        <div className={`p-6 md:p-8 prose dark:prose-invert max-w-none ${fontSizeClass}`}>
          {topic.subtopics.map((sub) => (
            <section key={sub.id} className="mb-8">
               {/* Simple Markdown Rendering logic for the purpose of the demo */}
               {sub.content.split('\n').map((line, idx) => {
                 if (line.startsWith('## ')) return <h2 key={idx} className="text-2xl font-bold mt-6 mb-4">{line.replace('## ', '')}</h2>;
                 if (line.startsWith('### ')) return <h3 key={idx} className="text-xl font-bold mt-4 mb-3 text-sermas-blue dark:text-blue-400">{line.replace('### ', '')}</h3>;
                 if (line.startsWith('* ')) return <li key={idx} className="ml-4 list-disc marker:text-blue-500">{line.replace('* ', '')}</li>;
                 if (line.startsWith('> ')) return <blockquote key={idx} className="border-l-4 border-yellow-400 pl-4 py-1 my-4 bg-yellow-50 dark:bg-yellow-900/20 italic text-gray-700 dark:text-slate-300 rounded-r">{line.replace('> ', '')}</blockquote>;
                 if (line.trim() === '') return <br key={idx} />;
                 // Handle simple bolding
                 const parts = line.split(/(\*\*.*?\*\*)/);
                 return (
                    <p key={idx} className="mb-2 leading-relaxed text-gray-700 dark:text-slate-300">
                        {parts.map((part, i) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                                return <strong key={i} className="font-semibold text-gray-900 dark:text-white">{part.slice(2, -2)}</strong>;
                            }
                            return part;
                        })}
                    </p>
                 );
               })}
            </section>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 flex justify-center no-print">
          {status !== 'completed' && (
            <button
              onClick={() => handleStatusChange('completed')}
              className="flex items-center gap-2 px-8 py-3 bg-sermas-blue hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1 font-medium"
            >
              <Check size={20} />
              Marcar Tema como Estudiado
            </button>
          )}
           {status === 'completed' && (
             <div className="flex flex-col items-center text-green-600 dark:text-green-400">
                <CheckCircle size={32} className="mb-2"/>
                <span className="font-bold">¡Buen trabajo! Tema completado.</span>
             </div>
           )}
        </div>

      </div>
    </div>
  );
};

export default TopicDetail;