
"use client";

import { useState, useEffect } from "react";
import { GameBoard } from "./GameBoard";
import { initialGameState } from "@/lib/game-data";
import type { GameState, PropertySpace, BoardSpace, ActionModalData, Player } from "@/lib/game-types";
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
import { PlayerHud } from "./PlayerHud";
import { Controls } from "./Controls";
import { PlayerHand } from "./PlayerHand";

export function GameUI() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [isRolling, setIsRolling] = useState(false);
  const [actionModal, setActionModal] = useState<ActionModalData | null>(null);
  const [showAnalystButton, setShowAnalystButton] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    // Apply starting game effects from tokens
    setGameState(prev => {
        const newPlayers = prev.players.map(p => {
            if (p.token === 'architect') {
                return {...p, cash: p.cash - 100};
            }
            // Add other start-of-game effects here
            return p;
        });
        
        const logMessages = newPlayers.map((p, i) => {
            if (p.token === 'architect' && prev.players[i].cash !== p.cash) {
                return `${p.name} (Architect) starts with Ⓢ100 less cash.`;
            }
            return null;
        }).filter(Boolean) as string[];

        if(logMessages.length > 0) {
            return {
                ...prev,
                players: newPlayers,
                gameLog: [...logMessages, ...prev.gameLog]
            }
        }
        return prev;
    });
  }, []);

  const handleRollDice = (isReroll = false) => {
    if (isRolling) return;
    setIsRolling(true);
    setShowAnalystButton(false);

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

        const currentPlayer = gameState.players[gameState.currentPlayerIndex];
        // Analyst ability check
        if (currentPlayer.token === 'analyst' && !currentPlayer.analystAbilityUsed && !isReroll) {
            setShowAnalystButton(true);
        }

        setGameState((prev) => {
          const newPosition = (currentPlayer.position + totalRoll) % prev.board.length;
          
          const newPlayers = [...prev.players];
          newPlayers[prev.currentPlayerIndex] = {
            ...currentPlayer,
            position: newPosition,
            analystAbilityUsed: isReroll ? true : currentPlayer.analystAbilityUsed
          };

          const landedSpace = prev.board[newPosition];
          const logMessage = `${currentPlayer.name} rolled a ${totalRoll}${isReroll ? ' (Analyst reroll)' : ''} and landed on ${landedSpace.name}.`;

          // Pass LAUNCHPAD
          if (newPosition < currentPlayer.position) {
              const launchpadCash = 200 + (currentPlayer.token === 'evangelist' ? 50 : 0);
              newPlayers[prev.currentPlayerIndex].cash += launchpadCash;
              toast({ title: "Passed LAUNCHPAD!", description: `${currentPlayer.name} collected Ⓢ${launchpadCash}.` });
          }

          // Check space action
          setTimeout(() => {
            handleSpaceAction(landedSpace, newPlayers[prev.currentPlayerIndex], totalRoll);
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

  const handleAnalystReroll = () => {
    handleRollDice(true);
  }

  const handleSpaceAction = (space: BoardSpace, player: Player, diceRoll: number) => {
     // Influencer token check
     if (space.type === 'community-fund' || space.type === 'market-shift') {
        setGameState(prev => {
            const newPlayers = prev.players.map(p => {
                if (p.token === 'influencer' && p.id !== player.id) {
                    return {...p, cash: p.cash + 20};
                }
                return p;
            });
            const influencerLogs = newPlayers.filter((p, i) => prev.players[i].cash !== p.cash).map(p => `${p.name} (Influencer) gained Ⓢ20.`)
            return {...prev, players: newPlayers, gameLog: [...influencerLogs, ...prev.gameLog]};
        });
     }


     if (space.type === "property" || space.type === "transport-hub" || space.type === "utility") {
        const owner = gameState.players.find(p => p.properties.includes(space.id));

        // Fabricator Con
        if (space.type === 'transport-hub' && player.token === 'fabricator') {
            setGameState(prev => {
                const newPlayers = prev.players.map(p => p.id === player.id ? { ...p, cash: p.cash - 100 } : p);
                return { ...prev, players: newPlayers };
            });
            toast({ title: "Logistics Fee", description: `${player.name} paid Ⓢ100 for landing on a Transport Hub.`, variant: "destructive"});
        }

        if (owner && owner.id !== player.id) {
            // GHOST ABILITY
            if(player.token === 'ghost' && !player.ghostAbilityUsed) {
                // For simplicity, we'll just have it trigger automatically. A real implementation would show a button.
                setGameState(prev => {
                    const newPlayers = prev.players.map(p => p.id === player.id ? {...p, ghostAbilityUsed: true} : p);
                    return {...prev, players: newPlayers};
                });
                toast({ title: "Ghost Ability Used!", description: `${player.name} avoided paying rent this time.`});
                return;
            }

            // Pay rent
            let rent = 0;
            if (space.type === 'property'){
                rent = (space as PropertySpace).rent[0]; // Simplified rent
            } else if (space.type === 'utility') {
                const bothUtilitiesOwned = gameState.players.find(p => p.id === owner.id)?.properties.filter(id => gameState.board.find(b => b.id === id)?.type === 'utility').length === 2;
                let multiplier = bothUtilitiesOwned ? 10 : 4;
                if(owner.token === 'fabricator' && bothUtilitiesOwned) {
                    multiplier = 12;
                }
                rent = diceRoll * multiplier;
            } else if (space.type === 'transport-hub') {
                 const ownedHubs = gameState.players.find(p => p.id === owner.id)?.properties.filter(id => gameState.board.find(b => b.id === id)?.type === 'transport-hub').length || 1;
                 rent = (space as PropertySpace).rent[ownedHubs - 1];
            }
            
            // Visionary token check
            if (owner.token === 'visionary') {
                if (owner.visionaryColorGroup === (space as PropertySpace).group) {
                    rent = Math.floor(rent * 1.2);
                } else {
                    rent = Math.floor(rent * 0.8);
                }
            }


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
        // Analyst Con
        if (space.type === 'market-shift' && player.token === 'analyst') {
            setGameState(prev => {
                const newPlayers = prev.players.map(p => p.id === player.id ? { ...p, cash: p.cash - 50 } : p);
                return { ...prev, players: newPlayers };
            });
            toast({ title: "Analysis Fee", description: `${player.name} paid a Ⓢ50 fee.`, variant: "destructive"});
        }
        const card = space.type === 'community-fund' ? gameState.communityChestCards[0] : gameState.chanceCards[0];
        setActionModal({ type: 'event', card, cardType: space.type, space });
        // simplified logic, just show card
     } else if (space.type === 'tax'){
        let taxAmount = (space as any).amount;
        if (player.token === 'vc') {
            taxAmount *= 2;
        }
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
        let price = property.price;

        if (currentPlayer.cash < price) {
            toast({ title: "Not enough Specs!", description: "You don't have enough specs to buy this property.", variant: "destructive" });
            return prev;
        }

        const newPlayers = [...prev.players];
        newPlayers[prev.currentPlayerIndex] = {
            ...currentPlayer,
            cash: currentPlayer.cash - price,
            properties: [...currentPlayer.properties, property.id]
        };

        toast({ title: "Property Acquired!", description: `${currentPlayer.name} acquired ${property.name} for Ⓢ${price}.` });
        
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
    setShowAnalystButton(false);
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
        const currentPlayer = gameState.players[gameState.currentPlayerIndex];
        let price = space.price;
        let houseCost = space.houseCost;
        if (currentPlayer.token === 'architect' && houseCost) {
            houseCost = Math.floor(houseCost * 0.9);
        }
        if(currentPlayer.token === 'evangelist' && houseCost){
            houseCost = Math.ceil(houseCost * 1.1);
        }
        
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
                        Price: Ⓢ{price.toLocaleString()}
                    </div>
                    <Card>
                        <CardContent className="p-4">
                            <h4 className="font-semibold mb-2">Rent</h4>
                            {space.rent && space.rent.length > 0 ? (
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
                              <p className="text-sm text-muted-foreground">Rent is calculated based on dice roll and other owned services.</p>
                            )}
                        </CardContent>
                    </Card>
                     {houseCost && (
                         <div className="text-center text-sm text-muted-foreground">Server Rack Cost: Ⓢ{houseCost.toLocaleString()}</div>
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
        const currentPlayer = gameState.players[gameState.currentPlayerIndex];
        let cardDescription = card.description;
        
        // Fixer Con
        if(currentPlayer.token === 'fixer' && card.description.includes('Pay')) {
            // This is a simplification. A real implementation would parse the amount.
            cardDescription = card.description.replace('Pay', 'Pay double:');
        }


        return (
             <>
                <SheetHeader>
                   <div className="flex justify-center mb-2">
                      <BoardSpaceIcon space={space} className="w-10 h-10" />
                    </div>
                    <SheetTitle className="capitalize">{cardType.replace('-', ' ')}</SheetTitle>
                    <SheetDescription>
                        {card.description}
                    </SheetDescription>
                </SheetHeader>
                <Card className="my-4">
                    <CardContent className="p-6 text-center">
                        <p className="text-lg">{cardDescription}</p>
                    </CardContent>
                </Card>
                <SheetFooter>
                    <Button onClick={() => setActionModal(null)}>OK</Button>
                </SheetFooter>
            </>
        )
    }
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <div className="h-screen w-screen flex flex-col p-4 gap-4">
      <PlayerHud 
        gameState={gameState}
        onSetCurrentPlayer={handleSetCurrentPlayer}
       />
      
      <div className="flex-grow grid grid-cols-[320px_1fr_320px] items-stretch min-h-0 gap-4">
        <PlayerHand gameState={gameState} />

        <div className="flex-grow flex items-center justify-center">
          <GameBoard board={gameState.board} players={gameState.players} />
        </div>

        <Controls 
          gameState={gameState}
          onRollDice={() => handleRollDice()}
          onEndTurn={handleEndTurn}
          isRolling={isRolling}
        />
      </div>
      
      {showAnalystButton && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50">
            <Button onClick={handleAnalystReroll} variant="destructive" size="lg">Use Analyst Ability (Re-roll)</Button>
        </div>
      )}


       <Sheet open={!!actionModal} onOpenChange={(isOpen) => !isOpen && setActionModal(null)}>
        <SheetContent>
            {renderModalContent()}
        </SheetContent>
      </Sheet>
    </div>
  );
}
