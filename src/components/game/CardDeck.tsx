
"use client"

import { Card } from "../ui/card";
import { cn } from "@/lib/utils";
import { Activity, Gift } from "lucide-react";

type CardDeckProps = {
    type: 'community-fund' | 'market-shift';
}

export function CardDeck({ type }: CardDeckProps) {
    const isCommunity = type === 'community-fund';
    const Icon = isCommunity ? Gift : Activity;
    const label = isCommunity ? "Community Fund" : "Market Shift";

    return (
        <div className="relative w-40 h-28 flex flex-col items-center justify-center">
            {/* Base card */}
            <Card className={cn(
                "absolute w-full h-full rounded-lg flex flex-col items-center justify-center text-center p-2 transition-all duration-300",
                isCommunity ? "bg-blue-500/10 border-blue-500/50" : "bg-purple-500/10 border-purple-500/50"
            )}>
                 <Icon className={cn(
                    "w-10 h-10 mb-1",
                    isCommunity ? "text-blue-400" : "text-purple-400"
                )} />
                <p className="font-bold text-xs tracking-tight">{label}</p>
            </Card>

            {/* Stack effect cards */}
             <Card className={cn("absolute w-full h-full rounded-lg transform -rotate-3", isCommunity ? "bg-blue-500/10 border-blue-500/50" : "bg-purple-500/10 border-purple-500/50")} />
            <Card className={cn("absolute w-full h-full rounded-lg transform rotate-3", isCommunity ? "bg-blue-500/10 border-blue-500/50" : "bg-purple-500/10 border-purple-500/50")} />
        </div>
    )
}
