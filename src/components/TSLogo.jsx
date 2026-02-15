import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const TSLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group {...props} dispose={null} ref={mesh}>
                {/* Blue Rounded Box */}
                <mesh>
                    <boxGeometry args={[1.5, 1.5, 0.2]} />
                    <meshStandardMaterial color="#3178C6" />
                </mesh>

                {/* "TS" Text semblance - simplified as white blocks */}
                {/* T */}
                <mesh position={[-0.3, 0.1, 0.15]}>
                    <boxGeometry args={[0.4, 0.1, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position={[-0.3, -0.1, 0.15]}>
                    <boxGeometry args={[0.1, 0.5, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>

                {/* S */}
                <mesh position={[0.3, 0.2, 0.15]}>
                    <boxGeometry args={[0.3, 0.1, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position={[0.3, 0, 0.15]}>
                    <boxGeometry args={[0.3, 0.1, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position={[0.3, -0.2, 0.15]}>
                    <boxGeometry args={[0.3, 0.1, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position={[0.2, 0.1, 0.15]}>
                    <boxGeometry args={[0.1, 0.1, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position={[0.4, -0.1, 0.15]}>
                    <boxGeometry args={[0.1, 0.1, 0.05]} />
                    <meshStandardMaterial color="white" />
                </mesh>

            </group>
        </Float>
    );
};

export default TSLogo;
