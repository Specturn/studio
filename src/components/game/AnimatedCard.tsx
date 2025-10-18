
"use client";

import { useEffect, useState } from 'react';
import type { GameCard } from '@/lib/game-types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { cn } from '@/lib/utils';
import { Activity, Gift } from 'lucide-react';

interface AnimatedCardProps {
    card: GameCard;
    cardType: 'community-fund' | 'market-shift';
    onAnimationComplete: () => void;
}

export function AnimatedCard({ card, cardType, onAnimationComplete }: AnimatedCardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    useEffect(() => {
        const flipTimer = setTimeout(() => {
            setIsFlipped(true);
        }, 1000); // Time until flip

        const completeTimer = setTimeout(() => {
            onAnimationComplete();
        }, 3000); // Total animation time + time to read

        return () => {
            clearTimeout(flipTimer);
            clearTimeout(completeTimer);
        };
    }, [onAnimationComplete]);

    const Icon = cardType === 'community-fund' ? Gift : Activity;
    const animationClass = cardType === 'community-fund' ? 'animate-draw-community' : 'animate-draw-market';

    return (
        <div 
            className={cn(
                "absolute top-1/2 left-1/2 z-20 w-64 h-96",
                "[perspective:1000px]",
                animationClass
            )}
        >
            <div 
                className={cn(
                    "relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d]",
                    isFlipped && "[transform:rotateY(180deg)]"
                )}
            >
                {/* Card Back */}
                <div className="absolute w-full h-full [backface-visibility:hidden]">
                    <Card className="w-full h-full flex flex-col items-center justify-center bg-primary/20 border-primary">
                        <Icon className="w-24 h-24 text-primary" />
                        <p className="mt-4 text-2xl font-bold text-primary capitalize">
                            {cardType.replace('-', ' ')}
                        </p>
                    </Card>
                </div>
                {/* Card Front */}
                <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <Card className="w-full h-full flex flex-col items-center justify-center">
                        <CardHeader>
                            <CardTitle className="capitalize text-center">{cardType.replace('-', ' ')}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-lg">{card.description}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
