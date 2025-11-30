import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, SoftShadows } from '@react-three/drei'
import * as THREE from 'three'

const Building = ({ position, height, color }: { position: [number, number, number], height: number, color: string }) => {
    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
            <mesh position={[position[0], height / 2, position[2]]} castShadow receiveShadow>
                <boxGeometry args={[1.5, height, 1.5]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>
        </Float>
    )
}

const City = () => {
    const buildings = useMemo(() => {
        const items = []
        const colors = ['#3b82f6', '#6366f1', '#8b5cf6', '#cbd5e1', '#94a3b8']
        for (let i = 0; i < 30; i++) {
            const x = (Math.random() - 0.5) * 25
            const z = (Math.random() - 0.5) * 25
            // Keep center clear
            if (Math.abs(x) < 4 && Math.abs(z) < 4) continue;

            const height = Math.random() * 8 + 3
            const color = colors[Math.floor(Math.random() * colors.length)]
            items.push({ x, z, height, color, delay: Math.random() * 2 })
        }
        return items
    }, [])

    const group = useRef<THREE.Group>(null)

    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.2
        }
    })

    return (
        <group ref={group}>
            {buildings.map((b, i) => (
                <Building key={i} position={[b.x, 0, b.z]} height={b.height} color={b.color} />
            ))}
            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
                <planeGeometry args={[100, 100]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.1} metalness={0.1} />
            </mesh>
        </group>
    )
}

export const Hero3D = () => {
    return (
        <div className="h-full w-full absolute top-0 left-0 -z-10 overflow-hidden">
            <Canvas shadows camera={{ position: [15, 15, 15], fov: 35 }}>
                <SoftShadows size={10} samples={10} focus={0} />
                <ambientLight intensity={0.5} />
                <directionalLight
                    position={[10, 20, 10]}
                    intensity={1.5}
                    castShadow
                    shadow-mapSize={[1024, 1024]}
                >
                    <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20]} />
                </directionalLight>

                <City />

                <Environment preset="city" />
                <fog attach="fog" args={['#f8fafc', 20, 50]} />
            </Canvas>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/80 pointer-events-none" />
        </div>
    )
}
