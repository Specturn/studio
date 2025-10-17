"use client";

import type { Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";

type PlayerTokenProps = {
  player: Player;
};

// Dimensions based on a 13x13 grid
const CORNER_SIZE_PERCENT = 2 / 13 * 100; // Each corner is 2 grid units
const SIDE_SPACE_SIZE_PERCENT = 1 / 13 * 100; // Each side space is 1 grid unit

const getCoordinatesForIndex = (index: number) => {
  // Bottom Row (0-10)
  if (index >= 0 && index <= 10) {
    const left = index === 0 ? `calc(100% - ${CORNER_SIZE_PERCENT / 2}%)` : `${(10 - index) * SIDE_SPACE_SIZE_PERCENT + (CORNER_SIZE_PERCENT / 2)}%`;
    return { bottom: `${CORNER_SIZE_PERCENT / 2}%`, left, transform: 'translate(-50%, 50%)' };
  }
  // Left Row (11-20)
  if (index > 10 && index <= 20) {
    const top = index === 20 ? `${CORNER_SIZE_PERCENT / 2}%` : `${(20 - index) * SIDE_SPACE_SIZE_PERCENT + CORNER_SIZE_PERCENT / 2}%`;
    return { left: `${CORNER_SIZE_PERCENT / 2}%`, top, transform: 'translate(-50%, -50%)' };
  }
  // Top Row (21-30)
  if (index > 20 && index <= 30) {
    const right = index === 30 ? `calc(100% - ${CORNER_SIZE_PERCENT / 2}%)` : `${(30 - index) * SIDE_SPACE_SIZE_PERCENT + (CORNER_SIZE_PERCENT / 2)}%`;
    return { top: `${CORNER_SIZE_PERCENT / 2}%`, right, transform: 'translate(50%, -50%)' };
  }
  // Right Row (31-39)
  if (index > 30 && index < 40) {
    const bottom = index === 40 /* Not possible, but for consistency */ ? `${CORNER_SIZE_PERCENT / 2}%` : `${(40 - index) * SIDE_SPACE_SIZE_PERCENT + (CORNER_SIZE_PERCENT / 2)}%`;
    return { right: `${CORNER_SIZE_PERCENT / 2}%`, bottom, transform: 'translate(50%, 50%)' };
  }
  // Default for safety, should not be used
  return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)'};
};


export function PlayerToken({ player }: PlayerTokenProps) {
  const { position, color, name } = player;

  const coords = getCoordinatesForIndex(position);

  // Offset players slightly so they don't overlap perfectly
  const randomOffsetX = (name.charCodeAt(0) % 10 - 5) * 3;
  const randomOffsetY = (name.charCodeAt(1) % 10 - 5) * 3;
  
  const style: React.CSSProperties = {
    ...coords,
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
