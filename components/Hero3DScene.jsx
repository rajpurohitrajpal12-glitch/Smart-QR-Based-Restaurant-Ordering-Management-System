import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Scene:
 * - Rotating obsidian & golden wireframe QR pedestal prism
 * - Orbiting saffron/gold spice rings
 * - Floating warm ember particle field
 * - Mouse parallax camera response
 */
export default function Hero3DScene({ tableLabel = 'T01' }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Warm Culinary Lighting
    const ambientLight = new THREE.AmbientLight(0xffdfba, 0.9);
    scene.add(ambientLight);

    const orangePoint = new THREE.PointLight(0xff6b1a, 4.5, 18);
    orangePoint.position.set(3, 3, 3);
    scene.add(orangePoint);

    const goldPoint = new THREE.PointLight(0xffd166, 3.8, 18);
    goldPoint.position.set(-3, 1.5, 2.5);
    scene.add(goldPoint);

    // Root Centerpiece Group
    const group = new THREE.Group();
    scene.add(group);

    // 1. 3D Restaurant Dining Table Disc
    const tableDiscGeo = new THREE.CylinderGeometry(1.75, 1.85, 0.14, 48);
    const tableDiscMat = new THREE.MeshStandardMaterial({
      color: 0x24160e,
      roughness: 0.35,
      metalness: 0.55
    });
    const tableDisc = new THREE.Mesh(tableDiscGeo, tableDiscMat);
    tableDisc.position.y = -0.85;
    group.add(tableDisc);

    // Golden Rim Ring around table
    const rimGeo = new THREE.TorusGeometry(1.82, 0.035, 16, 64);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xf5b041,
      emissive: 0xff6b1a,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.2
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = -0.8;
    group.add(rimMesh);

    // 2. Floating Golden QR Hologram Cube
    const qrGeo = new THREE.BoxGeometry(1.38, 1.38, 1.38);
    const qrMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a100a,
      emissive: 0x3b1b08,
      metalness: 0.4,
      roughness: 0.2,
      transmission: 0.25,
      transparent: true,
      opacity: 0.92
    });
    const qrCube = new THREE.Mesh(qrGeo, qrMat);
    qrCube.position.y = 0.45;
    group.add(qrCube);

    // Golden Wireframe Edge Cage around QR Cube
    const wireGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.52, 1.52, 1.52));
    const wireMat = new THREE.LineBasicMaterial({ color: 0xffd166 });
    const wireCage = new THREE.LineSegments(wireGeo, wireMat);
    qrCube.add(wireCage);

    // Inner Glowing Core (Octahedron)
    const coreGeo = new THREE.OctahedronGeometry(0.55, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffb703,
      emissive: 0xff6b1a,
      emissiveIntensity: 0.8,
      wireframe: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    qrCube.add(coreMesh);

    // 3. Orbiting Culinary Spice Rings
    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.022, 12, 80),
      new THREE.MeshStandardMaterial({ color: 0xff8c38, emissive: 0xff6b1a, emissiveIntensity: 0.4 })
    );
    orbitRing1.rotation.x = 1.15;
    orbitRing1.rotation.y = 0.35;
    orbitRing1.position.y = 0.35;
    group.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.016, 12, 80),
      new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xf5b041, emissiveIntensity: 0.35 })
    );
    orbitRing2.rotation.x = -0.95;
    orbitRing2.rotation.y = -0.45;
    orbitRing2.position.y = 0.35;
    group.add(orbitRing2);

    // Floating Orbiting Golden Nodes (representing menu dishes / orders)
    const satellites = [];
    const satGeo = new THREE.SphereGeometry(0.11, 16, 16);
    for (let i = 0; i < 6; i++) {
      const satMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xffd166 : 0xff6b1a,
        emissive: i % 2 === 0 ? 0xf5b041 : 0xff4d00,
        emissiveIntensity: 0.7
      });
      const sat = new THREE.Mesh(satGeo, satMat);
      satellites.push({ mesh: sat, angle: (i / 6) * Math.PI * 2, radius: 2.25 + (i % 2) * 0.28, speed: 0.45 + i * 0.06 });
      group.add(sat);
    }

    // 4. Ember Particle Field
    const particleCount = 170;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: 0xffb703,
      size: 0.055,
      transparent: true,
      opacity: 0.78
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    // Pointer parallax tracking
    const mouse = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    container.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      qrCube.rotation.y = t * 0.55;
      qrCube.rotation.x = Math.sin(t * 0.7) * 0.18;
      qrCube.position.y = 0.45 + Math.sin(t * 1.4) * 0.14;

      coreMesh.rotation.y = -t * 1.1;
      coreMesh.rotation.z = t * 0.7;

      orbitRing1.rotation.z = t * 0.25;
      orbitRing2.rotation.z = -t * 0.2;

      satellites.forEach((s, idx) => {
        const a = s.angle + t * s.speed;
        s.mesh.position.x = Math.cos(a) * s.radius;
        s.mesh.position.z = Math.sin(a) * s.radius;
        s.mesh.position.y = 0.35 + Math.sin(t * 1.6 + idx) * 0.42;
      });

      particles.rotation.y = t * 0.04;
      particles.position.y = Math.sin(t * 0.4) * 0.12;

      // Smooth mouse parallax
      group.rotation.y += (mouse.x * 0.35 - group.rotation.y) * 0.05;
      group.rotation.x += (mouse.y * 0.18 - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero-canvas-shell">
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div className="hero-3d-overlay-badge">
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-amber)', fontWeight: 600 }}>
            3D SMART TABLE HOLOGRAM
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
            Active Table: <span className="text-gradient">{tableLabel}</span> • Interactive WebGL
          </div>
        </div>
        <span className="badge badge-gold">Move Cursor to Orbit</span>
      </div>
    </div>
  );
}
