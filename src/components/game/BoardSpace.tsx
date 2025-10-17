"use client";

import type { BoardSpace as BoardSpaceType, Player } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BoardSpaceIcon } from "./BoardSpaceIcon";

type BoardSpaceProps = {
  space: BoardSpaceType;
  index: number;
  players: Player[];
};

const getGridPosition = (index: number) => {
  if (index === 0) return { gridColumnStart: 12, gridRowStart: 12 };
  if (index > 0 && index < 10) return { gridColumnStart: 12 - index, gridRowStart: 12 };
  if (index === 10) return { gridColumnStart: 1, gridRowStart: 12 };
  if (index > 10 && index < 20) return { gridColumnStart: 1, gridRowStart: 12 - (index - 10) };
  if (index === 20) return { gridColumnStart: 1, gridRowStart: 1 };
  if (index > 20 && index < 30) return { gridColumnStart: index - 20 + 2, gridRowStart: 1 };
  if (index === 30) return { gridColumnStart: 12, gridRowStart: 1 };
  if (index > 30 && index < 40) return { gridColumnStart: 12, gridRowStart: index - 30 + 2 };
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
  const style = getGridPosition(index);
  const isCorner = index % 10 === 0;
  const isHorizontal = (index > 20 && index < 30) || (index > 0 && index < 10);

  const baseClasses = "flex items-center justify-center border border-foreground/10 text-center relative overflow-hidden bg-card/50 backdrop-blur-sm";
  const cornerClasses = "col-span-2 row-span-2 flex-col p-2";
  const sideClasses = `p-1 ${isHorizontal ? 'flex-col' : ''}`;
  
  const owner = players.find(p => space.type === 'property' && p.properties.includes(space.id));

  const spaceContent = (
    <div
      style={style}
      className={cn(baseClasses, isCorner ? cornerClasses : sideClasses, 'transition-all duration-200 ease-in-out hover:bg-card/80 hover:shadow-lg')}
    >
        <div className="absolute inset-0 bg-grid-slate-100/10 [mask-image:linear-gradient(0deg,#fff,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-grid-slate-100/10 [mask-image:linear-gradient(90deg,#fff,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(90deg,rgba(255,255,255,0.1),rgba(255,255,255,0))]"></div>
      {(space.type === "property" || space.type === "isp" || space.type === "cloud-service") && space.group && (
        <div
            className={cn(
              "absolute top-0 left-0 right-0 h-1.5",
              isHorizontal && 'top-auto bottom-0',
              !isHorizontal && (index > 10 && index < 20) && 'left-auto right-0 h-full w-1.5',
              !isHorizontal && (index > 30 && index < 40) && 'right-auto left-0 h-full w-1.5',
              groupColors[space.group]
            )}
          />
      )}
       <div className={cn("relative flex flex-col items-center justify-center gap-1.5 h-full w-full", isCorner ? "p-2" : "p-1")}>
            <BoardSpaceIcon space={space} className={cn("w-6 h-6 drop-shadow-sm", isCorner ? "w-10 h-10" : "")}/>
            <p className={cn("font-bold uppercase tracking-tight text-[10px]", isCorner ? "text-sm mt-1" : "px-1")}>{space.name}</p>
        </div>
    </div>
  );

  if ((space.type === 'property' || space.type === 'isp' || space.type === 'cloud-service') && space.price) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{spaceContent}</TooltipTrigger>
          <TooltipContent>
            <p className="font-bold">{space.name}</p>
            {space.price && <p>Price: ${space.price.toLocaleString()}</p>}
            {owner && <p>Owner: {owner.name}</p>}
            {!owner && <p>Not owned</p>}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return spaceContent;
}
