import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Fireflies = ({ count = 80 }) => {
    const mesh = useRef();

    // Generate random initial positions
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 15;     // x
            pos[i * 3 + 1] = Math.random() * 8 + 1;      // y (1 to 9) - keep above floor
            pos[i * 3 + 2] = (Math.random() - 0.5) * 12; // z
        }
        return pos;
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;

        const positions = mesh.current.geometry.attributes.position.array;
        const time = state.clock.elapsedTime;

        for (let i = 0; i < count; i++) {
            // Subtle floating movement
            const i3 = i * 3;
            // Add some noise-like movement
            positions[i3] += Math.sin(time * 0.3 + positions[i3 + 1]) * 0.005;
            positions[i3 + 1] += Math.cos(time * 0.2 + positions[i3]) * 0.005;
            positions[i3 + 2] += Math.sin(time * 0.2 + positions[i3]) * 0.005;

            // Keep within bounds (optional looping if they drift too far)
            if (Math.abs(positions[i3]) > 10) positions[i3] *= -0.9;
        }

        mesh.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            {/* 
               Solid "Pixel" Style:
               - size: 0.3 (large enough to be seen as squares)
               - color: #FFD700 (Gold/Yellow)
               - blending: Normal (default) for solid look 
               - transparent: false (opaque)
            */}
            <pointsMaterial
                size={0.25}
                color="#FFD700"
                sizeAttenuation={true}
                depthWrite={false}
                transparent={false}
                opacity={1.0}
            />
        </points>
    );
};

export default Fireflies;
