export interface GameCard {
  id: string;
  imageUrl: string;
  altText: string;
  isFlipped: boolean;
  isMatched: boolean;
  pairId: string;
}

export const CARD_IMAGES = {
  animals: [
    {
      url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Orange tabby cat'
    },
    {
      url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Golden retriever dog'
    },
    {
      url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Elephant'
    },
    {
      url: 'https://images.unsplash.com/photo-1549366021-9f761d040a87?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Lion'
    },
    {
      url: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Horse'
    },
    {
      url: 'https://images.unsplash.com/photo-1554456854-55a089fd4cb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Rabbit'
    },
    {
      url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Bird'
    },
    {
      url: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Butterfly'
    }
  ],
  objects: [
    {
      url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Red apple'
    },
    {
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Car'
    },
    {
      url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Book'
    },
    {
      url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Shoes'
    },
    {
      url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Headphones'
    },
    {
      url: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Camera'
    },
    {
      url: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Sunglasses'
    },
    {
      url: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200',
      alt: 'Watch'
    }
  ]
};

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateGameCards(pairs: number): GameCard[] {
  const allImages = [...CARD_IMAGES.animals, ...CARD_IMAGES.objects];
  const selectedImages = shuffleArray(allImages).slice(0, pairs);
  
  const cards: GameCard[] = [];
  
  selectedImages.forEach((image, index) => {
    const pairId = `pair-${index}`;
    // Create two cards for each image (a pair)
    cards.push(
      {
        id: `${pairId}-1`,
        imageUrl: image.url,
        altText: image.alt,
        isFlipped: false,
        isMatched: false,
        pairId
      },
      {
        id: `${pairId}-2`,
        imageUrl: image.url,
        altText: image.alt,
        isFlipped: false,
        isMatched: false,
        pairId
      }
    );
  });
  
  return shuffleArray(cards);
}

export function getGridClass(pairs: number): string {
  switch (pairs) {
    case 3:
      return 'grid-cols-3';
    case 4:
      return 'grid-cols-4';
    case 5:
    case 6:
    case 7:
    case 8:
      return 'grid-cols-4';
    default:
      return 'grid-cols-3';
  }
}

export function getGridClassMobile(pairs: number): string {
  if (pairs >= 6) {
    return 'sm:grid-cols-3';
  }
  return '';
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function calculateScore(moves: number, timeInSeconds: number, pairs: number): number {
  const baseScore = pairs * 100;
  const timeBonus = Math.max(0, 300 - timeInSeconds);
  const movesPenalty = Math.max(0, moves - pairs) * 5;
  return Math.max(0, baseScore + timeBonus - movesPenalty);
}
