
import type { GameState, BoardSpace, Player, GameCard } from "./game-types";

export const initialPlayers: Player[] = [
  { id: "p1", name: "Player 1", cash: 1500, properties: [], position: 0, color: "#ef4444", token: 'architect', inBetaTesting: false, jailTurnCounter: 0, getOutOfBetaCards: 0 },
  { id: "p2", name: "Player 2", cash: 1500, properties: [], position: 0, color: "#3b82f6", token: 'evangelist', inBetaTesting: false, jailTurnCounter: 0, getOutOfBetaCards: 0 },
  { id: "p3", name: "Player 3", cash: 1500, properties: [], position: 0, color: "#22c55e", token: 'vc', inBetaTesting: false, jailTurnCounter: 0, getOutOfBetaCards: 0 },
  { id: "p4", name: "Player 4", cash: 1500, properties: [], position: 0, color: "#eab308", token: 'visionary', visionaryColorGroup: 'light-blue', inBetaTesting: false, jailTurnCounter: 0, getOutOfBetaCards: 0 },
];

export const boardLayout: BoardSpace[] = [
    { id: 'launchpad', name: 'LAUNCHPAD', type: 'launchpad' },
    { id: 'prop1', name: 'The Garage Startup', type: 'property', price: 60, rent: [2, 10, 30, 90, 160, 250], houseCost: 50, group: 'brown' },
    { id: 'cc1', name: 'Community Fund', type: 'community-fund' },
    { id: 'prop2', name: 'Shared Workspace', type: 'property', price: 60, rent: [4, 20, 60, 180, 320, 450], houseCost: 50, group: 'brown' },
    { id: 'tax1', name: 'Server Maintenance Fee', type: 'tax', amount: 200 },
    { id: 'th1', name: 'The Protocol', type: 'transport-hub', price: 200, rent: [25, 50, 100, 200], group: 'transport-hub' },
    { id: 'prop3', name: 'Mobile App Launch', type: 'property', price: 100, rent: [6, 30, 90, 270, 400, 550], houseCost: 50, group: 'light-blue' },
    { id: 'chance1', name: 'Market Shift', type: 'market-shift' },
    { id: 'prop4', name: 'Social Media Site', type: 'property', price: 100, rent: [6, 30, 90, 270, 400, 550], houseCost: 50, group: 'light-blue' },
    { id: 'prop5', name: 'E-Commerce Store', type: 'property', price: 120, rent: [8, 40, 100, 300, 450, 600], houseCost: 50, group: 'light-blue' },
    { id: 'jail', name: 'In Beta Testing', type: 'beta-testing' },
    { id: 'prop6', name: 'SaaS Platform', type: 'property', price: 140, rent: [10, 50, 150, 450, 625, 750], houseCost: 100, group: 'pink' },
    { id: 'util1', name: 'Fiber Optic Network', type: 'utility', price: 150, rent: [], group: 'utility' },
    { id: 'prop7', name: 'Fintech Solution', type: 'property', price: 140, rent: [10, 50, 150, 450, 625, 750], houseCost: 100, group: 'pink' },
    { id: 'prop8', name: 'AI Chatbot', type: 'property', price: 160, rent: [12, 60, 180, 500, 700, 900], houseCost: 100, group: 'pink' },
    { id: 'th2', name: 'The Framework', type: 'transport-hub', price: 200, rent: [25, 50, 100, 200], group: 'transport-hub' },
    { id: 'prop9', name: 'VR Experience', type: 'property', price: 180, rent: [14, 70, 200, 550, 750, 950], houseCost: 100, group: 'orange' },
    { id: 'cc2', name: 'Community Fund', type: 'community-fund' },
    { id: 'prop10', name: 'Drone Delivery Service', type: 'property', price: 180, rent: [14, 70, 200, 550, 750, 950], houseCost: 100, group: 'orange' },
    { id: 'prop11', name: 'Gaming Studio', type: 'property', price: 200, rent: [16, 80, 220, 600, 800, 1000], houseCost: 100, group: 'orange' },
    { id: 'free-parking', name: 'The Cloud', type: 'the-cloud' },
    { id: 'prop12', name: 'Cybersecurity Firm', type: 'property', price: 220, rent: [18, 90, 250, 700, 875, 1050], houseCost: 150, group: 'red' },
    { id: 'chance2', name: 'Market Shift', type: 'market-shift' },
    { id: 'prop13', name: 'Cloud Server Farm', type: 'property', price: 220, rent: [18, 90, 250, 700, 875, 1050], houseCost: 150, group: 'red' },
    { id: 'prop14', name: 'Data Analytics Hub', type: 'property', price: 240, rent: [20, 100, 300, 750, 925, 1100], houseCost: 150, group: 'red' },
    { id: 'th3', name: 'The API', type: 'transport-hub', price: 200, rent: [25, 50, 100, 200], group: 'transport-hub' },
    { id: 'prop15', name: 'Gene Editing Lab', type: 'property', price: 260, rent: [22, 110, 330, 800, 975, 1150], houseCost: 150, group: 'yellow' },
    { id: 'prop16', name: 'Robotics Factory', type: 'property', price: 260, rent: [22, 110, 330, 800, 975, 1150], houseCost: 150, group: 'yellow' },
    { id: 'util2', name: '5G Data Grid', type: 'utility', price: 150, rent: [], group: 'utility' },
    { id: 'prop17', name: 'Self-Driving Car Co.', type: 'property', price: 280, rent: [24, 120, 360, 850, 1025, 1200], houseCost: 150, group: 'yellow' },
    { id: 'go-to-jail', name: 'Security Breach', type: 'security-breach' },
    { id: 'prop18', name: 'Social Media Giant', type: 'property', price: 300, rent: [26, 130, 390, 900, 1100, 1275], houseCost: 200, group: 'green' },
    { id: 'prop19', name: 'Streaming Service Behemoth', type: 'property', price: 300, rent: [26, 130, 390, 900, 1100, 1275], houseCost: 200, group: 'green' },
    { id: 'cc3', name: 'Community Fund', type: 'community-fund' },
    { id: 'prop20', name: 'Search Engine Titan', type: 'property', price: 320, rent: [28, 150, 450, 1000, 1200, 1400], houseCost: 200, group: 'green' },
    { id: 'th4', name: 'The Platform', type: 'transport-hub', price: 200, rent: [25, 50, 100, 200], group: 'transport-hub' },
    { id: 'chance3', name: 'Market Shift', type: 'market-shift' },
    { id: 'prop21', name: 'Unicorn HQ', type: 'property', price: 350, rent: [35, 175, 500, 1100, 1300, 1500], houseCost: 200, group: 'dark-blue' },
    { id: 'tax2', name: 'Capital Gains Tax', type: 'tax', amount: 100 },
    { id: 'prop22', name: 'Global Tech Conglomerate', type: 'property', price: 400, rent: [50, 200, 600, 1400, 1700, 2000], houseCost: 200, group: 'dark-blue' },
];

const communityChestCards: GameCard[] = [
    { id: 'cc-1', description: 'VC funding! Collect Ⓢ200.' },
    { id: 'cc-2', description: 'Server maintenance fees. Pay Ⓢ50.' },
    { id: 'cc-3', description: 'Get out of Beta Testing Free.' },
    { id: 'cc-4', description: 'Go to Beta Testing. Go directly to Beta Testing. Do not pass LAUNCHPAD, do not collect Ⓢ200.' },
];

const chanceCards: GameCard[] = [
    { id: 'ch-1', description: 'Advance to LAUNCHPAD (Collect Ⓢ200)' },
    { id: 'ch-2', description: 'Your new feature is a hit! Collect Ⓢ150.' },
    { id: 'ch-3', description: 'DDOS Attack! Pay Ⓢ15 to each player.' },
    { id: 'ch-4', description: 'Advance to the nearest Transport Hub.' },
];

export const initialGameState: GameState = {
  players: initialPlayers,
  board: boardLayout,
  currentPlayerIndex: 0,
  dice: [1, 1],
  gameLog: ["Welcome to Cashe! Player 1's turn."],
  communityChestCards: communityChestCards,
  chanceCards: chanceCards,
};
