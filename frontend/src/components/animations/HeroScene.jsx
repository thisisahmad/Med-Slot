import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

const TEAL = '#14B8A6'
const AMBER = '#FBBF24'
const WHITE = '#F0FDFA'

/* Orbiting molecule — a nucleus with two tilted rings of small atoms */
const Molecule = () => {
  const groupRef = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const { pointer } = useThree()

  const atomsA = useMemo(() => (
    Array.from({ length: 7 }, (_, i) => {
      const angle = (i / 7) * Math.PI * 2
      return [Math.cos(angle) * 1.55, 0, Math.sin(angle) * 1.55]
    })
  ), [])

  const atomsB = useMemo(() => (
    Array.from({ length: 5 }, (_, i) => {
      const angle = (i / 5) * Math.PI * 2
      return [Math.cos(angle) * 1.1, 0, Math.sin(angle) * 1.1]
    })
  ), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ringA.current) ringA.current.rotation.y = t * 0.25
    if (ringB.current) ringB.current.rotation.y = -t * 0.4

    if (groupRef.current) {
      // Gentle mouse parallax with damping
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x, 0.35 + pointer.y * 0.22, 0.04
      )
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z, pointer.x * 0.12, 0.04
      )
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x, 2.4 + pointer.x * 0.35, 0.04
      )
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y, 0.2 + pointer.y * 0.25, 0.04
      )
    }
  })

  return (
    <group ref={groupRef} position={[2.4, 0.2, 0]} rotation={[0.35, 0, 0]}>
      {/* Nucleus */}
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[0.42, 1]} />
          <meshStandardMaterial
            color={TEAL}
            emissive={TEAL}
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.1}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* Halo */}
        <mesh scale={1.35}>
          <icosahedronGeometry args={[0.42, 1]} />
          <meshBasicMaterial color={TEAL} wireframe transparent opacity={0.14} />
        </mesh>
      </Float>

      {/* Outer ring */}
      <group ref={ringA} rotation={[0.5, 0, 0.15]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.006, 8, 64]} />
          <meshBasicMaterial color={WHITE} transparent opacity={0.22} />
        </mesh>
        {atomsA.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[i % 3 === 0 ? 0.085 : 0.055, 12, 12]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? AMBER : WHITE}
              emissive={i % 3 === 0 ? AMBER : TEAL}
              emissiveIntensity={0.5}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* Inner ring, counter-rotating */}
      <group ref={ringB} rotation={[-0.4, 0, -0.3]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.005, 8, 64]} />
          <meshBasicMaterial color={TEAL} transparent opacity={0.25} />
        </mesh>
        {atomsB.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial
              color={WHITE}
              emissive={TEAL}
              emissiveIntensity={0.6}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* Small floating medical cross built from two thin boxes */
const MedicalCross = ({ position, scale = 1, speed = 1, color = TEAL, opacity = 0.5 }) => {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed
    ref.current.rotation.y = t * 0.5
    ref.current.rotation.x = Math.sin(t * 0.4) * 0.3
    ref.current.position.y = position[1] + Math.sin(t * 0.7) * 0.18
  })

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[0.42, 0.14, 0.14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={opacity} roughness={0.35} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.14, 0.42, 0.14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={opacity} roughness={0.35} />
      </mesh>
    </group>
  )
}

/* Two depth layers of drifting particles for parallax feel */
const ParticleLayer = ({ count, spread, size, opacity, speed, parallax }) => {
  const pointsRef = useRef()
  const { pointer } = useThree()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * spread[0]
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread[1]
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread[2]
    }
    return arr
  }, [count, spread])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.elapsedTime
    pointsRef.current.rotation.y = t * speed
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x, pointer.x * parallax, 0.03
    )
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y, pointer.y * parallax * 0.7, 0.03
    )
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={size} color={WHITE} transparent opacity={opacity} sizeAttenuation depthWrite={false} />
    </points>
  )
}

const HeroScene = () => (
  <>
    <ambientLight intensity={0.55} />
    <directionalLight position={[3, 4, 5]} intensity={0.9} color="#CCFBF1" />
    <pointLight position={[-3, -2, 2]} intensity={0.5} color={AMBER} />

    {/* far layer — dim, slow */}
    <ParticleLayer count={90} spread={[11, 7, 3]} size={0.025} opacity={0.22} speed={0.015} parallax={0.15} />
    {/* near layer — brighter, drifts more with mouse */}
    <ParticleLayer count={45} spread={[9, 6, 2]} size={0.05} opacity={0.4} speed={0.03} parallax={0.45} />

    <Molecule />

    <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.4}>
      <MedicalCross position={[-2.9, 1.1, -1]} scale={0.9} speed={0.8} color={TEAL} opacity={0.45} />
    </Float>
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.5}>
      <MedicalCross position={[-1.8, -1.3, -0.5]} scale={0.6} speed={1.2} color={AMBER} opacity={0.35} />
    </Float>
    <Float speed={0.9} rotationIntensity={0.15} floatIntensity={0.35}>
      <MedicalCross position={[3.4, -1.1, -1.5]} scale={0.5} speed={0.7} color={WHITE} opacity={0.25} />
    </Float>
  </>
)

export default HeroScene
