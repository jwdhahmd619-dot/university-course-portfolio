/* ==========================================================================
   Skill Proof 3D — Three.js Scene Engine
   A single lightweight scene: neon torus-knot ribbons, wireframe core,
   particle shell, damped pointer parallax and adaptive quality.
   Depends on the global THREE from the CDN build.
   ========================================================================== */
(function () {
  "use strict";

  var SP = (window.SP = window.SP || {});
  if (!SP.scenes) SP.scenes = [];

  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function ThreeScene(canvas, options) {
    this.canvas = canvas;
    this.options = options || {};
    this.stage = this.options.stage || canvas.parentElement;
    this.variant = this.options.variant || "hero";
    this.mode = document.body.getAttribute("data-perf") || "high";
    this.density = clamp(parseInt(this.options.density || 65, 10), 10, 100);
    this.reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    this.ready = false;
    this.fallbackMode = false;
    this.running = false;
    this.rafId = null;
    this.visible = true;
    this.elapsed = 0;
    this.lastTime = 0;
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0, scroll: 0, scrollTarget: 0 };
    this._loop = this.loop.bind(this);
    this._onResize = this.resize.bind(this);
    this.init();
  }

  ThreeScene.prototype.init = function () {
    if (!window.THREE) { this.fallback("Three.js did not load"); return; }
    var THREE = window.THREE;
    try {
      var antialias = this.mode === "high";
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: antialias, alpha: true, powerPreference: "high-performance" });
      this.renderer.setClearColor(0x000000, 0);
      this.renderer.outputColorSpace = THREE.SRGBColorSpace || this.renderer.outputColorSpace;
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      this.camera.position.set(0, 0, 7.5);
      this.root = new THREE.Group();
      this.scene.add(this.root);
      this.build();
      this.bind();
      this.resize();
      this.setTheme();
      this.applyModeClass();
      if (this.reduced && this.mode !== "eco") this.renderStatic();
      this.updateLoop();
      this.ready = true;
      this.setStatus();
    } catch (error) {
      this.fallback("WebGL unavailable");
    }
  };

  ThreeScene.prototype.build = function () {
    var THREE = window.THREE;
    var accent = new THREE.Color("#ff2e55");
    var accent2 = new THREE.Color("#00e5ff");
    var baseScale = this.variant === "lab" ? 0.86 : 1;

    this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    this.lightA = new THREE.PointLight(accent, 22, 18, 2);
    this.lightA.position.set(3.5, 2.5, 4);
    this.lightB = new THREE.PointLight(accent2, 16, 18, 2);
    this.lightB.position.set(-4, -2, 3);
    this.scene.add(this.lightA, this.lightB);

    /* Core: faceted standard mesh + wireframe shell */
    this.core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.46 * baseScale, 1),
      new THREE.MeshStandardMaterial({ color: 0x121a2b, emissive: accent, emissiveIntensity: 0.65, metalness: 0.75, roughness: 0.22, flatShading: true })
    );
    this.coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.02 * baseScale, 1),
      new THREE.MeshBasicMaterial({ color: accent2, wireframe: true, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    this.root.add(this.core, this.coreWire);

    /* Primary neon torus-knot ribbon + soft glow pass */
    var knotGeo = new THREE.TorusKnotGeometry(1.32 * baseScale, 0.072 * baseScale, 200, 14, 2, 3);
    this.matKnot = new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    this.knot = new THREE.Mesh(knotGeo, this.matKnot);
    this.matKnotGlow = new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
    this.knotGlow = new THREE.Mesh(knotGeo, this.matKnotGlow);
    this.knotGlow.scale.setScalar(1.035);
    this.ribbonGroup = new THREE.Group();
    this.ribbonGroup.add(this.knot, this.knotGlow);
    this.ribbonGroup.rotation.set(0.42, -0.2, 0.1);
    this.root.add(this.ribbonGroup);

    /* Secondary thin ribbon crossing on another axis */
    this.matRibbon = new THREE.MeshBasicMaterial({ color: accent2, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
    this.ribbon = new THREE.Mesh(new THREE.TorusKnotGeometry(1.86 * baseScale, 0.02 * baseScale, 190, 8, 3, 5), this.matRibbon);
    this.ribbon.rotation.set(1.15, 0.3, 0.4);
    this.root.add(this.ribbon);

    /* Fine orbital rings */
    this.matRing = new THREE.MeshBasicMaterial({ color: accent2, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
    this.ringA = new THREE.Mesh(new THREE.TorusGeometry(2.28 * baseScale, 0.007, 6, 180), this.matRing);
    this.ringA.rotation.set(1.22, 0.2, 0);
    this.ringB = new THREE.Mesh(new THREE.TorusGeometry(2.72 * baseScale, 0.005, 6, 180), this.matRing);
    this.ringB.rotation.set(0.55, 1.05, 0.4);
    this.root.add(this.ringA, this.ringB);

    /* Particle shell */
    this.matPoints = new THREE.PointsMaterial({ color: accent2, size: 0.036, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
    this.points = new THREE.Points(new THREE.BufferGeometry(), this.matPoints);
    this.root.add(this.points);
    this.updateParticleCount();
  };

  ThreeScene.prototype.particleTarget = function () {
    var base = this.variant === "lab" ? 1100 : 1500;
    var factor = this.mode === "balanced" ? 0.55 : 1;
    return Math.max(140, Math.round(base * (this.density / 100) * factor));
  };

  ThreeScene.prototype.updateParticleCount = function () {
    if (!window.THREE || !this.points) return;
    var THREE = window.THREE;
    var count = this.particleTarget();
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos(2 * Math.random() - 1);
      var radius = 2.15 + Math.random() * 2.15;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.82;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.points.geometry.dispose();
    this.points.geometry = geometry;
  };

  ThreeScene.prototype.bind = function () {
    var self = this;
    this._onPointer = function (event) {
      var w = window.innerWidth || 1;
      var h = window.innerHeight || 1;
      self.pointer.tx = clamp((event.clientX / w - 0.5) * 2, -1, 1);
      self.pointer.ty = clamp((event.clientY / h - 0.5) * 2, -1, 1);
    };
    this._onPointerLeave = function () { self.pointer.tx = 0; self.pointer.ty = 0; };
    this._onScroll = function () {
      var max = Math.max(1, window.innerHeight);
      self.pointer.scrollTarget = clamp((window.scrollY || 0) / max, 0, 1);
    };
    this._onVisibility = function () { self.updateLoop(); };
    this._onReducedChange = function (event) {
      self.reduced = event.matches;
      if (self.reduced && self.mode !== "eco") self.renderStatic();
      self.updateLoop();
      self.setStatus();
    };
    window.addEventListener("pointermove", this._onPointer, { passive: true });
    document.addEventListener("pointerleave", this._onPointerLeave);
    window.addEventListener("blur", this._onPointerLeave);
    window.addEventListener("scroll", this._onScroll, { passive: true });
    window.addEventListener("resize", this._onResize, { passive: true });
    document.addEventListener("visibilitychange", this._onVisibility);
    if (window.matchMedia) {
      this.mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (this.mq.addEventListener) this.mq.addEventListener("change", this._onReducedChange);
    }
    if (typeof ResizeObserver !== "undefined") {
      this.ro = new ResizeObserver(this._onResize);
      this.ro.observe(this.stage);
    }
    if (typeof IntersectionObserver !== "undefined") {
      this.io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          self.visible = entry.isIntersecting;
          self.updateLoop();
        });
      }, { threshold: 0.02 });
      this.io.observe(this.stage);
    }
    this.canvas.addEventListener("webglcontextlost", function (event) {
      event.preventDefault();
      self.fallback("WebGL context lost");
    }, false);
    this._onTheme = function () { self.setTheme(); };
    this._onPerf = function () { self.resize(); };
    window.addEventListener("sp:theme", this._onTheme);
    window.addEventListener("sp:perf", this._onPerf);
  };

  ThreeScene.prototype.resize = function () {
    if (!this.renderer) return;
    var rect = this.stage.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width));
    var h = Math.max(1, Math.round(rect.height));
    var maxDpr = this.mode === "high" ? 1.75 : this.mode === "balanced" ? 1.25 : 1;
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    var aspect = w / h;
    var fit = this.variant === "lab" ? clamp(aspect * 0.78, 0.62, 1.02) : clamp(aspect * 0.72, 0.66, 1.08);
    this.root.scale.setScalar(fit);
    if (this.reduced && this.mode !== "eco") this.renderStatic();
    else if (!this.running) this.renderer.render(this.scene, this.camera);
  };

  ThreeScene.prototype.setTheme = function () {
    if (!this.ready && !this.renderer) return;
    var THREE = window.THREE;
    var styles = getComputedStyle(document.documentElement);
    var a = styles.getPropertyValue("--accent").trim() || "#ff2e55";
    var b = styles.getPropertyValue("--accent-2").trim() || "#00e5ff";
    var colorA, colorB;
    try { colorA = new THREE.Color(a); colorB = new THREE.Color(b); } catch (error) { return; }
    if (this.matKnot) this.matKnot.color.copy(colorA);
    if (this.matKnotGlow) this.matKnotGlow.color.copy(colorA);
    if (this.matRibbon) this.matRibbon.color.copy(colorB);
    if (this.matRing) this.matRing.color.copy(colorB);
    if (this.matPoints) this.matPoints.color.copy(colorB);
    if (this.coreWire) this.coreWire.material.color.copy(colorB);
    if (this.core) { this.core.material.emissive.copy(colorA); }
    if (this.lightA) this.lightA.color.copy(colorA);
    if (this.lightB) this.lightB.color.copy(colorB);
    if (this.renderer && this.scene) {
      if (this.reduced && this.mode !== "eco") this.renderStatic();
      else if (!this.running) this.renderer.render(this.scene, this.camera);
    }
  };

  ThreeScene.prototype.applyModeClass = function () {
    if (!this.stage) return;
    this.stage.classList.toggle("is-eco", this.mode === "eco" && !this.fallbackMode);
    this.stage.classList.toggle("is-fallback", this.fallbackMode);
  };

  ThreeScene.prototype.setPerformance = function (mode) {
    this.mode = mode || "high";
    if (this.fallbackMode) { this.applyModeClass(); this.setStatus(); return; }
    this.applyModeClass();
    this.updateParticleCount();
    this.resize();
    if (this.mode !== "eco" && this.reduced) this.renderStatic();
    this.updateLoop();
    this.setStatus();
  };

  ThreeScene.prototype.setDensity = function (value) {
    this.density = clamp(parseInt(value, 10) || 65, 10, 100);
    if (this.fallbackMode) return;
    this.updateParticleCount();
    if (this.reduced && this.mode !== "eco") this.renderStatic();
  };

  ThreeScene.prototype.shouldRun = function () {
    return !this.fallbackMode && this.ready && !this.reduced && this.visible && !document.hidden && this.mode !== "eco";
  };

  ThreeScene.prototype.updateLoop = function () {
    if (this.shouldRun()) this.start();
    else this.stop();
  };

  ThreeScene.prototype.start = function () {
    if (this.running || !this.renderer) return;
    this.running = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this._loop);
  };

  ThreeScene.prototype.stop = function () {
    this.running = false;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
  };

  ThreeScene.prototype.loop = function (now) {
    if (!this.running) return;
    var dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;

    var p = this.pointer;
    var damping = 0.055;
    p.x = lerp(p.x, p.tx, damping);
    p.y = lerp(p.y, p.ty, damping);
    p.scroll = lerp(p.scroll, p.scrollTarget, 0.06);

    var t = this.elapsed;
    this.camera.position.x = p.x * 0.62;
    this.camera.position.y = -p.y * 0.42 + p.scroll * 0.45;
    this.camera.position.z = 7.5 - p.scroll * 0.35;
    this.camera.lookAt(0, 0, 0);

    this.root.rotation.y = t * 0.16 + p.x * 0.55;
    this.root.rotation.x = p.y * 0.3 + Math.sin(t * 0.4) * 0.05;
    this.root.position.y = Math.sin(t * 0.7) * 0.08;

    this.ribbonGroup.rotation.z = t * 0.13;
    this.ribbon.rotation.z = -t * 0.1;
    this.ringA.rotation.z = t * 0.06;
    this.ringB.rotation.z = -t * 0.045;
    this.core.rotation.y = -t * 0.35;
    this.core.rotation.x = t * 0.18;
    this.coreWire.rotation.y = t * 0.12;
    this.points.rotation.y = -t * 0.025;
    this.points.rotation.x = Math.sin(t * 0.2) * 0.08;
    var pulse = 1 + Math.sin(t * 1.9) * 0.045;
    this.core.scale.setScalar(pulse);

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(this._loop);
  };

  ThreeScene.prototype.renderStatic = function () {
    if (!this.renderer) return;
    this.pointer.x = 0.25;
    this.pointer.y = -0.12;
    this.pointer.scroll = 0;
    this.camera.position.set(0.15, 0.05, 7.5);
    this.camera.lookAt(0, 0, 0);
    this.root.rotation.set(0.08, 0.45, 0);
    this.ribbonGroup.rotation.z = 0.25;
    this.ribbon.rotation.z = -0.3;
    this.core.rotation.set(0.25, 0.6, 0);
    this.points.rotation.set(0.06, 0.3, 0);
    this.renderer.render(this.scene, this.camera);
  };

  ThreeScene.prototype.fallback = function (reason) {
    this.fallbackMode = true;
    this.fallbackReason = reason || "Fallback";
    this.stop();
    this.applyModeClass();
    this.setStatus();
  };

  ThreeScene.prototype.isEco = function () {
    return this.mode === "eco" || this.fallbackMode;
  };

  ThreeScene.prototype.setStatus = function () {
    var text, state;
    if (this.fallbackMode) { text = "CSS ambient"; state = "fallback"; }
    else if (this.mode === "eco") { text = "CSS ambient"; state = "eco"; }
    else if (this.reduced) { text = "Static preview"; state = "static"; }
    else { text = "Live WebGL"; state = "live"; }
    document.querySelectorAll("[data-scene-status]").forEach(function (el) { el.textContent = text; });
    var liveDot = document.querySelector("[data-scene-dot]");
    if (liveDot) liveDot.style.background = state === "live" ? "var(--success)" : state === "static" ? "var(--info)" : "var(--warning)";
  };

  ThreeScene.prototype.destroy = function () {
    this.stop();
    if (this.io) this.io.disconnect();
    if (this.ro) this.ro.disconnect();
    window.removeEventListener("pointermove", this._onPointer);
    window.removeEventListener("scroll", this._onScroll);
    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("sp:theme", this._onTheme);
    window.removeEventListener("sp:perf", this._onPerf);
    document.removeEventListener("visibilitychange", this._onVisibility);
    if (this.renderer) this.renderer.dispose();
  };

  SP.ThreeScene = ThreeScene;
})();
