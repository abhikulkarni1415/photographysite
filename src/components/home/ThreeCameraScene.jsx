import { Float, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

/* ─── Realistic DSLR material palette ─────────────────── */
// Camera body: very dark textured charcoal (like a Canon / Nikon body)
const bodyMat   = <meshStandardMaterial color="#1c1c1e" metalness={0.38} roughness={0.62} />
// Grip rubber
const rubberMat = <meshStandardMaterial color="#111113" metalness={0.12} roughness={0.94} />
// Metal parts: silver-grey
const silverMat = <meshStandardMaterial color="#adb2bb" metalness={0.96} roughness={0.12} />
// Gold accent
const goldMat   = <meshStandardMaterial color="#c8a82e" metalness={0.94} roughness={0.16} />
// Lens barrel: matte black aluminium
const lensMat   = <meshStandardMaterial color="#151518" metalness={0.62} roughness={0.38} />
// Lens glass: deep blue convex element
const glassMat  = <meshStandardMaterial color="#0d2239" metalness={0.08} roughness={0.04} transparent opacity={0.88} />
// Lens coating shimmer (blue-green ARC)
const coatMat   = <meshStandardMaterial color="#1e3f5a" metalness={0.15} roughness={0.06} transparent opacity={0.72} />
// LCD screen
const lcdMat    = <meshStandardMaterial color="#0e1a26" metalness={0.04} roughness={0.06} transparent opacity={0.92} />

/*
  Realistic compact DSLR — scale 0.72 so it sits naturally in the hero.
  Modelled after a Canon EOS-style body:
    • main body block  (wider than tall, slight depth)
    • right-hand rubber grip
    • pentaprism hump (left-centre, slanted sides)
    • viewfinder eyepiece
    • mode dial + sub-dial
    • shutter button
    • lens mount ring  (left-centre on body face)
    • lens barrel: base tube → zoom ring (rubber) → focus ring → front element
    • multi-layer lens glass with ARC coating torus
    • hotshoe rail
    • rear LCD panel
    • gold body trim lines
*/
const CameraBody = () => (
  <group scale={[0.72, 0.72, 0.72]}>

    {/* ── 1. Main body ──────────────────────────────────────── */}
    <mesh>
      <boxGeometry args={[2.4, 1.55, 1.1]} />
      {bodyMat}
    </mesh>

    {/* ── 2. Grip slab (right side) ─────────────────────────── */}
    <mesh position={[1.22, -0.08, 0]}>
      <boxGeometry args={[0.35, 1.22, 1.1]} />
      {rubberMat}
    </mesh>
    {/* grip front rounded edge */}
    <mesh position={[1.3, -0.08, 0.5]} rotation={[0, 0.4, 0]}>
      <cylinderGeometry args={[0.18, 0.2, 1.22, 20, 1, false, 0, Math.PI * 0.55]} />
      {rubberMat}
    </mesh>

    {/* ── 3. Pentaprism hump ────────────────────────────────── */}
    <mesh position={[-0.1, 1.02, 0]}>
      <boxGeometry args={[0.96, 0.42, 0.82]} />
      {bodyMat}
    </mesh>
    {/* left slope */}
    <mesh position={[-0.72, 0.84, 0]} rotation={[0, 0, 0.56]}>
      <boxGeometry args={[0.34, 0.32, 0.82]} />
      {bodyMat}
    </mesh>
    {/* right slope */}
    <mesh position={[0.52, 0.84, 0]} rotation={[0, 0, -0.56]}>
      <boxGeometry args={[0.34, 0.32, 0.82]} />
      {bodyMat}
    </mesh>

    {/* ── 4. Viewfinder eyepiece (rear) ─────────────────────── */}
    <mesh position={[-0.1, 1.02, -0.58]}>
      <boxGeometry args={[0.42, 0.28, 0.12]} />
      {rubberMat}
    </mesh>
    {/* VF glass */}
    <mesh position={[-0.1, 1.02, -0.66]}>
      <boxGeometry args={[0.32, 0.2, 0.04]} />
      {glassMat}
    </mesh>

    {/* ── 5. Mode dial ──────────────────────────────────────── */}
    <mesh position={[0.6, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.24, 0.24, 0.2, 40]} />
      {silverMat}
    </mesh>
    {/* knurled edge ring */}
    <mesh position={[0.6, 0.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.245, 0.018, 8, 40]} />
      {goldMat}
    </mesh>

    {/* ── 6. Sub-command dial (rear top-right) ──────────────── */}
    <mesh position={[0.85, 0.72, -0.42]} rotation={[0.3, 0, 0]}>
      <cylinderGeometry args={[0.14, 0.14, 0.12, 28]} />
      {silverMat}
    </mesh>

    {/* ── 7. Shutter button ─────────────────────────────────── */}
    <mesh position={[0.9, 0.84, 0.46]}>
      <cylinderGeometry args={[0.09, 0.1, 0.11, 22]} />
      {silverMat}
    </mesh>
    {/* red AF-assist ring */}
    <mesh position={[0.9, 0.84, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.09, 0.012, 8, 22]} />
      <meshStandardMaterial color="#cc2200" metalness={0.4} roughness={0.5} />
    </mesh>

    {/* ── 8. Lens mount ring ────────────────────────────────── */}
    <mesh position={[-0.2, 0.0, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.52, 0.065, 16, 56]} />
      {silverMat}
    </mesh>
    {/* mount index dot (gold) */}
    <mesh position={[-0.2, 0.52, 0.56]}>
      <sphereGeometry args={[0.04, 12, 12]} />
      {goldMat}
    </mesh>

    {/* ── 9. Lens base tube ─────────────────────────────────── */}
    <mesh position={[-0.2, 0.0, 0.96]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.48, 0.5, 0.82, 56]} />
      {lensMat}
    </mesh>

    {/* ── 10. Zoom ring (rubber) ────────────────────────────── */}
    <mesh position={[-0.2, 0.0, 1.16]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.46, 0.47, 0.36, 56]} />
      {rubberMat}
    </mesh>

    {/* ── 11. Focus ring ────────────────────────────────────── */}
    <mesh position={[-0.2, 0.0, 1.42]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.44, 0.455, 0.26, 56]} />
      {silverMat}
    </mesh>
    {/* focus scale window */}
    <mesh position={[-0.2, 0.46, 1.42]}>
      <boxGeometry args={[0.22, 0.1, 0.28]} />
      <meshStandardMaterial color="#e8e4dc" metalness={0.1} roughness={0.6} transparent opacity={0.9} />
    </mesh>

    {/* ── 12. Front lens element ────────────────────────────── */}
    <mesh position={[-0.2, 0.0, 1.62]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.36, 0.36, 0.1, 56]} />
      {glassMat}
    </mesh>
    {/* ARC coating shimmer ring */}
    <mesh position={[-0.2, 0.0, 1.68]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.22, 0.038, 12, 56]} />
      {coatMat}
    </mesh>
    {/* gold front cap ring */}
    <mesh position={[-0.2, 0.0, 1.68]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.36, 0.022, 10, 56]} />
      {goldMat}
    </mesh>
    {/* lens brand text plate (white rect) */}
    <mesh position={[-0.2, 0.4, 1.36]}>
      <boxGeometry args={[0.32, 0.065, 0.04]} />
      <meshStandardMaterial color="#e2ddd5" metalness={0.2} roughness={0.5} />
    </mesh>

    {/* ── 13. Hot-shoe rail ─────────────────────────────────── */}
    <mesh position={[0.1, 0.81, 0.16]}>
      <boxGeometry args={[0.58, 0.05, 0.26]} />
      {silverMat}
    </mesh>

    {/* ── 14. Rear LCD bezel ────────────────────────────────── */}
    <mesh position={[-0.1, -0.03, -0.58]}>
      <boxGeometry args={[1.56, 1.08, 0.07]} />
      {rubberMat}
    </mesh>
    {/* LCD glass */}
    <mesh position={[-0.1, -0.03, -0.63]}>
      <boxGeometry args={[1.4, 0.94, 0.02]} />
      {lcdMat}
    </mesh>

    {/* ── 15. Rear thumb-wheel ──────────────────────────────── */}
    <mesh position={[0.86, 0.42, -0.56]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.12, 0.12, 0.14, 24]} />
      {silverMat}
    </mesh>

    {/* ── 16. Gold body trim stripes ────────────────────────── */}
    <mesh position={[0, 0.78, 0]}>
      <boxGeometry args={[2.42, 0.04, 1.12]} />
      {goldMat}
    </mesh>
    <mesh position={[0, -0.78, 0]}>
      <boxGeometry args={[2.42, 0.04, 1.12]} />
      {goldMat}
    </mesh>
  </group>
)

const CameraObject = () => (
  <Float speed={1.6} rotationIntensity={0.45} floatIntensity={0.75}>
    {/* rotate slightly so the front-left face is visible on load */}
    <group rotation={[0.12, -0.26, 0]}>
      <CameraBody />
    </group>
  </Float>
)

const ThreeCameraScene = () => (
  <div className="absolute right-0 top-0 hidden h-full w-1/2 lg:block">
    <Canvas camera={{ position: [0, 0.4, 4.6], fov: 40 }}>
      {/* warm key light from upper-left front */}
      <directionalLight intensity={2.2} position={[3, 5, 5]}  color="#fff8ef" />
      {/* cool rim from upper-right rear */}
      <directionalLight intensity={0.7} position={[-5, 3, -4]} color="#c8d4e8" />
      {/* warm gold fill from below */}
      <pointLight intensity={1.4} position={[0, -3, 2]} color="#c8a82e" distance={14} />
      {/* very soft ambient */}
      <ambientLight intensity={0.32} color="#e8dcc8" />
      <CameraObject />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.9}
        maxPolarAngle={Math.PI * 0.55}
        minPolarAngle={Math.PI * 0.35}
      />
    </Canvas>
  </div>
)

export default ThreeCameraScene
