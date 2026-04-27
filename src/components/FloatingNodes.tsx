import { motion } from "framer-motion";

// Decorative animated n8n-style node graph for hero backgrounds
const NODES = [
  { x: 12, y: 22, d: 0 },
  { x: 28, y: 65, d: 0.6 },
  { x: 45, y: 30, d: 1.2 },
  { x: 62, y: 70, d: 0.3 },
  { x: 78, y: 25, d: 0.9 },
  { x: 88, y: 60, d: 1.5 },
  { x: 20, y: 85, d: 1.8 },
  { x: 55, y: 12, d: 2.1 },
];

const LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 7], [1, 6], [3, 5],
];

export function FloatingNodes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none">
        {LINKS.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={NODES[a].x} y1={NODES[a].y}
            x2={NODES[b].x} y2={NODES[b].y}
            stroke="oklch(0.82 0.21 145)"
            strokeWidth={0.15}
            strokeDasharray="0.8 0.8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.6 }}
            transition={{ duration: 2.5, delay: i * 0.2, repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
          />
        ))}
      </svg>

      {NODES.map((n, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 5 + (i % 3), delay: n.d, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2">
            <div className="w-3 h-3 rounded-full bg-primary glow-sm" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary animate-ping opacity-40" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
