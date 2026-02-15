import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const NodeLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group {...props} dispose={null} ref={mesh}>
                {/* Node.js Hexagon Shield */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[1, 1, 0.2, 6]} />
                    <meshStandardMaterial color="#339933" />
                </mesh>

                {/* Inner Detail (N-shape approximation or just hollow center) */}
                <mesh position={[0, 0, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.7, 0.7, 0.2, 6]} />
                    <meshStandardMaterial color="#339933" emissive="#3E863D" emissiveIntensity={0.5} />
                </mesh>
                <mesh position={[0, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.6, 0.6, 0.2, 6]} />
                    <meshStandardMaterial color="#339933" />
                </mesh>

                {/* Simple White Text "JS" or Dot */}
                <mesh position={[0.2, -0.2, 0.2]}>
                    <boxGeometry args={[0.4, 0.4, 0.1]} />
                    <meshStandardMaterial color="white" />
                </mesh>
            </group>
        </Float>
    );
};

export default NodeLogo;
