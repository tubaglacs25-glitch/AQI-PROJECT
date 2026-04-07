import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei'

export default function ThreeScene({ aqi }: { aqi: number }) {
  const intensity = Math.min(4, Math.max(1, aqi / 120))
  const color = aqi <= 100 ? '#34d399' : aqi <= 150 ? '#fbbf24' : aqi <= 200 ? '#f97316' : '#ef4444'
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 55 }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <Stars radius={100} depth={40} count={8000} factor={5} saturation={0.5} fade />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.7} enablePan={false} />
      <Sphere args={[1.7, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial color={color} attach="material" distort={0.35} speed={1.2} roughness={0.2} metalness={0.4} />
      </Sphere>
      <mesh position={[0, -2.4, 0]}>
        <torusGeometry args={[2.4, 0.03, 16, 100]} />
        <meshStandardMaterial color="#38bdf8" opacity={0.35} transparent />
      </mesh>
    </Canvas>
  )
}
