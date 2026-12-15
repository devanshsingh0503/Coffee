import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { ROASTS } from '../data/roasts.js';

const FRONT_FACING_Y_OFFSET = 1.348; // +77.24 deg aligns ABRINGO crest toward +Z
const TARGET_HEIGHT = 2.55;
const POSE_KEYS = ['x', 'y', 'rx', 'ry', 'rz', 'scale', 'camZ', 'camY', 'visible'];

/**
 * Manages the primary full-viewport 3D Coffee Cup stage and the secondary
 * Buy-section 3D reveal canvas using shared geometry, textures, and HDRI lighting.
 */
export class CoffeeStage {
  /**
   * @param {object} options
   * @param {HTMLCanvasElement} options.heroCanvas
   * @param {HTMLCanvasElement | null} options.buyCanvas
   * @param {(percent: number) => void} [options.onProgress]
   * @param {() => void} [options.onReady]
   */
  constructor({ heroCanvas, buyCanvas, onProgress, onReady }) {
    this.heroCanvas = heroCanvas;
    this.buyCanvas = buyCanvas;
    this.onProgress = onProgress || (() => {});
    this.onReady = onReady || (() => {});

    this.pose = {
      x: 0,
      y: -0.14,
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
    this.rafId = null;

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

  _createRenderer(canvas, exposure) {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = exposure;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    return renderer;
  }

  _initRenderers() {
    this.heroRenderer = this._createRenderer(this.heroCanvas, 1.04);
    this.heroScene = new THREE.Scene();
    this.heroCamera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
    this.heroCamera.position.set(0, 0.05, 6.1);

    if (this.buyCanvas) {
      this.buyRenderer = this._createRenderer(this.buyCanvas, 1.08);
      this.buyScene = new THREE.Scene();
      this.buyCamera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
      this.buyCamera.position.set(0, 0.1, 6.15);
    }

    this._resize();
  }

  _initLights() {
    const addLights = (scene) => {
      scene.add(new THREE.AmbientLight('#fff6ea', 0.45));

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

    addLights(this.heroScene);
    if (this.buyScene) addLights(this.buyScene);
  }

  _bindEvents() {
    this._onResize = () => this._resize();
    this._onPointerMove = (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!this.drag.active) return;

      const dx = e.clientX - this.drag.lastX;
      const dy = e.clientY - this.drag.lastY;
      this.drag.targetYaw += dx * 0.0085;
      this.drag.targetPitch = THREE.MathUtils.clamp(this.drag.targetPitch + dy * 0.0045, -0.42, 0.55);
      this.drag.lastX = e.clientX;
      this.drag.lastY = e.clientY;
    };

    this._onStartDrag = (e) => {
      if (e.target.closest('button, a, nav, .modal-card')) return;
      this.drag.active = true;
      this.drag.lastX = e.clientX;
      this.drag.lastY = e.clientY;
    };

    this._onEndDrag = () => {
      this.drag.active = false;
    };

    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onEndDrag);
    window.addEventListener('pointercancel', this._onEndDrag);
    this.heroCanvas.addEventListener('pointerdown', this._onStartDrag);
    if (this.buyCanvas) this.buyCanvas.addEventListener('pointerdown', this._onStartDrag);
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

  _applyCupMaterials(root, { body, sleeve, lid }) {
    root.traverse((child) => {
      if (!child.isMesh) return;
      const name = child.name || '';
      if (name.includes('Circle.000')) {
        child.material = body;
      } else if (name.includes('Circle.005')) {
        child.material = sleeve;
      } else {
        child.material = lid;
      }
    });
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

      const pmrem = new THREE.PMREMGenerator(this.heroRenderer);
      const envRT = pmrem.fromEquirectangular(hdrTex);
      hdrTex.dispose();
      pmrem.dispose();

      this.heroScene.environment = envRT.texture;
      this.heroScene.environmentIntensity = 1.15;
      if (this.buyScene) {
        this.buyScene.environment = envRT.texture;
        this.buyScene.environmentIntensity = 1.25;
      }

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

      const box = new THREE.Box3().setFromObject(objGroup);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const uniformScale = TARGET_HEIGHT / size.y;
      this._applyCupMaterials(objGroup, this.materials);
      objGroup.position.set(-center.x * uniformScale, -center.y * uniformScale, -center.z * uniformScale);
      objGroup.scale.setScalar(uniformScale);
      objGroup.rotation.y = FRONT_FACING_Y_OFFSET;

      this.cupPivot = new THREE.Group();
      this.cupPivot.add(objGroup);
      this.heroScene.add(this.cupPivot);

      if (this.buyScene) {
        this.buyCupPivot = this.cupPivot.clone();
        const buyMaterials = {
          body: this.materials.body.clone(),
          sleeve: this.materials.sleeve.clone(),
          lid: this.materials.lid.clone(),
        };
        buyMaterials.body.color.set('#ffffff');
        buyMaterials.sleeve.color.set('#d8bc93');
        buyMaterials.lid.color.set('#181614');
        this._applyCupMaterials(this.buyCupPivot, buyMaterials);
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

  /** Updates the target material tint for the selected roast edition. */
  setVariant(index) {
    const roast = ROASTS[index] || ROASTS[0];
    this.targetColors.body.set(roast.tint.body);
    this.targetColors.sleeve.set(roast.tint.sleeve);
    this.targetColors.lid.set(roast.tint.lid);
  }

  /** Controls visibility and drop-in reveal progress for the Buy section cup. */
  setBuyVisible(isVisible, progress = 1) {
    this.buyVisible = isVisible;
    this.buyProgress = progress;
  }

  _animate() {
    this.rafId = requestAnimationFrame(() => this._animate());
    const t = this.clock.getElapsedTime();
    const damp = 0.085;

    for (const k of POSE_KEYS) {
      this.current[k] += (this.pose[k] - this.current[k]) * damp;
    }

    if (!this.drag.active) this.drag.targetPitch *= 0.96;
    this.drag.yaw += (this.drag.targetYaw - this.drag.yaw) * 0.1;
    this.drag.pitch += (this.drag.targetPitch - this.drag.pitch) * 0.1;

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
        0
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

  /** Releases animation frames and DOM event listeners. */
  dispose() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onEndDrag);
    window.removeEventListener('pointercancel', this._onEndDrag);
    this.heroCanvas.removeEventListener('pointerdown', this._onStartDrag);
    if (this.buyCanvas) this.buyCanvas.removeEventListener('pointerdown', this._onStartDrag);
    this.heroRenderer.dispose();
    if (this.buyRenderer) this.buyRenderer.dispose();
  }
}
