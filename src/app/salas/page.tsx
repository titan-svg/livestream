'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { VideoIcon, LiveIcon, UsersIcon, StarIcon, CoinIcon, HomeIcon, UserIcon, WalletIcon, SettingsIcon, LogoutIcon, MenuIcon, CloseIcon } from '@/components/ui/Icons';
import { models, streams, categories, currentUser } from '@/data/mockData';

export default function SalasPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredModels = selectedCategory === 'Todos'
    ? models
    : models.filter(m => m.category === selectedCategory);

  const liveModels = filteredModels.filter(m => m.isLive);
  const offlineModels = filteredModels.filter(m => !m.isLive);

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-secondary-800/95 backdrop-blur-md border-b border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <VideoIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">LiveStream</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/salas" className="flex items-center gap-2 text-primary font-medium">
                <HomeIcon className="w-5 h-5" />
                Salas
              </Link>
            </nav>

            {/* User Info */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary-700 rounded-full">
                <CoinIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-medium">{currentUser.coins}</span>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover border-2 border-primary"
                />
                <div className="text-right">
                  <p className="text-white text-sm font-medium">{currentUser.name}</p>
                  {currentUser.isVIP && (
                    <span className="text-xs text-yellow-400">VIP</span>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-secondary-800 border-t border-secondary-700 px-4 py-4">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-secondary-700">
              <Image
                src={currentUser.avatar}
                alt={currentUser.name}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover border-2 border-primary"
              />
              <div>
                <p className="text-white font-medium">{currentUser.name}</p>
                <div className="flex items-center gap-2">
                  <CoinIcon className="w-4 h-4 text-yellow-400" />
                  <span className="text-secondary-300 text-sm">{currentUser.coins} moedas</span>
                </div>
              </div>
            </div>
            <nav className="space-y-2">
              <Link href="/salas" className="flex items-center gap-3 px-3 py-2 rounded-lg text-primary bg-primary/10">
                <HomeIcon className="w-5 h-5" />
                Salas
              </Link>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary-300 hover:text-white hover:bg-secondary-700">
                <WalletIcon className="w-5 h-5" />
                Comprar Moedas
              </Link>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary-300 hover:text-white hover:bg-secondary-700">
                <SettingsIcon className="w-5 h-5" />
                Configurações
              </Link>
              <Link href="/login" className="flex items-center gap-3 px-3 py-2 rounded-lg text-secondary-300 hover:text-white hover:bg-secondary-700">
                <LogoutIcon className="w-5 h-5" />
                Sair
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="pt-20 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Salas ao Vivo</h1>
            <p className="text-secondary-300">Explore transmissões e conecte-se com seus criadores favoritos</p>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : 'bg-secondary-700 text-secondary-300 hover:text-white hover:bg-secondary-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Live Now Section */}
          {liveModels.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/20 border border-red-500/30">
                  <LiveIcon className="w-4 h-4 text-red-500 live-pulse" />
                  <span className="text-red-400 text-sm font-medium">Ao Vivo Agora</span>
                </div>
                <span className="text-secondary-400 text-sm">{liveModels.length} transmissões</span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {liveModels.map((model) => {
                  const stream = streams.find(s => s.modelId === model.id);
                  return (
                    <Link href={`/sala/${model.id}`} key={model.id}>
                      <div className="card-dark overflow-hidden hover:border-primary/50 transition-all duration-300 group cursor-pointer">
                        <div className="relative">
                          <Image
                            src={stream?.thumbnail || model.coverImage}
                            alt={model.name}
                            width={400}
                            height={225}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 to-transparent" />
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-500/90 text-white text-xs font-medium">
                              <LiveIcon className="w-2.5 h-2.5 live-pulse" />
                              AO VIVO
                            </div>
                          </div>
                          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-secondary-900/80 text-white text-xs">
                            <UsersIcon className="w-3 h-3" />
                            {model.viewers.toLocaleString()}
                          </div>
                          <div className="absolute bottom-3 left-3 flex items-center gap-2">
                            <Image
                              src={model.avatar}
                              alt={model.name}
                              width={40}
                              height={40}
                              className="w-10 h-10 rounded-full object-cover border-2 border-white"
                            />
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-white font-semibold">{model.name}</h3>
                            {model.isVerified && (
                              <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[10px] text-white">✓</span>
                            )}
                          </div>
                          <p className="text-secondary-400 text-sm mb-3">@{model.username}</p>
                          <p className="text-secondary-300 text-sm line-clamp-1 mb-3">
                            {stream?.title || 'Transmitindo ao vivo'}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm">
                              <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs">
                                {model.category}
                              </span>
                              <div className="flex items-center gap-1 text-yellow-400">
                                <StarIcon className="w-4 h-4" />
                                {model.rating}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Offline Creators Section */}
          {offlineModels.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl font-semibold text-white">Criadores Offline</h2>
                <span className="text-secondary-400 text-sm">{offlineModels.length} criadores</span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {offlineModels.map((model) => (
                  <div key={model.id} className="card-dark overflow-hidden opacity-75">
                    <div className="relative">
                      <Image
                        src={model.coverImage}
                        alt={model.name}
                        width={400}
                        height={225}
                        className="w-full h-48 object-cover grayscale"
                      />
                      <div className="absolute inset-0 bg-secondary-900/60" />
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-1 rounded-full bg-secondary-700 text-secondary-300 text-xs">
                          Offline
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <Image
                          src={model.avatar}
                          alt={model.name}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full object-cover border-2 border-secondary-500 grayscale"
                        />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-white font-semibold">{model.name}</h3>
                        {model.isVerified && (
                          <span className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[10px] text-white">✓</span>
                        )}
                      </div>
                      <p className="text-secondary-400 text-sm mb-3">@{model.username}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-sm">
                          <span className="px-2 py-0.5 rounded-full bg-secondary-700 text-secondary-400 text-xs">
                            {model.category}
                          </span>
                          <div className="flex items-center gap-1 text-secondary-400">
                            <UsersIcon className="w-4 h-4" />
                            {(model.followers / 1000).toFixed(1)}K
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
