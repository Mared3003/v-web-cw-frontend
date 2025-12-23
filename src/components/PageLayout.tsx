
import { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import ParticleBackground from "@/components/ParticleBackground";

interface PageLayoutProps {
  children: ReactNode;
  centerContent?: boolean;
}

export const PageLayout = ({ children, centerContent = false }: PageLayoutProps) => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticleBackground />
      <Navigation />

      <div
        className={
          centerContent
            ? "flex items-center justify-center px-4 min-h-[calc(100vh-64px)] relative z-10"
            : "py-4 px-4 relative z-10 min-h-[calc(100vh-64px)]"
        }
      >
        {children}
      </div>
    </div>
  );
};
