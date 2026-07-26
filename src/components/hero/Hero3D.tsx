import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const Building = ({ position, height, variant }: { position: [number, number, number], height: number, variant: number }) => {
    const isGlass = variant < 0.3
    const isWhite = variant >= 0.3 && variant < 0.7

    return (
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3} floatingRange={[-0.05, 0.05]}>
            <mesh position={[position[0], height / 2, position[2]]} castShadow receiveShadow>
                <boxGeometry args={[1.2, height, 1.2]} />
                {isGlass ? (
                    <meshPhysicalMaterial
                        color="#e0f2fe"
                        transmission={0.9}
                        thickness={0.5}
                        roughness={0.05}
                        metalness={0.1}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                    />
                ) : isWhite ? (
                    <meshStandardMaterial
                        color="#ffffff"
                        roughness={0.8}
                        metalness={0.05}
                    />
                ) : (
                    <meshStandardMaterial
                        color="#f1f5f9"
                        roughness={0.6}
                        metalness={0.2}
                    />
                )}
            </mesh>
        </Float>
    )
}

const City = () => {
    const buildings = useMemo(() => {
        const items = []
        for (let i = 0; i < 25; i++) {
            const x = (Math.random() - 0.5) * 22
            const z = (Math.random() - 0.5) * 22
            // Keep center clear
            if (Math.abs(x) < 5 && Math.abs(z) < 5) continue;

            const height = Math.random() * 7 + 2.5
            const variant = Math.random()
            items.push({ x, z, height, variant })
        }
        return items
    }, [])

    const group = useRef<THREE.Group>(null)

    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.03) * 0.15
        }
    })

    return (
        <group ref={group}>
            {buildings.map((b, i) => (
                <Building key={i} position={[b.x, 0, b.z]} height={b.height} variant={b.variant} />
            ))}
            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.9} metalness={0.05} />
            </mesh>
            {/* Subtle sparkles for depth */}
            <Sparkles count={30} scale={20} size={2} speed={0.3} opacity={0.3} color="#3b82f6" />
        </group>
    )
}

export const Hero3D = () => {
    return (
        <div className="h-full w-full absolute top-0 left-0 -z-10 overflow-hidden bg-slate-50">
            <Canvas shadows camera={{ position: [12, 12, 12], fov: 40 }}>
                <color attach="background" args={['#f8fafc']} />
                <ambientLight intensity={1.2} />
                <directionalLight
                    position={[8, 15, 8]}
                    intensity={1}
                    castShadow
                    shadow-mapSize={[512, 512]}
                >
                    <orthographicCamera attach="shadow-camera" args={[-15, 15, 15, -15]} />
                </directionalLight>
                <hemisphereLight args={['#ffffff', '#94a3b8', 0.5]} />

                <City />

                <Environment preset="apartment" />
                <fog attach="fog" args={['#f8fafc', 15, 40]} />
            </Canvas>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/30 to-slate-50 pointer-events-none" />
        </div>
    )
}
