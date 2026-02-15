import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const ViteLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group {...props} dispose={null} ref={mesh}>
                {/* 
                Vite Logo Structure:
                - Background: A large "V" shape (Purple/Blue gradient technically, but we use a solid color or simple geometry).
                - Foreground: A yellow lightning bolt.
                
                Approximation:
                - Background: Inverted Cone (3 sides) scale flattened to look like a shield/V.
                - Bolt: Two rotated boxes in yellow.
            */}

                {/* Background V (Pentagon/Shield-ish but simple Triangle works) */}
                <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI]}>
                    {/* Cone: radius, height, radialSegments */}
                    <coneGeometry args={[1, 2, 32]} />
                    <meshStandardMaterial color="#646CFF" /> {/* Vite Blue/Purple */}
                </mesh>

                {/* Yellow Lightning Bolt */}
                <group position={[0, 0, 0.6]}>
                    {/* Top part of bolt */}
                    <mesh position={[0.2, 0.3, 0]} rotation={[0, 0, -Math.PI / 6]}>
                        <boxGeometry args={[0.3, 1.2, 0.2]} />
                        <meshStandardMaterial color="#FFD21E" /> {/* Vite Yellow */}
                    </mesh>
                    {/* Bottom part of bolt */}
                    <mesh position={[-0.1, -0.4, 0]} rotation={[0, 0, -Math.PI / 6]}>
                        <boxGeometry args={[0.3, 0.8, 0.2]} />
                        <meshStandardMaterial color="#FFD21E" />
                    </mesh>
                </group>
            </group>
        </Float>
    );
};

export default ViteLogo;
