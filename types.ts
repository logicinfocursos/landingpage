export enum TechCategory {
  FRONTEND = 'Frontend',
  BACKEND = 'Engenharia Backend',
  AI_MODELS = 'Modelos IA Gemini',
  VISUALIZATION = 'Visualização de Dados',
  MEDIA = 'Geração de Mídia'
}

export interface TechItem {
  id: string;
  name: string;
  description: string;
  category: TechCategory;
  iconName: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
}

export interface ModelPerformanceData {
  name: string;
  speed: number;
  complexity: number;
  contextWindow: number;
}