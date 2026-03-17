import { useState, type FormEvent } from 'react';
import { LockKeyhole, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import payMeLogo from '../../assets/imgs/Pay-Me_Logo.png';
import { mockUsers } from '../data/mockData';
import type { User } from '../types';
import { getRoleLabel } from '../lib/role-access';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [selectedUserId, setSelectedUserId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const selectedUser = mockUsers.find((user) => user.id === selectedUserId);

  const handleUserChange = (userId: string) => {
    const user = mockUsers.find((item) => item.id === userId);
    setSelectedUserId(userId);
    setEmail(user?.email ?? '');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedUser) {
      setError('Selecciona un perfil para continuar.');
      return;
    }

    if (!email.trim() || !password.trim()) {
      setError('Selecciona el perfil e ingresa una contrasena para continuar.');
      return;
    }

    setError('');
    onLogin(selectedUser);
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="grid min-h-screen md:grid-cols-2">
        <section className="relative hidden items-center justify-center overflow-hidden bg-slate-950 md:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(201,60,245,0.35),_transparent_52%),radial-gradient(circle_at_bottom_right,_rgba(46,155,255,0.3),_transparent_45%)]" />
          <img src={payMeLogo} alt="Pay-me" className="relative h-48 w-auto object-contain px-10" />
        </section>

        <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-8 md:px-12">
          <div className="w-full max-w-md space-y-8">
            <div className="flex justify-center md:hidden">
              <div className="w-full rounded-2xl bg-slate-950 px-8 py-10">
                <img src={payMeLogo} alt="Pay-me" className="mx-auto h-24 w-auto object-contain" />
              </div>
            </div>

            <Card className="border-slate-200 bg-white shadow-xl">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl text-slate-900">Iniciar sesion</CardTitle>
                <CardDescription className="text-slate-500">
                  Accede con un perfil demo para probar la experiencia de comercial, integrador o administrador.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="userProfile" className="text-slate-700">
                      Perfil
                    </Label>
                    <Select value={selectedUserId} onValueChange={handleUserChange}>
                      <SelectTrigger id="userProfile" className="border-slate-300 bg-white text-slate-900 focus-visible:ring-slate-300">
                        <SelectValue placeholder="Selecciona un perfil" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockUsers.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {getRoleLabel(user.role)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-700">
                      Correo
                    </Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu.correo@pay-me.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        readOnly={Boolean(selectedUser)}
                        className="border-slate-300 bg-white pl-9 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-700">
                      Contrasena
                    </Label>
                    <div className="relative">
                      <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Ingresa tu contrasena"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="border-slate-300 bg-white pl-9 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300"
                      />
                    </div>
                  </div>

                  {error ? <p className="text-sm text-red-600">{error}</p> : null}

                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    Comercial: registra la información del comercio.
                    <br />
                    Integrador: revisa datos y gestiona checklist/scripts.
                    <br />
                    Administrador: monitorea métricas y configuración.
                  </div>

                  <Button
                    type="submit"
                    className="w-full border-0 bg-gradient-to-r from-[#C93CF5] via-[#7B61FF] to-[#4F7BFF] text-white hover:opacity-90"
                  >
                    Entrar
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
