import type { BoardSpace } from "@/lib/game-types";
import {
  Rocket,
  Gift,
  Server,
  ParkingCircle,
  ShieldX,
  Network,
  Smartphone,
  Users,
  Store,
  AppWindow,
  Wallet,
  Bot,
  Headset,
  TowerControl,
  Gamepad2,
  Shield,
  ServerCog,
  DatabaseZap,
  Dna,
  Factory,
  Car,
  Globe2,
  Camera,
  Building,
  BrainCircuit,
  Home,
  Users2,
  FileText,
  Unplug,
  Waypoints,
  Container,
  Code2,
  Globe,
  Activity,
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
      return <Activity {...props} />;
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
        case "The Protocol":
          return <Waypoints {...props} />;
        case "The Framework":
          return <Container {...props} />;
        case "The API":
          return <Code2 {...props} />;
        case "The Platform":
          return <Globe {...props} />;
        
        // Utilities
        case "Fiber Optic Network":
          return <Network {...props} />;
        case "5G Data Grid":
          return <Unplug {...props} />;

        default:
          return null;
      }
    default:
      return null;
  }
}
