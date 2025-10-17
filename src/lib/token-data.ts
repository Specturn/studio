
import type { PlayerToken } from "./game-types";

export const playerTokens: PlayerToken[] = [
  {
    id: "architect",
    name: "The Architect",
    description: "Builds for less, but starts with less.",
    pro: "10% discount on all building costs.",
    con: "Starts with Ⓢ100 less cash.",
  },
  {
    id: "evangelist",
    name: "The Evangelist",
    description: "Earns more from passing LAUNCHPAD, but pays more for buildings.",
    pro: "Collect an extra Ⓢ50 when passing LAUNCHPAD.",
    con: "Pays a 10% surcharge on all building costs.",
  },
  {
    id: "vc",
    name: "The VC",
    description: "Can hijack auctions, but pays double on taxes.",
    pro: "Gets a final 5-second priority window to buy any auctioned property.",
    con: "Pays double on all tax spaces.",
  },
  {
    id: "visionary",
    name: "The Visionary",
    description: "Gets a bonus from their chosen industry, but a penalty on others.",
    pro: "Earns 20% more rent from properties in their secretly chosen color group.",
    con: "Earns 20% less rent from all other properties.",
  },
  {
    id: "ghost",
    name: "The Ghost",
    description: "Can avoid rent once, but can't use 'Get Out of Beta' cards.",
    pro: "Once per game, can skip paying rent on an opponent's property.",
    con: "Cannot use 'Get Out of Beta Free' cards.",
  },
  {
    id: "networker",
    name: "The Networker",
    description: "Takes a cut from cash trades, but pays more for repairs.",
    pro: "Gains a 10% bonus on any cash received from a trade.",
    con: "Pays 50% more for building repairs demanded by cards.",
  },
  {
    id: "influencer",
    name: "The Influencer",
    description: "Gains cash when others draw cards, but is disadvantaged in turn order.",
    pro: "Gains Ⓢ20 whenever any other player lands on a card space.",
    con: "Rolls only one die to determine initial turn order.",
  },
  {
    id: "analyst",
    name: "The Analyst",
    description: "Can re-roll once per game, but pays a fee on Market Shift spaces.",
    pro: "Once per game, can choose to re-roll the dice after seeing the result.",
    con: "Pays a Ⓢ50 'Analysis Fee' when landing on Market Shift.",
  },
  {
    id: "fabricator",
    name: "The Fabricator",
    description: "Maximizes utility profits, but pays fees on transport hubs.",
    pro: "Utility rent multiplier is 12x (instead of 10x) when both are owned.",
    con: "Pays a Ⓢ100 'Logistics Fee' when landing on any Transport Hub.",
  },
  {
    id: "fixer",
    name: "The Fixer",
    description: "Gets a discount on getting out of Beta, but card payments cost more.",
    pro: "Pays only Ⓢ25 to get out of Beta Testing.",
    con: "All flat payments required by cards are doubled.",
  },
];
