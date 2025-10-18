
"use client";

import type { Player } from "@/lib/game-types";

type PlayerTokenProps = {
  player: Player;
  totalOnSpace: number;
  spaceIndex: number;
};

// The board is a 11x11 grid. Each space is 1/11th of the width/height.
const getCoordinatesForIndex = (index: number) => {
    // Returns position of the center of a space in percentages
    const spaceSize = 100 / 11;
    const cornerPos = spaceSize / 2; // Center of a corner space
    const sidePos = (i: number) => cornerPos + (i * spaceSize);

    // LAUNCHPAD (bottom-right corner)
    if (index === 0) return { bottom: `${cornerPos}%`, right: `${cornerPos}%` };
    // Bottom Row (indexes 1-9)
    if (index > 0 && index < 10) {
        return { bottom: `${cornerPos}%`, right: `${sidePos(10 - index)}%` };
    }
    // JAIL (bottom-left corner)
    if (index === 10) return { bottom: `${cornerPos}%`, left: `${cornerPos}%` };
    // Left Row (indexes 11-19)
    if (index > 10 && index < 20) {
        return { bottom: `${sidePos(index - 10)}%`, left: `${cornerPos}%` };
    }
    // FREE PARKING (top-left corner)
    if (index === 20) return { top: `${cornerPos}%`, left: `${cornerPos}%` };
    // Top Row (indexes 21-29)
    if (index > 20 && index < 30) {
        return { top: `${cornerPos}%`, left: `${sidePos(index - 20)}%` };
    }
    // GO TO JAIL (top-right corner)
    if (index === 30) return { top: `${cornerPos}%`, right: `${cornerPos}%` };
    // Right Row (indexes 31-39)
    if (index > 30 && index < 40) {
        return { top: `${sidePos(index - 30)}%`, right: `${cornerPos}%` };
    }

    // Default for safety (LAUNCHPAD)
    return { bottom: `${cornerPos}%`, right: `${cornerPos}%` };
};


const getOffsetStyle = (totalOnSpace: number, spaceIndex: number) => {
    if (totalOnSpace <= 1) {
        // Center the single token
        return { transform: 'translate(-50%, -50%)', width: '1.25rem', height: '1.25rem', zIndex: 10 };
    }
    
    // Arrange multiple tokens in a circle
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
