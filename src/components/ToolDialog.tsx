import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ToolForm from './ToolForm';
import { Tool } from '@/types/tool';

interface ToolDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tool?: Tool;
  onSubmit: (data: any) => void;
}

const ToolDialog = ({ open, onOpenChange, tool, onSubmit }: ToolDialogProps) => {
  const handleSubmit = (data: any) => {
    onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {tool ? 'Editar Ferramenta' : 'Nova Ferramenta'}
          </DialogTitle>
        </DialogHeader>
        
        <ToolForm
          tool={tool}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ToolDialog;