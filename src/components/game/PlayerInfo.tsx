
"use client";

import type { GameState, Player, PropertySpace } from "@/lib/game-types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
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
      className="w-full transition-all duration-300"
      style={{
        borderColor: isCurrentPlayer ? player.color : undefined,
        boxShadow: isCurrentPlayer
          ? `0 0 12px 0px ${player.color}`
          : undefined,
      }}
    >
      <CardContent className="p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar
              className="h-10 w-10 border-2"
              style={{ borderColor: player.color }}
            >
              <AvatarFallback
                style={{ backgroundColor: player.color }}
                className="text-primary-foreground"
              >
                {player.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <p className="font-medium flex items-center gap-2">
                {player.name}
                {isLeader && <Crown className="w-4 h-4 text-yellow-500" />}
              </p>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="text-xs text-muted-foreground flex items-center gap-1 cursor-pointer">
                      <ShieldCheck className="w-3 h-3" />
                      {token?.name}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs z-50">
                    <p className="font-bold">{token?.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {token?.description}
                    </p>
                    <Separator className="my-2" />
                    <p className="text-sm">
                      <span className="font-semibold text-green-500">Pro:</span>{" "}
                      {token?.pro}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold text-red-500">Con:</span>{" "}
                      {token?.con}
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <div className="text-right">
            <div className="font-bold text-lg">
              Ⓢ{player.cash.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">
              Net: Ⓢ{netWorth.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-end gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
                <Landmark className="w-3 h-3" />
                <span>{player.properties.length}</span>
            </div>
             {player.getOutOfBetaCards > 0 && (
                <div className="flex items-center gap-1 font-bold text-blue-400">
                    <span>Beta Card x{player.getOutOfBetaCards}</span>
                </div>
             )}
        </div>
      </CardContent>
    </Card>
  );
}

export function PlayerInfoDevSwitcher({ gameState, onSetCurrentPlayer }: { gameState: GameState, onSetCurrentPlayer: (index: number) => void}) {
     const { players, currentPlayerIndex } = gameState;
    return (
         <Card className="w-full bg-yellow-500/10 border-yellow-500/50">
            <CardHeader className="p-2">
                <div className="flex items-center gap-2 text-yellow-500">
                    <Settings className="h-4 w-4" />
                    <h4 className="font-semibold text-sm">Developer Tools</h4>
                </div>
            </CardHeader>
            <CardContent className="p-2 pt-0">
             <div className="space-y-2">
                <Label htmlFor="player-switcher" className="text-xs">Switch Player View</Label>
                <Select
                    value={String(currentPlayerIndex)}
                    onValueChange={(val) => onSetCurrentPlayer(Number(val))}
                >
                    <SelectTrigger id="player-switcher" className="w-full h-8">
                        <SelectValue placeholder="Select player" />
                    </SelectTrigger>
                    <SelectContent>
                        {players.map((player, index) => (
                        <SelectItem key={player.id} value={String(index)}>
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: player.color }} />
                                {player.name}
                            </div>
                        </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            </CardContent>
        </Card>
    )
}

    