// Haleema Sadia — Portfolio 3D hero (Three.js via CDN import map)
// Decorative only: the page stays fully readable if WebGL or the CDN is unavailable.
const container = document.getElementById("hero-3d");
const canvas = document.getElementById("hero-canvas");

function useFallback() {
  if (container) container.classList.add("webgl-fallback");
}

async function initHero3D() {
  if (!container || !canvas) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    useFallback();
    return;
  }

  let THREE;
  try {
    THREE = await import("three");
  } catch (error) {
    useFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (error) {
    useFallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.4, 8.2);

  scene.add(new THREE.AmbientLight(0xffffff, 1.15));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(3, 5, 6);
  scene.add(keyLight);
  const tealLight = new THREE.PointLight(0x0e7c7b, 14, 14);
  tealLight.position.set(-3.5, 1.5, 3);
  scene.add(tealLight);

  const navy = new THREE.MeshStandardMaterial({ color: 0x0b1f3a, roughness: 0.42, metalness: 0.08 });
  const teal = new THREE.MeshStandardMaterial({ color: 0x0e7c7b, roughness: 0.38, metalness: 0.05 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xd69e2e, roughness: 0.45, metalness: 0.12 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.02 });
  const screen = new THREE.MeshStandardMaterial({ color: 0x9fd8d7, roughness: 0.25, metalness: 0.02, emissive: 0x0a5e5d, emissiveIntensity: 0.22 });

  const group = new THREE.Group();
  scene.add(group);

  function panel(width, height, depth, material, x, y, z, rx, ry, rz) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.userData.baseY = y;
    mesh.userData.phase = Math.random() * Math.PI * 2;
    group.add(mesh);
    return mesh;
  }

  // Phone-like panel in the centre-right, with a lighter screen and a small amber detail.
  const phone = panel(1.35, 2.55, 0.14, navy, 0.75, 0.15, 0, -0.08, -0.34, 0.05);
  const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 2.2), screen);
  phoneScreen.position.set(0, 0.02, 0.085);
  phone.add(phoneScreen);
  const phoneDot = new THREE.Mesh(new THREE.CircleGeometry(0.09, 24), amber);
  phoneDot.position.set(0.28, -0.72, 0.095);
  phone.add(phoneDot);
  const phoneBar = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.1), white);
  phoneBar.position.set(-0.08, 0.72, 0.095);
  phone.add(phoneBar);

  // Floating app/browser cards around the phone.
  const cards = [
    panel(1.65, 1.05, 0.1, white, -1.55, 1.05, -0.25, 0.08, 0.42, -0.08),
    panel(1.35, 0.85, 0.1, teal, -1.85, -0.85, 0.15, -0.05, 0.3, 0.06),
    panel(1.15, 0.72, 0.1, amber, 1.95, 1.35, -0.45, 0.1, -0.5, 0.1),
    panel(0.95, 0.62, 0.09, white, 2.0, -1.2, 0.05, -0.08, -0.36, -0.05)
  ];

  // Soft particles.
  const particleCount = 170;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = [new THREE.Color(0x0e7c7b), new THREE.Color(0xd69e2e), new THREE.Color(0xffffff), new THREE.Color(0x0b1f3a)];
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 7.5;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2 - 0.6;
    const color = palette[i % palette.length];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false })
  );
  group.add(particles);

  let targetX = 0;
  let targetY = 0;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer) {
    container.addEventListener("pointermove", (event) => {
      const rect = container.getBoundingClientRect();
      targetY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.34;
      targetX = ((event.clientY - rect.top) / rect.height - 0.5) * -0.22;
    });
    container.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; });
  }

  function resize() {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  let running = true;
  let frameId = 0;
  const clock = new THREE.Clock();

  function animate() {
    if (!running) return;
    const t = clock.getElapsedTime();
    group.rotation.x += (targetX - group.rotation.x) * 0.045;
    group.rotation.y += (targetY - group.rotation.y) * 0.045;
    phone.position.y = phone.userData.baseY + Math.sin(t * 0.9) * 0.07;
    phone.rotation.y = -0.34 + Math.sin(t * 0.45) * 0.05;
    cards.forEach((card, index) => {
      card.position.y = card.userData.baseY + Math.sin(t * (0.7 + index * 0.08) + card.userData.phase) * 0.08;
      card.rotation.z += Math.sin(t * 0.4 + card.userData.phase) * 0.0006;
    });
    particles.rotation.y = t * 0.025;
    particles.rotation.x = Math.sin(t * 0.12) * 0.03;
    renderer.render(scene, camera);
    frameId = window.requestAnimationFrame(animate);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !running) {
          running = true;
          clock.start();
          animate();
        } else if (!entry.isIntersecting && running) {
          running = false;
          window.cancelAnimationFrame(frameId);
        }
      });
    }, { threshold: 0.05 });
    observer.observe(container);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
      window.cancelAnimationFrame(frameId);
    } else if (!running) {
      running = true;
      clock.start();
      animate();
    }
  });

  container.classList.add("webgl-ready");
  animate();
}

initHero3D().catch(useFallback);
