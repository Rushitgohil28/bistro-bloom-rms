import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function createToppingMesh(topping, dishType, index) {
  const group = new THREE.Group();
  const color = new THREE.Color(topping.color || '#F59E0B');

  // Spread toppings nicely on top of the dish
  const count = topping.shape === 'cheese' || topping.shape === 'sauce' ? 1 : 9;
  const maxRadius = dishType === 'burger' ? 0.85 : dishType === 'pizza' ? 1.35 : 0.9;
  const baseY =
    dishType === 'pizza'
      ? 0.23
      : dishType === 'burger'
        ? 0.62
        : dishType === 'pasta'
          ? 0.56
          : dishType === 'bowl'
            ? 0.52
            : 0.62;

  if (topping.shape === 'cheese') {
    const geo = new THREE.CylinderGeometry(maxRadius * 0.95, maxRadius * 0.98, 0.04, 32);
    const mat = new THREE.MeshStandardMaterial({
      color: '#FEF08A',
      roughness: 0.35,
      metalness: 0.05,
      transparent: true,
      opacity: 0.88
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = baseY - 0.01;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return group;
  }

  if (topping.shape === 'sauce') {
    const curvePoints = [];
    for (let i = 0; i <= 24; i++) {
      const t = (i / 24) * Math.PI * 3.5;
      const r = (i / 24) * maxRadius * 0.8;
      curvePoints.push(new THREE.Vector3(Math.cos(t) * r, baseY + 0.03, Math.sin(t) * r));
    }
    const curve = new THREE.CatmullRomCurve3(curvePoints);
    const geo = new THREE.TubeGeometry(curve, 48, 0.028, 8, false);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.1 });
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);
    return group;
  }

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + index * 0.7;
    const radius = i === 0 ? 0.15 : (0.35 + ((i * 37) % 60) / 100) * maxRadius;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    let mesh;
    if (topping.shape === 'pepperoni') {
      const geo = new THREE.CylinderGeometry(0.18, 0.18, 0.035, 20);
      const mat = new THREE.MeshStandardMaterial({ color: '#DC2626', roughness: 0.45 });
      mesh = new THREE.Mesh(geo, mat);
    } else if (topping.shape === 'olive' || topping.shape === 'jalapeno' || topping.shape === 'onion') {
      const geo = new THREE.TorusGeometry(0.11, 0.035, 10, 20);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35 });
      mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = Math.PI / 2 + (Math.sin(i) * 0.15);
    } else if (topping.shape === 'basil') {
      const geo = new THREE.SphereGeometry(0.14, 12, 8);
      geo.scale(1.2, 0.18, 0.7);
      const mat = new THREE.MeshStandardMaterial({ color: '#15803D', roughness: 0.5 });
      mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.y = angle;
      mesh.rotation.z = 0.2;
    } else if (topping.shape === 'paneer') {
      const geo = new THREE.BoxGeometry(0.17, 0.14, 0.17);
      const mat = new THREE.MeshStandardMaterial({ color: '#FDE68A', roughness: 0.6 });
      mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.y = angle;
    } else if (topping.shape === 'mushroom') {
      const geo = new THREE.CylinderGeometry(0.13, 0.08, 0.06, 12);
      const mat = new THREE.MeshStandardMaterial({ color: '#A8A29E', roughness: 0.7 });
      mesh = new THREE.Mesh(geo, mat);
    } else {
      // corn or default
      const geo = new THREE.SphereGeometry(0.065, 10, 10);
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.3 });
      mesh = new THREE.Mesh(geo, mat);
    }

    mesh.position.set(x, baseY + 0.02 + (i % 2) * 0.015, z);
    mesh.castShadow = true;
    group.add(mesh);
  }

  return group;
}

function buildDishGroup(item, selectedToppings) {
  const dish = new THREE.Group();
  const type = item?.modelType || 'pizza';
  const accentColor = new THREE.Color(item?.modelColor || '#059669');

  if (type === 'pizza') {
    // Wooden serving board
    const boardGeo = new THREE.CylinderGeometry(1.95, 1.95, 0.1, 48);
    const boardMat = new THREE.MeshStandardMaterial({ color: '#C68B59', roughness: 0.75 });
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.y = -0.05;
    board.receiveShadow = true;
    dish.add(board);

    // Pizza base
    const baseGeo = new THREE.CylinderGeometry(1.65, 1.68, 0.12, 48);
    const baseMat = new THREE.MeshStandardMaterial({ color: '#EAB364', roughness: 0.8 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    dish.add(base);

    // Puffy crust rim
    const crustGeo = new THREE.TorusGeometry(1.56, 0.14, 16, 48);
    const crustMat = new THREE.MeshStandardMaterial({ color: '#D99145', roughness: 0.75 });
    const crust = new THREE.Mesh(crustGeo, crustMat);
    crust.rotation.x = Math.PI / 2;
    crust.position.y = 0.12;
    crust.castShadow = true;
    dish.add(crust);

    // Tomato / pesto sauce
    const sauceGeo = new THREE.CylinderGeometry(1.48, 1.48, 0.04, 40);
    const sauceMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.4 });
    const sauce = new THREE.Mesh(sauceGeo, sauceMat);
    sauce.position.y = 0.14;
    dish.add(sauce);

    // Melted mozzarella base
    const cheeseGeo = new THREE.CylinderGeometry(1.42, 1.42, 0.04, 40);
    const cheeseMat = new THREE.MeshStandardMaterial({ color: '#FEF9C3', roughness: 0.35 });
    const cheese = new THREE.Mesh(cheeseGeo, cheeseMat);
    cheese.position.y = 0.17;
    cheese.receiveShadow = true;
    dish.add(cheese);
  } else if (type === 'burger') {
    // White ceramic plate
    const plateGeo = new THREE.CylinderGeometry(1.8, 1.45, 0.1, 48);
    const plateMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.2, metalness: 0.05 });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.y = -0.05;
    plate.receiveShadow = true;
    dish.add(plate);

    // Bottom bun
    const bottomBun = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 0.95, 0.28, 32),
      new THREE.MeshStandardMaterial({ color: '#E09F5A', roughness: 0.7 })
    );
    bottomBun.position.y = 0.16;
    bottomBun.castShadow = true;
    dish.add(bottomBun);

    // Lettuce layer
    const lettuce = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 1.08, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: '#4ADE80', roughness: 0.55 })
    );
    lettuce.position.y = 0.34;
    lettuce.castShadow = true;
    dish.add(lettuce);

    // Patty
    const patty = new THREE.Mesh(
      new THREE.CylinderGeometry(1.02, 1.02, 0.26, 32),
      new THREE.MeshStandardMaterial({ color: '#5C3317', roughness: 0.85 })
    );
    patty.position.y = 0.49;
    patty.castShadow = true;
    dish.add(patty);

    // Melted cheddar
    const cheese = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.06, 1.5),
      new THREE.MeshStandardMaterial({ color: '#FACC15', roughness: 0.35 })
    );
    cheese.position.y = 0.64;
    cheese.rotation.y = Math.PI / 4;
    dish.add(cheese);

    // Tomato slice
    const tomato = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: '#EF4444', roughness: 0.3 })
    );
    tomato.position.y = 0.72;
    dish.add(tomato);

    // Top dome bun
    const topBunGeo = new THREE.SphereGeometry(1.02, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const topBun = new THREE.Mesh(
      topBunGeo,
      new THREE.MeshStandardMaterial({ color: '#D98A3C', roughness: 0.6 })
    );
    topBun.position.y = 0.78;
    topBun.scale.y = 0.75;
    topBun.castShadow = true;
    dish.add(topBun);

    // Sesame seeds
    const seedGeo = new THREE.SphereGeometry(0.035, 8, 8);
    seedGeo.scale(1.5, 0.6, 1);
    const seedMat = new THREE.MeshStandardMaterial({ color: '#FEF3C7', roughness: 0.5 });
    for (let i = 0; i < 18; i++) {
      const phi = Math.acos(1 - (i + 0.5) / 22);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const seed = new THREE.Mesh(seedGeo, seedMat);
      seed.position.set(
        Math.sin(phi) * Math.cos(theta) * 0.98,
        0.78 + Math.cos(phi) * 0.75,
        Math.sin(phi) * Math.sin(theta) * 0.98
      );
      dish.add(seed);
    }
  } else if (type === 'pasta' || type === 'bowl') {
    // Deep artisan ceramic bowl
    const bowlOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 0.95, 0.75, 40),
      new THREE.MeshStandardMaterial({ color: '#FFF8F0', roughness: 0.25, metalness: 0.05 })
    );
    bowlOuter.position.y = 0.32;
    bowlOuter.castShadow = true;
    bowlOuter.receiveShadow = true;
    dish.add(bowlOuter);

    // Sauce / base pool
    const fill = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.38, 0.12, 36),
      new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.35 })
    );
    fill.position.y = 0.52;
    dish.add(fill);

    if (type === 'pasta') {
      // Twirled pasta ribbons
      const pastaMat = new THREE.MeshStandardMaterial({ color: '#FDE047', roughness: 0.45 });
      for (let i = 0; i < 10; i++) {
        const torus = new THREE.Mesh(new THREE.TorusGeometry(0.35 + (i % 3) * 0.18, 0.055, 10, 24), pastaMat);
        torus.rotation.x = Math.PI / 2 + (i % 2) * 0.25;
        torus.rotation.y = i * 0.6;
        torus.position.set(Math.cos(i) * 0.32, 0.56 + (i % 3) * 0.03, Math.sin(i) * 0.32);
        torus.castShadow = true;
        dish.add(torus);
      }
    } else {
      // Bowl colorful segments
      const colors = ['#22C55E', '#F97316', '#EF4444', '#EAB308', '#84CC16'];
      colors.forEach((c, idx) => {
        const angle = (idx / colors.length) * Math.PI * 2;
        const scoop = new THREE.Mesh(
          new THREE.SphereGeometry(0.36, 16, 12),
          new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 })
        );
        scoop.scale.y = 0.55;
        scoop.position.set(Math.cos(angle) * 0.65, 0.55, Math.sin(angle) * 0.65);
        scoop.castShadow = true;
        dish.add(scoop);
      });
    }
  } else if (type === 'fries') {
    // Ceramic plate + cup
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 1.2, 0.08, 36),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.2 })
    );
    plate.position.y = -0.04;
    dish.add(plate);

    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.65, 0.9, 28),
      new THREE.MeshStandardMaterial({ color: '#14221B', roughness: 0.5 })
    );
    cup.position.y = 0.45;
    cup.castShadow = true;
    dish.add(cup);

    const fryMat = new THREE.MeshStandardMaterial({ color: '#FBBF24', roughness: 0.6 });
    for (let i = 0; i < 24; i++) {
      const fry = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.15, 0.11), fryMat);
      const angle = (i / 24) * Math.PI * 2;
      const r = (i % 3) * 0.22;
      fry.position.set(Math.cos(angle) * r, 0.85 + (i % 2) * 0.1, Math.sin(angle) * r);
      fry.rotation.z = (Math.cos(angle) * 0.25);
      fry.rotation.x = (Math.sin(angle) * 0.25);
      fry.castShadow = true;
      dish.add(fry);
    }
  } else if (type === 'drink') {
    // Glass
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.58, 1.8, 32, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
        metalness: 0.1
      })
    );
    glass.position.y = 0.9;
    dish.add(glass);

    // Liquid
    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.54, 1.4, 32),
      new THREE.MeshStandardMaterial({ color: accentColor, transparent: true, opacity: 0.82, roughness: 0.15 })
    );
    liquid.position.y = 0.72;
    dish.add(liquid);

    // Ice cubes
    const iceMat = new THREE.MeshStandardMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.75, roughness: 0.1 });
    for (let i = 0; i < 4; i++) {
      const ice = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), iceMat);
      ice.position.set((i % 2 ? 0.2 : -0.2), 1.32, (i < 2 ? 0.18 : -0.18));
      ice.rotation.set(i, i * 0.5, 0.3);
      dish.add(ice);
    }

    // Straw
    const straw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12),
      new THREE.MeshStandardMaterial({ color: '#14221B', roughness: 0.3 })
    );
    straw.position.set(0.25, 1.2, 0.1);
    straw.rotation.z = -0.22;
    dish.add(straw);
  } else {
    // Dessert (Tiramisu jar)
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.2, 0.08, 36),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.2 })
    );
    plate.position.y = -0.04;
    dish.add(plate);

    const sponge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.8, 0.45, 32),
      new THREE.MeshStandardMaterial({ color: '#78350F', roughness: 0.8 })
    );
    sponge.position.y = 0.25;
    dish.add(sponge);

    const cream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.85, 0.45, 32),
      new THREE.MeshStandardMaterial({ color: '#FFFBEB', roughness: 0.4 })
    );
    cream.position.y = 0.7;
    dish.add(cream);

    const cocoa = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.86, 0.06, 32),
      new THREE.MeshStandardMaterial({ color: '#451A03', roughness: 0.95 })
    );
    cocoa.position.y = 0.95;
    dish.add(cocoa);
  }

  // Add dynamic 3D toppings!
  selectedToppings.forEach((topping, idx) => {
    const tMesh = createToppingMesh(topping, type, idx);
    dish.add(tMesh);
  });

  return dish;
}

export default function Dish3DViewer({ item, selectedToppings = [], height = 280 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const h = container.clientHeight || height;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ECFDF5');

    const camera = new THREE.PerspectiveCamera(42, width / h, 0.1, 100);
    camera.position.set(0, 2.7, 3.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm restaurant studio lighting
    const ambient = new THREE.AmbientLight('#FFFBEB', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ECFDF5', 1.4);
    keyLight.position.set(4, 7, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#FCD34D', 0.55);
    fillLight.position.set(-4, 3, -3);
    scene.add(fillLight);

    // Ground shadow catcher
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 48),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.11;
    ground.receiveShadow = true;
    scene.add(ground);

    const dishGroup = buildDishGroup(item, selectedToppings);
    scene.add(dishGroup);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 6.2;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.6;

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const observer = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const newH = container.clientHeight;
      if (w > 0 && newH > 0) {
        camera.aspect = w / newH;
        camera.updateProjectionMatrix();
        renderer.setSize(w, newH);
      }
    });
    observer.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      controls.dispose();
      renderer.dispose();
    };
  }, [item, selectedToppings, height]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50/70">
      <div
        ref={containerRef}
        className="h-[210px] w-full touch-none cursor-grab active:cursor-grabbing sm:h-[270px]"
      />
      <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10px] font-medium text-amber-900/80 sm:bottom-2.5 sm:left-3 sm:right-3 sm:text-[11px]">
        <span className="truncate rounded-full bg-white/85 px-2.5 py-1 shadow-sm backdrop-blur">
          Drag to rotate 360° • Pinch/Scroll to zoom
        </span>
        <span className="shrink-0 rounded-full bg-white/85 px-2.5 py-1 shadow-sm backdrop-blur">
          3D ({selectedToppings.length} toppings)
        </span>
      </div>
    </div>
  );
}
