import { Component, type ReactNode } from "react";
import Scene3D from "./three/Scene3D";

/** Never let a WebGL/driver failure take the whole page down. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // Decorative layer only — the minimal CSS grid remains visible.
  }

  render() {
    if (this.state.failed) return <div aria-hidden className="bg-grid absolute inset-0 opacity-40" />;
    return this.props.children;
  }
}

export default function SafeScene({ className }: { className?: string }) {
  return (
    <SceneBoundary>
      <Scene3D className={className} />
    </SceneBoundary>
  );
}
