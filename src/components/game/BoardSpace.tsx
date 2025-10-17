"use client";

import type { BoardSpace as BoardSpaceType } from "@/lib/game-types";
import { cn } from "@/lib/utils";
import {
  Landmark,
  Rocket,
  ShieldAlert,
  ParkingCircle,
  Briefcase,
  HelpCircle,
  TrendingUp,
  DollarSign,
  Bomb,
  Component,
  Server,
} from "lucide-react";

type BoardSpaceProps = {
  space: BoardSpaceType;
  index: number;
};

const getGridPosition = (index: number) => {
  if (index >= 0 && index <= 10) {
    // Bottom row (10 to 0)
    return { gridColumn: 11 - index, gridRow: 11 };
  }
  if (index > 10 && index <= 20) {
    // Left col (20 to 11)
    return { gridColumn: 1, gridRow: 11 - (index - 10) };
  }
  if (index > 20 && index <= 30) {
    // Top row (21 to 30)
    return { gridColumn: index - 20 + 1, gridRow: 1 };
  }
  if (index > 30 && index < 40) {
    // Right col (31 to 39)
    return { gridColumn: 11, gridRow: index - 30 + 1 };
  }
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
  "gaming": "bg-pink-500",
  isp: "bg-gray-700",
  "cloud-service": "bg-gray-400",
};

const SpecialIcon = ({ type, className }: { type: string; className: string }) => {
  switch (type) {
    case "go": return <Rocket className={className} />;
    case "jail": return <ShieldAlert className={className} />;
    case "free-parking": return <ParkingCircle className={className} />;
    case "go-to-jail": return <Bomb className={className} />;
    case "community-chest": return <HelpCircle className={className} />;
    case "chance": return <TrendingUp className={className} />;
    case "income-tax":
    case "super-tax": return <DollarSign className={className} />;
    case "isp": return <Server className={className} />;
    case "cloud-service": return <Component className={className} />;
    default: return <Landmark className={className} />;
  }
};

export function BoardSpace({ space, index }: BoardSpaceProps) {
  const style = getGridPosition(index);
  const isCorner = index % 10 === 0;
  const isHorizontal = index > 20 && index < 30 || index > 0 && index < 10;
  
  const baseClasses = "flex items-center justify-center border border-foreground/10 text-center text-[8px] leading-tight relative overflow-hidden";
  const cornerClasses = "flex-col p-2";
  const sideClasses = `p-1 ${isHorizontal ? 'flex-col' : ''}`;

  if (space.type === "property" || space.type === "isp" || space.type === "cloud-service") {
    return (
      <div
        style={style}
        className={cn(baseClasses, sideClasses, "bg-card")}
      >
        <div
          className={cn(
            "absolute top-0 left-0 right-0 h-1/4",
            groupColors[space.group]
          )}
        />
        <div className={cn("mt-2 flex flex-col gap-1 items-center justify-between h-full", isHorizontal ? 'pt-1' : 'pt-0')}>
          <p className="font-bold uppercase tracking-tighter">{space.name}</p>
          <SpecialIcon type={space.type} className="w-4 h-4 text-muted-foreground my-1"/>
          <p className="font-semibold">${space.price.toLocaleString()}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={style} className={cn(baseClasses, isCorner ? cornerClasses : sideClasses, "bg-card")}>
      <div className={cn("flex flex-col items-center justify-center gap-1", isHorizontal ? 'h-full' : 'w-full', isCorner ? 'h-full w-full' : '')}>
        <p className={cn("font-bold uppercase", isCorner ? "text-xs" : "")}>{space.name}</p>
        <SpecialIcon type={space.type} className={cn("text-muted-foreground", isCorner ? "w-8 h-8" : "w-6 h-6")} />
        {space.type.includes("tax") && (
          <p className="font-semibold">${(space as any).amount.toLocaleString()}</p>
        )}
      </div>
    </div>
  );
}
