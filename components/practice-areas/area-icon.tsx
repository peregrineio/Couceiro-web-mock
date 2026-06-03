import {
  Award,
  Briefcase,
  Building,
  FileCheck,
  HandHeart,
  Heart,
  Shield,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Briefcase,
  Heart,
  Shield,
  Award,
  ShieldCheck,
  Building,
  FileCheck,
  HandHeart,
};

type Props = {
  name: string;
  className?: string;
  size?: number;
};

export function AreaIcon({ name, className, size = 28 }: Props) {
  const Icon = ICONS[name] ?? Briefcase;
  return <Icon className={cn(className)} width={size} height={size} strokeWidth={1.4} />;
}
