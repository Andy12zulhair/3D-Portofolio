import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const FigmaLogo = (props) => {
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
                Figma Logo Structure: 
                Top-Left (Red), Top-Right (Orange)
                Mid-Left (Purple), Mid-Right (Blue)
                Bot-Left (Green)
            */}

                {/* Top Left - Red */}
                <mesh position={[-0.5, 1, 0]}>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial color="#F24E1E" />
                </mesh>

                {/* Top Right - Orange */}
                <mesh position={[0.5, 1, 0]}>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial color="#FF7262" />
                </mesh>

                {/* Mid Left - Purple */}
                <mesh position={[-0.5, 0, 0]}>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial color="#A259FF" />
                </mesh>

                {/* Mid Right - Blue (Circle) */}
                <mesh position={[0.5, 0, 0]}>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial color="#1ABCFE" />
                </mesh>

                {/* Bottom - Green (Teardrop sphere) */}
                <mesh position={[-0.5, -1, 0]}>
                    <sphereGeometry args={[0.5, 32, 32]} />
                    <meshStandardMaterial color="#0ACF83" />
                </mesh>
            </group>
        </Float>
    );
};

export default FigmaLogo;
