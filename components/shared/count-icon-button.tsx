import { cn } from 'cn';

import { Button } from '@/components/ui';
import { Minus, Plus } from 'lucide-react';

interface IconButtonProps {
  disabled?: boolean;
  type?: 'plus' | 'minus';
  onClick?: () => void;
}

export const CountIconButton: React.FC<IconButtonProps> = ({ disabled, type, onClick }) => {
  return (
    <Button
      variant="outline"
      disabled={disabled}
      onClick={onClick}
      type="button"
      className="p-0 bg-primary text-white hover:bg-primary/80 hover:text-white dark:bg-primary dark:hover:bg-primary/80 w-[30px] h-[30px] rounded-[10px]">
      {type === 'plus' ? <Plus className="h-4" /> : <Minus className="h-4" />}
    </Button>
  );
};
