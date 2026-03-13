'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { VideoIcon, UsersIcon, CoinIcon, ChartIcon, SettingsIcon, HomeIcon, LogoutIcon, ShieldIcon, CheckIcon, CloseIcon, EyeIcon, UserIcon, LockIcon } from '@/components/ui/Icons';
import { models, pendingModels, adminStats } from '@/data/mockData';

const allUsers = [
  { id: '1', name: 'João Silva', email: 'joao@email.com', type: 'user', status: 'active', coins: 500, joinedDate: '2025-01-10' },
  { id: '2', name: 'Maria Santos', email: 'maria@email.com', type: 'user', status: 'active', coins: 1200, joinedDate: '2025-02-15' },
  { id: '3', name: 'Pedro Costa', email: 'pedro@email.com', type: 'user', status: 'blocked', coins: 0, joinedDate: '2025-03-01' },
  { id: '4', name: 'Ana Oliveira', email: 'ana@email.com', type: 'user', status: 'active', coins: 350, joinedDate: '2025-02-28' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedModel, setSelectedModel] = useState<typeof pendingModels[0] | null>(null);

  const approvedModels = models.filter(m => m.isVerified);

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
            { id: 'models', label: 'Criadores', icon: VideoIcon },
            { id: 'users', label: 'Usuários', icon: UsersIcon },
            { id: 'approvals', label: 'Aprovações', icon: ShieldIcon, badge: pendingModels.length },
            { id: 'settings', label: 'Configurações', icon: SettingsIcon },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-white'
                  : 'text-secondary-400 hover:text-white hover:bg-secondary-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-medium">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <ShieldIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white font-medium">Admin</p>
              <p className="text-secondary-400 text-sm">Administrador</p>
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
                {activeTab === 'dashboard' && 'Dashboard Admin'}
                {activeTab === 'models' && 'Gerenciar Criadores'}
                {activeTab === 'users' && 'Gerenciar Usuários'}
                {activeTab === 'approvals' && 'Aprovações Pendentes'}
                {activeTab === 'settings' && 'Configurações'}
              </h1>
              <p className="text-secondary-400">Painel de administração da plataforma</p>
            </div>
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
                    <span className="text-secondary-400 text-sm">Total Usuários</span>
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <UsersIcon className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{adminStats.totalUsers.toLocaleString()}</p>
                  <p className="text-green-400 text-sm">+12% este mês</p>
                </div>
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Total Criadores</span>
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <VideoIcon className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{adminStats.totalModels}</p>
                  <p className="text-green-400 text-sm">+8% este mês</p>
                </div>
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Streams Ativos</span>
                    <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                      <VideoIcon className="w-5 h-5 text-red-400" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{adminStats.activeStreams}</p>
                  <p className="text-secondary-400 text-sm">Ao vivo agora</p>
                </div>
                <div className="card-dark p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary-400 text-sm">Receita do Mês</span>
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <CoinIcon className="w-5 h-5 text-green-400" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">R$ {adminStats.monthlyRevenue.toLocaleString()}</p>
                  <p className="text-green-400 text-sm">+18% vs mês anterior</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('approvals')}
                  className="card-dark p-6 text-left hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                      <ShieldIcon className="w-7 h-7 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">{adminStats.pendingApprovals}</p>
                      <p className="text-secondary-400">Aprovações Pendentes</p>
                    </div>
                  </div>
                </button>
                <div className="card-dark p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center">
                      <LockIcon className="w-7 h-7 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">{adminStats.privateRequests}</p>
                      <p className="text-secondary-400">Sessões Privadas Hoje</p>
                    </div>
                  </div>
                </div>
                <div className="card-dark p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                      <ChartIcon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">R$ {adminStats.totalRevenue.toLocaleString()}</p>
                      <p className="text-secondary-400">Receita Total</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Creators */}
              <div className="card-dark p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Top Criadores</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-secondary-400 text-sm border-b border-secondary-700">
                        <th className="pb-3">Criador</th>
                        <th className="pb-3">Seguidores</th>
                        <th className="pb-3">Streams</th>
                        <th className="pb-3">Ganhos</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {approvedModels.slice(0, 5).map((model) => (
                        <tr key={model.id} className="border-b border-secondary-700/50">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <Image
                                src={model.avatar}
                                alt={model.name}
                                width={40}
                                height={40}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                              <div>
                                <p className="text-white font-medium">{model.name}</p>
                                <p className="text-secondary-400 text-sm">@{model.username}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 text-secondary-300">{(model.followers / 1000).toFixed(1)}K</td>
                          <td className="py-4 text-secondary-300">{model.totalStreams}</td>
                          <td className="py-4">
                            <div className="flex items-center gap-1">
                              <CoinIcon className="w-4 h-4 text-yellow-400" />
                              <span className="text-white">{model.earnings.toLocaleString()}</span>
                            </div>
                          </td>
                          <td className="py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              model.isLive ? 'bg-red-500/20 text-red-400' : 'bg-secondary-700 text-secondary-400'
                            }`}>
                              {model.isLive ? 'Ao Vivo' : 'Offline'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Models Content */}
          {activeTab === 'models' && (
            <div className="card-dark p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Todos os Criadores ({models.length})</h3>
                <input
                  type="search"
                  placeholder="Buscar criador..."
                  className="bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-2 text-white placeholder-secondary-400 focus:outline-none focus:border-primary w-64"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-secondary-400 text-sm border-b border-secondary-700">
                      <th className="pb-3">Criador</th>
                      <th className="pb-3">Categoria</th>
                      <th className="pb-3">Seguidores</th>
                      <th className="pb-3">Rating</th>
                      <th className="pb-3">Verificado</th>
                      <th className="pb-3">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map((model) => (
                      <tr key={model.id} className="border-b border-secondary-700/50">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <Image
                              src={model.avatar}
                              alt={model.name}
                              width={40}
                              height={40}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <p className="text-white font-medium">{model.name}</p>
                              <p className="text-secondary-400 text-sm">@{model.username}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs">
                            {model.category}
                          </span>
                        </td>
                        <td className="py-4 text-secondary-300">{(model.followers / 1000).toFixed(1)}K</td>
                        <td className="py-4 text-yellow-400">{model.rating}</td>
                        <td className="py-4">
                          {model.isVerified ? (
                            <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                              <CheckIcon className="w-4 h-4 text-green-400" />
                            </span>
                          ) : (
                            <span className="w-6 h-6 rounded-full bg-secondary-700 flex items-center justify-center">
                              <CloseIcon className="w-4 h-4 text-secondary-400" />
                            </span>
                          )}
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <button className="w-8 h-8 rounded-lg bg-secondary-700 flex items-center justify-center text-secondary-400 hover:text-white hover:bg-secondary-600">
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button className="w-8 h-8 rounded-lg bg-secondary-700 flex items-center justify-center text-secondary-400 hover:text-white hover:bg-secondary-600">
                              <SettingsIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Users Content */}
          {activeTab === 'users' && (
            <div className="card-dark p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Todos os Usuários</h3>
                <input
                  type="search"
                  placeholder="Buscar usuário..."
                  className="bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-2 text-white placeholder-secondary-400 focus:outline-none focus:border-primary w-64"
                />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-secondary-400 text-sm border-b border-secondary-700">
                      <th className="pb-3">Usuário</th>
                      <th className="pb-3">Email</th>
                      <th className="pb-3">Moedas</th>
                      <th className="pb-3">Desde</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user) => (
                      <tr key={user.id} className="border-b border-secondary-700/50">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-secondary-700 flex items-center justify-center">
                              <UserIcon className="w-5 h-5 text-secondary-400" />
                            </div>
                            <p className="text-white font-medium">{user.name}</p>
                          </div>
                        </td>
                        <td className="py-4 text-secondary-400">{user.email}</td>
                        <td className="py-4">
                          <div className="flex items-center gap-1">
                            <CoinIcon className="w-4 h-4 text-yellow-400" />
                            <span className="text-white">{user.coins}</span>
                          </div>
                        </td>
                        <td className="py-4 text-secondary-400">{user.joinedDate}</td>
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {user.status === 'active' ? 'Ativo' : 'Bloqueado'}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <button className="w-8 h-8 rounded-lg bg-secondary-700 flex items-center justify-center text-secondary-400 hover:text-white hover:bg-secondary-600">
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              user.status === 'active'
                                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                            }`}>
                              {user.status === 'active' ? (
                                <CloseIcon className="w-4 h-4" />
                              ) : (
                                <CheckIcon className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Approvals Content */}
          {activeTab === 'approvals' && (
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Criadores Aguardando Aprovação ({pendingModels.length})</h3>
                {pendingModels.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {pendingModels.map((model) => (
                      <div key={model.id} className="bg-secondary-700/50 rounded-xl p-4">
                        <div className="flex items-start gap-4">
                          <Image
                            src={model.avatar}
                            alt={model.name}
                            width={80}
                            height={80}
                            className="w-20 h-20 rounded-xl object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="text-white font-semibold">{model.name}</h4>
                            <p className="text-secondary-400 text-sm">@{model.username}</p>
                            <p className="text-secondary-400 text-sm mt-1">Categoria: {model.category}</p>
                            <p className="text-secondary-400 text-sm">Desde: {model.joinedDate}</p>
                          </div>
                        </div>
                        <p className="text-secondary-300 text-sm mt-3 mb-4">{model.bio}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {model.tags.map((tag, index) => (
                            <span key={index} className="px-2 py-0.5 rounded-full bg-secondary-600 text-secondary-300 text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-3">
                          <Button variant="primary" size="sm" fullWidth>
                            <CheckIcon className="w-4 h-4" />
                            Aprovar
                          </Button>
                          <Button variant="ghost" size="sm" fullWidth>
                            <CloseIcon className="w-4 h-4" />
                            Rejeitar
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-secondary-400 text-center py-8">Nenhuma solicitação pendente</p>
                )}
              </div>
            </div>
          )}

          {/* Settings Content */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-2xl">
              <div className="card-dark p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Configurações da Plataforma</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-secondary-300 text-sm mb-2">Taxa de Conversão (Moedas para R$)</label>
                    <div className="flex items-center gap-2">
                      <span className="text-secondary-400">1 moeda =</span>
                      <input
                        type="number"
                        defaultValue={0.10}
                        step={0.01}
                        className="w-24 bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                      />
                      <span className="text-secondary-400">R$</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-secondary-300 text-sm mb-2">Taxa da Plataforma (%)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={20}
                        className="w-24 bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                      />
                      <span className="text-secondary-400">%</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-secondary-300 text-sm mb-2">Mínimo para Saque (Moedas)</label>
                    <input
                      type="number"
                      defaultValue={1000}
                      className="w-40 bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary"
                    />
                  </div>
                  <Button variant="primary">Salvar Configurações</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
