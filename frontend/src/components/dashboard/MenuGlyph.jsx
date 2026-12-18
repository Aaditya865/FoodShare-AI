import {LayoutDashboard,PackageOpen,Utensils,ChartNoAxesCombined,UserRound,Bell,Handshake,Trophy,History,CheckCheck,CalendarDays,Truck,Users} from "lucide-react";

const icons = {
  inventory: PackageOpen, donations: Utensils, analytics: ChartNoAxesCombined,
  profile: UserRound, alerts: Bell, ngos: Handshake, badges: Trophy,
  accepted: CheckCheck, history: History, requests: Truck, scheduled: CalendarDays,
  karma: Trophy, users: Users, deliveries: Truck
};
export function MenuGlyph({path}) {
  const Icon = icons[path?.split("/").pop()] || LayoutDashboard;
  return <Icon size={19} strokeWidth={1.8} aria-hidden="true"/>;
}
