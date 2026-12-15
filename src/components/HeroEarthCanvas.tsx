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

function createSatellite(isWhiteTheme: boolean): { group: THREE.Group; beaconMat: THREE.MeshBasicMaterial } {
  const satellite = new THREE.Group();

  const accentHex = isWhiteTheme ? 0x499d13 : 0xabee77;
  const bodyHex = isWhiteTheme ? 0x2b5017 : 0xd8e2d0;
  const trimHex = isWhiteTheme ? 0x305f15 : 0xc7a048;
  const panelHex = isWhiteTheme ? 0x1e4d0c : 0x1b3f0e;
  const panelFrameHex = isWhiteTheme ? 0x132c07 : 0xabee77;

  // Main metallic satellite bus
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.2, 0.14),
    new THREE.MeshPhongMaterial({ color: bodyHex, specular: 0xffffff, shininess: 85 })
  );
  satellite.add(body);

  // Gold/copper thermal foil band around bus
  const band = new THREE.Mesh(
    new THREE.BoxGeometry(0.146, 0.055, 0.146),
    new THREE.MeshPhongMaterial({ color: trimHex, specular: 0xffe4a0, shininess: 95 })
  );
  satellite.add(band);

  // Solar array boom spanning along Z
  const boom = new THREE.Mesh(
    new THREE.CylinderGeometry(0.011, 0.011, 0.74, 8),
    new THREE.MeshPhongMaterial({ color: 0x9aa894, specular: 0xffffff, shininess: 70 })
  );
  boom.rotation.x = Math.PI / 2;
  satellite.add(boom);

  // Twin realistic solar wings with photovoltaic sheen & crisp Sulu frames
  const panelGeo = new THREE.BoxGeometry(0.16, 0.012, 0.26);
  const panelMat = new THREE.MeshPhongMaterial({
    color: panelHex,
    emissive: 0x132c07,
    specular: 0xabee77,
    shininess: 110,
  });
  const frameGeo = new THREE.EdgesGeometry(panelGeo);
  const frameMat = new THREE.LineBasicMaterial({ color: panelFrameHex, transparent: true, opacity: 0.85 });

  [-0.245, 0.245].forEach((zOffset) => {
    const wing = new THREE.Mesh(panelGeo, panelMat);
    wing.position.set(0, 0, zOffset);
    wing.rotation.x = 0.28;
    wing.add(new THREE.LineSegments(frameGeo, frameMat));
    satellite.add(wing);
  });

  // Earth-facing metallic parabolic dish (-X points toward globe center)
  const dish = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.055, 20, 1, true),
    new THREE.MeshPhongMaterial({
      color: 0xe6efe0,
      specular: 0xffffff,
      shininess: 90,
      side: THREE.DoubleSide,
    })
  );
  dish.rotation.z = -Math.PI / 2;
  dish.position.set(-0.1, 0, 0);
  satellite.add(dish);

  // Telemetry mast + pulsing status beacon on outer (+X) side
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.08, 6),
    new THREE.MeshBasicMaterial({ color: bodyHex })
  );
  mast.rotation.z = Math.PI / 2;
  mast.position.set(0.11, 0, 0);
  satellite.add(mast);

  const beaconMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 1,
  });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), beaconMat);
  beacon.position.set(0.155, 0, 0);
  satellite.add(beacon);

  return { group: satellite, beaconMat };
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
    const isDesktop = width >= 1024;
    globeGroup.position.set(isDesktop ? 1.65 : 0, isDesktop ? 0.08 : -0.12, 0);
    scene.add(globeGroup);

    const radius = 1.48;

    // 1. Shaded Cosmic Sulu Planet Core (deep right-side rim light + rolling orbital light)
    const ambientLight = new THREE.AmbientLight(0x132c07, 0.55);
    scene.add(ambientLight);
    const rimLight = new THREE.DirectionalLight(0xc7f5a1, 3.2);
    rimLight.position.set(6.0, 1.5, 2.2);
    scene.add(rimLight);

    const rollingLight = new THREE.PointLight(0xabee77, 4.5, 10, 1.5);
    rollingLight.position.set(3.8, 0.8, 2.0);
    globeGroup.add(rollingLight);

    const coreGeo = new THREE.SphereGeometry(radius * 0.985, 48, 48);
    const coreMat = new THREE.MeshPhongMaterial({
      color: 0x397813,
      emissive: 0x091603,
      specular: 0xabee77,
      shininess: 22,
      transparent: true,
      opacity: 0.92,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Clean Latitude/Longitude Quad Grid (no diagonal triangle lines)
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x81df3c,
      transparent: true,
      opacity: 0.22,
    });
    const gridR = radius * 1.003;
    // Latitude parallels
    [-60, -30, 0, 30, 60].forEach((latDeg) => {
      const phi = (90 - latDeg) * (Math.PI / 180);
      const rLat = Math.sin(phi) * gridR;
      const yLat = Math.cos(phi) * gridR;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rLat, yLat, Math.sin(a) * rLat));
      }
      globeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
    });
    // Longitude meridians
    for (let m = 0; m < 12; m++) {
      const lon = (m / 12) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 48; i++) {
        const phi = (i / 48) * Math.PI;
        pts.push(
          new THREE.Vector3(
            Math.sin(phi) * Math.cos(lon) * gridR,
            Math.cos(phi) * gridR,
            Math.sin(phi) * Math.sin(lon) * gridR
          )
        );
      }
      globeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat));
    }

    // 3. Fibonacci Dot-Matrix Continents (Sulu palette)
    const dotCount = 1800;
    const dotPos = new Float32Array(dotCount * 3);
    const dotCol = new Float32Array(dotCount * 3);
    const cAccent = new THREE.Color(isWhiteTheme ? '#499d13' : '#abee77');
    const cMid = new THREE.Color(isWhiteTheme ? '#305f15' : '#61c51d');
    const cMuted = new THREE.Color(isWhiteTheme ? '#c7f5a1' : '#2b5017');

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

      const c = cluster > 0.48 ? cAccent : cluster > 0.05 ? cMid : cMuted;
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

    // 4. Soft Glowing Concentric Saturn-Style Ribbon Rings & Orbiting Satellite
    const satelliteOrbitRadius = radius * 1.38;
    const ringConfigs = [
      { inner: radius * 1.18, outer: radius * 1.24, opacity: 0.22, color: 0x81df3c },
      { inner: radius * 1.27, outer: radius * 1.35, opacity: 0.28, color: 0xabee77 },
      { inner: radius * 1.38, outer: radius * 1.45, opacity: 0.18, color: 0x61c51d },
      { inner: radius * 1.49, outer: radius * 1.56, opacity: 0.12, color: 0x81df3c },
      { inner: radius * 1.60, outer: radius * 1.66, opacity: 0.08, color: 0xabee77 },
    ];
    const ringTiltX = Math.PI / 2.35;
    const ringTiltY = -0.38;

    const ringMeshes: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rMesh = new THREE.Mesh(
        new THREE.RingGeometry(cfg.inner, cfg.outer, 128),
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: cfg.opacity,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      rMesh.rotation.x = ringTiltX;
      rMesh.rotation.y = ringTiltY;
      globeGroup.add(rMesh);
      ringMeshes.push(rMesh);
    });
    const ring1 = ringMeshes[0];
    const ring2 = ringMeshes[2];

    const satelliteOrbitPlane = new THREE.Group();
    satelliteOrbitPlane.rotation.x = ringTiltX;
    satelliteOrbitPlane.rotation.y = ringTiltY;
    globeGroup.add(satelliteOrbitPlane);

    const satellitePivot = new THREE.Group();
    satelliteOrbitPlane.add(satellitePivot);

    const { group: satellite, beaconMat: satelliteBeaconMat } = createSatellite(isWhiteTheme);
    satellite.scale.setScalar(0.75);
    satellite.position.set(satelliteOrbitRadius, 0, 0);
    satellitePivot.add(satellite);

    // Trailing orbital wake arc right behind the satellite
    const wakeMat = new THREE.MeshBasicMaterial({
      color: isWhiteTheme ? 0x499d13 : 0xabee77,
      transparent: true,
      opacity: 0.55,
    });
    const satelliteWake = new THREE.Mesh(
      new THREE.TorusGeometry(satelliteOrbitRadius, 0.011, 8, 32, Math.PI * 0.18),
      wakeMat
    );
    satelliteWake.rotation.z = -Math.PI * 0.18;
    satellitePivot.add(satelliteWake);

    // 5. Global Marketing City Nodes + Animated Connection Arcs
    const cityVecs = CITIES.map((c) => latLonToVec3(c.lat, c.lon, radius * 1.018));
    cityVecs.forEach((pos) => {
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 12),
        new THREE.MeshBasicMaterial({ color: isWhiteTheme ? 0x499d13 : 0xabee77 })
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
          new THREE.LineBasicMaterial({ color: isWhiteTheme ? 0x499d13 : 0xabee77, transparent: true, opacity: 0.48 })
        )
      );

      const packet = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 10, 10),
        new THREE.MeshBasicMaterial({ color: isWhiteTheme ? 0x132c07 : 0xf2fde8 })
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
      const desktop = w >= 1024;
      globeGroup.position.set(desktop ? 1.65 : 0, desktop ? 0.08 : -0.12, 0);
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
      satellitePivot.rotation.z = t * 0.42;
      satellite.rotation.x = Math.sin(t * 1.2) * 0.08;
      satelliteBeaconMat.opacity = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 5.0));

      // Rolling light orbiting smoothly around the planet
      rollingLight.position.set(
        Math.cos(t * 0.65) * (radius * 1.9),
        Math.sin(t * 0.4) * (radius * 0.75),
        Math.sin(t * 0.65) * (radius * 1.9)
      );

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
        opacity: 0.95,
      }}
    />
  );
};

export default HeroEarthCanvas;
