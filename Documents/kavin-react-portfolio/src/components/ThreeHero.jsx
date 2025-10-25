// src/components/ThreeHero.jsx

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'

// Floating particles component
function FloatingParticles({ count = 100 }) {
  const mesh = useRef()
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return pos
  }, [count])

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.002
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#10b981"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

// Animated sphere
function AnimatedSphere() {
  const meshRef = useRef()
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <Sphere ref={meshRef} args={[1.5, 32, 32]} position={[0, 0, 0]}>
      <meshStandardMaterial
        color="#10b981"
        transparent
        opacity={0.15}
        wireframe
      />
    </Sphere>
  )
}

// Simple camera animation
function CameraController() {
  useFrame(({ camera }) => {
    const scrollY = window.scrollY
    const vh = window.innerHeight
    const scrollProgress = Math.min(scrollY / vh, 1)
    
    camera.position.z = 10 - scrollProgress * 3
    camera.position.y = scrollProgress * 0.5
  })
  
  return null
}

// Loading fallback
function LoadingFallback() {
  return null
}

export default function ThreeHero() {
  return (
    <div className='w-full h-screen fixed top-0 left-0 z-0 pointer-events-none'>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <color attach="background" args={['transparent']} />
          
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={0.8} />
          
          <CameraController />
          <FloatingParticles count={100} />
          <AnimatedSphere />
          
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
            autoRotate
            autoRotateSpeed={0.3}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
