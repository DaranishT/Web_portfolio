import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MousePointer2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  type: string;
  desc: string; 
  image?: string;
  [key: string]: any;
}

interface Props {
  projects: Project[];
  onProjectClick?: (project: Project) => void;
}

const HolographicProjectSphere: React.FC<Props> = ({ projects, onProjectClick }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  
  // Animation & State Refs
  const orbitGroupRef = useRef<THREE.Group | null>(null);
  const targetRotationRef = useRef<number>(0);
  
  // Interaction Flags
  const isSidebarHoveringRef = useRef<boolean>(false);
  const is3DHoveringRef = useRef<boolean>(false);
  const isPopupHoveringRef = useRef<boolean>(false);
  
  // Timeout ref for hover bridging
  const hoverTimeoutRef = useRef<any>(null);

  const [hoveredData, setHoveredData] = useState<{
    x: number;
    y: number;
    project: Project;
  } | null>(null);

  // --- SIDEBAR HANDLERS ---
  const handleSidebarHover = (index: number) => {
    isSidebarHoveringRef.current = true;
    
    // Calculate rotation to center the specific project
    const placementAngle = (index / projects.length) * Math.PI * 2;
    let target = Math.PI / 2 - placementAngle;

    if (orbitGroupRef.current) {
        const current = orbitGroupRef.current.rotation.y;
        const twoPi = Math.PI * 2;
        let diff = (target - current) % twoPi;
        if (diff < -Math.PI) diff += twoPi;
        if (diff > Math.PI) diff -= twoPi;
        targetRotationRef.current = current + diff;
    }
  };

  const handleSidebarLeave = () => {
    isSidebarHoveringRef.current = false;
  };

  // --- POPUP HANDLERS ---
  const handlePopupEnter = () => {
    isPopupHoveringRef.current = true;
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const handlePopupLeave = () => {
    isPopupHoveringRef.current = false;
    // Delay clearing to allow moving back to 3D object
    hoverTimeoutRef.current = setTimeout(() => {
        if (!is3DHoveringRef.current) {
            setHoveredData(null);
        }
    }, 200);
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // --- 1. SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.04);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 11); 

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();

    // --- MAIN GROUP ---
    const mainGroup = new THREE.Group();
    mainGroup.position.set(0, 0, 0); 
    scene.add(mainGroup);

    // --- 2. CENTRAL WIREFRAME CORE ---
    const coreGroup = new THREE.Group();
    mainGroup.add(coreGroup);

    const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(2.0, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.15 })
    );
    coreGroup.add(sphere);

    const innerSphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.2, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.4 })
    );
    coreGroup.add(innerSphere);

    // --- 3. ORBITING RING ---
    const orbitGroup = new THREE.Group();
    orbitGroupRef.current = orbitGroup;
    mainGroup.add(orbitGroup);

    const projectMeshes: THREE.Mesh[] = [];
    const radius = 4.5; 

    projects.forEach((project, i) => {
        const angle = (i / projects.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        const geometry = new THREE.PlaneGeometry(2.4, 1.35);
        let material;

        if (project.image) {
            const tex = textureLoader.load(project.image);
            tex.colorSpace = THREE.SRGBColorSpace;
            material = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
        } else {
            const canvas = document.createElement('canvas');
            canvas.width = 512; canvas.height = 288;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.fillStyle = '#050505'; ctx.fillRect(0,0,512,288);
                ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.strokeRect(4,4,504,280);
                
                ctx.fillStyle = '#fff'; 
                ctx.font = 'bold 36px Courier New'; 
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                const title = project.title.toUpperCase();
                if (title.length > 15) {
                     const words = title.split(' ');
                     const half = Math.ceil(words.length / 2);
                     ctx.fillText(words.slice(0, half).join(' '), 256, 110);
                     ctx.fillText(words.slice(half).join(' '), 256, 150);
                 } else {
                      ctx.fillText(title, 256, 130);
                 }
                 
                 ctx.fillStyle = '#00ff41';
                 ctx.font = '20px Courier New'; 
                 ctx.fillText(`// ${project.type}`, 256, 200);
            }
            
            const tex = new THREE.CanvasTexture(canvas);
            material = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
        }

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, 0, z);
        mesh.lookAt(new THREE.Vector3(0,0,0)); 
        mesh.rotateY(Math.PI);

        const frame = new THREE.Mesh(
            new THREE.PlaneGeometry(2.5, 1.45),
            new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.2 })
        );
        mesh.add(frame);

        mesh.userData = { id: project.id, project };
        frame.userData = { id: project.id, project };

        orbitGroup.add(mesh);
        projectMeshes.push(mesh);
        projectMeshes.push(frame);
    });

    // --- 4. INTERACTION ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);

    const onMouseMove = (e: MouseEvent) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(projectMeshes);

        // Reset Styles
        projectMeshes.forEach(obj => {
            if ((obj as THREE.Mesh).geometry.type === 'PlaneGeometry' && ((obj as THREE.Mesh).material as any).map) {
               (obj as THREE.Mesh).scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
               ((obj as THREE.Mesh).material as THREE.MeshBasicMaterial).color.setHex(0xffffff);
            }
        });

        if (intersects.length > 0) {
            is3DHoveringRef.current = true;
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);

            const hitObject = intersects[0].object;
            const project = hitObject.userData.project;
            
            if (project) {
                const screenMesh = projectMeshes.find(m => m.userData.id === project.id && (m.material as any).map) as THREE.Mesh;
                if (screenMesh) {
                    screenMesh.scale.lerp(new THREE.Vector3(1.15, 1.15, 1.15), 0.1);
                    (screenMesh.material as THREE.MeshBasicMaterial).color.setHex(0xccffcc);
                }

                document.body.style.cursor = 'pointer';

                const vector = new THREE.Vector3();
                (hitObject as THREE.Mesh).getWorldPosition(vector);
                vector.project(camera);
                
                const x = (vector.x * .5 + .5) * window.innerWidth;
                const y = -(vector.y * .5 - .5) * window.innerHeight;

                setHoveredData({ x, y, project });
            }

        } else {
            is3DHoveringRef.current = false;
            document.body.style.cursor = 'default';
            
            if (!isPopupHoveringRef.current && !hoverTimeoutRef.current) {
                hoverTimeoutRef.current = setTimeout(() => {
                    setHoveredData(null);
                }, 200);
            }
        }
    };

    const onClick = () => {
        if (!onProjectClick) return;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(projectMeshes);
        if (intersects.length > 0) {
            const proj = intersects[0].object.userData.project;
            if (proj) onProjectClick(proj);
        }
    };

    window.addEventListener('mousemove', onMouseMove);
    const canvasElement = renderer.domElement;
    canvasElement.addEventListener('click', onClick);

    // --- 5. ANIMATION LOOP ---
    const animate = () => {
        requestAnimationFrame(animate);

        sphere.rotation.y += 0.002;
        innerSphere.rotation.y -= 0.003;

        // Rotation Control
        const isInteracting = isSidebarHoveringRef.current || is3DHoveringRef.current || isPopupHoveringRef.current;

        if (isInteracting) {
            if (isSidebarHoveringRef.current && targetRotationRef.current !== 0) {
                 orbitGroup.rotation.y += (targetRotationRef.current - orbitGroup.rotation.y) * 0.08;
            }
        } else {
            orbitGroup.rotation.y -= 0.0015; 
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
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', onMouseMove);
        canvasElement.removeEventListener('click', onClick);
        if (mountRef.current) mountRef.current.innerHTML = '';
    };
  }, [projects, onProjectClick]);

  return (
    <div className="absolute inset-0 z-10">
        <div ref={mountRef} className="absolute inset-0" />
        
        {/* SIDEBAR OVERLAY */}
        <div className="sidebar absolute left-10 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-20 pointer-events-auto w-64">
            {projects.map((project, i) => (
                <div 
                    key={project.id}
                    className="cursor-pointer group flex items-center gap-4 py-2"
                    onMouseEnter={() => handleSidebarHover(i)}
                    onMouseLeave={handleSidebarLeave}
                    onClick={() => onProjectClick && onProjectClick(project)}
                >
                    <div className="h-[1px] w-8 bg-white/30 group-hover:w-16 group-hover:bg-terminal-green transition-all duration-300"></div>
                    <div className="flex flex-col">
                        <span className="text-[9px] text-gray-500 font-mono tracking-widest group-hover:text-terminal-green transition-colors">
                            0{i + 1} // {project.type}
                        </span>
                        <span className="text-sm font-bold text-white uppercase tracking-wider group-hover:text-terminal-green transition-colors">
                            {project.title}
                        </span>
                    </div>
                </div>
            ))}
        </div>

        {/* GIST POPUP OVERLAY */}
        {hoveredData && hoveredData.project && (
            <div 
                className="absolute z-30 pointer-events-auto flex flex-col items-center"
                style={{ 
                    left: hoveredData.x, 
                    top: hoveredData.y, 
                    transform: 'translate(-50%, -50%)' 
                }}
                onMouseEnter={handlePopupEnter}
                onMouseLeave={handlePopupLeave}
            >
                <div className="mt-32 w-64 bg-black/90 border border-terminal-green/50 backdrop-blur-md p-4 rounded-sm shadow-[0_0_20px_rgba(0,255,65,0.2)] animate-fade-in text-center group cursor-default">
                    <div className="text-terminal-green text-[10px] font-mono tracking-widest mb-1 uppercase">
                        DETECTED: {hoveredData.project.type || 'UNKNOWN'}
                    </div>
                    <h3 className="text-white font-bold text-lg leading-none mb-2">{hoveredData.project.title || 'PROJECT'}</h3>
                    {hoveredData.project.desc && (
                        <p className="text-gray-400 text-xs leading-snug mb-4 line-clamp-2">
                            {hoveredData.project.desc}
                        </p>
                    )}
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onProjectClick) onProjectClick(hoveredData.project);
                        }}
                        className="w-full flex items-center justify-center gap-2 bg-terminal-green/10 border border-terminal-green text-terminal-green text-[10px] font-bold py-2 hover:bg-terminal-green hover:text-black transition-colors cursor-pointer pointer-events-auto"
                    >
                        <MousePointer2 className="w-3 h-3" />
                        INITIALIZE_MODULE
                    </button>
                </div>
                
                <div className="w-[1px] h-12 bg-terminal-green/50 absolute top-20 -translate-y-full"></div>
                <div className="w-2 h-2 bg-terminal-green rounded-full absolute top-20 -translate-y-full shadow-[0_0_10px_#00ff41]"></div>
            </div>
        )}
    </div>
  );
};

export default HolographicProjectSphere;