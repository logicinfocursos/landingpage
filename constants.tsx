import { TechCategory, TechItem, ModelPerformanceData } from './types';
import { 
  Code2, 
  Cpu, 
  Palette, 
  Zap, 
  Layout, 
  Image as ImageIcon, 
  Video, 
  Mic, 
  BarChart3,
  Globe,
  FileCode,
  Layers,
  Server,
  Database,
  Terminal
} from 'lucide-react';
import React from 'react';

export const TECH_STACK: TechItem[] = [
  {
    id: 'nextjs',
    name: 'Next.js',
    description: 'O Framework React para Web. Suporta SSR, SSG e rotas de API para aplicações de nível de produção.',
    category: TechCategory.FRONTEND,
    iconName: 'Layers',
    color: 'text-white'
  },
  {
    id: 'react',
    name: 'React 18+',
    description: 'Desenvolvimento de UI moderna com Hooks, Context API e Componentes Funcionais.',
    category: TechCategory.FRONTEND,
    iconName: 'Code2',
    color: 'text-blue-400'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    description: 'JavaScript estaticamente tipado para bases de código robustas, escaláveis e de fácil manutenção.',
    category: TechCategory.FRONTEND,
    iconName: 'Layout',
    color: 'text-blue-500'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Desenvolvimento Vanilla ES6+ para soluções leves, rápidas e sem dependências.',
    category: TechCategory.FRONTEND,
    iconName: 'FileCode',
    color: 'text-yellow-300'
  },
  {
    id: 'node-prisma',
    name: 'Node.js & Prisma',
    description: 'Serviços Backend usando ES Modules (JavaScript) com Prisma ORM para acesso seguro ao banco de dados.',
    category: TechCategory.BACKEND,
    iconName: 'Server',
    color: 'text-green-500'
  },
  {
    id: 'python-fastapi',
    name: 'Python FastAPI',
    description: 'APIs web de alto desempenho e fáceis de aprender, com documentação interativa automática.',
    category: TechCategory.BACKEND,
    iconName: 'Terminal',
    color: 'text-yellow-500'
  },
  {
    id: 'go-gin-gorm',
    name: 'Go, Gin & GORM',
    description: 'Microsserviços robustos e concorrentes usando o framework Gin e GORM para manipulação de dados.',
    category: TechCategory.BACKEND,
    iconName: 'Database',
    color: 'text-cyan-300'
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    description: 'Framework CSS utility-first para design de UI rápido, responsivo e bonito.',
    category: TechCategory.FRONTEND,
    iconName: 'Palette',
    color: 'text-cyan-400'
  },
  {
    id: 'gemini-flash',
    name: 'Gemini 2.5 Flash',
    description: 'Raciocínio multimodal de alta velocidade e baixa latência para aplicações em tempo real.',
    category: TechCategory.AI_MODELS,
    iconName: 'Zap',
    color: 'text-yellow-400'
  },
  {
    id: 'gemini-pro',
    name: 'Gemini 2.5 Pro',
    description: 'Capacidades avançadas de raciocínio e codificação com uma enorme janela de contexto.',
    category: TechCategory.AI_MODELS,
    iconName: 'Cpu',
    color: 'text-purple-400'
  },
  {
    id: 'imagen',
    name: 'Imagen 3',
    description: 'Geração e edição de imagens de alta fidelidade.',
    category: TechCategory.MEDIA,
    iconName: 'ImageIcon',
    color: 'text-pink-400'
  },
  {
    id: 'veo',
    name: 'Veo',
    description: 'Modelo de geração de vídeo de última geração para criação de conteúdo cinematográfico.',
    category: TechCategory.MEDIA,
    iconName: 'Video',
    color: 'text-green-400'
  },
  {
    id: 'live-api',
    name: 'API Gemini Live',
    description: 'Interações de streaming de áudio e vídeo bidirecionais em tempo real.',
    category: TechCategory.MEDIA,
    iconName: 'Mic',
    color: 'text-red-400'
  },
  {
    id: 'recharts',
    name: 'Recharts & D3',
    description: 'Poderosas bibliotecas de visualização de dados para gráficos e análises.',
    category: TechCategory.VISUALIZATION,
    iconName: 'BarChart3',
    color: 'text-orange-400'
  },
  {
    id: 'search',
    name: 'Google Search Grounding',
    description: 'Acesso a informações mundiais em tempo real via integração com a Pesquisa Google.',
    category: TechCategory.AI_MODELS,
    iconName: 'Globe',
    color: 'text-blue-300'
  }
];

export const MODEL_DATA: ModelPerformanceData[] = [
  { name: 'Gemini Flash', speed: 95, complexity: 75, contextWindow: 1000 },
  { name: 'Gemini Pro', speed: 60, complexity: 98, contextWindow: 2000 },
  { name: 'Gemini Nano', speed: 99, complexity: 40, contextWindow: 32 },
  { name: 'Gemma 2', speed: 85, complexity: 65, contextWindow: 8 },
];

// Helper to render icons dynamically
export const getIcon = (name: string, className: string) => {
  const icons: Record<string, React.ReactNode> = {
    Code2: <Code2 className={className} />,
    Cpu: <Cpu className={className} />,
    Palette: <Palette className={className} />,
    Zap: <Zap className={className} />,
    Layout: <Layout className={className} />,
    ImageIcon: <ImageIcon className={className} />,
    Video: <Video className={className} />,
    Mic: <Mic className={className} />,
    BarChart3: <BarChart3 className={className} />,
    Globe: <Globe className={className} />,
    FileCode: <FileCode className={className} />,
    Layers: <Layers className={className} />,
    Server: <Server className={className} />,
    Database: <Database className={className} />,
    Terminal: <Terminal className={className} />
  };
  return icons[name] || <Code2 className={className} />;
};