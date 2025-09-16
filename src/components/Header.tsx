import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { Settings, Home, Plus } from 'lucide-react';

interface HeaderProps {
  onNewTool?: () => void;
}

const Header = ({ onNewTool }: HeaderProps) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <header className="border-b bg-gradient-subtle backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-card">
              <span className="text-xl font-bold text-primary-foreground">🛠️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">ToolHub</h1>
              <p className="text-sm text-muted-foreground">Suas ferramentas de trabalho</p>
            </div>
          </Link>

          <nav className="flex items-center space-x-4">
            {!isAdmin && (
              <Link to="/">
                <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                  <Home className="w-4 h-4" />
                  <span>Início</span>
                </Button>
              </Link>
            )}
            
            {isAdmin ? (
              <Link to="/">
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Home className="w-4 h-4" />
                  <span>Voltar ao site</span>
                </Button>
              </Link>
            ) : (
              <Link to="/admin">
                <Button variant="outline" size="sm" className="flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Admin</span>
                </Button>
              </Link>
            )}

            {isAdmin && (
              <Button 
                onClick={onNewTool}
                className="bg-gradient-primary shadow-card flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Ferramenta</span>
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;