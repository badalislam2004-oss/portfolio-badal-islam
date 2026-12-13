import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroEarthCanvasProps {
  isWhiteTheme?: boolean;
}

const CITIES = [
  { lat: 23.8103, lon: 90.4125 },  // Dhaka
  { lat: 40.7128, lon: -74.006 },  // New York
  { lat: 51.5074, lon: -0.1278 },  // London
  { lat: 1.3521, lon: 103.8198 },  // Singapore
  { lat: 25.2048, lon: 55.2708 },  // Dubai
  { lat: -33.8688, lon: 151.2093 } // Sydney
];

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const HeroEarthCanvas: React.FC<HeroEarthCanvasProps> = ({ isWhiteTheme = false }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    globeGroup.position.set(0, -0.15, 0);
    scene.add(globeGroup);

    const radius = 2.35;

    // 1. Subtle Inner Core Sphere
    const coreGeo = new THREE.SphereGeometry(radius * 0.985, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: isWhiteTheme ? 0xe9eceb : 0x111214,
      transparent: true,
      opacity: isWhiteTheme ? 0.35 : 0.72,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Subtle Latitude/Longitude Wireframe
    const wireGeo = new THREE.SphereGeometry(radius * 1.002, 24, 16);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x4a4a4a,
      wireframe: true,
      transparent: true,
      opacity: isWhiteTheme ? 0.16 : 0.24,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Fibonacci Dot-Matrix Continents (#06DFA6 & #4a4a4a)
    const dotCount = 1800;
    const dotPos = new Float32Array(dotCount * 3);
    const dotCol = new Float32Array(dotCount * 3);
    const cMint = new THREE.Color('#06DFA6');
    const cGrey = new THREE.Color(isWhiteTheme ? '#4a4a4a' : '#6c6c6c');
    const cMuted = new THREE.Color(isWhiteTheme ? '#b8b8b8' : '#2e2e2e');

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const rAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;

      const cluster =
        Math.sin(x * 3.1 + 0.7) * Math.cos(y * 2.7) +
        Math.sin(z * 2.5 - 0.4) * Math.cos(x * 2.1);

      dotPos[i * 3] = x * radius * 1.008;
      dotPos[i * 3 + 1] = y * radius * 1.008;
      dotPos[i * 3 + 2] = z * radius * 1.008;

      const c = cluster > 0.48 ? cMint : cluster > 0.05 ? cGrey : cMuted;
      dotCol[i * 3] = c.r;
      dotCol[i * 3 + 1] = c.g;
      dotCol[i * 3 + 2] = c.b;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
    dotGeo.setAttribute('color', new THREE.BufferAttribute(dotCol, 3));
    globeGroup.add(
      new THREE.Points(
        dotGeo,
        new THREE.PointsMaterial({
          size: 0.042,
          vertexColors: true,
          transparent: true,
          opacity: 0.95,
        })
      )
    );

    // 4. Orbital Ad-Network Rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x06dfa6,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.28, 0.006, 12, 120), ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    ring1.rotation.y = 0.35;
    globeGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 1.42, 0.004, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x4a4a4a, transparent: true, opacity: 0.28 })
    );
    ring2.rotation.x = Math.PI / 1.8;
    ring2.rotation.y = -0.45;
    globeGroup.add(ring2);

    // 5. Global Marketing City Nodes + Animated Connection Arcs
    const cityVecs = CITIES.map((c) => latLonToVec3(c.lat, c.lon, radius * 1.018));
    cityVecs.forEach((pos) => {
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x06dfa6 })
      );
      beacon.position.copy(pos);
      globeGroup.add(beacon);
    });

    const hub = cityVecs[0];
    const arcPulses: { curve: THREE.QuadraticBezierCurve3; packet: THREE.Mesh; speed: number; offset: number }[] = [];

    cityVecs.slice(1).forEach((dest, idx) => {
      const mid = hub
        .clone()
        .add(dest)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(radius * (1.32 + idx * 0.06));
      const curve = new THREE.QuadraticBezierCurve3(hub, mid, dest);
      globeGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)),
          new THREE.LineBasicMaterial({ color: 0x06dfa6, transparent: true, opacity: 0.48 })
        )
      );

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 10, 10),
        new THREE.MeshBasicMaterial({ color: isWhiteTheme ? 0x4a4a4a : 0xffffff })
      );
      globeGroup.add(packet);
      arcPulses.push({ curve, packet, speed: 0.22 + idx * 0.05, offset: idx * 0.2 });
    });

    // Subtle Mouse Parallax
    let targetMouseX = 0;
    let targetMouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      globeGroup.rotation.y = t * 0.14 + targetMouseX;
      globeGroup.rotation.x += (0.22 + targetMouseY - globeGroup.rotation.x) * 0.05;
      ring1.rotation.z = t * 0.08;
      ring2.rotation.z = -t * 0.06;

      arcPulses.forEach(({ curve, packet, speed, offset }) => {
        packet.position.copy(curve.getPointAt((t * speed + offset) % 1));
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isWhiteTheme]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        opacity: isWhiteTheme ? 0.78 : 0.92,
      }}
    />
  );
};

export default HeroEarthCanvas;
