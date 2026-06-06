import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// WebGL hero: metallic torus knot + orbiting light + drifting particle field,
// with subtle mouse parallax on the camera. Fully disposed on unmount.
export default function ThreeHero() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const width = mount.clientWidth
    const height = mount.clientHeight

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // Torus knot
    const geometry = new THREE.TorusKnotGeometry(1.5, 0.4, 200, 32)
    const material = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: false,
    })
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    // Lighting
    const pointLight = new THREE.PointLight(0xffffff, 3, 0, 1.5)
    scene.add(pointLight)
    const accentLight = new THREE.PointLight(0xa78bfa, 2, 0, 1.5)
    accentLight.position.set(-4, -2, 3)
    scene.add(accentLight)
    const ambient = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambient)

    // Particles
    const particleCount = 1000
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Mouse parallax
    const mouse = { x: 0, y: 0 }
    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMouseMove)

    // Resize
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let raf
    let t = 0
    const clock = new THREE.Clock()

    const animate = () => {
      raf = requestAnimationFrame(animate)
      t += clock.getDelta()

      mesh.rotation.x += 0.003
      mesh.rotation.y += 0.005

      // Orbiting light
      pointLight.position.set(
        Math.sin(t) * 4,
        Math.cos(t) * 4,
        Math.cos(t * 0.6) * 4 + 2
      )

      // Drifting particles
      const pos = particleGeo.attributes.position.array
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += 0.005
        if (pos[i * 3 + 1] > 15) pos[i * 3 + 1] = -15
      }
      particleGeo.attributes.position.needsUpdate = true

      // Camera parallax lerp
      camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05
      camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      particleGeo.dispose()
      particleMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 z-0 h-full w-full" />
}
