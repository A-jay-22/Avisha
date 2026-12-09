import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import painterImage from '../assets/painter.webp';

export default function HeroScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    const painter = new THREE.Group();
    scene.add(painter);

    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(1.82, 64),
      new THREE.MeshBasicMaterial({
        color: 0xe9eff5,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      })
    );
    halo.position.set(0, 0.05, -0.55);
    painter.add(halo);

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.84, 0.018, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0xb8914a,
        transparent: true,
        opacity: 0.7,
      })
    );
    haloRing.position.set(0, 0.05, -0.5);
    painter.add(haloRing);

    const groundShadow = new THREE.Mesh(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({
        color: 0x263c51,
        transparent: true,
        opacity: 0.13,
        depthWrite: false,
      })
    );
    groundShadow.scale.set(1.25, 0.2, 1);
    groundShadow.position.set(0, -2.15, -0.32);
    painter.add(groundShadow);

    const texture = new THREE.TextureLoader().load(painterImage, () => {
      if (reducedMotion.matches && !disposed) renderer.render(scene, camera);
    });
    texture.colorSpace = THREE.SRGBColorSpace;

    const character = new THREE.Mesh(
      new THREE.PlaneGeometry(3.15, 4.72),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        alphaTest: 0.015,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    character.position.z = 0.1;
    painter.add(character);

    const dropMaterials = [
      new THREE.MeshBasicMaterial({ color: 0x2d83cc }),
      new THREE.MeshBasicMaterial({ color: 0xc49a55 }),
    ];
    const drops = [
      { x: -1.48, y: 1.35, z: -0.2, size: 0.065, phase: 0.4, material: 0 },
      { x: 1.5, y: 1.15, z: -0.2, size: 0.08, phase: 1.8, material: 1 },
      { x: 1.48, y: -1.4, z: 0.25, size: 0.055, phase: 2.7, material: 0 },
    ].map(({ x, y, z, size, phase, material }) => {
      const drop = new THREE.Mesh(
        new THREE.SphereGeometry(size, 20, 16),
        dropMaterials[material]
      );
      drop.position.set(x, y, z);
      painter.add(drop);
      return { mesh: drop, y, phase };
    });

    const hero = container.closest('#home');
    let scrollProgress = 0;
    const updateScroll = () => {
      if (!hero) return;
      scrollProgress = THREE.MathUtils.clamp(
        -hero.getBoundingClientRect().top / Math.max(hero.offsetHeight * 0.52, 1),
        0,
        1
      );
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion.matches) renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    let frameId;
    const render = () => {
      const time = performance.now() * 0.001;
      if (!reducedMotion.matches) {
        painter.rotation.y = Math.sin(time * 0.65) * 0.035 + scrollProgress * 0.14;
        painter.rotation.x = Math.cos(time * 0.5) * 0.012;
        painter.rotation.z = Math.sin(time * 0.7) * 0.01 - scrollProgress * 0.04;
        painter.position.y = Math.sin(time * 0.9) * 0.055 + scrollProgress * 0.12;
        drops.forEach(({ mesh, y, phase }) => {
          mesh.position.y = y + Math.sin(time + phase) * 0.07;
        });
      }
      renderer.render(scene, camera);
      if (!reducedMotion.matches) frameId = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScroll);
      resizeObserver.disconnect();
      const uniqueMaterials = new Set();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const objectMaterials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          objectMaterials.forEach((material) => uniqueMaterials.add(material));
        }
      });
      uniqueMaterials.forEach((material) => material.dispose());
      texture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      className="hero-scene"
      ref={containerRef}
      role="img"
      aria-label="Cheerful painter illustration with a paintbrush and bucket."
    />
  );
}
