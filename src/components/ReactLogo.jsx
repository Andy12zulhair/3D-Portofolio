import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const ReactLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <group {...props} dispose={null} ref={mesh}>
                {/* Center Sphere */}
                <mesh>
                    <sphereGeometry args={[0.3, 32, 32]} />
                    <meshStandardMaterial color="#61DAFB" />
                </mesh>

                {/* Electron Rings (Torus) */}
                <group rotation={[0, 0, Math.PI / 3]}>
                    <mesh>
                        <torusGeometry args={[1.2, 0.05, 16, 50]} />
                        <meshStandardMaterial color="#61DAFB" />
                    </mesh>
                </group>

                <group rotation={[0, 0, -Math.PI / 3]}>
                    <mesh>
                        <torusGeometry args={[1.2, 0.05, 16, 50]} />
                        <meshStandardMaterial color="#61DAFB" />
                    </mesh>
                </group>

                <group rotation={[0, 0, 0]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[1.2, 0.05, 16, 50]} />
                        <meshStandardMaterial color="#61DAFB" />
                    </mesh>
                </group>
            </group>
        </Float>
    );
};

export default ReactLogo;
