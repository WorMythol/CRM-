import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { ClientsProvider } from './contexts/ClientsContext';
import { Layout } from './components/layout/Layout';
import { ToastContainer } from './components/ui/Toast';
import { Dashboard } from './pages/Dashboard';
import { Clients } from './pages/Clients';
import { Applications } from './pages/Applications';
import { Calculator } from './pages/Calculator';
import type { Page } from './types';

function AppContent() {
  const [page, setPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard':    return <Dashboard />;
      case 'clients':      return <Clients />;
      case 'applications': return <Applications />;
      case 'calculator':   return <Calculator />;
    }
  };

  return (
    <Layout page={page} onNavigate={setPage}>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ClientsProvider>
          <AppContent />
          <ToastContainer />
        </ClientsProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
