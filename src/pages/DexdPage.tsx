import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Rxzz {
  category: string;
  rxzz: string;
  timestamp?: string;
}

const DexdPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const visualStatesRef = useRef<any[]>([]);
  const currentVisualIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const morphProgressRef = useRef(0);
  const timeRef = useRef(0);
  const [currentShape, setCurrentShape] = useState('BUILD');
  const [isLoading, setIsLoading] = useState(false);
  const [currentRxzz, setCurrentRxzz] = useState<Rxzz | null>(null);
  const animationFrameRef = useRef<number>();

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 25;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff6666, 0.5);
    pointLight2.position.set(-10, -10, 5);
    scene.add(pointLight2);

    // Create visual states
    const visualStates = [
      createWHMISExplosion(),
      createFixedGearBike(),
      createDeadliftMan(),
      createCoffeeMan(),
      createLaptopEditor(),
      createHeart(),
    ];

    const maxParticles = Math.max(...visualStates.map((v) => v.length));

    // Pad all states to same length
    const paddedStates = visualStates.map((state) => {
      while (state.length < maxParticles) {
        state.push({ ...state[state.length % state.length] });
      }
      return state;
    });

    visualStatesRef.current = paddedStates;

    // Create geometry
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(maxParticles * 3);
    const colors = new Float32Array(maxParticles * 3);

    for (let i = 0; i < maxParticles; i++) {
      positions[i * 3] = paddedStates[0][i].x;
      positions[i * 3 + 1] = paddedStates[0][i].y;
      positions[i * 3 + 2] = paddedStates[0][i].z;

      colors[i * 3] = 1;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.25,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particlesRef.current = particles;

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);
      timeRef.current += 0.01;

      const positions = particles.geometry.attributes.position.array as Float32Array;
      const colors = particles.geometry.attributes.color.array as Float32Array;

      if (isTransitioningRef.current) {
        morphProgressRef.current += 0.015;

        if (morphProgressRef.current >= 1) {
          morphProgressRef.current = 0;
          isTransitioningRef.current = false;
          currentVisualIndexRef.current =
            (currentVisualIndexRef.current + 1) % visualStatesRef.current.length;
          updateShapeLabel();
        }

        const nextIndex =
          (currentVisualIndexRef.current + 1) % visualStatesRef.current.length;
        const fromParticles = visualStatesRef.current[currentVisualIndexRef.current];
        const toParticles = visualStatesRef.current[nextIndex];

        const t = easeInOutCubic(morphProgressRef.current);

        for (let i = 0; i < fromParticles.length; i++) {
          positions[i * 3] =
            fromParticles[i].x + (toParticles[i].x - fromParticles[i].x) * t;
          positions[i * 3 + 1] =
            fromParticles[i].y + (toParticles[i].y - fromParticles[i].y) * t;
          positions[i * 3 + 2] =
            fromParticles[i].z + (toParticles[i].z - fromParticles[i].z) * t;

          if (nextIndex === visualStatesRef.current.length - 1) {
            colors[i * 3] = 1;
            colors[i * 3 + 1] = 1 - t * 0.8;
            colors[i * 3 + 2] = 1 - t * 0.8;
          } else if (currentVisualIndexRef.current === visualStatesRef.current.length - 1) {
            colors[i * 3] = 1;
            colors[i * 3 + 1] = 0.2 + t * 0.8;
            colors[i * 3 + 2] = 0.2 + t * 0.8;
          }
        }

        particles.material.opacity = 0.95;
      } else {
        const baseParticles = visualStatesRef.current[currentVisualIndexRef.current];

        for (let i = 0; i < baseParticles.length; i++) {
          const pulse = Math.sin(timeRef.current + i * 0.01) * 0.05;
          positions[i * 3] = baseParticles[i].x * (1 + pulse);
          positions[i * 3 + 1] = baseParticles[i].y * (1 + pulse);
          positions[i * 3 + 2] = baseParticles[i].z * (1 + pulse);
        }
      }

      particles.geometry.attributes.position.needsUpdate = true;
      particles.geometry.attributes.color.needsUpdate = true;

      particles.rotation.y += 0.003;
      particles.rotation.x = Math.sin(timeRef.current * 0.3) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  const updateShapeLabel = () => {
    const shapes = ['BUILD', 'DESTROY', 'PEDAL', 'FUEL', 'CODE', 'HEART'];
    setCurrentShape(shapes[currentVisualIndexRef.current]);
  };

  const handleTransform = async () => {
    if (isTransitioningRef.current || isLoading) return;

    isTransitioningRef.current = true;
    morphProgressRef.current = 0;
    setIsLoading(true);

    try {
      const response = await fetch('/api/generate-rxzz?count=1');
      const data = await response.json();

      if (data.success && data.rxzz && data.rxzz.length > 0) {
        setCurrentRxzz(data.rxzz[0]);
      } else {
        console.error('Failed to generate rxzz');
      }
    } catch (error) {
      console.error('Error generating rxzz:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Kernel Panic Text (shows on heart) */}
      {currentVisualIndexRef.current === 5 && !isTransitioningRef.current && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="font-mono text-red-600 text-center text-lg text-shadow"
            style={{
              textShadow: '0 0 10px rgb(255, 0, 0)',
              whiteSpace: 'pre',
              lineHeight: '1.6',
            }}
          >
            {`KERNEL PANIC - NOT SYNCING
FATAL EXCEPTION 0x000000ED
UNMOUNTABLE_BOOT_VOLUME

*** STOP: 0xC000021A {Fatal System Error}
The initial session process terminated unexpectedly

Technical information:
*** STOP: 0x000000ED (0x80F128D0, 0xC000009C, 0x00000000, 0x00000000)
UNMOUNTABLE_HEART_VOLUME

Beginning dump of physical memory
Physical memory dump complete.
Contact your system administrator or technical support group for further assistance.

Stack trace:
  love.sys       +0x4E4C
  feelings.dll   +0xBAD1DEA
  attachment.exe +0xC0FFEE
  emotions.sys   CRITICAL_FAILURE
  
SYSTEM HALTED`}
          </div>
        </div>
      )}

      {/* UI Controls */}
      <div
        className="fixed bottom-80 left-0 right-0 px-10 py-6 bg-black bg-opacity-92 border-t-2 border-b-2 border-red-600 z-10"
        style={{ borderTopWidth: '3px', borderBottomWidth: '3px' }}
      >
        <div className="flex justify-center items-center gap-10 flex-wrap">
          <div className="text-white text-lg font-bold tracking-widest">
            Current: <span className="text-red-600">{currentShape}</span>
          </div>
          <button
            onClick={handleTransform}
            disabled={isLoading}
            className="px-10 py-4 text-lg font-bold uppercase tracking-widest bg-white text-black border-2 border-white rounded transition-all duration-300 hover:bg-red-600 hover:text-white hover:border-red-600 hover:shadow-lg disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed disabled:border-gray-600"
            style={{
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
            onMouseEnter={(e) => {
              if (!isLoading) {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow =
                  '0 0 30px rgba(255, 51, 51, 0.8), inset 0 0 20px rgba(255, 51, 51, 0.3)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {isLoading ? 'GENERATING...' : 'DESTROY'}
          </button>
        </div>
      </div>

      {/* Rxzz Display */}
      <div
        className="fixed bottom-0 left-0 right-0 h-80 px-10 py-8 bg-black bg-opacity-99 border-t-2 border-red-600 overflow-y-auto z-9"
        style={{ borderTopWidth: '3px' }}
      >
        <div className="flex items-center justify-center h-full">
          {isLoading ? (
            <div className="text-red-600 text-center font-mono text-lg tracking-widest animate-pulse">
              Generating rxzz...
            </div>
          ) : currentRxzz ? (
            <div
              className="bg-gradient-to-br from-red-600 from-20% to-red-900 to-80% border-2 border-red-600 p-9 rounded text-center max-w-3xl"
              style={{
                animation: 'slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                boxShadow: '0 0 20px rgba(255, 51, 51, 0.2), inset 0 0 10px rgba(255, 51, 51, 0.05)',
              }}
            >
              <div className="text-red-300 text-sm uppercase tracking-widest mb-4 font-bold opacity-95">
                ✦ {currentRxzz.category.replace(/_/g, ' ')} ✦
              </div>
              <div className="text-white text-xl italic font-light leading-relaxed">
                "{currentRxzz.rxzz}"
              </div>
            </div>
          ) : (
            <div className="text-gray-500 text-center font-mono text-lg tracking-widest">
              Click DESTROY to generate rxzz
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

// Helper functions (from original dexd.jsx)
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createDetailedChar(
  char: string,
  x: number,
  y: number,
  rotation: number,
  scale: number
): any[] {
  const particles: any[] = [];
  const density = 12;

  const charShapes: Record<string, any[]> = {
    B: [
      { x: 0, y: -0.5, x2: 0, y2: 0.5 },
      { x: 0, y: 0.5, x2: 0.3, y2: 0.4 },
      { x: 0.3, y: 0.4, x2: 0.3, y2: 0.3 },
      { x: 0.3, y: 0.3, x2: 0, y2: 0.05 },
      { x: 0, y: 0.05, x2: 0.3, y2: -0.1 },
      { x: 0.3, y: -0.1, x2: 0.3, y2: -0.35 },
      { x: 0.3, y: -0.35, x2: 0, y2: -0.5 },
    ],
    U: [
      { x: 0, y: 0.5, x2: 0, y2: -0.3 },
      { x: 0, y: -0.3, x2: 0.15, y2: -0.5 },
      { x: 0.15, y: -0.5, x2: 0.3, y2: -0.3 },
      { x: 0.3, y: -0.3, x2: 0.3, y2: 0.5 },
    ],
    I: [
      { x: 0, y: -0.5, x2: 0, y2: 0.5 },
      { x: -0.15, y: 0.5, x2: 0.15, y2: 0.5 },
      { x: -0.15, y: -0.5, x2: 0.15, y2: -0.5 },
    ],
    L: [
      { x: 0, y: 0.5, x2: 0, y2: -0.5 },
      { x: 0, y: -0.5, x2: 0.35, y2: -0.5 },
    ],
    D: [
      { x: 0, y: -0.5, x2: 0, y2: 0.5 },
      { x: 0, y: 0.5, x2: 0.25, y2: 0.4 },
      { x: 0.25, y: 0.4, x2: 0.35, y2: 0.1 },
      { x: 0.35, y: 0.1, x2: 0.35, y2: -0.1 },
      { x: 0.35, y: -0.1, x2: 0.25, y2: -0.4 },
      { x: 0.25, y: -0.4, x2: 0, y2: -0.5 },
    ],
    E: [
      { x: 0, y: -0.5, x2: 0, y2: 0.5 },
      { x: 0, y: 0.5, x2: 0.35, y2: 0.5 },
      { x: 0, y: 0, x2: 0.3, y2: 0 },
      { x: 0, y: -0.5, x2: 0.35, y2: -0.5 },
    ],
    S: [
      { x: 0.3, y: 0.5, x2: 0, y2: 0.5 },
      { x: 0, y: 0.5, x2: 0, y2: 0.1 },
      { x: 0, y: 0.1, x2: 0.3, y2: 0.1 },
      { x: 0.3, y: 0.1, x2: 0.3, y2: -0.5 },
      { x: 0.3, y: -0.5, x2: 0, y2: -0.5 },
    ],
    T: [
      { x: -0.25, y: 0.5, x2: 0.25, y2: 0.5 },
      { x: 0, y: 0.5, x2: 0, y2: -0.5 },
    ],
    R: [
      { x: 0, y: -0.5, x2: 0, y2: 0.5 },
      { x: 0, y: 0.5, x2: 0.3, y2: 0.4 },
      { x: 0.3, y: 0.4, x2: 0.3, y2: 0.1 },
      { x: 0.3, y: 0.1, x2: 0, y2: 0 },
      { x: 0, y: 0, x2: 0.3, y2: -0.5 },
    ],
    O: [
      { x: 0.15, y: 0.5, x2: 0.3, y2: 0.3 },
      { x: 0.3, y: 0.3, x2: 0.3, y2: -0.3 },
      { x: 0.3, y: -0.3, x2: 0.15, y2: -0.5 },
      { x: 0.15, y: -0.5, x2: 0, y2: -0.3 },
      { x: 0, y: -0.3, x2: 0, y2: 0.3 },
      { x: 0, y: 0.3, x2: 0.15, y2: 0.5 },
    ],
    Y: [
      { x: -0.25, y: 0.5, x2: 0, y2: 0.1 },
      { x: 0.25, y: 0.5, x2: 0, y2: 0.1 },
      { x: 0, y: 0.1, x2: 0, y2: -0.5 },
    ],
    '/': [{ x: -0.15, y: -0.5, x2: 0.15, y2: 0.5 }],
  };

  const shape = charShapes[char];
  if (!shape) return particles;

  shape.forEach((line) => {
    for (let i = 0; i < density; i++) {
      const t = i / density;
      const localX = (line.x + (line.x2 - line.x) * t) * scale;
      const localY = (line.y + (line.y2 - line.y) * t) * scale;

      const jitterX = localX + (Math.random() - 0.5) * 0.05;
      const jitterY = localY + (Math.random() - 0.5) * 0.05;

      const rotX = jitterX * Math.cos(rotation) - jitterY * Math.sin(rotation);
      const rotY = jitterX * Math.sin(rotation) + jitterY * Math.cos(rotation);

      particles.push({
        x: x + rotX,
        y: y + rotY,
        z: (Math.random() - 0.5) * 0.15,
      });
    }
  });

  return particles;
}

function createWHMISExplosion(): any[] {
  const particleArray: any[] = [];

  // OUTER BORDER
  const outerSize = 14;
  const borderDensity = 150;

  for (let i = 0; i < borderDensity; i++) {
    const t = i / borderDensity;
    // Top
    for (let j = 0; j < 3; j++) {
      particleArray.push({
        x: -outerSize + t * outerSize * 2,
        y: outerSize + (Math.random() - 0.5) * 0.4,
        z: (Math.random() - 0.5) * 0.3,
      });
    }
    // Bottom
    for (let j = 0; j < 3; j++) {
      particleArray.push({
        x: -outerSize + t * outerSize * 2,
        y: -outerSize + (Math.random() - 0.5) * 0.4,
        z: (Math.random() - 0.5) * 0.3,
      });
    }
    // Left
    for (let j = 0; j < 3; j++) {
      particleArray.push({
        x: -outerSize + (Math.random() - 0.5) * 0.4,
        y: -outerSize + t * outerSize * 2,
        z: (Math.random() - 0.5) * 0.3,
      });
    }
    // Right
    for (let j = 0; j < 3; j++) {
      particleArray.push({
        x: outerSize + (Math.random() - 0.5) * 0.4,
        y: -outerSize + t * outerSize * 2,
        z: (Math.random() - 0.5) * 0.3,
      });
    }
  }

  // INNER BORDER
  const innerSize = 10;
  for (let i = 0; i < borderDensity; i++) {
    const t = i / borderDensity;
    particleArray.push({
      x: -innerSize + t * innerSize * 2,
      y: innerSize,
      z: (Math.random() - 0.5) * 0.2,
    });
    particleArray.push({
      x: -innerSize + t * innerSize * 2,
      y: -innerSize,
      z: (Math.random() - 0.5) * 0.2,
    });
    particleArray.push({
      x: -innerSize,
      y: -innerSize + t * innerSize * 2,
      z: (Math.random() - 0.5) * 0.2,
    });
    particleArray.push({
      x: innerSize,
      y: -innerSize + t * innerSize * 2,
      z: (Math.random() - 0.5) * 0.2,
    });
  }

  // TEXT - BUILD/DESTROY
  const textY = 12.5;
  const textScale = 0.8;
  const letterSpacing = 1.3;
  const topText = 'BUILD/DESTROY';

  let xPos = -8.5;
  for (let char of topText) {
    const charParticles = createDetailedChar(char, xPos, textY, 0, textScale);
    particleArray.push(...charParticles);
    xPos +=
      char === '/' ? letterSpacing * 0.5 : char === 'I' ? letterSpacing * 0.4 : letterSpacing;
  }

  xPos = 8.5;
  for (let char of topText) {
    const charParticles = createDetailedChar(char, xPos, -textY, Math.PI, textScale);
    particleArray.push(...charParticles);
    xPos -=
      char === '/' ? letterSpacing * 0.5 : char === 'I' ? letterSpacing * 0.4 : letterSpacing;
  }

  let yPos = 8.5;
  for (let char of topText) {
    const charParticles = createDetailedChar(char, -textY - 0.5, yPos, -Math.PI / 2, textScale);
    particleArray.push(...charParticles);
    yPos -=
      char === '/' ? letterSpacing * 0.5 : char === 'I' ? letterSpacing * 0.4 : letterSpacing;
  }

  yPos = -8.5;
  for (let char of topText) {
    const charParticles = createDetailedChar(char, textY + 0.5, yPos, Math.PI / 2, textScale);
    particleArray.push(...charParticles);
    yPos +=
      char === '/' ? letterSpacing * 0.5 : char === 'I' ? letterSpacing * 0.4 : letterSpacing;
  }

  // CENTRAL EXPLOSION
  const centerX = 0;
  const centerY = 0;
  const coreParticles = 120;
  const coreRadius = 1.5;

  for (let i = 0; i < coreParticles; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * coreRadius;
    particleArray.push({
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius,
      z: (Math.random() - 0.5) * 0.6,
    });
  }

  // Explosive rays (simplified version - reduced for performance)
  const explosionRays = [
    { angle: 2.0, spread: 0.08, length: 9, width: 0.3, particles: 70 },
    { angle: 2.15, spread: 0.1, length: 9.5, width: 0.35, particles: 75 },
    { angle: 0.7, spread: 0.1, length: 10, width: 0.4, particles: 85 },
    { angle: 0.9, spread: 0.12, length: 10.5, width: 0.35, particles: 90 },
    { angle: 6.1, spread: 0.2, length: 9.5, width: 1.0, particles: 110 },
    { angle: 6.0, spread: 0.25, length: 10, width: 1.2, particles: 120 },
    { angle: 5.9, spread: 0.2, length: 9, width: 0.9, particles: 100 },
  ];

  explosionRays.forEach((ray) => {
    for (let i = 0; i < ray.particles; i++) {
      const t = i / ray.particles;
      const angle = ray.angle + (Math.random() - 0.5) * ray.spread;
      const distance = 1.5 + t * ray.length;

      let x = centerX + Math.cos(angle) * distance;
      let y = centerY + Math.sin(angle) * distance;

      const widthT = Math.sin(t * Math.PI) * ray.width;
      const perpAngle = angle + Math.PI / 2;
      const widthOffset = (Math.random() - 0.5) * widthT;

      x += Math.cos(perpAngle) * widthOffset;
      y += Math.sin(perpAngle) * widthOffset;

      const z = (Math.random() - 0.5) * (0.8 + t * 2.5);

      particleArray.push({ x, y, z });
    }
  });

  for (let i = 0; i < 200; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 2 + Math.random() * 7;
    particleArray.push({
      x: centerX + Math.cos(angle) * distance,
      y: centerY + Math.sin(angle) * distance,
      z: (Math.random() - 0.5) * 3,
    });
  }

  return particleArray;
}

function createFixedGearBike(): any[] {
  const particleArray: any[] = [];

  const wheelRadius = 3;
  const wheelParticles = 150;

  for (let i = 0; i < wheelParticles; i++) {
    const angle = (i / wheelParticles) * Math.PI * 2;
    particleArray.push({
      x: 4 + Math.cos(angle) * wheelRadius,
      y: -3 + Math.sin(angle) * wheelRadius,
      z: (Math.random() - 0.5) * 0.5,
    });

    if (i % 10 === 0) {
      for (let r = 0; r < 15; r++) {
        const t = r / 15;
        particleArray.push({
          x: 4 + Math.cos(angle) * wheelRadius * t,
          y: -3 + Math.sin(angle) * wheelRadius * t,
          z: (Math.random() - 0.5) * 0.3,
        });
      }
    }
  }

  for (let i = 0; i < wheelParticles; i++) {
    const angle = (i / wheelParticles) * Math.PI * 2;
    particleArray.push({
      x: -4 + Math.cos(angle) * wheelRadius,
      y: -3 + Math.sin(angle) * wheelRadius,
      z: (Math.random() - 0.5) * 0.5,
    });

    if (i % 10 === 0) {
      for (let r = 0; r < 15; r++) {
        const t = r / 15;
        particleArray.push({
          x: -4 + Math.cos(angle) * wheelRadius * t,
          y: -3 + Math.sin(angle) * wheelRadius * t,
          z: (Math.random() - 0.5) * 0.3,
        });
      }
    }
  }

  const frameLines = [
    { x1: -4, y1: -3, x2: -2, y2: 2 },
    { x1: -2, y1: 2, x2: 4, y2: -3 },
    { x1: -2, y1: 2, x2: 4, y2: 2 },
    { x1: 4, y1: 2, x2: 4, y2: -3 },
    { x1: -4, y1: -3, x2: 0, y2: -3 },
    { x1: 0, y1: -3, x2: -2, y2: 2 },
  ];

  frameLines.forEach((line) => {
    for (let i = 0; i < 40; i++) {
      const t = i / 40;
      particleArray.push({
        x: line.x1 + (line.x2 - line.x1) * t,
        y: line.y1 + (line.y2 - line.y1) * t,
        z: (Math.random() - 0.5) * 0.4,
      });
    }
  });

  for (let i = 0; i < 30; i++) {
    const t = i / 30;
    particleArray.push({
      x: 4 + (t - 0.5) * 2,
      y: 3,
      z: (Math.random() - 0.5) * 0.3,
    });
  }

  for (let i = 0; i < 20; i++) {
    const t = i / 20;
    particleArray.push({
      x: -2 + (t - 0.5) * 1,
      y: 2.5,
      z: (Math.random() - 0.5) * 0.3,
    });
  }

  return particleArray;
}

function createDeadliftMan(): any[] {
  const particleArray: any[] = [];

  const headRadius = 1.2;
  for (let i = 0; i < 80; i++) {
    const angle = (i / 80) * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * headRadius;
    particleArray.push({
      x: Math.cos(angle) * radius,
      y: 6 + Math.sin(angle) * radius,
      z: (Math.random() - 0.5) * 0.6,
    });
  }

  for (let i = 0; i < 30; i++) {
    const t = i / 30;
    const width = 0.8;
    const xOffset = (Math.random() - 0.5) * width;
    particleArray.push({
      x: xOffset,
      y: 5 + t * 0.8,
      z: (Math.random() - 0.5) * 0.8,
    });
  }

  for (let i = 0; i < 250; i++) {
    const t = i / 250;
    const yPos = 2 + t * 3.5;

    let width;
    if (t < 0.3) {
      width = 3.5;
    } else if (t < 0.6) {
      width = 3.2 - (t - 0.3) * 2;
    } else {
      width = 2.5;
    }

    const xOffset = (Math.random() - 0.5) * width;
    const zDepth = (Math.random() - 0.5) * 1.8;

    particleArray.push({
      x: xOffset,
      y: yPos,
      z: zDepth,
    });
  }

  for (let i = 0; i < 50; i++) {
    const side = i < 25 ? -1 : 1;
    const xPos = side * (0.5 + Math.random() * 1.2);
    particleArray.push({
      x: xPos,
      y: 4.5 + (Math.random() - 0.5) * 0.8,
      z: 0.5 + Math.random() * 0.5,
    });
  }

  for (let i = 0; i < 80; i++) {
    const t = i / 80;
    const thickness = t < 0.5 ? 0.6 + t * 0.8 : 0.6;
    const perpOffset = (Math.random() - 0.5) * thickness;

    particleArray.push({
      x: -1.5 - t * 2.5 + perpOffset * 0.5,
      y: 5 - t * 2.5,
      z: perpOffset,
    });
  }

  for (let i = 0; i < 80; i++) {
    const t = i / 80;
    const thickness = t < 0.5 ? 0.6 + t * 0.8 : 0.6;
    const perpOffset = (Math.random() - 0.5) * thickness;

    particleArray.push({
      x: 1.5 + t * 2.5 + perpOffset * 0.5,
      y: 5 - t * 2.5,
      z: perpOffset,
    });
  }

  for (let side of [-1, 1]) {
    for (let i = 0; i < 40; i++) {
      const t = i / 40;
      const thickness = 0.5;
      const perpOffset = (Math.random() - 0.5) * thickness;

      particleArray.push({
        x: side * (4 - t * 0.5) + perpOffset,
        y: 2.5 - t * 0.5,
        z: (Math.random() - 0.5) * 0.6,
      });
    }
  }

  for (let i = 0; i < 100; i++) {
    const t = i / 100;
    const thickness = t < 0.5 ? 1.2 : 0.8;
    const perpOffset = (Math.random() - 0.5) * thickness;

    particleArray.push({
      x: -1.0 - t * 0.3 + perpOffset * 0.3,
      y: 2 - t * 5,
      z: perpOffset,
    });
  }

  for (let i = 0; i < 100; i++) {
    const t = i / 100;
    const thickness = t < 0.5 ? 1.2 : 0.8;
    const perpOffset = (Math.random() - 0.5) * thickness;

    particleArray.push({
      x: 1.0 + t * 0.3 + perpOffset * 0.3,
      y: 2 - t * 5,
      z: perpOffset,
    });
  }

  for (let i = 0; i < 150; i++) {
    const t = i / 150;
    const thickness = 0.3;
    const perpOffset = (Math.random() - 0.5) * thickness;

    particleArray.push({
      x: -5.5 + t * 11,
      y: 1.8 + perpOffset,
      z: (Math.random() - 0.5) * 0.3,
    });
  }

  for (let side of [-5, 5]) {
    for (let i = 0; i < 100; i++) {
      const angle = (i / 100) * Math.PI * 2;
      const radius = Math.sqrt(Math.random()) * 1.5;
      particleArray.push({
        x: side + Math.cos(angle) * radius * 0.4,
        y: 1.8 + Math.sin(angle) * radius,
        z: (Math.random() - 0.5) * 1.2,
      });
    }

    for (let plate = 1; plate <= 2; plate++) {
      for (let i = 0; i < 60; i++) {
        const angle = (i / 60) * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * 1.4;
        particleArray.push({
          x: side + (side > 0 ? 0.3 : -0.3) * plate + Math.cos(angle) * radius * 0.4,
          y: 1.8 + Math.sin(angle) * radius,
          z: (Math.random() - 0.5) * 1.0,
        });
      }
    }
  }

  return particleArray;
}

function createCoffeeMan(): any[] {
  const particleArray: any[] = [];

  const headRadius = 1.2;
  for (let i = 0; i < 80; i++) {
    const angle = (i / 80) * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * headRadius;
    particleArray.push({
      x: Math.cos(angle) * radius,
      y: 5 + Math.sin(angle) * radius,
      z: (Math.random() - 0.5) * 0.6,
    });
  }

  for (let i = 0; i < 200; i++) {
    const t = i / 200;
    const yPos = 1 + t * 3.5;
    const width = 2 + Math.sin(t * Math.PI) * 1.5;
    const xOffset = (Math.random() - 0.5) * width;
    particleArray.push({
      x: xOffset,
      y: yPos,
      z: (Math.random() - 0.5) * 1.5,
    });
  }

  for (let i = 0; i < 50; i++) {
    const t = i / 50;
    particleArray.push({
      x: -1.5 - t * 1.5,
      y: 4 - t * 0.5,
      z: (Math.random() - 0.5) * 0.5,
    });
  }

  for (let i = 0; i < 50; i++) {
    const t = i / 50;
    particleArray.push({
      x: 1.5,
      y: 4 - t * 2,
      z: (Math.random() - 0.5) * 0.5,
    });
  }

  const mugX = -3;
  const mugY = 3.5;

  for (let i = 0; i < 80; i++) {
    const t = i / 80;
    const angle = t * Math.PI * 2;
    const radius = 0.6;
    const height = Math.random() * 1;
    particleArray.push({
      x: mugX + Math.cos(angle) * radius,
      y: mugY + height - 0.5,
      z: Math.sin(angle) * radius,
    });
  }

  for (let i = 0; i < 30; i++) {
    const t = i / 30;
    const angle = Math.PI + t * Math.PI;
    particleArray.push({
      x: mugX + 0.6 + Math.cos(angle) * 0.4,
      y: mugY + Math.sin(angle) * 0.4,
      z: 0,
    });
  }

  for (let i = 0; i < 40; i++) {
    const xOffset = (Math.random() - 0.5) * 0.5;
    const yOffset = Math.random() * 2;
    particleArray.push({
      x: mugX + xOffset,
      y: mugY + 0.5 + yOffset,
      z: (Math.random() - 0.5) * 0.3,
    });
  }

  return particleArray;
}

function createLaptopEditor(): any[] {
  const particleArray: any[] = [];

  const headRadius = 1.2;
  for (let i = 0; i < 80; i++) {
    const angle = (i / 80) * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * headRadius;
    particleArray.push({
      x: Math.cos(angle) * radius,
      y: 3 + Math.sin(angle) * radius,
      z: (Math.random() - 0.5) * 0.6,
    });
  }

  for (let i = 0; i < 20; i++) {
    const t = i / 20;
    particleArray.push({
      x: (Math.random() - 0.5) * 0.5,
      y: 2 + t,
      z: (Math.random() - 0.5) * 0.4,
    });
  }

  for (let i = 0; i < 120; i++) {
    const t = i / 120;
    const yPos = -1 + t * 3;
    const width = 1.8 - Math.abs(t - 0.5) * 0.5;
    const xOffset = (Math.random() - 0.5) * width;
    particleArray.push({
      x: xOffset,
      y: yPos,
      z: (Math.random() - 0.5) * 1,
    });
  }

  for (let i = 0; i < 60; i++) {
    const t = i / 60;
    particleArray.push({
      x: -0.8 - t * 2,
      y: 2 - t * 2.5,
      z: t * 2 + (Math.random() - 0.5) * 0.4,
    });
  }

  for (let i = 0; i < 60; i++) {
    const t = i / 60;
    particleArray.push({
      x: 0.8 + t * 2,
      y: 2 - t * 2.5,
      z: t * 2 + (Math.random() - 0.5) * 0.4,
    });
  }

  for (let side of [-2.5, 2.5]) {
    for (let i = 0; i < 30; i++) {
      particleArray.push({
        x: side + (Math.random() - 0.5) * 0.6,
        y: -0.5,
        z: 2 + (Math.random() - 0.5) * 0.3,
      });
    }
  }

  for (let i = 0; i < 200; i++) {
    const x = -7 + Math.random() * 14;
    const z = 0 + Math.random() * 4;
    particleArray.push({
      x: x,
      y: -1,
      z: z,
    });
  }

  for (let i = 0; i < 80; i++) {
    const t = i / 80;
    particleArray.push({
      x: -7 + t * 14,
      y: -1,
      z: 0,
    });
    particleArray.push({
      x: -7 + t * 14,
      y: -1,
      z: 4,
    });
  }

  for (let i = 0; i < 200; i++) {
    const row = Math.floor(i / 40);
    const col = i % 40;
    const x = -4 + (col / 40) * 8;
    const y = 0 + (row / 5) * 4;
    const z = -2 - (row / 5) * 2;

    particleArray.push({ x, y, z: z + (Math.random() - 0.5) * 0.2 });
  }

  for (let i = 0; i < 60; i++) {
    const t = i / 60;
    particleArray.push({
      x: -4 + t * 8,
      y: 4,
      z: -2.1,
    });
    particleArray.push({
      x: -4 + t * 8,
      y: 0,
      z: -0.1,
    });
    particleArray.push({
      x: -4,
      y: t * 4,
      z: -1 - t,
    });
    particleArray.push({
      x: 4,
      y: t * 4,
      z: -1 - t,
    });
  }

  for (let i = 0; i < 180; i++) {
    const row = Math.floor(i / 45);
    const col = i % 45;
    const x = -4.5 + (col / 45) * 9;
    const z = 0.5 + (row / 4) * 3;

    particleArray.push({
      x: x,
      y: -0.8,
      z: z,
    });
  }

  for (let i = 0; i < 100; i++) {
    particleArray.push({
      x: -4 + Math.random() * 8,
      y: -0.75,
      z: 1 + Math.random() * 2.5,
    });
  }

  for (let i = 0; i < 40; i++) {
    const x = -1 + (Math.random() - 0.5) * 2;
    const z = 3 + (Math.random() - 0.5) * 0.8;
    particleArray.push({
      x: x,
      y: -0.8,
      z: z,
    });
  }

  const codeLines = 8;
  for (let line = 0; line < codeLines; line++) {
    const y = 0.5 + line * 0.4;
    const lineLength = 20 + Math.random() * 20;

    for (let i = 0; i < lineLength; i++) {
      particleArray.push({
        x: -3.5 + i * 0.15,
        y: y,
        z: -1.05 - line * 0.15,
      });
    }
  }

  const cupX = 6;
  const cupY = -0.5;
  const cupZ = 2;

  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2;
    const radius = 0.4;
    const height = Math.random() * 0.8;
    particleArray.push({
      x: cupX + Math.cos(angle) * radius,
      y: cupY + height,
      z: cupZ + Math.sin(angle) * radius,
    });
  }

  return particleArray;
}

function createHeart(): any[] {
  const particleArray: any[] = [];
  const layers = 50;
  const pointsPerLayer = 80;

  for (let layer = 0; layer < layers; layer++) {
    const zDepth = (layer / layers - 0.5) * 8;
    const scale = 1 - Math.abs(zDepth) / 10;

    for (let i = 0; i < pointsPerLayer; i++) {
      const t = (i / pointsPerLayer) * Math.PI * 2;

      const x = 16 * Math.pow(Math.sin(t), 3) * scale;
      const y =
        (13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)) *
        scale;

      particleArray.push({
        x: x * 0.4,
        y: y * 0.4 - 1,
        z: zDepth,
      });
    }
  }

  return particleArray;
}

export default DexdPage;
