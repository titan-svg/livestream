'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { VideoIcon, LockIcon, UserIcon, EyeIcon } from '@/components/ui/Icons';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<'usuario' | 'modelo' | 'admin'>('usuario');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - redirect based on user type
    if (userType === 'modelo') {
      router.push('/modelo');
    } else if (userType === 'admin') {
      router.push('/admin');
    } else {
      router.push('/salas');
    }
  };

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

        {/* Login Form */}
        <div className="card-dark p-8">
          <h1 className="text-2xl font-bold text-white text-center mb-2">Bem-vindo de volta</h1>
          <p className="text-secondary-400 text-center mb-6">Entre na sua conta para continuar</p>

          {/* User Type Selector */}
          <div className="flex gap-2 mb-6 p-1 bg-secondary-700 rounded-lg">
            {[
              { value: 'usuario', label: 'Usuário' },
              { value: 'modelo', label: 'Criador' },
              { value: 'admin', label: 'Admin' },
            ].map((type) => (
              <button
                key={type.value}
                onClick={() => setUserType(type.value as typeof userType)}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  userType === type.value
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : 'text-secondary-400 hover:text-white'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-secondary-300 text-sm mb-2">Email</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-secondary-700 border border-secondary-600 rounded-lg pl-10 pr-4 py-3 text-white placeholder-secondary-400 focus:outline-none focus:border-primary transition-colors"
                  placeholder={
                    userType === 'admin'
                      ? 'admin@livestream.com'
                      : userType === 'modelo'
                        ? 'modelo@email.com'
                        : 'usuario@email.com'
                  }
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
                  placeholder="demo123"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-secondary-600 text-primary focus:ring-primary" />
                <span className="text-secondary-300 text-sm">Lembrar-me</span>
              </label>
              <a href="#" className="text-primary text-sm hover:underline">Esqueceu a senha?</a>
            </div>

            <Button type="submit" variant="primary" fullWidth size="lg">
              Entrar
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-secondary-700/50 rounded-lg">
            <p className="text-secondary-300 text-xs text-center mb-2">Credenciais de demonstração:</p>
            <div className="text-center text-xs">
              <p className="text-secondary-400">
                <span className="text-primary">Usuário:</span> usuario@email.com / demo123
              </p>
              <p className="text-secondary-400">
                <span className="text-accent">Criador:</span> modelo@email.com / demo123
              </p>
              <p className="text-secondary-400">
                <span className="text-white">Admin:</span> admin@livestream.com / admin123
              </p>
            </div>
          </div>

          <p className="text-secondary-400 text-center mt-6">
            Não tem uma conta?{' '}
            <Link href="/registro" className="text-primary hover:underline">Cadastre-se</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
