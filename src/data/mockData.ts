export interface Model {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverImage: string;
  isLive: boolean;
  viewers: number;
  rating: number;
  totalStreams: number;
  followers: number;
  earnings: number;
  category: string;
  tags: string[];
  bio: string;
  isVerified: boolean;
  joinedDate: string;
  privateRate: number; // per minute
}

export interface Stream {
  id: string;
  modelId: string;
  title: string;
  thumbnail: string;
  viewers: number;
  startedAt: string;
  category: string;
  isPrivate: boolean;
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  coins: number;
  following: string[];
  isVIP: boolean;
  joinedDate: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  message: string;
  timestamp: string;
  isVIP: boolean;
  tip?: number;
}

export interface PrivateRequest {
  id: string;
  userId: string;
  userName: string;
  modelId: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  duration: number; // minutes
  totalCost: number;
  createdAt: string;
}

export const models: Model[] = [
  {
    id: '1',
    name: 'Isabella Santos',
    username: 'isabellalive',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&h=400&fit=crop',
    isLive: true,
    viewers: 1247,
    rating: 4.9,
    totalStreams: 342,
    followers: 45200,
    earnings: 12500,
    category: 'Entretenimento',
    tags: ['Conversa', 'Música', 'Dança'],
    bio: 'Criadora de conteúdo e entretenimento ao vivo. Amo conectar com minha audiência!',
    isVerified: true,
    joinedDate: '2024-06-15',
    privateRate: 50,
  },
  {
    id: '2',
    name: 'Camila Ferreira',
    username: 'camilashow',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop',
    isLive: true,
    viewers: 892,
    rating: 4.8,
    totalStreams: 256,
    followers: 32100,
    earnings: 9800,
    category: 'Talk Show',
    tags: ['Podcast', 'Entrevistas', 'Comédia'],
    bio: 'Apresentadora e comediante. Lives cheias de energia e risadas!',
    isVerified: true,
    joinedDate: '2024-07-20',
    privateRate: 45,
  },
  {
    id: '3',
    name: 'Juliana Costa',
    username: 'julianac',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=400&fit=crop',
    isLive: false,
    viewers: 0,
    rating: 4.7,
    totalStreams: 189,
    followers: 28500,
    earnings: 7600,
    category: 'Música',
    tags: ['Cantora', 'Violão', 'Covers'],
    bio: 'Cantora e compositora. Faço covers e músicas autorais ao vivo!',
    isVerified: true,
    joinedDate: '2024-08-10',
    privateRate: 40,
  },
  {
    id: '4',
    name: 'Beatriz Lima',
    username: 'bialima',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&h=400&fit=crop',
    isLive: true,
    viewers: 654,
    rating: 4.6,
    totalStreams: 145,
    followers: 19800,
    earnings: 5400,
    category: 'Lifestyle',
    tags: ['Moda', 'Beleza', 'Dicas'],
    bio: 'Influencer de moda e beleza. Compartilho tendências e dicas!',
    isVerified: false,
    joinedDate: '2024-09-05',
    privateRate: 35,
  },
  {
    id: '5',
    name: 'Amanda Oliveira',
    username: 'amandaolive',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=400&fit=crop',
    isLive: false,
    viewers: 0,
    rating: 4.9,
    totalStreams: 278,
    followers: 38700,
    earnings: 11200,
    category: 'Dança',
    tags: ['Coreografia', 'Fitness', 'Zumba'],
    bio: 'Dançarina profissional. Aulas de dança e fitness ao vivo!',
    isVerified: true,
    joinedDate: '2024-05-22',
    privateRate: 55,
  },
  {
    id: '6',
    name: 'Larissa Mendes',
    username: 'larissam',
    avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=400&fit=crop',
    isLive: true,
    viewers: 1089,
    rating: 4.8,
    totalStreams: 312,
    followers: 41200,
    earnings: 10900,
    category: 'Gaming',
    tags: ['Jogos', 'Gameplay', 'Reacts'],
    bio: 'Gamer e streamer. Lives de jogos com muita diversão!',
    isVerified: true,
    joinedDate: '2024-04-18',
    privateRate: 45,
  },
];

export const streams: Stream[] = [
  {
    id: '1',
    modelId: '1',
    title: 'Noite de Conversas e Música 🎵',
    thumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=225&fit=crop',
    viewers: 1247,
    startedAt: '2026-03-13T20:00:00',
    category: 'Entretenimento',
    isPrivate: false,
    tags: ['Conversa', 'Música'],
  },
  {
    id: '2',
    modelId: '2',
    title: 'Talk Show da Camila - Especial de Comédia',
    thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=225&fit=crop',
    viewers: 892,
    startedAt: '2026-03-13T19:30:00',
    category: 'Talk Show',
    isPrivate: false,
    tags: ['Comédia', 'Entrevistas'],
  },
  {
    id: '3',
    modelId: '4',
    title: 'Dicas de Moda Primavera/Verão 2026',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=225&fit=crop',
    viewers: 654,
    startedAt: '2026-03-13T21:00:00',
    category: 'Lifestyle',
    isPrivate: false,
    tags: ['Moda', 'Tendências'],
  },
  {
    id: '4',
    modelId: '6',
    title: 'Gameplay: Novo RPG do Momento!',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
    viewers: 1089,
    startedAt: '2026-03-13T18:00:00',
    category: 'Gaming',
    isPrivate: false,
    tags: ['Gaming', 'RPG'],
  },
];

export const currentUser: User = {
  id: 'user1',
  name: 'João Silva',
  email: 'joao@email.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
  coins: 500,
  following: ['1', '2', '5'],
  isVIP: true,
  joinedDate: '2025-01-10',
};

export const chatMessages: ChatMessage[] = [
  {
    id: '1',
    userId: 'user2',
    userName: 'Pedro123',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop',
    message: 'Oi pessoal! 👋',
    timestamp: '20:15:30',
    isVIP: false,
  },
  {
    id: '2',
    userId: 'user3',
    userName: 'MariaVIP',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop',
    message: 'Essa live tá incrível! ❤️',
    timestamp: '20:16:45',
    isVIP: true,
    tip: 50,
  },
  {
    id: '3',
    userId: 'user4',
    userName: 'Lucas_gamer',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop',
    message: 'Toca aquela música!',
    timestamp: '20:17:20',
    isVIP: false,
  },
  {
    id: '4',
    userId: 'user5',
    userName: 'AnaCarolina',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop',
    message: 'Acabei de chegar! O que perdi?',
    timestamp: '20:18:00',
    isVIP: true,
  },
];

export const categories = [
  'Todos',
  'Entretenimento',
  'Talk Show',
  'Música',
  'Lifestyle',
  'Gaming',
  'Dança',
  'Educação',
  'Fitness',
];

export const adminStats = {
  totalUsers: 15420,
  totalModels: 234,
  activeStreams: 18,
  pendingApprovals: 12,
  totalRevenue: 125800,
  monthlyRevenue: 32400,
  privateRequests: 456,
  completedPrivates: 398,
};

export const pendingModels: Model[] = [
  {
    id: '10',
    name: 'Fernanda Souza',
    username: 'fernandasouza',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop',
    isLive: false,
    viewers: 0,
    rating: 0,
    totalStreams: 0,
    followers: 0,
    earnings: 0,
    category: 'Música',
    tags: ['Cantora', 'Piano'],
    bio: 'Pianista e cantora. Quero compartilhar música com o mundo!',
    isVerified: false,
    joinedDate: '2026-03-10',
    privateRate: 40,
  },
  {
    id: '11',
    name: 'Carolina Dias',
    username: 'carolinadias',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=400&fit=crop',
    isLive: false,
    viewers: 0,
    rating: 0,
    totalStreams: 0,
    followers: 0,
    earnings: 0,
    category: 'Fitness',
    tags: ['Personal', 'Yoga'],
    bio: 'Personal trainer e instrutora de yoga. Lives de exercícios!',
    isVerified: false,
    joinedDate: '2026-03-12',
    privateRate: 50,
  },
];
