
"use client";

import type { GameState, Player, PropertySpace } from "@/lib/game-types";
import {
  Card,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Crown, Settings, ShieldCheck, Landmark } from "lucide-react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "../ui/separator";
import { playerTokens } from "@/lib/token-data";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type PlayerInfoProps = {
  player: Player;
  isCurrentPlayer: boolean;
  isLeader: boolean;
  getNetWorth: (player: Player) => number;
};

export function PlayerInfo({ player, isCurrentPlayer, isLeader, getNetWorth }: PlayerInfoProps) {
  const netWorth = getNetWorth(player);
  const token = playerTokens.find((t) => t.id === player.token);

  return (
    <Card
      className={cn("w-full transition-all duration-300 p-2", isCurrentPlayer && "bg-primary/10")}
      style={{
        borderColor: isCurrentPlayer ? player.color : undefined,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-shrink-0">
          <Avatar
            className="h-6 w-6 border-2"
            style={{ borderColor: player.color }}
          >
            <AvatarFallback
              style={{ backgroundColor: player.color }}
              className="text-primary-foreground text-[10px]"
            >
              {player.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
           <p className="font-medium text-xs flex items-center gap-1 truncate">
              {player.name}
              {isLeader && <Crown className="w-3 h-3 text-yellow-500 flex-shrink-0" />}
            </p>
        </div>
        <div className="text-right flex items-center gap-2">
            <div className="font-bold text-xs">
              Ⓢ{player.cash.toLocaleString()}
            </div>
             {player.getOutOfBetaCards > 0 && (
                <div className="flex items-center gap-1 font-bold text-blue-400 text-xs">
                    <span>Card x{player.getOutOfBetaCards}</span>
                </div>
             )}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Landmark className="w-3 h-3" />
                <span>{player.properties.length}</span>
            </div>
        </div>
      </div>
    </Card>
  );
}

export function PlayerInfoDevSwitcher({ gameState, onSetCurrentPlayer }: { gameState: GameState, onSetCurrentPlayer: (index: number) => void}) {
     const { players, currentPlayerIndex } = gameState;
    return (
        <>
            <Label htmlFor="player-switcher" className="text-xs sr-only">Switch Player View</Label>
            <Select
                value={String(currentPlayerIndex)}
                onValueChange={(val) => onSetCurrentPlayer(Number(val))}
            >
                <SelectTrigger id="player-switcher" className="w-full h-7 text-xs">
                    <SelectValue placeholder="Select player" />
                </SelectTrigger>
                <SelectContent>
                    {players.map((player, index) => (
                    <SelectItem key={player.id} value={String(index)} className="text-xs">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: player.color }} />
                            {player.name}
                        </div>
                    </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </>
    )
}
