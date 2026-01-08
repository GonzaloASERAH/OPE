export interface SubTopic {
  id: string;
  title: string;
  content: string; // Markdown or plain text
}

export enum TopicCategory {
  LEGAL = 'Marco Legal',
  SERMAS = 'Organización SERMAS',
  IT = 'Informática y Ofimática',
  OTHER = 'Otros'
}

export interface Topic {
  id: number;
  title: string;
  category: TopicCategory;
  subtopics: SubTopic[];
}

export interface StudyProgress {
  topicId: number;
  status: 'pending' | 'reviewing' | 'completed';
  lastStudied: number; // timestamp
  timesStudied: number;
  flashcardScore: number; // 0-100
}

export interface GlobalSettings {
  darkMode: boolean;
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  readingSpeed: number; // 0.5 to 2.0
}