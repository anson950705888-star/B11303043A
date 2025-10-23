import { cn } from '@/lib/utils';
import { Highlighter } from 'lucide-react';

interface CardProps {
  id: string;
  imageUrl: string;
  altText: string;
  isFlipped: boolean;
  isMatched: boolean;
  isWrong?: boolean;
  onClick: (id: string) => void;
}

export function Card({ 
  id, 
  imageUrl, 
  altText, 
  isFlipped, 
  isMatched, 
  isWrong,
  onClick 
}: CardProps) {
  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onClick(id);
    }
  };

  return (
    <div 
      className={cn(
        "card aspect-square",
        isFlipped && "flipped",
        isMatched && "matched",
        isWrong && "wrong"
      )}
      onClick={handleClick}
      data-testid={`card-${id}`}
    >
      <div className="card-inner h-full">
        <div className="card-front bg-gradient-to-br from-primary to-accent rounded-lg shadow-lg flex items-center justify-center border-2 border-white">
          <Highlighter className="text-white text-4xl" size={48} />
        </div>
        <div className="card-back bg-white rounded-lg shadow-lg flex items-center justify-center border-2 border-primary/20">
          <img 
            src={imageUrl} 
            alt={altText} 
            className="w-16 h-16 object-cover rounded-lg" 
            data-testid={`card-image-${id}`}
          />
        </div>
      </div>
    </div>
  );
}
