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
        // Deep Tech
        case "The Garage Startup":
          return <Lightbulb {...props} />;
        case "Gene Editing Lab":
          return <Dna {...props} />;

        // SaaS
        case "Mobile App Launch":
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
        case "Social Media Giant":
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
        case "VR Experience":
          return <Headset {...props} />;

        // Unicorn Row
        case "Cybersecurity Firm":
            return <KeyRound {...props} />;
        case "Unicorn HQ":
            return <Building {...props} />;
        
        // Transport Hub
        case "Silicon Valley":
        case "Fiber Optic Network":
          return <Network {...props} />;
        
        // Utility
        case "Cloud Storage":
          return <Database {...props} />;
        case "Cloud Compute":
          return <ServerCog {...props} />;

        default:
          return <DollarSign {...props} />;
      }
    default:
      return null;
  }
}
