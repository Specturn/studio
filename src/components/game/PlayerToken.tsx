
"use client";

import type { Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";

type PlayerTokenProps = {
  player: Player;
  totalOnSpace: number;
  spaceIndex: number;
};

// Dimensions based on a 13x13 grid where corners are 2x2 and sides are 10x2 or 2x10
const CORNER_SIZE_PERCENT = (2 / 13) * 100;
const SIDE_SPACE_SIZE_PERCENT = (1 / 13) * 100;

const getCoordinatesForIndex = (index: number) => {
    // Bottom Row (0-10)
    if (index === 0) return { bottom: '7.7%', right: '7.7%' }; // LAUNCHPAD
    if (index > 0 && index < 10) {
        const spaceIndex = 9 - (index - 1);
        return { bottom: '7.7%', left: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%` };
    }
    if (index === 10) return { bottom: '7.7%', left: '7.7%' }; // Jail

    // Left Row (11-20)
    if (index > 10 && index < 20) {
        const spaceIndex = 19 - index;
        return { top: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%`, left: '7.7%' };
    }
    if (index === 20) return { top: '7.7%', left: '7.7%' }; // Free Parking

    // Top Row (21-30)
    if (index > 20 && index < 30) {
        const spaceIndex = index - 21;
        return { top: '7.7%', left: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%` };
    }
    if (index === 30) return { top: '7.7%', right: '7.7%' }; // Go to Jail

    // Right Row (31-39)
    if (index > 30 && index < 40) {
        const spaceIndex = index - 31;
        return { top: `${CORNER_SIZE_PERCENT + spaceIndex * SIDE_SPACE_SIZE_PERCENT + SIDE_SPACE_SIZE_PERCENT / 2}%`, right: '7.7%' };
    }

    // Default for safety (LAUNCHPAD)
    return { bottom: '7.7%', right: '7.7%' };
};


const getOffsetStyle = (totalOnSpace: number, spaceIndex: number) => {
    if (totalOnSpace <= 1) return { transform: 'translate(-50%, -50%)', width: '1.25rem', height: '1.25rem' };
    
    const angle = (spaceIndex / totalOnSpace) * 2 * Math.PI;
    const radius = totalOnSpace <= 4 ? 0.6 : 0.8; // a small radius in rem
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    return {
        transform: `translate(-50%, -50%) translate(${x}rem, ${y}rem)`,
        width: '1rem',
        height: '1rem',
        zIndex: 10 + spaceIndex,
    };
};


export function PlayerToken({ player, totalOnSpace, spaceIndex }: PlayerTokenProps) {
  const { position, color, name } = player;

  const coords = getCoordinatesForIndex(position);
  const offsetStyle = getOffsetStyle(totalOnSpace, spaceIndex);
  
  const style: React.CSSProperties = {
    ...coords,
    ...offsetStyle,
    transition: 'top 1s ease-in-out, right 1s ease-in-out, bottom 1s ease-in-out, left 1s ease-in-out, transform 0.3s ease, width 0.3s ease, height 0.3s ease',
    backgroundColor: color,
  };

  return (
    <div
      title={name}
      style={style}
      className="absolute rounded-full border-2 border-white shadow-lg"
    />
  );
}
