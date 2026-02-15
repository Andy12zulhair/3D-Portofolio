import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const TailwindLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    // Custom wave shape approximation using curved tubes or distorted spheres
    // Tailwind logo is two wave/crescent shapes
    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group {...props} dispose={null} ref={mesh}>
                {/* Large Wave */}
                <mesh position={[-0.5, 0.2, 0]} rotation={[0, 0, -0.5]}>
                    <torusGeometry args={[0.6, 0.2, 16, 30, Math.PI]} />
                    <meshStandardMaterial color="#38BDF8" />
                </mesh>
                <mesh position={[-0.9, -0.2, 0]} rotation={[0, 0, 2.5]}>
                    <capsuleGeometry args={[0.2, 0.5, 4, 8]} />
                    <meshStandardMaterial color="#38BDF8" />
                </mesh>

                {/* Small Wave */}
                <mesh position={[0.6, 0.5, 0]} rotation={[0, 0, -0.5]}>
                    <torusGeometry args={[0.4, 0.15, 16, 30, Math.PI]} />
                    <meshStandardMaterial color="#38BDF8" />
                </mesh>
                <mesh position={[0.3, 0.2, 0]} rotation={[0, 0, 2.5]}>
                    <capsuleGeometry args={[0.15, 0.4, 4, 8]} />
                    <meshStandardMaterial color="#38BDF8" />
                </mesh>

                {/* 
            Simplified: Just use two spheres deformed or capsules to get the "feel" 
            Tailwind logo is complex to model procedurally perfectly.
            Let's use a "Fluid" approximation.
           */}
                <mesh position={[0, 0, 0]} visible={false}>
                    {/* Hidden reference center */}
                </mesh>
            </group>
        </Float>
    );
};

export default TailwindLogo;
