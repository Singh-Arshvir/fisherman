"use client";

/**
 * 3D River Fisherman's Portfolio - Riverbed Scene Engine
 */

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export default function ThreeScene({ onSelectPart, scrollY }) {
    const mountRef = useRef(null);
    const requestIDRef = useRef(null);

    useEffect(() => {
        // --- DATA & CONFIG (Rural/Traditional) ---
        const gearData = {
            'Fishing Rod': {
                name: 'Traditional Bamboo Rod',
                description: 'A 12ft fire-hardened bamboo rod. Its flexibility is perfect for feeling the subtle nibbles of river catfish.',
                relevance: 'Family Heirloom',
                difficulty: 'Master Craft'
            },
            'Fishing Hook': {
                name: 'Hand-Forged J-Hook',
                description: 'Simple, effective, and forged by the local blacksmith. Designed for larger freshwater prey.',
                relevance: 'Essential Tool',
                difficulty: 'Traditional'
            },
            'The Fish': {
                name: 'River Catfish',
                description: 'A silent giant of the bottom silt. This model shows the whiskers it uses to navigate murky waters.',
                relevance: 'Daily Sourced',
                difficulty: 'Resilient'
            },
            'Fishing Lure': {
                name: 'Feather & Wood Lure',
                description: 'A handcrafted lure using natural bird feathers. Mimics the local river bugs perfectly.',
                relevance: 'Precision',
                difficulty: 'Artisanal'
            },
            'Fishing Float': {
                name: 'Dried Reed Bobber',
                description: 'A high-buoyancy float made from dried marsh reeds. Extremely sensitive strike indicator.',
                relevance: 'Silent Guide',
                difficulty: 'Seasonal'
            }
        };

        // --- CORE ENGINE (Riverbed Optimization) ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0b1a0d); // Deep Moss Green
        scene.fog = new THREE.FogExp2(0x0b1a0d, 0.1); 

        const camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            0.1, 
            1000 
        );
        camera.position.set(0, 0, 10);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.enableZoom = false; 
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.3;

        // --- LIGHTING (Golden Hour River Atmosphere) ---
        const ambientLight = new THREE.AmbientLight(0x1a2a1c, 5); 
        scene.add(ambientLight);

        const sunLight = new THREE.SpotLight(0xd2b48c, 150, 60, 0.6, 0.4, 2);
        sunLight.position.set(0, 20, 5);
        scene.add(sunLight);

        // --- 3D GEAR ELEMENTS ---
        function createGear(group, type) {
            if (type === 'rod') {
                const rodGeo = new THREE.CylinderGeometry(0.04, 0.08, 12, 12);
                const rodMat = new THREE.MeshStandardMaterial({ color: 0x2d241c, roughness: 0.8 });
                const mesh = new THREE.Mesh(rodGeo, rodMat);
                mesh.name = "Fishing Rod";
                group.add(mesh);
            } else if (type === 'hook') {
                const hookGeo = new THREE.TorusGeometry(0.5, 0.05, 8, 20, Math.PI);
                const hookMat = new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.4 });
                const mesh = new THREE.Mesh(hookGeo, hookMat);
                mesh.rotation.z = Math.PI / 2;
                mesh.name = "Fishing Hook";
                group.add(mesh);
            } else if (type === 'fish') {
                const bodyGeo = new THREE.SphereGeometry(1.8, 32, 16);
                bodyGeo.scale(1, 0.3, 0.2);
                const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3d4b2e, roughness: 0.9, metalness: 0.1 });
                const mesh = new THREE.Mesh(bodyGeo, bodyMat);
                mesh.name = "The Fish";
                group.add(mesh);
            }
        }

        const rodGroup = new THREE.Group();
        createGear(rodGroup, 'rod');
        rodGroup.position.set(-7, 4, -4);
        scene.add(rodGroup);

        const hookGroup = new THREE.Group();
        createGear(hookGroup, 'hook');
        hookGroup.position.set(4, -4, -1);
        scene.add(hookGroup);

        const fishGroup = new THREE.Group();
        createGear(fishGroup, 'fish');
        fishGroup.position.set(0, -12, -8);
        scene.add(fishGroup);

        // --- ORGANIC RIVER BUBBLES ---
        const particleCount = 1500;
        const positions = new Float32Array(particleCount * 3);
        for(let i = 0; i < particleCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 60;
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMat = new THREE.PointsMaterial({
            color: 0x7fbf7f,
            size: 0.08,
            transparent: true,
            opacity: 0.4,
            blending: THREE.AdditiveBlending
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // --- INTERACTIVITY ---
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        function onClick(event) {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(scene.children, true);
            if (intersects.length > 0) {
                let obj = intersects[0].object;
                while (obj.parent && !gearData[obj.name]) { obj = obj.parent; }
                const data = gearData[obj.name];
                if (data) onSelectPart(data);
            }
        }
        window.addEventListener('click', onClick);

        // --- ANIMATION ---
        const timer = new THREE.Timer();
        function animate() {
            requestIDRef.current = requestAnimationFrame(animate);
            timer.update();
            const elapsed = timer.getElapsed();

            particles.rotation.y = elapsed * 0.03;
            rodGroup.position.y = Math.sin(elapsed * 0.4) * 0.4 + 4;
            hookGroup.position.y = Math.cos(elapsed * 0.6) * 0.2 - 4;
            fishGroup.position.y = Math.sin(elapsed * 1.2) * 0.8 - 12;
            fishGroup.rotation.y = elapsed * 0.15;

            const targetY = -scrollRef.current * 0.01;
            camera.position.y += (targetY - camera.position.y) * 0.1;
            
            controls.update();
            renderer.render(scene, camera);
        }
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('click', onClick);
            if (requestIDRef.current) cancelAnimationFrame(requestIDRef.current);
            mountRef.current?.removeChild(renderer.domElement);
            renderer.dispose();
        };
    }, [onSelectPart]); 

    const scrollRef = useRef(0);
    useEffect(() => {
        scrollRef.current = scrollY;
    }, [scrollY]);

    return <div ref={mountRef} id="canvas-container" />;
}
