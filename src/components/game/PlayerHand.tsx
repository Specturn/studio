
"use client";
import { useState } from 'react';
import type { GameState, PropertySpace } from '@/lib/game-types';
import { Button } from '@/components/ui/button';
import { Landmark, ArrowLeft, ArrowRight, WalletCards } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PlayerPropertyCard } from './PlayerPropertyCard';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Card, CardContent } from '../ui/card';

export function PlayerHand({ gameState }: { gameState: GameState }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const { players, currentPlayerIndex, board } = gameState;
  const currentPlayer = players[currentPlayerIndex];

  const ownedProperties = currentPlayer.properties
    .map(propId => board.find(space => space.id === propId))
    .filter((space): space is PropertySpace => !!space && (space.type === 'property' || space.type === 'transport-hub' || space.type === 'utility'));
    
  const groupedProperties = ownedProperties.reduce((acc, prop) => {
    const group = prop.group || 'misc';
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(prop);
    return acc;
  }, {} as Record<string, PropertySpace[]>);

  const groupOrder = ['brown', 'light-blue', 'pink', 'orange', 'red', 'yellow', 'green', 'dark-blue', 'transport-hub', 'utility'];

  if (!isExpanded) {
    return (
        <div className="flex-shrink-0 w-12 flex items-center justify-center">
             <Button onClick={() => setIsExpanded(true)} size="icon" className="rounded-l-none h-16 w-10">
                <ArrowRight />
            </Button>
        </div>
    )
  }

  return (
    <div className={cn("w-80 flex-shrink-0 flex flex-col items-center gap-4 p-4 rounded-lg bg-card/80 backdrop-blur-sm border shadow-2xl transition-all duration-300",
        !isExpanded && "w-0 p-0 -mr-4"
    )}>
        <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
                <Landmark />
                <h3 className="font-semibold text-lg">Your Assets</h3>
            </div>
             <Button onClick={() => setIsExpanded(false)} variant="ghost" size="icon">
                <ArrowLeft />
            </Button>
        </div>
      <Separator />

      <ScrollArea className="w-full flex-grow">
        <div className='space-y-4 pr-4'>
            {currentPlayer.getOutOfBetaCards > 0 && (
                 <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Special Cards</h4>
                     <Card className="bg-blue-500/20 border-blue-500/50">
                        <CardContent className="p-3 flex items-center gap-3">
                            <WalletCards className="w-6 h-6 text-blue-300"/>
                            <p className="font-semibold text-sm">Get Out of Beta Free ({currentPlayer.getOutOfBetaCards})</p>
                        </CardContent>
                    </Card>
                </div>
            )}


            {groupOrder.map(group => {
                if (groupedProperties[group] && groupedProperties[group].length > 0) {
                    return (
                        <div key={group} className="space-y-2">
                            <h4 className="font-semibold text-sm capitalize">{group.replace('-', ' ')}</h4>
                            <div className="space-y-2">
                                {groupedProperties[group].map(prop => <PlayerPropertyCard key={prop.id} space={prop}/>)}
                            </div>
                        </div>
                    )
                }
                return null;
            })}
        </div>
      </ScrollArea>
    </div>
  );
}
