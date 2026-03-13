'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { VideoIcon, LiveIcon, UsersIcon, StarIcon, CoinIcon, HeartIcon, GiftIcon, SendIcon, LockIcon, ArrowRightIcon, CloseIcon, CheckIcon } from '@/components/ui/Icons';
import { models, chatMessages, currentUser } from '@/data/mockData';

export default function SalaPage() {
  const params = useParams();
  const modelId = params.id as string;
  const model = models.find(m => m.id === modelId) || models[0];

  const [message, setMessage] = useState('');
  const [showPrivateModal, setShowPrivateModal] = useState(false);
  const [showTipModal, setShowTipModal] = useState(false);
  const [selectedTip, setSelectedTip] = useState(0);
  const [isFollowing, setIsFollowing] = useState(currentUser.following.includes(model.id));

  const tipAmounts = [10, 25, 50, 100, 200, 500];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      // Demo - just clear the message
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-secondary-800/95 backdrop-blur-md border-b border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/salas" className="flex items-center gap-2 text-secondary-300 hover:text-white">
              <ArrowRightIcon className="w-5 h-5 rotate-180" />
              <span>Voltar</span>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <VideoIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white hidden sm:block">LiveStream</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary-700 rounded-full">
                <CoinIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-medium">{currentUser.coins}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Video Player */}
            <div className="lg:col-span-2">
              <div className="card-dark overflow-hidden">
                {/* Video Area */}
                <div className="relative aspect-video bg-secondary-900">
                  <Image
                    src={model.coverImage}
                    alt={model.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 to-transparent" />

                  {/* Live Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/90 text-white font-medium">
                      <LiveIcon className="w-3 h-3 live-pulse" />
                      AO VIVO
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-800/90 text-white">
                      <UsersIcon className="w-4 h-4" />
                      {model.viewers.toLocaleString()} assistindo
                    </div>
                  </div>

                  {/* Play Button Overlay (for demo) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Stream Info */}
                <div className="p-4 border-t border-secondary-700">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <Image
                        src={model.avatar}
                        alt={model.name}
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-xl object-cover border-2 border-primary"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h1 className="text-xl font-bold text-white">{model.name}</h1>
                          {model.isVerified && (
                            <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                              <CheckIcon className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                        <p className="text-secondary-400">@{model.username}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-sm">
                            {model.category}
                          </span>
                          <div className="flex items-center gap-1 text-yellow-400 text-sm">
                            <StarIcon className="w-4 h-4" />
                            {model.rating}
                          </div>
                          <div className="flex items-center gap-1 text-secondary-400 text-sm">
                            <UsersIcon className="w-4 h-4" />
                            {(model.followers / 1000).toFixed(1)}K seguidores
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant={isFollowing ? 'ghost' : 'primary'}
                        size="sm"
                        onClick={() => setIsFollowing(!isFollowing)}
                      >
                        <HeartIcon className={`w-4 h-4 ${isFollowing ? 'fill-primary text-primary' : ''}`} />
                        {isFollowing ? 'Seguindo' : 'Seguir'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <button
                  onClick={() => setShowTipModal(true)}
                  className="card-dark p-4 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 flex items-center justify-center group-hover:from-yellow-500/30 group-hover:to-yellow-600/30 transition-colors">
                    <GiftIcon className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">Enviar Gorjeta</p>
                    <p className="text-secondary-400 text-sm">Apoie o criador</p>
                  </div>
                </button>
                <button
                  onClick={() => setShowPrivateModal(true)}
                  className="card-dark p-4 flex items-center justify-center gap-3 hover:border-accent/50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent/20 to-accent-600/20 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent-600/30 transition-colors">
                    <LockIcon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">Sessão Privada</p>
                    <p className="text-secondary-400 text-sm">{model.privateRate} moedas/min</p>
                  </div>
                </button>
              </div>

              {/* Bio */}
              <div className="card-dark p-4 mt-4">
                <h3 className="text-white font-semibold mb-2">Sobre</h3>
                <p className="text-secondary-300">{model.bio}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {model.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 rounded-full bg-secondary-700 text-secondary-300 text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat */}
            <div className="lg:col-span-1">
              <div className="card-dark h-[calc(100vh-120px)] flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b border-secondary-700">
                  <h2 className="text-white font-semibold">Chat ao Vivo</h2>
                  <p className="text-secondary-400 text-sm">{model.viewers.toLocaleString()} participantes</p>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="flex items-start gap-3">
                      <Image
                        src={msg.userAvatar}
                        alt={msg.userName}
                        width={36}
                        height={36}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${msg.isVIP ? 'text-yellow-400' : 'text-white'}`}>
                            {msg.userName}
                          </span>
                          {msg.isVIP && (
                            <span className="px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-400 text-[10px] font-medium">
                              VIP
                            </span>
                          )}
                          <span className="text-secondary-500 text-xs">{msg.timestamp}</span>
                        </div>
                        {msg.tip && (
                          <div className="flex items-center gap-1 mt-1 px-2 py-1 rounded bg-yellow-500/10 w-fit">
                            <CoinIcon className="w-4 h-4 text-yellow-400" />
                            <span className="text-yellow-400 text-sm font-medium">+{msg.tip} moedas</span>
                          </div>
                        )}
                        <p className="text-secondary-300 text-sm mt-1">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-secondary-700">
                  <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Digite uma mensagem..."
                      className="flex-1 bg-secondary-700 border border-secondary-600 rounded-lg px-4 py-2.5 text-white placeholder-secondary-400 focus:outline-none focus:border-primary transition-colors text-sm"
                    />
                    <button
                      type="submit"
                      className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                    >
                      <SendIcon className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary-900/80 backdrop-blur-sm">
          <div className="card-dark p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Enviar Gorjeta</h3>
              <button onClick={() => setShowTipModal(false)} className="text-secondary-400 hover:text-white">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <Image
                src={model.avatar}
                alt={model.name}
                width={56}
                height={56}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div>
                <p className="text-white font-semibold">{model.name}</p>
                <p className="text-secondary-400 text-sm">@{model.username}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {tipAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setSelectedTip(amount)}
                  className={`p-3 rounded-lg border-2 transition-colors ${
                    selectedTip === amount
                      ? 'border-primary bg-primary/10'
                      : 'border-secondary-700 hover:border-secondary-600'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CoinIcon className="w-5 h-5 text-yellow-400" />
                    <span className="text-white font-semibold">{amount}</span>
                  </div>
                  <p className="text-secondary-400 text-xs">moedas</p>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between mb-4 p-3 bg-secondary-700/50 rounded-lg">
              <span className="text-secondary-300">Seu saldo:</span>
              <div className="flex items-center gap-1">
                <CoinIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-semibold">{currentUser.coins}</span>
              </div>
            </div>
            <Button
              variant="primary"
              fullWidth
              disabled={!selectedTip || selectedTip > currentUser.coins}
              onClick={() => setShowTipModal(false)}
            >
              <GiftIcon className="w-5 h-5" />
              Enviar {selectedTip} moedas
            </Button>
          </div>
        </div>
      )}

      {/* Private Session Modal */}
      {showPrivateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary-900/80 backdrop-blur-sm">
          <div className="card-dark p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Sessão Privada</h3>
              <button onClick={() => setShowPrivateModal(false)} className="text-secondary-400 hover:text-white">
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <Image
                src={model.avatar}
                alt={model.name}
                width={56}
                height={56}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div>
                <p className="text-white font-semibold">{model.name}</p>
                <p className="text-secondary-400 text-sm">@{model.username}</p>
              </div>
            </div>
            <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-secondary-300">Taxa por minuto:</span>
                <div className="flex items-center gap-1">
                  <CoinIcon className="w-5 h-5 text-yellow-400" />
                  <span className="text-white font-semibold">{model.privateRate}</span>
                </div>
              </div>
              <p className="text-secondary-400 text-sm">
                Você poderá solicitar uma sessão privada exclusiva com {model.name}.
                O criador precisará aceitar sua solicitação.
              </p>
            </div>
            <div className="flex items-center justify-between mb-4 p-3 bg-secondary-700/50 rounded-lg">
              <span className="text-secondary-300">Seu saldo:</span>
              <div className="flex items-center gap-1">
                <CoinIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-semibold">{currentUser.coins}</span>
              </div>
            </div>
            <Button
              variant="accent"
              fullWidth
              disabled={currentUser.coins < model.privateRate * 5}
              onClick={() => setShowPrivateModal(false)}
            >
              <LockIcon className="w-5 h-5" />
              Solicitar Sessão Privada
            </Button>
            <p className="text-secondary-500 text-xs text-center mt-3">
              Mínimo de 5 minutos ({model.privateRate * 5} moedas)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
