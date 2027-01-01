import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * The system a chat message travels through, left to right:
 * client, HAProxy, Node.js services, RabbitMQ, PostgreSQL and Redis, receivers.
 */
export interface SceneHandle {
  /** 0 is the overview, 1 to 5 are the journey stops. Fractions move between them. */
  setProgress: (progress: number) => void;
  setRunning: (running: boolean) => void;
  /** Sends one message through the system. `onStop` is called with the stop it reaches, 1 to 5. */
  send: (onStop: (stop: number) => void) => void;
  dispose: () => void;
}

interface SceneOptions {
  canvas: HTMLCanvasElement;
  labels: HTMLElement[];
  reducedMotion: boolean;
}

const WIDE_LAYOUT = 1024;
const SEND_DURATION = 4.2;

const token = (name: string) => {
  const [r, g, b] = getComputedStyle(document.documentElement)
    .getPropertyValue(`--${name}`)
    .trim()
    .split(/\s+/)
    .map(Number);
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
};

const vec = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const SPOTS = {
  sender: vec(-10, 0.3, 0.6),
  balancer: vec(-5.4, 0, 0),
  services: [vec(-1.2, 2.5, -0.6), vec(-1.2, 0, 0.4), vec(-1.2, -2.5, -0.6)],
  queue: vec(3.3, 0, 0),
  database: vec(8, 0.9, -0.4),
  cache: vec(7.4, -2.1, 1),
  receivers: [vec(12.4, 2, 0.4), vec(12.8, -0.3, 1.2), vec(12.2, -2.6, -0.2)],
};

const CAMERA_STOPS = [
  { target: vec(1.4, -0.2, 0), offset: vec(-13, 7, 18) },
  { target: SPOTS.sender, offset: vec(3.4, 1.4, 7.4) },
  { target: vec(-4, 0, 0), offset: vec(-7, 2.6, 10) },
  { target: SPOTS.queue, offset: vec(-4.8, 2.6, 7.6) },
  { target: vec(7.7, 0.2, 0), offset: vec(-3.8, 3.4, 11.4) },
  { target: vec(12.4, -0.3, 0.4), offset: vec(-5, 1.8, 11) },
];

/** Where the message is on its path, 0 to 1, at each stop. */
const MESSAGE_AT_STOP = [0, 0.015, 0.22, 0.6, 0.8, 1];

const samplePiecewise = (values: number[], at: number) => {
  const i = Math.min(Math.floor(at), values.length - 2);
  return THREE.MathUtils.lerp(values[i], values[i + 1], at - i);
};

/** Rests near each stop, then moves quickly to the next one. */
const settle = (progress: number) => {
  const base = Math.floor(progress);
  return base + THREE.MathUtils.smoothstep(progress - base, 0.22, 0.82);
};

export function createSystemScene({ canvas, labels, reducedMotion }: SceneOptions): SceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const colors = {
    pine: token("pine"),
    jade: token("jade"),
    link: token("link"),
    signal: token("signal"),
    frost: token("frost"),
  };
  scene.fog = new THREE.Fog(token("ink"), 18, 42);

  const key = new THREE.DirectionalLight(colors.frost, 2.4);
  key.position.set(-4, 9, 8);
  const rim = new THREE.DirectionalLight(colors.link, 3.2);
  rim.position.set(8, 3, -9);
  scene.add(key, rim);

  const disposables: { dispose: () => void }[] = [environment, room];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  // One body material and one light material per stop, so each stop can light up alone.
  const bodies = Array.from({ length: 5 }, () =>
    keep(
      new THREE.MeshPhysicalMaterial({
        color: colors.jade.clone().lerp(colors.pine, 0.4),
        metalness: 0.55,
        roughness: 0.28,
        clearcoat: 0.9,
        clearcoatRoughness: 0.2,
        emissive: colors.jade,
        emissiveIntensity: 0,
      }),
    ),
  );
  const lights = Array.from({ length: 5 }, () =>
    keep(new THREE.MeshStandardMaterial({ color: colors.pine, emissive: colors.link, emissiveIntensity: 0.6, roughness: 0.5 })),
  );

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, position: THREE.Vector3, parent: THREE.Object3D = scene) => {
    const mesh = new THREE.Mesh(keep(geometry), material);
    mesh.position.copy(position);
    parent.add(mesh);
    return mesh;
  };

  const addScreen = (stop: number, position: THREE.Vector3, size: [number, number], turn: number) => {
    const group = new THREE.Group();
    group.position.copy(position);
    group.rotation.y = turn;
    scene.add(group);
    const [width, height] = size;
    add(new RoundedBoxGeometry(width, height, 0.16, 5, 0.08), bodies[stop], vec(0, 0, 0), group);
    // Chat bubbles on the screen
    const rows = Math.max(3, Math.round(height / 0.5));
    for (let i = 0; i < rows; i++) {
      const mine = i % 3 === 1;
      const length = width * (mine ? 0.42 : 0.56);
      add(
        new RoundedBoxGeometry(length, 0.2, 0.04, 3, 0.02),
        lights[stop],
        vec((width * 0.84 - length) * (mine ? 0.5 : -0.5), height / 2 - 0.36 - i * ((height - 0.5) / rows), 0.1),
        group,
      );
    }
  };

  addScreen(0, SPOTS.sender, [1.5, 2.9], 0.5);

  // HAProxy: a gate every message passes through
  const ring = add(new THREE.TorusGeometry(1.25, 0.24, 24, 72), bodies[1], SPOTS.balancer);
  ring.rotation.y = Math.PI / 2;
  const innerRing = add(new THREE.TorusGeometry(0.92, 0.035, 12, 72), lights[1], SPOTS.balancer);
  innerRing.rotation.y = Math.PI / 2;

  // Node.js services: three servers
  SPOTS.services.forEach((spot) => {
    add(new RoundedBoxGeometry(1.7, 1.5, 1.7, 5, 0.14), bodies[1], spot);
    for (let i = 0; i < 3; i++) {
      add(new RoundedBoxGeometry(1.15, 0.07, 0.04, 2, 0.02), lights[1], spot.clone().add(vec(0, 0.36 - i * 0.36, 0.86)));
    }
  });

  // RabbitMQ: messages standing in line
  const plates: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    plates.push(
      add(
        new RoundedBoxGeometry(0.16, 1.7, 1.7, 5, 0.07),
        i % 2 ? bodies[2] : keep(bodies[2].clone()),
        SPOTS.queue.clone().add(vec((i - 3.5) * 0.44, 0, 0)),
      ),
    );
  }
  const evenPlates = plates.filter((_, i) => i % 2 === 0).map((plate) => plate.material as THREE.MeshPhysicalMaterial);

  // PostgreSQL: a cluster of three
  const addDisk = (spot: THREE.Vector3, radius: number, layers: number) => {
    for (let i = 0; i < layers; i++) {
      const at = spot.clone().add(vec(0, (i - (layers - 1) / 2) * 0.58, 0));
      add(new THREE.CylinderGeometry(radius, radius, 0.46, 56), bodies[3], at);
      add(new THREE.CylinderGeometry(radius * 0.985, radius * 0.985, 0.1, 56), lights[3], at.clone().add(vec(0, 0.28, 0)));
    }
  };
  addDisk(SPOTS.database, 0.95, 4);
  addDisk(SPOTS.database.clone().add(vec(1.5, -0.3, -1.9)), 0.78, 3);
  addDisk(SPOTS.database.clone().add(vec(-1.5, -0.3, -2.1)), 0.78, 3);
  const cache = add(new THREE.OctahedronGeometry(0.78), bodies[3], SPOTS.cache);

  addScreen(4, SPOTS.receivers[0], [2.7, 1.8], -0.35);
  addScreen(4, SPOTS.receivers[1], [1, 1.95], -0.2);
  addScreen(4, SPOTS.receivers[2], [2.5, 1.6], -0.45);

  // Connections
  const curve = (...points: THREE.Vector3[]) => new THREE.CatmullRomCurve3(points, false, "centripetal");
  const routes = SPOTS.services.flatMap((service, i) => [
    curve(
      SPOTS.sender,
      vec(-7.6, 0.15, 0.3),
      SPOTS.balancer,
      vec(-3.6, service.y * 0.55, service.z),
      service,
      vec(0.9, service.y * 0.45, service.z * 0.5),
      SPOTS.queue,
      vec(5.8, 0.4, -0.2),
      SPOTS.database,
      vec(10.2, (0.9 + SPOTS.receivers[i].y) / 2, 0),
      SPOTS.receivers[i],
    ),
  ]);
  const cacheRoute = curve(SPOTS.services[2], vec(3, -3.4, 1.4), SPOTS.cache, vec(9.8, -2.6, 0.8), SPOTS.receivers[2]);
  const wire = keep(
    new THREE.MeshBasicMaterial({ color: colors.link, transparent: true, opacity: 0.4 }),
  );
  [...routes, cacheRoute].forEach((route) => add(new THREE.TubeGeometry(route, 180, 0.022, 6), wire, vec(0, 0, 0)));

  // Background traffic
  const traffic = [...routes, cacheRoute].flatMap((route, r) =>
    Array.from({ length: 5 }, (_, i) => ({ route, phase: i / 5 + r * 0.07, speed: 0.035 + (r % 3) * 0.006 })),
  );
  const trafficMaterial = keep(new THREE.MeshBasicMaterial({ color: colors.link }));
  const trafficMesh = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(0.07, 12, 12)), trafficMaterial, traffic.length);
  trafficMesh.frustumCulled = false;
  trafficMesh.visible = !reducedMotion;
  scene.add(trafficMesh);

  // The message itself
  const messageMaterial = keep(new THREE.MeshBasicMaterial({ color: colors.signal }));
  const messageGeometry = keep(new THREE.SphereGeometry(0.2, 24, 24));
  const message = new THREE.Mesh(messageGeometry, messageMaterial);
  const messageLight = new THREE.PointLight(colors.signal, 26, 7, 1.7);
  // A faint copy that ignores depth keeps the message visible while it is inside something.
  const ghostMaterial = keep(
    new THREE.MeshBasicMaterial({ color: colors.signal, transparent: true, opacity: 0.85, depthTest: false }),
  );
  message.add(messageLight, new THREE.Mesh(messageGeometry, ghostMaterial));
  scene.add(message);
  const mainRoute = routes[1];

  const labelAnchors = [
    SPOTS.balancer.clone().add(vec(0, 1.75, 0)),
    SPOTS.services[0].clone().add(vec(0, 1.25, 0)),
    SPOTS.queue.clone().add(vec(0, -1.35, 0)),
    SPOTS.database.clone().add(vec(0, 1.75, 0)),
    SPOTS.cache.clone().add(vec(0, -1.25, 0)),
  ];
  const labelStops = [2, 2, 3, 4, 4];

  let width = 0;
  let height = 0;
  let goal = 0;
  let current = 0;
  let sendStart: number | null = null;
  let sendStop = 0;
  let onSendStop: ((stop: number) => void) | null = null;
  let frame = 0;
  let running = false;

  const resize = () => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight || (nextWidth === width && nextHeight === height)) return;
    width = nextWidth;
    height = nextHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < WIDE_LAYOUT ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Narrow screens need a wider view to fit the same objects.
    camera.fov = THREE.MathUtils.clamp(32 / Math.min(camera.aspect, 1) ** 0.75, 32, 58);
  };

  const scratch = new THREE.Vector3();
  const scratchTarget = new THREE.Vector3();
  const matrix = new THREE.Matrix4();

  const draw = (now: number) => {
    resize();
    if (!width) return;
    const time = now / 1000;
    current = reducedMotion ? goal : current + (goal - current) * 0.12;
    const stage = settle(current);
    const view = reducedMotion ? 0 : stage;

    const from = CAMERA_STOPS[Math.min(Math.floor(view), 4)];
    const to = CAMERA_STOPS[Math.min(Math.floor(view) + 1, 5)];
    const mix = view - Math.min(Math.floor(view), 4);
    scratchTarget.lerpVectors(from.target, to.target, mix);
    camera.position.lerpVectors(from.offset, to.offset, mix).add(scratchTarget);
    if (!reducedMotion) {
      camera.position.x += Math.sin(time * 0.25) * 0.25;
      camera.position.y += Math.sin(time * 0.33) * 0.15;
    }
    camera.lookAt(scratchTarget);
    // Keep the scene clear of the copy: right of it on wide screens, above it on narrow ones.
    const wide = width >= WIDE_LAYOUT;
    const overview = Math.max(0, 1 - view);
    camera.setViewOffset(
      width,
      height,
      wide ? -width * THREE.MathUtils.lerp(0.23, 0.19, overview) : 0,
      wide ? height * 0.12 * overview : height * 0.2,
      width,
      height,
    );

    // The message: sent from the hero button, or carried by the scroll position.
    if (sendStart !== null) {
      // The frame timestamp can be slightly older than the click.
      const t = THREE.MathUtils.clamp((time - sendStart) / SEND_DURATION, 0, 1);
      mainRoute.getPointAt(t, message.position);
      const reached = MESSAGE_AT_STOP.reduce((stop, at, i) => (i > 0 && t >= at - 0.02 ? i : stop), 0);
      if (reached > sendStop) {
        sendStop = reached;
        onSendStop?.(reached);
      }
      if (t === 1) sendStart = null;
    } else {
      mainRoute.getPointAt(samplePiecewise(MESSAGE_AT_STOP, stage), message.position);
    }
    const sending = sendStart !== null;
    message.visible = sending || stage > 0.05 || reducedMotion;
    message.scale.setScalar(reducedMotion ? 1 : 1 + Math.sin(time * 5) * 0.08);

    const active = sending ? sendStop : Math.round(stage);
    for (let i = 0; i < 5; i++) {
      const lit = active === i + 1;
      const glow = lights[i].emissiveIntensity;
      lights[i].emissiveIntensity = glow + ((lit ? 1.3 : 0.5) - glow) * 0.1;
      bodies[i].emissiveIntensity += ((lit ? 0.4 : 0) - bodies[i].emissiveIntensity) * 0.1;
    }
    evenPlates.forEach((material) => (material.emissiveIntensity = bodies[2].emissiveIntensity));

    if (!reducedMotion) {
      cache.rotation.y = time * 0.5;
      plates.forEach((plate, i) => (plate.position.y = Math.sin(time * 1.4 - i * 0.55) * 0.13));
      traffic.forEach(({ route, phase, speed }, i) => {
        route.getPointAt((phase + time * speed) % 1, scratch);
        trafficMesh.setMatrixAt(i, matrix.makeTranslation(scratch));
      });
      trafficMesh.instanceMatrix.needsUpdate = true;
    }

    renderer.render(scene, camera);

    labels.forEach((label, i) => {
      scratch.copy(labelAnchors[i]).project(camera);
      const x = (scratch.x * 0.5 + 0.5) * width;
      const y = (-scratch.y * 0.5 + 0.5) * height;
      label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      const shown = Math.round(view) === 0 ? wide : Math.round(view) === labelStops[i];
      label.style.opacity = shown ? "1" : "0";
    });
  };

  const loop = (now: number) => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };

  return {
    setProgress: (progress) => {
      goal = THREE.MathUtils.clamp(progress, 0, 5);
    },
    setRunning: (next) => {
      if (next === running) return;
      running = next;
      if (running) frame = requestAnimationFrame(loop);
      else cancelAnimationFrame(frame);
    },
    send: (onStop) => {
      sendStart = performance.now() / 1000;
      sendStop = 0;
      onSendStop = onStop;
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      disposables.forEach((item) => item.dispose());
      trafficMesh.dispose();
      renderer.dispose();
    },
  };
}
