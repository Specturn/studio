"use client";

import { useState } from "react";
import { GameBoard } from "./GameBoard";
import { initialGameState } from "@/lib/game-data";
import type { GameState, PropertySpace, BoardSpace, ActionModalData } from "@/lib/game-types";
import { useToast } from "@/hooks/use-toast";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "../ui/badge";
import { BoardSpaceIcon } from "./BoardSpaceIcon";
import { PlayerInfo } from "./PlayerInfo";
import { Controls } from "./Controls";

export function GameUI() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [isRolling, setIsRolling] = useState(false);
  const [actionModal, setActionModal] = useState<ActionModalData | null>(null);
  const { toast } = useToast();

  const handleRollDice = () => {
    if (isRolling) return;
    setIsRolling(true);

    let rollCount = 0;
    const rollInterval = setInterval(() => {
      rollCount++;
      setGameState((prev) => ({
        ...prev,
        dice: [
          Math.floor(Math.random() * 6) + 1,
          Math.floor(Math.random() * 6) + 1,
        ] as [number, number],
      }));
      if (rollCount > 10) {
        clearInterval(rollInterval);
        const finalDice = [
          Math.floor(Math.random() * 6) + 1,
          Math.floor(Math.random() * 6) + 1,
        ] as [number, number];
        const totalRoll = finalDice[0] + finalDice[1];

        setGameState((prev) => {
          const currentPlayer = prev.players[prev.currentPlayerIndex];
          const newPosition = (currentPlayer.position + totalRoll) % prev.board.length;
          
          const newPlayers = [...prev.players];
          newPlayers[prev.currentPlayerIndex] = {
            ...currentPlayer,
            position: newPosition,
          };

          const landedSpace = prev.board[newPosition];
          const logMessage = `${currentPlayer.name} rolled a ${totalRoll} and landed on ${landedSpace.name}.`;

          // Pass LAUNCHPAD
          if (newPosition < currentPlayer.position) {
              newPlayers[prev.currentPlayerIndex].cash += 200;
              toast({ title: "Passed LAUNCHPAD!", description: `${currentPlayer.name} collected Ⓢ200.` });
          }

          // Check space action
          setTimeout(() => {
            handleSpaceAction(landedSpace, newPlayers[prev.currentPlayerIndex]);
          }, 500);

          return {
            ...prev,
            dice: finalDice,
            players: newPlayers,
            gameLog: [logMessage, ...prev.gameLog].slice(0, 50),
          };
        });

        setIsRolling(false);
      }
    }, 100);
  };

  const handleSpaceAction = (space: BoardSpace, player: typeof gameState.players[0]) => {
     if (space.type === "property" || space.type === "transport-hub" || space.type === "utility") {
        const owner = gameState.players.find(p => p.properties.includes(space.id));
        if (owner && owner.id !== player.id) {
            // Pay rent
            const rent = (space as PropertySpace).rent[0]; // Simplified rent
            setGameState(prev => {
                const newPlayers = prev.players.map(p => {
                    if (p.id === player.id) return {...p, cash: p.cash - rent};
                    if (p.id === owner.id) return {...p, cash: p.cash + rent};
                    return p;
                });
                return {...prev, players: newPlayers};
            });
            toast({ title: "Rent Paid", description: `${player.name} paid Ⓢ${rent} to ${owner.name}.`, variant: "destructive" });
        } else if (!owner) {
            // Option to buy
            setActionModal({ type: 'property', space: space as PropertySpace });
        }
     } else if (space.type === 'community-fund' || space.type === 'market-shift') {
        const card = space.type === 'community-fund' ? gameState.communityChestCards[0] : gameState.chanceCards[0];
        setActionModal({ type: 'event', card, cardType: space.type, space });
        // simplified logic, just show card
     } else if (space.type === 'tax'){
        const taxAmount = (space as any).amount;
        setGameState(prev => {
            const newPlayers = prev.players.map(p => {
                if(p.id === player.id) return {...p, cash: p.cash - taxAmount };
                return p;
            });
            return {...prev, players: newPlayers};
        });
        toast({ title: "Tax Paid", description: `${player.name} paid Ⓢ${taxAmount} in taxes.`, variant: "destructive" });
     }
  }

  const handleBuyProperty = () => {
    if (actionModal?.type !== 'property') return;
    
    const property = actionModal.space as PropertySpace;

    setGameState(prev => {
        const currentPlayer = prev.players[prev.currentPlayerIndex];
        if (currentPlayer.cash < property.price) {
            toast({ title: "Not enough Specs!", description: "You don't have enough specs to buy this property.", variant: "destructive" });
            return prev;
        }

        const newPlayers = [...prev.players];
        newPlayers[prev.currentPlayerIndex] = {
            ...currentPlayer,
            cash: currentPlayer.cash - property.price,
            properties: [...currentPlayer.properties, property.id]
        };

        toast({ title: "Property Acquired!", description: `${currentPlayer.name} acquired ${property.name} for Ⓢ${property.price}.` });
        
        return { ...prev, players: newPlayers };
    });
    setActionModal(null);
  };


  const handleEndTurn = () => {
    setGameState((prev) => ({
      ...prev,
      currentPlayerIndex: (prev.currentPlayerIndex + 1) % prev.players.length,
      gameLog: [`${prev.players[prev.currentPlayerIndex].name}'s turn ended.`, ...prev.gameLog].slice(0, 50),
    }));
  };

  const handleSetCurrentPlayer = (playerIndex: number) => {
    setGameState(prev => ({
        ...prev,
        currentPlayerIndex: playerIndex,
        gameLog: [`[DEV] Switched view to ${prev.players[playerIndex].name}.`, ...prev.gameLog].slice(0,50),
    }));
  }

  const renderModalContent = () => {
    if (!actionModal) return null;

    if (actionModal.type === 'property') {
        const { space } = actionModal;
        const owner = gameState.players.find(p => p.properties.includes(space.id));
        return (
            <>
                <SheetHeader>
                    <div className="flex justify-center mb-2">
                      <BoardSpaceIcon space={space} className="w-10 h-10" />
                    </div>
                    <SheetTitle>{space.name}</SheetTitle>
                    <SheetDescription>
                        {space.group && <Badge className="my-2">{space.group}</Badge>}
                    </SheetDescription>
                </SheetHeader>
                <div className="py-4 space-y-4">
                    <div className="text-lg font-bold text-center p-4 rounded-lg bg-muted">
                        Price: Ⓢ{space.price.toLocaleString()}
                    </div>
                    <Card>
                        <CardContent className="p-4">
                            <h4 className="font-semibold mb-2">Rent</h4>
                            {space.rent ? (
                              <ul className="text-sm space-y-1">
                                  <li><span className="font-semibold">Base Rent: Ⓢ{space.rent[0]}</span></li>
                                  <li><span>Full Set Rent: Ⓢ{space.rent[0] * 2}</span></li>
                                  {space.rent.slice(1, 5).map((r, i) => (
                                      <li key={i} className="flex justify-between">
                                          <span>With {i + 1} Server Rack(s)</span>
                                          <span className="font-semibold">Ⓢ{r.toLocaleString()}</span>
                                      </li>
                                  ))}
                                  <li className="flex justify-between font-bold">
                                      <span>With Data Center</span>
                                      <span className="font-semibold">Ⓢ{space.rent[5].toLocaleString()}</span>
                                  </li>
                              </ul>
                            ) : (
                              <p className="text-sm text-muted-foreground">Rent is calculated based on other owned services.</p>
                            )}
                        </CardContent>
                    </Card>
                     {space.houseCost && (
                         <div className="text-center text-sm text-muted-foreground">Server Rack Cost: Ⓢ{space.houseCost.toLocaleString()}</div>
                     )}
                </div>
                <SheetFooter>
                    <Button variant="outline" onClick={() => setActionModal(null)}>Auction</Button>
                    <Button onClick={handleBuyProperty} disabled={!!owner}>Buy</Button>
                </SheetFooter>
            </>
        )
    }

    if (actionModal.type === 'event') {
        const { card, cardType, space } = actionModal;
        return (
             <>
                <SheetHeader>
                   <div className="flex justify-center mb-2">
                      <BoardSpaceIcon space={space} className="w-10 h-10" />
                    </div>
                    <SheetTitle className="capitalize">{cardType.replace('-', ' ')}</SheetTitle>
                    <SheetDescription className="sr-only">
                        {card.description}
                    </SheetDescription>
                </SheetHeader>
                <Card className="my-4">
                    <CardContent className="p-6 text-center">
                        <p className="text-lg">{card.description}</p>
                    </CardContent>
                </Card>
                <SheetFooter>
                    <Button onClick={() => setActionModal(null)}>OK</Button>
                </SheetFooter>
            </>
        )
    }
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <PlayerInfo gameState={gameState} onSetCurrentPlayer={handleSetCurrentPlayer} />
      
      <div className="w-2/3">
        <GameBoard board={gameState.board} players={gameState.players} />
      </div>

      <Controls 
        gameState={gameState}
        onRollDice={handleRollDice}
        onEndTurn={handleEndTurn}
        isRolling={isRolling}
      />

       <Sheet open={!!actionModal} onOpenChange={(isOpen) => !isOpen && setActionModal(null)}>
        <SheetContent>
            {renderModalContent()}
        </SheetContent>
      </Sheet>
    </div>
  );
}
