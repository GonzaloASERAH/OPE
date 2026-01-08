import { StudyProgress, GlobalSettings } from '../types';

const PROGRESS_KEY = 'ope_sermas_progress';
const SETTINGS_KEY = 'ope_sermas_settings';

export const getProgress = (): Record<number, StudyProgress> => {
  try {
    const data = localStorage.getItem(PROGRESS_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    console.error('Error reading progress', e);
    return {};
  }
};

export const saveProgress = (topicId: number, updates: Partial<StudyProgress>) => {
  const allProgress = getProgress();
  const current = allProgress[topicId] || {
    topicId,
    status: 'pending',
    lastStudied: 0,
    timesStudied: 0,
    flashcardScore: 0
  };

  allProgress[topicId] = { ...current, ...updates, lastStudied: Date.now() };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
  return allProgress[topicId];
};

export const getSettings = (): GlobalSettings => {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : { darkMode: false, fontSize: 'base', readingSpeed: 1.0 };
  } catch (e) {
    return { darkMode: false, fontSize: 'base', readingSpeed: 1.0 };
  }
};

export const saveSettings = (settings: GlobalSettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};