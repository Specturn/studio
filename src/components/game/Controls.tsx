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
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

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
  const { dice, gameLog } = gameState;

  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 p-6 rounded-lg bg-card/80 backdrop-blur-sm border shadow-2xl">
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
      <div className="w-full max-w-xs space-y-2">
        <h4 className="font-semibold text-center">Game Log</h4>
        <ScrollArea className="h-48 w-full rounded-md border p-3">
          <div className="text-sm space-y-2">
            {gameLog.map((log, i) => (
              <p key={i}>{log}</p>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
