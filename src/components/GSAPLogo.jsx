import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const GSAPLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        state.camera.lookAt(0, 0, 0);
        if (mesh.current) {
            // mesh.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
            mesh.current.rotation.y += 0.02;
        }
    });

    return (
        <Float speed={5} rotationIntensity={2} floatIntensity={2}>
            <group {...props} dispose={null} ref={mesh}>
                {/* GSAP Green Sock/Gear Concept - Use a Green Torus Knot for "Animation/Motion" complexity */}
                <mesh>
                    <torusKnotGeometry args={[0.6, 0.2, 100, 16]} />
                    <meshStandardMaterial color="#88CE02" roughness={0.2} metalness={0.5} />
                </mesh>
            </group>
        </Float>
    );
};

export default GSAPLogo;
