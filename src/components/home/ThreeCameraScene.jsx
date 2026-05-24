import { ContactShadows, Float, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { useRef } from 'react'

/* ── Polaroid camera body ── */
const PolaroidBody = () => (
  <group>
    {/* Main body uses brand teal */}
    <RoundedBox args={[2.8, 2.1, 1.1]} radius={0.18} smoothness={6} castShadow>
      <meshToonMaterial color="#0d5f72" />
    </RoundedBox>

    {/* Dark navy front face inset */}
    <RoundedBox args={[2.6, 1.7, 0.18]} radius={0.1} smoothness={5} position={[0, -0.08, 0.52]}>
      <meshToonMaterial color="#123644" />
    </RoundedBox>

    {/* Ventilation slats left side */}
    {Array.from({ length: 5 }).map((_, i) => (
      <mesh key={i} position={[-1.12, 0.18 - i * 0.16, 0.58]}>
        <boxGeometry args={[0.1, 0.08, 0.06]} />
        <meshToonMaterial color="#055365" />
      </mesh>
    ))}

    {/* Big blue lens */}
    <mesh position={[0, 0.08, 0.64]} rotation={[0, 0, 0]}>
      <cylinderGeometry args={[0.52, 0.55, 0.26, 64]} />
      <meshToonMaterial color="#123644" />
    </mesh>
    <mesh position={[0, 0.08, 0.74]} rotation={[0, 0, 0]}>
      <cylinderGeometry args={[0.44, 0.44, 0.1, 64]} />
      <meshToonMaterial color="#17758b" />
    </mesh>
    {/* Lens glass bright blue */}
    <mesh position={[0, 0.08, 0.8]} rotation={[0, 0, 0]}>
      <cylinderGeometry args={[0.38, 0.38, 0.06, 64]} />
      <meshStandardMaterial color="#4fb3c5" roughness={0.04} metalness={0.05} transparent opacity={0.88} />
    </mesh>
    {/* Lens highlight ring */}
    <mesh position={[0, 0.08, 0.82]} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.38, 0.025, 16, 64]} />
      <meshToonMaterial color="#9bd4de" />
    </mesh>

    {/* Round shutter button on front */}
    <mesh position={[0.9, 0.6, 0.6]}>
      <sphereGeometry args={[0.13, 24, 24]} />
      <meshToonMaterial color="#123644" />
    </mesh>
    <mesh position={[0.9, 0.6, 0.66]}>
      <sphereGeometry args={[0.08, 24, 24]} />
      <meshToonMaterial color="#e08f60" />
    </mesh>

    {/* Backside control panel */}
    <RoundedBox args={[1.9, 1.2, 0.06]} radius={0.08} smoothness={4} position={[0, -0.02, -0.59]}>
      <meshToonMaterial color="#11313e" />
    </RoundedBox>
    <mesh position={[-0.3, 0.14, -0.63]}>
      <boxGeometry args={[0.72, 0.36, 0.03]} />
      <meshStandardMaterial color="#2d5562" roughness={0.35} metalness={0.08} />
    </mesh>
    <mesh position={[-0.3, 0.14, -0.645]}>
      <boxGeometry args={[0.58, 0.24, 0.02]} />
      <meshStandardMaterial color="#4f8e9b" roughness={0.2} metalness={0.04} />
    </mesh>
    <mesh position={[0.68, 0.24, -0.63]}>
      <cylinderGeometry args={[0.09, 0.09, 0.04, 20]} />
      <meshToonMaterial color="#b9855d" />
    </mesh>
    <mesh position={[0.68, -0.02, -0.63]}>
      <cylinderGeometry args={[0.065, 0.065, 0.04, 20]} />
      <meshToonMaterial color="#89adb3" />
    </mesh>
    <mesh position={[0.68, -0.26, -0.63]}>
      <cylinderGeometry args={[0.065, 0.065, 0.04, 20]} />
      <meshToonMaterial color="#89adb3" />
    </mesh>

    {/* Film ejector slot at bottom */}
    <mesh position={[0, -1.12, 0.42]}>
      <boxGeometry args={[1.82, 0.18, 0.28]} />
      <meshToonMaterial color="#102a35" />
    </mesh>

    {/* Photo print ejecting */}
    <group position={[0, -1.16, 0.46]} rotation={[-0.16, 0, 0]}>
      {/* Photo white border */}
      <mesh>
        <boxGeometry args={[1.5, 1.1, 0.05]} />
        <meshToonMaterial color="#d1c6b8" />
      </mesh>
      {/* Photo image area */}
      <mesh position={[0, 0.08, 0.03]}>
        <boxGeometry args={[1.24, 0.78, 0.02]} />
        <meshStandardMaterial color="#63aeb9" roughness={0.6} />
      </mesh>
      {/* Smiley face on photo */}
      <mesh position={[0, 0.1, 0.05]}>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshToonMaterial color="#c99664" />
      </mesh>
      <mesh position={[-0.08, 0.16, 0.08]}>
        <sphereGeometry args={[0.04, 14, 14]} />
        <meshToonMaterial color="#123644" />
      </mesh>
      <mesh position={[0.08, 0.16, 0.08]}>
        <sphereGeometry args={[0.04, 14, 14]} />
        <meshToonMaterial color="#123644" />
      </mesh>
      {/* Smile arc */}
      <mesh position={[0, 0.06, 0.08]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.1, 0.02, 10, 28, Math.PI]} />
        <meshToonMaterial color="#123644" />
      </mesh>
    </group>
  </group>
)

/* ── Yellow top frame (viewfinder / portrait frame) ── */
const TopFrame = () => (
  <group position={[0, 1.2, 0.12]}>
    {/* Connector bridge so the top piece feels mounted to the camera */}
    <mesh position={[0, -0.5, -0.04]}>
      <boxGeometry args={[0.44, 0.16, 0.18]} />
      <meshToonMaterial color="#123644" />
    </mesh>
    <RoundedBox args={[1.1, 0.9, 0.22]} radius={0.1} smoothness={5} castShadow>
      <meshToonMaterial color="#b9855d" />
    </RoundedBox>
    {/* Photo inside frame */}
    <mesh position={[0, 0, 0.12]}>
      <boxGeometry args={[0.78, 0.6, 0.04]} />
      <meshStandardMaterial color="#4f9fb0" roughness={0.5} />
    </mesh>
    {/* Person silhouette */}
    <mesh position={[0, 0.08, 0.15]}>
      <sphereGeometry args={[0.16, 20, 20]} />
      <meshToonMaterial color="#cfa478" />
    </mesh>
    <mesh position={[0, -0.14, 0.15]}>
      <boxGeometry args={[0.28, 0.22, 0.06]} />
      <meshToonMaterial color="#cfa478" />
    </mesh>
    {/* Frame border */}
    <mesh position={[0, 0, 0.13]}>
      <torusGeometry args={[0.46, 0.03, 10, 60, Math.PI * 2]} />
      <meshToonMaterial color="#b66f47" />
    </mesh>
  </group>
)

/* ── Big gold arrow sign (like in the reference) ── */
const ArrowSign = () => {
  const bounceRef = useRef()
  useFrame((state) => {
    if (!bounceRef.current) return
    bounceRef.current.position.y = 1.1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.08
  })
  return (
    <group ref={bounceRef} position={[1.5, 1.1, 0.1]} rotation={[0, -0.3, 0]}>
      {/* Arrow background plate */}
      <RoundedBox args={[0.7, 0.52, 0.16]} radius={0.07} smoothness={4}>
        <meshToonMaterial color="#ad7c58" />
      </RoundedBox>
      {/* Arrow triangle */}
      <mesh position={[0.0, -0.08, 0.09]}>
        <cylinderGeometry args={[0, 0.22, 0.32, 3]} />
        <meshToonMaterial color="#8d664c" />
      </mesh>
      {/* Arrow shaft */}
      <mesh position={[0, 0.14, 0.09]}>
        <boxGeometry args={[0.12, 0.28, 0.08]} />
        <meshToonMaterial color="#8d664c" />
      </mesh>
      {/* Light bulbs on frame */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.38, Math.sin(angle) * 0.28, 0.09]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#c59f7c" emissive="#9b6b4e" emissiveIntensity={0.35} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ── Mini storefront / shop element ── */
const ShopElement = () => (
  <group position={[1.44, -0.52, 0.1]} rotation={[0, -0.28, 0]}>
    {/* Store body */}
    <RoundedBox args={[0.9, 0.8, 0.56]} radius={0.08} smoothness={4} castShadow>
      <meshToonMaterial color="#123644" />
    </RoundedBox>
    {/* Orange-yellow striped awning */}
    <mesh position={[0, 0.5, 0.24]}>
      <boxGeometry args={[0.9, 0.24, 0.4]} />
      <meshToonMaterial color="#9f7356" />
    </mesh>
    {Array.from({ length: 4 }).map((_, i) => (
      <mesh key={i} position={[-0.34 + i * 0.22, 0.5, 0.45]}>
        <boxGeometry args={[0.1, 0.24, 0.04]} />
        <meshToonMaterial color="#b58c6a" />
      </mesh>
    ))}
    {/* Window left */}
    <mesh position={[-0.22, -0.04, 0.3]}>
      <boxGeometry args={[0.3, 0.36, 0.04]} />
      <meshStandardMaterial color="#6fb8c5" roughness={0.1} transparent opacity={0.88} />
    </mesh>
    {/* Window right */}
    <mesh position={[0.22, -0.04, 0.3]}>
      <boxGeometry args={[0.3, 0.36, 0.04]} />
      <meshStandardMaterial color="#6fb8c5" roughness={0.1} transparent opacity={0.88} />
    </mesh>
  </group>
)

/* ── Stars / sparkles ── */
const Sparkle = ({ position }) => {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.z = t * 1.2
    ref.current.scale.setScalar(0.82 + Math.sin(t * 2.4 + position[0]) * 0.22)
  })
  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[0.08, 0.35, 0.05]} />
        <meshStandardMaterial color="#b99575" emissive="#80563f" emissiveIntensity={0.28} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.08, 0.35, 0.05]} />
        <meshStandardMaterial color="#b99575" emissive="#80563f" emissiveIntensity={0.28} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.06, 0.24, 0.05]} />
        <meshStandardMaterial color="#d1bfaa" emissive="#8f6f56" emissiveIntensity={0.24} />
      </mesh>
      <mesh rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.06, 0.24, 0.05]} />
        <meshStandardMaterial color="#d1bfaa" emissive="#8f6f56" emissiveIntensity={0.24} />
      </mesh>
    </group>
  )
}

/* ── Assembled scene ── */
const PolaroidScene = () => {
  const groupRef = useRef()
  useFrame((state, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.18
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.04
  })
  return (
    <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.32}>
      <group ref={groupRef} rotation={[0.06, -0.24, 0]} position={[0, -0.12, 0]} scale={0.68}>
        <PolaroidBody />
        <TopFrame />
        <ArrowSign />
        <ShopElement />
      </group>
    </Float>
  )
}

const ThreeCameraScene = () => (
  <>
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block">
      <Canvas
        shadows
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.3, 6.2], fov: 36 }}
      >
        <fog attach="fog" args={['#1a1411', 8, 15]} />
        <ambientLight intensity={0.5} color="#e3d2c0" />
        <directionalLight position={[3, 5, 4]} intensity={1.7} color="#f4ddc8" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <directionalLight position={[-4, 2, -3]} intensity={0.95} color="#3c7f8e" />
        <pointLight position={[2, -1, 2]} intensity={1.4} color="#e08f60" distance={12} />

        <PolaroidScene />

        <Sparkle position={[-2.2, 1.8, 0.5]} />
        <Sparkle position={[2.6, 2.1, 0.2]} />
        <Sparkle position={[-1.8, -1.6, 0.4]} />

        <ContactShadows position={[0, -2.2, 0]} opacity={0.26} scale={4.4} blur={3.5} far={3} resolution={512} color="#071015" />

        <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} autoRotate autoRotateSpeed={0.3} maxPolarAngle={Math.PI * 0.56} minPolarAngle={Math.PI * 0.44} />

        <EffectComposer>
          <Bloom mipmapBlur intensity={0.26} luminanceThreshold={0.58} luminanceSmoothing={0.45} />
        </EffectComposer>
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_46%,rgba(224,143,96,0.16),transparent_42%),linear-gradient(to_left,rgba(31,24,18,0.34),rgba(23,17,13,0.22)_36%,transparent_60%)]" />
    </div>
  </>
)

export default ThreeCameraScene
