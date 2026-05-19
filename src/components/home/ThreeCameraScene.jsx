import { Float, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const bodyMat = <meshStandardMaterial color="#1a1d22" metalness={0.32} roughness={0.72} />
const rubberMat = <meshStandardMaterial color="#101216" metalness={0.08} roughness={0.96} />
const metalMat = <meshStandardMaterial color="#b8bec8" metalness={0.9} roughness={0.18} />
const trimMat = <meshStandardMaterial color="#d7dbe1" metalness={0.42} roughness={0.42} />
const lensMat = <meshStandardMaterial color="#13161b" metalness={0.48} roughness={0.42} />
const glassMat = <meshStandardMaterial color="#13314c" metalness={0.1} roughness={0.04} transparent opacity={0.92} />
const coatMat = <meshStandardMaterial color="#2e6c88" metalness={0.12} roughness={0.06} transparent opacity={0.7} />
const lcdMat = <meshStandardMaterial color="#0d1823" metalness={0.04} roughness={0.08} transparent opacity={0.95} />
const buttonMat = <meshStandardMaterial color="#d8dce2" metalness={0.42} roughness={0.35} />
const accentMat = <meshStandardMaterial color="#f0b76a" metalness={0.72} roughness={0.22} />

const CameraBody = () => (
  <group scale={[0.62, 0.62, 0.62]}>
    <mesh>
      <boxGeometry args={[2.54, 1.52, 1.02]} />
      {bodyMat}
    </mesh>

    <mesh position={[1.2, -0.08, 0]}>
      <boxGeometry args={[0.44, 1.26, 1.0]} />
      {rubberMat}
    </mesh>
    <mesh position={[1.34, -0.08, 0.46]} rotation={[0, 0.42, 0]}>
      <cylinderGeometry args={[0.2, 0.22, 1.26, 24, 1, false, 0, Math.PI * 0.56]} />
      {rubberMat}
    </mesh>
    <mesh position={[1.02, -0.08, 0.32]}>
      <boxGeometry args={[0.12, 1.0, 0.94]} />
      {trimMat}
    </mesh>

    <mesh position={[0, 0.9, 0]}>
      <boxGeometry args={[0.96, 0.4, 0.8]} />
      {bodyMat}
    </mesh>
    <mesh position={[-0.64, 0.74, 0]} rotation={[0, 0, 0.54]}>
      <boxGeometry args={[0.34, 0.3, 0.8]} />
      {bodyMat}
    </mesh>
    <mesh position={[0.64, 0.74, 0]} rotation={[0, 0, -0.54]}>
      <boxGeometry args={[0.34, 0.3, 0.8]} />
      {bodyMat}
    </mesh>

    <mesh position={[0, 0.9, -0.56]}>
      <boxGeometry args={[0.42, 0.24, 0.12]} />
      {rubberMat}
    </mesh>
    <mesh position={[0, 0.9, -0.64]}>
      <boxGeometry args={[0.3, 0.16, 0.03]} />
      {glassMat}
    </mesh>

    <mesh position={[0.68, 0.84, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.22, 0.22, 0.18, 40]} />
      {metalMat}
    </mesh>
    <mesh position={[0.68, 0.88, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.12, 0.12, 0.04, 24]} />
      {accentMat}
    </mesh>

    <mesh position={[0.9, 0.62, -0.42]} rotation={[0.22, 0, 0]}>
      <cylinderGeometry args={[0.14, 0.14, 0.12, 28]} />
      {metalMat}
    </mesh>

    <mesh position={[0.96, 0.8, 0.4]}>
      <cylinderGeometry args={[0.08, 0.09, 0.1, 22]} />
      {metalMat}
    </mesh>
    <mesh position={[0.98, 0.72, 0.44]}>
      <boxGeometry args={[0.08, 0.03, 0.04]} />
      {buttonMat}
    </mesh>

    <mesh position={[0, 0, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.52, 0.065, 16, 56]} />
      {metalMat}
    </mesh>
    <mesh position={[0, 0.52, 0.56]}>
      <sphereGeometry args={[0.04, 12, 12]} />
      <meshStandardMaterial color="#f0b76a" metalness={0.8} roughness={0.18} />
    </mesh>

    <mesh position={[0, 0, 0.92]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.48, 0.5, 0.82, 56]} />
      {lensMat}
    </mesh>

    <mesh position={[0, 0, 1.16]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.46, 0.47, 0.36, 56]} />
      {rubberMat}
    </mesh>

    <mesh position={[0, 0, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.43, 0.445, 0.24, 56]} />
      {lensMat}
    </mesh>

    <mesh position={[0, 0.44, 1.38]}>
      <boxGeometry args={[0.22, 0.1, 0.28]} />
      <meshStandardMaterial color="#e8e4dc" metalness={0.1} roughness={0.6} transparent opacity={0.9} />
    </mesh>

    <mesh position={[0, 0, 1.58]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.36, 0.36, 0.1, 56]} />
      {glassMat}
    </mesh>

    <mesh position={[0, 0, 1.64]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.36, 0.022, 10, 56]} />
      {trimMat}
    </mesh>

    <mesh position={[0, 0.4, 1.34]}>
      <boxGeometry args={[0.32, 0.065, 0.04]} />
      <meshStandardMaterial color="#e2ddd5" metalness={0.2} roughness={0.5} />
    </mesh>

    <mesh position={[0, 0.78, 0.12]}>
      <boxGeometry args={[0.58, 0.05, 0.26]} />
      {metalMat}
    </mesh>

    <mesh position={[-0.65, 0.28, 0.48]}>
      <boxGeometry args={[0.1, 0.05, 0.04]} />
      {buttonMat}
    </mesh>
    <mesh position={[-0.65, 0.08, 0.48]}>
      <boxGeometry args={[0.1, 0.05, 0.04]} />
      {buttonMat}
    </mesh>
    <mesh position={[-0.65, -0.12, 0.48]}>
      <boxGeometry args={[0.1, 0.05, 0.04]} />
      {buttonMat}
    </mesh>

    <mesh position={[0, -0.06, -0.58]}>
      <boxGeometry args={[1.56, 1.08, 0.07]} />
      {rubberMat}
    </mesh>

    <mesh position={[0, -0.06, -0.63]}>
      <boxGeometry args={[1.4, 0.94, 0.02]} />
      {lcdMat}
    </mesh>

    <mesh position={[0.88, 0.4, -0.56]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.12, 0.12, 0.14, 24]} />
      {metalMat}
    </mesh>

    <mesh position={[-0.72, 0.02, -0.56]}>
      <circleGeometry args={[0.09, 24]} />
      <meshStandardMaterial color="#d8dce2" metalness={0.28} roughness={0.28} />
    </mesh>
    <mesh position={[-0.54, -0.2, -0.56]}>
      <circleGeometry args={[0.06, 22]} />
      {buttonMat}
    </mesh>
    <mesh position={[-0.32, -0.2, -0.56]}>
      <circleGeometry args={[0.06, 22]} />
      {buttonMat}
    </mesh>
    <mesh position={[-0.1, -0.2, -0.56]}>
      <circleGeometry args={[0.06, 22]} />
      {buttonMat}
    </mesh>

    <mesh position={[0, 0.56, 0.53]}>
      <boxGeometry args={[0.82, 0.11, 0.05]} />
      <meshStandardMaterial color="#dadfe6" metalness={0.3} roughness={0.4} />
    </mesh>
  </group>
)

const CameraObject = () => (
  <Float speed={1.35} rotationIntensity={0.3} floatIntensity={0.5}>
    <group rotation={[0.08, -0.18, 0]}>
      <CameraBody />
    </group>
  </Float>
)

const ThreeCameraScene = () => (
  <div className="absolute right-0 top-0 hidden h-full w-1/2 lg:block">
    <Canvas camera={{ position: [0, 0.35, 5.1], fov: 38 }}>
      <directionalLight intensity={2.2} position={[3, 5, 5]} color="#fff7ec" />
      <directionalLight intensity={0.95} position={[-5, 3, -4]} color="#bfd2e7" />
      <pointLight intensity={1.1} position={[0, -3, 2]} color="#f0b76a" distance={14} />
      <ambientLight intensity={0.34} color="#ece1d2" />
      <CameraObject />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.58}
        maxPolarAngle={Math.PI * 0.55}
        minPolarAngle={Math.PI * 0.35}
      />
    </Canvas>
  </div>
)

export default ThreeCameraScene
