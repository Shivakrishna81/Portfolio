'use client';

import dynamic from 'next/dynamic';
import { Component, type ReactNode } from 'react';

// Three.js needs a browser and is large, so it loads after the text is on screen.
const Scene = dynamic(() => import('./Scene'), { ssr: false });

/** Leaves the plain dark background when the device cannot draw 3D. */
class HideOnError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  } 
}

export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0">
      <HideOnError>
        <Scene />
      </HideOnError>
    </div>
  );
}
