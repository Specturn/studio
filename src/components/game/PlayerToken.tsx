
"use client";

import type { Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";

type PlayerTokenProps = {
  player: Player;
  totalOnSpace: number;
  spaceIndex: number;
};

// Dimensions based on a 13x13 grid where corners are 2x2 (taking up 2/13 of space)
// and sides are 10 spaces of 1x2 or 2x1.
const CORNER_SIZE_UNITS = 2;
const SIDE_SPACE_COUNT = 9; // 10 spaces total, 9 between corners
const TOTAL_UNITS = CORNER_SIZE_UNITS + SIDE_SPACE_COUNT; // 11 logical units of spaces. Corners are 1 unit, sides are 1 unit. Wait no.
const GRID_SIZE = 13; // 13x13 grid

const getCoordinatesForIndex = (index: number) => {
    // We are thinking in a 13-unit grid.
    // Corners are 2x2 units.
    // Side spaces are 1 unit wide/tall.
    const cornerCenter = (1.5 / GRID_SIZE) * 100;
    const sideCenter = (0.5 / GRID_SIZE) * 100;
    
    // Position of a space on a side row/col (from 0-8)
    const sidePos = (i: number) => (((CORNER_SIZE_UNITS - 0.5) + i) / GRID_SIZE) * 100;

    // Bottom Row (indexes 1-9)
    if (index > 0 && index < 10) {
        const spaceNum = 8 - (index - 1); // 0-8, right to left
        return { bottom: `${cornerCenter}%`, left: `${sidePos(spaceNum)}%` };
    }
    // Left Row (indexes 11-19)
    if (index > 10 && index < 20) {
        const spaceNum = (index - 11); // 0-8, bottom to top
        return { top: `${sidePos(8-spaceNum)}%`, left: `${cornerCenter}%` };
    }
    // Top Row (indexes 21-29)
    if (index > 20 && index < 30) {
        const spaceNum = (index - 21); // 0-8, left to right
        return { top: `${cornerCenter}%`, left: `${sidePos(spaceNum)}%` };
    }
    // Right Row (indexes 31-39)
    if (index > 30 && index < 40) {
        const spaceNum = (index - 31); // 0-8, top to bottom
        return { top: `${sidePos(spaceNum)}%`, right: `${cornerCenter}%` };
    }

    // Corner spaces
    if (index === 0) return { bottom: `${cornerCenter}%`, right: `${cornerCenter}%` }; // LAUNCHPAD (bottom-right)
    if (index === 10) return { bottom: `${cornerCenter}%`, left: `${cornerCenter}%` }; // Jail (bottom-left)
    if (index === 20) return { top: `${cornerCenter}%`, left: `${cornerCenter}%` }; // Free Parking (top-left)
    if (index === 30) return { top: `${cornerCenter}%`, right: `${cornerCenter}%` }; // Go to Jail (top-right)

    // Default for safety (LAUNCHPAD)
    return { bottom: `${cornerCenter}%`, right: `${cornerCenter}%` };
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
