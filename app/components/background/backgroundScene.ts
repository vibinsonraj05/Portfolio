import * as THREE from "three";

function createCircuit(lanes: number, dustCount: number) {
  const traceVertices: number[] = [];
  const traceColors: number[] = [];
  const positions: number[] = [];
  const traits: number[] = [];
  const cyan = new THREE.Color(0x57c8ec);
  const violet = new THREE.Color(0x9475e0);

  for (const side of [-1, 1]) {
    const color = side === -1 ? cyan : violet;
    for (let lane = 0; lane < lanes; lane++) {
      const y = -6.8 + (lane / (lanes - 1)) * 13.6;
      const reach = .25 + ((lane * 7 + (side === 1 ? 2 : 0)) % 9) * .042;
      const bend = lane % 2 === 0 ? .65 : -.65;
      const z = -2.6 + (lane % 3) * .75;
      const route = [
        new THREE.Vector3(side * 1.18, y, z),
        new THREE.Vector3(side * (.95 - reach * .28), y, z),
        new THREE.Vector3(side * (.87 - reach * .28), y + bend, z),
        new THREE.Vector3(side * (.96 - reach), y + bend, z),
      ];
      const end = route[route.length - 1];
      positions.push(end.x, end.y, end.z);
      traits.push(1, lane * .21, side);

      for (let index = 0; index < route.length - 1; index++) {
        const from = route[index];
        const to = route[index + 1];
        traceVertices.push(from.x, from.y, from.z, to.x, to.y, to.z);
        traceColors.push(color.r, color.g, color.b, color.r, color.g, color.b);

        const samples = index === 1 ? 7 : 22;
        for (let step = 0; step < samples; step++) {
          const t = step / samples;
          positions.push(THREE.MathUtils.lerp(from.x, to.x, t), THREE.MathUtils.lerp(from.y, to.y, t), z);
          traits.push(2, (index + t) / 3 + lane * .37, side);
        }
      }
    }
  }

  let seed = 1531;
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let index = 0; index < dustCount; index++) {
    positions.push((random() - .5) * 2.1, (random() - .5) * 15, -4 - random());
    traits.push(0, random(), index % 2 ? 1 : -1);
  }

  const traceGeometry = new THREE.BufferGeometry();
  traceGeometry.setAttribute("position", new THREE.Float32BufferAttribute(traceVertices, 3));
  traceGeometry.setAttribute("color", new THREE.Float32BufferAttribute(traceColors, 3));
  const traces = new THREE.LineSegments(traceGeometry,
    new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .32, depthWrite: false }),
  );

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aTraits", new THREE.Float32BufferAttribute(traits, 3));
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uDpr: { value: 1 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aTraits;
      uniform float uTime;
      uniform float uDpr;
      varying float vOpacity;
      varying vec3 vTint;

      void main() {
        vTint = aTraits.z < 0.0 ? vec3(.24, .76, .94) : vec3(.6, .39, .94);
        if (aTraits.x > 1.5) {
          float phase = fract(aTraits.y - uTime * .13);
          vOpacity = (1.0 - smoothstep(.01, .12, phase)) * .80;
          gl_PointSize = 2.9 * uDpr;
        } else if (aTraits.x > .5) {
          vOpacity = .60 + .17 * sin(uTime * .85 + aTraits.y * 15.0);
          gl_PointSize = 6.0 * uDpr;
        } else {
          vOpacity = .16 + aTraits.y * .22;
          gl_PointSize = (1.5 + aTraits.y * 1.7) * uDpr;
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying float vOpacity;
      varying vec3 vTint;

      void main() {
        float radius = length(gl_PointCoord - .5);
        float halo = 1.0 - smoothstep(.08, .5, radius);
        gl_FragColor = vec4(vTint, halo * vOpacity);
      }
    `,
  });
  const points = new THREE.Points(geometry, material);
  const group = new THREE.Group();
  group.add(traces, points);
  return { group, points, traces };
}

function globeGeometry() {
  const points: number[] = [];
  const segments = 40;
  function loop(pointAt: (step: number) => number[]) {
    for (let step = 0; step < segments; step++) {
      points.push(...pointAt(step / segments), ...pointAt((step + 1) / segments));
    }
  }

  for (let band = -4; band <= 4; band++) {
    const phi = band * Math.PI / 11;
    loop((step) => {
      const angle = step * Math.PI * 2;
      return [Math.cos(phi) * Math.cos(angle), Math.sin(phi), Math.cos(phi) * Math.sin(angle)];
    });
  }
  for (let slice = 0; slice < 8; slice++) {
    const longitude = slice * Math.PI / 8;
    loop((step) => {
      const angle = step * Math.PI * 2;
      return [Math.cos(angle) * Math.cos(longitude), Math.sin(angle), Math.cos(angle) * Math.sin(longitude)];
    });
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  return geometry;
}

const cubePlacements = [
  [-.81, 4.15, -1.6, .87],
  [.66, -1.7, -.25, .94],
  [.34, 4.8, -3.8, .55],
  [-.9, -2.5, -2.4, .62],
  [.96, 2.0, -3.0, .48],
];

export function mountBackgroundScene(host: HTMLDivElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!context) return;

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0x000000, 0);
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, .1, 60);
  camera.position.z = 18;
  const world = new THREE.Group();
  scene.add(world, new THREE.AmbientLight(0x9bb9ff, 1.3));
  const light = new THREE.DirectionalLight(0x789aff, 2.0);
  light.position.set(1, 4, 7);
  scene.add(light);

  const desktopCircuit = createCircuit(12, 52);
  const mobileCircuit = createCircuit(6, 18);
  const circuits = [desktopCircuit, mobileCircuit];
  world.add(desktopCircuit.group, mobileCircuit.group);

  const globe = new THREE.LineSegments(
    globeGeometry(),
    new THREE.LineBasicMaterial({ color: 0x6083cc, transparent: true, opacity: .23, depthWrite: false }),
  );
  world.add(globe);

  const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
  const edges = new THREE.EdgesGeometry(boxGeometry);
  const glassMaterial = new THREE.MeshPhongMaterial({
    color: 0x527ec2, transparent: true, opacity: .15, shininess: 90, depthWrite: false,
  });
  const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x8facf9, transparent: true, opacity: .48, depthWrite: false });
  const cubes = cubePlacements.map(() => {
    const cube = new THREE.Group();
    cube.add(new THREE.Mesh(boxGeometry, glassMaterial), new THREE.LineSegments(edges, edgeMaterial));
    world.add(cube);
    return cube;
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  const target = new THREE.Vector2();
  let narrow = false;
  let halfWidth = 10;
  let lost = false;
  let frame = 0;
  let elapsed = 0;
  let previousFrame = 0;
  let scroll = 0;
  let displayedScroll = 0;

  function draw() {
    const motion = !reducedMotion.matches;
    const time = motion ? elapsed : 0;
    const parallax = motion && !narrow && finePointer.matches;
    world.position.x += ((parallax ? target.x * .48 : 0) - world.position.x) * .08;
    world.position.y += ((parallax ? target.y * .27 : 0) - world.position.y) * .08;
    if (!motion) world.position.set(0, 0, 0);
    displayedScroll += (scroll - displayedScroll) * .07;
    const progress = motion ? displayedScroll : 0;

    for (const circuit of circuits) circuit.points.material.uniforms.uTime.value = time;
    globe.position.set(halfWidth * (narrow ? .66 : .19), 2.05 - progress * .7, -3.6);
    globe.rotation.set(-.28, time * .085 + progress * .45, -.23);

    cubes.forEach((cube, index) => {
      const [x, y, z] = cubePlacements[index];
      const phase = index * 1.65;
      cube.position.set(halfWidth * x, y + Math.sin(time * .56 + phase) * .20 + progress * .46, z);
      cube.rotation.set(.32 + time * .075 + phase, .48 + time * .11 + phase, .24 + index * .23);
    });
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (previousFrame && now - previousFrame < (narrow ? 40 : 29)) return;
    if (previousFrame) elapsed += Math.min((now - previousFrame) / 1000, .1);
    previousFrame = now;
    draw();
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousFrame = 0;
    if (lost || document.hidden) return;
    draw();
    if (!reducedMotion.matches) frame = requestAnimationFrame(tick);
  }

  function resize() {
    if (lost || !host.clientHeight || !host.clientWidth) return;
    const width = host.clientWidth;
    const height = host.clientHeight;
    narrow = width < 720;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    halfWidth = Math.tan(Math.PI / 8) * camera.position.z * camera.aspect;
    const dpr = Math.min(window.devicePixelRatio, narrow ? 1 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    for (const circuit of circuits) {
      circuit.group.scale.x = halfWidth;
      circuit.points.material.uniforms.uDpr.value = dpr;
    }
    desktopCircuit.group.visible = !narrow;
    mobileCircuit.group.visible = narrow;
    globe.scale.setScalar(narrow ? Math.min(1.45, halfWidth * .49) : 2.45);
    cubes.forEach((cube, index) => {
      cube.visible = !narrow || index < 2;
      cube.scale.setScalar(cubePlacements[index][3] * (narrow ? .68 : 1));
    });
    syncAnimation();
  }

  function trackPointer(event: PointerEvent) {
    if (narrow || reducedMotion.matches || event.pointerType !== "mouse") return;
    target.set((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
  }

  function trackScroll() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    scroll = range > 0 ? window.scrollY / range : 0;
  }

  function loseContext(event: Event) {
    event.preventDefault();
    lost = true;
    canvas.hidden = true;
    syncAnimation();
  }

  function restoreContext() {
    lost = false;
    canvas.hidden = false;
    resize();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  document.addEventListener("visibilitychange", syncAnimation);
  reducedMotion.addEventListener("change", syncAnimation);
  window.addEventListener("pointermove", trackPointer, { passive: true });
  window.addEventListener("scroll", trackScroll, { passive: true });
  canvas.addEventListener("webglcontextlost", loseContext);
  canvas.addEventListener("webglcontextrestored", restoreContext);
  trackScroll();
  resize();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", syncAnimation);
    reducedMotion.removeEventListener("change", syncAnimation);
    window.removeEventListener("pointermove", trackPointer);
    window.removeEventListener("scroll", trackScroll);
    canvas.removeEventListener("webglcontextlost", loseContext);
    canvas.removeEventListener("webglcontextrestored", restoreContext);
    for (const resource of [
      ...circuits.flatMap(({ points, traces }) => [points.geometry, points.material, traces.geometry, traces.material]),
      globe.geometry, globe.material, boxGeometry, edges, glassMaterial, edgeMaterial,
    ]) resource.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
