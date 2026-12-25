import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

type View = { x: number; y: number; zoom: number };

const START_VIEW: View = { x: 0, y: 0, zoom: 1 };
const MIN_ZOOM = 0.7;
const MAX_ZOOM = 2;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Drag the background to move around; buttons or Ctrl/Cmd + wheel to zoom. */
export function usePanZoom() {
  const frameRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const [view, setView] = useState(START_VIEW);

  const zoomBy = useCallback(
    (factor: number, at?: { x: number; y: number }) => {
      const frame = frameRef.current?.getBoundingClientRect();
      if (!frame) return;
      const point = at ?? { x: frame.width / 2, y: frame.height / 2 };
      setView((current) => {
        const zoom = clamp(current.zoom * factor, MIN_ZOOM, MAX_ZOOM);
        const ratio = zoom / current.zoom;
        return {
          zoom,
          x: point.x - (point.x - current.x) * ratio,
          y: point.y - (point.y - current.y) * ratio,
        };
      });
    },
    [],
  );

  // React attaches wheel listeners as passive, which can't stop the page zooming.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const rect = frame.getBoundingClientRect();
      zoomBy(Math.exp(-event.deltaY / 300), {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    };
    frame.addEventListener("wheel", onWheel, { passive: false });
    return () => frame.removeEventListener("wheel", onWheel);
  }, [zoomBy]);

  const panHandlers = {
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };
    },
    onPointerMove(event: PointerEvent<HTMLDivElement>) {
      const last = drag.current;
      if (last?.pointerId !== event.pointerId) return;
      const { width, height } = event.currentTarget.getBoundingClientRect();
      const dx = event.clientX - last.x;
      const dy = event.clientY - last.y;
      drag.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };
      // Always keep part of the graph in view.
      setView((current) => ({
        ...current,
        x: clamp(current.x + dx, -width * current.zoom * 0.75, width * 0.75),
        y: clamp(current.y + dy, -height * current.zoom * 0.75, height * 0.75),
      }));
    },
    onPointerUp() {
      drag.current = null;
    },
    onPointerCancel() {
      drag.current = null;
    },
  };

  return {
    frameRef,
    view,
    zoomBy,
    resetView: () => setView(START_VIEW),
    panHandlers,
  };
}
