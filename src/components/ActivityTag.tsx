import { LucideIcon } from "lucide-react";

interface ActivityTagProps {
  icon: LucideIcon;
  label: string;
  variant?: "default" | "small";
}

const ActivityTag = ({ icon: Icon, label, variant = "default" }: ActivityTagProps) => {
  const sizeClasses = variant === "small" ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm";
  
  return (
    <div className={`inline-flex items-center gap-1.5 bg-primary/10 text-primary rounded-full font-medium ${sizeClasses}`}>
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </div>
  );
};

export default ActivityTag;
