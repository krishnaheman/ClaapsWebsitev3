import {
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  Cloud,
  Cpu,
  Database,
  Factory,
  FileText,
  GitBranch,
  HeartPulse,
  Landmark,
  Lock,
  MessageSquareCode,
  PhoneCall,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Truck,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  PhoneCall,
  Bot,
  SearchCheck,
  FileText,
  MessageSquareCode,
  TrendingUp,
  Workflow,
  ShieldCheck,
  BarChart3,
  BrainCircuit,
  Database,
  Cloud,
  Cpu,
  Lock,
  GitBranch,
  Landmark,
  Factory,
  HeartPulse,
  ShoppingBag,
  Truck,
  Building2,
};

interface DynamicIconProps {
  name: string;
  className?: string;
}

export function DynamicIcon({ name, className = "h-5 w-5" }: DynamicIconProps) {
  const Icon = iconMap[name] ?? Cpu;
  return <Icon className={className} aria-hidden="true" />;
}
