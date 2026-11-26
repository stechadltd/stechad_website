import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { getWebGLProfile } from '../utils/webglSupport';

interface SpatialBackdrop3DProps {
  pathname: string;
}

type RouteTheme = 'home' | 'services' | 'sectors' | 'cases' | 'about' | 'contact';

interface ThemePose {
  phaseOffset: number;
  camX: number;
  camY: number;
  camZ: number;
  rigYaw: number;
  rigPitch: number;
  rigRoll: number;
  lookX: number;
  lookY: number;
  ringTilt: number;
  spineSpread: number;
}

const THEME_POSES: Record<RouteTheme, ThemePose> = {
  home: {
    phaseOffset: 0.0,
    camX: 0.0,
    camY: 0.0,
    camZ: 9.4,
    rigYaw: 0.0,
    rigPitch: 0.0,
    rigRoll: 0.0,
    lookX: 0.0,
    lookY: 0.0,
    ringTilt: 0.0,
    spineSpread: 1.0,
  },
  services: {
    phaseOffset: 0.72,
    camX: 1.05,
    camY: 0.36,
    camZ: 8.6,
    rigYaw: 0.38,
    rigPitch: 0.09,
    rigRoll: -0.06,
    lookX: 0.24,
    lookY: 0.12,
    ringTilt: 0.28,
    spineSpread: 0.88,
  },
  sectors: {
    phaseOffset: 1.45,
    camX: -1.0,
    camY: -0.28,
    camZ: 8.9,
    rigYaw: -0.42,
    rigPitch: -0.08,
    rigRoll: 0.07,
    lookX: -0.22,
    lookY: -0.1,
    ringTilt: -0.32,
    spineSpread: 1.12,
  },
  cases: {
    phaseOffset: 2.15,
    camX: 0.62,
    camY: 0.52,
    camZ: 8.35,
    rigYaw: 0.65,
    rigPitch: 0.14,
    rigRoll: -0.08,
    lookX: 0.14,
    lookY: 0.16,
    ringTilt: 0.44,
    spineSpread: 0.93,
  },
  about: {
    phaseOffset: 2.8,
    camX: -0.72,
    camY: 0.24,
    camZ: 9.15,
    rigYaw: -0.26,
    rigPitch: 0.1,
    rigRoll: 0.05,
    lookX: -0.12,
    lookY: 0.08,
    ringTilt: -0.2,
    spineSpread: 1.05,
  },
  contact: {
    phaseOffset: 3.4,
    camX: 0.4,
    camY: -0.34,
    camZ: 8.8,
    rigYaw: 0.2,
    rigPitch: -0.11,
    rigRoll: 0.04,
    lookX: 0.1,
    lookY: -0.1,
    ringTilt: 0.18,
    spineSpread: 0.96,
  },
};

function resolveTheme(pathname: string): RouteTheme {
  if (pathname === '/') return 'home';
  if (
    pathname.startsWith('/services') ||
    /^\/(it-staffing-out-staffing|cybersecurity-services|cloud-computing|desktop-support|technical-support|project-management|network-engineering|backup-and-recovery|it-procurement|it-consulting|euc|emerging-technologies|data-center-experienced-engineers|cable-and-configuration-of-network-devices)/.test(
      pathname
    )
  ) {
    return 'services';
  }
  if (
    pathname.startsWith('/it-sectors') ||
    /\/(financial-services|telecoms|oil_gas|government_public|healthcare|professional|education|charities_non_profit|retail_e-commerce)/.test(
      pathname
    )
  ) {
    return 'sectors';
  }
  if (pathname.startsWith('/case-studies') || pathname.startsWith('/case-')) return 'cases';
  if (
    pathname.startsWith('/about') ||
    pathname.startsWith('/projects') ||
    pathname.startsWith('/careers') ||
    pathname.startsWith('/join-us') ||
    pathname.startsWith('/open-positions')
  ) {
    return 'about';
  }
  return 'contact';
}

export const SpatialBackdrop3D: React.FC<SpatialBackdrop3DProps> = ({ pathname }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<string>(pathname);
  pathRef.current = pathname;
  const themeRef = useRef<RouteTheme>(resolveTheme(pathname));
  themeRef.current = resolveTheme(pathname);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const { supported, isSoftwareGl, isMobile } = getWebGLProfile();
    if (!supported) {
      setWebglOk(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'default' : 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const maxDpr = isSoftwareGl ? 1 : isMobile ? 1.25 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglOk(false);
    };
    const onContextRestored = () => {
      setWebglOk(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0, 9.5);

    const disposables: { dispose: () => void }[] = [];

    // Lighting for subtle metallic crimson & platinum 3D assemblies
    const hemi = new THREE.HemisphereLight(0xffffff, 0x8c0000, 1.15);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(5, 7, 8);
    const rimLight = new THREE.DirectionalLight(0xc8102e, 1.6);
    rimLight.position.set(-6, -4, 4);
    scene.add(hemi, keyLight, rimLight);

    // Master world rig scrolled & banked smoothly
    const worldRig = new THREE.Group();
    scene.add(worldRig);

    // 1. Orbital Network Rings (outer architectural telemetry frame)
    const ringsGroup = new THREE.Group();
    worldRig.add(ringsGroup);

    const ringSpecs = [
      { r: 3.7, tube: 0.018, color: 0x8c0000, opacity: 0.48, rx: 0.55, ry: 0.2 },
      { r: 4.5, tube: 0.014, color: 0xc8102e, opacity: 0.38, rx: -0.45, ry: 0.7 },
      { r: 5.2, tube: 0.011, color: 0x64748b, opacity: 0.36, rx: 0.9, ry: -0.35 },
    ];

    const torusMeshes: THREE.Mesh[] = [];
    ringSpecs.forEach((spec) => {
      const geo = new THREE.TorusGeometry(spec.r, spec.tube, 10, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(spec.rx, spec.ry, 0);
      ringsGroup.add(mesh);
      torusMeshes.push(mesh);
      disposables.push(geo, mat);
    });

    // 2. Modular Scroll-Assembling Helical Blade Spine (left/right margin depth)
    const spineGroup = new THREE.Group();
    worldRig.add(spineGroup);

    const bladeGeo = new THREE.BoxGeometry(1.05, 0.16, 0.62);
    const bladeEdgeGeo = new THREE.EdgesGeometry(bladeGeo);
    const bladeBodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.45,
      roughness: 0.26,
      transparent: true,
      opacity: 0.56,
    });
    const bladeEdgeMat = new THREE.LineBasicMaterial({
      color: 0x8c0000,
      transparent: true,
      opacity: 0.68,
    });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: 0x8c0000,
      metalness: 0.52,
      roughness: 0.28,
      transparent: true,
      opacity: 0.48,
    });
    disposables.push(bladeGeo, bladeEdgeGeo, bladeBodyMat, bladeEdgeMat, crimsonAccentMat);

    interface BladeItem {
      group: THREE.Group;
      side: number;
      baseY: number;
      baseAngle: number;
      radius: number;
    }

    const blades: BladeItem[] = [];
    const bladeCount = isSoftwareGl ? 10 : 14;
    for (let i = 0; i < bladeCount; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(bladeGeo, i % 3 === 0 ? crimsonAccentMat : bladeBodyMat);
      const edges = new THREE.LineSegments(bladeEdgeGeo, bladeEdgeMat);
      g.add(body, edges);

      const side = i % 2 === 0 ? 1 : -1;
      const t = i / (bladeCount - 1);
      const baseY = (0.5 - t) * 8.5;
      const radius = 3.55 + (i % 3) * 0.62;
      const baseAngle = i * 0.72;

      g.position.set(side * radius, baseY, -1.4 - (i % 4) * 0.65);
      spineGroup.add(g);
      blades.push({ group: g, side, baseY, baseAngle, radius });
    }

    // 3. Wireframe Infrastructure Polyhedra (floating depth nodes)
    const polyGroup = new THREE.Group();
    worldRig.add(polyGroup);

    const icoGeo = new THREE.IcosahedronGeometry(0.46, 0);
    const icoWireGeo = new THREE.WireframeGeometry(icoGeo);
    const octGeo = new THREE.OctahedronGeometry(0.38, 0);
    const octWireGeo = new THREE.WireframeGeometry(octGeo);
    const wireMatCrimson = new THREE.LineBasicMaterial({
      color: 0x8c0000,
      transparent: true,
      opacity: 0.56,
    });
    const wireMatRose = new THREE.LineBasicMaterial({
      color: 0xc8102e,
      transparent: true,
      opacity: 0.46,
    });
    disposables.push(icoGeo, icoWireGeo, octGeo, octWireGeo, wireMatCrimson, wireMatRose);

    interface PolyNode {
      obj: THREE.LineSegments;
      baseX: number;
      baseY: number;
      baseZ: number;
      speed: number;
    }

    const polys: PolyNode[] = [];
    const polyCoords: [number, number, number][] = [
      [-4.2, 2.5, -1.6],
      [4.3, 1.9, -2.0],
      [-4.6, -0.8, -1.1],
      [4.5, -1.6, -2.3],
      [-3.6, -3.2, -1.7],
      [3.9, -3.5, -1.3],
    ];
    polyCoords.forEach(([x, y, z], idx) => {
      const mesh = new THREE.LineSegments(
        idx % 2 === 0 ? icoWireGeo : octWireGeo,
        idx % 2 === 0 ? wireMatCrimson : wireMatRose
      );
      mesh.position.set(x, y, z);
      polyGroup.add(mesh);
      polys.push({ obj: mesh, baseX: x, baseY: y, baseZ: z, speed: 0.35 + idx * 0.08 });
    });

    // 4. Connected Spatial Data Constellation Lines & Particles
    const particleCount = isSoftwareGl ? 70 : 140;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const colA = new THREE.Color(0x8c0000);
    const colB = new THREE.Color(0xc8102e);
    const colC = new THREE.Color(0x64748b);

    for (let i = 0; i < particleCount; i++) {
      // Keep particles framed mainly around left/right peripheral corridors & depth
      const side = i % 2 === 0 ? 1 : -1;
      const spreadX = side * (2.2 + Math.random() * 4.4);
      const spreadY = (Math.random() - 0.5) * 10.5;
      const spreadZ = -0.5 - Math.random() * 5.2;
      pPositions[i * 3] = spreadX;
      pPositions[i * 3 + 1] = spreadY;
      pPositions[i * 3 + 2] = spreadZ;

      const c = i % 3 === 0 ? colA : i % 3 === 1 ? colB : colC;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const cloud = new THREE.Points(pGeo, pMat);
    worldRig.add(cloud);
    disposables.push(pGeo, pMat);

    // Scroll + Pointer tracking
    let targetScroll = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;

    const updateScrollTarget = () => {
      const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.max(0, Math.min(1, window.scrollY / docHeight));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerY = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    updateScrollTarget();

    let aspectSpread = 1;
    let zoomAspectPad = 0;

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Pull spatial spread inward slightly on portrait mobile viewports so artifacts remain framed cleanly
      aspectSpread = camera.aspect < 1 ? Math.max(0.42, camera.aspect * 0.88) : 1;
      zoomAspectPad = camera.aspect < 1 ? (1 - camera.aspect) * 3.8 : 0;
      cloud.scale.x = aspectSpread;
      ringsGroup.scale.setScalar(camera.aspect < 1 ? Math.max(0.56, camera.aspect * 1.05) : 1);
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    // Persistent 3D pose state smoothly interpolated across route navigations
    let prevTheme: RouteTheme = themeRef.current;
    let prevPath: string = pathRef.current;
    let routePulse = 0;
    const currentPose: ThemePose = { ...THEME_POSES[prevTheme] };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      updateScrollTarget();
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 5.5, dt);
      smoothPtrX = THREE.MathUtils.damp(smoothPtrX, pointerX, 4.0, dt);
      smoothPtrY = THREE.MathUtils.damp(smoothPtrY, pointerY, 4.0, dt);

      const activeTheme = themeRef.current;
      const activePath = pathRef.current;
      if (activeTheme !== prevTheme) {
        prevTheme = activeTheme;
        prevPath = activePath;
        if (!reduceMotion) routePulse = 1.0;
      } else if (activePath !== prevPath) {
        prevPath = activePath;
        if (!reduceMotion) routePulse = Math.max(routePulse, 0.35);
      }

      const targetPose = THEME_POSES[activeTheme];
      if (reduceMotion) {
        Object.assign(currentPose, targetPose);
        routePulse = 0;
      } else {
        const poseLambda = 3.2;
        currentPose.phaseOffset = THREE.MathUtils.damp(currentPose.phaseOffset, targetPose.phaseOffset, poseLambda, dt);
        currentPose.camX = THREE.MathUtils.damp(currentPose.camX, targetPose.camX, poseLambda, dt);
        currentPose.camY = THREE.MathUtils.damp(currentPose.camY, targetPose.camY, poseLambda, dt);
        currentPose.camZ = THREE.MathUtils.damp(currentPose.camZ, targetPose.camZ, poseLambda, dt);
        currentPose.rigYaw = THREE.MathUtils.damp(currentPose.rigYaw, targetPose.rigYaw, poseLambda, dt);
        currentPose.rigPitch = THREE.MathUtils.damp(currentPose.rigPitch, targetPose.rigPitch, poseLambda, dt);
        currentPose.rigRoll = THREE.MathUtils.damp(currentPose.rigRoll, targetPose.rigRoll, poseLambda, dt);
        currentPose.lookX = THREE.MathUtils.damp(currentPose.lookX, targetPose.lookX, poseLambda, dt);
        currentPose.lookY = THREE.MathUtils.damp(currentPose.lookY, targetPose.lookY, poseLambda, dt);
        currentPose.ringTilt = THREE.MathUtils.damp(currentPose.ringTilt, targetPose.ringTilt, poseLambda, dt);
        currentPose.spineSpread = THREE.MathUtils.damp(currentPose.spineSpread, targetPose.spineSpread, poseLambda, dt);
        routePulse = THREE.MathUtils.damp(routePulse, 0, 2.8, dt);
      }

      const transitionArc = Math.sin(routePulse * Math.PI);
      const phase = smoothScroll * Math.PI * 2 + currentPose.phaseOffset;
      const elapsed = reduceMotion ? 0 : now * 0.00035;

      // World rig smoothly shifts orientation between page categories
      worldRig.rotation.set(
        currentPose.rigPitch + transitionArc * 0.06,
        currentPose.rigYaw,
        currentPose.rigRoll
      );

      // Camera continuous 3D scroll + route transition choreography
      const camX = currentPose.camX * aspectSpread + Math.sin(phase * 0.7) * 0.72 * aspectSpread + smoothPtrX * 0.42;
      const camY = currentPose.camY + (0.5 - smoothScroll) * 1.45 + smoothPtrY * 0.28;
      const camZ = currentPose.camZ + zoomAspectPad - Math.sin(smoothScroll * Math.PI) * 1.45 + transitionArc * 0.65;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(
        currentPose.lookX * aspectSpread + smoothPtrX * 0.15,
        currentPose.lookY + (0.5 - smoothScroll) * 0.4,
        -1.0
      );

      // Orbital rings respond cleanly to scroll velocity & route preset tilt
      for (let i = 0; i < torusMeshes.length; i++) {
        const m = torusMeshes[i];
        const dir = i % 2 === 0 ? 1 : -1;
        m.rotation.x = ringSpecs[i].rx + currentPose.ringTilt * (i % 2 === 0 ? 0.55 : -0.45);
        m.rotation.z = smoothScroll * Math.PI * 0.9 * dir + elapsed * (0.28 + i * 0.1) * dir;
        m.rotation.y = ringSpecs[i].ry + Math.sin(phase * 0.5 + i) * 0.35;
      }

      // Helical infrastructure blades assemble, twist & translate vertically with scroll + route spread
      const assemblyFactor = Math.sin(smoothScroll * Math.PI);
      for (let i = 0; i < blades.length; i++) {
        const b = blades[i];
        const twist = b.baseAngle + smoothScroll * Math.PI * 1.65 + currentPose.phaseOffset * 0.45 + elapsed * 0.4;
        const spreadRadius = (b.radius * currentPose.spineSpread - assemblyFactor * 0.65) * aspectSpread;
        b.group.position.x = b.side * spreadRadius + Math.cos(twist) * 0.38 * aspectSpread;
        b.group.position.y = b.baseY + (smoothScroll - 0.5) * -2.2 + Math.sin(elapsed * 1.6 + i) * 0.12;
        b.group.position.z = -1.8 + Math.sin(twist) * 0.9;
        b.group.rotation.y = twist * 0.55;
        b.group.rotation.x = Math.sin(phase + i * 0.3) * 0.25;
        b.group.rotation.z = Math.cos(phase * 0.5 + i * 0.2) * 0.14;
      }

      // Wireframe polyhedra counter-rotate in outer spatial corridors
      for (let i = 0; i < polys.length; i++) {
        const p = polys[i];
        p.obj.position.x = p.baseX * aspectSpread;
        p.obj.position.y = p.baseY + (smoothScroll - 0.5) * 2.8;
        p.obj.rotation.x = smoothScroll * 3.1 * p.speed + currentPose.phaseOffset * 0.5 + elapsed * p.speed;
        p.obj.rotation.y = smoothScroll * 2.4 * p.speed + currentPose.rigYaw * 0.8 + elapsed * p.speed * 1.3;
      }

      cloud.rotation.y = smoothScroll * 0.55 + currentPose.phaseOffset * 0.18 + elapsed * 0.12;
      cloud.position.y = (smoothScroll - 0.5) * 1.4;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        frameId = window.setTimeout(() => {
          if (!disposed) requestAnimationFrame(tick);
        }, 70);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglOk) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 20%, rgba(140,0,0,0.12), transparent 40%), radial-gradient(circle at 85% 75%, rgba(200,16,46,0.12), transparent 42%)',
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    />
  );
};
