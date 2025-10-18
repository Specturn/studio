
"use client";

import type { Player } from "@/lib/game-types";

type PlayerTokenProps = {
  player: Player;
  totalOnSpace: number;
  spaceIndex: number;
};

// The board is a 13x13 grid. Each space is 1/13th of the width/height.
const getCoordinatesForIndex = (index: number) => {
    // Returns position of the center of a space in percentages
    const cornerSize = (100 / 13) * 2;
    const propSize = 100 / 13;

    const cornerPos = (i: number) => propSize * i + (cornerSize / 2);
    const propPos = (i: number) => cornerSize + propSize * i + (propSize / 2);

    // Bottom Row
    if (index === 0) return { bottom: `${cornerSize / 2}%`, right: `${cornerSize / 2}%` };
    if (index > 0 && index < 10) {
        return { bottom: `${cornerSize / 2}%`, right: `${propPos(9 - index)}%` };
    }
    
    // Left Row
    if (index === 10) return { bottom: `${cornerSize / 2}%`, left: `${cornerSize / 2}%` };
    if (index > 10 && index < 20) {
        return { bottom: `${propPos(index - 11)}%`, left: `${cornerSize / 2}%` };
    }
    
    // Top Row
    if (index === 20) return { top: `${cornerSize / 2}%`, left: `${cornerSize / 2}%` };
    if (index > 20 && index < 30) {
        return { top: `${cornerSize / 2}%`, left: `${propPos(index - 21)}%` };
    }
    
    // Right Row
    if (index === 30) return { top: `${cornerSize / 2}%`, right: `${cornerSize / 2}%` };
    if (index > 30 && index < 40) {
        return { top: `${propPos(index - 31)}%`, right: `${cornerSize / 2}%` };
    }

    // Default for safety (LAUNCHPAD)
    return { bottom: '0%', right: '0%' };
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
