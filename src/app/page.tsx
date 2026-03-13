'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { VideoIcon, LiveIcon, UsersIcon, CoinIcon, ShieldIcon, ChatIcon, LockIcon, PlayIcon, StarIcon, CheckIcon } from '@/components/ui/Icons';
import { models, streams } from '@/data/mockData';

export default function Home() {
  const liveModels = models.filter(m => m.isLive);

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-secondary-800/95 backdrop-blur-md border-b border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <VideoIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">LiveStream</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#recursos" className="text-secondary-300 hover:text-white transition-colors">Recursos</a>
              <a href="#lives" className="text-secondary-300 hover:text-white transition-colors">Ao Vivo</a>
              <a href="#modelos" className="text-secondary-300 hover:text-white transition-colors">Criadores</a>
              <a href="#planos" className="text-secondary-300 hover:text-white transition-colors">Planos</a>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm">Entrar</Button>
              </Link>
              <Link href="/registro">
                <Button variant="primary" size="sm">Criar Conta</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <LiveIcon className="w-4 h-4 text-primary live-pulse" />
                <span className="text-primary text-sm font-medium">Streaming ao Vivo com WebRTC</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Conecte-se com seus
                <span className="gradient-text"> criadores favoritos</span>
              </h1>
              <p className="text-xl text-secondary-300 mb-8 leading-relaxed">
                Plataforma de streaming ao vivo com tecnologia WebRTC. Assista transmissões,
                participe do chat em tempo real e solicite sessões privadas exclusivas.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/salas">
                  <Button variant="primary" size="lg">
                    <PlayIcon className="w-5 h-5" />
                    Assistir Agora
                  </Button>
                </Link>
                <Link href="/registro?tipo=modelo">
                  <Button variant="outline" size="lg">
                    Seja um Criador
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-10">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">15K+</p>
                  <p className="text-secondary-400 text-sm">Usuários</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">200+</p>
                  <p className="text-secondary-400 text-sm">Criadores</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">24/7</p>
                  <p className="text-secondary-400 text-sm">Lives</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden glow-primary">
                <Image
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop"
                  alt="Live Streaming"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/90 text-white text-sm font-medium">
                      <LiveIcon className="w-3 h-3 live-pulse" />
                      AO VIVO
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-800/90 text-white text-sm">
                      <UsersIcon className="w-4 h-4" />
                      1.2K assistindo
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 card-dark p-4 animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                    <CoinIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">+50 moedas</p>
                    <p className="text-secondary-400 text-xs">Gorjeta recebida</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 px-4 bg-secondary-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Recursos da <span className="gradient-text">Plataforma</span>
            </h2>
            <p className="text-secondary-300 text-lg max-w-2xl mx-auto">
              Tecnologia de ponta para a melhor experiência de streaming ao vivo
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: VideoIcon,
                title: 'Streaming WebRTC',
                description: 'Transmissão de alta qualidade com latência ultra baixa usando tecnologia WebRTC.'
              },
              {
                icon: ChatIcon,
                title: 'Chat em Tempo Real',
                description: 'Interaja com criadores e outros espectadores através do chat ao vivo.'
              },
              {
                icon: LockIcon,
                title: 'Sessões Privadas',
                description: 'Solicite transmissões privadas exclusivas com seus criadores favoritos.'
              },
              {
                icon: CoinIcon,
                title: 'Sistema de Moedas',
                description: 'Envie gorjetas e presentes virtuais para apoiar seus criadores.'
              },
              {
                icon: ShieldIcon,
                title: 'Segurança Total',
                description: 'Criptografia de ponta a ponta e verificação de identidade.'
              },
              {
                icon: UsersIcon,
                title: 'Comunidade Ativa',
                description: 'Conecte-se com milhares de usuários e criadores de conteúdo.'
              }
            ].map((feature, index) => (
              <div key={index} className="card-dark p-6 hover:border-primary/50 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-secondary-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Streams Section */}
      <section id="lives" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                <span className="gradient-text">Ao Vivo</span> Agora
              </h2>
              <p className="text-secondary-300">Transmissões acontecendo neste momento</p>
            </div>
            <Link href="/salas">
              <Button variant="outline">Ver Todas</Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {streams.map((stream) => {
              const model = models.find(m => m.id === stream.modelId);
              return (
                <Link href={`/sala/${stream.id}`} key={stream.id}>
                  <div className="card-dark overflow-hidden hover:border-primary/50 transition-all duration-300 group cursor-pointer">
                    <div className="relative">
                      <Image
                        src={stream.thumbnail}
                        alt={stream.title}
                        width={400}
                        height={225}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-500/90 text-white text-xs font-medium">
                          <LiveIcon className="w-2.5 h-2.5 live-pulse" />
                          AO VIVO
                        </div>
                      </div>
                      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full bg-secondary-900/80 text-white text-xs">
                        <UsersIcon className="w-3 h-3" />
                        {stream.viewers.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <Image
                          src={model?.avatar || ''}
                          alt={model?.name || ''}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full object-cover border-2 border-primary"
                        />
                        <div>
                          <p className="text-white font-medium text-sm">{model?.name}</p>
                          <p className="text-secondary-400 text-xs">@{model?.username}</p>
                        </div>
                      </div>
                      <p className="text-white font-medium text-sm line-clamp-2">{stream.title}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs">
                          {stream.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Creators Section */}
      <section id="modelos" className="py-20 px-4 bg-secondary-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Criadores em <span className="gradient-text">Destaque</span>
            </h2>
            <p className="text-secondary-300 text-lg">Conheça nossos criadores mais populares</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveModels.slice(0, 6).map((model) => (
              <div key={model.id} className="card-dark overflow-hidden hover:border-primary/50 transition-all duration-300">
                <div className="relative h-32">
                  <Image
                    src={model.coverImage}
                    alt={model.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-800 to-transparent" />
                </div>
                <div className="p-4 -mt-10 relative">
                  <div className="flex items-end gap-4 mb-4">
                    <div className="relative">
                      <Image
                        src={model.avatar}
                        alt={model.name}
                        width={80}
                        height={80}
                        className="w-20 h-20 rounded-xl object-cover border-4 border-secondary-800"
                      />
                      {model.isLive && (
                        <div className="absolute -bottom-1 -right-1 flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-medium">
                          <LiveIcon className="w-2 h-2 live-pulse" />
                          LIVE
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-white font-semibold">{model.name}</h3>
                        {model.isVerified && (
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <CheckIcon className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-secondary-400 text-sm">@{model.username}</p>
                    </div>
                  </div>
                  <p className="text-secondary-300 text-sm mb-4 line-clamp-2">{model.bio}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-secondary-300">
                        <UsersIcon className="w-4 h-4" />
                        {(model.followers / 1000).toFixed(1)}K
                      </div>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <StarIcon className="w-4 h-4" />
                        {model.rating}
                      </div>
                    </div>
                    <Link href={`/sala/${model.id}`}>
                      <Button variant="primary" size="sm">
                        <PlayIcon className="w-4 h-4" />
                        Assistir
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planos" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Pacotes de <span className="gradient-text">Moedas</span>
            </h2>
            <p className="text-secondary-300 text-lg">Adquira moedas para enviar gorjetas e solicitar sessões privadas</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { coins: 100, price: 19.90, popular: false },
              { coins: 500, price: 79.90, popular: true },
              { coins: 1000, price: 149.90, popular: false },
            ].map((plan, index) => (
              <div key={index} className={`card-dark p-6 relative ${plan.popular ? 'border-primary glow-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-medium">
                    Mais Popular
                  </div>
                )}
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                    <CoinIcon className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-4xl font-bold text-white mb-1">{plan.coins}</p>
                  <p className="text-secondary-400 mb-4">moedas</p>
                  <p className="text-3xl font-bold text-white mb-6">
                    R$ {plan.price.toFixed(2).replace('.', ',')}
                  </p>
                  <Button variant={plan.popular ? 'primary' : 'outline'} fullWidth>
                    Comprar Agora
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="card-dark p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Pronto para começar?
              </h2>
              <p className="text-secondary-300 text-lg mb-8 max-w-2xl mx-auto">
                Crie sua conta gratuitamente e comece a assistir transmissões ao vivo
                dos melhores criadores de conteúdo.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/registro">
                  <Button variant="primary" size="lg">
                    Criar Conta Grátis
                  </Button>
                </Link>
                <Link href="/registro?tipo=modelo">
                  <Button variant="accent" size="lg">
                    Tornar-se Criador
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-800 border-t border-secondary-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <VideoIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">LiveStream</span>
              </div>
              <p className="text-secondary-400 text-sm">
                Plataforma de streaming ao vivo com tecnologia WebRTC para a melhor experiência de transmissão.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Ao Vivo</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Criadores</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Categorias</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Ranking</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Para Criadores</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Começar a Transmitir</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Monetização</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Recursos</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Suporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Termos de Uso</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Privacidade</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Cookies</a></li>
                <li><a href="#" className="text-secondary-400 hover:text-white transition-colors text-sm">Contato</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-700 pt-8 text-center">
            <p className="text-secondary-400 text-sm">
              &copy; 2026 LiveStream. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
