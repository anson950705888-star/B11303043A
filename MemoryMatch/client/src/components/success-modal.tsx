import { formatTime, calculateScore } from '@/lib/game-utils';

interface SuccessModalProps {
  isOpen: boolean;
  moves: number;
  timeInSeconds: number;
  pairs: number;
  onPlayAgain: () => void;
  onChangeDifficulty: () => void;
}

export function SuccessModal({
  isOpen,
  moves,
  timeInSeconds,
  pairs,
  onPlayAgain,
  onChangeDifficulty
}: SuccessModalProps) {
  if (!isOpen) return null;

  const score = calculateScore(moves, timeInSeconds, pairs);

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      data-testid="success-modal"
    >
      <div className="bg-card border border-border rounded-xl shadow-2xl p-8 text-center max-w-md w-full celebration">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-primary mb-2">Congratulations!</h2>
        <p className="text-muted-foreground mb-6">You completed the memory challenge!</p>
        
        <div className="bg-muted rounded-lg p-4 mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary" data-testid="final-moves">
                {moves}
              </p>
              <p className="text-sm text-muted-foreground">Moves</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary" data-testid="final-time">
                {formatTime(timeInSeconds)}
              </p>
              <p className="text-sm text-muted-foreground">Time</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent" data-testid="final-score">
                {score}
              </p>
              <p className="text-sm text-muted-foreground">Score</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring"
            onClick={onPlayAgain}
            data-testid="button-play-again"
          >
            Play Again
          </button>
          <button
            className="flex-1 bg-muted hover:bg-muted/80 text-muted-foreground font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring"
            onClick={onChangeDifficulty}
            data-testid="button-change-difficulty"
          >
            Change Level
          </button>
        </div>
      </div>
    </div>
  );
}
