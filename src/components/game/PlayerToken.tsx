"use client";

import type { Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";

type PlayerTokenProps = {
  player: Player;
};

// Dimensions based on a 13x13 grid where corners are 2x2 and sides are 10x2 or 2x10
const CORNER_SIZE_PERCENT = (2 / 13) * 100;
const SIDE_SPACE_SIZE_PERCENT = (1 / 13) * 100;

const getCoordinatesForIndex = (index: number) => {
  // Bottom Row (0-10)
  if (index >= 0 && index <= 10) {
    const spaceIndex = 10 - index; // 0 for space 10, 10 for GO
    if (index === 0) return { bottom: '5.5%', left: '94.5%'}; // GO
    if (index === 10) return { bottom: '5.5%', left: '5.5%'}; // Jail
    return { bottom: '5.5%', left: `${(spaceIndex) * SIDE_SPACE_SIZE_PERCENT + CORNER_SIZE_PERCENT / 2}%` };
  }
  // Left Row (11-20)
  if (index > 10 && index <= 20) {
    const spaceIndex = 20 - index; // 0 for space 20, 9 for space 11
    if (index === 20) return { top: '5.5%', left: '5.5%'}; // Free Parking
    return { top: `${(spaceIndex) * SIDE_SPACE_SIZE_PERCENT + CORNER_SIZE_PERCENT / 2}%`, left: '5.5%' };
  }
  // Top Row (21-30)
  if (index > 20 && index <= 30) {
    const spaceIndex = index - 20; // 1 for space 21, 10 for space 30
    if (index === 30) return { top: '5.5%', right: '5.5%'}; // Go to Jail
    return { top: '5.5%', left: `${(spaceIndex-1) * SIDE_SPACE_SIZE_PERCENT + CORNER_SIZE_PERCENT}%` };
  }
  // Right Row (31-39)
  if (index > 30 && index < 40) {
     const spaceIndex = index - 30; // 1 for space 31
    return { top: `${(spaceIndex - 1) * SIDE_SPACE_SIZE_PERCENT + CORNER_SIZE_PERCENT}%`, right: '5.5%' };
  }
  // Default for safety, should not be used
  return { top: '50%', left: '50%'};
};


export function PlayerToken({ player }: PlayerTokenProps) {
  const { position, color, name } = player;

  const coords = getCoordinatesForIndex(position);

  // Offset players slightly so they don't overlap perfectly
  const randomOffsetX = (name.charCodeAt(0) % 10 - 5) * 3;
  const randomOffsetY = (name.charCodeAt(1) % 10 - 5) * 3;
  
  const style: React.CSSProperties = {
    ...coords,
    transform: 'translate(-50%, -50%)',
    transition: 'top 1s ease-in-out, right 1s ease-in-out, bottom 1s ease-in-out, left 1s ease-in-out',
    backgroundColor: color,
  };
  
  const innerStyle: React.CSSProperties = {
     transform: `translate(${randomOffsetX}px, ${randomOffsetY}px)`,
  }

  return (
    <div
      style={style}
      className="absolute z-10"
    >
       <div
          title={name}
          style={innerStyle}
          className="h-6 w-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg"
        >
          <User className="h-4 w-4 text-white" />
        </div>
    </div>
  );
}
