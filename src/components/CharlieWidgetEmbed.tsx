import { useEffect, useRef, useState } from 'react';

const IFRAME_WIDTH = 1152;
const IFRAME_HEIGHT = 820;
const WIDGET_LEFT = 600;
const WIDGET_TOP = 159;
const WIDGET_WIDTH = 512;
const WIDGET_HEIGHT = 568;

interface CharlieWidgetEmbedProps {
  className?: string;
}

export function CharlieWidgetEmbed({ className = '' }: CharlieWidgetEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / WIDGET_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scaledHeight = Math.round(WIDGET_HEIGHT * scale);

  return (
    <div
      ref={containerRef}
      style={{ height: `${scaledHeight}px` }}
      className={`relative w-full overflow-hidden bg-[#82655A] ${className}`}
    >
      <div
        style={{
          width: `${WIDGET_WIDTH}px`,
          height: `${WIDGET_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="relative overflow-hidden"
      >
        <iframe
          src="https://charlotte-s-assistant.vercel.app/"
          title="Charlie — Assistant Vocal de Charlotte Nonet"
          allow="microphone; autoplay; clipboard-read; clipboard-write"
          scrolling="no"
          style={{
            width: `${IFRAME_WIDTH}px`,
            height: `${IFRAME_HEIGHT}px`,
            transform: `translate(-${WIDGET_LEFT}px, -${WIDGET_TOP}px)`,
          }}
          className="border-0 block pointer-events-auto"
        />
      </div>
    </div>
  );
}
