import { ReactNode, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';

interface MainLayoutProps {
  children: ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const MainLayout = ({ children, currentPage, onPageChange }: MainLayoutProps) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-secondary">
      <div className="hidden lg:block">
        <Sidebar
          currentPage={currentPage}
          onPageChange={onPageChange}
          collapsed={sidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
        />
      </div>

      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={handleMobileMenuToggle}
          ></div>
          <div className="lg:hidden">
            <Sidebar
              currentPage={currentPage}
              onPageChange={(page) => {
                onPageChange(page);
                setMobileMenuOpen(false);
              }}
              collapsed={false}
              onToggleCollapse={() => {}}
            />
          </div>
        </>
      )}

      <div
        className={`transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-20 lg:mr-0' : 'lg:ml-72 lg:mr-0'
        }`}
      >
        <Topbar onMobileMenuToggle={handleMobileMenuToggle} />

        <main className="p-6 lg:p-8">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
