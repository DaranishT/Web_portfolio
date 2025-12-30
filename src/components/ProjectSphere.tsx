import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Project {
  title: string;
  link: string;
}

interface ProjectSphereProps {
  projects: Project[];
}

const ProjectSphere: React.FC<ProjectSphereProps> = ({ projects }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // SCENE
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.002); 

    // CAMERA
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 18;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // INTERACTION
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    // CREATE SCREENS
    const vector = new THREE.Vector3();
    const phi = Math.PI * (3 - Math.sqrt(5)); 
    const projectMeshes: THREE.Mesh[] = [];

    projects.forEach((project, i) => {
      const y = 1 - (i / (projects.length - 1)) * 2; 
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      vector.set(x, y, z).multiplyScalar(8); 

      const geometry = new THREE.PlaneGeometry(3, 2);
      
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 340;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
          ctx.fillStyle = 'rgba(20, 30, 40, 0.9)';
          ctx.fillRect(0, 0, 512, 340);
          ctx.strokeStyle = '#00ffcc';
          ctx.lineWidth = 4;
          ctx.strokeRect(0, 0, 512, 340);
          
          ctx.font = 'bold 40px monospace';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText(project.title, 256, 170);
          
          ctx.font = '20px monospace';
          ctx.fillStyle = '#00ffcc';
          ctx.fillText("ACCESS MODULE", 256, 220);
      }

      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.MeshBasicMaterial({ 
        map: texture,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(vector);
      mesh.lookAt(vector.multiplyScalar(2)); 
      
      mesh.userData = { id: i, link: project.link }; 
      sphereGroup.add(mesh);
      projectMeshes.push(mesh);
    });

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onClick = () => {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(projectMeshes);
        if (intersects.length > 0) {
            const item = intersects[0].object;
            alert(`Opening Module: ${projects[item.userData.id].title}`);
        }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);

    const animate = () => {
      requestAnimationFrame(animate);
      sphereGroup.rotation.y += 0.002;
      sphereGroup.rotation.x += 0.001;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(projectMeshes);

      projectMeshes.forEach(mesh => {
        mesh.scale.set(1, 1, 1);
        // @ts-ignore
        mesh.material.opacity = 0.8;
      });

      if (intersects.length > 0) {
        const hovered = intersects[0].object as THREE.Mesh;
        hovered.scale.set(1.2, 1.2, 1.2);
        // @ts-ignore
        hovered.material.opacity = 1;
        document.body.style.cursor = 'pointer';
      } else {
        document.body.style.cursor = 'default';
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
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) mountRef.current.innerHTML = '';
    };
  }, [projects]);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
};

export default ProjectSphere;