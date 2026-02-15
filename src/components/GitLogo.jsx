import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Decal, useTexture } from '@react-three/drei';

const GitLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group {...props} dispose={null}>
                {/* 
                Git Logo Shape:
                It's essentially a rotated square (rhombus) with rounded corners.
                In 3D, we can approximate this with a flattened Octahedron or a rounded Box rotated 45 degrees.
                For simplicity and style, a rotated Cube (BoxGeometry) works best for the "Pixel/Voxel" aesthetic 
                or a smooth rounded box for the modern look.
            */}

                {/* Main Orange Diamond Body */}
                <mesh ref={mesh} rotation={[0, 0, Math.PI / 4]}>
                    <boxGeometry args={[1.5, 1.5, 0.4]} />
                    <meshStandardMaterial
                        color="#F05032" // Official Git Orange 
                        roughness={0.3}
                        metalness={0.1}
                    />
                </mesh>

                {/* 
               We could add spheres to simulate the nodes in the Git logo, 
               but for a clean look, just the floating orange diamond is iconic enough,
               or we can add white spheres to mimic the "branch" structure.
            */}
                <group rotation={[0, 0, Math.PI / 4]}>
                    {/* Node 1 (Top Center) */}
                    <mesh position={[0, -0.4, 0.25]}>
                        <sphereGeometry args={[0.15, 32, 32]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    {/* Node 2 (Right) */}
                    <mesh position={[0.4, 0, 0.25]}>
                        <sphereGeometry args={[0.15, 32, 32]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    {/* Connection Horizontal */}
                    <mesh position={[0.2, 0, 0.25]} rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.05, 0.05, 0.6, 16]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                    {/* Connection Vertical */}
                    <mesh position={[0, 0, 0.25]}>
                        <cylinderGeometry args={[0.05, 0.05, 1.2, 16]} />
                        <meshStandardMaterial color="white" />
                    </mesh>
                </group>
            </group>
        </Float>
    );
};

export default GitLogo;
