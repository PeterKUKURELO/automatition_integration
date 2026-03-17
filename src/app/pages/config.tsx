import { useState } from 'react';
import { ConfigView } from '../components/config-view';
import type { AppConfig, User } from '../types';
import { appConfig } from '../data/mockData';

interface ConfigPageProps {
  user: User;
}

export default function ConfigPage({ user }: ConfigPageProps) {
  const [config] = useState<AppConfig>(appConfig);

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Centro Administrativo</h1>
        <p className="mt-2 text-sm text-slate-600">
          {user.name}, aquí puedes revisar la configuración maestra y el contexto operativo del sistema.
        </p>
      </div>
      <ConfigView config={config} />
    </div>
  );
}
