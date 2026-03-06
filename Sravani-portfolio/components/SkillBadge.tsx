import { LucideIcon } from "lucide-react";

export const SkillBadge = ({ name, icon: Icon }: { name: string; icon: LucideIcon }) => (
  <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 border border-border rounded-xl hover:bg-muted transition-colors">
    <Icon size={16} className="text-primary" />
    <span className="text-foreground/80 font-bold text-sm">{name}</span>
  </div>
);
