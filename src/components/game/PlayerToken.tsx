
"use client";

import type { Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";

type PlayerTokenProps = {
  player: Player;
};

// Dimensions based on a 13x13 grid where corners are 2x2 and sides are 10x2 or 2x10
const CORNER_SIZE_PERCENT = (2 / 13) * 100;
const SIDE_SPACE_SIZE_PERCENT = (1 / 13) * 100;

const getCoordinatesForIndex = (index: number) => {
    // Bottom Row (0-10)
    if (index >= 0 && index < 10) {
        const spaceIndex = 9 - index; // 0 for space 9, 9 for space 0 (LAUNCHPAD)
        return { bottom: '5.5%', left: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%` };
    }
    if (index === 10) return { bottom: '5.5%', left: '5.5%' }; // Jail

    // Left Row (11-20)
    if (index > 10 && index < 20) {
        const spaceIndex = 19 - index; // 0 for space 19, 8 for space 11
        return { top: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%`, left: '5.5%' };
    }
    if (index === 20) return { top: '5.5%', left: '5.5%' }; // Free Parking

    // Top Row (21-30)
    if (index > 20 && index < 30) {
        const spaceIndex = index - 21; // 0 for space 21, 8 for space 29
        return { top: '5.5%', left: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%` };
    }
    if (index === 30) return { top: '5.5%', right: '5.5%' }; // Go to Jail

    // Right Row (31-39)
    if (index > 30 && index < 40) {
        const spaceIndex = index - 31; // 0 for space 31, 8 for space 39
        return { top: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%`, right: '5.5%' };
    }

    // Default for safety (LAUNCHPAD)
    return { bottom: '5.5%', right: '5.5%' };
};



export function PlayerToken({ player }: PlayerTokenProps) {
  const { position, color, name } = player;

  const coords = getCoordinatesForIndex(position);

  // Offset players slightly so they don't overlap perfectly
  const randomOffsetX = (name.charCodeAt(0) % 10 - 5) * 2;
  const randomOffsetY = (name.charCodeAt(1) % 10 - 5) * 2;
  
  const style: React.CSSProperties = {
    ...coords,
    transform: `translate(-50%, -50%) translate(${randomOffsetX}px, ${randomOffsetY}px)`,
    transition: 'top 1s ease-in-out, right 1s ease-in-out, bottom 1s ease-in-out, left 1s ease-in-out',
    backgroundColor: color,
  };

  return (
    <div
      title={name}
      style={style}
      className="absolute z-10 h-5 w-5 rounded-full border-2 border-white shadow-lg"
    />
  );
}
