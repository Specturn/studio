"use client";
import type { BoardSpace, Player } from "@/lib/game-types";
import { BoardSpace as BoardSpaceComponent } from "./BoardSpace";
import { PlayerToken } from "./PlayerToken";
import { Logo } from "../icons/Logo";

type GameBoardProps = {
  board: BoardSpace[];
  players: Player[];
};

export function GameBoard({ board, players }: GameBoardProps) {
  return (
    <div className="aspect-square w-full max-w-[100vh] mx-auto p-2">
      <div className="grid grid-cols-11 grid-rows-11 h-full w-full relative bg-card shadow-2xl rounded-lg border-4 border-primary/20">
        {board.map((space, index) => (
          <BoardSpaceComponent key={space.id} space={space} index={index} players={players} />
        ))}

        <div
          className="col-start-2 col-span-9 row-start-2 row-span-9 bg-background/50 flex flex-col items-center justify-center gap-4 p-4 border border-foreground/10"
        >
          <Logo className="w-24 h-24 text-primary" />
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
