'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { VideoIcon, LiveIcon, UsersIcon, CoinIcon, ChartIcon, SettingsIcon, HomeIcon, LogoutIcon, WalletIcon, ClockIcon, CheckIcon, CloseIcon, CameraIcon, MicIcon } from '@/components/ui/Icons';
import { models } from '@/data/mockData';

const currentModel = models[0]; // Isabella Santos

const earnings = {
  today: 250,
  week: 1820,
  month: 7450,
  total: 12500,
};

const privateRequests = [
  { id: '1', userName: 'Pedro Silva', userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop', duration: 15, totalCost: 750, status: 'pending', createdAt: '10 min atrás' },
  { id: '2', userName: 'Lucas Santos', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop', duration: 10, totalCost: 500, status: 'pending', createdAt: '25 min atrás' },
];

const recentStreams = [
  { id: '1', title: 'Noite de Música e Conversa', date: '12 Mar 2026', duration: '2h 15min', viewers: 1247, earnings: 450 },
  { id: '2', title: 'Live especial de sábado', date: '10 Mar 2026', duration: '3h 30min', viewers: 1892, earnings: 680 },
  { id: '3', title: 'Bate-papo casual', date: '08 Mar 2026', duration: '1h 45min', viewers: 856, earnings: 320 },
];

export default function ModeloDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLive, setIsLive] = useState(false);

  return (
    <div className="min-h-screen bg-secondary">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-secondary-800 border-r border-secondary-700 hidden lg:block">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <VideoIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">LiveStream</span>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
            { id: 'earnings', label: 'Ganhos', icon: WalletIcon },
            { id: 'streams', label: 'Transmissões', icon: VideoIcon },
            { id: 'settings', label: 'Configurações', icon: SettingsIcon },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-white'
                  : 'text-secondary-400 hover:text-white hover:bg-secondary-700'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-700">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src={currentModel.avatar}
              alt={currentModel.name}
              width={48}
              height={48}
              className="w-12 h-12 rounded-xl object-cover border-2 border-primary"
            />
            <div>
              <p className="text-white font-medium">{currentModel.name}</p>
              <p className="text-secondary-400 text-sm">Criador Verificado</p>
            </div>
          </div>
          <Link href="/login">
            <Button variant="ghost" fullWidth size="sm">
              <LogoutIcon className="w-4 h-4" />
              Sair
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-secondary-800/95 backdrop-blur-md border-b border-secondary-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {activeTab === 'dashboard' && 'Dashboard'}
                {activeTab === 'earnings' && 'Ganhos'}
                {activeTab === 'streams' && 'Transmissões'}
                {activeTab === 'settings' && 'Configurações'}
              </h1>
              <p className="text-secondary-400">Bem-vinda de volta, {currentModel.name.split(' ')[0]}!</p>
            </div>
            <Button
              variant={isLive ? 'ghost' : 'primary'}
              onClick={() => setIsLive(!isLive)}
            >
              {isLive ? (
                <>
                  <LiveIcon className="w-4 h-4 live-pulse" />
                  Encerrar Live
                </>
              ) : (
                <>
                  <VideoIcon className="w-5 h-5" />
                  Iniciar Live
                </>
              )}
            </Button>
          </div>
        </header>

        <div className="p-6">
          {/* Dashboard Content */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Ganhos Hoje</span>
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <CoinIcon className="w-5 h-5 text-green-400" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{earnings.today} <span className="text-sm font-normal text-secondary-400">moedas</span></p>
                </div>
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Esta Semana</span>
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <ChartIcon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{earnings.week.toLocaleString()} <span className="text-sm font-normal text-secondary-400">moedas</span></p>
                </div>
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Seguidores</span>
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <UsersIcon className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{(currentModel.followers / 1000).toFixed(1)}K</p>
                </div>
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Total de Streams</span>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <VideoIcon className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{currentModel.totalStreams}</p>
                </div>
              </div>

              {/* Live Status */}
              {isLive && (
                <div className="card-dark p-6 border-red-500/50 bg-red-500/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-red-500/20 flex items-center justify-center">
                        <LiveIcon className="w-8 h-8 text-red-500 live-pulse" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-lg">Você está ao vivo!</p>
                        <p className="text-secondary-300">1.247 pessoas assistindo</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 px-4 py-2 bg-secondary-700 rounded-lg">
                        <ClockIcon className="w-5 h-5 text-secondary-400" />
                        <span className="text-white font-mono">01:23:45</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-lg bg-secondary-700 flex items-center justify-center text-white hover:bg-secondary-600">
                          <CameraIcon className="w-5 h-5" />
                        </button>
                        <button className="w-10 h-10 rounded-lg bg-secondary-700 flex items-center justify-center text-white hover:bg-secondary-600">
                          <MicIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Private Requests */}
                <div className="card-dark p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Solicitações de Privado</h3>
                  {privateRequests.length > 0 ? (
                    <div className="space-y-4">
                      {privateRequests.map((request) => (
                        <div key={request.id} className="flex items-center justify-between p-4 bg-secondary-700/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Image
                              src={request.userAvatar}
                              alt={request.userName}
                              width={44}
                              height={44}
                              className="w-11 h-11 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-white font-medium">{request.userName}</p>
                              <p className="text-secondary-400 text-sm">{request.duration} min • {request.totalCost} moedas</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/30">
                              <CheckIcon className="w-5 h-5" />
                            </button>
                            <button className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/30">
                              <CloseIcon className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-secondary-400 text-center py-8">Nenhuma solicitação pendente</p>
                  )}
                </div>

                {/* Recent Streams */}
                <div className="card-dark p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Transmissões Recentes</h3>
                  <div className="space-y-3">
                    {recentStreams.map((stream) => (
                      <div key={stream.id} className="flex items-center justify-between p-3 bg-secondary-700/50 rounded-lg">
                        <div>
                          <p className="text-white font-medium">{stream.title}</p>
                          <div className="flex items-center gap-3 mt-1 text-sm text-secondary-400">
                            <span>{stream.date}</span>
                            <span>•</span>
                            <span>{stream.duration}</span>
                            <span>•</span>
                            <span>{stream.viewers} viewers</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <CoinIcon className="w-4 h-4 text-yellow-400" />
                          <span className="text-white font-semibold">{stream.earnings}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Earnings Content */}
          {activeTab === 'earnings' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="card-dark p-6">
                  <p className="text-secondary-400 text-sm mb-2">Hoje</p>
                  <p className="text-3xl font-bold text-white">{earnings.today}</p>
                  <p className="text-secondary-400 text-sm">moedas</p>
                </div>
                <div className="card-dark p-6">
                  <p className="text-secondary-400 text-sm mb-2">Esta Semana</p>
                  <p className="text-3xl font-bold text-white">{earnings.week.toLocaleString()}</p>
                  <p className="text-secondary-400 text-sm">moedas</p>
                </div>
                <div className="card-dark p-6">
                  <p className="text-secondary-400 text-sm mb-2">Este Mês</p>
                  <p className="text-3xl font-bold text-white">{earnings.month.toLocaleString()}</p>
                  <p className="text-secondary-400 text-sm">moedas</p>
                </div>
                <div className="card-dark p-6 border-primary">
                  <p className="text-secondary-400 text-sm mb-2">Total</p>
                  <p className="text-3xl font-bold gradient-text">{earnings.total.toLocaleString()}</p>
                  <p className="text-secondary-400 text-sm">moedas</p>
                </div>
              </div>

              <div className="card-dark p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Solicitar Saque</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-secondary-400 text-sm mb-2">Saldo Disponível</p>
                    <div className="flex items-center gap-2">
                      <CoinIcon className="w-8 h-8 text-yellow-400" />
                      <span className="text-4xl font-bold text-white">{earnings.total.toLocaleString()}</span>
                    </div>
                    <p className="text-secondary-400 text-sm mt-2">
                      Equivalente a R$ {(earnings.total * 0.10).toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                  <div className="flex flex-col justify-center">
                    <Button variant="primary" fullWidth>
                      <WalletIcon className="w-5 h-5" />
                      Solicitar Saque
                    </Button>
                    <p className="text-secondary-500 text-xs text-center mt-2">
                      Mínimo para saque: 1.000 moedas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Streams Content */}
          {activeTab === 'streams' && (
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Histórico de Transmissões</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-secondary-400 text-sm border-b border-secondary-700">
                        <th className="pb-3">Título</th>
                        <th className="pb-3">Data</th>
                        <th className="pb-3">Duração</th>
                        <th className="pb-3">Viewers</th>
                        <th className="pb-3">Ganhos</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentStreams.map((stream) => (
                        <tr key={stream.id} className="border-b border-secondary-700/50">
                          <td className="py-4 text-white">{stream.title}</td>
                          <td className="py-4 text-secondary-400">{stream.date}</td>
                          <td className="py-4 text-secondary-400">{stream.duration}</td>
                          <td className="py-4 text-secondary-400">{stream.viewers.toLocaleString()}</td>
                          <td className="py-4">
                            <div className="flex items-center gap-1">
                              <CoinIcon className="w-4 h-4 text-yellow-400" />
                              <span className="text-white">{stream.earnings}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings Content */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div className="card-dark p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Perfil</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-secondary-300 text-sm mb-2">Nome de Exibição</label>
                    <input
                      type="text"
                      defaultValue={currentModel.name}
                      className="w-full bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-secondary-300 text-sm mb-2">Bio</label>
                    <textarea
                      defaultValue={currentModel.bio}
                      rows={3}
                      className="w-full bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-secondary-300 text-sm mb-2">Taxa por Minuto (Privado)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={currentModel.privateRate}
                        className="w-32 bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                      />
                      <span className="text-secondary-400">moedas/min</span>
                    </div>
                  </div>
                  <Button variant="primary">Salvar Alterações</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
