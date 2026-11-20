import { ExternalLink } from "lucide-react";

interface LiveDemoButtonProps {
  demoUrl?: string | null;
  className?: string;
  children?: React.ReactNode;
}

export default function LiveDemoButton({ demoUrl, className, children }: LiveDemoButtonProps) {
  if (!demoUrl) return null;

  return (
    <a href={demoUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {children ?? (
        <>
          <ExternalLink size={16} /> Live Demo
        </>
      )}
    </a>
  );
}
