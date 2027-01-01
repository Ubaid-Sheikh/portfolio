import * as THREE from "three";

/**
 * A watch movement that comes apart as the visitor scrolls.
 * Layers, front to back: hands, dial, gear train, escapement, barrels.
 */
export interface SceneHandle {
  /** 0 is the closed watch, 1 to 5 are the layers, 6 is closed again. Fractions move between them. */
  setProgress: (progress: number) => void;
  /** Pointer position, -1 to 1 on both axes. */
  setPointer: (x: number, y: number) => void;
  setRunning: (running: boolean) => void;
  dispose: () => void;
}

interface SceneOptions {
  canvas: HTMLCanvasElement;
  reducedMotion: boolean;
}

type LayerName = "hands" | "dial" | "gears" | "escapement" | "barrels";
type Finish = "gold" | "rose" | "steel" | "blued" | "dial" | "plate" | "ruby";

const WIDE_LAYOUT = 1024;
const TAU = Math.PI * 2;

/** Resting depth, and depth when the watch is fully open. */
const LAYERS: Record<LayerName, { closed: number; open: number }> = {
  hands: { closed: 0.46, open: 5.1 },
  dial: { closed: 0.3, open: 2.9 },
  gears: { closed: 0.02, open: 0.5 },
  escapement: { closed: 0.0, open: -1.7 },
  barrels: { closed: -0.3, open: -4.1 },
};

interface Stop {
  open: number;
  layer: LayerName | null;
  /** Parts already shown, raised out of the way. */
  lifted: LayerName[];
  /** Point to look at, inside the layer. */
  at: [number, number];
  turn: number;
  tilt: number;
  distance: number;
}

const STOPS: Stop[] = [
  { open: 0, layer: null, lifted: [], at: [0, 0], turn: -0.42, tilt: -0.16, distance: 16.2 },
  { open: 1, layer: "dial", lifted: [], at: [0.2, 0], turn: -0.8, tilt: -0.16, distance: 15.5 },
  { open: 1, layer: "hands", lifted: [], at: [0.5, 0.3], turn: -0.5, tilt: -0.14, distance: 11.5 },
  { open: 1, layer: "gears", lifted: ["hands", "dial"], at: [0.1, 0.05], turn: -0.5, tilt: -0.2, distance: 8 },
  { open: 1, layer: "escapement", lifted: ["hands", "dial", "gears"], at: [-0.25, -0.75], turn: -0.46, tilt: -0.24, distance: 6 },
  { open: 1, layer: "barrels", lifted: ["hands", "dial", "gears", "escapement"], at: [0, 0], turn: -0.4, tilt: -0.2, distance: 14.5 },
  { open: 0, layer: null, lifted: [], at: [0, 0], turn: -0.16, tilt: -0.1, distance: 16.2 },
];

const token = (name: string) => {
  const [r, g, b] = getComputedStyle(document.documentElement)
    .getPropertyValue(`--${name}`)
    .trim()
    .split(/\s+/)
    .map(Number);
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

/** Rests near each stop, then moves quickly to the next one. */
const settle = (progress: number) => {
  const base = Math.floor(progress);
  return base + THREE.MathUtils.smootherstep(progress - base, 0.2, 0.86);
};

const circlePath = (x: number, y: number, radius: number) => {
  const path = new THREE.Path();
  path.absarc(x, y, radius, 0, TAU, true);
  return path;
};

/** A toothed wheel with spokes. `pointed` gives the hooked teeth of an escape wheel. */
const gearGeometry = (radius: number, teeth: number, spokes: number, depth: number, pointed = false) => {
  const shape = new THREE.Shape();
  const height = pointed ? radius * 0.24 : Math.min(0.085, (TAU * radius) / teeth / 1.6);
  const root = radius - height / 2;
  const tip = radius + height / 2;
  const profile = pointed
    ? [[0, root], [0.12, root], [0.62, tip], [0.72, tip], [0.66, root]]
    : [[0, root], [0.22, root], [0.34, tip], [0.66, tip], [0.78, root]];
  for (let i = 0; i < teeth; i++) {
    profile.forEach(([part, r], j) => {
      const angle = ((i + part) / teeth) * TAU;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();

  const hub = radius * 0.24;
  const rim = root - radius * 0.14;
  const half = (radius * 0.075) as number;
  for (let i = 0; i < spokes; i++) {
    const from = (i / spokes) * TAU;
    const to = ((i + 1) / spokes) * TAU;
    const hole = new THREE.Path();
    hole.absarc(0, 0, rim, from + half / rim, to - half / rim, false);
    hole.absarc(0, 0, hub, to - half / hub, from + half / hub, true);
    hole.closePath();
    shape.holes.push(hole);
  }
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.008,
    bevelThickness: 0.01,
    bevelSegments: 2,
    curveSegments: 20,
  });
};

/** Flat ring or disc whose UVs run 0 to 1 across the full diameter. */
const discGeometry = (outer: number, inner: number, depth: number, bevel = 0.02) => {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, 0, TAU, false);
  if (inner > 0) shape.holes.push(circlePath(0, 0, inner));
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 120,
  });
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / (outer * 2) + 0.5, position.getY(i) / (outer * 2) + 0.5);
  }
  return geometry;
};

const heightTexture = (size: number, height: (x: number, y: number) => number) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(size, size);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const value = height((px / size) * 2 - 1, 1 - (py / size) * 2) * 255;
      const i = (py * size + px) * 4;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  return texture;
};

/** Engine-turned rays that ripple outward, the engraving used on fine watch dials. */
const guilloche = (x: number, y: number) => {
  const r = Math.hypot(x, y);
  const angle = Math.atan2(y, x);
  return 0.5 + 0.5 * Math.sin(angle * 168 + 1.5 * Math.sin(r * TAU * 11));
};

/** Broad diagonal stripes, the finish used on movement plates. */
const stripes = (x: number, y: number) => {
  const t = (((x * 0.8 + y * 0.6) * 6) % 1 + 1) % 1;
  return t < 0.94 ? t / 0.94 : (1 - t) / 0.06;
};

/** A dark studio with soft light panels, so the metal has something elegant to reflect. */
const studioEnvironment = (renderer: THREE.WebGLRenderer, ground: THREE.Color, sky: THREE.Color) => {
  const studio = new THREE.Scene();
  const disposables: { dispose: () => void }[] = [];
  const panel = (color: THREE.Color, strength: number, size: [number, number], at: [number, number, number]) => {
    const geometry = new THREE.PlaneGeometry(...size);
    const material = new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(strength), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
    disposables.push(geometry, material);
  };
  const shell = new THREE.SphereGeometry(20, 24, 16);
  const shellMaterial = new THREE.MeshBasicMaterial({ color: ground.clone().multiplyScalar(1.6), side: THREE.BackSide });
  studio.add(new THREE.Mesh(shell, shellMaterial));
  disposables.push(shell, shellMaterial);

  const warm = new THREE.Color(1, 0.93, 0.82);
  const cool = new THREE.Color(0.8, 0.88, 1);
  panel(warm, 8, [9, 2.6], [-5, 13, 4]);
  panel(warm, 7, [1.6, 12], [-15, 1, 0.5]);
  panel(cool, 5, [3, 12], [10, 1, 7]);
  panel(warm, 7, [12, 2.4], [2, 12, 4]);
  panel(cool, 3, [14, 2], [0, -11, 6]);
  panel(sky, 6, [10, 10], [0, 2, -14]);
  // Broad front light: flat faces would mirror a dark room without it.
  panel(warm, 0.62, [9, 12], [-12, 6, 9]);
  panel(warm, 1.15, [6, 5], [-11, 9, 7]);
  panel(cool, 0.5, [9, 12], [-14, 4, -5]);
  panel(cool, 0.9, [12, 12], [5, 3, 14]);
  panel(warm, 4, [1, 10], [-3, 3, 15]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(studio, 0.02);
  pmrem.dispose();
  disposables.forEach((item) => item.dispose());
  return target;
};

export function createWatchScene({ canvas, reducedMotion }: SceneOptions): SceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 80);
  const environment = studioEnvironment(renderer, token("midnight"), token("sapphire"));

  const key = new THREE.DirectionalLight(token("gilt"), 1.6);
  key.position.set(-5, 7, 11);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(window.innerWidth < WIDE_LAYOUT ? 1024 : 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, near: 1, far: 30 });
  scene.add(key, key.target);

  const disposables: { dispose: () => void }[] = [environment];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  const guillocheMap = keep(heightTexture(1200, guilloche));
  const stripesMap = keep(heightTexture(512, stripes));

  const gold = token("gold");
  const finishes: Record<Finish, THREE.MeshPhysicalMaterialParameters> = {
    gold: { color: gold.clone().lerp(new THREE.Color(1, 0.62, 0.25), 0.16), metalness: 1, roughness: 0.2 },
    rose: { color: new THREE.Color(0.86, 0.47, 0.33), metalness: 1, roughness: 0.24 },
    steel: { color: new THREE.Color(0.72, 0.75, 0.82), metalness: 1, roughness: 0.22 },
    blued: { color: new THREE.Color(0.05, 0.1, 0.5), metalness: 1, roughness: 0.16 },
    dial: {
      color: token("sapphire").lerp(new THREE.Color(0.02, 0.05, 0.22), 0.4),
      metalness: 0.86,
      roughness: 0.3,
      bumpMap: guillocheMap,
      bumpScale: 0.9,
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
    plate: {
      color: new THREE.Color(0.3, 0.33, 0.43),
      metalness: 1,
      roughness: 0.34,
      bumpMap: stripesMap,
      bumpScale: 1.4,
    },
    ruby: { color: new THREE.Color(0.36, 0.004, 0.04), metalness: 0.1, roughness: 0.1, clearcoat: 1, emissive: new THREE.Color(0.07, 0, 0.008) },
  };

  // Every layer owns its materials, so a layer can step into the light alone.
  const materials = new Map<string, { material: THREE.MeshPhysicalMaterial; layer: LayerName; color: THREE.Color }>();
  const finish = (layer: LayerName, name: Finish) => {
    const id = `${layer}-${name}`;
    const known = materials.get(id);
    if (known) return known.material;
    const material = keep(new THREE.MeshPhysicalMaterial({ ...finishes[name], envMap: environment.texture }));
    materials.set(id, { material, layer, color: material.color.clone() });
    return material;
  };

  const watch = new THREE.Group();
  scene.add(watch);
  const layers = {} as Record<LayerName, THREE.Group>;
  (Object.keys(LAYERS) as LayerName[]).forEach((name) => {
    layers[name] = new THREE.Group();
    watch.add(layers[name]);
  });

  const add = (
    layer: LayerName,
    look: Finish,
    geometry: THREE.BufferGeometry,
    at: [number, number, number] = [0, 0, 0],
    parent: THREE.Object3D = layers[layer],
  ) => {
    const mesh = new THREE.Mesh(keep(geometry), finish(layer, look));
    mesh.position.set(...at);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const along = (geometry: THREE.BufferGeometry) => geometry.rotateX(Math.PI / 2);

  const addJewel = (layer: LayerName, x: number, y: number, z: number, size = 0.085) => {
    add(layer, "gold", new THREE.TorusGeometry(size * 1.25, size * 0.32, 12, 40), [x, y, z]);
    add(layer, "ruby", new THREE.SphereGeometry(size, 24, 16).scale(1, 1, 0.45), [x, y, z]);
  };

  const addScrew = (layer: LayerName, x: number, y: number, z: number, turn: number) => {
    const head = add(layer, "blued", along(new THREE.CylinderGeometry(0.085, 0.09, 0.06, 28)), [x, y, z]);
    const slot = add(layer, "steel", new THREE.BoxGeometry(0.15, 0.018, 0.01), [0, 0, 0.03], head);
    slot.rotation.z = turn;
  };

  /* Dial */
  const DIAL_OUTER = 2.74;
  const DIAL_INNER = 1.66;
  add("dial", "dial", discGeometry(DIAL_OUTER, DIAL_INNER, 0.05));
  add("dial", "gold", new THREE.TorusGeometry(DIAL_INNER, 0.035, 16, 160), [0, 0, 0.06]);
  add("dial", "gold", new THREE.TorusGeometry(2.56, 0.008, 8, 200), [0, 0, 0.073]);
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * TAU;
    const hour = i % 5 === 0;
    const quarter = i % 15 === 0;
    const length = quarter ? 0.62 : hour ? 0.5 : 0.07;
    const radius = hour ? 2.44 - length / 2 : 2.63;
    const geometry = hour
      ? new THREE.CylinderGeometry(0.05, quarter ? 0.05 : 0.036, length, 4, 1).rotateY(Math.PI / 4).scale(1, 1, 0.8)
      : new THREE.BoxGeometry(0.014, length, 0.02);
    const mark = add("dial", "gold", geometry, [Math.sin(angle) * radius, Math.cos(angle) * radius, hour ? 0.105 : 0.075]);
    mark.rotation.z = -angle;
    mark.castShadow = hour;
  }

  /* Hands */
  const handGeometry = (length: number, width: number, tail: number) => {
    // Four facets that meet in a raised ridge.
    const ridge = 0.045;
    const points = [
      [0, length, 0], [width, 0, 0], [0, 0, ridge],
      [0, 0, ridge], [-width, 0, 0], [0, length, 0],
      [width, 0, 0], [0, -tail, 0], [0, 0, ridge],
      [0, 0, ridge], [0, -tail, 0], [-width, 0, 0],
      [0, length, 0], [-width, 0, 0], [width, 0, 0],
      [0, -tail, 0], [width, 0, 0], [-width, 0, 0],
    ].flat();
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    geometry.computeVertexNormals();
    return geometry;
  };
  const hourHand = add("hands", "gold", handGeometry(1.5, 0.13, 0.36));
  const minuteHand = add("hands", "gold", handGeometry(2.3, 0.1, 0.42), [0, 0, 0.07]);
  const secondHand = new THREE.Group();
  secondHand.position.z = 0.15;
  layers.hands.add(secondHand);
  add("hands", "steel", new THREE.BoxGeometry(0.022, 2.95, 0.014), [0, 0.9, 0], secondHand);
  add("hands", "steel", new THREE.TorusGeometry(0.11, 0.022, 12, 40), [0, -0.66, 0], secondHand);
  add("hands", "gold", along(new THREE.CylinderGeometry(0.1, 0.12, 0.24, 40)), [0, 0, 0.09]);
  add("hands", "ruby", new THREE.SphereGeometry(0.055, 20, 14), [0, 0, 0.21]);

  /* Gear train: each wheel drives the small pinion of the next one */
  const addWheel = (
    layer: LayerName,
    look: Finish,
    [x, y, z]: [number, number, number],
    radius: number,
    teeth: number,
    spokes: number,
    pinion?: { radius: number; teeth: number },
    pointed = false,
  ) => {
    const wheel = new THREE.Group();
    wheel.position.set(x, y, z);
    layers[layer].add(wheel);
    add(layer, look, gearGeometry(radius, teeth, spokes, 0.045, pointed), [0, 0, 0], wheel);
    if (pinion) add(layer, "steel", gearGeometry(pinion.radius, pinion.teeth, 0, 0.14), [0, 0, -0.16], wheel);
    add(layer, "steel", along(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 20)), [0, 0, 0], wheel);
    addJewel(layer, x, y, z + 0.09, 0.07);
    return wheel;
  };
  const centerWheel = addWheel("gears", "gold", [0, 0, 0.1], 0.78, 72, 5, { radius: 0.2, teeth: 14 });
  const thirdWheel = addWheel("gears", "rose", [0.9, 0.33, 0.0], 0.6, 60, 4, { radius: 0.18, teeth: 14 });
  const fourthWheel = addWheel("gears", "gold", [0.72, -0.41, 0.13], 0.5, 52, 5, { radius: 0.15, teeth: 12 });
  const idler = addWheel("gears", "steel", [-0.95, 0.2, -0.04], 0.42, 44, 4);
  const idlerSmall = addWheel("gears", "rose", [-0.72, 0.85, 0.02], 0.27, 28, 3);

  // A skeleton bridge that holds the train
  const bridgeCurve = new THREE.CatmullRomCurve3(
    [[-1.5, 0.52], [-0.95, 0.2], [0, 0], [0.9, 0.33], [1.55, 0.62]].map(([x, y]) => new THREE.Vector3(x, y, 0)),
  );
  const bridgeShape = new THREE.Shape();
  const spine = bridgeCurve.getSpacedPoints(40);
  const edge = (side: number) =>
    spine.map((point, i) => {
      const before = spine[Math.max(0, i - 1)];
      const after = spine[Math.min(spine.length - 1, i + 1)];
      const length = Math.hypot(after.x - before.x, after.y - before.y);
      const half = 0.05 + 0.05 * Math.cos((i / 40) * TAU * 4) ** 2;
      return [point.x - ((after.y - before.y) / length) * half * side, point.y + ((after.x - before.x) / length) * half * side];
    });
  [...edge(1), ...edge(-1).reverse()].forEach(([x, y], i) => (i ? bridgeShape.lineTo(x, y) : bridgeShape.moveTo(x, y)));
  add(
    "gears",
    "steel",
    new THREE.ExtrudeGeometry(bridgeShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.014, bevelSegments: 3 }),
    [0, 0, -0.2],
  );
  addScrew("gears", -1.47, 0.51, -0.12, 0.6);
  addScrew("gears", 1.5, 0.6, -0.12, 1.9);

  /* Escapement: escape wheel, pallet fork, balance and hairspring */
  const escapeWheel = addWheel("escapement", "steel", [0.34, -0.9, 0.12], 0.34, 15, 4, { radius: 0.1, teeth: 10 }, true);
  const BALANCE: [number, number] = [-0.55, -0.72];
  const balance = new THREE.Group();
  balance.position.set(...BALANCE, 0.06);
  layers.escapement.add(balance);
  add("escapement", "gold", new THREE.TorusGeometry(0.66, 0.045, 20, 120).scale(1, 1, 1.3), [0, 0, 0], balance);
  [0, TAU / 3, (TAU / 3) * 2].forEach((angle) => {
    const arm = add("escapement", "gold", new THREE.BoxGeometry(0.64, 0.05, 0.03).translate(0.32, 0, 0), [0, 0, 0], balance);
    arm.rotation.z = angle;
  });
  for (let i = 0; i < 12; i++) {
    const angle = ((i + 0.5) / 12) * TAU;
    const weight = add(
      "escapement",
      "gold",
      new THREE.CylinderGeometry(0.032, 0.032, 0.09, 16),
      [Math.cos(angle) * 0.74, Math.sin(angle) * 0.74, 0],
      balance,
    );
    weight.rotation.z = angle - Math.PI / 2;
  }
  const spiral = new THREE.CatmullRomCurve3(
    Array.from({ length: 220 }, (_, i) => {
      const t = i / 219;
      const angle = t * TAU * 6.5;
      const r = 0.08 + t * 0.34;
      return new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0);
    }),
  );
  const hairspring = add("escapement", "blued", new THREE.TubeGeometry(spiral, 900, 0.009, 6), [...BALANCE, 0.13]);
  add("escapement", "steel", along(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 20)), [...BALANCE, 0.04]);
  addJewel("escapement", ...BALANCE, 0.25, 0.085);

  const forkShape = new THREE.Shape();
  [[-0.02, -0.03], [0.34, -0.03], [0.42, -0.2], [0.49, -0.19], [0.43, 0], [0.49, 0.19], [0.42, 0.2], [0.34, 0.03], [-0.02, 0.03], [-0.1, 0.07], [-0.07, 0], [-0.1, -0.07]].forEach(
    ([x, y], i) => (i ? forkShape.lineTo(x, y) : forkShape.moveTo(x, y)),
  );
  const fork = add(
    "escapement",
    "steel",
    new THREE.ExtrudeGeometry(forkShape, { depth: 0.035, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008 }),
    [-0.42, -0.79, 0.06],
  );
  // The cock: one arm that holds the balance from above
  const cock = new THREE.Shape();
  cock.moveTo(-0.14, 0.02);
  cock.absarc(0, 0, 0.17, Math.PI * 0.95, Math.PI * 0.05, true);
  cock.bezierCurveTo(0.2, -0.3, 0.16, -0.5, 0.32, -0.78);
  cock.absarc(0, -0.86, 0.33, 0.25, Math.PI - 0.25, true);
  cock.bezierCurveTo(-0.16, -0.5, -0.2, -0.3, -0.14, 0.02);
  const cockMesh = add(
    "escapement",
    "steel",
    new THREE.ExtrudeGeometry(cock, { depth: 0.05, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 3, curveSegments: 32 }),
    [...BALANCE, 0.18],
  );
  cockMesh.rotation.z = -0.62;
  cockMesh.scale.set(0.8, 0.95, 0.7);
  const cockEnd = new THREE.Vector2(0, -0.86).rotateAround(new THREE.Vector2(), -0.62);
  addScrew("escapement", BALANCE[0] + cockEnd.x, BALANCE[1] + cockEnd.y, 0.25, 0.4);

  /* Barrels on the main plate, with the case around them */
  add("barrels", "plate", discGeometry(2.72, 0, 0.1, 0.03), [0, 0, -0.16]);
  const addBarrel = (x: number, y: number, radius: number, teeth: number) => {
    const barrel = new THREE.Group();
    barrel.position.set(x, y, 0.04);
    layers.barrels.add(barrel);
    add("barrels", "gold", gearGeometry(radius, teeth, 0, 0.06), [0, 0, 0], barrel);
    add("barrels", "gold", new THREE.TorusGeometry(radius * 0.84, 0.03, 16, 100), [0, 0, 0.09], barrel);
    // The mainspring
    const coil = new THREE.CatmullRomCurve3(
      Array.from({ length: 200 }, (_, i) => {
        const t = i / 199;
        const angle = t * TAU * 7;
        const r = radius * (0.24 + t * 0.52);
        return new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      }),
    );
    add("barrels", "blued", new THREE.TubeGeometry(coil, 700, 0.016, 6).scale(1, 1, 2.4), [0, 0, 0.1], barrel);
    add("barrels", "steel", along(new THREE.CylinderGeometry(radius * 0.17, radius * 0.17, 0.16, 6)), [0, 0, 0.1], barrel);
    return barrel;
  };
  const barrel = addBarrel(-0.66, 0.92, 0.94, 84);
  const smallBarrel = addBarrel(0.98, 0.78, 0.66, 60);
  [[-1.9, -0.9], [-0.2, -2.1], [1.75, -1.1], [2.2, 0.7], [-2.3, 0.6], [0.15, 2.25]].forEach(([x, y], i) => addScrew("barrels", x, y, 0, i * 1.1));
  [[-0.55, -0.72], [0.34, -0.9], [0.72, -0.41]].forEach(([x, y]) => addJewel("barrels", x, y, -0.02, 0.1));

  const caseProfile = [
    [2.78, -0.5], [3.04, -0.5], [3.16, -0.38], [3.19, -0.1], [3.19, 0.28], [3.1, 0.42], [3.0, 0.5], [2.93, 0.52], [2.84, 0.46], [2.78, 0.34], [2.78, -0.5],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const caseRing = new THREE.Group();
  watch.add(caseRing);
  add("barrels", "gold", along(new THREE.LatheGeometry(caseProfile, 200)), [0, 0, 0], caseRing);
  const crown = add("barrels", "gold", gearGeometry(0.27, 26, 0, 0.26), [3.22, 0, -0.06], caseRing);
  crown.rotation.y = Math.PI / 2;

  /* Motion */
  let width = 0;
  let height = 0;
  let goal = 0;
  let current = 0;
  let frame = 0;
  let running = false;
  let started = 0;
  let quality = 1;
  let slowFrames = 0;
  let last = 0;
  const pointer = new THREE.Vector2();
  const lean = new THREE.Vector2();
  const focus = new THREE.Vector3();
  const nextFocus = new THREE.Vector3();
  const layerNames = Object.keys(LAYERS) as LayerName[];
  const glow = Object.fromEntries(layerNames.map((name) => [name, 1])) as Record<LayerName, number>;

  const resize = () => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) return;
    width = nextWidth;
    height = nextHeight;
    renderer.setPixelRatio(Math.max(1, Math.min(window.devicePixelRatio, width < WIDE_LAYOUT ? 1.5 : 1.75) * quality));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
  };

  const depthOf = (name: LayerName, open: number) => THREE.MathUtils.lerp(LAYERS[name].closed, LAYERS[name].open, open);
  const focusOf = (stop: Stop, open: number, out: THREE.Vector3) =>
    out.set(stop.at[0], stop.at[1], stop.layer ? depthOf(stop.layer, open) : 0);

  const turnParts = (time: number) => {
    const now = new Date();
    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;
    // Eight beats a second, like the real thing
    secondHand.rotation.z = -(Math.floor(seconds * 8) / 8 / 60) * TAU;
    minuteHand.rotation.z = -(minutes / 60) * TAU;
    hourHand.rotation.z = -(hours / 12) * TAU;
    if (reducedMotion) return;

    const swing = Math.sin(time * Math.PI * 2);
    balance.rotation.z = swing * 1.5;
    hairspring.rotation.z = swing * 0.3;
    hairspring.scale.setScalar(1 + swing * 0.045);
    fork.rotation.z = -0.08 + THREE.MathUtils.clamp(swing * 6, -1, 1) * 0.11;
    const beat = Math.floor(time * 2) + THREE.MathUtils.smoothstep((time * 2) % 1, 0, 0.18);
    escapeWheel.rotation.z = -(beat / 30) * TAU;
    // Ratios follow the tooth counts
    const fourth = beat * 0.03;
    fourthWheel.rotation.z = fourth * 2;
    thirdWheel.rotation.z = (-fourth * 2 * 12) / 60;
    centerWheel.rotation.z = (fourth * 2 * 12 * 14) / (60 * 72) + 0.02;
    idler.rotation.z = -centerWheel.rotation.z * (72 / 44);
    idlerSmall.rotation.z = -idler.rotation.z * (44 / 28);
    barrel.rotation.z = -time * 0.012;
    smallBarrel.rotation.z = time * 0.017;
  };

  const draw = (now: number) => {
    resize();
    if (!width) return;
    const time = now / 1000;
    if (running) started ||= time;
    // The same speed at any frame rate
    const step = Math.min(time - last, 0.1);
    const ease = (speed: number) => 1 - Math.exp(-speed * step);
    // Slow device: draw fewer pixels first, then go without shadows.
    slowFrames = Math.max(0, slowFrames + (step > 0.034 ? 1 : -2));
    if (running && slowFrames > 24 && quality > 0.5) {
      slowFrames = 0;
      quality -= 0.25;
      key.castShadow = quality > 0.5;
      width = 0;
      resize();
    }
    last = time;
    current = reducedMotion ? goal : current + (goal - current) * ease(6.5);
    const stage = reducedMotion ? Math.round(current) : settle(Math.min(current, 5.9999));
    const index = Math.min(Math.floor(stage), STOPS.length - 2);
    const mix = stage - index;
    const from = STOPS[index];
    const to = STOPS[index + 1];

    // On arrival the parts come together once.
    const intro = reducedMotion ? 0 : (1 - (started ? THREE.MathUtils.smootherstep(time - started, 0.1, 2.3) : 0)) * Math.max(0, 1 - current * 2);
    const open = Math.max(THREE.MathUtils.lerp(from.open, to.open, mix), intro * 0.62);
    layerNames.forEach((name) => {
      const lift = THREE.MathUtils.lerp(Number(from.lifted.includes(name)), Number(to.lifted.includes(name)), mix);
      layers[name].position.set(0, lift * 9, depthOf(name, open));
      layers[name].visible = lift < 0.99;
    });
    caseRing.position.z = open * LAYERS.barrels.open;

    lean.lerp(pointer, ease(3.8));
    const calm = 1 - open * 0.6;
    const turn = THREE.MathUtils.lerp(from.turn, to.turn, mix) - intro * 0.5;
    const tilt = THREE.MathUtils.lerp(from.tilt, to.tilt, mix);
    watch.rotation.set(tilt + lean.y * 0.16 * calm, turn + lean.x * 0.22 * calm, 0);

    focusOf(from, open, focus).lerp(focusOf(to, open, nextFocus), mix);
    if (intro > 0) focus.z += intro * 0.4;
    focus.applyEuler(watch.rotation);

    const wide = width >= WIDE_LAYOUT;
    const closed = 1 - Math.min(1, THREE.MathUtils.lerp(from.open, to.open, mix));
    // Keep the watch the same size against the shorter side of its area.
    const room = wide ? Math.min(1, (width * 0.62) / height) : Math.min(0.95, width / (height * 0.62));
    const distance = THREE.MathUtils.lerp(from.distance, to.distance, mix) / Math.max(0.42, room * (wide ? 1 : THREE.MathUtils.lerp(0.8, 0.7, closed)));
    camera.position.set(focus.x, focus.y, focus.z + distance);
    camera.lookAt(focus);
    camera.setViewOffset(
      width,
      height,
      wide ? -width * THREE.MathUtils.lerp(0.2, 0.225, closed) : 0,
      wide ? -height * 0.02 : height * (height < 700 ? 0.25 : 0.2),
      width,
      height,
    );
    key.position.set(focus.x - 5, focus.y + 7, focus.z + 11);
    key.target.position.copy(focus);

    const lit = open > 0.5 && intro === 0 ? STOPS[Math.round(stage)].layer : null;
    layerNames.forEach((name) => {
      glow[name] += ((lit === null || lit === name ? 1 : 0.34) - glow[name]) * (reducedMotion ? 1 : ease(5));
    });
    materials.forEach(({ material, layer, color }) => {
      material.color.copy(color).multiplyScalar(THREE.MathUtils.lerp(0.5, 1, glow[layer]));
      material.envMapIntensity = glow[layer];
    });

    turnParts(time);
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };

  // Compile the shaders now, so the first visible frame is smooth.
  draw(performance.now());

  return {
    setProgress: (progress) => {
      goal = THREE.MathUtils.clamp(progress, 0, STOPS.length - 1);
    },
    setPointer: (x, y) => {
      if (!reducedMotion) pointer.set(x, y);
    },
    setRunning: (next) => {
      if (next === running) return;
      running = next;
      if (running) frame = requestAnimationFrame(loop);
      else cancelAnimationFrame(frame);
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
    },
  };
}
