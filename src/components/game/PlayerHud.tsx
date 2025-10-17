
"use client";

import type { GameState, Player, PropertySpace } from "@/lib/game-types";
import { PlayerInfo, PlayerInfoDevSwitcher } from "./PlayerInfo";

type PlayerHudProps = {
  gameState: GameState;
  onSetCurrentPlayer: (playerIndex: number) => void;
};

export function PlayerHud({ gameState, onSetCurrentPlayer }: PlayerHudProps) {
  const { players, currentPlayerIndex } = gameState;

  const getPlayerNetWorth = (player: Player) => {
    const propertiesValue = player.properties.reduce((acc, propId) => {
      const property = gameState.board.find((p) => p.id === propId) as PropertySpace;
      // Note: This doesn't account for houses/hotels value yet
      return acc + (property?.price || 0);
    }, 0);
    return player.cash + propertiesValue;
  };

  const sortedPlayers = [...players].sort(
    (a, b) => getPlayerNetWorth(b) - getPlayerNetWorth(a)
  );
  
  const leaderId = sortedPlayers.length > 0 ? sortedPlayers[0].id : null;

  return (
    <div className="absolute top-4 left-4 right-4 z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {players.map((player, index) => (
            <PlayerInfo
              key={player.id}
              player={player}
              isCurrentPlayer={index === currentPlayerIndex}
              isLeader={player.id === leaderId}
              getNetWorth={getPlayerNetWorth}
            />
          ))}
          <PlayerInfoDevSwitcher gameState={gameState} onSetCurrentPlayer={onSetCurrentPlayer} />
        </div>
    </div>
  );
}

    