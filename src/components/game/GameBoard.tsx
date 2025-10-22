
"use client";
import type { BoardSpace, Player, GameCard } from "@/lib/game-types";
import { BoardSpace as BoardSpaceComponent } from "./BoardSpace";
import { PlayerToken } from "./PlayerToken";
import { cn } from "@/lib/utils";
import { AnimatedCard } from "./AnimatedCard";
import { ScrollArea } from "@/components/ui/scroll-area";


type GameBoardProps = {
  board: BoardSpace[];
  players: Player[];
  drawnCard: { card: GameCard; cardType: 'community-fund' | 'market-shift' } | null;
  onAnimationComplete: () => void;
  gameLog: string[];
};

export function GameBoard({ board, players, drawnCard, onAnimationComplete, gameLog }: GameBoardProps) {
  const playerPositions: { [key: number]: string[] } = {};
  players.forEach(player => {
    if (!playerPositions[player.position]) {
      playerPositions[player.position] = [];
    }
    playerPositions[player.position].push(player.id);
  });

  return (
    <div className="aspect-square w-full mx-auto p-4">
      <div className={cn(
        "grid grid-cols-13 grid-rows-13 h-full w-full relative rounded-lg border-4 border-primary/20",
        "bg-gradient-to-br from-card via-background to-card shadow-2xl"
      )}>
        {board.map((space, index) => (
          <BoardSpaceComponent key={space.id} space={space} index={index} players={players} />
        ))}

        <div
          className={cn(
            "col-start-3 col-end-12 row-start-3 row-end-12 flex flex-col items-center justify-start gap-4 p-4",
            "border border-foreground/10 bg-background/50 backdrop-blur-sm opacity-70",
            "bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"
          )}
        >
            <h2 className="font-semibold text-lg tracking-tighter">Game Log</h2>
            <ScrollArea className="h-full w-full rounded-md">
              <div className="text-sm space-y-2 text-center p-2">
                {gameLog.map((log, i) => (
                  <p key={i}>{log}</p>
                ))}
              </div>
            </ScrollArea>
        </div>

        {players.map((player) => {
           const playersOnSpace = playerPositions[player.position] || [];
           const totalOnSpace = playersOnSpace.length;
           const spaceIndex = playersOnSpace.indexOf(player.id);

          return (
            <PlayerToken 
              key={player.id} 
              player={player}
              totalOnSpace={totalOnSpace}
              spaceIndex={spaceIndex}
            />
          );
        })}

        {drawnCard && (
            <AnimatedCard 
                card={drawnCard.card} 
                cardType={drawnCard.cardType}
                onAnimationComplete={onAnimationComplete} 
            />
        )}
      </div>
    </div>
  );
}
