import { useState, useEffect } from 'react';
import { Brain, RotateCcw, Plus } from 'lucide-react';
import { Card } from '@/components/card';
import { DifficultySelector } from '@/components/difficulty-selector';
import { GameStats } from '@/components/game-stats';
import { SuccessModal } from '@/components/success-modal';
import { useGameTimer } from '@/hooks/use-game-timer';
import { generateGameCards, getGridClass, getGridClassMobile, type GameCard } from '@/lib/game-utils';

type GameState = 'selecting' | 'playing' | 'completed';

export default function Game() {
  const [gameState, setGameState] = useState<GameState>('selecting');
  const [selectedDifficulty, setSelectedDifficulty] = useState<number | null>(null);
  const [cards, setCards] = useState<GameCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [pairsFound, setPairsFound] = useState(0);
  const [wrongCards, setWrongCards] = useState<string[]>([]);
  const { timeInSeconds, start: startTimer, stop: stopTimer, reset: resetTimer } = useGameTimer();

  const startGame = (pairs: number) => {
    setSelectedDifficulty(pairs);
    setCards(generateGameCards(pairs));
    setGameState('playing');
    setMoves(0);
    setPairsFound(0);
    setFlippedCards([]);
    setWrongCards([]);
    resetTimer();
    startTimer();
  };

  const handleCardClick = (cardId: string) => {
    if (flippedCards.length >= 2) return;
    if (flippedCards.includes(cardId)) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Update card state to show as flipped
    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, isFlipped: true } : card
    ));

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstCardId);
      const secondCard = cards.find(c => c.id === secondCardId);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        // Match found!
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            newFlippedCards.includes(card.id) 
              ? { ...card, isMatched: true }
              : card
          ));
          setPairsFound(prev => prev + 1);
          setFlippedCards([]);
        }, 600);
      } else {
        // No match - show wrong animation and flip back
        setWrongCards(newFlippedCards);
        setTimeout(() => {
          setCards(prev => prev.map(card => 
            newFlippedCards.includes(card.id) 
              ? { ...card, isFlipped: false }
              : card
          ));
          setFlippedCards([]);
          setWrongCards([]);
        }, 1500);
      }
    }
  };

  const restartGame = () => {
    if (selectedDifficulty) {
      startGame(selectedDifficulty);
    }
  };

  const newGame = () => {
    setGameState('selecting');
    setSelectedDifficulty(null);
    stopTimer();
  };

  // Check for game completion
  useEffect(() => {
    if (selectedDifficulty && pairsFound === selectedDifficulty && gameState === 'playing') {
      stopTimer();
      setGameState('completed');
    }
  }, [pairsFound, selectedDifficulty, gameState, stopTimer]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2 floating">
          <Brain className="inline mr-3" size={48} />
          Memory Challenge
        </h1>
        <p className="text-muted-foreground text-lg">
          Test your memory skills with this fun card matching game!
        </p>
      </div>

      {/* Game Stats - only show during playing */}
      {gameState === 'playing' && selectedDifficulty && (
        <GameStats
          moves={moves}
          pairsFound={pairsFound}
          totalPairs={selectedDifficulty}
          timeInSeconds={timeInSeconds}
        />
      )}

      {/* Difficulty Selector */}
      {gameState === 'selecting' && (
        <DifficultySelector
          selectedDifficulty={selectedDifficulty}
          onSelectDifficulty={startGame}
        />
      )}

      {/* Game Board */}
      {gameState === 'playing' && selectedDifficulty && (
        <div className="game-board bg-card border border-border rounded-xl shadow-xl p-6 w-full max-w-4xl">
          <div 
            className={`grid gap-4 mx-auto ${getGridClass(selectedDifficulty)} ${getGridClassMobile(selectedDifficulty)}`}
            style={{ maxWidth: selectedDifficulty <= 4 ? '400px' : '600px' }}
            data-testid="game-board"
          >
            {cards.map((card) => (
              <Card
                key={card.id}
                id={card.id}
                imageUrl={card.imageUrl}
                altText={card.altText}
                isFlipped={card.isFlipped}
                isMatched={card.isMatched}
                isWrong={wrongCards.includes(card.id)}
                onClick={handleCardClick}
              />
            ))}
          </div>
        </div>
      )}

      {/* Game Controls - only show during playing */}
      {gameState === 'playing' && (
        <div className="flex gap-4 mt-8">
          <button
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring shadow-lg"
            onClick={restartGame}
            data-testid="button-restart"
          >
            <RotateCcw className="inline mr-2" size={16} />
            Restart Game
          </button>
          <button
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring shadow-lg"
            onClick={newGame}
            data-testid="button-new-game"
          >
            <Plus className="inline mr-2" size={16} />
            New Game
          </button>
        </div>
      )}

      {/* Success Modal */}
      <SuccessModal
        isOpen={gameState === 'completed'}
        moves={moves}
        timeInSeconds={timeInSeconds}
        pairs={selectedDifficulty || 0}
        onPlayAgain={restartGame}
        onChangeDifficulty={newGame}
      />
    </div>
  );
}
