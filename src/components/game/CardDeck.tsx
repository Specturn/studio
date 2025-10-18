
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
            <Card className={cn(
                "w-full h-full rounded-lg flex flex-col items-center justify-center text-center p-2 transition-all duration-300",
                isCommunity 
                    ? "bg-blue-500/10 border-blue-500/30 shadow-[0_0_15px_0_rgba(59,130,246,0.3)] animate-pulse-glow-blue" 
                    : "bg-purple-500/10 border-purple-500/30 shadow-[0_0_15px_0_rgba(168,85,247,0.3)] animate-pulse-glow-purple"
            )}>
                 <Icon className={cn(
                    "w-10 h-10 mb-2",
                    isCommunity ? "text-blue-400" : "text-purple-400"
                )} />
                <p className="font-bold text-sm tracking-tight">{label}</p>
            </Card>
        </div>
    )
}
