import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

interface IntroSceneProps {
  onComplete: () => void;
}

const IntroTerminalScene: React.FC<IntroSceneProps> = ({ onComplete }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // 1. SETUP
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff); // Pure White Void
    scene.fog = new THREE.FogExp2(0xffffff, 0.02);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 2, 6); // Slightly higher start

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace; 
    mountRef.current.appendChild(renderer.domElement);

    // 2. CONTROLS (Allow user to move/pan)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // Smooth motion
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.1; // Prevent going under the floor
    controls.minDistance = 3;
    controls.maxDistance = 10;

    // 3. LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5); 
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // 4. LOAD THE ASSET (.gltf)
    const terminalGroup = new THREE.Group();
    scene.add(terminalGroup);

    const loader = new GLTFLoader();
    
    // IMPORTANT: Ensure 'terminal.gltf' AND 'terminal.bin' are in /public
    loader.load('/terminal.gltf', (gltf) => {
        const model = gltf.scene;
        
        // Auto-centering   
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        
        model.position.x += (model.position.x - center.x);
        model.position.y += (model.position.y - center.y);
        model.position.z += (model.position.z - center.z);
        
        // Enable shadows
        model.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });

        terminalGroup.add(model);
    }, undefined, (error) => {
        console.error('Error loading GLTF:', error);
        // Fallback cube
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshStandardMaterial({ color: 0x333333 });
        terminalGroup.add(new THREE.Mesh(geometry, material));
    });

    // 5. INTERACTION
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let isZooming = false;

    const onClick = (event: MouseEvent) => {
        if (isZooming) return; // Already triggered

        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        
        const intersects = raycaster.intersectObjects(terminalGroup.children, true);
        
        if (intersects.length > 0) {
            isZooming = true;
            controls.enabled = false; // Disable panning so we can zoom in
            document.body.style.cursor = 'default';
        }
    };

    const onMouseMove = (event: MouseEvent) => {
        if(isZooming) return;
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(terminalGroup.children, true);
        
        if(intersects.length > 0) {
            document.body.style.cursor = 'pointer';
        } else {
            document.body.style.cursor = 'grab'; // Indicate interactability
        }
    }

    window.addEventListener('click', onClick);
    window.addEventListener('mousemove', onMouseMove);

    // 6. ANIMATION LOOP
    const animate = () => {
        requestAnimationFrame(animate);

        if (!isZooming) {
            controls.update(); // Update manual controls
        } else {
            // ZOOM SEQUENCE
            // Smoothly interpolate camera to look at center and move closer
            const targetPos = new THREE.Vector3(0, 0, 1); // Destination
            camera.position.lerp(targetPos, 0.05); // Smooth move
            camera.lookAt(0, 0, 0); // Ensure looking at model

            // Trigger completion when close
            if (camera.position.z < 1.5) {
                onComplete();
            }
        }
        renderer.render(scene, camera);
    };  
    animate();

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('click', onClick);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('resize', handleResize);
        if (mountRef.current) mountRef.current.innerHTML = '';
        controls.dispose();
    };
  }, [onComplete]);

  return <div ref={mountRef} className="fixed inset-0 z-10" />;
};

export default IntroTerminalScene;