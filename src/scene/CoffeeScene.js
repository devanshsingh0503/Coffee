import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { ROASTS } from '../data/roasts.js';

const FRONT_FACING_Y_OFFSET = 1.348; // +77.24 deg so ABRINGO COFFEE emblem faces camera (+Z)
const TARGET_HEIGHT = 2.55;

export class CoffeeStage {
  constructor({ heroCanvas, buyCanvas, onProgress, onReady }) {
    this.heroCanvas = heroCanvas;
    this.buyCanvas = buyCanvas;
    this.onProgress = onProgress || (() => {});
    this.onReady = onReady || (() => {});

    this.pose = {
      x: 0,
      y: -0.14,
      z: 0,
      rx: 0.14,
      ry: 0.1,
      rz: -0.03,
      scale: 1,
      camZ: 6.1,
      camY: 0.05,
      visible: 1,
    };

    this.current = { ...this.pose };
    this.drag = { active: false, lastX: 0, lastY: 0, yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 };
    this.pointer = { x: 0, y: 0 };
    this.buyVisible = false;
    this.buyProgress = 0;

    this.materials = {};
    this.targetColors = {
      body: new THREE.Color(ROASTS[0].tint.body),
      sleeve: new THREE.Color(ROASTS[0].tint.sleeve),
      lid: new THREE.Color(ROASTS[0].tint.lid),
    };

    this.clock = new THREE.Clock();
    this._initRenderers();
    this._initLights();
    this._bindEvents();
    this._loadAssets();
  }

  _initRenderers() {
    this.heroRenderer = new THREE.WebGLRenderer({
      canvas: this.heroCanvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.heroRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.heroRenderer.toneMappingExposure = 1.04;
    this.heroRenderer.outputColorSpace = THREE.SRGBColorSpace;

    this.heroScene = new THREE.Scene();
    this.heroCamera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
    this.heroCamera.position.set(0, 0.05, 6.1);

    if (this.buyCanvas) {
      this.buyRenderer = new THREE.WebGLRenderer({
        canvas: this.buyCanvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      this.buyRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.buyRenderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.buyRenderer.toneMappingExposure = 1.08;
      this.buyRenderer.outputColorSpace = THREE.SRGBColorSpace;

      this.buyScene = new THREE.Scene();
      this.buyCamera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
      this.buyCamera.position.set(0, 0.1, 6.15);
    }

    this._resize();
  }

  _initLights() {
    const setupSceneLights = (scene) => {
      const ambient = new THREE.AmbientLight('#fff6ea', 0.45);
      scene.add(ambient);

      const key = new THREE.DirectionalLight('#fff2df', 1.65);
      key.position.set(3.8, 5.4, 4.6);
      scene.add(key);

      const fill = new THREE.DirectionalLight('#e3d9cc', 0.8);
      fill.position.set(-4.5, 1.5, 3.2);
      scene.add(fill);

      const rim = new THREE.DirectionalLight('#f8e4bc', 1.15);
      rim.position.set(-1.5, 4.5, -4.5);
      scene.add(rim);
    };

    setupSceneLights(this.heroScene);
    if (this.buyScene) setupSceneLights(this.buyScene);
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._resize());

    window.addEventListener('pointermove', (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (this.drag.active) {
        const dx = e.clientX - this.drag.lastX;
        const dy = e.clientY - this.drag.lastY;
        this.drag.targetYaw += dx * 0.0085;
        this.drag.targetPitch = THREE.MathUtils.clamp(this.drag.targetPitch + dy * 0.0045, -0.42, 0.55);
        this.drag.lastX = e.clientX;
        this.drag.lastY = e.clientY;
      }
    });

    const startDrag = (e) => {
      if (e.target.closest('button, a, nav, .modal-card')) return;
      this.drag.active = true;
      this.drag.lastX = e.clientX;
      this.drag.lastY = e.clientY;
    };
    const endDrag = () => {
      this.drag.active = false;
    };

    this.heroCanvas.addEventListener('pointerdown', startDrag);
    if (this.buyCanvas) this.buyCanvas.addEventListener('pointerdown', startDrag);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  _resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.heroRenderer.setSize(w, h, false);
    this.heroCamera.aspect = w / h;
    this.heroCamera.updateProjectionMatrix();

    if (this.buyRenderer && this.buyCanvas) {
      const rect = this.buyCanvas.parentElement?.getBoundingClientRect();
      const bw = Math.max(300, rect?.width || 540);
      const bh = Math.max(360, rect?.height || 640);
      this.buyRenderer.setSize(bw, bh, false);
      this.buyCamera.aspect = bw / bh;
      this.buyCamera.updateProjectionMatrix();
    }
  }

  async _loadAssets() {
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_url, loaded, total) => {
      if (total > 0) this.onProgress(Math.round((loaded / total) * 100));
    };

    const texLoader = new THREE.TextureLoader(manager);
    const hdrLoader = new RGBELoader(manager);
    const objLoader = new OBJLoader(manager);

    try {
      const [hdrTex, cupTex, capRoughTex, objGroup] = await Promise.all([
        hdrLoader.loadAsync('/3d/Light_512.hdr'),
        texLoader.loadAsync('/tex/coffee-cup.jpg'),
        texLoader.loadAsync('/tex/cap-roughness.jpeg'),
        objLoader.loadAsync('/3d/coffee-cup-single.obj'),
      ]);

      cupTex.colorSpace = THREE.SRGBColorSpace;
      cupTex.anisotropy = 8;
      capRoughTex.anisotropy = 8;

      // Build studio HDR environment map
      const pmrem = new THREE.PMREMGenerator(this.heroRenderer);
      const envRT = pmrem.fromEquirectangular(hdrTex);
      hdrTex.dispose();
      pmrem.dispose();

      this.heroScene.environment = envRT.texture;
      this.heroScene.environmentIntensity = 1.15;
      if (this.buyScene) {
        const pmremBuy = new THREE.PMREMGenerator(this.buyRenderer);
        this.buyScene.environment = envRT.texture;
        this.buyScene.environmentIntensity = 1.25;
        pmremBuy.dispose();
      }

      // Build PBR materials matching the 3 cup surfaces
      this.materials.body = new THREE.MeshStandardMaterial({
        map: cupTex,
        color: new THREE.Color(ROASTS[0].tint.body),
        roughness: 0.72,
        metalness: 0.02,
        envMapIntensity: 0.65,
      });

      this.materials.sleeve = new THREE.MeshStandardMaterial({
        map: cupTex,
        color: new THREE.Color(ROASTS[0].tint.sleeve),
        roughness: 0.88,
        metalness: 0.02,
        envMapIntensity: 0.5,
      });

      this.materials.lid = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(ROASTS[0].tint.lid),
        roughness: 0.34,
        roughnessMap: capRoughTex,
        metalness: 0.08,
        clearcoat: 0.76,
        clearcoatRoughness: 0.2,
        reflectivity: 0.65,
        envMapIntensity: 1.3,
      });

      // Center & normalize the cup geometry
      const box = new THREE.Box3().setFromObject(objGroup);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const uniformScale = TARGET_HEIGHT / size.y;

      objGroup.traverse((child) => {
        if (!child.isMesh) return;
        const name = child.name || '';
        if (name.includes('Circle.000')) {
          child.material = this.materials.body;
        } else if (name.includes('Circle.005')) {
          child.material = this.materials.sleeve;
        } else {
          child.material = this.materials.lid;
        }
        child.castShadow = false;
        child.receiveShadow = false;
      });

      objGroup.position.set(-center.x * uniformScale, -center.y * uniformScale, -center.z * uniformScale);
      objGroup.scale.setScalar(uniformScale);
      objGroup.rotation.y = FRONT_FACING_Y_OFFSET;

      this.cupPivot = new THREE.Group();
      this.cupPivot.add(objGroup);
      this.heroScene.add(this.cupPivot);

      if (this.buyScene) {
        this.buyCupPivot = this.cupPivot.clone();
        // Give the Buy section cup clean independent materials so it always displays the classic Abringo palette
        const buyBody = this.materials.body.clone();
        buyBody.color.set('#ffffff');
        const buySleeve = this.materials.sleeve.clone();
        buySleeve.color.set('#d8bc93');
        const buyLid = this.materials.lid.clone();
        buyLid.color.set('#181614');
        this.buyCupPivot.traverse((child) => {
          if (!child.isMesh) return;
          const name = child.name || '';
          if (name.includes('Circle.000')) child.material = buyBody;
          else if (name.includes('Circle.005')) child.material = buySleeve;
          else child.material = buyLid;
        });
        this.buyScene.add(this.buyCupPivot);
      }

      this.onProgress(100);
      this.onReady();
      this._animate();
    } catch (err) {
      console.error('CoffeeStage load error:', err);
      this.onProgress(100);
      this.onReady();
    }
  }

  setVariant(index) {
    const roast = ROASTS[index] || ROASTS[0];
    this.targetColors.body.set(roast.tint.body);
    this.targetColors.sleeve.set(roast.tint.sleeve);
    this.targetColors.lid.set(roast.tint.lid);
  }

  setBuyVisible(isVisible, progress = 1) {
    this.buyVisible = isVisible;
    this.buyProgress = progress;
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const t = this.clock.getElapsedTime();
    const damp = 0.085;

    // Smoothly interpolate pose from GSAP scroll targets
    for (const k of ['x', 'y', 'z', 'rx', 'ry', 'rz', 'scale', 'camZ', 'camY', 'visible']) {
      this.current[k] += (this.pose[k] - this.current[k]) * damp;
    }

    // Gentle spring-back or damped drag
    if (!this.drag.active) {
      this.drag.targetPitch *= 0.96;
    }
    this.drag.yaw += (this.drag.targetYaw - this.drag.yaw) * 0.1;
    this.drag.pitch += (this.drag.targetPitch - this.drag.pitch) * 0.1;

    // Smooth material tinting for active roast edition
    if (this.materials.body) {
      this.materials.body.color.lerp(this.targetColors.body, 0.07);
      this.materials.sleeve.color.lerp(this.targetColors.sleeve, 0.07);
      this.materials.lid.color.lerp(this.targetColors.lid, 0.07);
    }

    const idleFloatY = Math.sin(t * 1.15) * 0.035;
    const idleSwayZ = Math.cos(t * 0.8) * 0.018;
    const parallaxX = this.pointer.x * 0.09;
    const parallaxY = -this.pointer.y * 0.06;

    if (this.cupPivot) {
      this.cupPivot.visible = this.current.visible > 0.02;
      this.cupPivot.position.set(
        this.current.x + parallaxX * 0.25,
        this.current.y + idleFloatY + parallaxY * 0.2,
        this.current.z
      );
      this.cupPivot.rotation.set(
        this.current.rx + this.drag.pitch + parallaxY * 0.35,
        this.current.ry + this.drag.yaw + parallaxX * 0.55,
        this.current.rz + idleSwayZ
      );
      this.cupPivot.scale.setScalar(Math.max(0.01, this.current.scale));

      this.heroCamera.position.z = this.current.camZ;
      this.heroCamera.position.y = this.current.camY;
      this.heroCanvas.style.opacity = String(THREE.MathUtils.clamp(this.current.visible, 0, 1));
    }

    this.heroRenderer.render(this.heroScene, this.heroCamera);

    // Render secondary Buy section 3D cup reveal
    if (this.buyRenderer && this.buyCupPivot && this.buyVisible) {
      const p = THREE.MathUtils.clamp(this.buyProgress, 0, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const yFromTop = THREE.MathUtils.lerp(2.2, 0.02, ease);
      const rotZ = THREE.MathUtils.lerp(-0.14, 0.02, ease);
      const rotY = Math.sin(t * 0.45) * 0.35 + this.drag.yaw * 0.6;
      this.buyCupPivot.position.set(0, yFromTop + Math.sin(t * 1.3) * 0.025, 0);
      this.buyCupPivot.rotation.set(0.16 + this.drag.pitch * 0.4, rotY, rotZ);
      this.buyCupPivot.scale.setScalar(THREE.MathUtils.lerp(0.88, 1.0, ease));
      this.buyRenderer.render(this.buyScene, this.buyCamera);
    }
  }
}
