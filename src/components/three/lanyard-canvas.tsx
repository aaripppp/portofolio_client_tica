"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import {
  Component,
  Suspense,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { useTheme } from "@/components/layout/theme-provider";
import { LanyardScene } from "@/components/three/lanyard-scene";

function LanyardFallback() {
  return <div className="absolute inset-0" aria-hidden="true" />;
}

class LanyardErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Lanyard rendering failed:", error, info);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default function LanyardCanvas() {
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion() ?? false;
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <div className="absolute inset-0" role="img" aria-label="Interactive 3D lanyard">
      <LanyardErrorBoundary fallback={<LanyardFallback />}>
        <Canvas
          style={{ touchAction: "pan-y" }}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          camera={{ position: [0, 0, 8], fov: 34, near: 0.1, far: 30 }}
          fallback={<LanyardFallback />}
        >
          <Suspense fallback={null}>
            <LanyardScene
              theme={resolvedTheme}
              reduceMotion={reduceMotion}
              onInteracted={() => setHasInteracted(true)}
            />
          </Suspense>
        </Canvas>
      </LanyardErrorBoundary>
      <span
        className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted transition-opacity duration-500 ${
          hasInteracted ? "opacity-0" : "opacity-75"
        }`}
      >
        Drag to interact
      </span>
    </div>
  );
}
