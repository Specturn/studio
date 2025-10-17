import type { BoardSpace } from "@/lib/game-types";
import {
  Rocket,
  Landmark,
  Gift,
  HelpCircle,
  FileText,
  Network,
  Cloud,
  Server,
  ParkingCircle,
  Gavel,
  ShieldX,
  Briefcase,
  DollarSign,
  Code,
  Smartphone,
  ShoppingCart,
  Users,
  Terminal,
  CircleDollarSign,
  Database,
  Gamepad2,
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
      switch (space.group) {
        case "deep-tech":
          return <Briefcase {...props} />;
        case "saas":
          return <Smartphone {...props} />;
        case "e-commerce":
          return <ShoppingCart {...props} />;
        case "social-media":
          return <Users {...props} />;
        case "dev-tools":
          return <Terminal {...props} />;
        case "fin-tech":
          return <CircleDollarSign {...props} />;
        case "data-infra":
          return <Database {...props} />;
        case "gaming":
          return <Gamepad2 {...props} />;
        case "isp":
          return <Network {...props} />;
        case "cloud-service":
          return <Cloud {...props} />;
        default:
          return <DollarSign {...props} />;
      }
    default:
      return null;
  }
}
