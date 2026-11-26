import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Globe, Server, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { getWebGLProfile } from '../utils/webglSupport';

export interface StechadGlobe3DProps {
  mode: 'hero-backdrop' | 'showcase';
  scrollProgress?: number;
  className?: string;
}

interface CityMeta {
  name: string;
  lat: number;
  lon: number;
  region: string;
  hubType: 'HQ Hub' | 'Regional Hub' | 'Delivery Node';
  sla: string;
}

const CITIES: CityMeta[] = [
  { name: 'London', lat: 51.5, lon: -0.1, region: 'United Kingdom, Europe', hubType: 'HQ Hub', sla: '71-75 Shelton St · 2h / 4h / NBD SLA' },
  { name: 'Abuja', lat: 9.07, lon: 7.4, region: 'Nigeria, Africa', hubType: 'Regional Hub', sla: '135, 6th Ave, Gwarinpa · 100+ Engineers' },
  { name: 'Paris', lat: 48.9, lon: 2.3, region: 'France, Europe', hubType: 'Delivery Node', sla: 'Onsite EUC & M365 Governance' },
  { name: 'Berlin', lat: 52.5, lon: 13.4, region: 'Germany, Europe', hubType: 'Delivery Node', sla: 'Break-Fix & Desktop Support' },
  { name: 'Cairo', lat: 30.0, lon: 31.2, region: 'Egypt, Africa', hubType: 'Delivery Node', sla: 'North Africa Network Dispatch' },
  { name: 'Nairobi', lat: -1.3, lon: 36.8, region: 'Kenya, Africa', hubType: 'Delivery Node', sla: 'East Africa Field Engineering' },
  { name: 'Washington DC', lat: 38.9, lon: -77.0, region: 'United States, North America', hubType: 'Delivery Node', sla: 'Transatlantic Client Coordination' },
  { name: 'Brasília', lat: -15.8, lon: -47.9, region: 'Brazil, South America', hubType: 'Delivery Node', sla: 'LATAM Partner Node' },
  { name: 'Tokyo', lat: 35.7, lon: 139.7, region: 'Japan, Asia', hubType: 'Delivery Node', sla: 'APAC Follow-the-Sun Support' },
  { name: 'Canberra', lat: -35.3, lon: 149.1, region: 'Australia, Oceania', hubType: 'Delivery Node', sla: 'Oceania Partner Node' },
];

const ROUTES: [string, string[]][] = [
  ['London', ['Abuja', 'Paris', 'Berlin', 'Cairo', 'Washington DC', 'Tokyo']],
  ['Abuja', ['Nairobi', 'Cairo', 'Brasília', 'Paris', 'Berlin', 'Canberra']],
];

const AFRICA_POLY: [number, number][] = [
  [-17, 21], [-13, 28], [-6, 35.8], [10, 37], [11, 33], [20, 31], [32, 31.5], [34, 28],
  [38, 18], [43, 12], [51, 12], [48, 5], [40, -3], [40, -15], [35, -24], [32, -29],
  [27, -34], [19, -35], [15, -27], [12, -17], [13, -8], [9, -1], [9, 4], [4, 6],
  [-8, 4.5], [-13, 8], [-17, 14.5],
];

const EUROPE_POLY: [number, number][] = [
  [-10, 36], [-9, 43], [-2, 43.5], [-5, 48], [2, 51], [5, 54], [8, 57], [11, 59],
  [5, 62], [15, 69], [28, 71], [40, 67], [40, 55], [38, 47], [28, 42], [26, 40],
  [22, 36.5], [15, 38], [12, 44], [8, 44], [3, 42], [-1, 37], [-6, 36],
];

const UK_POLY: [number, number][] = [
  [-5, 50], [1.5, 51], [1.8, 53], [-2, 57.5], [-5, 58.5], [-6, 55], [-3, 54], [-5, 52],
];

const LAND_POLYS: [number, number][][] = [
  [[-168, 66], [-156, 71], [-125, 70], [-95, 72], [-85, 70], [-82, 63], [-93, 58], [-82, 52], [-78, 57], [-77, 62], [-65, 60], [-61, 56], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 30], [-97, 26], [-97, 21], [-90, 21], [-87, 21], [-88, 16], [-83, 15], [-83, 10], [-79, 9], [-77, 8], [-80, 7], [-85, 10], [-92, 14], [-105, 19], [-109, 24], [-113, 31], [-117, 32], [-121, 35], [-124, 40], [-124, 48], [-130, 55], [-140, 60], [-150, 60], [-158, 57], [-165, 60]],
  [[-73, 78], [-60, 82], [-30, 83], [-20, 80], [-20, 70], [-30, 68], [-43, 60], [-50, 64], [-55, 70], [-68, 76]],
  [[-77, 8], [-72, 12], [-62, 11], [-52, 5], [-50, 0], [-44, -2], [-35, -6], [-35, -9], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -40], [-65, -45], [-68, -52], [-70, -55], [-74, -52], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0], [-77, 4]],
  [[28, 42], [36, 37], [35, 32], [35, 29], [39, 21], [43, 13], [45, 12], [52, 16], [59, 22], [56, 26], [51, 24], [48, 29], [50, 30], [57, 27], [62, 25], [67, 24], [73, 20], [77, 8], [80, 13], [80, 16], [87, 21], [92, 22], [94, 16], [98, 16], [98, 8], [101, 3], [104, 1], [103, 10], [106, 10], [109, 13], [107, 21], [111, 22], [117, 24], [121, 30], [122, 37], [118, 39], [122, 41], [126, 38], [129, 35], [130, 43], [141, 52], [143, 59], [156, 61], [163, 60], [170, 65], [180, 68], [180, 71], [160, 70], [140, 72], [113, 74], [100, 77], [80, 73], [68, 70], [60, 69], [40, 67], [40, 55], [38, 47]],
  [[130, 31], [135, 34], [140, 35], [142, 40], [145, 44], [142, 45], [140, 41], [137, 37], [132, 35]],
  [[95, 5], [98, 4], [104, -2], [106, -6], [102, -4], [96, 2]],
  [[109, 2], [117, 7], [119, 1], [116, -4], [110, -3]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  [[131, -1], [141, -3], [150, -10], [141, -9], [135, -4]],
  [[114, -22], [122, -18], [130, -12], [136, -12], [137, -16], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [135, -34], [130, -32], [115, -34]],
  [[172, -34], [178, -38], [174, -41], [168, -46], [167, -45], [172, -41]],
  [[-180, -90], [180, -90], [180, -72], [-180, -72]],
  [[-24, 65], [-14, 66], [-14, 64], [-22, 63]],
  [[-10, 52], [-6, 52], [-6, 55], [-10, 54]],
];

const DEG = Math.PI / 180;
const GLOBE_R = 1;

function latLonToVec3(lat: number, lon: number, r = GLOBE_R, target = new THREE.Vector3()): THREE.Vector3 {
  const a = lat * DEG;
  const o = lon * DEG;
  return target.set(r * Math.cos(a) * Math.sin(o), r * Math.sin(a), r * Math.cos(a) * Math.cos(o));
}

function pointInPoly(pt: [number, number], poly: [number, number][]): boolean {
  const [x, y] = pt;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function pointInAnyLand(pt: [number, number]): boolean {
  for (let i = 0; i < LAND_POLYS.length; i++) {
    if (pointInPoly(pt, LAND_POLYS[i])) return true;
  }
  return false;
}

export const StechadGlobe3D: React.FC<StechadGlobe3DProps> = ({ mode, scrollProgress = 0, className = '' }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelLayerRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  const isHeroMode = mode === 'hero-backdrop';
  const [shouldMountGl, setShouldMountGl] = useState(isHeroMode);
  const [webglOk, setWebglOk] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [activeCity, setActiveCity] = useState<CityMeta | null>(null);
  const [rackOnline, setRackOnline] = useState(false);
  const inViewRef = useRef(true);

  const selectCityFnRef = useRef<((cityName: string | null) => void) | null>(null);

  useEffect(() => {
    const target = hostRef.current || mountRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setShouldMountGl(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !shouldMountGl) {
          setShouldMountGl(true);
        }
      },
      { rootMargin: isHeroMode ? '120px' : '420px' }
    );
    obs.observe(target);
    return () => obs.disconnect();
  }, [isHeroMode, shouldMountGl]);

  useEffect(() => {
    if (!shouldMountGl) return;

    const { supported, isSoftwareGl, isMobile } = getWebGLProfile();
    if (!supported) {
      setWebglOk(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isHero = mode === 'hero-backdrop';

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    const maxDpr = isSoftwareGl ? 1 : isMobile ? 1.4 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = isHero ? 'auto' : 'none';
    if (!isHero) {
      renderer.domElement.style.cursor = 'grab';
    }
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglOk(false);
    };
    const handleContextRestored = () => {
      setWebglOk(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);

    const disposables: { dispose: () => void }[] = [];

    // Studio environment reflection only needed for showcase metallic server racks
    if (!isHero) {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();
      disposables.push(envTexture);
    }

    const tilt = new THREE.Group();
    const spin = new THREE.Group();
    scene.add(tilt);
    tilt.add(spin);
    tilt.rotation.x = 0.36;
    spin.rotation.y = -12 * DEG;

    const sphereSegs = isMobile || isSoftwareGl ? 40 : 64;

    // 1. Deep Stechad Garnet Sphere Occluder
    const occGeo = new THREE.SphereGeometry(GLOBE_R * 0.994, sphereSegs, sphereSegs);
    const occMat = new THREE.MeshBasicMaterial({ color: isHero ? 0x520006 : 0x1a0408 });
    spin.add(new THREE.Mesh(occGeo, occMat));
    disposables.push(occGeo, occMat);

    // 2. Crimson & White Fresnel Atmosphere Glow
    const glowGeo = new THREE.SphereGeometry(GLOBE_R * 1.22, sphereSegs, sphereSegs);
    const glowMat = new THREE.ShaderMaterial({
      vertexShader:
        'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: isHero
        ? 'varying vec3 n;void main(){float i=pow(max(0.62-dot(n,vec3(0.0,0.0,1.0)),0.0),3.0);gl_FragColor=vec4(1.0,0.88,0.90,1.0)*i*1.15;}'
        : 'varying vec3 n;void main(){float i=pow(max(0.62-dot(n,vec3(0.0,0.0,1.0)),0.0),3.0);gl_FragColor=vec4(0.88,0.12,0.22,1.0)*i*1.55;}',
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(glowGeo, glowMat));
    disposables.push(glowGeo, glowMat);

    // 3. Graticule Meridians & Parallels (Crimson-White)
    const gratMat = new THREE.LineBasicMaterial({
      color: isHero ? 0xffb3be : 0x7f1d2c,
      transparent: true,
      opacity: isHero ? 0.22 : 0.34,
    });
    disposables.push(gratMat);

    for (let la = -60; la <= 60; la += 30) {
      const pts: THREE.Vector3[] = [];
      for (let lo = 0; lo <= 360; lo += 6) pts.push(latLonToVec3(la, lo, GLOBE_R * 1.001));
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      spin.add(new THREE.Line(g, gratMat));
      disposables.push(g);
    }
    for (let lo = 0; lo < 360; lo += 30) {
      const pts: THREE.Vector3[] = [];
      for (let la = -90; la <= 90; la += 6) pts.push(latLonToVec3(la, lo, GLOBE_R * 1.001));
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      spin.add(new THREE.Line(g, gratMat));
      disposables.push(g);
    }

    // 4. Fibonacci Dot Globe Re-colored to Stechad Crimson & White
    const N = isMobile || isSoftwareGl ? 8500 : 16000;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const cCorridor = new THREE.Color(0xffffff); // Crisp White for Europe, UK & Africa
    const cLand = new THREE.Color(isHero ? 0xff9aa6 : 0xb91c34); // Crimson for Rest of World
    const cOcean = new THREE.Color(isHero ? 0x6b0008 : 0x2b070d); // Deep Garnet Ocean
    const tmpVec = new THREE.Vector3();

    for (let i = 0; i < N; i++) {
      const y = 1 - (2 * (i + 0.5)) / N;
      const rr = Math.sqrt(1 - y * y);
      const th = goldenAngle * i;
      const lat = Math.asin(y) / DEG;
      const lon = Math.atan2(Math.sin(th) * rr, Math.cos(th) * rr) / DEG;
      latLonToVec3(lat, lon, GLOBE_R * 1.002, tmpVec);
      pos[i * 3] = tmpVec.x;
      pos[i * 3 + 1] = tmpVec.y;
      pos[i * 3 + 2] = tmpVec.z;

      const hot =
        pointInPoly([lon, lat], AFRICA_POLY) ||
        pointInPoly([lon, lat], EUROPE_POLY) ||
        pointInPoly([lon, lat], UK_POLY);
      const c = hot ? cCorridor : pointInAnyLand([lon, lat]) ? cLand : cOcean;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    dotGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const dotMat = new THREE.PointsMaterial({
      size: 0.009,
      vertexColors: true,
      transparent: true,
      opacity: isHero ? 0.85 : 0.96,
      depthWrite: false,
    });
    spin.add(new THREE.Points(dotGeo, dotMat));
    disposables.push(dotGeo, dotMat);

    // 5. City Beacons, Hit Proxies & Pulse Rings
    const cityMap = new Map<string, CityMeta>();
    CITIES.forEach((c) => cityMap.set(c.name, c));

    const hubColor = (name: string) => (name === 'London' ? 0xffffff : name === 'Abuja' ? 0xfbbf24 : 0xfda4af);
    const hits: THREE.Mesh[] = [];
    const hitGeo = new THREE.SphereGeometry(0.032, 8, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    disposables.push(hitGeo, hitMat);

    const rings: THREE.Mesh[] = [];
    const ringGeo = new THREE.RingGeometry(0.03, 0.035, 48);
    disposables.push(ringGeo);

    CITIES.forEach((c) => {
      const isHub = c.name === 'London' || c.name === 'Abuja';
      const p3 = latLonToVec3(c.lat, c.lon, GLOBE_R * 1.005);
      const mGeo = new THREE.SphereGeometry(isHub ? 0.022 : 0.012, 12, 12);
      const mMat = new THREE.MeshBasicMaterial({ color: hubColor(c.name) });
      const mesh = new THREE.Mesh(mGeo, mMat);
      mesh.position.copy(p3);
      spin.add(mesh);
      disposables.push(mGeo, mMat);

      if (!isHero) {
        const hit = new THREE.Mesh(hitGeo, hitMat);
        hit.position.copy(p3);
        hit.userData.city = c.name;
        spin.add(hit);
        hits.push(hit);
      }

      if (isHub) {
        const rMat = new THREE.MeshBasicMaterial({
          color: hubColor(c.name),
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(ringGeo, rMat);
        ring.position.copy(p3);
        ring.lookAt(p3.clone().multiplyScalar(2));
        ring.userData.offset = Math.random();
        spin.add(ring);
        rings.push(ring);
        disposables.push(rMat);
      }
    });

    // 6. Network Arcs & Travelling Data Pulses
    const pulses: { curve: THREE.QuadraticBezierCurve3; geo: THREE.BufferGeometry; t: number; speed: number }[] = [];
    ROUTES.forEach(([originName, dests]) => {
      const origin = cityMap.get(originName);
      if (!origin) return;
      const a = latLonToVec3(origin.lat, origin.lon, GLOBE_R * 1.005);
      const color = originName === 'London' ? 0xffffff : 0xfbbf24;

      dests.forEach((destName) => {
        const dest = cityMap.get(destName);
        if (!dest) return;
        const b = latLonToVec3(dest.lat, dest.lon, GLOBE_R * 1.005);
        const ang = a.angleTo(b);
        const mid = a.clone().add(b).normalize().multiplyScalar(GLOBE_R * (1 + ang * 0.38));
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);

        const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
        const lineMat = new THREE.LineBasicMaterial({
          color,
          transparent: true,
          opacity: isHero ? 0.28 : 0.42,
          depthWrite: false,
        });
        spin.add(new THREE.Line(lineGeo, lineMat));
        disposables.push(lineGeo, lineMat);

        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
        const pMat = new THREE.PointsMaterial({
          size: 0.048,
          color,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const pts = new THREE.Points(pGeo, pMat);
        pts.frustumCulled = false;
        spin.add(pts);
        disposables.push(pGeo, pMat);

        pulses.push({
          curve,
          geo: pGeo,
          t: Math.random(),
          speed: 0.0035 + Math.random() * 0.0028,
        });
      });
    });

    // 7. Procedural 3-Rack Coupling Server Cluster (Showcase Mode)
    const hemi = new THREE.HemisphereLight(0xffe4e6, 0x3b0811, 0.95);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(2, 3, 4);
    scene.add(hemi, keyLight);

    const rackGroup = new THREE.Group();
    rackGroup.visible = false;
    spin.add(rackGroup);

    const rackParts: {
      obj: THREE.Object3D;
      home: THREE.Vector3;
      delay: number;
      angle: number;
      offset: THREE.Vector3;
    }[] = [];
    const rackLeds: THREE.Mesh[] = [];

    const unitMat = new THREE.MeshStandardMaterial({
      color: 0x2c0a12,
      metalness: 0.72,
      roughness: 0.28,
    });
    const frameMat = new THREE.LineBasicMaterial({ color: 0xfda4af });
    const RH = 0.125;
    const RW = 0.052;
    const RD = 0.052;
    const NU = 6;
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(RW, RH, RD));
    const unitGeo = new THREE.BoxGeometry(RW - 0.006, RH / NU - 0.004, RD - 0.006);
    const ledGeo = new THREE.PlaneGeometry(0.0042, 0.0042);
    disposables.push(unitMat, frameMat, frameGeo, unitGeo, ledGeo);

    const addRackPart = (obj: THREE.Object3D, home: THREE.Vector3, delay: number) => {
      obj.position.copy(home);
      rackGroup.add(obj);
      const angle = Math.random() * Math.PI * 2;
      rackParts.push({
        obj,
        home,
        delay,
        angle,
        offset: new THREE.Vector3(Math.cos(angle) * 0.3, 0.12 + Math.random() * 0.24, Math.sin(angle) * 0.3),
      });
    };

    if (!isHero) {
      for (let r = 0; r < 3; r++) {
        const rx = (r - 1) * 0.064;
        addRackPart(new THREE.LineSegments(frameGeo, frameMat), new THREE.Vector3(rx, RH / 2, 0), r * 0.1);
        for (let u = 0; u < NU; u++) {
          const unit = new THREE.Mesh(unitGeo, unitMat);
          for (let l = 0; l < 3; l++) {
            const ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
            const led = new THREE.Mesh(ledGeo, ledMat);
            led.position.set(-0.014 + l * 0.008, 0, (RD - 0.006) / 2 + 0.0006);
            unit.add(led);
            rackLeds.push(led);
            disposables.push(ledMat);
          }
          addRackPart(unit, new THREE.Vector3(rx, ((u + 0.5) * RH) / NU, 0), 0.12 + r * 0.1 + u * 0.065);
        }
      }
    }

    const baseHaloGeo = new THREE.CircleGeometry(0.145, 40);
    const baseHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const baseHalo = new THREE.Mesh(baseHaloGeo, baseHaloMat);
    baseHalo.rotation.x = -Math.PI / 2;
    baseHalo.position.y = 0.001;
    rackGroup.add(baseHalo);
    disposables.push(baseHaloGeo, baseHaloMat);

    // Floating Label DOM Nodes (Showcase Mode)
    const labelRefs: { el: HTMLDivElement; pos: THREE.Vector3 }[] = [];
    if (!isHero && labelLayerRef.current) {
      labelLayerRef.current.innerHTML = '';
      CITIES.forEach((c) => {
        const el = document.createElement('div');
        el.textContent = c.name;
        el.className =
          'pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-tight transition-opacity duration-200';
        const isLondon = c.name === 'London';
        const isAbuja = c.name === 'Abuja';
        el.style.background = 'rgba(24, 4, 7, 0.85)';
        el.style.border = `1px solid ${isLondon ? '#ffffff' : isAbuja ? '#fbbf24' : 'rgba(253, 164, 175, 0.5)'}`;
        el.style.color = isLondon ? '#ffffff' : isAbuja ? '#fbbf24' : '#ffe4e6';
        labelLayerRef.current?.appendChild(el);
        labelRefs.push({ el, pos: latLonToVec3(c.lat, c.lon, GLOBE_R * 1.045) });
      });
    }

    // Pre-allocated math helpers for zero-GC tick loop
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const _vWorld = new THREE.Vector3();
    const _vProj = new THREE.Vector3();
    const _n = new THREE.Vector3();
    const _f = new THREE.Vector3();
    const _xAxis = new THREE.Vector3();
    const _qSpinInv = new THREE.Quaternion();
    const _basis = new THREE.Matrix4();
    const _pulsePt = new THREE.Vector3();

    let selectedCity: string | null = null;
    let hoveredCity: string | null = null;
    let shownCity: string | null = null;
    let targetCity: string | null = null;
    let focusCity = false;
    let asm = 0;
    let asmTarget = 0;
    let baseZ = 3.8;
    let zoom = 1;
    let rackScale = 1;
    let dragging = false;
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastY = 0;
    let idleAt = 0;
    let lastShownOnline = false;

    const orientRack = (cityName: string) => {
      const city = cityMap.get(cityName);
      if (!city) return;
      latLonToVec3(city.lat, city.lon, 1, _n);
      spin.getWorldQuaternion(_qSpinInv).invert();
      _f.set(0, 0, 1).applyQuaternion(_qSpinInv);
      _f.addScaledVector(_n, -_f.dot(_n));
      if (_f.lengthSq() < 1e-4) _f.set(1, 0, 0);
      _f.normalize();
      rackGroup.position.copy(_n).multiplyScalar(GLOBE_R * 1.004);
      _xAxis.crossVectors(_n, _f).normalize();
      _basis.makeBasis(_xAxis, _n, _f);
      rackGroup.quaternion.setFromRotationMatrix(_basis);
    };

    const pickCity = (clientX: number, clientY: number): string | null => {
      if (isHero) return null;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointerNdc, camera);
      const intersects = raycaster.intersectObjects(hits);
      for (let i = 0; i < intersects.length; i++) {
        _vWorld.copy(intersects[i].object.position);
        spin.localToWorld(_vWorld);
        if (_vWorld.z > 0.1) {
          return (intersects[i].object.userData.city as string) || null;
        }
      }
      return null;
    };

    let lastHoverCheck = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (isHero) return;
      dragging = true;
      focusCity = false;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isHero) return;
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      dragging = false;
      idleAt = performance.now();
      renderer.domElement.style.cursor = hoveredCity ? 'pointer' : 'grab';
      if (moved < 6) {
        const picked = pickCity(e.clientX, e.clientY);
        selectedCity = picked;
        hoveredCity = picked;
        targetCity = picked;
        focusCity = !!picked;
        setActiveCity(picked ? cityMap.get(picked) || null : null);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isHero) return;
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        spin.rotation.y += dx * 0.006;
        tilt.rotation.x = Math.max(-0.8, Math.min(1.1, tilt.rotation.x + dy * 0.004));
        return;
      }
      const now = performance.now();
      if (now - lastHoverCheck < 45) return;
      lastHoverCheck = now;
      hoveredCity = pickCity(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hoveredCity ? 'pointer' : 'grab';
      targetCity = hoveredCity || selectedCity;
      if (!selectedCity) {
        setActiveCity(hoveredCity ? cityMap.get(hoveredCity) || null : null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    selectCityFnRef.current = (cityName: string | null) => {
      selectedCity = cityName;
      hoveredCity = cityName;
      targetCity = cityName;
      focusCity = !!cityName;
      setActiveCity(cityName ? cityMap.get(cityName) || null : null);
    };

    let width = 1;
    let height = 1;
    const handleResize = () => {
      if (!container) return;
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const need = 2.85 / Math.min(1, camera.aspect);
      baseZ = isHero ? Math.max(3.15, need * 1.05) : Math.max(3.45, need * 1.18);
      const offsetX = isHero ? (camera.aspect < 0.9 ? 0 : -0.35) : 0;
      camera.position.set(offsetX, 0, baseZ * zoom);
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!inViewRef.current) {
        frameId = window.setTimeout(() => {
          if (!disposed) requestAnimationFrame(tick);
        }, 180);
        return;
      }

      if (isHero) {
        const sp = scrollRef.current;
        if (!reduceMotion) {
          spin.rotation.y += dt * 0.16;
        }
        tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, 0.28 + sp * 0.65, 5, dt);
        tilt.rotation.z = THREE.MathUtils.damp(tilt.rotation.z, sp * 0.22, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, baseZ * (1 - sp * 0.28), 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, sp * -0.45, 5, dt);
      } else {
        if (!dragging && !reduceMotion && now - idleAt > 1400 && !selectedCity && !hoveredCity) {
          spin.rotation.y += dt * 0.16;
        }
        if (focusCity && selectedCity) {
          const city = cityMap.get(selectedCity);
          if (city) {
            const targetY = -city.lon * DEG;
            const diff = Math.atan2(Math.sin(targetY - spin.rotation.y), Math.cos(targetY - spin.rotation.y));
            spin.rotation.y += diff * Math.min(1, dt * 4.5);
            const targetTilt = Math.max(-0.7, Math.min(1.1, city.lat * DEG * 0.9 + 0.05));
            tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, targetTilt, 4.5, dt);
          }
        }
        zoom = THREE.MathUtils.damp(zoom, selectedCity ? 0.74 : 1, 4.5, dt);
        camera.position.z = baseZ * zoom;

        // Coupling Server Rack Assembly Animation
        if (targetCity !== shownCity) {
          asmTarget = 0;
          if (asm < 0.02) {
            shownCity = targetCity;
          }
        } else {
          asmTarget = shownCity ? 1 : 0;
        }
        asm = Math.max(0, Math.min(1, asm + (asmTarget ? 0.75 : -1.8) * dt));
        rackScale = THREE.MathUtils.damp(rackScale, selectedCity && shownCity === selectedCity ? 1.5 : 1, 6, dt);
        rackGroup.scale.setScalar(rackScale);
        rackGroup.visible = asm > 0.01 && !!shownCity;

        if (rackGroup.visible && shownCity) {
          orientRack(shownCity);
          for (let i = 0; i < rackParts.length; i++) {
            const p = rackParts[i];
            const q = Math.max(0, Math.min(1, asm * 2 - p.delay));
            const c1 = 1.70158;
            const c3 = c1 + 1;
            const e = 1 + c3 * Math.pow(q - 1, 3) + c1 * Math.pow(q - 1, 2);
            p.obj.visible = q > 0;
            p.obj.position.copy(p.home).addScaledVector(p.offset, 1 - e);
            p.obj.rotation.y = (1 - e) * p.angle;
          }
          baseHaloMat.opacity = 0.25 * asm;
          for (let i = 0; i < rackLeds.length; i++) {
            const on = asm > 0.85 && Math.sin(now / 170 + i * 1.9) > -0.3;
            const mat = rackLeds[i].material as THREE.MeshBasicMaterial;
            mat.color.setHex(on ? (i % 7 === 0 ? 0xfbbf24 : i % 3 === 0 ? 0xfda4af : 0xffffff) : 0x3b0d14);
          }
          const onlineNow = asm > 0.85;
          if (onlineNow !== lastShownOnline) {
            lastShownOnline = onlineNow;
            setRackOnline(onlineNow);
          }
        } else if (lastShownOnline) {
          lastShownOnline = false;
          setRackOnline(false);
        }
      }

      // Travelling Arc Pulses
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        if (!reduceMotion) {
          p.t = (p.t + p.speed) % 1.25;
        }
        const attr = p.geo.attributes.position as THREE.BufferAttribute;
        for (let k = 0; k < 4; k++) {
          const t = Math.max(0, Math.min(1, p.t - k * 0.025));
          p.curve.getPoint(t, _pulsePt);
          attr.setXYZ(k, _pulsePt.x, _pulsePt.y, _pulsePt.z);
        }
        attr.needsUpdate = true;
      }

      // Expanding Hub Rings
      for (let i = 0; i < rings.length; i++) {
        const r = rings[i];
        const s = ((now / 1800) + (r.userData.offset as number)) % 1;
        r.scale.setScalar(1 + s * 2.5);
        (r.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - s);
      }

      // Floating City Labels (Showcase Mode)
      if (!isHero && labelRefs.length > 0) {
        for (let i = 0; i < labelRefs.length; i++) {
          const l = labelRefs[i];
          _vWorld.copy(l.pos);
          spin.localToWorld(_vWorld);
          const front = _vWorld.z > 0.14;
          _vProj.copy(_vWorld).project(camera);
          l.el.style.opacity = front ? '1' : '0';
          l.el.style.transform = `translate(${((_vProj.x + 1) / 2) * width + 10}px, ${((1 - _vProj.y) / 2) * height - 14}px)`;
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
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
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, shouldMountGl]);

  if (!webglOk) {
    if (mode === 'hero-backdrop') {
      return (
        <div
          aria-hidden="true"
          className={`pointer-events-none select-none overflow-hidden bg-[radial-gradient(circle_at_72%_45%,rgba(255,255,255,0.14),transparent_52%)] ${className}`}
        />
      );
    }

    return (
      <div
        ref={hostRef}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B0409] via-[#5A0009] to-[#180407] text-white ${className}`}
      >
        <div className="max-w-lg px-6 py-12 text-center">
          <Globe className="mx-auto mb-4 h-12 w-12 text-white/90" />
          <h3 className="font-display text-2xl font-bold">Europe &amp; Africa Connected</h3>
          <p className="mt-2 text-sm text-white/80">
            London HQ (71-75 Shelton Street) ↔ Abuja Regional Hub (135, 6th Avenue, Gwarinpa) serving 65+ clients and
            2,000+ engineers across EMEA.
          </p>
        </div>
      </div>
    );
  }

  if (mode === 'hero-backdrop') {
    return (
      <div
        ref={(el) => {
          hostRef.current = el;
          mountRef.current = el;
        }}
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden ${className}`}
      />
    );
  }

  return (
    <div ref={hostRef} className={`relative overflow-hidden bg-[#180407] text-white ${className}`}>
      {/* WebGL Mount */}
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive crimson and white 3D globe connecting London and Abuja to Europe, Africa, and global engineering hubs"
        className="absolute inset-0 h-full w-full"
      />

      {/* Floating Labels Layer */}
      <div ref={labelLayerRef} className="pointer-events-none absolute inset-0 overflow-hidden" />

      {/* Top Centered Branded Corridor Heading */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center p-6 md:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wider text-rose-200/90 uppercase">
            Global Delivery Network · Interactive 3D Topology
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Europe &amp; Africa, Connected
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-rose-100/80">
            Drag to orbit the globe. Hover or select any hub to inspect live corridor routes and watch Stechad’s
            multi-rack infrastructure couple online.
          </p>
        </div>

        {/* Selected Hub Readout */}
        {activeCity && (
          <div className="pointer-events-auto mt-4 w-full max-w-xs rounded-xl border border-white/15 bg-[#24060B]/90 p-4 text-left shadow-lg lg:absolute lg:right-8 lg:top-8 lg:mt-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-amber-300">{activeCity.hubType}</span>
                <button
                  type="button"
                  onClick={() => selectCityFnRef.current?.(null)}
                  className="text-xs text-rose-200 hover:text-white"
                >
                  Clear
                </button>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-white">{activeCity.name}</h3>
              <p className="text-xs text-rose-100/75">{activeCity.region}</p>
              <p className="mt-2 text-xs text-rose-100/90">{activeCity.sla}</p>
              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5 text-xs font-medium">
                <Server className="h-3.5 w-3.5 text-amber-300" />
                <span className={rackOnline ? 'text-white' : 'text-rose-200'}>
                  {rackOnline ? 'Servers coupled, rack online' : 'Coupling regional server rack…'}
                </span>
              </div>
            </div>
          )}
      </div>

      {/* Bottom Metric Readout & Consolidated Camera/Hub Dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-col items-center gap-3 px-4 md:bottom-6">
        {/* Dual Footprint Metrics */}
        <div className="flex w-full max-w-4xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/15 bg-[#24060B]/85 px-4 py-2.5">
              <div className="font-mono-num text-xl font-bold text-white md:text-2xl">65+</div>
              <div className="text-[11px] text-rose-100/75">Clients Served Worldwide</div>
            </div>
            <div className="rounded-xl border border-amber-300/25 bg-[#24060B]/85 px-4 py-2.5">
              <div className="font-mono-num text-xl font-bold text-amber-300 md:text-2xl">2,000+</div>
              <div className="text-[11px] text-rose-100/75">Engineers on the Network</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#24060B]/90 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#3A0911]"
          >
            {dockCollapsed ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>{dockCollapsed ? 'Show Hub Controls' : 'Hide Controls'}</span>
          </button>
        </div>

        {/* Collapsible Hub Selector Dock */}
        {!dockCollapsed && (
          <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#24060B]/90 p-1.5 shadow-xl">
            {['London', 'Abuja', 'Paris', 'Berlin', 'Cairo', 'Nairobi'].map((cityName) => {
              const isSelected = activeCity?.name === cityName;
              const isAbuja = cityName === 'Abuja';
              return (
                <button
                  key={cityName}
                  type="button"
                  onClick={() => selectCityFnRef.current?.(isSelected ? null : cityName)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? isAbuja
                        ? 'bg-amber-400 text-[#180407]'
                        : 'bg-white text-[#8C0000]'
                      : 'text-rose-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cityName}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => selectCityFnRef.current?.(null)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset View</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
