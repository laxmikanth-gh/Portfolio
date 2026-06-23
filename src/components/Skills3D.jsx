import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SKILLS = [
  { name: 'Python', category: 'languages' },
  { name: 'SQL', category: 'languages' },
  { name: 'Power BI', category: 'languages' },
  { name: 'Excel', category: 'languages' },
  { name: 'scikit-learn', category: 'frameworks' },
  { name: 'TensorFlow', category: 'frameworks' },
  { name: 'XGBoost', category: 'frameworks' },
  { name: 'Random Forest', category: 'frameworks' },
  { name: 'Pandas', category: 'data' },
  { name: 'NumPy', category: 'data' },
  { name: 'Matplotlib', category: 'data' },
  { name: 'Seaborn', category: 'data' },
  { name: 'Flask', category: 'data' },
  { name: 'Streamlit', category: 'data' },
  { name: 'OpenCV', category: 'cv' },
  { name: 'YOLOv5', category: 'cv' },
  { name: 'Raspberry Pi', category: 'iot' },
  { name: 'Git', category: 'devops' },
  { name: 'EDA', category: 'devops' },
  { name: 'ETL Pipelines', category: 'devops' }
];

export default function Skills3D() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [hoveredTag, setHoveredTag] = useState(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 150;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create a 3D wireframe/particle sphere inside the tag cloud
    const sphereRadius = 55;
    const particleCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Golden spiral distribution (Fibonacci sphere)
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;

      positions[i * 3] = sphereRadius * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = sphereRadius * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = sphereRadius * Math.cos(phi);
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle texture
    const canvasPoint = document.createElement('canvas');
    canvasPoint.width = 8;
    canvasPoint.height = 8;
    const ctx = canvasPoint.getContext('2d');
    const grad = ctx.createRadialGradient(4, 4, 0, 4, 4, 4);
    grad.addColorStop(0, 'rgba(6, 182, 212, 0.8)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 8, 8);
    const texture = new THREE.CanvasTexture(canvasPoint);

    const particleMaterial = new THREE.PointsMaterial({
      size: 3.5,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const pointSphere = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(pointSphere);

    // Create subtle mesh lines connecting particles
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    
    // Connect particles with random segments
    const indices = [];
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        // Distance check
        const idx1 = i * 3;
        const idx2 = j * 3;
        const dx = positions[idx1] - positions[idx2];
        const dy = positions[idx1 + 1] - positions[idx2 + 1];
        const dz = positions[idx1 + 2] - positions[idx2 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 40) {
          indices.push(i, j);
        }
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    lineGeometry.setIndex(indices);
    const sphereLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(sphereLines);

    // Mouse Tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const container = containerRef.current;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.targetY = -((e.clientY - rect.top) / height) * 2 + 1;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // HTML elements references for floating labels
    const htmlElements = container.querySelectorAll('.skills-3d-tag');

    // Position skills labels initially on a 3D sphere
    const tagPositions = SKILLS.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / SKILLS.length);
      const theta = Math.sqrt(SKILLS.length * Math.PI) * phi;
      return new THREE.Vector3(
        sphereRadius * Math.cos(theta) * Math.sin(phi),
        sphereRadius * Math.sin(theta) * Math.sin(phi),
        sphereRadius * Math.cos(phi)
      );
    });

    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse rotation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotate WebGL Sphere
      pointSphere.rotation.y += 0.003 + mouse.x * 0.01;
      pointSphere.rotation.x += 0.002 - mouse.y * 0.01;
      sphereLines.rotation.copy(pointSphere.rotation);

      // Rotate HTML Tags Math (in sync)
      const euler = new THREE.Euler(
        pointSphere.rotation.x,
        pointSphere.rotation.y,
        0,
        'XYZ'
      );

      tagPositions.forEach((pos, idx) => {
        const element = htmlElements[idx];
        if (!element) return;

        // Apply sphere rotation to tag position
        const rotatedPos = pos.clone().applyEuler(euler);

        // Project 3D vector to 2D Screen Space
        const projected = rotatedPos.clone().project(camera);

        // Translate to absolute coordinates
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;

        // Depth calculations for scale and opacity
        const zIndex = Math.round((1 - projected.z) * 1000);
        const scale = 0.7 + (1 - projected.z) * 0.6;
        
        // Front-facing tags are clear, back-facing tags fade out
        const isBack = rotatedPos.z < 0;
        const opacity = isBack ? 0.25 + (rotatedPos.z + sphereRadius) / (sphereRadius * 2) * 0.45 : 0.7 + (rotatedPos.z / sphereRadius) * 0.3;

        element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
        element.style.opacity = hoveredTag !== null && hoveredTag !== idx ? 0.15 : opacity;
        element.style.zIndex = zIndex;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [hoveredTag]);

  return (
    <div ref={containerRef} className="skills-canvas-container">
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0 }} />
      
      {SKILLS.map((skill, index) => (
        <span
          key={skill.name}
          className={`skills-3d-tag tech-tag ${hoveredTag === index ? 'active' : ''}`}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            cursor: 'pointer',
            transition: 'opacity 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
            pointerEvents: 'auto',
            border: skill.category === 'languages' ? '1px solid rgba(168, 85, 247, 0.4)' : undefined,
            color: skill.category === 'languages' ? 'var(--accent-purple)' : undefined
          }}
          onMouseEnter={() => setHoveredTag(index)}
          onMouseLeave={() => setHoveredTag(null)}
        >
          {skill.name}
        </span>
      ))}

      <div className="skills-canvas-instruction">Drag mouse to rotate cloud</div>
    </div>
  );
}
