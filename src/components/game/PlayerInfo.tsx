
"use client";

import type { Player, GameState, PropertySpace } from "@/lib/game-types";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Crown, Settings, ShieldCheck } from "lucide-react";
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
  gameState: GameState;
  onSetCurrentPlayer: (playerIndex: number) => void;
};

export function PlayerInfo({ gameState, onSetCurrentPlayer }: PlayerInfoProps) {
  const { players, currentPlayerIndex } = gameState;

  const getPlayerNetWorth = (player: Player) => {
    const propertiesValue = player.properties.reduce((acc, propId) => {
      const property = gameState.board.find(p => p.id === propId) as PropertySpace;
      // Note: This doesn't account for houses/hotels value yet
      return acc + (property?.price || 0);
    }, 0);
    return player.cash + propertiesValue;
  }
  
  const sortedPlayers = [...players].sort((a, b) => getPlayerNetWorth(b) - getPlayerNetWorth(a));

  return (
    <Card className="absolute top-4 left-4 w-80 bg-card/80 backdrop-blur-sm shadow-2xl">
      <CardHeader>
        <CardTitle>Game Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
           <h3 className="font-semibold text-lg">
            Turn:{" "}
            <span style={{ color: players[currentPlayerIndex].color }} className="font-bold">
              {players[currentPlayerIndex].name}
            </span>
          </h3>
        </div>
        <Separator />
        <div className="space-y-3">
          <h4 className="font-semibold">Players</h4>
          {sortedPlayers.map((player, index) => {
            const netWorth = getPlayerNetWorth(player);
            const token = playerTokens.find(t => t.id === player.token);
            return (
              <div key={player.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2" style={{borderColor: player.color}}>
                    <AvatarFallback style={{backgroundColor: player.color}} className="text-primary-foreground">
                      {player.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="font-medium flex items-center gap-2">
                      {player.name}
                      {index === 0 && <Crown className="w-4 h-4 text-yellow-500" />}
                    </p>
                    <TooltipProvider>
                       <Tooltip>
                         <TooltipTrigger asChild>
                            <span className="text-xs text-muted-foreground flex items-center gap-1 cursor-pointer">
                                <ShieldCheck className="w-3 h-3" />
                                {token?.name}
                            </span>
                         </TooltipTrigger>
                         <TooltipContent className="max-w-xs">
                           <p className="font-bold">{token?.name}</p>
                           <p className="text-sm text-muted-foreground">{token?.description}</p>
                           <Separator className="my-2"/>
                           <p className="text-sm"><span className="font-semibold text-green-500">Pro:</span> {token?.pro}</p>
                           <p className="text-sm"><span className="font-semibold text-red-500">Con:</span> {token?.con}</p>
                         </TooltipContent>
                       </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-lg">Ⓢ{player.cash.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">Net Worth: Ⓢ{netWorth.toLocaleString()}</p>
                </div>
              </div>
            );
          })}
        </div>
        <Separator />
        <div className="space-y-3 rounded-lg border border-yellow-500/50 p-3">
            <div className="flex items-center gap-2 text-yellow-500">
                <Settings className="h-4 w-4" />
                <h4 className="font-semibold text-sm">Developer Tools</h4>
            </div>
             <div className="space-y-2">
                <Label htmlFor="player-switcher" className="text-xs">Switch Player View</Label>
                <Select
                    value={String(currentPlayerIndex)}
                    onValueChange={(val) => onSetCurrentPlayer(Number(val))}
                >
                    <SelectTrigger id="player-switcher" className="w-full">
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
        </div>
      </CardContent>
    </Card>
  );
}
