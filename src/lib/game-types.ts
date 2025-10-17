export type Player = {
  id: string;
  name: string;
  cash: number;
  properties: string[]; // array of property ids
  position: number;
  color: string;
};

export type PropertySpace = {
  id: string;
  name: string;
  type: "property" | "transport-hub" | "utility";
  price: number;
  rent: number[];
  houseCost?: number;
  group: string;
};

export type SpecialSpace = {
  id: string;
  name: string;
  type: "launchpad" | "beta-testing" | "the-cloud" | "security-breach" | "community-fund" | "market-shift" | "tax";
  amount?: number;
  group?: string; // for icon mapping
};

export type BoardSpace = PropertySpace | SpecialSpace;

export type GameCard = {
  id: string;
  description: string;
  action?: () => void; // Placeholder for card actions
};

export type GameState = {
  players: Player[];
  board: BoardSpace[];
  currentPlayerIndex: number;
  dice: [number, number];
  gameLog: string[];
  communityChestCards: GameCard[];
  chanceCards: GameCard[];
};

export type ActionModalData = {
    type: 'property';
    space: PropertySpace;
} | {
    type: 'event';
    card: GameCard;
    cardType: 'community-fund' | 'market-shift';
    space: BoardSpace;
};
