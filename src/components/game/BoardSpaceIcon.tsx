import type { BoardSpace } from "@/lib/game-types";
import {
  Rocket,
  Gift,
  HelpCircle,
  FileText,
  Server,
  ParkingCircle,
  ShieldX,
  Network,
  Cloud,
  Briefcase,
  Smartphone,
  Users,
  CircleDollarSign,
  Database,
  Gamepad2,
  DollarSign,
  Lightbulb,
  Handshake,
  AppWindow,
  Container,
  Code2,
  Store,
  Package,
  Globe,
  MessageSquare,
  Rss,
  PenTool,
  GitBranch,
  Wallet,
  Bot,
  Bitcoin,
  Warehouse,
  Waypoints,
  DatabaseZap,
  Puzzle,
  Headset,
  CloudCog,
  Dna,
  KeyRound,
  Building,
  ServerCog,
  Home,
  Users2,
  Mountain,
  Train,
  Factory,
  Car,
  Unplug,
  TowerControl,
  Camera,
  Component,
  Shield,
  ServerCrash,
  BrainCircuit,
  Building2,
  Globe2,
} from "lucide-react";

type BoardSpaceIconProps = {
  space: BoardSpace;
  className?: string;
};

export function BoardSpaceIcon({ space, className }: BoardSpaceIconProps) {
  const props = { className };

  switch (space.type) {
    case "launchpad":
      return <Rocket {...props} />;
    case "community-fund":
      return <Gift {...props} />;
    case "market-shift":
      return <HelpCircle {...props} />;
    case "tax":
      return <FileText {...props} />;
    case "beta-testing":
      return <Server {...props} />;
    case "the-cloud":
      return <ParkingCircle {...props} />;
    case "security-breach":
      return <ShieldX {...props} />;
    case "property":
    case "transport-hub":
    case "utility":
      // Use specific icons for each property name
      switch (space.name) {
        // Brown
        case "The Garage Startup":
          return <Home {...props} />;
        case "Shared Workspace":
          return <Users2 {...props} />;

        // Light Blue
        case "Mobile App Launch":
          return <Smartphone {...props} />;
        case "Social Media Site":
          return <Users {...props} />;
        case "E-Commerce Store":
            return <Store {...props} />;

        // Pink
        case "SaaS Platform":
          return <AppWindow {...props} />;
        case "Fintech Solution":
          return <Wallet {...props} />;
        case "AI Chatbot":
          return <Bot {...props} />;

        // Orange
        case "VR Experience":
          return <Headset {...props} />;
        case "Drone Delivery Service":
          return <TowerControl {...props} />;
        case "Gaming Studio":
          return <Gamepad2 {...props} />;
        
        // Red
        case "Cybersecurity Firm":
            return <Shield {...props} />;
        case "Cloud Server Farm":
            return <ServerCog {...props} />;
        case "Data Analytics Hub":
            return <DatabaseZap {...props} />;

        // Yellow
        case "Gene Editing Lab":
          return <Dna {...props} />;
        case "Robotics Factory":
          return <Factory {...props} />;
        case "Self-Driving Car Co.":
          return <Car {...props} />;
        
        // Green
        case "Social Media Giant":
            return <Users {...props} />;
        case "Streaming Service Behemoth":
            return <Camera {...props} />;
        case "Search Engine Titan":
            return <Globe2 {...props} />;
        
        // Dark Blue
        case "Unicorn HQ":
            return <Building {...props} />;
        case "Global Tech Conglomerate":
            return <BrainCircuit {...props} />;

        // Transport Hubs
        case "Silicon Valley":
        case "Shenzhen":
        case "Bangalore":
        case "Tel Aviv":
          return <Mountain {...props} />;
        
        // Utilities
        case "Fiber Optic Network":
          return <Network {...props} />;
        case "5G Data Grid":
          return <Unplug {...props} />;

        default:
          return <DollarSign {...props} />;
      }
    default:
      return null;
  }
}
