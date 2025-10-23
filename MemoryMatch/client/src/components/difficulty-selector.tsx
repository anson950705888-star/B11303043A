import { Star, Flame, Crown } from 'lucide-react';

interface DifficultyLevel {
  pairs: number;
  name: string;
  icon: React.ReactNode;
}

const difficultyLevels: DifficultyLevel[] = [
  { pairs: 3, name: 'Easy', icon: <Star className="mb-1" size={16} /> },
  { pairs: 4, name: 'Normal', icon: <Star className="mb-1" size={16} /> },
  { pairs: 5, name: 'Hard', icon: <Star className="mb-1" size={16} /> },
  { pairs: 6, name: 'Expert', icon: <Flame className="mb-1" size={16} /> },
  { pairs: 7, name: 'Master', icon: <Flame className="mb-1" size={16} /> },
  { pairs: 8, name: 'Legend', icon: <Crown className="mb-1" size={16} /> },
];

interface DifficultySelectorProps {
  selectedDifficulty: number | null;
  onSelectDifficulty: (pairs: number) => void;
}

export function DifficultySelector({ 
  selectedDifficulty, 
  onSelectDifficulty 
}: DifficultySelectorProps) {
  return (
    <div className="bg-card border border-border rounded-lg shadow-lg p-6 mb-8 w-full max-w-2xl">
      <h2 className="text-xl font-semibold text-foreground mb-4 text-center">
        Choose Difficulty
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {difficultyLevels.map((level) => (
          <button
            key={level.pairs}
            className={`font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring border-2 ${
              selectedDifficulty === level.pairs
                ? 'bg-primary hover:bg-primary/90 text-primary-foreground border-primary'
                : 'bg-muted hover:bg-muted/80 text-muted-foreground border-transparent hover:border-primary/30'
            }`}
            onClick={() => onSelectDifficulty(level.pairs)}
            data-testid={`difficulty-${level.pairs}`}
          >
            {level.icon}
            <div>{level.name}</div>
            <div className="text-xs opacity-80">{level.pairs} pairs</div>
          </button>
        ))}
      </div>
    </div>
  );
}
