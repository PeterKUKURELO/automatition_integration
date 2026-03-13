import { useState } from 'react';
import { ConfigView } from '../components/config-view';
import type { AppConfig } from '../types';
import { appConfig } from '../data/mockData';

export default function ConfigPage() {
  const [config] = useState<AppConfig>(appConfig);

  return (
    <div className="container mx-auto px-6 py-8">
      <ConfigView config={config} />
    </div>
  );
}
