import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export const Card3D = ({ children, className, containerClassName }: Card3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      className={cn(containerClassName)}
    >
      <div
        ref={containerRef}
        className={cn(
          "relative transition-transform duration-200",
          "hover:scale-105",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};