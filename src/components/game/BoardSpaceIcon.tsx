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
  ShoppingCart,
  Users,
  Terminal,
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
  Joystick,
  Headset,
  CloudCog,
} from "lucide-react";

type BoardSpaceIconProps = {
  space: BoardSpace;
  className?: string;
};

export function BoardSpaceIcon({ space, className }: BoardSpaceIconProps) {
  const props = { className };

  switch (space.type) {
    case "go":
      return <Rocket {...props} />;
    case "community-chest":
      return <Gift {...props} />;
    case "chance":
      return <HelpCircle {...props} />;
    case "income-tax":
    case "super-tax":
      return <FileText {...props} />;
    case "jail":
      return <Server {...props} />;
    case "free-parking":
      return <ParkingCircle {...props} />;
    case "go-to-jail":
      return <ShieldX {...props} />;
    case "property":
    case "isp":
    case "cloud-service":
      // Use specific icons for each property name
      switch (space.name) {
        // Deep Tech
        case "Seed Stage Startup":
          return <Lightbulb {...props} />;
        case "Angel Investment":
          return <Handshake {...props} />;

        // SaaS
        case "Mobile App":
          return <Smartphone {...props} />;
        case "SaaS Platform":
          return <AppWindow {...props} />;
        case "API Service":
          return <Code2 {...props} />;

        // E-commerce
        case "Dropshipping Store":
          return <Store {...props} />;
        case "Subscription Box":
          return <Package {...props} />;
        case "Online Marketplace":
          return <Globe {...props} />;
        
        // Social Media
        case "Influencer Platform":
          return <Rss {...props} />;
        case "Messaging App":
          return <MessageSquare {...props} />;
        case "Social Network":
          return <Users {...props} />;

        // Dev Tools
        case "CI/CD Pipeline":
          return <Container {...props} />;
        case "Code Repository":
          return <GitBranch {...props} />;
        case "IDE Extension":
          return <PenTool {...props} />;
        
        // Fin-tech
        case "Payment Gateway":
          return <Wallet {...props} />;
        case "Robo-Advisor":
          return <Bot {...props} />;
        case "Crypto Exchange":
          return <Bitcoin {...props} />;

        // Data Infra
        case "Data Warehouse":
          return <Warehouse {...props} />;
        case "ETL Service":
          return <Waypoints {...props} />;
        case "Data Lake":
          return <DatabaseZap {...props} />;
        
        // Gaming
        case "Game Engine":
          return <Puzzle {...props} />;
        case "VR Headset":
          return <Headset {...props} />;

        // ISP
        case "Tier 1 ISP":
        case "Fiber Network":
        case "5G Provider":
        case "Satellite Internet":
          return <Network {...props} />;
        
        // Cloud Service
        case "Cloud Storage":
          return <Database {...props} />;
        case "Cloud Compute":
          return <CloudCog {...props} />;

        default:
          return <DollarSign {...props} />;
      }
    default:
      return null;
  }
}
