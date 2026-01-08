import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TopicDetail from './pages/TopicDetail';
import Flashcards from './pages/Flashcards';
import Settings from './pages/Settings';

// Placeholder for missing components or simple redirect
const Progress = () => <div className="p-8"><h2 className="text-2xl font-bold mb-4">Estadísticas Detalladas</h2><p>Esta función se ampliará en la v2. Consulta el panel principal para ver tu progreso global.</p></div>;

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="topic/:id" element={<TopicDetail />} />
          <Route path="progress" element={<Progress />} />
          <Route path="flashcards" element={<Flashcards />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;