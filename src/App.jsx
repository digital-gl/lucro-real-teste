import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Dashboard from '@/pages/Dashboard';
import LucroReal from '@/pages/LucroReal';
import RevenueSeparator from '@/pages/RevenueSeparator';
import SmartGoal from '@/pages/SmartGoal';
import GrowthSimulator from '@/pages/GrowthSimulator';
import PricingSimulator from '@/pages/PricingSimulator';
import StructureChecklist from '@/pages/StructureChecklist';
import ClientControl from '@/pages/ClientControl';
import Notes from '@/pages/Notes';
import Plans from '@/pages/Plans';
import Settings from '@/pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="lucro-real" element={<LucroReal />} />
        <Route path="meta-inteligente" element={<SmartGoal />} />
        <Route path="separador-receita" element={<RevenueSeparator />} />
        <Route path="controle-clientes" element={<ClientControl />} />
        <Route path="checklist" element={<StructureChecklist />} />
        <Route path="crescimento" element={<GrowthSimulator />} />
        <Route path="precificacao" element={<PricingSimulator />} />
        <Route path="anotacoes" element={<Notes />} />
        <Route path="plans" element={<Plans />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
