import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CanvasBackground({ reducedMotion = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Detect if mobile
    const isMobile = window.innerWidth < 768;
    
    // Disable if reducedMotion or on very low-end device simulation
    if (reducedMotion) {
      return;
    }

    // Setup scene elements
    const scene = new THREE.Scene();
    
    // Background color is handled by CSS, we keep canvas transparent
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 80;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particle Configuration
    const particleCount = isMobile ? 40 : 120;
    const maxDistance = isMobile ? 15 : 22;
    const particles = [];

    // Create particles data
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Random positions inside a cuboid in front of camera
      const x = (Math.random() - 0.5) * 150;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 50 - 20;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      particles.push({
        x, y, z,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        vz: (Math.random() - 0.5) * 0.05
      });
    }

    // Create particle geometry & material
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle texture (simple circular glow)
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, 'rgba(6, 182, 212, 1)');
    gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.5)');
    gradient.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
    
    const texture = new THREE.CanvasTexture(canvas);
    const particleMaterial = new THREE.PointsMaterial({
      size: isMobile ? 1.5 : 2.5,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(pointCloud);

    // Create lines network geometry
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    let linePositions = new Float32Array(particleCount * particleCount * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    
    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    // Mouse tracker
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates (-1 to 1)
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationFrameId;
    
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      const posArray = pointCloud.geometry.attributes.position.array;
      let lineIndex = 0;
      const linePosArray = lineSegments.geometry.attributes.position.array;

      // Project mouse into 3D coords at z=0 for interaction
      const mouse3D = new THREE.Vector3(mouse.x * 60, mouse.y * 40, 0);

      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        
        // Apply physics/drift
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Bounce boundaries
        if (Math.abs(p.x) > 85) p.vx *= -1;
        if (Math.abs(p.y) > 60) p.vy *= -1;
        if (p.z > 10 || p.z < -60) p.vz *= -1;

        // Interaction with mouse
        const dx = p.x - mouse3D.x;
        const dy = p.y - mouse3D.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        
        if (distToMouse < 25) {
          const force = (25 - distToMouse) * 0.015;
          p.x += (dx / distToMouse) * force;
          p.y += (dy / distToMouse) * force;
        }

        posArray[i * 3] = p.x;
        posArray[i * 3 + 1] = p.y;
        posArray[i * 3 + 2] = p.z;
      }
      pointCloud.geometry.attributes.position.needsUpdate = true;

      // Update line connections
      if (!isMobile) {
        for (let i = 0; i < particleCount; i++) {
          const pi = particles[i];
          for (let j = i + 1; j < particleCount; j++) {
            const pj = particles[j];
            const dx = pi.x - pj.x;
            const dy = pi.y - pj.y;
            const dz = pi.z - pj.z;
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < maxDistance) {
              linePosArray[lineIndex++] = pi.x;
              linePosArray[lineIndex++] = pi.y;
              linePosArray[lineIndex++] = pi.z;

              linePosArray[lineIndex++] = pj.x;
              linePosArray[lineIndex++] = pj.y;
              linePosArray[lineIndex++] = pj.z;
            }
          }
        }
        lineSegments.geometry.setDrawRange(0, lineIndex / 3);
        lineSegments.geometry.attributes.position.needsUpdate = true;
      }

      // Slowly rotate the entire scene
      scene.rotation.y = mouse.x * 0.08;
      scene.rotation.x = -mouse.y * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      
      // Dispose Three.js objects to prevent memory leaks
      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  return <div ref={containerRef} className="canvas-bg-wrapper" />;
}
