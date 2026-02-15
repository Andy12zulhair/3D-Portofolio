import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const PostgreSQLLogo = (props) => {
    const mesh = useRef();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <group {...props} dispose={null} ref={mesh}>
                {/* PostgreSQL Elephant Head Approximation - Blue */}

                {/* Head */}
                <mesh position={[0, 0.2, 0]}>
                    <sphereGeometry args={[0.6, 32, 32]} />
                    <meshStandardMaterial color="#336791" />
                </mesh>

                {/* Trunk */}
                <mesh position={[0, -0.4, 0.4]} rotation={[0.5, 0, 0]}>
                    <cylinderGeometry args={[0.15, 0.1, 0.6, 16]} />
                    <meshStandardMaterial color="#336791" />
                </mesh>

                {/* Ears */}
                <mesh position={[-0.5, 0.3, 0]} rotation={[0, 0, -0.2]}>
                    <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
                    <meshStandardMaterial color="#336791" />
                </mesh>
                <mesh position={[0.5, 0.3, 0]} rotation={[0, 0, 0.2]}>
                    <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
                    <meshStandardMaterial color="#336791" />
                </mesh>

                {/* Eyes */}
                <mesh position={[-0.2, 0.3, 0.5]}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                <mesh position={[0.2, 0.3, 0.5]}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshStandardMaterial color="white" />
                </mesh>

                <mesh position={[-0.2, 0.3, 0.57]}>
                    <sphereGeometry args={[0.03, 16, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
                <mesh position={[0.2, 0.3, 0.57]}>
                    <sphereGeometry args={[0.03, 16, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>

            </group>
        </Float>
    );
};

export default PostgreSQLLogo;
