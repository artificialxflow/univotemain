/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Landing from '@/src/components/Landing';
import Dashboard from '@/src/components/Dashboard';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <div className="min-h-screen font-sans selection:bg-uni-blue selection:text-white">
      {view === 'landing' ? (
        <Landing onEnterSystem={() => setView('dashboard')} />
      ) : (
        <Dashboard onExit={() => setView('landing')} />
      )}
    </div>
  );
}
