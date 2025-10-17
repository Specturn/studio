"use client";

import type { PropertySpace } from "@/lib/game-types";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BoardSpaceIcon } from "./BoardSpaceIcon";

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

type PlayerPropertyCardProps = {
  space: PropertySpace;
};

export function PlayerPropertyCard({ space }: PlayerPropertyCardProps) {
  return (
    <Card className="overflow-hidden relative transition-transform duration-200 ease-in-out hover:scale-105 hover:shadow-lg">
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-2",
          groupColors[space.group]
        )}
      />
      <CardContent className="p-2 pt-4">
        <div className="flex flex-col items-center text-center gap-1">
          <BoardSpaceIcon space={space} className="w-5 h-5" />
          <p className="text-xs font-semibold leading-tight tracking-tighter">
            {space.name}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}