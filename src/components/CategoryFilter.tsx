import { Button } from '@/components/ui/button';
import { categories } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  toolCounts: Record<string, number>;
}

const CategoryFilter = ({ selectedCategory, onCategoryChange, toolCounts }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <Button
        variant={selectedCategory === null ? "default" : "outline"}
        onClick={() => onCategoryChange(null)}
        className={cn(
          "transition-all",
          selectedCategory === null && "bg-gradient-primary shadow-card"
        )}
      >
        <span className="mr-2">📁</span>
        Todas ({Object.values(toolCounts).reduce((a, b) => a + b, 0)})
      </Button>
      
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? "default" : "outline"}
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            "transition-all",
            selectedCategory === category.id && "bg-gradient-primary shadow-card"
          )}
        >
          <span className="mr-2">{category.icon}</span>
          {category.name} ({toolCounts[category.id] || 0})
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;