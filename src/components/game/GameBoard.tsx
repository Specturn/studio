"use client";
import type { BoardSpace, Player } from "@/lib/game-types";
import { BoardSpace as BoardSpaceComponent } from "./BoardSpace";
import { PlayerToken } from "./PlayerToken";
import { Logo } from "../icons/Logo";
import { cn } from "@/lib/utils";

type GameBoardProps = {
  board: BoardSpace[];
  players: Player[];
};

export function GameBoard({ board, players }: GameBoardProps) {
  return (
    <div className="aspect-square w-full max-w-[100vh] mx-auto p-4">
      <div className={cn(
        "grid grid-cols-13 grid-rows-13 h-full w-full relative rounded-lg border-4 border-primary/20",
        "bg-gradient-to-br from-card via-background to-card shadow-2xl"
      )}>
        {board.map((space, index) => (
          <BoardSpaceComponent key={space.id} space={space} index={index} players={players} />
        ))}

        <div
          className={cn(
            "col-start-3 col-end-12 row-start-3 row-end-12 flex flex-col items-center justify-center gap-4 p-4",
            "border border-foreground/10 bg-background/50",
            "bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"
          )}
        >
          <Logo className="w-24 h-24 text-primary drop-shadow-[0_0px_15px_hsl(var(--primary)_/_0.5)]" />
          <h1 className="text-4xl font-bold tracking-tighter text-center text-primary">
            CASHE
          </h1>
          <h2 className="text-lg text-muted-foreground text-center">The Digital Venture Game</h2>
        </div>

        {players.map((player, i) => (
          <PlayerToken key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}
