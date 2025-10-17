
"use client";

import type { GameState } from "@/lib/game-types";
import { Button } from "@/components/ui/button";
import {
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  Settings,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Separator } from "../ui/separator";

const DiceIcon = ({ value, isRolling }: { value: number, isRolling: boolean }) => {
  const icons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
  const Icon = icons[value - 1];
  return <Icon className={cn("h-12 w-12 text-primary transition-transform duration-100", isRolling && "animate-spin")} />;
};

type ControlsProps = {
  gameState: GameState;
  onRollDice: () => void;
  onEndTurn: () => void;
  isRolling: boolean;
};

export function Controls({
  gameState,
  onRollDice,
  onEndTurn,
  isRolling,
}: ControlsProps) {
  const { dice, gameLog, players, currentPlayerIndex } = gameState;
  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="w-80 flex-shrink-0 flex flex-col items-center gap-4 p-4 rounded-lg bg-card/80 backdrop-blur-sm border shadow-2xl">
      <h3 className="font-semibold text-lg">
        Turn:{" "}
        <span style={{ color: currentPlayer.color }} className="font-bold">
          {currentPlayer.name}
        </span>
      </h3>
      <Separator />
      <div className="flex gap-4">
        <DiceIcon value={dice[0]} isRolling={isRolling} />
        <DiceIcon value={dice[1]} isRolling={isRolling} />
      </div>
      <div className="flex flex-col gap-3 w-full">
        <Button
          onClick={onRollDice}
          disabled={isRolling}
          className="w-full"
          size="lg"
        >
          {isRolling ? "Rolling..." : "Roll Dice"}
        </Button>
        <Button
          onClick={onEndTurn}
          disabled={isRolling}
          variant="secondary"
          className="w-full"
          size="lg"
        >
          End Turn
        </Button>
      </div>
      <div className="w-full space-y-2 flex-grow min-h-0">
        <h4 className="font-semibold text-center">Game Log</h4>
        <ScrollArea className="h-full w-full rounded-md border p-3">
          <div className="text-sm space-y-2">
            {gameLog.map((log, i) => (
              <p key={i}>{log}</p>
            ))}
          </div>
        </ScrollArea>
      </div>
      <div className="space-y-3 rounded-lg border border-yellow-500/50 p-3 bg-background/50 w-full">
            <div className="flex items-center gap-2 text-yellow-500">
                <Settings className="h-4 w-4" />
                <h4 className="font-semibold text-sm">Developer Tools</h4>
            </div>
             <div className="space-y-2">
                 <Button size="sm" variant="outline" className="w-full" onClick={() => console.log("Trade initiated")}>Propose Trade</Button>
                 <Button size="sm" variant="outline" className="w-full" onClick={() => console.log("Manage properties")}>Manage Properties</Button>
            </div>
        </div>
    </div>
  );
}

    