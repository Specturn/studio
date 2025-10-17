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
import { Badge } from "../ui/badge";

type BoardSpaceProps = {
  space: BoardSpaceType;
  index: number;
  players: Player[];
};

const getGridPosition = (index: number) => {
  // 13x13 grid including corners
  const size = 11; // 0-11
  const span = 2;
  const colStart = [
      size + 1, ...Array.from({length: size - 1}, (_, i) => size - i), 1, ...Array.from({length: size - 1}, () => 1), 1, ...Array.from({length: size - 1}, (_, i) => i + 3), size + 1, ...Array.from({length: size - 1}, () => size + 1)
  ];
  const rowStart = [
      size + 1, ...Array.from({length: size - 1}, () => size + 1), size + 1, ...Array.from({length: size - 1}, (_, i) => size - i), 1, ...Array.from({length: size - 1}, () => 1), 1, ...Array.from({length: size - 1}, (_, i) => i + 3)
  ];

  const colEnd = (index % (size-1) === 0) ? 'span 2' : undefined;
  const rowEnd = (index % (size-1) === 0) ? 'span 2' : undefined;

  if (index === 0) return { gridColumnStart: size + 1, gridRowStart: size + 1, gridColumnEnd: 'span 2', gridRowEnd: 'span 2' };
  if (index > 0 && index < size) return { gridColumnStart: size - index + 1, gridRowStart: size + 1, gridRowEnd: 'span 2' };
  if (index === size) return { gridColumnStart: 1, gridRowStart: size + 1, gridColumnEnd: 'span 2', gridRowEnd: 'span 2' };
  if (index > size && index < size * 2) return { gridColumnStart: 1, gridRowStart: size - (index - size) + 1, gridColumnEnd: 'span 2' };
  if (index === size * 2) return { gridColumnStart: 1, gridRowStart: 1, gridColumnEnd: 'span 2', gridRowEnd: 'span 2' };
  if (index > size * 2 && index < size * 3) return { gridColumnStart: index - (size * 2) + 1, gridRowStart: 1, gridRowEnd: 'span 2' };
  if (index === size * 3) return { gridColumnStart: size + 1, gridRowStart: 1, gridColumnEnd: 'span 2', gridRowEnd: 'span 2' };
  if (index > size * 3 && index < size * 4) return { gridColumnStart: size + 1, gridRowStart: index - (size * 3) + 1, gridRowEnd: 'span 2' };
  return {};
};


const groupColors: { [key: string]: string } = {
  "deep-tech": "bg-red-500",
  saas: "bg-sky-400",
  "e-commerce": "bg-yellow-500",
  "social-media": "bg-blue-500",
  "dev-tools": "bg-green-500",
  "fin-tech": "bg-purple-500",
  "data-infra": "bg-orange-500",
  gaming: "bg-pink-500",
  isp: "bg-gray-700",
  "cloud-service": "bg-gray-400",
};

export function BoardSpace({ space, index, players }: BoardSpaceProps) {
  const isCorner = index % 10 === 0;
  const isHorizontal = (index > 20 && index < 30) || (index > 0 && index < 10);

  const baseClasses = "flex items-center justify-center border border-foreground/10 text-center relative overflow-hidden bg-card/50 backdrop-blur-sm";
  const cornerClasses = "col-span-2 row-span-2 flex-col p-2";
  const sideClasses = `p-1 ${isHorizontal ? 'flex-col' : 'flex-row'}`;
  
  const owner = players.find(p => space.type === 'property' && p.properties.includes(space.id));
  
  const spaceContent = (
    <div
      className={cn(baseClasses, isCorner ? cornerClasses : sideClasses, 'transition-all duration-200 ease-in-out hover:bg-card/80 hover:shadow-lg')}
    >
        <div className="absolute inset-0 bg-grid-slate-100/10 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-grid-slate-100/10 [mask-image:linear-gradient(90deg,#fff,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(90deg,rgba(255,255,255,0.1),rgba(255,255,255,0))]"></div>
      {(space.type === "property" || space.type === "isp" || space.type === "cloud-service") && space.group && (
        <div
            className={cn(
              "absolute top-0 left-0 right-0 h-1.5",
              isHorizontal && !isCorner && 'top-auto bottom-0',
              !isHorizontal && !isCorner && (index > 10 && index < 20) && 'left-auto right-0 h-full w-1.5',
              !isHorizontal && !isCorner && (index > 30 && index < 40) && 'right-auto left-0 h-full w-1.5',
               owner && "opacity-50",
            )}
            style={{backgroundColor: owner ? owner.color : groupColors[space.group]}}
          />
      )}
       <div className={cn("relative flex flex-col items-center justify-center gap-1.5 h-full w-full", isCorner ? "p-2" : "p-1")}>
            <BoardSpaceIcon space={space} className={cn("w-6 h-6 drop-shadow-sm", isCorner ? "w-10 h-10" : "")}/>
            <p className={cn("font-bold uppercase tracking-tight text-[10px]", isCorner ? "text-sm mt-1" : "px-1")}>{space.name}</p>
        </div>
         {owner && (
            <div 
              style={{ backgroundColor: owner.color }} 
              className="absolute inset-0 bg-opacity-20 backdrop-blur-[1px]"
            />
          )}
    </div>
  );

  if ((space.type === 'property' || space.type === 'isp' || space.type === 'cloud-service') && 'price' in space) {
    const propSpace = space as PropertySpace;
    return (
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>{spaceContent}</TooltipTrigger>
          <TooltipContent className="p-0 border-none bg-transparent shadow-2xl animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95">
             <Card className="w-64 border-primary/20">
                {propSpace.group && <div className={cn("h-2 w-full", groupColors[propSpace.group])} />}
                <CardContent className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                        <BoardSpaceIcon space={propSpace} className="w-8 h-8" />
                        <div>
                          <p className="font-bold text-lg leading-tight">{propSpace.name}</p>
                          {propSpace.group && <Badge variant="secondary" className="mt-1">{propSpace.group}</Badge>}
                        </div>
                    </div>
                    
                    <div className="text-lg font-bold text-center p-2 rounded-lg bg-muted">
                        Price: ${propSpace.price.toLocaleString()}
                    </div>

                    {propSpace.rent && (
                        <ul className="text-sm space-y-1">
                            {propSpace.rent.map((r, i) => (
                                <li key={i} className="flex justify-between">
                                    <span>{i === 0 ? 'Site only' : `With ${i} server(s)`}</span>
                                    <span className="font-semibold">${r.toLocaleString()}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {propSpace.houseCost && (
                         <div className="text-center text-xs text-muted-foreground pt-2 border-t">Server cost: ${propSpace.houseCost.toLocaleString()}</div>
                     )}

                    {owner && (
                      <div className="text-center text-sm pt-2 border-t" style={{color: owner.color}}>
                        Owned by: <span className="font-bold">{owner.name}</span>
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
