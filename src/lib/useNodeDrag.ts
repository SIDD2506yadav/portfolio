import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

type Point = { x: number; y: number };
type DragNode = Point & { id: string; width: number };
type Bounds = { width: number; height: number; nodeHeight: number };
type Drag = {
  id: string;
  pointer: Point;
  origin: Point;
  scale: number;
  moved: boolean;
};

const CLICK_TOLERANCE = 4;
const KEY_STEP = 12;
const arrows: Record<string, Point> = {
  ArrowLeft: { x: -KEY_STEP, y: 0 },
  ArrowRight: { x: KEY_STEP, y: 0 },
  ArrowUp: { x: 0, y: -KEY_STEP },
  ArrowDown: { x: 0, y: KEY_STEP },
};

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

/** Lets nodes be rearranged with a pointer or the arrow keys. */
export function useNodeDrag(bounds: Bounds) {
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const [positions, setPositions] = useState<Record<string, Point>>({});

  const positionOf = (node: DragNode): Point => positions[node.id] ?? node;

  function move(node: DragNode, { x, y }: Point) {
    const next = {
      x: clamp(x, bounds.width - node.width),
      y: clamp(y, bounds.height - bounds.nodeHeight),
    };
    setPositions((current) => ({ ...current, [node.id]: next }));
  }

  const dragHandlers = (node: DragNode) => ({
    onPointerDown(event: PointerEvent<HTMLButtonElement>) {
      event.stopPropagation(); // the background pans
      suppressClick.current = false;
      if (event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = {
        id: node.id,
        pointer: { x: event.clientX, y: event.clientY },
        origin: positionOf(node),
        // Screen pixels per canvas unit, including the current zoom.
        scale: event.currentTarget.getBoundingClientRect().width / node.width,
        moved: false,
      };
    },
    onPointerMove(event: PointerEvent<HTMLButtonElement>) {
      const active = drag.current;
      if (active?.id !== node.id) return;
      const dx = event.clientX - active.pointer.x;
      const dy = event.clientY - active.pointer.y;
      if (!active.moved && Math.hypot(dx, dy) < CLICK_TOLERANCE) return;
      active.moved = true;
      move(node, {
        x: active.origin.x + dx / active.scale,
        y: active.origin.y + dy / active.scale,
      });
    },
    onPointerUp() {
      suppressClick.current = drag.current?.moved ?? false;
      drag.current = null;
    },
    onPointerCancel() {
      drag.current = null;
    },
    onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
      const step = arrows[event.key];
      if (!step) return;
      event.preventDefault();
      const { x, y } = positionOf(node);
      move(node, { x: x + step.x, y: y + step.y });
    },
  });

  /** True once after a drag, so letting go of a node doesn't also open it. */
  function wasDragged(): boolean {
    const dragged = suppressClick.current;
    suppressClick.current = false;
    return dragged;
  }

  return {
    positionOf,
    dragHandlers,
    wasDragged,
    hasMoved: Object.keys(positions).length > 0,
    resetPositions: () => setPositions({}),
  };
}
