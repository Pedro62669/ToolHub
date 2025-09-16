import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';
import ToolDialog from '@/components/ToolDialog';
import { mockTools, categories } from '@/data/mockData';
import { Tool } from '@/types/tool';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Admin = () => {
  const [tools, setTools] = useState<Tool[]>(mockTools);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<Tool | undefined>();
  const { toast } = useToast();

  const filteredTools = tools.filter(tool => 
    tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (tool: Tool) => {
    setEditingTool(tool);
    setDialogOpen(true);
  };

  const handleNew = () => {
    setEditingTool(undefined);
    setDialogOpen(true);
  };

  const handleSubmit = (data: any) => {
    if (editingTool) {
      // Editar ferramenta existente
      setTools(prev => prev.map(tool => 
        tool.id === editingTool.id 
          ? { ...tool, ...data, id: editingTool.id, createdAt: tool.createdAt }
          : tool
      ));
      toast({
        title: "Ferramenta atualizada",
        description: `${data.name} foi atualizada com sucesso`,
      });
    } else {
      // Criar nova ferramenta
      const newTool: Tool = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
      };
      setTools(prev => [newTool, ...prev]);
      toast({
        title: "Ferramenta cadastrada",
        description: `${data.name} foi cadastrada com sucesso`,
      });
    }
  };

  const handleDelete = (toolId: string) => {
    const tool = tools.find(t => t.id === toolId);
    setTools(prev => prev.filter(tool => tool.id !== toolId));
    toast({
      title: "Ferramenta removida",
      description: `${tool?.name} foi removida com sucesso`,
    });
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(c => c.id === categoryId);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header onNewTool={handleNew} />
      
      <main className="container mx-auto px-4 py-8">
        {/* Admin Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Painel Administrativo
          </h1>
          <p className="text-muted-foreground">
            Gerencie as ferramentas do sistema
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar ferramentas para editar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 bg-card shadow-card border-border"
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card shadow-card">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-primary">{tools.length}</div>
              <p className="text-sm text-muted-foreground">Total de Ferramentas</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-card">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-primary">
                {tools.filter(t => t.isPopular).length}
              </div>
              <p className="text-sm text-muted-foreground">Ferramentas Populares</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-card">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-primary">{categories.length}</div>
              <p className="text-sm text-muted-foreground">Categorias</p>
            </CardContent>
          </Card>
          
          <Card className="bg-card shadow-card">
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-primary">
                {new Set(tools.map(t => t.category)).size}
              </div>
              <p className="text-sm text-muted-foreground">Categorias em Uso</p>
            </CardContent>
          </Card>
        </div>

        {/* Tools Table */}
        <Card className="bg-card shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Ferramentas Cadastradas</span>
              <Button 
                onClick={handleNew}
                className="bg-gradient-primary shadow-card"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nova Ferramenta
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTools.map((tool) => {
                const category = getCategoryInfo(tool.category);
                return (
                  <div 
                    key={tool.id} 
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shadow-sm"
                        style={{ backgroundColor: category?.color + '20' }}
                      >
                        {category?.icon}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-foreground">{tool.name}</h3>
                          {tool.isPopular && (
                            <Badge variant="secondary" className="text-xs">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {category?.name}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {tool.tags.length} tags
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(tool)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(tool.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
              
              {filteredTools.length === 0 && (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">🔍</div>
                  <p className="text-muted-foreground">
                    Nenhuma ferramenta encontrada
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <ToolDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          tool={editingTool}
          onSubmit={handleSubmit}
        />
      </main>
    </div>
  );
};

export default Admin;