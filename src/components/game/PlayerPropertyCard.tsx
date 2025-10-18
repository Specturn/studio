
"use client";

import type { PropertySpace } from "@/lib/game-types";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BoardSpaceIcon } from "./BoardSpaceIcon";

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


type PlayerPropertyCardProps = {
  space: PropertySpace;
};

export function PlayerPropertyCard({ space }: PlayerPropertyCardProps) {
  return (
    <Card className="overflow-hidden relative transition-transform duration-200 ease-in-out hover:scale-105 hover:shadow-lg w-full">
      <div
        className={cn(
          "h-2 w-full",
          groupColors[space.group]
        )}
      />
      <CardContent className="p-3">
        <div className="flex items-center text-left gap-3">
          <BoardSpaceIcon space={space} className="w-6 h-6 flex-shrink-0" />
          <div className="flex-grow">
            <p className="text-sm font-semibold leading-tight tracking-tight">
              {space.name}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

    
