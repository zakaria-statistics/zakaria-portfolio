import type { ReactNode } from "react";

export default function Window({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">
        <span className="lights" aria-hidden="true"><i /><i /><i /></span>
        <span className="window-title">{title}</span>
      </div>
      {children}
    </div>
  );
}
