/* =========================================================
   JANVERSE — Hero 3D (somente desktop)
   Controle de videogame ⇄ claquete, sobre piso reflexivo
   com luz de estúdio. Reage ao mouse e à rolagem.
   ========================================================= */
(() => {
  const hero = document.querySelector('.hero');
  const stage = document.querySelector('.hero-stage');
  if (!hero || !stage) return;

  const desktop = matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canWebGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  if (!desktop || reduce || !canWebGL) return; // celular / movimento reduzido: fica a imagem

  const load = src => new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.async = true; s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });

  // carrega o 3D depois que a página está pronta, sem travar o primeiro paint
  const start = () => load('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js')
    .then(() => load('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/objects/Reflector.js'))
    .then(init)
    .catch(() => {});
  if (document.readyState === 'complete') setTimeout(start, 200);
  else addEventListener('load', () => setTimeout(start, 200));

  function init() {
    const T = window.THREE;
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    stage.appendChild(renderer.domElement);

    const scene = new T.Scene();
    scene.fog = new T.Fog(0x0b0b0d, 14, 30);
    const camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
    const camBase = new T.Vector3(0, 1.0, 14.5);
    camera.position.copy(camBase);

    /* ---------- Luz de estúdio ---------- */
    scene.add(new T.HemisphereLight(0xffffff, 0x0b0b0d, 0.35));
    const key = new T.SpotLight(0xffffff, 2.6, 30, Math.PI / 6, 0.5, 1.2);
    key.position.set(2, 9, 5); key.target.position.set(0, -1, 0);
    scene.add(key, key.target);
    const rim = new T.PointLight(0xe10600, 3.2, 16); rim.position.set(-4.5, 1.5, -3.5); scene.add(rim);
    const fill = new T.PointLight(0xc9ccd1, 1.3, 16); fill.position.set(5, 0.5, 3); scene.add(fill);

    // softboxes de fundo (refletem no piso)
    const soft = (w, h, x, y, z, c, i = 1) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: i }));
      m.position.set(x, y, z); scene.add(m); return m;
    };
    soft(9, 0.05, 0, 2.6, -9, 0xf2f2f0, 0.45);
    soft(0.05, 2.6, -1.2, 0.2, -8, 0xe10600, 0.8);
    soft(0.05, 2.6, 7.2, 0.2, -8, 0xe10600, 0.8);
    soft(6, 0.03, 0, -0.2, -6.5, 0xc9ccd1, 0.5);

    /* ---------- Piso reflexivo ---------- */
    const FLOOR_Y = -1.55;
    const w = stage.clientWidth || innerWidth, h = stage.clientHeight || innerHeight;
    const mirror = new T.Reflector(new T.PlaneGeometry(60, 60), {
      clipBias: 0.003, textureWidth: w * renderer.getPixelRatio() * 0.6, textureHeight: h * renderer.getPixelRatio() * 0.6, color: 0x5a5b60,
    });
    mirror.rotation.x = -Math.PI / 2; mirror.position.y = FLOOR_Y;
    scene.add(mirror);

    // véu escuro com gradiente radial: o reflexo some nas bordas
    const veil = (() => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 512;
      const g = cv.getContext('2d');
      const grd = g.createRadialGradient(256, 256, 20, 256, 256, 256);
      grd.addColorStop(0, 'rgba(11,11,13,0.35)'); grd.addColorStop(0.18, 'rgba(11,11,13,0.6)'); grd.addColorStop(0.4, 'rgba(11,11,13,1)'); grd.addColorStop(1, 'rgba(11,11,13,1)');
      g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
      const m = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.position.y = FLOOR_Y + 0.005; scene.add(m); return m;
    })();

    // linhas de "pista" no chão
    const lanes = new T.Group();
    [-3.2, 3.2].forEach(x => {
      const l = new T.Mesh(new T.PlaneGeometry(0.03, 40), new T.MeshBasicMaterial({ color: 0xe10600, transparent: true, opacity: 0.55 }));
      l.rotation.x = -Math.PI / 2; l.position.set(x, FLOOR_Y + 0.01, -8); lanes.add(l);
    });
    const dashes = [];
    for (let i = 0; i < 14; i++) {
      const d = new T.Mesh(new T.PlaneGeometry(0.05, 0.9), new T.MeshBasicMaterial({ color: 0xf2f2f0, transparent: true, opacity: 0.35 }));
      d.rotation.x = -Math.PI / 2; d.position.set(0, FLOOR_Y + 0.01, 4 - i * 2.2); lanes.add(d); dashes.push(d);
    }
    scene.add(lanes);

    /* ---------- Materiais ---------- */
    const gloss = new T.MeshStandardMaterial({ color: 0x141518, metalness: 0.6, roughness: 0.22 });
    const matte = new T.MeshStandardMaterial({ color: 0x0e0f11, metalness: 0.3, roughness: 0.55 });
    const chrome = new T.MeshStandardMaterial({ color: 0xc9ccd1, metalness: 1, roughness: 0.18 });
    const red = new T.MeshStandardMaterial({ color: 0xe10600, metalness: 0.4, roughness: 0.3, emissive: 0x5a0200, emissiveIntensity: 0.6 });
    const glowRed = new T.MeshBasicMaterial({ color: 0xff2a1f });

    // environment simples para o cromado refletir o estúdio
    const pmrem = new T.PMREMGenerator(renderer);
    const envScene = new T.Scene();
    envScene.background = new T.Color(0x0b0b0d);
    const addEnv = (w2, h2, x, y, z, c) => { const m = new T.Mesh(new T.PlaneGeometry(w2, h2), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
    addEnv(8, 1.2, 0, 6, 0, 0xffffff); addEnv(1, 6, -6, 0, 2, 0xe10600); addEnv(4, 2, 6, 1, 0, 0xc9ccd1); addEnv(10, 0.5, 0, -2, -6, 0x666666);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    /* ---------- Controle ---------- */
    const pad = new T.Group();
    {
      const s = new T.Shape();
      s.moveTo(-1.2, 0.7); s.lineTo(1.2, 0.7);
      s.quadraticCurveTo(1.75, 0.7, 1.9, 0.1); s.lineTo(2.1, -0.9);
      s.quadraticCurveTo(2.15, -1.4, 1.7, -1.4); s.quadraticCurveTo(1.4, -1.4, 1.2, -0.95);
      s.lineTo(1.0, -0.55); s.lineTo(-1.0, -0.55); s.lineTo(-1.2, -0.95);
      s.quadraticCurveTo(-1.4, -1.4, -1.7, -1.4); s.quadraticCurveTo(-2.15, -1.4, -2.1, -0.9);
      s.lineTo(-1.9, 0.1); s.quadraticCurveTo(-1.75, 0.7, -1.2, 0.7);
      const geo = new T.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.16, bevelSegments: 6, curveSegments: 28 });
      geo.center();
      pad.add(new T.Mesh(geo, gloss));
      const z = 0.47;
      const btn = new T.CylinderGeometry(0.14, 0.14, 0.12, 32);
      [[1.2, 0.35, red], [1.48, 0.07, chrome], [0.92, 0.07, chrome], [1.2, -0.21, chrome]].forEach(([x, y, m]) => {
        const b = new T.Mesh(btn, m); b.rotation.x = Math.PI / 2; b.position.set(x, y, z); pad.add(b);
      });
      const dA = new T.Mesh(new T.BoxGeometry(0.56, 0.18, 0.1), matte), dB = new T.Mesh(new T.BoxGeometry(0.18, 0.56, 0.1), matte);
      dA.position.set(-1.2, 0.07, z); dB.position.set(-1.2, 0.07, z); pad.add(dA, dB);
      const stick = new T.CylinderGeometry(0.24, 0.2, 0.2, 32);
      const ring = new T.TorusGeometry(0.25, 0.025, 12, 40);
      [-0.52, 0.52].forEach(x => {
        const st = new T.Mesh(stick, matte); st.rotation.x = Math.PI / 2; st.position.set(x, -0.3, z + 0.02); pad.add(st);
        const r = new T.Mesh(ring, chrome); r.position.set(x, -0.3, z + 0.1); pad.add(r);
      });
      const bar = new T.Mesh(new T.BoxGeometry(0.8, 0.05, 0.05), glowRed); bar.position.set(0, 0.47, z); pad.add(bar);
    }
    scene.add(pad);

    /* ---------- Claquete ---------- */
    const stripe = (() => {
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
      const g = cv.getContext('2d');
      g.fillStyle = '#f2f2f0'; g.fillRect(0, 0, 512, 64); g.fillStyle = '#e10600';
      for (let x = -64; x < 576; x += 96) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 48, 64); g.lineTo(x + 96, 0); g.lineTo(x + 48, 0); g.closePath(); g.fill(); }
      const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; return t;
    })();
    const board = (() => {
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320;
      const g = cv.getContext('2d');
      g.fillStyle = '#121316'; g.fillRect(0, 0, 512, 320);
      g.strokeStyle = 'rgba(201,204,209,.7)'; g.lineWidth = 3;
      [[0, 110, 512, 110], [0, 215, 512, 215], [256, 110, 256, 320]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
      g.fillStyle = '#f2f2f0'; g.font = 'italic 800 64px "Barlow Condensed", Impact, sans-serif'; g.fillText('JANVERSE', 24, 84);
      g.fillStyle = 'rgba(242,242,240,.6)'; g.font = '600 26px "Barlow Condensed", sans-serif';
      g.fillText('CENA', 20, 146); g.fillText('TAKE', 276, 146); g.fillText('ROLO', 20, 250); g.fillText('DATA', 276, 250);
      g.fillStyle = '#e10600'; g.font = 'italic 800 56px "Barlow Condensed", sans-serif';
      g.fillText('01', 120, 200); g.fillText('26', 380, 200); g.fillText('A', 120, 300); g.fillText('26.09', 340, 300);
      const t = new T.CanvasTexture(cv); t.encoding = T.sRGBEncoding; return t;
    })();
    const clap = new T.Group();
    {
      const sMat = new T.MeshStandardMaterial({ map: stripe, roughness: 0.35, metalness: 0.2 });
      const bMat = new T.MeshStandardMaterial({ map: board, roughness: 0.5 });
      const side = m => [chrome, chrome, chrome, chrome, m, m];
      const b = new T.Mesh(new T.BoxGeometry(3.4, 2.1, 0.16), [chrome, chrome, chrome, chrome, bMat, matte]); b.position.y = -0.45; clap.add(b);
      const fixed = new T.Mesh(new T.BoxGeometry(3.4, 0.42, 0.17), side(sMat)); fixed.position.y = 0.82; clap.add(fixed);
      const hinge = new T.Group(); hinge.position.set(-1.7, 1.03, 0);
      const arm = new T.Mesh(new T.BoxGeometry(3.4, 0.42, 0.17), side(sMat)); arm.position.set(1.7, 0.21, 0); hinge.add(arm);
      const pin = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.3, 20), chrome); pin.rotation.x = Math.PI / 2; hinge.add(pin);
      clap.add(hinge); clap.userData.hinge = hinge;
    }
    clap.scale.setScalar(0.001);
    scene.add(clap);

    /* ---------- Morph + interação ---------- */
    const state = { m: 0 };
    let target = 0, lastSwap = performance.now();
    const swap = () => {
      target = target ? 0 : 1; lastSwap = performance.now();
      if (window.gsap) gsap.to(state, { m: target, duration: 1.5, ease: 'expo.inOut' }); else state.m = target;
    };
    stage.style.cursor = 'pointer';
    hero.addEventListener('click', e => { if (!e.target.closest('a, button')) swap(); });

    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    hero.addEventListener('pointermove', e => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.y = (e.clientY / innerHeight) * 2 - 1;
    });
    let scrollP = 0;
    const onScroll = () => { scrollP = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight || 1))); };
    addEventListener('scroll', onScroll, { passive: true });

    function resize() {
      const W = stage.clientWidth, H = stage.clientHeight;
      if (!W || !H) return;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      // objeto à direita do texto
      const offset = W > 1300 ? 4.1 : 3.5;
      pad.userData.x = clap.userData.x = offset;
      lanes.position.x = offset;
    }
    new ResizeObserver(resize).observe(stage);
    resize();

    let visible = true, raf = 0, spin = 0;
    const clock = new T.Clock();
    function tick() {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      if (performance.now() - lastSwap > 8000) swap();

      mouse.sx += (mouse.x - mouse.sx) * 0.05;
      mouse.sy += (mouse.y - mouse.sy) * 0.05;
      spin += dt * 0.35 + 0.0;

      const float = Math.sin(t * 1.1) * 0.12;
      const baseX = pad.userData.x || 2.4;
      [pad, clap].forEach((o, i) => {
        const m = i === 0 ? 1 - state.m : state.m;
        o.scale.setScalar(Math.max(0.001, Math.pow(m, 0.7)) * (i ? 0.7 : 0.78));
        o.position.set(baseX + mouse.sx * 0.35, 0.25 + float - mouse.sy * 0.2, 0);
        o.rotation.y = spin + mouse.sx * 0.6 + scrollP * 2.2 + (i === 0 ? state.m : state.m - 1) * Math.PI;
        o.rotation.x = -0.12 + mouse.sy * 0.25;
        o.rotation.z = -mouse.sx * 0.08;
      });
      clap.userData.hinge.rotation.z = 0.5 * (1 - Math.pow(Math.max(0, Math.sin(t * 1.6)), 14));

      dashes.forEach(d => { d.position.z += dt * 6; if (d.position.z > 6) d.position.z -= 14 * 2.2; });
      rim.intensity = 2.8 + Math.sin(t * 2) * 0.4;

      camera.position.set(camBase.x + mouse.sx * 0.4, camBase.y + scrollP * 2.2 - mouse.sy * 0.2, camBase.z + scrollP * 3);
      camera.lookAt(1.4, 0 + scrollP * 0.6, 0);

      renderer.render(scene, camera);
      raf = visible ? requestAnimationFrame(tick) : 0;
    }
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { clock.getDelta(); raf = requestAnimationFrame(tick); }
    }).observe(hero);

    hero.classList.add('has-3d');
    raf = requestAnimationFrame(tick);
  }
})();
