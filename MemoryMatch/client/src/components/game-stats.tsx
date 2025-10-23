import { formatTime } from '@/lib/game-utils';

interface GameStatsProps {
  moves: number;
  pairsFound: number;
  totalPairs: number;
  timeInSeconds: number;
}

export function GameStats({ moves, pairsFound, totalPairs, timeInSeconds }: GameStatsProps) {
  return (
    <div className="bg-card border border-border rounded-lg shadow-lg p-4 mb-6 w-full max-w-md">
      <div className="flex justify-between items-center">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Moves</p>
          <p className="text-2xl font-bold text-primary" data-testid="moves-count">
            {moves}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Pairs Found</p>
          <p className="text-2xl font-bold text-secondary" data-testid="pairs-found">
            {pairsFound} / {totalPairs}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Time</p>
          <p className="text-2xl font-bold text-accent" data-testid="time-display">
            {formatTime(timeInSeconds)}
          </p>
        </div>
      </div>
    </div>
  );
}
