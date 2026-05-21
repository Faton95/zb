import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';

export default function App() {
  const [activeItem, setActiveItem] = useState('Асосий панел');

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F5F7F6' }}>
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      <Dashboard />
    </div>
  );
}
