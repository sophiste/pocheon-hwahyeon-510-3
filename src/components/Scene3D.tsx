import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  HOUSE_CENTER,
  HOUSE_ROTATION_RAD,
  HOUSE_SIZE,
  SITE_POLYGON,
  computeSunPosition,
  getConversionSplitZ,
  getSiteXSpanAtZ,
} from '../data/siteSpec';
import { CameraPreset, ViewerConfig } from '../types/architecture';
import { ComputedSiteGeometry } from '../types/project';
import {
  createAndoConcreteTexture,
  createBoardFormedTexture,
  createBrickTexture,
  createGravelTexture,
  createTimberTexture,
  createZincTexture,
} from '../utils/textures';

interface Scene3DProps {
  config: ViewerConfig;
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  siteGeometry?: ComputedSiteGeometry;
  hasExistingNongmak?: boolean;
  autoTour?: boolean;
  easyMode?: boolean;
}

/** Transform house-local point (lx in [-7.1,+7.1], lz in [-3.4,+3.4]) to world [x, y, z] */
function houseLocalToWorld(lx: number, ly: number, lz: number): [number, number, number] {
  const cos = Math.cos(HOUSE_ROTATION_RAD);
  const sin = Math.sin(HOUSE_ROTATION_RAD);
  const wx = HOUSE_CENTER.x + lx * cos - lz * sin;
  const wz = HOUSE_CENTER.z + lx * sin + lz * cos;
  return [wx, ly, wz];
}

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { pos: [22, 16, 12], target: [-2, 1.5, -13] },
  entry: { pos: [12, 3.8, -32], target: [1, 1.8, -14] },
  garden: { pos: [6, 3.6, 5.0], target: [-2.5, 1.8, -15] },
  eastWall: { pos: [-22, 8.5, -26], target: [-2.5, 2.0, -15] },
  top: { pos: [0, 58, 6], target: [0, 0, -2] },
  // True eye-level (1.45m) indoor-looking-out views!
  livingView: {
    pos: houseLocalToWorld(1.8, 1.48, 0.2),
    target: houseLocalToWorld(2.2, 1.42, 48.0),
  },
  masterView: {
    pos: houseLocalToWorld(-5.4, 1.45, 0.5),
    target: houseLocalToWorld(-4.6, 1.4, 42.0),
  },
  kitchenView: {
    pos: houseLocalToWorld(2.0, 1.58, -2.0),
    target: houseLocalToWorld(1.8, 1.35, 24.0),
  },
  attic: {
    pos: houseLocalToWorld(-1.5, 4.55, -1.0),
    target: houseLocalToWorld(-1.2, 8.8, 7.0),
  },
};

export const Scene3D: React.FC<Scene3DProps> = ({
  config,
  cameraPreset,
  cameraTrigger,
  siteGeometry,
  hasExistingNongmak = true,
  autoTour = false,
  easyMode = false,
}) => {
  const activePoly = siteGeometry?.polygon ?? SITE_POLYGON;
  const activeHouseCenter = siteGeometry?.houseCenter ?? HOUSE_CENTER;
  const activeHouseRotRad = siteGeometry?.houseRotationRad ?? HOUSE_ROTATION_RAD;
  const isHwahyeonDefault = siteGeometry?.isHwahyeonDefault ?? true;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneObjectsRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    sunLight: THREE.DirectionalLight;
    sunOrb: THREE.Mesh;
    hemiLight: THREE.HemisphereLight;
    interiorWarmLight: THREE.PointLight;
    starField: THREE.Points;
    housePivot: THREE.Group;
    roofGroup: THREE.Group;
    atticGroup: THREE.Group;
    houseDynamicGroup: THREE.Group;
    splitLineMesh: THREE.Mesh;
    nongmakGroup: THREE.Group;
    outdoorKitchenGroup: THREE.Group;
    waterBasinGroup: THREE.Group;
    basaltGardenGroup: THREE.Group;
    waterMesh: THREE.Mesh;
    sightlineGroup: THREE.Group;
    barrierFreeGroup: THREE.Group;
    materials: {
      andoConcrete: THREE.MeshStandardMaterial;
      boardConcrete: THREE.MeshStandardMaterial;
      timberExterior: THREE.MeshStandardMaterial;
      zincSiding: THREE.MeshStandardMaterial;
      warmBrick: THREE.MeshStandardMaterial;
      greyBrick: THREE.MeshStandardMaterial;
      oakInterior: THREE.MeshStandardMaterial;
      darkFrame: THREE.MeshStandardMaterial;
      whiteFrame: THREE.MeshStandardMaterial;
      glass: THREE.MeshPhysicalMaterial;
    };
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#dbe6ee');
    scene.fog = new THREE.Fog('#dbe6ee', 62, 185);

    const camera = new THREE.PerspectiveCamera(
      44,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.2,
      340
    );
    camera.position.set(...CAMERA_PRESETS.hero.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minDistance = 3.5;
    controls.maxDistance = 100;
    controls.target.set(...CAMERA_PRESETS.hero.target);

    const hemiLight = new THREE.HemisphereLight('#e8f2ff', '#8b8373', 0.62);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff5e4', 2.0);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 130;
    const d = 42;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const sunOrb = new THREE.Mesh(
      new THREE.SphereGeometry(1.4, 24, 24),
      new THREE.MeshBasicMaterial({ color: '#fde68a' })
    );
    scene.add(sunOrb);

    const interiorWarmLight = new THREE.PointLight('#ffcf86', 0, 26);
    interiorWarmLight.position.set(HOUSE_CENTER.x + 1.5, 2.5, HOUSE_CENTER.z + 0.5);
    scene.add(interiorWarmLight);

    const starPositions = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * (Math.PI * 0.46);
      const r = 145;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) + 8;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starField = new THREE.Points(
      starGeom,
      new THREE.PointsMaterial({ color: '#fef9c3', size: 1.2, sizeAttenuation: true })
    );
    starField.visible = false;
    scene.add(starField);

    const andoTex = createAndoConcreteTexture(3.2, 1.1);
    const boardTex = createBoardFormedTexture(3.0, 1.1);
    const timberTex = createTimberTexture('#ad865f', 4.0, 1.4);
    const zincTex = createZincTexture(5.0, 1.5);
    const warmBrickTex = createBrickTexture('#9e644e', 5.0, 2.0);
    const greyBrickTex = createBrickTexture('#8b8680', 5.0, 2.0);
    const oakTex = createTimberTexture('#cfa97e', 5.0, 3.0);
    const gravelTex = createGravelTexture(3.0, 8.0);

    const materials = {
      andoConcrete: new THREE.MeshStandardMaterial({ map: andoTex, roughness: 0.78, metalness: 0.04 }),
      boardConcrete: new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.86, metalness: 0.03 }),
      timberExterior: new THREE.MeshStandardMaterial({ map: timberTex, roughness: 0.72, metalness: 0.02 }),
      zincSiding: new THREE.MeshStandardMaterial({ map: zincTex, roughness: 0.55, metalness: 0.25 }),
      warmBrick: new THREE.MeshStandardMaterial({ map: warmBrickTex, roughness: 0.88, metalness: 0.02 }),
      greyBrick: new THREE.MeshStandardMaterial({ map: greyBrickTex, roughness: 0.88, metalness: 0.02 }),
      oakInterior: new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.62, metalness: 0.02 }),
      darkFrame: new THREE.MeshStandardMaterial({ color: '#22262b', roughness: 0.45, metalness: 0.4 }),
      whiteFrame: new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4, metalness: 0.1 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: '#c9e6f2',
        transparent: true,
        opacity: 0.34,
        roughness: 0.08,
        metalness: 0.1,
        reflectivity: 0.9,
      }),
    };

    const worldGround = new THREE.Mesh(
      new THREE.PlaneGeometry(280, 280),
      new THREE.MeshStandardMaterial({ color: '#9aa88c', roughness: 0.95 })
    );
    worldGround.rotation.x = -Math.PI / 2;
    worldGround.position.y = -0.22;
    worldGround.receiveShadow = true;
    scene.add(worldGround);

    // Realistic Multi-Layered Procedural Unaksan Mountain Range (운악산 능선 — matching real site photo!)
    const buildMountainRange = (
      centerX: number,
      centerZ: number,
      width: number,
      depth: number,
      maxHeight: number,
      baseColorHex: string,
      peakColorHex: string,
      seedOffset: number
    ) => {
      const geom = new THREE.PlaneGeometry(width, depth, 64, 20);
      geom.rotateX(-Math.PI / 2);
      const pos = geom.attributes.position;
      const colors: number[] = [];
      const baseC = new THREE.Color(baseColorHex);
      const peakC = new THREE.Color(peakColorHex);
      const tmpC = new THREE.Color();

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        // Smooth bell envelope along width & depth so edges blend seamlessly into ground
        const nx = vx / (width * 0.5);
        const nz = vz / (depth * 0.5);
        const envX = Math.max(0, 1 - nx * nx * 0.92);
        const envZ = Math.max(0, 1 - nz * nz);
        const env = Math.pow(envX, 0.7) * Math.pow(envZ, 1.15);

        // Multi-octave ridged silhouette (Unaksan twin-peak profile!)
        const w1 = Math.sin(vx * 0.032 + seedOffset) * 0.5 + 0.5;
        const w2 = 1.0 - Math.abs(Math.sin(vx * 0.075 + vz * 0.04 + seedOffset * 1.7));
        const w3 = Math.sin(vx * 0.16 - vz * 0.09 + seedOffset * 2.3) * 0.5 + 0.5;
        const peakBoost = Math.exp(-Math.pow((vx - 16) / 36, 2)) * 0.45 + Math.exp(-Math.pow((vx + 12) / 28, 2)) * 0.3;
        const h = env * maxHeight * (0.38 * w1 + 0.36 * w2 + 0.14 * w3 + peakBoost);

        pos.setY(i, h - 0.8);
        const t = Math.min(1, h / Math.max(1, maxHeight * 0.85));
        tmpC.copy(baseC).lerp(peakC, t);
        colors.push(tmpC.r, tmpC.g, tmpC.b);
      }

      geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geom.computeVertexNormals();
      const mesh = new THREE.Mesh(
        geom,
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.96,
          metalness: 0.02,
          flatShading: false,
        })
      );
      mesh.position.set(centerX, 0, centerZ);
      scene.add(mesh);
    };

    // Midground pine foothills (South-Southeast)
    buildMountainRange(10, 86, 220, 42, 20, '#4f6b53', '#668268', 1.2);
    // Distant majestic Unaksan blue-grey granite main ridge (SSE, directly framed by living room window!)
    buildMountainRange(22, 128, 260, 56, 46, '#627c85', '#95abb5', 2.8);

    // Dynamic Cadastral Site Pad (exact 510-3 polygon or user-created parcel)
    const siteShape = new THREE.Shape();
    siteShape.moveTo(activePoly[0].x, -activePoly[0].z);
    for (let i = 1; i < activePoly.length; i++) {
      siteShape.lineTo(activePoly[i].x, -activePoly[i].z);
    }
    siteShape.closePath();
    const siteGeom = new THREE.ExtrudeGeometry(siteShape, { depth: 0.22, bevelEnabled: false });
    siteGeom.rotateX(-Math.PI / 2);
    const siteMesh = new THREE.Mesh(siteGeom, new THREE.MeshStandardMaterial({ color: '#cfd3c2', roughness: 0.92 }));
    siteMesh.position.y = -0.22;
    siteMesh.receiveShadow = true;
    scene.add(siteMesh);

    // North Access Road arriving into NE corner
    const roadMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.08, 20),
      new THREE.MeshStandardMaterial({ color: '#7d7f82', roughness: 0.9 })
    );
    roadMesh.position.set(8.6, -0.16, -37.5);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // Crushed Gravel Driveway running from NE entry road along East/South side to Nongmak
    const gravelMesh = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.06, 26.0),
      new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 0.95 })
    );
    gravelMesh.position.set(8.0, 0.02, -16.0);
    gravelMesh.rotation.y = 0.1;
    gravelMesh.receiveShadow = true;
    scene.add(gravelMesh);

    const gravelBranch = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.06, 3.8),
      new THREE.MeshStandardMaterial({ map: gravelTex, roughness: 0.95 })
    );
    gravelBranch.position.set(1.2, 0.02, -3.2);
    gravelBranch.rotation.y = 0.08;
    gravelBranch.receiveShadow = true;
    scene.add(gravelBranch);

    // 2-Car Side-by-Side Main Parking Bay + Minimalist Dark-Steel Carport Canopy (병렬 2대, 경계·본채 평행 -19.5°, 지붕 간섭 0!)
    const parkingGroup = new THREE.Group();
    parkingGroup.position.set(6.6, 0, -24.2);
    parkingGroup.rotation.y = -HOUSE_ROTATION_RAD;

    // Concrete parking pad & white stall lines (5.2m wide x 5.0m deep for side-by-side P1 & P2)
    const parkPad = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.08, 5.0),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 })
    );
    parkPad.position.y = 0.04;
    parkPad.receiveShadow = true;
    parkingGroup.add(parkPad);

    const lineMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    [-2.5, 0, 2.5].forEach((lx) => {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 4.8), lineMat);
      stripe.position.set(lx, 0.09, 0);
      parkingGroup.add(stripe);
    });

    // Sleek cantilevered steel carport canopy (1.1m clear gap from house eave!)
    const carportRoof = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 5.2),
      new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.45, metalness: 0.5 })
    );
    carportRoof.position.set(0, 2.55, 0);
    carportRoof.castShadow = true;
    parkingGroup.add(carportRoof);

    [-2.4, 0, 2.4].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.55, 0.14), materials.darkFrame);
      post.position.set(px, 1.275, -2.35);
      post.castShadow = true;
      parkingGroup.add(post);
    });

    // P1: Lexus ES300h Sedan (4.98m x 1.86m x 1.44m — Sonic Titanium / Pearl White)
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.8 });
    const glassCarMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.15, metalness: 0.6 });
    const addWheels = (parent: THREE.Group, xOff: number, zFront: number, zRear: number, r = 0.34) => {
      const wGeom = new THREE.CylinderGeometry(r, r, 0.24, 16);
      wGeom.rotateZ(Math.PI / 2);
      [
        [-xOff, r, zFront],
        [xOff, r, zFront],
        [-xOff, r, zRear],
        [xOff, r, zRear],
      ].forEach(([wx, wy, wz]) => {
        const w = new THREE.Mesh(wGeom, wheelMat);
        w.position.set(wx, wy, wz);
        parent.add(w);
      });
    };

    const lexusGroup = new THREE.Group();
    const lexusPaint = new THREE.MeshStandardMaterial({ color: '#d4d8dd', roughness: 0.2, metalness: 0.55 });
    const lexusLower = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.56, 4.92), lexusPaint);
    lexusLower.position.set(0, 0.58, 0);
    lexusLower.castShadow = true;
    lexusGroup.add(lexusLower);
    const lexusCabin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.48, 2.35), glassCarMat);
    lexusCabin.position.set(0, 1.08, -0.18);
    lexusCabin.castShadow = true;
    lexusGroup.add(lexusCabin);
    const lexusRoof = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 1.85), lexusPaint);
    lexusRoof.position.set(0, 1.34, -0.2);
    lexusGroup.add(lexusRoof);
    // Signature dark spindle grille on front (+Z)
    const lexusGrille = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 0.08), materials.darkFrame);
    lexusGrille.position.set(0, 0.52, 2.46);
    lexusGroup.add(lexusGrille);
    addWheels(lexusGroup, 0.85, 1.48, -1.42, 0.33);
    lexusGroup.position.set(-1.28, 0.08, 0);
    parkingGroup.add(lexusGroup);

    // P2: White Hyundai Porter II 1-Ton Truck (5.1m x 1.74m x 1.97m — matching the real site photos!)
    const porterGroup = new THREE.Group();
    const porterWhite = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3, metalness: 0.2 });
    const porterChassis = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.32, 4.85), materials.darkFrame);
    porterChassis.position.set(0, 0.52, 0);
    porterGroup.add(porterChassis);
    // Cab-over front cabin (+Z end)
    const porterCab = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.32, 1.65), porterWhite);
    porterCab.position.set(0, 1.32, 1.55);
    porterCab.castShadow = true;
    porterGroup.add(porterCab);
    const porterWindshield = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.62, 0.1), glassCarMat);
    porterWindshield.position.set(0, 1.54, 2.36);
    porterGroup.add(porterWindshield);
    // Open flat cargo bed (적재함) with raised side walls & front headache rack
    const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.14, 3.05), porterWhite);
    bedFloor.position.set(0, 0.78, -0.88);
    bedFloor.castShadow = true;
    porterGroup.add(bedFloor);
    const bedLeft = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 3.05), porterWhite);
    bedLeft.position.set(-0.82, 1.04, -0.88);
    porterGroup.add(bedLeft);
    const bedRight = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 3.05), porterWhite);
    bedRight.position.set(0.82, 1.04, -0.88);
    porterGroup.add(bedRight);
    const bedRear = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.42, 0.1), porterWhite);
    bedRear.position.set(0, 1.04, -2.35);
    porterGroup.add(bedRear);
    const bedRack = new THREE.Mesh(new THREE.BoxGeometry(1.68, 1.05, 0.08), porterWhite);
    bedRack.position.set(0, 1.36, 0.62);
    porterGroup.add(bedRack);
    addWheels(porterGroup, 0.8, 1.62, -1.25, 0.34);
    porterGroup.position.set(1.28, 0.08, 0);
    parkingGroup.add(porterGroup);

    scene.add(parkingGroup);

    // Straight North-West Concrete Retaining Blocks + Green Mesh Fence + Grating (from real Photo 1!)
    const blockLen = Math.hypot(10.9 - -17.1, -28.9 - -19.0);
    const retainingBlocks = new THREE.Mesh(
      new THREE.BoxGeometry(blockLen - 1.2, 0.52, 0.85),
      materials.boardConcrete
    );
    retainingBlocks.position.set((-17.1 + 10.9) / 2, 0.26, (-19.0 + -28.9) / 2 + 0.55);
    retainingBlocks.rotation.y = -HOUSE_ROTATION_RAD;
    retainingBlocks.castShadow = true;
    retainingBlocks.receiveShadow = true;
    scene.add(retainingBlocks);

    const greenFence = new THREE.Mesh(
      new THREE.BoxGeometry(blockLen, 1.15, 0.06),
      new THREE.MeshStandardMaterial({ color: '#16a34a', transparent: true, opacity: 0.65, roughness: 0.8 })
    );
    greenFence.position.set((-17.1 + 10.9) / 2, 0.58, (-19.0 + -28.9) / 2);
    greenFence.rotation.y = -HOUSE_ROTATION_RAD;
    scene.add(greenFence);

    const grating = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.9), materials.darkFrame);
    grating.position.set(-4.5, 0.05, -22.2);
    grating.rotation.y = -HOUSE_ROTATION_RAD;
    scene.add(grating);

    // Perimeter Boundary Fence on remaining edges
    const fenceMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.7 });
    for (let i = 1; i < SITE_POLYGON.length; i++) {
      const a = SITE_POLYGON[i];
      const b = SITE_POLYGON[(i + 1) % SITE_POLYGON.length];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      const angle = Math.atan2(dz, dx);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.07, 0.07), fenceMat);
      rail.position.set((a.x + b.x) / 2, 0.95, (a.z + b.z) / 2);
      rail.rotation.y = -angle;
      scene.add(rail);
    }

    // Conversion Split Line Marker
    const splitLineMesh = new THREE.Mesh(
      new THREE.BoxGeometry(20, 0.08, 0.2),
      new THREE.MeshBasicMaterial({ color: '#ea580c' })
    );
    splitLineMesh.position.y = 0.06;
    scene.add(splitLineMesh);

    // South Farmland Soil Rows & Pine Trees
    const soilMat = new THREE.MeshStandardMaterial({ color: '#8f7e65', roughness: 0.96 });
    for (let r = 0; r < 5; r++) {
      const row = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.12, 0.9), soilMat);
      row.position.set(4.5, 0.05, 5.5 + r * 2.3);
      row.receiveShadow = true;
      scene.add(row);
    }

    const addPine = (x: number, z: number, scale = 1.0) => {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12 * scale, 0.18 * scale, 2.2 * scale, 7),
        new THREE.MeshStandardMaterial({ color: '#5c4632', roughness: 0.9 })
      );
      trunk.position.y = 1.1 * scale;
      trunk.castShadow = true;
      g.add(trunk);
      const crown = new THREE.Mesh(
        new THREE.ConeGeometry(1.5 * scale, 3.8 * scale, 7),
        new THREE.MeshStandardMaterial({ color: '#476b42', roughness: 0.88, flatShading: true })
      );
      crown.position.y = 3.2 * scale;
      crown.castShadow = true;
      g.add(crown);
      g.position.set(x, 0, z);
      scene.add(g);
    };
    addPine(11.2, 16.5, 1.3);
    addPine(6.2, 26.5, 1.5);
    addPine(10.6, 22.0, 1.4);
    addPine(2.5, 29.0, 1.6);
    addPine(-1.8, 13.5, 1.1);

    // Completed Modern Grey Zinc Gable-Roofed Nongmak / 쉼터 (10평 = 33㎡ -> 8.5m x 3.9m)
    // Back 8.5m wall sits EXACTLY parallel to West boundary (V0->V5: +22.2°), front 8.5m wall faces ENE toward entry road!
    const nongmakGroup = new THREE.Group();
    nongmakGroup.visible = hasExistingNongmak;
    const zincWallMat = new THREE.MeshStandardMaterial({ color: '#b4bac2', roughness: 0.62, metalness: 0.15 });
    const zincRoofMat = new THREE.MeshStandardMaterial({ color: '#868e96', roughness: 0.52, metalness: 0.25 });
    const nmBody = new THREE.Mesh(new THREE.BoxGeometry(8.5, 2.55, 3.9), zincWallMat);
    nmBody.position.y = 1.275;
    nmBody.castShadow = true;
    nmBody.receiveShadow = true;
    nongmakGroup.add(nmBody);

    // Low-pitched gable roof with ridge running along the 8.5m length (gable triangle on 3.9m ends, matching real photos!)
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-2.15, 0);
    gableShape.lineTo(2.15, 0);
    gableShape.lineTo(0, 0.82);
    gableShape.closePath();
    const gableGeom = new THREE.ExtrudeGeometry(gableShape, { depth: 8.9, bevelEnabled: false });
    gableGeom.translate(0, 2.55, -4.45);
    gableGeom.rotateY(Math.PI / 2);
    const nmRoof = new THREE.Mesh(gableGeom, zincRoofMat);
    nmRoof.castShadow = true;
    nongmakGroup.add(nmRoof);

    // Front 8.5m eave wall (local -Z -> faces ENE toward entry road): entry door on North side (-X), sliding window on South side (+X)
    const nmDoor = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.05, 0.1), materials.darkFrame);
    nmDoor.position.set(-2.1, 1.02, -1.97);
    nongmakGroup.add(nmDoor);
    const nmWin = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.4, 0.1), new THREE.MeshStandardMaterial({ color: '#f1f5f9' }));
    nmWin.position.set(1.6, 1.28, -1.97);
    nongmakGroup.add(nmWin);

    // Short 3.9m gable-end white window (matching close-up photo!)
    const nmSideWin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 1.5), new THREE.MeshStandardMaterial({ color: '#f1f5f9' }));
    nmSideWin.position.set(4.27, 1.35, 0);
    nongmakGroup.add(nmSideWin);

    // Exact angle parallel to West boundary V0(-17.1,-19.0)->V5(+0.7,+24.7): theta = -67.8° (-1.184 rad)
    // Local +X -> (+0.377, +0.926) along boundary; Local -Z (front) -> (+0.926, -0.377) ENE toward road!
    nongmakGroup.rotation.y = -1.184;
    scene.add(nongmakGroup);

    // Optional Outdoor Kitchen + BBQ Pergola Pavilion (placed right beside 10-pyeong Nongmak & courtyard!)
    const outdoorKitchenGroup = new THREE.Group();
    const okDeck = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.14, 2.9),
      materials.oakInterior
    );
    okDeck.position.y = 0.07;
    okDeck.receiveShadow = true;
    outdoorKitchenGroup.add(okDeck);

    // Stainless steel outdoor sink & BBQ prep counter (3.0m x 0.7m)
    const steelMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.3, metalness: 0.7 });
    const okCounter = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.85, 0.7), steelMat);
    okCounter.position.set(0, 0.56, -0.95);
    okCounter.castShadow = true;
    outdoorKitchenGroup.add(okCounter);

    // BBQ grill unit on right end of counter
    const grill = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.25, 0.55), materials.darkFrame);
    grill.position.set(0.95, 1.08, -0.95);
    outdoorKitchenGroup.add(grill);

    // Outdoor dining table & benches under pergola
    const okTable = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 0.9), materials.timberExterior);
    okTable.position.set(0, 0.5, 0.45);
    okTable.castShadow = true;
    outdoorKitchenGroup.add(okTable);

    // Dark-steel pergola posts & slatted wooden sun/rain canopy
    [
      [-1.75, -1.3],
      [1.75, -1.3],
      [-1.75, 1.3],
      [1.75, 1.3],
    ].forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.45, 0.11), materials.darkFrame);
      p.position.set(px, 1.36, pz);
      p.castShadow = true;
      outdoorKitchenGroup.add(p);
    });
    const okRoof = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.1, 3.1), materials.darkFrame);
    okRoof.position.set(0, 2.58, 0);
    okRoof.castShadow = true;
    outdoorKitchenGroup.add(okRoof);

    outdoorKitchenGroup.rotation.y = 0.38;
    scene.add(outdoorKitchenGroup);

    // Adjacent 4-Story Building (NW) + NE Warehouse (only for Hwahyeon 510-3 surveyed context)
    const villaBody = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 12.4, 13.5),
      new THREE.MeshStandardMaterial({ color: '#b5a7a7', roughness: 0.88 })
    );
    villaBody.position.set(-17.7, 6.2, -28.2);
    villaBody.castShadow = true;
    villaBody.visible = isHwahyeonDefault;
    scene.add(villaBody);

    const winMat = new THREE.MeshStandardMaterial({ color: '#4a5568', roughness: 0.35 });
    for (let fl = 0; fl < 4; fl++) {
      for (let col = -1; col <= 1; col++) {
        const wSouth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.25, 0.14), winMat);
        wSouth.position.set(-17.7 + col * 3.1, 2.0 + fl * 2.8, -21.4);
        wSouth.visible = isHwahyeonDefault;
        scene.add(wSouth);
      }
    }

    const warehouse = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 5.2, 17.5),
      new THREE.MeshStandardMaterial({ color: '#a8b0b3', roughness: 0.85 })
    );
    warehouse.position.set(17.2, 2.6, -27.5);
    warehouse.castShadow = true;
    warehouse.visible = isHwahyeonDefault;
    scene.add(warehouse);

    // 1) West Large White Industrial Warehouse (directly across West fence behind Nongmak — Photo 1 & Video 00:00)
    const westWarehouse = new THREE.Mesh(
      new THREE.BoxGeometry(10.0, 6.2, 16.0),
      new THREE.MeshStandardMaterial({ color: '#e5e7eb', roughness: 0.65, metalness: 0.12 })
    );
    westWarehouse.position.set(-23.5, 3.1, -12.5);
    westWarehouse.castShadow = true;
    westWarehouse.receiveShadow = true;
    westWarehouse.visible = isHwahyeonDefault;
    scene.add(westWarehouse);

    // 2) East Raised Earthen Embankment (~1.8m) + Natural Stone Retaining Wall + Wooden Neighbor Cabin (video 00:09~00:15)
    const eastSlopeMat = new THREE.MeshStandardMaterial({ color: '#b88b5a', roughness: 0.96 });
    const eastSlope = new THREE.Mesh(new THREE.BoxGeometry(11.0, 1.85, 34.0), eastSlopeMat);
    eastSlope.position.set(15.2, 0.92, 4.5);
    eastSlope.rotation.y = -0.14;
    eastSlope.receiveShadow = true;
    eastSlope.visible = isHwahyeonDefault;
    scene.add(eastSlope);

    // Natural boulder retaining wall along base of East embankment
    const stoneMat = new THREE.MeshStandardMaterial({ color: '#8c8881', roughness: 0.9, flatShading: true });
    for (let s = 0; s < 16; s++) {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), stoneMat);
      stone.position.set(9.4 + s * 0.22, 0.55, -8.5 + s * 1.9);
      stone.scale.set(1.1, 0.85, 1.25);
      stone.castShadow = true;
      scene.add(stone);
    }

    // Elevated Wooden Neighbor Cabin & Screening Trees on East Embankment
    const eastCabin = new THREE.Mesh(
      new THREE.BoxGeometry(7.0, 4.2, 9.5),
      new THREE.MeshStandardMaterial({ color: '#6b4f3a', roughness: 0.85 })
    );
    eastCabin.position.set(16.8, 1.85 + 2.1, 3.5);
    eastCabin.castShadow = true;
    scene.add(eastCabin);

    for (let t = 0; t < 5; t++) {
      addPine(11.4 + t * 0.65, -6.0 + t * 5.2, 1.15);
    }

    // 3) Lush Pine Forest Hillock strictly OUTSIDE the West/SW boundary fence (never overlapping the lot or Nongmak!)
    const swMound = new THREE.Mesh(
      new THREE.ConeGeometry(9.5, 4.8, 9),
      new THREE.MeshStandardMaterial({ color: '#647350', roughness: 0.96, flatShading: true })
    );
    swMound.position.set(-20.5, 2.0, 2.0);
    swMound.scale.set(0.95, 1.0, 1.85);
    swMound.rotation.y = 0.38;
    scene.add(swMound);

    const nongmakBackPines: [number, number, number][] = [
      [-15.5, -8.5, 1.55],
      [-14.2, -5.0, 1.8],
      [-13.2, -1.5, 1.9],
      [-12.0, 2.0, 1.75],
      [-10.8, 5.5, 1.8],
      [-9.6, 9.0, 1.65],
      [-8.4, 12.5, 1.7],
      [-7.2, 16.0, 1.85],
      [-6.0, 19.5, 1.6],
      [-4.8, 23.0, 1.75],
      [-17.2, -2.0, 1.65],
      [-15.5, 4.5, 1.7],
      [-13.5, 11.5, 1.6],
    ];
    nongmakBackPines.forEach(([px, pz, ps]) => addPine(px, pz, ps));

    // 4) Landscape Boulder & Young Pine next to Gravel Driveway (video 00:04~00:06)
    const landscapeBoulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), stoneMat);
    landscapeBoulder.position.set(3.2, 0.42, 8.2);
    landscapeBoulder.scale.set(1.6, 0.65, 1.1);
    landscapeBoulder.castShadow = true;
    scene.add(landscapeBoulder);
    addPine(3.6, 6.8, 0.62);

    // ROTATED HOUSE PIVOT (-19.5° parallel to straight back retaining-block wall!)
    // Note: in Three.js Y-up, rotating clockwise on SVG (-19.5° in X-Y screen coords where +Y is +Z)
    // corresponds to rotation.y = -HOUSE_ROTATION_RAD = +19.5°!
    const housePivot = new THREE.Group();
    housePivot.position.set(activeHouseCenter.x, 0, activeHouseCenter.z);
    housePivot.rotation.y = -activeHouseRotRad;
    scene.add(housePivot);

    const hw = HOUSE_SIZE.width;
    const hd = HOUSE_SIZE.depth;

    // 1) Optional Reflective Water Basin (hidden by default)
    const waterBasinGroup = new THREE.Group();
    const basinRim = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.18, 2.9), materials.andoConcrete);
    basinRim.position.set(-hw / 2 + 8.7, 0.09, hd / 2 + 2.65);
    basinRim.receiveShadow = true;
    waterBasinGroup.add(basinRim);

    const waterMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 2.4),
      new THREE.MeshPhysicalMaterial({
        color: '#6ea8bf',
        roughness: 0.06,
        metalness: 0.18,
        reflectivity: 1.0,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.88,
      })
    );
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.set(-hw / 2 + 8.7, 0.19, hd / 2 + 2.65);
    waterBasinGroup.add(waterMesh);
    housePivot.add(waterBasinGroup);

    // 2) Default Zero-Maintenance Basalt Gravel & Stepping-Stone Garden (no mosquitoes, no glare!)
    const basaltGardenGroup = new THREE.Group();
    const basaltBed = new THREE.Mesh(
      new THREE.BoxGeometry(6.6, 0.08, 2.9),
      new THREE.MeshStandardMaterial({ color: '#52525b', roughness: 0.96 })
    );
    basaltBed.position.set(-hw / 2 + 8.7, 0.04, hd / 2 + 2.65);
    basaltBed.receiveShadow = true;
    basaltGardenGroup.add(basaltBed);

    const stepStoneMat = new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.88 });
    [-2.0, -0.65, 0.65, 2.0].forEach((sx) => {
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.09, 0.55), stepStoneMat);
      step.position.set(-hw / 2 + 8.7 + sx, 0.08, hd / 2 + 2.65);
      step.receiveShadow = true;
      basaltGardenGroup.add(step);
    });
    housePivot.add(basaltGardenGroup);

    const terrace = new THREE.Mesh(new THREE.BoxGeometry(hw + 0.4, 0.24, 1.35), materials.andoConcrete);
    terrace.position.set(0, 0.12, hd / 2 + 0.675);
    terrace.receiveShadow = true;
    housePivot.add(terrace);

    const rampShape = new THREE.Shape();
    rampShape.moveTo(0, 0);
    rampShape.lineTo(2.7, 0);
    rampShape.lineTo(0, 0.24);
    rampShape.closePath();
    const rampGeom = new THREE.ExtrudeGeometry(rampShape, { depth: 2.2, bevelEnabled: false });
    const rampMesh = new THREE.Mesh(rampGeom, materials.andoConcrete);
    rampMesh.position.set(hw / 2, 0, -hd / 2 + 3.6);
    rampMesh.receiveShadow = true;
    housePivot.add(rampMesh);

    const houseDynamicGroup = new THREE.Group();
    housePivot.add(houseDynamicGroup);

    const roofGroup = new THREE.Group();
    housePivot.add(roofGroup);

    const atticGroup = new THREE.Group();
    housePivot.add(atticGroup);

    const sightlineGroup = new THREE.Group();
    const coneGeom = new THREE.ConeGeometry(9.0, 24, 4, 1, true);
    coneGeom.rotateX(-Math.PI / 2);
    const sightCone = new THREE.Mesh(
      coneGeom,
      new THREE.MeshBasicMaterial({ color: '#10b981', transparent: true, opacity: 0.12, side: THREE.DoubleSide })
    );
    sightCone.position.set(-hw / 2 + 8.7, 1.6, hd / 2 + 12.0);
    sightlineGroup.add(sightCone);
    housePivot.add(sightlineGroup);

    const barrierFreeGroup = new THREE.Group();
    const bfPathMat = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
    const bfSeg1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 0.24), bfPathMat);
    bfSeg1.position.set(hw / 2 + 1.2, 0.28, -hd / 2 + 4.7);
    barrierFreeGroup.add(bfSeg1);
    const bfSeg2 = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.06, 0.24), bfPathMat);
    bfSeg2.position.set(-hw / 2 + 7.4, 0.28, -hd / 2 + 2.7);
    barrierFreeGroup.add(bfSeg2);
    housePivot.add(barrierFreeGroup);

    sceneObjectsRef.current = {
      scene,
      camera,
      controls,
      sunLight,
      sunOrb,
      hemiLight,
      interiorWarmLight,
      starField,
      housePivot,
      roofGroup,
      atticGroup,
      houseDynamicGroup,
      splitLineMesh,
      nongmakGroup,
      outdoorKitchenGroup,
      waterBasinGroup,
      basaltGardenGroup,
      waterMesh,
      sightlineGroup,
      barrierFreeGroup,
      materials,
    };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      waterMesh.position.y = 0.19 + Math.sin(t * 1.4) * 0.004;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Rebuild house inside housePivot (centered at 0,0) when structure changes
  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    const { houseDynamicGroup, roofGroup, atticGroup, materials } = objs;
    while (houseDynamicGroup.children.length) houseDynamicGroup.remove(houseDynamicGroup.children[0]);
    while (roofGroup.children.length) roofGroup.remove(roofGroup.children[0]);
    while (atticGroup.children.length) atticGroup.remove(atticGroup.children[0]);

    const hw = HOUSE_SIZE.width;
    const hd = HOUSE_SIZE.depth;
    const ox = -hw / 2;
    const oz = -hd / 2;
    const H = HOUSE_SIZE.wallHeight;
    const isOpt2 = config.structure === 'option2';
    const isPanel = config.structure === 'option3';

    // Select exterior wall material by architectural competition style (or zinc for Option 3 residential panel!)
    const style = config.archStyle;
    const mainExteriorMat =
      style === 'geniusPavilion' || isPanel
        ? materials.zincSiding
        : style === 'yooCourtyard'
        ? materials.warmBrick
        : style === 'localApt'
        ? materials.greyBrick
        : isOpt2
        ? materials.andoConcrete
        : materials.timberExterior;

    const accentConcreteMat =
      style === 'geniusPavilion' || isPanel
        ? materials.zincSiding
        : style === 'yooCourtyard'
        ? materials.warmBrick
        : style === 'localApt'
        ? materials.greyBrick
        : isOpt2
        ? materials.andoConcrete
        : materials.boardConcrete;

    const windowFrameMat = style === 'localApt' ? materials.whiteFrame : materials.darkFrame;

    const slab = new THREE.Mesh(new THREE.BoxGeometry(hw, 0.24, hd), materials.oakInterior);
    slab.position.set(0, 0.12, 0);
    slab.receiveShadow = true;
    houseDynamicGroup.add(slab);

    const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, H, hd + 0.5), accentConcreteMat);
    westWall.position.set(ox + 0.2, 0.24 + H / 2, 0);
    westWall.castShadow = true;
    westWall.receiveShadow = true;
    houseDynamicGroup.add(westWall);

    const northWall = new THREE.Mesh(new THREE.BoxGeometry(hw + 0.5, H, 0.38), accentConcreteMat);
    northWall.position.set(0, 0.24 + H / 2, oz + 0.19);
    northWall.castShadow = true;
    northWall.receiveShadow = true;
    houseDynamicGroup.add(northWall);

    const eastNorthWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, H, 2.55), mainExteriorMat);
    eastNorthWall.position.set(ox + hw - 0.15, 0.24 + H / 2, oz + 1.275);
    eastNorthWall.castShadow = true;
    houseDynamicGroup.add(eastNorthWall);

    [3.2, 6.4, 12.2].forEach((px) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.32, H, 0.32), accentConcreteMat);
      pil.position.set(ox + px, 0.24 + H / 2, oz + hd - 0.16);
      pil.castShadow = true;
      houseDynamicGroup.add(pil);
    });

    [
      { x1: 0.4, x2: 3.04, isLiving: false },
      { x1: 3.36, x2: 6.24, isLiving: false },
      { x1: 6.56, x2: 12.04, isLiving: true },
    ].forEach((bay) => {
      const w = bay.x2 - bay.x1;
      const cx = ox + (bay.x1 + bay.x2) / 2;

      if (config.windowStyle === 'framed') {
        // Glare-free, Pocheon -15℃ insulated framed windows!
        const sillH = bay.isLiving ? 0.15 : 0.68; // 68cm insulated waist wall on Master & Study!
        const headerH = bay.isLiving ? 0.45 : 0.55; // 45~55cm top visor wall blocks high glare!
        const winH = H - sillH - headerH;
        const winY = 0.24 + sillH + winH / 2;

        if (sillH > 0.2) {
          const waistWall = new THREE.Mesh(new THREE.BoxGeometry(w, sillH, 0.26), mainExteriorMat);
          waistWall.position.set(cx, 0.24 + sillH / 2, oz + hd - 0.14);
          waistWall.castShadow = true;
          houseDynamicGroup.add(waistWall);
        }
        const visorWall = new THREE.Mesh(new THREE.BoxGeometry(w, headerH, 0.26), mainExteriorMat);
        visorWall.position.set(cx, 0.24 + H - headerH / 2, oz + hd - 0.14);
        visorWall.castShadow = true;
        houseDynamicGroup.add(visorWall);

        const glassPane = new THREE.Mesh(new THREE.BoxGeometry(w, winH, 0.08), materials.glass);
        glassPane.position.set(cx, winY, oz + hd - 0.14);
        houseDynamicGroup.add(glassPane);

        const topFrame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, 0.16), windowFrameMat);
        topFrame.position.set(cx, 0.24 + sillH + winH, oz + hd - 0.14);
        houseDynamicGroup.add(topFrame);

        const botFrame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, 0.16), windowFrameMat);
        botFrame.position.set(cx, 0.24 + sillH, oz + hd - 0.14);
        houseDynamicGroup.add(botFrame);

        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, winH, 0.14), windowFrameMat);
        mullion.position.set(cx, winY, oz + hd - 0.14);
        houseDynamicGroup.add(mullion);
      } else {
        const glassPane = new THREE.Mesh(new THREE.BoxGeometry(w, H - 0.35, 0.08), materials.glass);
        glassPane.position.set(cx, 0.24 + (H - 0.35) / 2, oz + hd - 0.14);
        houseDynamicGroup.add(glassPane);

        const topFrame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 0.16), windowFrameMat);
        topFrame.position.set(cx, 0.24 + H - 0.26, oz + hd - 0.14);
        houseDynamicGroup.add(topFrame);

        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, H - 0.35, 0.14), windowFrameMat);
        mullion.position.set(cx, 0.24 + (H - 0.35) / 2, oz + hd - 0.14);
        houseDynamicGroup.add(mullion);
      }
    });

    const sunroomSouth = new THREE.Mesh(new THREE.BoxGeometry(1.9, H - 0.2, 0.08), materials.glass);
    sunroomSouth.position.set(ox + 13.2, 0.24 + (H - 0.2) / 2, oz + hd - 0.1);
    houseDynamicGroup.add(sunroomSouth);

    const sunroomEast = new THREE.Mesh(new THREE.BoxGeometry(0.08, H - 0.2, 4.15), materials.glass);
    sunroomEast.position.set(ox + hw - 0.08, 0.24 + (H - 0.2) / 2, oz + 4.65);
    houseDynamicGroup.add(sunroomEast);

    const sunroomPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, H, 0.14), materials.darkFrame);
    sunroomPost.position.set(ox + hw - 0.08, 0.24 + H / 2, oz + hd - 0.08);
    houseDynamicGroup.add(sunroomPost);

    // Interior Partitions WITH REAL DOOR OPENINGS (so you can see room-to-room flow & doors in 3D!)
    const partMat = isOpt2
      ? materials.oakInterior
      : new THREE.MeshStandardMaterial({ color: '#ece8e1', roughness: 0.88 });
    const addPartition = (x: number, z: number, w: number, d: number, h = H - 0.15) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), partMat);
      m.position.set(ox + x + w / 2, 0.24 + h / 2, oz + z + d / 2);
      m.castShadow = true;
      houseDynamicGroup.add(m);
    };
    const addDoorHeader = (x: number, z: number, w: number, d: number) => {
      const topH = H - 2.25;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, topH, d), partMat);
      m.position.set(ox + x + w / 2, 0.24 + 2.1 + topH / 2, oz + z + d / 2);
      houseDynamicGroup.add(m);
    };
    // Master / Utility+Guest divider with 0.90m Master Door opening cleanly at corridor end (z: 2.15~3.05, 100% independent from Study!)
    addPartition(3.15, 0.35, 0.14, 1.8);
    addDoorHeader(3.15, 2.15, 0.14, 0.9);
    addPartition(3.15, 3.05, 0.14, 3.5);
    // Master / Dress+Bath divider with 0.85m door opening at x: 1.0~1.85, z: 2.05
    addPartition(0.4, 2.05, 0.6, 0.14);
    addDoorHeader(1.0, 2.05, 0.85, 0.14);
    addPartition(1.85, 2.05, 1.3, 0.14);
    // Utility / Kitchen divider with 0.9m door opening at z: 1.15~2.05
    addPartition(6.35, 0.35, 0.14, 0.8);
    addDoorHeader(6.35, 1.15, 0.14, 0.9);
    addPartition(6.35, 2.05, 0.14, 0.85);
    // Guest / Living divider (open gallery corridor at z: 2.1~3.2)
    addPartition(6.35, 3.3, 0.14, 3.2);
    // Kitchen / Public bath divider with 0.8m door opening at z: 1.55~2.35
    addPartition(12.15, 0.35, 0.14, 1.2);
    addDoorHeader(12.15, 1.55, 0.14, 0.8);

    // Entry Sunroom <-> Living Room divider WITH 3연동 슬라이딩 유리 중문 (x = 12.15, z = 2.5~6.6)!
    addPartition(12.15, 2.5, 0.14, 0.85);
    addDoorHeader(12.15, 3.35, 0.14, 1.35);
    addPartition(12.15, 4.7, 0.14, 1.9);
    // 3연동 슬라이딩 중문 (dark slim aluminum frame + translucent glass panels)
    const jungmunFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.15, 1.35), materials.darkFrame);
    jungmunFrame.position.set(ox + 12.22, 0.24 + 1.075, oz + 4.025);
    houseDynamicGroup.add(jungmunFrame);
    const jungmunGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.92, 1.12), materials.glass);
    jungmunGlass.position.set(ox + 12.22, 0.24 + 1.08, oz + 4.025);
    houseDynamicGroup.add(jungmunGlass);

    const furnWood = new THREE.MeshStandardMaterial({ color: '#8f6b47', roughness: 0.7 });
    const furnFabric = new THREE.MeshStandardMaterial({ color: '#d8d2c7', roughness: 0.9 });
    const kitchenMat = new THREE.MeshStandardMaterial({ color: '#e5e7eb', roughness: 0.5 });

    const kBack = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.88, 0.65), kitchenMat);
    kBack.position.set(ox + 9.0, 0.68, oz + 0.72);
    houseDynamicGroup.add(kBack);
    const kIsland = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.88, 0.75), kitchenMat);
    kIsland.position.set(ox + 8.6, 0.68, oz + 1.85);
    houseDynamicGroup.add(kIsland);
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.74, 1.0), furnWood);
    table.position.set(ox + 8.8, 0.61, oz + 3.05);
    houseDynamicGroup.add(table);
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.75, 0.9), furnFabric);
    sofa.position.set(ox + 8.9, 0.62, oz + 5.0);
    houseDynamicGroup.add(sofa);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.55, 2.1), furnFabric);
    bed.position.set(ox + 1.45, 0.52, oz + 4.5);
    houseDynamicGroup.add(bed);

    // 3 ARCHITECTURAL ROOF STYLES: Ando Flat / Korean Modern Deep-Eave Gable / Passive Shed + Solar!
    const roofW = hw + HOUSE_SIZE.eaveOverhangOther * 2;
    const roofThick = HOUSE_SIZE.roofThickness;
    const roofY = 0.24 + H + roofThick / 2;

    if (config.archStyle === 'ando' || config.archStyle === 'yooCourtyard') {
      const roofNorth = new THREE.Mesh(new THREE.BoxGeometry(roofW, roofThick, 0.95), accentConcreteMat);
      roofNorth.position.set(0, roofY, oz - 0.35 + 0.475);
      roofNorth.castShadow = true;
      roofGroup.add(roofNorth);

      const skylight = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.14, 0.5), materials.glass);
      skylight.position.set(ox + 7.5, roofY + 0.08, oz + 0.85);
      roofGroup.add(skylight);

      const mainRoofDepth = hd + HOUSE_SIZE.eaveOverhangSouth - 0.75;
      const roofMain = new THREE.Mesh(new THREE.BoxGeometry(roofW, roofThick, mainRoofDepth), accentConcreteMat);
      roofMain.position.set(0, roofY, oz + 1.1 + mainRoofDepth / 2);
      roofMain.castShadow = true;
      roofMain.receiveShadow = true;
      roofGroup.add(roofMain);

      const soffit = new THREE.Mesh(new THREE.BoxGeometry(roofW - 0.16, 0.04, 1.35), materials.oakInterior);
      soffit.position.set(0, roofY - roofThick / 2 - 0.01, oz + hd + 0.52);
      roofGroup.add(soffit);
    } else if (config.archStyle === 'hanokModern') {
      // Korean Traditional-Inspired Modern Gable Roof with 1.45m deep overhanging wooden eaves & rafters (처마/서까래)
      const hanokTileMat = new THREE.MeshStandardMaterial({ color: '#374151', roughness: 0.62, metalness: 0.22 });
      const gableD = hd + 2.35; // 1.45m South eave + 0.9m North eave!
      const gableW = hw + 1.5;
      const peakH = 1.95;

      const gShape = new THREE.Shape();
      gShape.moveTo(-gableD / 2, 0);
      gShape.lineTo(gableD / 2, 0);
      gShape.lineTo(0, peakH);
      gShape.closePath();
      const gGeom = new THREE.ExtrudeGeometry(gShape, { depth: gableW, bevelEnabled: false });
      gGeom.translate(0, 0.24 + H - 0.05, -gableW / 2);
      gGeom.rotateY(Math.PI / 2);
      const hanokRoof = new THREE.Mesh(gGeom, hanokTileMat);
      hanokRoof.position.z = 0.28; // shifted South for deeper 1.45m South rain/sun eave!
      hanokRoof.castShadow = true;
      hanokRoof.receiveShadow = true;
      roofGroup.add(hanokRoof);

      // Warm exposed wooden rafter underside (처마 목재 서까래 + 툇마루 데크)
      const rafterMat = new THREE.MeshStandardMaterial({ color: '#a1754c', roughness: 0.72 });
      for (let i = -7; i <= 7; i++) {
        const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 1.55), rafterMat);
        rafter.position.set(i * 0.98, 0.24 + H - 0.06, oz + hd + 0.72);
        roofGroup.add(rafter);
      }
      // Warm wooden Toenmaru (툇마루) porch deck along South facade
      const toenmaru = new THREE.Mesh(new THREE.BoxGeometry(hw + 0.3, 0.14, 1.4), materials.oakInterior);
      toenmaru.position.set(0, 0.22, oz + hd + 0.7);
      toenmaru.receiveShadow = true;
      houseDynamicGroup.add(toenmaru);
    } else if (config.archStyle === 'passiveShed' || config.archStyle === 'geniusPavilion') {
      // Passive Shed Roof (외쪽지붕) tilted toward South + North Clerestory High Windows + 3kW Rooftop Solar Panels!
      const shedSlope = 0.21; // ~12 deg optimal rain/snow runoff & solar tilt
      const shedRoofMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.5, metalness: 0.35 });
      const shedDepth = hd + 1.85;
      const shedRoof = new THREE.Mesh(new THREE.BoxGeometry(roofW + 0.4, 0.28, shedDepth), shedRoofMat);
      shedRoof.position.set(0, 0.24 + H + 0.85, 0.35);
      shedRoof.rotation.x = shedSlope;
      shedRoof.castShadow = true;
      shedRoof.receiveShadow = true;
      roofGroup.add(shedRoof);

      // High North Clerestory glass band (고측창 — zero roof penetration, zero leak risk!)
      const clerestory = new THREE.Mesh(new THREE.BoxGeometry(hw - 0.6, 1.15, 0.12), materials.glass);
      clerestory.position.set(0, 0.24 + H + 0.75, oz + 0.22);
      roofGroup.add(clerestory);

      // 3kW Rooftop Solar Panel Array (6 panels on South-facing roof slope)
      const solarMat = new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.18, metalness: 0.7 });
      for (let c = 0; c < 6; c++) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 2.2), solarMat);
        panel.position.set(-4.8 + c * 1.92, 0.24 + H + 0.84, 1.15);
        panel.rotation.x = shedSlope;
        roofGroup.add(panel);
      }
    }

    // Extra Signature Architectural Elements for the 3 New Competition Styles!
    if (config.archStyle === 'geniusPavilion') {
      // ★ Genius Solution: Slim Black Steel Umbrella Canopy linking House West-South toward 10-pyeong Nongmak & Basalt Rain Garden!
      const steelCanopy = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.12, 8.8), materials.darkFrame);
      steelCanopy.position.set(ox - 2.6, 0.24 + H - 0.1, oz + hd + 3.8);
      steelCanopy.castShadow = true;
      roofGroup.add(steelCanopy);
      [
        [ox - 5.1, oz + hd + 7.9],
        [ox - 0.2, oz + hd + 7.9],
      ].forEach(([px, pz]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.12, H - 0.1, 0.12), materials.darkFrame);
        col.position.set(px, 0.24 + (H - 0.1) / 2, pz);
        col.castShadow = true;
        houseDynamicGroup.add(col);
      });
      // Low dark basalt block privacy wall shielding West warehouse
      const basaltWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 1.8, 11.5),
        new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.92 })
      );
      basaltWall.position.set(ox - 5.2, 0.9, oz + hd + 2.4);
      basaltWall.castShadow = true;
      houseDynamicGroup.add(basaltWall);
    } else if (config.archStyle === 'yooCourtyard') {
      // Yoo Hyunjoon: Brick Privacy Courtyard Wall + Covered Timber Breezeway Colonnade + Large Outdoor Living Deck!
      const brickFence = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.0, 12.0), materials.warmBrick);
      brickFence.position.set(ox - 2.2, 1.0, oz + hd + 3.2);
      brickFence.castShadow = true;
      houseDynamicGroup.add(brickFence);

      const breezewayRoof = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 9.5), materials.darkFrame);
      breezewayRoof.position.set(ox - 0.9, 0.24 + H - 0.2, oz + hd + 4.5);
      breezewayRoof.castShadow = true;
      roofGroup.add(breezewayRoof);

      const outdoorDeck = new THREE.Mesh(new THREE.BoxGeometry(hw + 2.2, 0.16, 4.2), materials.oakInterior);
      outdoorDeck.position.set(-0.6, 0.16, oz + hd + 2.1);
      outdoorDeck.receiveShadow = true;
      houseDynamicGroup.add(outdoorDeck);
    } else if (config.archStyle === 'localApt') {
      // Local Architect Standard Suburban Gable Roof (asphalt shingle)
      const shingleMat = new THREE.MeshStandardMaterial({ color: '#44403c', roughness: 0.9 });
      const gD = hd + 1.2;
      const gW = hw + 0.9;
      const gShape = new THREE.Shape();
      gShape.moveTo(-gD / 2, 0);
      gShape.lineTo(gD / 2, 0);
      gShape.lineTo(0, 1.75);
      gShape.closePath();
      const gGeom = new THREE.ExtrudeGeometry(gShape, { depth: gW, bevelEnabled: false });
      gGeom.translate(0, 0.24 + H - 0.05, -gW / 2);
      gGeom.rotateY(Math.PI / 2);
      const localRoof = new THREE.Mesh(gGeom, shingleMat);
      localRoof.castShadow = true;
      roofGroup.add(localRoof);
    }

    // Optional Starry-Sky Attic Pavilion (5.5평, 15° sloped skylight)
    const atticX = ox + 5.6;
    const atticZ = oz + 2.3;
    const atticBaseY = roofY + roofThick / 2;
    const atticW = 4.8;
    const atticD = 3.6;
    const atticH = 1.85;

    const atticWallN = new THREE.Mesh(new THREE.BoxGeometry(atticW, atticH + 0.25, 0.24), accentConcreteMat);
    atticWallN.position.set(atticX, atticBaseY + (atticH + 0.25) / 2, atticZ - atticD / 2 + 0.12);
    atticWallN.castShadow = true;
    atticGroup.add(atticWallN);

    const atticWallW = new THREE.Mesh(new THREE.BoxGeometry(0.24, atticH, atticD), accentConcreteMat);
    atticWallW.position.set(atticX - atticW / 2 + 0.12, atticBaseY + atticH / 2, atticZ);
    atticWallW.castShadow = true;
    atticGroup.add(atticWallW);

    const atticWallE = new THREE.Mesh(new THREE.BoxGeometry(0.24, atticH, atticD), mainExteriorMat);
    atticWallE.position.set(atticX + atticW / 2 - 0.12, atticBaseY + atticH / 2, atticZ);
    atticWallE.castShadow = true;
    atticGroup.add(atticWallE);

    const atticSouthWin = new THREE.Mesh(new THREE.BoxGeometry(atticW - 0.48, atticH - 0.45, 0.08), materials.glass);
    atticSouthWin.position.set(atticX, atticBaseY + (atticH - 0.45) / 2 + 0.15, atticZ + atticD / 2 - 0.1);
    atticGroup.add(atticSouthWin);

    const slopeAngle = 0.24;
    const atticRoofLeft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.2, atticD + 0.5), accentConcreteMat);
    atticRoofLeft.position.set(atticX - atticW / 2 + 0.5, atticBaseY + atticH, atticZ);
    atticRoofLeft.rotation.x = slopeAngle;
    atticRoofLeft.castShadow = true;
    atticGroup.add(atticRoofLeft);

    const atticRoofRight = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.2, atticD + 0.5), accentConcreteMat);
    atticRoofRight.position.set(atticX + atticW / 2 - 0.5, atticBaseY + atticH, atticZ);
    atticRoofRight.rotation.x = slopeAngle;
    atticRoofRight.castShadow = true;
    atticGroup.add(atticRoofRight);

    const starSkylight = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, atticD - 0.5), materials.glass);
    starSkylight.position.set(atticX, atticBaseY + atticH + 0.04, atticZ);
    starSkylight.rotation.x = slopeAngle;
    atticGroup.add(starSkylight);

    const starFrameBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, atticD - 0.5), materials.darkFrame);
    starFrameBar.position.set(atticX, atticBaseY + atticH + 0.05, atticZ);
    starFrameBar.rotation.x = slopeAngle;
    atticGroup.add(starFrameBar);
  }, [config.structure, config.archStyle, config.windowStyle]);

  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;

    const {
      scene,
      sunLight,
      sunOrb,
      hemiLight,
      interiorWarmLight,
      starField,
      roofGroup,
      atticGroup,
      splitLineMesh,
      nongmakGroup,
      outdoorKitchenGroup,
      waterBasinGroup,
      basaltGardenGroup,
      sightlineGroup,
      barrierFreeGroup,
    } = objs;

    roofGroup.visible = config.showRoof;
    atticGroup.visible = config.hasAttic && config.showRoof;
    sightlineGroup.visible = config.showSightlines;
    barrierFreeGroup.visible = config.showBarrierFree;

    const splitZ = getConversionSplitZ(config.conversionPyeong);
    const [minX, maxX] = getSiteXSpanAtZ(splitZ);
    splitLineMesh.position.set((minX + maxX) / 2, 0.06, splitZ);
    splitLineMesh.scale.x = (maxX - minX) / 20.0;

    nongmakGroup.position.set(config.nongmakPos.x, 0, config.nongmakPos.z);
    outdoorKitchenGroup.position.set(config.nongmakPos.x + 4.3, 0, config.nongmakPos.z - 2.2);
    outdoorKitchenGroup.visible = config.hasOutdoorKitchen;
    waterBasinGroup.visible = config.hasWaterBasin;
    basaltGardenGroup.visible = !config.hasWaterBasin;

    if (config.nightMode) {
      const nightColor = new THREE.Color('#0b132b');
      scene.background = nightColor;
      if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(nightColor);
      sunLight.intensity = 0.14;
      sunLight.color.set('#93c5fd');
      sunLight.position.set(-18, 36, 22);
      sunOrb.visible = false;
      hemiLight.intensity = 0.2;
      interiorWarmLight.intensity = 2.6;
      starField.visible = true;
      return;
    }

    starField.visible = false;
    interiorWarmLight.intensity = 0;

    const { altitudeDeg, azimuthDeg } = computeSunPosition(config.season, config.solarHour);
    const altRad = (Math.max(3, altitudeDeg) * Math.PI) / 180;
    const azLocalRad = ((azimuthDeg - config.northAngleDeg) * Math.PI) / 180;

    const radius = 58;
    const sx = radius * Math.cos(altRad) * Math.sin(azLocalRad);
    const sy = radius * Math.sin(altRad);
    const sz = -radius * Math.cos(altRad) * Math.cos(azLocalRad);

    sunLight.position.set(sx, sy, sz);
    sunOrb.position.set(sx * 1.35, sy * 1.35, sz * 1.35);
    sunOrb.visible = config.showSunRay && altitudeDeg > 0;

    const elevNorm = Math.max(0, Math.min(1, altitudeDeg / 45));
    const skyColor = new THREE.Color('#c8b6a6').lerp(new THREE.Color('#d6e5f2'), elevNorm);
    if (altitudeDeg <= 1) skyColor.set('#2c3a4f');
    scene.background = skyColor;
    if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(skyColor);
    sunLight.intensity = altitudeDeg <= 0 ? 0.15 : 0.8 + elevNorm * 1.45;
    sunLight.color.set('#ffcf96').lerp(new THREE.Color('#fff9ee'), elevNorm);
    hemiLight.intensity = altitudeDeg <= 0 ? 0.25 : 0.45 + elevNorm * 0.25;
  }, [
    config.showRoof,
    config.hasAttic,
    config.hasOutdoorKitchen,
    config.hasWaterBasin,
    config.nightMode,
    config.showSightlines,
    config.showBarrierFree,
    config.conversionPyeong,
    config.nongmakPos,
    config.season,
    config.solarHour,
    config.northAngleDeg,
    config.showSunRay,
  ]);

  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;
    objs.controls.autoRotate = Boolean(autoTour);
    objs.controls.autoRotateSpeed = 0.85;
  }, [autoTour]);

  useEffect(() => {
    const objs = sceneObjectsRef.current;
    if (!objs) return;
    const preset = CAMERA_PRESETS[cameraPreset];
    objs.camera.position.set(...preset.pos);
    objs.controls.target.set(...preset.target);
    objs.controls.update();
  }, [cameraPreset, cameraTrigger]);

  const sun = computeSunPosition(config.season, config.solarHour);
  const hourInt = Math.floor(config.solarHour);
  const minInt = Math.round((config.solarHour - hourInt) * 60);
  const timeStr = `${String(hourInt).padStart(2, '0')}:${String(minInt).padStart(2, '0')}`;

  return (
    <div className="scene3d-wrap">
      <div ref={containerRef} className="scene3d-canvas" />
      {easyMode ? (
        <div className="easy-scene-caption">
          {cameraPreset === 'livingView'
            ? '🪟 거실 소파에 앉아 남쪽 운악산을 바라본 실제 시선입니다'
            : autoTour
              ? '🏠 집 주변을 천천히 한 바퀴 자동 구경 중입니다'
              : '🏠 손가락으로 화면을 밀어 집 주변을 자유롭게 돌려보세요'}
        </div>
      ) : (
        <div className="scene3d-hud">
        <div className="hud-pill">
          <strong>3D 안도 다다오 뷰어 (경계 평행 남동향 19.5° · 운악산 정면)</strong>
          <span>
            {config.nightMode
              ? '포천 화현면 야간 별자리 모드 ★'
              : `방위 N ${config.northAngleDeg}° · 태양 고도 ${Math.max(0, sun.altitudeDeg).toFixed(1)}° (${timeStr})`}
          </span>
        </div>
        <div className="hud-hint">드래그: 회전 · 우클릭: 이동 · 스크롤: 줌</div>
        </div>
      )}
    </div>
  );
};
