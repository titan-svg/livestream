'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { VideoIcon, LockIcon, UserIcon, EyeIcon, CheckIcon } from '@/components/ui/Icons';

function RegistroForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tipoParam = searchParams.get('tipo');

  const [userType, setUserType] = useState<'usuario' | 'modelo'>(
    tipoParam === 'modelo' ? 'modelo' : 'usuario'
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType === 'modelo') {
      router.push('/modelo');
    } else {
      router.push('/salas');
    }
  };

  return (
    <div className="card-dark p-8">
      <h1 className="text-2xl font-bold text-white text-center mb-2">Criar Conta</h1>
      <p className="text-secondary-400 text-center mb-6">Junte-se à nossa comunidade</p>

      {/* User Type Selector */}
      <div className="flex gap-2 mb-6 p-1 bg-secondary-700 rounded-lg">
        {[
          { value: 'usuario', label: 'Quero Assistir', desc: 'Criar conta de espectador' },
          { value: 'modelo', label: 'Quero Transmitir', desc: 'Criar conta de criador' },
        ].map((type) => (
          <button
            key={type.value}
            onClick={() => setUserType(type.value as typeof userType)}
            className={`flex-1 py-3 px-3 rounded-md text-sm font-medium transition-colors ${
              userType === type.value
                ? 'bg-gradient-to-r from-primary to-accent text-white'
                : 'text-secondary-400 hover:text-white'
            }`}
          >
            <span className="block">{type.label}</span>
            <span className="block text-xs opacity-70">{type.desc}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-secondary-300 text-sm mb-2">Nome Completo</label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-secondary-700 border border-secondary-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary transition-colors"
              placeholder="Seu nome"
            />
          </div>
        </div>

        <div>
          <label className="block text-secondary-300 text-sm mb-2">Email</label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-secondary-700 border border-secondary-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary transition-colors"
              placeholder="seu@email.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-secondary-300 text-sm mb-2">Senha</label>
          <div className="relative">
            <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-secondary-700 border border-secondary-600 rounded-lg pl-10 pr-12 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary transition-colors"
              placeholder="Mínimo 8 caracteres"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400 hover:text-white"
            >
              <EyeIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-secondary-300 text-sm mb-2">Confirmar Senha</label>
          <div className="relative">
            <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full bg-secondary-700 border border-secondary-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary transition-colors"
              placeholder="Repita a senha"
            />
          </div>
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <div className={`w-5 h-5 rounded border flex items-center justify-center mt-0.5 transition-colors ${
            formData.terms ? 'bg-primary border-primary' : 'border-secondary-600'
          }`}>
            {formData.terms && <CheckIcon className="w-3 h-3 text-white" />}
          </div>
          <input
            type="checkbox"
            checked={formData.terms}
            onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
            className="hidden"
          />
          <span className="text-secondary-300 text-sm">
            Eu concordo com os{' '}
            <a href="#" className="text-primary hover:underline">Termos de Uso</a> e{' '}
            <a href="#" className="text-primary hover:underline">Política de Privacidade</a>
          </span>
        </label>

        <Button type="submit" variant="primary" fullWidth size="lg">
          Criar Conta
        </Button>
      </form>

      {userType === 'modelo' && (
        <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
          <p className="text-accent text-sm text-center">
            Contas de criador precisam ser aprovadas pela equipe antes de iniciar transmissões.
          </p>
        </div>
      )}

      <p className="text-secondary-400 text-center mt-6">
        Já tem uma conta?{' '}
        <Link href="/login" className="text-primary hover:underline">Entrar</Link>
      </p>
    </div>
  );
}

export default function RegistroPage() {
  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <VideoIcon className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">LiveStream</span>
          </Link>
        </div>

        <Suspense fallback={
          <div className="card-dark p-8 text-center">
            <p className="text-secondary-400">Carregando...</p>
          </div>
        }>
          <RegistroForm />
        </Suspense>
      </div>
    </div>
  );
}
