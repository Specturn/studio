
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
    // Grid is 11x11. Corners are 1x1. Side spaces are 1x1.
    if (index === 0) return { gridRow: '11', gridColumn: '11' }; // GO (bottom-right)
    if (index > 0 && index < 10) return { gridRow: '11', gridColumn: `${11 - index}` };
    
    if (index === 10) return { gridRow: '11', gridColumn: '1' }; // Jail (bottom-left)
    if (index > 10 && index < 20) return { gridRow: `${11 - (index - 10)}`, gridColumn: '1' };

    if (index === 20) return { gridRow: '1', gridColumn: '1' }; // Free Parking (top-left)
    if (index > 20 && index < 30) return { gridRow: '1', gridColumn: `${1 + (index - 20)}` };

    if (index === 30) return { gridRow: '1', gridColumn: '11' }; // Go to Jail (top-right)
    if (index > 30 && index < 40) return { gridRow: `${1 + (index - 30)}`, gridColumn: '11' };

    return {};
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

// Helper function to convert hex to rgba
const hexToRgba = (hex: string, alpha: number): string => {
    if (!hex) return `rgba(255, 255, 255, ${alpha})`;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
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

  const baseClasses = "relative flex items-center justify-center text-center overflow-hidden bg-card/50 backdrop-blur-sm border border-white/10";
  
  const owner = players.find(p => (space.type === 'property' || space.type === 'transport-hub' || space.type === 'utility') && p.properties.includes(space.id));
  
  const spaceContent = (
    <div
      style={getGridPosition(index)}
      className={cn(baseClasses, 'transition-all duration-200 ease-in-out hover:bg-card/80 hover:shadow-lg')}
    >
        {owner && (
            <div 
              className="absolute inset-0 z-0"
              style={{ 
                background: `linear-gradient(to top, ${hexToRgba(owner.color, 0.6)} 0%, transparent 60%)` 
              }} 
            />
        )}
      {(space.type === "property" || space.type === "transport-hub" || space.type === "utility") && (space as PropertySpace).group && (
        <div
            className={cn(
              "absolute",
              groupColors[(space as PropertySpace).group],
              {
                'top-0 left-0 right-0 h-2': isBottomRow && !isCorner,
                'bottom-0 left-0 right-0 h-2': isTopRow && !isCorner,
                'left-0 top-0 bottom-0 w-2': isLeftCol && !isCorner,
                'right-0 top-0 bottom-0 w-2': isRightCol && !isCorner,
                // Corners need special handling if they have colors, but they don't in standard monopoly
              }
            )}
          />
      )}
       <div className={cn("relative flex flex-col items-center justify-center gap-1 h-full w-full", isCorner ? "p-4" : "p-1")}>
            <BoardSpaceIcon space={space} className={cn("w-6 h-6", isCorner && "w-10 h-10")} />
            <p className={cn("font-bold uppercase tracking-tight text-[9px] leading-tight text-center", "px-1")}>{space.name}</p>
        </div>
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
