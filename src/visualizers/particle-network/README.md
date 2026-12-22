# Particle Network Visualizer

A reusable, dependency-light React canvas background inspired by the particle-network visual in my previous portfolio. The effect is drawn with the Canvas 2D API and does not require a graphics library.

## Use

Copy `ParticleNetwork.tsx` into a React project with React installed:

```tsx
import ParticleNetwork from './ParticleNetwork';

function Hero() {
  return (
    <section className="hero">
      <ParticleNetwork color="#22d3ee" particleCount={60} />
      <h1>Ideas move better together.</h1>
    </section>
  );
}
```

Give the parent a positioning context and a height. The canvas fills its parent:

```css
.hero {
  position: relative;
  min-height: 24rem;
  overflow: hidden;
  background: #0a0a0a;
}

.particle-network-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
```

`color`, `particleCount`, `connectionDistance`, `paused`, and `className` can be customized. The animation pauses when the user requests reduced motion, and the `paused` prop provides an explicit control for demos and interfaces.

## License

The files in this directory are available under the MIT License. This license applies only to this visualizer, not to the rest of the portfolio repository.
