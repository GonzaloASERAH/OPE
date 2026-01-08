import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Book, CheckCircle, Clock } from 'lucide-react';
import { TOPICS } from '../constants';
import { TopicCategory } from '../types';
import { getProgress } from '../services/storage';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | 'All'>('All');
  const [progressData, setProgressData] = useState(getProgress());

  // Refresh progress when view loads
  useEffect(() => {
    setProgressData(getProgress());
  }, []);

  const filteredTopics = useMemo(() => {
    return TOPICS.filter(topic => {
      const matchesSearch = topic.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            topic.id.toString().includes(searchTerm);
      const matchesCategory = selectedCategory === 'All' || topic.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const stats = useMemo(() => {
    const total = TOPICS.length;
    const completed = Object.values(progressData).filter(p => p.status === 'completed').length;
    const reviewing = Object.values(progressData).filter(p => p.status === 'reviewing').length;
    return { total, completed, reviewing };
  }, [progressData]);

  const getStatusColor = (topicId: number) => {
    const status = progressData[topicId]?.status;
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800';
      case 'reviewing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800';
      default: return 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-400 border-gray-200 dark:border-slate-600';
    }
  };

  const getStatusLabel = (topicId: number) => {
    const status = progressData[topicId]?.status;
    switch (status) {
      case 'completed': return 'Estudiado';
      case 'reviewing': return 'Repasando';
      default: return 'Pendiente';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Temario OPE</h1>
          <p className="text-gray-500 dark:text-slate-400 mt-1">Auxiliar Administrativo SERMAS</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
              <CheckCircle size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">Completados</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.completed}/{stats.total}</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-600 dark:text-yellow-400">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">En Repaso</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{stats.reviewing}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar tema por nombre o número..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            <Filter size={18} className="text-gray-400 flex-shrink-0" />
            {(['All', ...Object.values(TopicCategory)] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors
                  ${selectedCategory === cat 
                    ? 'bg-sermas-blue text-white' 
                    : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600'}
                `}
              >
                {cat === 'All' ? 'Todos' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTopics.map((topic) => (
          <div 
            key={topic.id}
            onClick={() => navigate(`/topic/${topic.id}`)}
            className="group relative bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 hover:shadow-md transition-all cursor-pointer hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`px-2 py-1 rounded-md text-xs font-semibold border ${getStatusColor(topic.id)}`}>
                {getStatusLabel(topic.id)}
              </span>
              <span className="text-xs font-medium text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                Tema {topic.id}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-tight group-hover:text-sermas-blue dark:group-hover:text-blue-400 transition-colors">
              {topic.title}
            </h3>
            
            <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">
              {topic.category}
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-slate-500">
              <Book size={16} />
              <span>{topic.subtopics.length} apartados</span>
            </div>
          </div>
        ))}

        {filteredTopics.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500 dark:text-slate-400">
            No se encontraron temas que coincidan con tu búsqueda.
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;