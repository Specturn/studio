"use client";

import type { Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";

type PlayerTokenProps = {
  player: Player;
};

// Dimensions based on an 11x11 grid
const CORNER_SIZE = 9; // %
const SIDE_WIDTH = 7.36; // % (100 - 2 * 9) / 9
const SIDE_HEIGHT = 7.36; // %

const getCoordinatesForIndex = (index: number) => {
  if (index >= 0 && index <= 10) { // Bottom row
    const pos = index === 10 ? 0 : CORNER_SIZE + (9 - index) * SIDE_WIDTH + SIDE_WIDTH/4;
    return { bottom: `${SIDE_HEIGHT/4}%`, left: `${pos}%` };
  }
  if (index > 10 && index <= 20) { // Left row
    const pos = index === 20 ? 0 : CORNER_SIZE + (19 - index) * SIDE_HEIGHT + SIDE_HEIGHT/4;
    return { top: `${pos}%`, left: `${SIDE_WIDTH/4}%` };
  }
  if (index > 20 && index <= 30) { // Top row
    const pos = index === 30 ? 0 : CORNER_SIZE + (29 - index) * SIDE_WIDTH + SIDE_WIDTH/4;
    return { top: `${SIDE_HEIGHT/4}%`, right: `${pos}%` };
  }
  if (index > 30 && index < 40) { // Right row
    const pos = index === 40 ? 0 : CORNER_SIZE + (39 - index) * SIDE_HEIGHT + SIDE_HEIGHT/4;
    return { bottom: `${pos}%`, right: `${SIDE_WIDTH/4}%` };
  }
  return { top: '50%', left: '50%'}; // Should not happen
};


export function PlayerToken({ player }: PlayerTokenProps) {
  const { position, color, name } = player;

  const coords = getCoordinatesForIndex(position);

  // Offset players slightly so they don't overlap perfectly
  const randomOffsetX = (name.charCodeAt(0) % 10 - 5) * 2;
  const randomOffsetY = (name.charCodeAt(1) % 10 - 5) * 2;
  
  const style: React.CSSProperties = {
    ...coords,
    transform: `translate(${randomOffsetX}px, ${randomOffsetY}px)`,
    transition: 'top 1s ease-in-out, right 1s ease-in-out, bottom 1s ease-in-out, left 1s ease-in-out',
    backgroundColor: color,
  };

  return (
    <div
      title={name}
      style={style}
      className="absolute h-6 w-6 rounded-full flex items-center justify-center z-10 border-2 border-white shadow-lg"
    >
      <User className="h-4 w-4 text-white" />
    </div>
  );
}
