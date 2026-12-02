"use client";

import { useLayoutEffect, useRef, useState } from "react";

export function FixedAside({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const sync = () => {
      const rect = slot.getBoundingClientRect();
      setBox({ left: rect.left, width: rect.width, ready: rect.width > 0 });
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(slot);
    observer.observe(document.documentElement);
    window.addEventListener("resize", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <div ref={slotRef} className={className}>
      <div aria-hidden className="h-px w-full" />
      {box.ready && (
        <div
          className="overflow-x-hidden"
          style={{
            position: "fixed",
            top: "6rem",
            left: box.left,
            width: box.width,
            maxHeight: "calc(100dvh - 6.5rem)",
            zIndex: 20,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}