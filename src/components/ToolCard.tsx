import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tool } from '@/types/tool';
import { Download, ExternalLink, Star } from 'lucide-react';
import { categories } from '@/data/mockData';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard = ({ tool }: ToolCardProps) => {
  const category = categories.find(c => c.id === tool.category);

  return (
    <Card className="group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl shadow-card"
              style={{ backgroundColor: category?.color + '20' }}
            >
              {category?.icon}
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category?.name}
              </p>
            </div>
          </div>
          {tool.isPopular && (
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              <Star className="w-3 h-3 mr-1 fill-current" />
              Popular
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {tool.description}
        </p>
        
        <div className="flex flex-wrap gap-1">
          {tool.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex space-x-2 pt-2">
          <Button 
            asChild 
            className="flex-1 bg-gradient-primary shadow-card hover:shadow-elevated transition-all"
          >
            <a 
              href={tool.downloadUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </a>
          </Button>
          
          <Button variant="outline" size="icon" asChild>
            <a 
              href={tool.downloadUrl} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ToolCard;