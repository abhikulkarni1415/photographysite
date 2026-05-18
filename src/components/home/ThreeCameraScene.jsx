import { Float, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const CameraObject = () => (
  <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
    <mesh>
      <boxGeometry args={[1.8, 1, 0.8]} />
      <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.25} />
    </mesh>
    <mesh position={[0, 0.1, 0.45]}>
      <cylinderGeometry args={[0.25, 0.25, 0.25, 42]} />
      <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.3} />
    </mesh>
  </Float>
)

const ThreeCameraScene = () => (
  <div className="absolute right-0 top-0 hidden h-full w-1/2 lg:block">
    <Canvas camera={{ position: [0, 0, 4], fov: 52 }}>
      <ambientLight intensity={0.75} />
      <directionalLight intensity={1.2} position={[2, 2, 4]} />
      <CameraObject />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  </div>
)

export default ThreeCameraScene
