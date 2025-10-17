"use client";

import type { Player, GameState, PropertySpace } from "@/lib/game-types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  Crown,
  Settings,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlayerPropertyCard } from "./PlayerPropertyCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "../ui/label";

const DiceIcon = ({ value }: { value: number }) => {
  const icons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
  const Icon = icons[value - 1];
  return <Icon className="h-10 w-10 text-primary" />;
};

type ActionPanelProps = {
  gameState: GameState;
  onRollDice: () => void;
  onEndTurn: () => void;
  onSetCurrentPlayer: (playerIndex: number) => void;
  isRolling: boolean;
};

export function ActionPanel({
  gameState,
  onRollDice,
  onEndTurn,
  onSetCurrentPlayer,
  isRolling,
}: ActionPanelProps) {
  const { players, currentPlayerIndex, dice, gameLog } = gameState;
  const currentPlayer = players[currentPlayerIndex];

  const getPlayerNetWorth = (player: Player) => {
    const propertiesValue = player.properties.reduce((acc, propId) => {
      const property = gameState.board.find(p => p.id === propId) as PropertySpace;
      return acc + (property?.price || 0);
    }, 0);
    return player.cash + propertiesValue;
  }
  
  const sortedPlayers = [...players].sort((a, b) => getPlayerNetWorth(b) - getPlayerNetWorth(a));

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Game Status</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow gap-4 overflow-hidden">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">
            Turn:{" "}
            <span style={{ color: currentPlayer.color }} className="font-bold">
              {currentPlayer.name}
            </span>
          </h3>
          <Separator />
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold">Players</h4>
           <Accordion type="multiple" className="w-full">
            {sortedPlayers.map((player, index) => {
              const netWorth = getPlayerNetWorth(player);
              const ownedProperties = gameState.board.filter(
                (space) => space.type === 'property' && player.properties.includes(space.id)
              ) as PropertySpace[];

              return (
                <AccordionItem value={player.id} key={player.id}>
                  <AccordionTrigger className="py-2 hover:no-underline">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2" style={{borderColor: player.color}}>
                          <AvatarFallback style={{backgroundColor: player.color}} className="text-primary-foreground">
                            {player.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium flex items-center gap-2">
                            {player.name}
                            {index === 0 && <Crown className="w-4 h-4 text-yellow-500" />}
                          </p>
                          <p className="text-sm text-muted-foreground">Net Worth: ${netWorth.toLocaleString()}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-base mr-2">${player.cash.toLocaleString()}</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {ownedProperties.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2 p-2">
                        {ownedProperties.map(prop => (
                          <PlayerPropertyCard key={prop.id} space={prop} />
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground px-4 py-2">No properties yet.</p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
        <Separator />
        <div className="flex flex-col items-center gap-4 flex-grow justify-center">
          <div className="flex gap-4">
            <DiceIcon value={dice[0]} />
            <DiceIcon value={dice[1]} />
          </div>
          <div className="flex gap-2 w-full">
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
        </div>

        <div className="space-y-2 flex flex-col flex-grow overflow-hidden">
          <h4 className="font-semibold">Game Log</h4>
          <ScrollArea className="flex-grow h-32 rounded-md border p-2">
            <div className="text-sm space-y-2">
              {gameLog.map((log, i) => (
                <p key={i}>{log}</p>
              ))}
            </div>
          </ScrollArea>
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