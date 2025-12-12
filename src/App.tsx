import { useState } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { TranslationProvider } from './i18n/useTranslation';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Analytics } from './pages/Analytics';
import { Properties } from './pages/Properties';
import { Users } from './pages/Users';
import { Projects } from './pages/Projects';
import { Calendar } from './pages/Calendar';
import { Inbox } from './pages/Inbox';
import { Forms } from './pages/Forms';
import { Settings } from './pages/Settings';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      case 'projects':
        return <Projects />;
      case 'properties':
        return <Properties />;
      case 'users':
        return <Users />;
      case 'inbox':
        return <Inbox />;
      case 'calendar':
        return <Calendar />;
      case 'forms':
        return <Forms />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <TranslationProvider>
        <MainLayout currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderPage()}
        </MainLayout>
      </TranslationProvider>
    </ThemeProvider>
  );
}

export default App;
