import { Tool, Category } from '@/types/tool';

export const categories: Category[] = [
  { id: 'development', name: 'Desenvolvimento', icon: '💻', color: 'hsl(37, 100%, 44%)' },
  { id: 'design', name: 'Design', icon: '🎨', color: 'hsl(81, 88%, 44%)' },
  { id: 'productivity', name: 'Produtividade', icon: '⚡', color: 'hsl(54, 100%, 44%)' },
  { id: 'communication', name: 'Comunicação', icon: '💬', color: 'hsl(21, 100%, 45%)' },
  { id: 'system', name: 'Sistema', icon: '🔧', color: 'hsl(123, 47%, 33%)' },
];

export const mockTools: Tool[] = [
  {
    id: '1',
    name: 'Visual Studio Code',
    description: 'Editor de código moderno e extensível da Microsoft',
    category: 'development',
    downloadUrl: 'https://code.visualstudio.com/download',
    tags: ['editor', 'microsoft', 'gratuito'],
    isPopular: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Figma',
    description: 'Ferramenta de design colaborativo para interface e prototipagem',
    category: 'design',
    downloadUrl: 'https://figma.com/downloads/',
    tags: ['design', 'ui/ux', 'colaborativo'],
    isPopular: true,
    createdAt: '2024-01-20',
  },
  {
    id: '3',
    name: 'Notion',
    description: 'Workspace tudo-em-um para notas, docs, wikis e gerenciamento de projetos',
    category: 'productivity',
    downloadUrl: 'https://notion.so/desktop',
    tags: ['produtividade', 'notas', 'organização'],
    isPopular: true,
    createdAt: '2024-01-25',
  },
  {
    id: '4',
    name: 'Discord',
    description: 'Plataforma de comunicação para comunidades e equipes',
    category: 'communication',
    downloadUrl: 'https://discord.com/download',
    tags: ['chat', 'comunidade', 'voz'],
    createdAt: '2024-02-01',
  },
  {
    id: '5',
    name: 'Git',
    description: 'Sistema de controle de versão distribuído',
    category: 'development',
    downloadUrl: 'https://git-scm.com/downloads',
    tags: ['versionamento', 'desenvolvimento', 'cli'],
    createdAt: '2024-02-05',
  },
  {
    id: '6',
    name: 'OBS Studio',
    description: 'Software gratuito para gravação e streaming de vídeo',
    category: 'productivity',
    downloadUrl: 'https://obsproject.com/download',
    tags: ['streaming', 'gravação', 'vídeo'],
    createdAt: '2024-02-10',
  },
];