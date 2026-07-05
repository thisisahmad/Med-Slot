import React, { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import useMediaQuery from '../../hooks/useMediaQuery'

const HeroScene = lazy(() => import('./HeroScene'))

const HeroCanvas = () => {
  const isMobile = useMediaQuery('(max-width: 768px)')

  if (isMobile) {
    return (
      <div className="absolute inset-0 pointer-events-none bg-mesh-mobile opacity-60">
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/10 blur-[80px] rounded-full animate-float" />
        <div className="absolute bottom-1/4 left-0 w-48 h-48 bg-violet/10 blur-[60px] rounded-full" />
      </div>
    )
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0)
          }}
          className="!absolute !inset-0 !w-full !h-full"
          style={{ background: 'transparent', pointerEvents: 'none' }}
        >
          <HeroScene />
        </Canvas>
      </Suspense>
    </div>
  )
}

export default HeroCanvas
