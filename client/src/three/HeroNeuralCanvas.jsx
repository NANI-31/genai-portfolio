import { Float, Line } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useLenisScroll } from '@/hooks/useLenisScroll'

function buildCirclePoints(radius, segments = 96) {
  const pts = []
  for (let i = 0; i <= segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2
    pts.push([Math.cos(theta) * radius, Math.sin(theta) * radius, 0])
  }
  return pts
}

function buildConstellationData() {
  const nodes = [
    [0, 0, 0.35],
    [0, 1.55, 0.2],
    [0, -1.55, -0.2],
    [-1.45, 0.58, 0.3],
    [1.45, 0.58, -0.3],
    [-1.45, -0.58, -0.25],
    [1.45, -0.58, 0.25],
    [-2.75, 1.12, -0.15],
    [2.75, 1.12, 0.15],
    [-2.75, -1.12, 0.18],
    [2.75, -1.12, -0.18],
    [0, 2.55, -0.2],
    [0, -2.55, 0.2],
  ]

  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
    [3, 5],
    [4, 6],
    [3, 7],
    [5, 9],
    [4, 8],
    [6, 10],
    [1, 11],
    [2, 12],
    [7, 11],
    [8, 11],
    [9, 12],
    [10, 12],
  ]

  const linePositions = new Float32Array(edges.length * 6)
  edges.forEach(([a, b], idx) => {
    const va = nodes[a]
    const vb = nodes[b]
    const offset = idx * 6
    linePositions[offset] = va[0]
    linePositions[offset + 1] = va[1]
    linePositions[offset + 2] = va[2]
    linePositions[offset + 3] = vb[0]
    linePositions[offset + 4] = vb[1]
    linePositions[offset + 5] = vb[2]
  })

  return { nodes, linePositions }
}

function BotanicalNeuralScene({ tier = 'high' }) {
  const rootRef = useRef(null)
  const outerRingRef = useRef(null)
  const innerLatticeRef = useRef(null)
  const { scrollProgressRef } = useLenisScroll()

  const { nodes, linePositions } = useMemo(() => buildConstellationData(), [])
  const outerCirclePts = useMemo(() => buildCirclePoints(2.95, 112), [])
  const innerCirclePts = useMemo(() => buildCirclePoints(1.92, 88), [])

  const edgeGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry()
    geom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    return geom
  }, [linePositions])

  useEffect(() => {
    return () => {
      edgeGeometry.dispose()
    }
  }, [edgeGeometry])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const scrollRatio = scrollProgressRef.current || 0

    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.24 + scrollRatio * 0.85
      const targetRotX = -state.pointer.y * 0.18 + scrollRatio * 0.3
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 2.8, 0.12),
      )
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 2.8, 0.12),
      )
      const pulse = 1 + Math.sin(t * 0.65) * 0.018
      rootRef.current.scale.setScalar(pulse)
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.055
    }

    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.z -= delta * 0.04
      innerLatticeRef.current.rotation.y = Math.sin(t * 0.35) * 0.22
    }
  })

  return (
    <group ref={rootRef}>
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
        <group ref={outerRingRef}>
          <Line
            points={outerCirclePts}
            color="#bdbdbdff"
            lineWidth={1.15}
            transparent
            opacity={0.2}
            dashed
            dashSize={0.18}
            gapSize={0.14}
          />
          <Line
            points={innerCirclePts}
            color="#656565ff"
            lineWidth={1}
            transparent
            opacity={0.15}
          />
        </group>

        <group ref={innerLatticeRef}>
          <mesh rotation={[Math.PI / 5, Math.PI / 6, 0]}>
            <icosahedronGeometry args={[1.38, tier === 'high' ? 1 : 0]} />
            <meshBasicMaterial
              color="#64748b"
              wireframe
              transparent
              opacity={0.05}
            />
          </mesh>

          <lineSegments geometry={edgeGeometry}>
            <lineBasicMaterial color="#475569" transparent opacity={0.2} />
          </lineSegments>

          {nodes.map((pos, index) => (
            <group key={index} position={pos}>
              <mesh>
                <sphereGeometry args={[index === 0 ? 0.095 : 0.055, 16, 16]} />
                <meshBasicMaterial
                  color={index % 2 === 0 ? '#475569' : '#355342'}
                  transparent
                  opacity={index === 0 ? 0.05 : 0.05}
                />
              </mesh>
              <mesh>
                <ringGeometry args={[index === 0 ? 0.16 : 0.095, index === 0 ? 0.18 : 0.11, 24]} />
                <meshBasicMaterial
                  color="#64748b"
                  transparent
                  opacity={0.1}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>
    </group>
  )
}

export default function HeroNeuralCanvas({ tier = 'high' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Canvas
        dpr={[1, tier === 'low' ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 7.1], fov: 42 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <BotanicalNeuralScene tier={tier} />
      </Canvas>
    </div>
  )
}
