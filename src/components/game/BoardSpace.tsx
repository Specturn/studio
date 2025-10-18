
"use client";

import type { BoardSpace as BoardSpaceType, Player, PropertySpace } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BoardSpaceIcon } from "./BoardSpaceIcon";
import { Card, CardContent } from "@/components/ui/card";

const getGridPosition = (index: number) => {
    // Custom grid positions for a 13x13 grid
    // Bottom row (left to right)
    if (index === 0) return { gridArea: '12 / 12 / 14 / 14' }; // GO
    if (index > 0 && index < 10) return { gridArea: `12 / ${12 - index} / 14 / ${13 - index}` };
    // Left col (bottom to top)
    if (index === 10) return { gridArea: '12 / 1 / 14 / 3' }; // Jail
    if (index > 10 && index < 20) return { gridArea: `${12 - (index - 10)} / 1 / ${13 - (index - 10)} / 3` };
    // Top row (left to right)
    if (index === 20) return { gridArea: '1 / 1 / 3 / 3' }; // Free Parking
    if (index > 20 && index < 30) return { gridArea: `1 / ${index - 20 + 2} / 3 / ${index - 20 + 3}` };
    // Right col (top to bottom)
    if (index === 30) return { gridArea: '1 / 12 / 3 / 14' }; // Go to Jail
    if (index > 30 && index < 40) return { gridArea: `${index - 30 + 2} / 12 / ${index - 30 + 3} / 14` };
    return {};
};

// Helper to convert hex to rgba
const hexToRgba = (hex: string, alpha: number) => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16);
        g = parseInt(hex[2] + hex[2], 16);
        b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
        r = parseInt(hex.substring(1, 3), 16);
        g = parseInt(hex.substring(3, 5), 16);
        b = parseInt(hex.substring(5, 7), 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};


const groupColors: { [key: string]: string } = {
  "brown": "bg-amber-800",
  "light-blue": "bg-sky-400",
  "pink": "bg-pink-500",
  "orange": "bg-orange-500",
  "red": "bg-red-500",
  "yellow": "bg-yellow-400",
  "green": "bg-green-500",
  "dark-blue": "bg-blue-700",
  "transport-hub": "bg-gray-700",
  "utility": "bg-gray-400",
};

interface BoardSpaceProps {
  space: BoardSpaceType;
  index: number;
  players: Player[];
}

export function BoardSpace({ space, index, players }: BoardSpaceProps) {
  const isCorner = index % 10 === 0;
  const isTopRow = index > 20 && index < 30;
  const isBottomRow = index > 0 && index < 10;
  const isLeftCol = index > 10 && index < 20;
  const isRightCol = index > 30 && index < 40;

  const baseClasses = "flex items-center justify-center text-center relative overflow-hidden bg-card/50 backdrop-blur-sm border border-white/10";
  const cornerClasses = "flex-col p-2";
  const sideClasses = "p-1 flex-col";
  
  const owner = players.find(p => (space.type === 'property' || space.type === 'transport-hub' || space.type === 'utility') && p.properties.includes(space.id));

  const ownerStyle = owner ? {
    background: `radial-gradient(ellipse at center, ${hexToRgba(owner.color, 0.4)} 0%, ${hexToRgba(owner.color, 0)} 70%)`,
  } : {};
  
  const spaceContent = (
    <div
      style={getGridPosition(index)}
      className={cn(baseClasses, isCorner ? cornerClasses : sideClasses, 'transition-all duration-200 ease-in-out hover:bg-card/80 hover:shadow-lg')}
    >
      {(space.type === "property" || space.type === "transport-hub" || space.type === "utility") && (space as PropertySpace).group && (
        <div
            className={cn(
              "absolute h-full w-2",
              groupColors[(space as PropertySpace).group],
              (isTopRow) && 'bottom-0 left-0 right-0 w-full h-2',
              (isBottomRow) && 'top-0 left-0 right-0 w-full h-2',
              isLeftCol && 'right-0 top-0 bottom-0 w-2 h-full',
              isRightCol && 'left-0 top-0 bottom-0 w-2 h-full',
            )}
          />
      )}
       <div className={cn("relative flex flex-col items-center justify-center gap-1 h-full w-full", isCorner ? "p-2" : "p-1")}>
            <BoardSpaceIcon space={space} className={cn("w-6 h-6", isCorner && "w-10 h-10")} />
            <p className={cn("font-bold uppercase tracking-tight text-[9px] leading-tight text-center", "px-1")}>{space.name}</p>
        </div>
         {owner && (
            <div 
              style={ownerStyle} 
              className="absolute inset-0"
            />
          )}
    </div>
  );

  if (space.type === 'property' || space.type === 'transport-hub' || space.type === 'utility') {
    const propSpace = space as PropertySpace;
    return (
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>{spaceContent}</TooltipTrigger>
          <TooltipContent className="p-0 border-none bg-transparent shadow-2xl animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95">
             <Card className="w-64 border-primary/20">
                {propSpace.group && <div className={cn("h-4 w-full", groupColors[propSpace.group])} />}
                <CardContent className="p-4 space-y-2">
                    <div className="flex items-center gap-3">
                        <BoardSpaceIcon space={propSpace} className="w-8 h-8" />
                        <div>
                          <p className="font-bold text-lg leading-tight">{propSpace.name}</p>
                          {owner && <p className="text-sm" style={{color: owner.color}}>Owned by: {owner.name}</p>}
                          {!owner && <p className="text-sm text-muted-foreground">Unowned</p>}
                        </div>
                    </div>
                    
                    {propSpace.price && (
                      <div className="text-lg font-bold text-center p-2 rounded-lg bg-muted">
                          Price: Ⓢ{propSpace.price.toLocaleString()}
                      </div>
                    )}

                    {propSpace.rent && propSpace.rent.length > 0 && (
                        <div className="text-center">
                            Base Rent: <span className="font-bold">Ⓢ{propSpace.rent[0].toLocaleString()}</span>
                        </div>
                    )}
                </CardContent>
            </Card>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return spaceContent;
}
