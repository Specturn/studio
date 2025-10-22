
"use client";

import React, { useState, useEffect, useRef } from "react";
import { GameBoard } from "./GameBoard";
import { Controls } from "./Controls";
import { initialGameState } from "@/lib/game-data";
import type { GameState, PropertySpace, BoardSpace, ActionModalData, Player, GameCard } from "@/lib/game-types";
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

export function GameUI() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [isRolling, setIsRolling] = useState(false);
  const [hasRolled, setHasRolled] = useState(false);
  const [actionModal, setActionModal] = useState<ActionModalData | null>(null);
  const [showAnalystButton, setShowAnalystButton] = useState(false);
  const [drawnCard, setDrawnCard] = useState<{card: GameCard, cardType: 'community-fund' | 'market-shift'} | null>(null);

  const { toast } = useToast();
  
  const gameStateRef = useRef(gameState);
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);


  useEffect(() => {
    // Apply starting game effects from tokens
    let logMessages: string[] = [];
    const newPlayers = initialGameState.players.map(p => {
        if (p.token === 'architect') {
            logMessages.push(`${p.name} (Architect) starts with Ⓢ100 less cash.`);
            return {...p, cash: p.cash - 100};
        }
        return p;
    });

    if(logMessages.length > 0) {
        setGameState(prev => ({
            ...prev,
            players: newPlayers,
            gameLog: [...logMessages, ...prev.gameLog]
        }));
    }
  }, []);

  const handleRollDice = (isReroll = false) => {
    if (isRolling || drawnCard || hasRolled) return;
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

        setGameState(currentState => {
            const player = currentState.players[currentState.currentPlayerIndex];
            const currentPosition = player.position;
            const newPosition = (currentPosition + totalRoll) % currentState.board.length;
            
            let passedLaunchpad = false;
            let launchpadCash = 0;
            if (newPosition < currentPosition) {
                passedLaunchpad = true;
                launchpadCash = 200 + (player.token === 'evangelist' ? 50 : 0);
            }

            const newPlayers = [...currentState.players];
            const updatedPlayer = {
                ...player,
                position: newPosition,
                cash: player.cash + launchpadCash,
                analystAbilityUsed: isReroll ? true : player.analystAbilityUsed
            };
            newPlayers[currentState.currentPlayerIndex] = updatedPlayer;
            
            const landedSpace = currentState.board[newPosition];
            let logMessage = `${player.name} rolled a ${totalRoll}${isReroll ? ' (Analyst reroll)' : ''} and landed on ${landedSpace.name}.`;
            
            const updatedState = {
                ...currentState,
                dice: finalDice,
                players: newPlayers,
                gameLog: [logMessage, ...currentState.gameLog].slice(0, 50),
            };

            // Using the ref to get the latest state for actions after the animation
            setTimeout(() => {
                const latestState = gameStateRef.current;
                const playerForAction = latestState.players[latestState.currentPlayerIndex];
                if (passedLaunchpad) {
                    toast({ title: "Passed LAUNCHPAD!", description: `${playerForAction.name} collected Ⓢ${launchpadCash}.` });
                }
                
                if (playerForAction.token === 'analyst' && !playerForAction.analystAbilityUsed && !isReroll) {
                    setShowAnalystButton(true);
                }

                handleSpaceAction(landedSpace, playerForAction, totalRoll);
            }, 500);

            return updatedState;
        });

        setIsRolling(false);
        setHasRolled(true);
      }
    }, 100);
  };

  const handleAnalystReroll = () => {
    // Undo the last move before re-rolling
    setHasRolled(false);
    handleRollDice(true);
  }

  const handleSpaceAction = (space: BoardSpace, player: Player, diceRoll: number) => {
     let influencerLogs: string[] = [];
     let rentToast: { title: string, description: string, variant?: "destructive" } | null = null;
     let taxToast: { title: string, description: string, variant?: "destructive" } | null = null;
     let logisticsToast: { title: string, description: string, variant?: "destructive" } | null = null;
     let ghostToast: { title: string, description: string } | null = null;
     let analysisToast: { title: string, description: string, variant?: "destructive" } | null = null;

     setGameState(currentState => {
        let tempPlayers = [...currentState.players];
        let tempLog = [...currentState.gameLog];
        let playerIndex = tempPlayers.findIndex(p => p.id === player.id);
        
        if (playerIndex === -1) return currentState;
        
        let currentPlayer = tempPlayers[playerIndex];

        if (space.type === 'community-fund' || space.type === 'market-shift') {
            const influencerUpdates = tempPlayers.map(p => {
                if (p.token === 'influencer' && p.id !== currentPlayer.id) {
                    influencerLogs.push(`${p.name} (Influencer) gained Ⓢ20.`);
                    return {...p, cash: p.cash + 20};
                }
                return p;
            });
            tempPlayers = influencerUpdates;
            playerIndex = tempPlayers.findIndex(p => p.id === player.id); // Re-find index
            currentPlayer = tempPlayers[playerIndex];
            if(influencerLogs.length > 0) {
                tempLog = [...influencerLogs, ...tempLog];
            }
        }

        if (space.type === "property" || space.type === "transport-hub" || space.type === "utility") {
            const owner = tempPlayers.find(p => p.properties.includes(space.id));

            if (space.type === 'transport-hub' && currentPlayer.token === 'fabricator') {
                currentPlayer = { ...currentPlayer, cash: currentPlayer.cash - 100 };
                logisticsToast = { title: "Logistics Fee", description: `${currentPlayer.name} paid Ⓢ100 for landing on a Transport Hub.`, variant: "destructive"};
            }

            if (owner && owner.id !== currentPlayer.id) {
                if(currentPlayer.token === 'ghost' && !currentPlayer.ghostAbilityUsed) {
                    currentPlayer = {...currentPlayer, ghostAbilityUsed: true};
                    ghostToast = { title: "Ghost Ability Used!", description: `${currentPlayer.name} avoided paying rent this time.`};
                } else {
                let rent = 0;
                if (space.type === 'property'){
                    rent = (space as PropertySpace).rent[0];
                } else if (space.type === 'utility') {
                    const ownerUtilities = tempPlayers.find(p => p.id === owner.id)?.properties.filter(id => {
                        const boardSpace = currentState.board.find(b => b.id === id);
                        return boardSpace && boardSpace.type === 'utility';
                    }).length || 0;
                    const bothUtilitiesOwned = ownerUtilities === 2;
                    let multiplier = bothUtilitiesOwned ? 10 : 4;
                    if(owner.token === 'fabricator' && bothUtilitiesOwned) {
                        multiplier = 12;
                    }
                    rent = diceRoll * multiplier;
                } else if (space.type === 'transport-hub') {
                    const ownedHubs = tempPlayers.find(p => p.id === owner.id)?.properties.filter(id => {
                        const boardSpace = currentState.board.find(b => b.id === id);
                        return boardSpace && boardSpace.type === 'transport-hub';
                    }).length || 1;
                    rent = (space as PropertySpace).rent[ownedHubs - 1];
                }
                
                if (owner.token === 'visionary') {
                    if (owner.visionaryColorGroup === (space as PropertySpace).group) {
                        rent = Math.floor(rent * 1.2);
                    } else {
                        rent = Math.floor(rent * 0.8);
                    }
                }
                
                const ownerIndex = tempPlayers.findIndex(p => p.id === owner.id);
                currentPlayer = {...currentPlayer, cash: currentPlayer.cash - rent};
                if (ownerIndex !== -1) tempPlayers[ownerIndex] = {...tempPlayers[ownerIndex], cash: tempPlayers[ownerIndex].cash + rent};
                
                rentToast = { title: "Rent Paid", description: `${currentPlayer.name} paid Ⓢ${rent} to ${owner.name}.`, variant: "destructive" };
                }
            } else if (!owner) {
                setActionModal({ type: 'property', space: space as PropertySpace });
            }
        } else if (space.type === 'community-fund' || space.type === 'market-shift') {
            if (space.type === 'market-shift' && currentPlayer.token === 'analyst') {
                currentPlayer = { ...currentPlayer, cash: currentPlayer.cash - 50 };
                analysisToast = { title: "Analysis Fee", description: `${currentPlayer.name} paid a Ⓢ50 fee.`, variant: "destructive"};
            }
            const card = space.type === 'community-fund' ? currentState.communityChestCards[0] : currentState.chanceCards[0];
            setDrawnCard({ card, cardType: space.type });
        } else if (space.type === 'tax'){
            let taxAmount = (space as any).amount;
            if (currentPlayer.token === 'vc') {
                taxAmount *= 2;
            }
            currentPlayer = {...currentPlayer, cash: currentPlayer.cash - taxAmount };
            taxToast = { title: "Tax Paid", description: `${currentPlayer.name} paid Ⓢ${taxAmount} in taxes.`, variant: "destructive" };
        } 

        tempPlayers[playerIndex] = currentPlayer;
        
        if(rentToast) toast(rentToast);
        if(taxToast) toast(taxToast);
        if(logisticsToast) toast(logisticsToast);
        if(ghostToast) toast(ghostToast);
        if(analysisToast) toast(analysisToast);

        return { ...currentState, players: tempPlayers, gameLog: tempLog };
     });
  }

  const handleAnimationComplete = () => {
    if (!drawnCard) return;
    const latestState = gameStateRef.current;
    setActionModal({ type: 'event', card: drawnCard.card, cardType: drawnCard.cardType, space: latestState.board[latestState.players[latestState.currentPlayerIndex].position] });
    setDrawnCard(null);
  }

  const handleCardAction = () => {
    if (actionModal?.type !== 'event') return;

    const { card } = actionModal;

    setGameState(currentState => {
        let newPlayers = [...currentState.players];
        let newLog = [...currentState.gameLog];
        let player = newPlayers[currentState.currentPlayerIndex];
        const playerIndex = currentState.currentPlayerIndex;

        switch(card.id) {
            case 'cc-1': // Collect 200
                player = { ...player, cash: player.cash + 200 };
                break;
            case 'cc-2': // Pay 50
                player = { ...player, cash: player.cash - 50 };
                break;
            case 'cc-3': // Get out of Beta Free
                player = { ...player, getOutOfBetaCards: player.getOutOfBetaCards + 1 };
                break;
            case 'cc-4': // Go to Beta
                player = { ...player, position: 10, inBetaTesting: true };
                newLog.unshift(`${player.name} was sent to Beta Testing.`);
                break;
            case 'ch-1': // Advance to Launchpad
                player = { ...player, position: 0, cash: player.cash + 200 };
                newLog.unshift(`${player.name} advanced to LAUNCHPAD and collected Ⓢ200.`);
                break;
            case 'ch-2': // Collect 150
                player = { ...player, cash: player.cash + 150 };
                break;
            case 'ch-3': // Pay 15 to each player
                let totalPaid = 0;
                newPlayers = newPlayers.map((p, index) => {
                    if (index !== playerIndex) {
                        totalPaid += 15;
                        return { ...p, cash: p.cash + 15 };
                    }
                    return p;
                });
                player = { ...player, cash: player.cash - totalPaid };
                break;
            case 'ch-4': // Advance to nearest Transport Hub
                const currentPos = player.position;
                const hubPositions = [5, 15, 25, 35];
                let nearestHub = hubPositions[0];
                let minDistance = 40;
                hubPositions.forEach(hubPos => {
                    let distance = hubPos - currentPos;
                    if (distance < 0) distance += 40;
                    if (distance < minDistance) {
                        minDistance = distance;
                        nearestHub = hubPos;
                    }
                });
                player = { ...player, position: nearestHub };
                newLog.unshift(`${player.name} advanced to the nearest Transport Hub.`);
                // Note: Rent logic for landing on hub needs to be re-triggered.
                // This simplified version just moves the player.
                break;
        }

        newPlayers[playerIndex] = player;
        return { ...currentState, players: newPlayers, gameLog: newLog };
    });

    setActionModal(null);
  };

  const handleBuyProperty = () => {
    if (actionModal?.type !== 'property') return;
    
    const { space: property } = actionModal;
    
    setGameState(currentState => {
        const currentPlayer = currentState.players[currentState.currentPlayerIndex];
        let price = property.price;

        if (currentPlayer.cash < price) {
            toast({ title: "Not enough Specs!", description: "You don't have enough specs to buy this property.", variant: "destructive" });
            setActionModal(null);
            return currentState;
        }

        const newPlayers = [...currentState.players];
        const playerIndex = newPlayers.findIndex(p => p.id === currentPlayer.id);
        
        if (playerIndex !== -1) {
            const playerToUpdate = {...newPlayers[playerIndex]};
            playerToUpdate.cash -= price;
            playerToUpdate.properties.push(property.id);
            newPlayers[playerIndex] = playerToUpdate;

            toast({ title: "Property Acquired!", description: `${playerToUpdate.name} acquired ${property.name} for Ⓢ${price}.` });
        }
        
        setActionModal(null);
        return { ...currentState, players: newPlayers };
    });
};


  const handleEndTurn = () => {
    setGameState((prev) => ({
      ...prev,
      currentPlayerIndex: (prev.currentPlayerIndex + 1) % prev.players.length,
      gameLog: [`${prev.players[(prev.currentPlayerIndex + 1) % prev.players.length].name}'s turn.`, `${prev.players[prev.currentPlayerIndex].name}'s turn ended.`, ...prev.gameLog].slice(0, 50),
    }));
    setShowAnalystButton(false);
    setHasRolled(false);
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
                        Price: Ⓢ{(price || 0).toLocaleString()}
                    </div>
                    <Card>
                        <CardContent className="p-4">
                            <h4 className="font-semibold mb-2">Rent</h4>
                            {space.type === 'property' && space.rent && space.rent.length > 1 ? (
                              <ul className="text-sm space-y-1">
                                  <li><span className="font-semibold">Base Rent: Ⓢ{space.rent[0].toLocaleString()}</span></li>
                                  <li><span>Full Set Rent: Ⓢ{(space.rent[0] * 2).toLocaleString()}</span></li>
                                  {space.rent.slice(1, 5).map((r, i) => (
                                      <li key={i} className="flex justify-between">
                                          <span>With {i + 1} Server Rack(s)</span>
                                          <span className="font-semibold">Ⓢ{r.toLocaleString()}</span>
                                      </li>
                                  ))}
                                  {space.rent.length > 5 &&
                                    <li className="flex justify-between font-bold">
                                        <span>With Data Center</span>
                                        <span className="font-semibold">Ⓢ{space.rent[5].toLocaleString()}</span>
                                    </li>
                                  }
                              </ul>
                            ) : space.type === 'transport-hub' && space.rent && space.rent.length > 0 ? (
                                <ul className="text-sm space-y-1">
                                    {space.rent.map((r, i) => (
                                        <li key={i} className="flex justify-between">
                                            <span>Rent with {i + 1} Hub(s)</span>
                                            <span className="font-semibold">Ⓢ{r.toLocaleString()}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : space.type === 'utility' ? (
                                <div className="text-sm space-y-1 text-center">
                                    <p>If one utility is owned, rent is 4 times amount shown on dice.</p>
                                    <p>If both utilities are owned, rent is 10 times amount shown on dice.</p>
                                </div>
                            ): (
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
                    <Button onClick={handleCardAction}>OK</Button>
                </SheetFooter>
            </>
        )
    }
  }

  return (
    <div className="relative flex w-full p-4 gap-4">
      <main className="flex-grow flex items-start justify-center">
        <GameBoard 
            board={gameState.board} 
            players={gameState.players}
            drawnCard={drawnCard}
            onAnimationComplete={handleAnimationComplete}
            gameLog={gameState.gameLog}
        />
      </main>

      <div className="sticky top-4 h-screen-minus-2rem">
         <Controls
          gameState={gameState}
          onRollDice={() => handleRollDice()}
          onEndTurn={handleEndTurn}
          isRolling={isRolling}
          onSetCurrentPlayer={handleSetCurrentPlayer}
          hasRolled={hasRolled}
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
