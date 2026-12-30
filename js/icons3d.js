/* ==========================================================================
   3D ICONS — real animated Three.js icons embedded in the DOM.
   Creates tiny canvases for each [data-icon3d] element with a rotating mesh.
   ========================================================================== */
(function () {
  "use strict";

  var ICON_TYPES = {
    cube: function () {
      var geo = new THREE.BoxGeometry(1, 1, 1);
      var mat = new THREE.MeshStandardMaterial({
        color: 0xff2e55,
        metalness: 0.2,
        roughness: 0.4,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    sphere: function () {
      var geo = new THREE.SphereGeometry(0.7, 24, 24);
      var mat = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        metalness: 0.1,
        roughness: 0.3,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    torus: function () {
      var geo = new THREE.TorusGeometry(0.6, 0.25, 12, 24);
      var mat = new THREE.MeshStandardMaterial({
        color: 0xffb800,
        metalness: 0.3,
        roughness: 0.3,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    octahedron: function () {
      var geo = new THREE.OctahedronGeometry(0.8, 0);
      var mat = new THREE.MeshStandardMaterial({
        color: 0x00ff88,
        metalness: 0.15,
        roughness: 0.35,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    tetrahedron: function () {
      var geo = new THREE.TetrahedronGeometry(0.85, 0);
      var mat = new THREE.MeshStandardMaterial({
        color: 0xd2a8ff,
        metalness: 0.2,
        roughness: 0.4,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    icosahedron: function () {
      var geo = new THREE.IcosahedronGeometry(0.75, 0);
      var mat = new THREE.MeshStandardMaterial({
        color: 0xff6b6b,
        metalness: 0.25,
        roughness: 0.3,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    cone: function () {
      var geo = new THREE.ConeGeometry(0.6, 1.2, 8);
      var mat = new THREE.MeshStandardMaterial({
        color: 0x00e5ff,
        metalness: 0.1,
        roughness: 0.3,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    },
    torusKnot: function () {
      var geo = new THREE.TorusKnotGeometry(0.5, 0.15, 64, 12, 2, 3);
      var mat = new THREE.MeshStandardMaterial({
        color: 0xffb800,
        metalness: 0.3,
        roughness: 0.2,
        transparent: true,
        opacity: 0.95
      });
      return new THREE.Mesh(geo, mat);
    }
  };

  var icons = [];

  function createIcon3D(container, type, options) {
    var opts = Object.assign({
      size: 64,
      speed: 1.0,
      interactive: true
    }, options);

    if (!window.THREE) {
      console.warn("[icons3d] Three.js not loaded");
      return;
    }

    var canvas = document.createElement("canvas");
    canvas.width = opts.size;
    canvas.height = opts.size;
    canvas.style.width = opts.size + "px";
    canvas.style.height = opts.size + "px";
    canvas.style.display = "block";
    canvas.style.margin = "0 auto";
    canvas.style.borderRadius = "12px";
    container.appendChild(canvas);

    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    });
    renderer.setSize(opts.size, opts.size, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 3.5;

    var light = new THREE.DirectionalLight(0xffffff, 1.2);
    light.position.set(2, 3, 4);
    scene.add(light);
    var ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    var mesh = ICON_TYPES[type] ? ICON_TYPES[type]() : ICON_TYPES.cube();
    scene.add(mesh);

    var isHovered = false;
    var targetSpeed = opts.speed;

    if (opts.interactive) {
      container.addEventListener("mouseenter", function () { isHovered = true; });
      container.addEventListener("mouseleave", function () { isHovered = false; });
    }

    function animate() {
      if (!renderer || renderer.info === undefined) return;
      var dt = 0.016;
      if (isHovered) {
        mesh.rotation.x += 0.02 * opts.speed;
        mesh.rotation.y += 0.03 * opts.speed;
      } else {
        mesh.rotation.x += 0.008 * opts.speed;
        mesh.rotation.y += 0.012 * opts.speed;
      }
      mesh.rotation.z += 0.005 * opts.speed;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }

    animate();

    icons.push({ container: container, renderer: renderer, mesh: mesh, canvas: canvas });

    return { destroy: function () {
      renderer.dispose();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }};
  }

  function init() {
    var elements = document.querySelectorAll("[data-icon3d]");
    elements.forEach(function (el) {
      var type = el.getAttribute("data-icon3d");
      var size = parseInt(el.getAttribute("data-icon3d-size"), 10) || 48;
      var speed = parseFloat(el.getAttribute("data-icon3d-speed")) || 1.0;
      var interactive = el.getAttribute("data-icon3d-interactive") !== "false";
      el.innerHTML = "";
      createIcon3D(el, type, { size: size, speed: speed, interactive: interactive });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.ICONS3D = { init: init };
})();
