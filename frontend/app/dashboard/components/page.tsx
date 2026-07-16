/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { useRouter } from "next/navigation"
import { AnimatedPremiumButton } from "@/components/landing/animated-premium-button"
import DigitalHoverButton from "@/components/buttons/digital-hover-button"
import LiquidMetalButton from "@/components/buttons/liquid-metal-button"
import AsciiGlitchRipple from "@/components/motion/ascii-glitch-ripple"
import WaveGridBackground from "@/components/backgrounds/wave-grid-background"
import { toast } from "sonner"
import { useGeoPricing } from "@/hooks/useGeoPricing"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

const COMPONENT_DETAILS: Record<string, { code: string, filename: string, deps: string, install: string }> = {
  'wave-grid': {
    filename: 'WaveGridBackground.tsx',
    deps: 'react · three · clsx · tailwind-merge',
    install: 'npm i three clsx tailwind-merge',
    code: [
      "\"use client\";",
      "",
      "import * as React from \"react\";",
      "import { useEffect, useRef } from \"react\";",
      "import * as THREE from \"three\";",
      "import { EffectComposer } from \"three/addons/postprocessing/EffectComposer.js\";",
      "import { RenderPass } from \"three/addons/postprocessing/RenderPass.js\";",
      "import { ShaderPass } from \"three/addons/postprocessing/ShaderPass.js\";",
      "import { OutputPass } from \"three/addons/postprocessing/OutputPass.js\";",
      "import { cn } from \"@/lib/utils\";",
      "",
      "/**",
      " * Wave Grid Background",
      " * An interactive 40×40 grid of instanced cubes that ripple with fluid,",
      " * wave-like motion in response to the cursor (falling back to gentle",
      " * auto-generated ripples when idle). Built with Three.js + custom GLSL,",
      " * a mouse-trail displacement shader, and a vignette / RGB-shift post pass.",
      " *",
      " * Ported from the vanilla \"3D Wave Grid\" (Three.js) into a single,",
      " * self-contained, prop-driven React component.",
      " */",
      "",
      "const MAX_TRAIL = 128;",
      "",
      "const VIGNETTE_RGB_SHIFT_SHADER = {",
      "  uniforms: {",
      "    tDiffuse: { value: null as THREE.Texture | null },",
      "    shiftAmount: { value: 0.005 },",
      "    vignetteRadius: { value: 0.3 },",
      "    vignetteSoftness: { value: 0.3 },",
      "  },",
      "  vertexShader: /* glsl */ `",
      "    varying vec2 vUv;",
      "    void main() {",
      "      vUv = uv;",
      "      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
      "    }",
      "  `,",
      "  fragmentShader: /* glsl */ `",
      "    uniform sampler2D tDiffuse;",
      "    uniform float shiftAmount;",
      "    uniform float vignetteRadius;",
      "    uniform float vignetteSoftness;",
      "    varying vec2 vUv;",
      "",
      "    void main() {",
      "      vec2 center = vec2(0.5);",
      "      float dist = distance(vUv, center);",
      "      float horzQuadrant = sign(vUv.x - center.x);",
      "      float vertQuadrant = sign(vUv.y - center.y);",
      "",
      "      float vignetteFactor = smoothstep(vignetteRadius, vignetteRadius + vignetteSoftness, dist);",
      "      float currentShift = shiftAmount * vignetteFactor;",
      "",
      "      float r = texture2D(tDiffuse, vUv + vec2(currentShift * horzQuadrant, currentShift * vertQuadrant)).r;",
      "      float g = texture2D(tDiffuse, vUv).g;",
      "      float b = texture2D(tDiffuse, vUv - vec2(currentShift * horzQuadrant, currentShift * vertQuadrant)).b;",
      "",
      "      float darken = 1.0 - vignetteFactor * 0.5;",
      "      gl_FragColor = vec4(vec3(r, g, b) * darken, 1.0);",
      "    }",
      "  `,",
      "};",
      "",
      "// Injects the mouse-trail wave displacement into a standard material's vertex",
      "// shader. Shared between the visible material and the depth material so the",
      "// shadows follow the same deformation.",
      "function overrideVertexShader(vertexShader: string): string {",
      "  return vertexShader",
      "    .replace(",
      "      \"#include <common>\",",
      "      /* glsl */ `#include <common>",
      "      varying float vHeight;",
      "      attribute vec2 aOffset;",
      "      uniform sampler2D uTrailTexture;",
      "      uniform int       uTrailCount;",
      "      uniform float     uWaveSpeed;",
      "      uniform float     uWaveFreq;",
      "      uniform float     uWaveWidth;",
      "      uniform float     uFadeTime;",
      "      uniform float     uAmplitude;",
      "      uniform float     uJitter;",
      "      uniform float     uMaxHeight;",
      "",
      "      vec2 hash2( vec2 p ) {",
      "        p = vec2( dot( p, vec2( 127.1, 311.7 ) ), dot( p, vec2( 269.5, 183.3 ) ) );",
      "        return fract( sin( p ) * 43758.5453123 ) - 0.5;",
      "      }`,",
      "    )",
      "    .replace(",
      "      \"#include <begin_vertex>\",",
      "      /* glsl */ `#include <begin_vertex>",
      "",
      "      vHeight = 0.0;",
      "",
      "      if ( position.y > 0.0 ) {",
      "        vec2 jitter  = hash2( aOffset ) * uJitter;",
      "        vec2 worldXZ = aOffset + jitter;",
      "        float waveHeight  = 0.0;",
      "        float totalWeight = 0.0;",
      "",
      "        for ( int i = 0; i < uTrailCount; i++ ) {",
      "          vec4 td = texture2D( uTrailTexture, vec2( ( float(i) + 0.5 ) / 128.0, 0.5 ) );",
      "          float dist      = length( worldXZ - td.rg );",
      "          float wavefront = uWaveSpeed * td.b;",
      "          float relDist   = dist - wavefront;",
      "",
      "          float window = exp( -( relDist * relDist ) / ( uWaveWidth * uWaveWidth ) );",
      "          float fade   = exp( -td.b / uFadeTime );",
      "          float atten  = 1.0 / ( 1.0 + dist * 0.1 );",
      "          float weight = fade * window * atten * td.a;",
      "",
      "          waveHeight  += weight * cos( uWaveFreq * relDist );",
      "          totalWeight += weight;",
      "        }",
      "",
      "        waveHeight /= max( totalWeight, 1.0 );",
      "",
      "        float displacement = clamp( waveHeight * uAmplitude, -uMaxHeight, uMaxHeight );",
      "        transformed.y += displacement;",
      "        vHeight = displacement;",
      "      }`,",
      "    );",
      "}",
      "",
      "export interface WaveGridBackgroundProps {",
      "  /** Content rendered on top of the animated background. */",
      "  children?: React.ReactNode;",
      "  /** Extra classes for the wrapper element. */",
      "  className?: string;",
      "  /** Grid resolution (N×N cubes). Defaults to 40. */",
      "  gridSize?: number;",
      "  /** Base cube color / scene tint. Defaults to white. */",
      "  colorBase?: string;",
      "  /** Color of the wave peaks. Defaults to blue. */",
      "  colorHigh?: string;",
      "  /** Peak displacement multiplier. Defaults to 0.4. */",
      "  waveAmplitude?: number;",
      "  /** Wavefront expansion speed (world units/sec). Defaults to 6. */",
      "  waveSpeed?: number;",
      "  /** Spatial oscillation frequency. Defaults to 1.2. */",
      "  waveFrequency?: number;",
      "  /** Gaussian half-width of the wave ring. Defaults to 3. */",
      "  waveWidth?: number;",
      "  /** Hard clamp on displacement height. Defaults to 0.4. */",
      "  waveMaxHeight?: number;",
      "  /** Per-cube positional jitter. Defaults to 0.2. */",
      "  waveJitter?: number;",
      "  /** Emit gentle random ripples while the cursor is idle. Defaults to true. */",
      "  autoAnimate?: boolean;",
      "  /** Apply the vignette + RGB-shift post-processing pass. Defaults to true. */",
      "  vignette?: boolean;",
      "}",
      "",
      "export function WaveGridBackground({",
      "  children,",
      "  className,",
      "  gridSize = 40,",
      "  colorBase = \"#ffffff\",",
      "  colorHigh = \"#0055ff\",",
      "  waveAmplitude = 0.4,",
      "  waveSpeed = 6.0,",
      "  waveFrequency = 1.2,",
      "  waveWidth = 3.0,",
      "  waveMaxHeight = 0.4,",
      "  waveJitter = 0.2,",
      "  autoAnimate = true,",
      "  vignette = true,",
      "}: WaveGridBackgroundProps) {",
      "  const containerRef = useRef<HTMLDivElement>(null);",
      "  const canvasRef = useRef<HTMLCanvasElement>(null);",
      "",
      "  // Keep the latest prop values available to the (once-created) scene without",
      "  // tearing it down on every change.",
      "  const propsRef = useRef({",
      "    colorBase,",
      "    colorHigh,",
      "    waveAmplitude,",
      "    waveSpeed,",
      "    waveFrequency,",
      "    waveWidth,",
      "    waveMaxHeight,",
      "    waveJitter,",
      "    autoAnimate,",
      "  });",
      "  useEffect(() => {",
      "    propsRef.current = {",
      "      colorBase,",
      "      colorHigh,",
      "      waveAmplitude,",
      "      waveSpeed,",
      "      waveFrequency,",
      "      waveWidth,",
      "      waveMaxHeight,",
      "      waveJitter,",
      "      autoAnimate,",
      "    };",
      "  });",
      "",
      "  useEffect(() => {",
      "    const container = containerRef.current;",
      "    const canvas = canvasRef.current;",
      "    if (!container || !canvas) return;",
      "",
      "    const cubeWidth = 0.8;",
      "    const cubeHeight = 3;",
      "    const gap = 0.01;",
      "    const bounds = gridSize * (cubeWidth + gap);",
      "",
      "    // ── Sizes ────────────────────────────────────────────────────────────────",
      "    const getSize = () => ({",
      "      width: container.clientWidth || 1,",
      "      height: container.clientHeight || 1,",
      "      pixelRatio: Math.min(window.devicePixelRatio, 2),",
      "    });",
      "    let size = getSize();",
      "",
      "    // ── Scene ────────────────────────────────────────────────────────────────",
      "    const scene = new THREE.Scene();",
      "    scene.background = new THREE.Color(colorBase).multiplyScalar(0.5);",
      "",
      "    // ── Camera (mouse-driven orbit) ────────────────────────────────────────",
      "    const radius = 12;",
      "    const alphaRange = Math.PI * 0.03;",
      "    const betaRange = Math.PI * 0.05;",
      "    const mouse = new THREE.Vector2(0, 0);",
      "    const lerpedMouse = new THREE.Vector2(0, 0);",
      "",
      "    const camera = new THREE.PerspectiveCamera(40, size.width / size.height, 0.1, 200);",
      "    const positionCamera = (mx: number, my: number) => {",
      "      const alpha = my * alphaRange;",
      "      const beta = mx * betaRange;",
      "      camera.position.set(",
      "        -radius * Math.cos(alpha) * Math.sin(beta),",
      "        radius * Math.cos(alpha) * Math.cos(beta),",
      "        radius * Math.sin(alpha),",
      "      );",
      "      camera.up.set(0, 0, -1);",
      "      camera.lookAt(0, 0, 0);",
      "    };",
      "    positionCamera(0, 0);",
      "    scene.add(camera);",
      "",
      "    const onMouseMove = (e: MouseEvent) => {",
      "      mouse.x = (e.clientX / size.width) * 2 - 1;",
      "      mouse.y = -(e.clientY / size.height) * 2 + 1;",
      "    };",
      "    window.addEventListener(\"mousemove\", onMouseMove);",
      "",
      "    // ── Lighting ───────────────────────────────────────────────────────────",
      "    const ambientLight = new THREE.AmbientLight(\"#ffffff\", 0.5);",
      "    scene.add(ambientLight);",
      "",
      "    const keyLight = new THREE.DirectionalLight(\"#ffffff\", 4.0);",
      "    keyLight.position.set(-20, 10, 6);",
      "    keyLight.castShadow = true;",
      "    keyLight.shadow.mapSize.set(1024, 1024);",
      "    keyLight.shadow.radius = 6;",
      "    keyLight.shadow.camera.near = 0.1;",
      "    keyLight.shadow.camera.far = 60;",
      "    keyLight.shadow.camera.left = -22;",
      "    keyLight.shadow.camera.right = 22;",
      "    keyLight.shadow.camera.top = 22;",
      "    keyLight.shadow.camera.bottom = -22;",
      "    keyLight.shadow.bias = 0.0001;",
      "    scene.add(keyLight);",
      "",
      "    const fillLight = new THREE.DirectionalLight(\"#ffffff\", 1.0);",
      "    fillLight.position.set(10, 5, -3);",
      "    scene.add(fillLight);",
      "",
      "    // ── Mouse trail (world-space ripple sources) ───────────────────────────",
      "    const trailData = new Float32Array(MAX_TRAIL * 4);",
      "    const trailTexture = new THREE.DataTexture(",
      "      trailData,",
      "      MAX_TRAIL,",
      "      1,",
      "      THREE.RGBAFormat,",
      "      THREE.FloatType,",
      "    );",
      "    trailTexture.needsUpdate = true;",
      "",
      "    const trailUniforms = {",
      "      uTrailTexture: { value: trailTexture },",
      "      uTrailCount: { value: 0 },",
      "      uFadeTime: { value: 2.0 },",
      "      uWaveSpeed: { value: waveSpeed },",
      "      uWaveFreq: { value: waveFrequency },",
      "      uWaveWidth: { value: waveWidth },",
      "      uAmplitude: { value: waveAmplitude },",
      "      uJitter: { value: waveJitter },",
      "      uMaxHeight: { value: waveMaxHeight },",
      "    };",
      "    const colorUniforms = {",
      "      uColorBase: { value: new THREE.Color(colorBase) },",
      "      uColorHigh: { value: new THREE.Color(colorHigh) },",
      "    };",
      "",
      "    const trail: { x: number; z: number; age: number; distDelta: number }[] = [];",
      "    let lastPoint: { x: number; z: number } | null = null;",
      "    let timeSinceLastMove = 0;",
      "    let randomPointTimer = 0;",
      "    let placingRandom = true;",
      "    const fadeTime = 2.0;",
      "    const trailSpacing = 0.1;",
      "",
      "    const rayPlane = new THREE.Mesh(",
      "      new THREE.PlaneGeometry(bounds, bounds),",
      "      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, visible: false }),",
      "    );",
      "    rayPlane.rotation.x = -Math.PI / 2;",
      "    rayPlane.updateMatrixWorld(true);",
      "",
      "    const raycaster = new THREE.Raycaster();",
      "    const pointerNDC = new THREE.Vector2();",
      "    let rect = canvas.getBoundingClientRect();",
      "",
      "    const onPointerMove = (e: PointerEvent) => {",
      "      pointerNDC.set(",
      "        ((e.clientX - rect.left) / rect.width) * 2 - 1,",
      "        -((e.clientY - rect.top) / rect.height) * 2 + 1,",
      "      );",
      "      raycaster.setFromCamera(pointerNDC, camera);",
      "      const hits = raycaster.intersectObject(rayPlane);",
      "      if (hits.length === 0) return;",
      "      const { x, z } = hits[0].point;",
      "",
      "      let distDelta = 0;",
      "      if (lastPoint) {",
      "        const dx = x - lastPoint.x;",
      "        const dz = z - lastPoint.z;",
      "        distDelta = Math.sqrt(dx * dx + dz * dz);",
      "        if (distDelta < trailSpacing) return;",
      "      }",
      "      if (trail.length >= MAX_TRAIL) trail.shift();",
      "      trail.push({ x, z, age: 0, distDelta });",
      "      lastPoint = { x, z };",
      "      timeSinceLastMove = 0;",
      "      placingRandom = false;",
      "      randomPointTimer = 0;",
      "    };",
      "    canvas.addEventListener(\"pointermove\", onPointerMove);",
      "",
      "    const addRandomPoint = () => {",
      "      const x = (Math.random() * 0.5 - 0.25) * bounds;",
      "      const z = (Math.random() * 0.5 - 0.25) * bounds;",
      "      const distDelta = 0.8 + Math.random() * 0.2;",
      "      if (trail.length >= MAX_TRAIL) trail.shift();",
      "      trail.push({ x, z, age: 0, distDelta });",
      "    };",
      "",
      "    const updateTrail = (delta: number) => {",
      "      const expiry = fadeTime * 4;",
      "      for (let i = trail.length - 1; i >= 0; i--) {",
      "        trail[i].age += delta;",
      "        if (trail[i].age > expiry) trail.splice(i, 1);",
      "      }",
      "",
      "      timeSinceLastMove += delta;",
      "      if (timeSinceLastMove >= 3.0 && !placingRandom && propsRef.current.autoAnimate) {",
      "        placingRandom = true;",
      "        randomPointTimer = 0;",
      "      }",
      "      if (placingRandom && propsRef.current.autoAnimate) {",
      "        randomPointTimer += delta;",
      "        if (randomPointTimer >= 1.5) {",
      "          addRandomPoint();",
      "          randomPointTimer = 0;",
      "        }",
      "      }",
      "",
      "      const count = Math.min(trail.length, MAX_TRAIL);",
      "      if (count > 0 || trailUniforms.uTrailCount.value > 0) {",
      "        for (let i = 0; i < count; i++) {",
      "          const ti = i * 4;",
      "          trailData[ti] = trail[i].x;",
      "          trailData[ti + 1] = trail[i].z;",
      "          trailData[ti + 2] = trail[i].age;",
      "          trailData[ti + 3] = trail[i].distDelta;",
      "        }",
      "        trailTexture.needsUpdate = true;",
      "        trailUniforms.uTrailCount.value = count;",
      "      }",
      "    };",
      "",
      "    // ── Grid (instanced cubes with wave shader) ────────────────────────────",
      "    const count = gridSize * gridSize;",
      "    const geometry = new THREE.BoxGeometry(cubeWidth, cubeHeight, cubeWidth);",
      "    const offsetAttribute = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2);",
      "    geometry.setAttribute(\"aOffset\", offsetAttribute);",
      "",
      "    const material = new THREE.MeshPhongMaterial({ color: 0xffffff });",
      "    material.onBeforeCompile = (shader) => {",
      "      Object.assign(shader.uniforms, trailUniforms, colorUniforms);",
      "      shader.vertexShader = overrideVertexShader(shader.vertexShader);",
      "      shader.fragmentShader = shader.fragmentShader",
      "        .replace(",
      "          \"#include <common>\",",
      "          `#include <common>",
      "          varying float vHeight;",
      "          uniform vec3  uColorBase;",
      "          uniform vec3  uColorHigh;",
      "          uniform float uMaxHeight;`,",
      "        )",
      "        .replace(",
      "          \"#include <color_fragment>\",",
      "          `#include <color_fragment>",
      "          float t = clamp( vHeight / uMaxHeight, 0.0, 1.0 );",
      "          diffuseColor.rgb = mix( uColorBase, uColorHigh, t );`,",
      "        );",
      "    };",
      "",
      "    const depthMaterial = new THREE.MeshDepthMaterial();",
      "    depthMaterial.onBeforeCompile = (shader) => {",
      "      Object.assign(shader.uniforms, trailUniforms);",
      "      shader.vertexShader = overrideVertexShader(shader.vertexShader);",
      "    };",
      "",
      "    const instancedMesh = new THREE.InstancedMesh(geometry, material, count);",
      "    instancedMesh.customDepthMaterial = depthMaterial;",
      "    instancedMesh.castShadow = true;",
      "    instancedMesh.receiveShadow = true;",
      "    scene.add(instancedMesh);",
      "",
      "    const dummy = new THREE.Object3D();",
      "    const spacing = cubeWidth + gap;",
      "    const offset = ((gridSize - 1) * spacing) / 2;",
      "    for (let i = 0; i < gridSize; i++) {",
      "      for (let j = 0; j < gridSize; j++) {",
      "        const index = i * gridSize + j;",
      "        const x = i * spacing - offset;",
      "        const z = j * spacing - offset;",
      "        dummy.position.set(x, 0, z);",
      "        dummy.updateMatrix();",
      "        instancedMesh.setMatrixAt(index, dummy.matrix);",
      "        offsetAttribute.setXY(index, x, z);",
      "      }",
      "    }",
      "    instancedMesh.instanceMatrix.needsUpdate = true;",
      "    offsetAttribute.needsUpdate = true;",
      "",
      "    // ── Renderer + post-processing ─────────────────────────────────────────",
      "    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });",
      "    renderer.toneMapping = THREE.ACESFilmicToneMapping;",
      "    renderer.toneMappingExposure = 1.95;",
      "    renderer.shadowMap.enabled = true;",
      "    renderer.shadowMap.type = THREE.PCFShadowMap;",
      "    renderer.setClearColor(\"#808080\");",
      "    renderer.setSize(size.width, size.height);",
      "    renderer.setPixelRatio(size.pixelRatio);",
      "",
      "    const composer = new EffectComposer(renderer);",
      "    composer.addPass(new RenderPass(scene, camera));",
      "    const vignettePass = new ShaderPass(VIGNETTE_RGB_SHIFT_SHADER);",
      "    if (vignette) composer.addPass(vignettePass);",
      "    composer.addPass(new OutputPass());",
      "    composer.setSize(size.width, size.height);",
      "    composer.setPixelRatio(size.pixelRatio);",
      "",
      "    // ── Resize ──────────────────────────────────────────────────────────────",
      "    const applySize = () => {",
      "      size = getSize();",
      "      camera.aspect = size.width / size.height;",
      "      camera.updateProjectionMatrix();",
      "      renderer.setSize(size.width, size.height);",
      "      renderer.setPixelRatio(size.pixelRatio);",
      "      composer.setSize(size.width, size.height);",
      "      composer.setPixelRatio(size.pixelRatio);",
      "      rect = canvas.getBoundingClientRect();",
      "    };",
      "    const resizeObserver = new ResizeObserver(applySize);",
      "    resizeObserver.observe(container);",
      "    window.addEventListener(\"resize\", applySize);",
      "",
      "    // ── Animation loop ─────────────────────────────────────────────────────",
      "    const clock = new THREE.Clock();",
      "    renderer.setAnimationLoop(() => {",
      "      const delta = clock.getDelta();",
      "      const p = propsRef.current;",
      "",
      "      // Reflect live prop changes into the shader uniforms.",
      "      trailUniforms.uWaveSpeed.value = p.waveSpeed;",
      "      trailUniforms.uWaveFreq.value = p.waveFrequency;",
      "      trailUniforms.uWaveWidth.value = p.waveWidth;",
      "      trailUniforms.uAmplitude.value = p.waveAmplitude;",
      "      trailUniforms.uJitter.value = p.waveJitter;",
      "      trailUniforms.uMaxHeight.value = p.waveMaxHeight;",
      "      colorUniforms.uColorBase.value.set(p.colorBase);",
      "      colorUniforms.uColorHigh.value.set(p.colorHigh);",
      "      scene.background = new THREE.Color(p.colorBase).multiplyScalar(0.5);",
      "",
      "      updateTrail(delta);",
      "      lerpedMouse.x += (mouse.x - lerpedMouse.x) * 0.04;",
      "      lerpedMouse.y += (mouse.y - lerpedMouse.y) * 0.04;",
      "      positionCamera(lerpedMouse.x, lerpedMouse.y);",
      "      composer.render();",
      "    });",
      "",
      "    // ── Cleanup ──────────────────────────────────────────────────────────────",
      "    return () => {",
      "      renderer.setAnimationLoop(null);",
      "      window.removeEventListener(\"mousemove\", onMouseMove);",
      "      window.removeEventListener(\"resize\", applySize);",
      "      canvas.removeEventListener(\"pointermove\", onPointerMove);",
      "      resizeObserver.disconnect();",
      "",
      "      geometry.dispose();",
      "      material.dispose();",
      "      depthMaterial.dispose();",
      "      rayPlane.geometry.dispose();",
      "      (rayPlane.material as THREE.Material).dispose();",
      "      trailTexture.dispose();",
      "      composer.dispose();",
      "      renderer.dispose();",
      "    };",
      "    // Scene is built once; live values flow through propsRef. Rebuild only when",
      "    // structural inputs change.",
      "    // eslint-disable-next-line react-hooks/exhaustive-deps",
      "  }, [gridSize, vignette]);",
      "",
      "  return (",
      "    <div ref={containerRef} className={cn(\"relative h-full w-full overflow-hidden rounded-[20px]\", className)}>",
      "      <canvas ref={canvasRef} className=\"block h-full w-full\" />",
      "      {children != null && <div className=\"absolute inset-0\">{children}</div>}",
      "    </div>",
      "  );",
      "}",
      "",
      "export default WaveGridBackground;",
      ""
    ].join('\n')
  },
  'ascii-glitch': {
    filename: 'AsciiGlitchRipple.tsx',
    deps: 'react · clsx · tailwind-merge',
    install: 'npm i clsx tailwind-merge',
    code: [
      "\"use client\";",
      "",
      "import React, { useEffect, useRef } from \"react\";",
      "import { cn } from \"@/lib/utils\";",
      "",
      "// Constants for wave animation behavior",
      "const WAVE_THRESH = 3;",
      "const CHAR_MULT = 3;",
      "const ANIM_STEP = 40;",
      "const WAVE_BUF = 5;",
      "",
      "export interface AsciiGlitchRippleProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {",
      "  /**",
      "   * The text to display and animate.",
      "   */",
      "  children: string;",
      "  /**",
      "   * The HTML element or component to render as.",
      "   * @default \"a\"",
      "   */",
      "  as?: any;",
      "  /**",
      "   * Additional CSS classes.",
      "   */",
      "  className?: string;",
      "  /**",
      "   * Duration of each ripple wave in milliseconds.",
      "   * @default 1000",
      "   */",
      "  dur?: number;",
      "  /**",
      "   * Character set to scramble through during the ripple wave.",
      "   * @default '.,·-─~+:;=*π\"\"┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*'",
      "   */",
      "  chars?: string;",
      "  /**",
      "   * Whether to preserve space characters or scramble them too.",
      "   * @default true",
      "   */",
      "  preserveSpaces?: boolean;",
      "  /**",
      "   * The spread of the ripple wave. Larger numbers mean wider waves.",
      "   * @default 1.0",
      "   */",
      "  spread?: number;",
      "  [key: string]: any;",
      "}",
      "",
      "export function AsciiGlitchRipple({",
      "  children,",
      "  as = \"a\",",
      "  className,",
      "  dur = 1000,",
      "  chars = '.,·-─~+:;=*π\"\"┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*',",
      "  preserveSpaces = true,",
      "  spread = 1.0,",
      "  ...props",
      "}: AsciiGlitchRippleProps) {",
      "  const Component = as;",
      "  const elRef = useRef<any>(null);",
      "",
      "  // Use a mutable ref to store animation state, preventing unnecessary React renders",
      "  const stateRef = useRef({",
      "    origTxt: children,",
      "    origChars: children.split(\"\"),",
      "    isAnim: false,",
      "    cursorPos: 0,",
      "    waves: [] as Array<{ startPos: number; startTime: number; id: number }>,",
      "    animId: null as number | null,",
      "    isHover: false,",
      "    origW: null as number | null,",
      "    dur,",
      "    chars,",
      "    preserveSpaces,",
      "    spread,",
      "  });",
      "",
      "  // Keep internal mutable state updated when props change",
      "  useEffect(() => {",
      "    stateRef.current.origTxt = children;",
      "    stateRef.current.origChars = children.split(\"\");",
      "    stateRef.current.dur = dur;",
      "    stateRef.current.chars = chars;",
      "    stateRef.current.preserveSpaces = preserveSpaces;",
      "    stateRef.current.spread = spread;",
      "",
      "    // Reset layout widths if text changes dynamically",
      "    if (stateRef.current.origW !== null && elRef.current) {",
      "      elRef.current.style.width = \"\";",
      "      stateRef.current.origW = null;",
      "    }",
      "",
      "    if (!stateRef.current.isAnim && elRef.current) {",
      "      elRef.current.textContent = children;",
      "    }",
      "  }, [children, dur, chars, preserveSpaces, spread]);",
      "",
      "  useEffect(() => {",
      "    const el = elRef.current;",
      "    if (!el) return;",
      "",
      "    // Initialize content",
      "    el.textContent = children;",
      "",
      "    const updateCursorPos = (e: MouseEvent) => {",
      "      const rect = el.getBoundingClientRect();",
      "      const x = e.clientX - rect.left;",
      "      const len = stateRef.current.origTxt.length;",
      "      const pos = Math.round((x / rect.width) * len);",
      "      stateRef.current.cursorPos = Math.max(0, Math.min(pos, len - 1));",
      "    };",
      "",
      "    const stop = () => {",
      "      el.textContent = stateRef.current.origTxt;",
      "      el.classList.remove(\"as\");",
      "",
      "      // Restore natural width layout",
      "      if (stateRef.current.origW !== null) {",
      "        el.style.width = \"\";",
      "        stateRef.current.origW = null;",
      "      }",
      "      stateRef.current.isAnim = false;",
      "      if (stateRef.current.animId) {",
      "        cancelAnimationFrame(stateRef.current.animId);",
      "        stateRef.current.animId = null;",
      "      }",
      "    };",
      "",
      "    const start = () => {",
      "      if (stateRef.current.isAnim) return;",
      "",
      "      // Lock current width to prevent layout shifts during ASCII scrambling",
      "      if (stateRef.current.origW === null) {",
      "        stateRef.current.origW = el.getBoundingClientRect().width;",
      "        el.style.width = `${stateRef.current.origW}px`;",
      "      }",
      "",
      "      stateRef.current.isAnim = true;",
      "      el.classList.add(\"as\");",
      "",
      "      const animate = () => {",
      "        const t = Date.now();",
      "",
      "        // Evict finished waves",
      "        stateRef.current.waves = stateRef.current.waves.filter(",
      "          (w) => t - w.startTime < stateRef.current.dur",
      "        );",
      "",
      "        if (stateRef.current.waves.length === 0) {",
      "          stop();",
      "          return;",
      "        }",
      "",
      "        // Apply visual scramble",
      "        el.textContent = genScrambledTxt(t);",
      "        stateRef.current.animId = requestAnimationFrame(animate);",
      "      };",
      "",
      "      stateRef.current.animId = requestAnimationFrame(animate);",
      "    };",
      "",
      "    const startWave = () => {",
      "      stateRef.current.waves.push({",
      "        startPos: stateRef.current.cursorPos,",
      "        startTime: Date.now(),",
      "        id: Math.random(),",
      "      });",
      "",
      "      if (!stateRef.current.isAnim) start();",
      "    };",
      "",
      "    const calcWaveEffect = (charIdx: number, t: number) => {",
      "      let shouldAnim = false;",
      "      let resultChar = stateRef.current.origChars[charIdx];",
      "",
      "      for (const w of stateRef.current.waves) {",
      "        const age = t - w.startTime;",
      "        const prog = Math.min(age / stateRef.current.dur, 1);",
      "        const dist = Math.abs(charIdx - w.startPos);",
      "        const maxDist = Math.max(w.startPos, stateRef.current.origChars.length - w.startPos - 1);",
      "        const rad = (prog * (maxDist + WAVE_BUF)) / stateRef.current.spread;",
      "",
      "        if (dist <= rad) {",
      "          shouldAnim = true;",
      "          const intens = Math.max(0, rad - dist);",
      "",
      "          // Wave distortion characters",
      "          if (intens <= WAVE_THRESH && intens > 0) {",
      "            const index =",
      "              (dist * CHAR_MULT + Math.floor(age / ANIM_STEP)) % stateRef.current.chars.length;",
      "            resultChar = stateRef.current.chars[index];",
      "          }",
      "        }",
      "      }",
      "",
      "      return { shouldAnim, char: resultChar };",
      "    };",
      "",
      "    const genScrambledTxt = (t: number) =>",
      "      stateRef.current.origChars",
      "        .map((char, i) => {",
      "          if (stateRef.current.preserveSpaces && char === \" \") return \" \";",
      "          const res = calcWaveEffect(i, t);",
      "          return res.shouldAnim ? res.char : char;",
      "        })",
      "        .join(\"\");",
      "",
      "    const handleEnter = (e: MouseEvent) => {",
      "      stateRef.current.isHover = true;",
      "      updateCursorPos(e);",
      "      startWave();",
      "    };",
      "",
      "    const handleMove = (e: MouseEvent) => {",
      "      if (!stateRef.current.isHover) return;",
      "      const old = stateRef.current.cursorPos;",
      "      updateCursorPos(e);",
      "      if (stateRef.current.cursorPos !== old) startWave();",
      "    };",
      "",
      "    const handleLeave = () => {",
      "      stateRef.current.isHover = false;",
      "    };",
      "",
      "    el.addEventListener(\"mouseenter\", handleEnter);",
      "    el.addEventListener(\"mousemove\", handleMove);",
      "    el.addEventListener(\"mouseleave\", handleLeave);",
      "",
      "    return () => {",
      "      el.removeEventListener(\"mouseenter\", handleEnter);",
      "      el.removeEventListener(\"mousemove\", handleMove);",
      "      el.removeEventListener(\"mouseleave\", handleLeave);",
      "      if (stateRef.current.animId) {",
      "        cancelAnimationFrame(stateRef.current.animId);",
      "      }",
      "    };",
      "  }, [children]);",
      "",
      "  return (",
      "    <Component",
      "      ref={elRef}",
      "      className={cn(",
      "        \"cursor-pointer select-none relative inline-block transition-colors duration-200\",",
      "        className",
      "      )}",
      "      {...props}",
      "    />",
      "  );",
      "}",
      "",
      "export default AsciiGlitchRipple;",
      ""
    ].join('\n')
  },
  'liquid-metal': {
    filename: 'LiquidMetalButton.tsx',
    deps: '@paper-design/shaders-react · lucide-react · clsx · tailwind-merge',
    install: 'npm i @paper-design/shaders-react lucide-react clsx tailwind-merge',
    code: [
      "\"use client\";",
      "",
      "import React, { memo, forwardRef } from \"react\";",
      "import { LiquidMetal as LiquidMetalShader } from \"@paper-design/shaders-react\";",
      "import { cn } from \"@/lib/utils\";",
      "",
      "// ============================================================================",
      "// LiquidMetal - Base shader wrapper component",
      "// ============================================================================",
      "",
      "export interface LiquidMetalProps {",
      "    /** Base background color of the liquid metal */",
      "    colorBack?: string;",
      "    /** Tint/highlight color for the chrome effect */",
      "    colorTint?: string;",
      "    /** Animation speed (0.1 - 2.0 recommended) */",
      "    speed?: number;",
      "    /** Pattern complexity/repetition (1 - 10) */",
      "    repetition?: number;",
      "    /** Wave distortion amount (0 - 1) */",
      "    distortion?: number;",
      "    /** Texture scale */",
      "    scale?: number;",
      "    /** Additional CSS classes */",
      "    className?: string;",
      "    /** Inline styles */",
      "    style?: React.CSSProperties;",
      "}",
      "",
      "export const LiquidMetal = memo(function LiquidMetal({",
      "    colorBack = \"#aaaaac\",",
      "    colorTint = \"#ffffff\",",
      "    speed = 0.5,",
      "    repetition = 4,",
      "    distortion = 0.1,",
      "    scale = 1,",
      "    className,",
      "    style,",
      "}: LiquidMetalProps) {",
      "    return (",
      "        <div",
      "            className={cn(\"absolute inset-0 z-0 overflow-hidden\", className)}",
      "            style={style}",
      "        >",
      "            <LiquidMetalShader",
      "                colorBack={colorBack}",
      "                colorTint={colorTint}",
      "                speed={speed}",
      "                repetition={repetition}",
      "                distortion={distortion}",
      "                softness={0}",
      "                shiftRed={0.3}",
      "                shiftBlue={-0.3}",
      "                angle={45}",
      "                shape=\"none\"",
      "                scale={scale}",
      "                fit=\"cover\"",
      "                style={{ width: \"100%\", height: \"100%\" }}",
      "            />",
      "        </div>",
      "    );",
      "});",
      "",
      "LiquidMetal.displayName = \"LiquidMetal\";",
      "",
      "// ============================================================================",
      "// LiquidMetalButton - Premium button with liquid metal border effect",
      "// ============================================================================",
      "",
      "export interface LiquidMetalButtonProps",
      "    extends React.ButtonHTMLAttributes<HTMLButtonElement> {",
      "    /** Button content */",
      "    children: React.ReactNode;",
      "    /** Optional icon displayed on the left */",
      "    icon?: React.ReactNode;",
      "    /** Border width in pixels */",
      "    borderWidth?: number;",
      "    /** Configuration for the LiquidMetal shader */",
      "    metalConfig?: Omit<LiquidMetalProps, \"className\" | \"style\">;",
      "    /** Size variant */",
      "    size?: \"sm\" | \"md\" | \"lg\";",
      "}",
      "",
      "export const LiquidMetalButton = forwardRef<",
      "    HTMLButtonElement,",
      "    LiquidMetalButtonProps",
      ">(",
      "    (",
      "        {",
      "            children,",
      "            icon,",
      "            borderWidth = 4,",
      "            metalConfig,",
      "            size = \"md\",",
      "            className,",
      "            disabled,",
      "            ...props",
      "        },",
      "        ref",
      "    ) => {",
      "        const sizeStyles = {",
      "            sm: `py-2 ${icon ? 'pl-2 pr-6' : 'px-6'} gap-3 text-sm`,",
      "            md: `py-3 ${icon ? 'pl-3 pr-8' : 'px-8'} gap-4 text-base`,",
      "            lg: `py-4 ${icon ? 'pl-4 pr-10' : 'px-10'} gap-6 text-lg`,",
      "        };",
      "",
      "        const iconSizes = {",
      "            sm: \"w-8 h-8\",",
      "            md: \"w-10 h-10\",",
      "            lg: \"w-12 h-12\",",
      "        };",
      "",
      "        return (",
      "            <button",
      "                ref={ref}",
      "                disabled={disabled}",
      "                className={cn(",
      "                    \"relative group cursor-pointer border-none bg-transparent p-0 outline-none transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none\",",
      "                    className",
      "                )}",
      "                {...props}",
      "            >",
      "                <div",
      "                    className=\"relative rounded-full overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] flex items-center justify-center\"",
      "                    style={{ padding: borderWidth }}",
      "                >",
      "                    {/* Liquid Metal Border Layer */}",
      "                    <LiquidMetal",
      "                        colorBack={metalConfig?.colorBack ?? \"#888888\"}",
      "                        colorTint={metalConfig?.colorTint ?? \"#ffffff\"}",
      "                        speed={metalConfig?.speed ?? 0.4}",
      "                        repetition={metalConfig?.repetition ?? 4}",
      "                        distortion={metalConfig?.distortion ?? 0.15}",
      "                        scale={metalConfig?.scale ?? 1}",
      "                        className=\"absolute inset-0 z-0 rounded-full\"",
      "                    />",
      "",
      "                    {/* Inner Button Body */}",
      "                    <div",
      "                        className={cn(",
      "                            \"relative z-10 rounded-full flex items-center justify-center\",",
      "                            \"bg-white dark:bg-black\",",
      "                            \"transition-colors duration-200\",",
      "                            \"group-hover:bg-neutral-50 dark:group-hover:bg-neutral-900\",",
      "                            sizeStyles[size]",
      "                        )}",
      "                    >",
      "                        {icon && (",
      "                            <div",
      "                                className={cn(",
      "                                    \"rounded-full flex items-center justify-center\",",
      "                                    \"bg-neutral-100 dark:bg-neutral-800\",",
      "                                    \"shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]\",",
      "                                    iconSizes[size]",
      "                                )}",
      "                            >",
      "                                <span className=\"text-neutral-700 dark:text-neutral-300\">",
      "                                    {icon}",
      "                                </span>",
      "                            </div>",
      "                        )}",
      "                        <span className=\"font-medium tracking-tight text-neutral-900 dark:text-white\">",
      "                            {children}",
      "                        </span>",
      "                    </div>",
      "                </div>",
      "            </button>",
      "        );",
      "    }",
      ");",
      "",
      "LiquidMetalButton.displayName = \"LiquidMetalButton\";",
      "",
      "export default LiquidMetalButton;",
      ""
    ].join('\n')
  },
  'premium-glow': {
    filename: 'AnimatedPremiumButton.tsx',
    deps: 'lucide-react · next',
    install: 'npm i lucide-react',
    code: [
      "\"use client\"",
      "",
      "import React from \"react\"",
      "import Link from \"next/link\"",
      "import { Calendar } from \"lucide-react\"",
      "",
      "interface AnimatedPremiumButtonProps {",
      "  href: string",
      "  text: string",
      "  icon?: React.ReactNode",
      "  onClick?: (e: React.MouseEvent) => void",
      "}",
      "",
      "export function AnimatedPremiumButton({",
      "  href,",
      "  text,",
      "  icon = <Calendar className=\"size-4\" />,",
      "  onClick,",
      "}: AnimatedPremiumButtonProps) {",
      "  return (",
      "    <div className=\"group relative overflow-hidden rounded-[13px] bg-border/20 p-[1.5px] shadow-sm transition-all hover:shadow-md dark:bg-border/40\">",
      "      {/* Animated Glow Wrapper */}",
      "      <div",
      "        className=\"absolute inset-0 z-0 opacity-80 transition-opacity duration-700 group-hover:opacity-100\"",
      "        style={{",
      "          maskImage:",
      "            \"radial-gradient(circle at 100% 0%, black 0%, transparent 45%), radial-gradient(circle at 0% 100%, black 0%, transparent 45%)\",",
      "          WebkitMaskImage:",
      "            \"radial-gradient(circle at 100% 0%, black 0%, transparent 45%), radial-gradient(circle at 0% 100%, black 0%, transparent 45%)\",",
      "        }}",
      "      >",
      "        <div className=\"absolute inset-[-1000%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#3b82f6_40%,transparent_80%)] dark:bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#ffffff_40%,transparent_80%)]\" />",
      "      </div>",
      "",
      "      {/* Inner Button Background */}",
      "      <div className=\"relative z-10 rounded-[11px] bg-background/95 backdrop-blur-sm transition-colors hover:bg-background/80\">",
      "        <Link",
      "          href={href}",
      "          onClick={onClick}",
      "          className=\"flex h-12 items-center justify-center gap-2 rounded-[11px] px-8 text-[15px] font-medium text-foreground\"",
      "        >",
      "          {/* Animated Icon Sliding Effect */}",
      "          <div className=\"relative flex h-4 w-4 items-center justify-center overflow-hidden\">",
      "            <div className=\"absolute transition-transform duration-500 ease-out group-hover:-translate-y-[150%]\">",
      "              {icon}",
      "            </div>",
      "            <div className=\"absolute translate-y-[150%] transition-transform duration-500 ease-out group-hover:translate-y-0\">",
      "              {icon}",
      "            </div>",
      "          </div>",
      "          <span>{text}</span>",
      "        </Link>",
      "      </div>",
      "    </div>",
      "  )",
      "}"
    ].join('\n')
  },
  'digital-hover': {
    filename: 'DigitalHoverButton.tsx',
    deps: 'react',
    install: 'npm i react',
    code: [
      "\"use client\"",
      "",
      "import React, { useState, useRef, useEffect } from 'react';",
      "",
      "export default function DigitalHoverButton({ label = \"Digital Hover\" }: { label?: string }) {",
      "  const buttonRef = useRef<HTMLButtonElement>(null);",
      "  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });",
      "  const [isHovered, setIsHovered] = useState(false);",
      "  const [isPressed, setIsPressed] = useState(false);",
      "",
      "  useEffect(() => {",
      "    const handleMouseMove = (e: MouseEvent) => {",
      "      if (buttonRef.current && isHovered) {",
      "        const rect = buttonRef.current.getBoundingClientRect();",
      "        setMousePosition({",
      "          x: e.clientX - rect.left,",
      "          y: e.clientY - rect.top,",
      "        });",
      "      }",
      "    };",
      "",
      "    window.addEventListener('mousemove', handleMouseMove);",
      "    return () => window.removeEventListener('mousemove', handleMouseMove);",
      "  }, [isHovered]);",
      "",
      "  return (",
      "    <div className=\"relative group\">",
      "      {/* Outer ambient glow that expands on hover */}",
      "      <div ",
      "        className={`absolute -inset-1 bg-gradient-to-r from-zinc-200/80 via-slate-200/80 to-gray-200/80 dark:from-zinc-500/30 dark:via-slate-500/30 dark:to-gray-500/30 rounded-2xl blur-xl transition-all duration-1000 ease-out ${",
      "          isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-90'",
      "        }`}",
      "      />",
      "      ",
      "      <button",
      "        ref={buttonRef}",
      "        onMouseEnter={() => setIsHovered(true)}",
      "        onMouseLeave={() => {",
      "          setIsHovered(false);",
      "          setIsPressed(false);",
      "        }}",
      "        onMouseDown={() => setIsPressed(true)}",
      "        onMouseUp={() => setIsPressed(false)}",
      "        className={`relative flex items-center justify-center gap-2 px-6 py-3 rounded-xl overflow-hidden outline-none bg-white dark:bg-[#0a0a0f] border border-zinc-200 dark:border-white/5 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${",
      "          isPressed ",
      "            ? 'scale-[0.98] shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]' ",
      "            : 'shadow-[0_2px_10px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1)] dark:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.05)]'",
      "        }`}",
      "      >",
      "        {/* Dynamic spotlight that follows cursor */}",
      "        <div ",
      "          className=\"absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay dark:mix-blend-screen\"",
      "          style={{",
      "            background: isHovered ",
      "              ? `radial-gradient(120px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(200,200,200,0.2), transparent 50%)` ",
      "              : 'transparent',",
      "          }}",
      "        />",
      "",
      "        {/* Soft gradient background layer */}",
      "        <div ",
      "          className={`absolute inset-0 bg-gradient-to-b from-black/[0.02] dark:from-white/[0.03] to-transparent pointer-events-none transition-opacity duration-500 ${",
      "            isHovered ? 'opacity-100' : 'opacity-50'",
      "          }`}",
      "        />",
      "",
      "        {/* Top edge highlight for 3D effect */}",
      "        <div className=\"absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white dark:via-white/20 to-transparent mix-blend-overlay\" />",
      "        {/* Bottom edge glow */}",
      "        <div className={`absolute inset-x-6 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-zinc-400/40 dark:via-zinc-500/40 to-transparent blur-sm transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />",
      "        <div className={`absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-300/50 dark:via-zinc-400/50 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />",
      "",
      "        {/* Shine sweep effect */}",
      "        <div ",
      "          className=\"absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-black/5 dark:via-white/10 to-transparent skew-x-[25deg] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none\"",
      "          style={{",
      "            transform: isHovered ? 'translateX(300%)' : 'translateX(-200%)'",
      "          }}",
      "        />",
      "",
      "        {/* Content Container */}",
      "        <div className=\"relative z-10 flex items-center justify-center\">",
      "          <span className={`text-sm font-semibold tracking-wide transition-all duration-500 ${",
      "            isHovered ? 'text-black dark:text-white drop-shadow-[0_0_12px_rgba(0,0,0,0.1)] dark:drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]' : 'text-zinc-700 dark:text-zinc-400'",
      "          }`}>",
      "           {label}",
      "          </span>",
      "        </div>",
      "      </button>",
      "    </div>",
      "  );",
      "}"
    ].join('\n')
  }
};
const INITIAL_COMPONENTS: any[] = []

function ButtonPreview({ comp }: { comp: any }) {
  if (comp.style === 'wave-grid') {
    return <WaveGridBackground />
  }
  if (comp.style === 'ascii-glitch') {
    return <AsciiGlitchRipple className="text-xl font-bold font-mono tracking-widest text-black dark:text-white px-8 py-4 bg-white/5 border border-white/10 rounded-xl">HOVER ME</AsciiGlitchRipple>
  }
  if (comp.style === 'liquid-metal') {
    return <LiquidMetalButton>Request Access</LiquidMetalButton>
  }
  if (comp.style === 'premium-glow') {
    return <AnimatedPremiumButton href="#" text={comp.name} />
  }
  if (comp.style === 'digital-hover') {
    return <DigitalHoverButton label={comp.name} />
  }
  if (comp.style === 'magnetic') {
    return <button className="rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-3 font-medium text-white shadow-xl shadow-black/50 transition-colors hover:-translate-y-1 hover:bg-zinc-800">{comp.name}</button>
  }
  if (comp.style === 'aurora') {
    return <button className="rounded-lg bg-gradient-to-r from-teal-400 to-emerald-400 px-6 py-3 font-bold text-black transition-all hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.5)]">{comp.name}</button>
  }
  if (comp.style === 'shine') {
    return <button className="group relative overflow-hidden rounded-xl border border-white/10 bg-slate-900 px-6 py-3 font-semibold text-white"><span className="relative z-10">{comp.name}</span><div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" /></button>
  }
  if (comp.style === 'morph') {
    return <button className="rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-violet-600 px-6 py-3 font-bold text-white transition-all duration-500 hover:rounded-[70%_30%_30%_70%/70%_70%_30%_30%] hover:bg-violet-500">{comp.name}</button>
  }
  if (comp.style === 'spotlight') {
    return <button className="rounded-lg border-t-2 border-primary bg-zinc-950 px-6 py-3 font-medium text-white shadow-[0_-5px_20px_-10px_var(--primary)] transition-colors hover:bg-zinc-900">{comp.name}</button>
  }
  if (comp.style === 'glass') {
    return <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-md transition-colors hover:bg-white/10">{comp.name}</button>
  }
  if (comp.style === 'neon-trace') {
    return <button className="rounded-lg border border-pink-500 bg-black px-6 py-3 font-bold text-pink-500 transition-all hover:bg-pink-500/10 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]">{comp.name}</button>
  }
  if (comp.style === 'minimal-dot') {
    return <button className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-2.5 font-medium text-zinc-300 transition-colors hover:bg-zinc-800"><span className="size-2 animate-pulse rounded-full bg-emerald-500" /> {comp.name}</button>
  }
  if (comp.style === 'cyberpunk') {
    return <button className="border-2 border-yellow-400 bg-yellow-400 px-6 py-3 font-black tracking-widest text-black uppercase transition-colors hover:bg-black hover:text-yellow-400" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)' }}>{comp.name}</button>
  }
  if (comp.style === '3d-push') {
    return <button className="rounded-xl border-b-4 border-indigo-700 bg-indigo-500 px-6 py-3 font-bold text-white transition-all active:translate-y-1 active:border-b-0">{comp.name}</button>
  }
  if (comp.style === 'gradient') {
    return <button className="rounded-full bg-gradient-to-br from-rose-400 via-fuchsia-500 to-indigo-500 px-6 py-3 font-bold text-white transition-transform hover:scale-105">{comp.name}</button>
  }
  if (comp.style === 'glitch') {
    return <button className="border border-white/20 bg-black px-6 py-3 font-bold tracking-widest text-white uppercase transition-colors hover:border-red-500 hover:text-red-500">{comp.name}</button>
  }
  if (comp.style === 'ripple') {
    return <button className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition-all hover:bg-blue-700 active:scale-95">{comp.name}</button>
  }
  if (comp.style === 'pixel') {
    return <button className="border-4 border-black bg-white px-6 py-3 font-mono font-bold text-black shadow-[4px_4px_0_0_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none">{comp.name}</button>
  }
  
  // Default fallback
  return (
    <button className="group/btn relative overflow-hidden rounded-xl border border-border/40 bg-background/80 px-6 py-3 text-sm font-semibold text-foreground/80 transition-all duration-500 hover:scale-105 hover:border-primary/50 hover:bg-background hover:text-foreground hover:shadow-[0_0_20px_-5px_var(--primary)] active:scale-95">
      <span className="relative z-10">{comp.name}</span>
      <div className="absolute inset-0 z-0 bg-primary/10 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
    </button>
  )
}

export default function ComponentsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [viewSource, setViewSource] = useState<string | null>(null)
  const [darkPreview, setDarkPreview] = useState<Record<string, boolean>>({})
  const [componentsList, setComponentsList] = useState(INITIAL_COMPONENTS)
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const router = useRouter()
  const { currency, getPrice, loading } = useGeoPricing()

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          router.push("/login")
          return
        }

        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/components`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        })
        const data = (await res.json()) as any
        if (data && data.data) {
          const fetchedComponents = data.data
          setComponentsList(fetchedComponents)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    void fetchComponents()
  }, [router])

  const handleUnlock = async (comp: typeof INITIAL_COMPONENTS[0]) => {
    if (comp.unlocked) {
      setViewSource(comp.id)
      return
    }

    try {
      setIsProcessing(comp.id)
      const token = localStorage.getItem("token")
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments/component`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ componentId: comp.id, currency })
      })
      const data = (await res.json()) as any
      
      if (!data.success) {
        toast.error("Failed to initiate payment")
        setIsProcessing(null)
        return
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: "OpenButton",
        description: `Unlock ${data.component.name}`,
        order_id: data.orderId,
        handler: async function (response: any) {
          const token = localStorage.getItem("token")
          const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/payments/verify`, {
            method: "POST",
            headers: { 
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              componentId: comp.id
            })
          })
          const verifyData = (await verifyRes.json()) as any
          if (verifyData.success) {
            toast.success("Payment successful! Component unlocked.")
            setComponentsList(prev => prev.map(c => c.id === comp.id ? { ...c, unlocked: true } : c))
            setViewSource(comp.id)
            setIsProcessing(null)
          } else {
            toast.error("Payment verification failed. Please contact support with your payment ID: " + response.razorpay_payment_id)
            setIsProcessing(null)
          }
        },
        prefill: {
          name: JSON.parse(localStorage.getItem("user") ?? "{}")?.name ?? "",
          email: JSON.parse(localStorage.getItem("user") ?? "{}")?.email ?? "",
          contact: ""
        },
        theme: {
          color: "#3b82f6"
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(null)
          }
        }
      }
      
      const rzp = new (window as any).Razorpay(options)
      rzp.on("payment.failed", function (response: any) {
        toast.error(response.error.description)
        setIsProcessing(null)
      })
      rzp.open()
      
    } catch (err) {
      toast.error("Something went wrong.")
      setIsProcessing(null)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(COMPONENT_DETAILS[activeComp?.style || '']?.code || '')
    setCopied(true)
    toast.success("Code copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  const filtered = componentsList.filter((c) => activeCategory === "All" || c.category === activeCategory)
  const activeComp = componentsList.find(c => c.id === viewSource)

  const togglePreviewMode = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    e.preventDefault()
    setDarkPreview(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl border border-border/40 bg-primary/10 text-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
              <path d="M12 2L2 7l10 5 10-5-10-5Z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Premium UI Library</h1>
            <p className="text-sm text-foreground/50">Browse, preview, and unlock premium interactive UI components</p>
          </div>
        </div>
      </motion.div>

            {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        {['All', 'Background Effects', 'Buttons', 'Motion Effects'].map(cat => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? "bg-primary text-primary-foreground shadow-sm" : "bg-foreground/[0.03] text-foreground/70 hover:bg-foreground/10"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Component grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={`skeleton-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-[340px] animate-pulse rounded-[20px] border border-border/40 bg-foreground/[0.02]"
              />
            ))
          ) : (
            filtered.map((comp, i) => {
              const isComingSoon = false  // all components are real — backend controls availability
            const isDark = darkPreview[comp.id] ?? false

            return (
            <motion.div
              key={comp.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className={`group relative overflow-hidden rounded-[20px] border bg-white shadow-sm transition-all hover:shadow-md ${isComingSoon ? "border-gray-100 opacity-60" : "border-gray-200"}`}
            >
              {/* Preview area */}
              <div className={`relative m-2 flex h-[180px] items-center justify-center overflow-hidden rounded-[16px] ${isDark ? 'dark bg-[#0d1117] text-white' : 'bg-[#fafafa] text-black'} transition-colors duration-300`}>
                {/* Simulated dots background using pseudo-element or SVG */}
                <div className={`absolute inset-0 opacity-40 ${isDark ? 'bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1.5px,transparent_1.5px)]' : 'bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_1.5px,transparent_1.5px)]'} bg-[length:16px_16px]`} />

                {!isComingSoon && (
                  <>
                    {/* Top Right Hover Badge */}
                    <div className={`absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur-md ${isDark ? 'border-gray-700 bg-black/50 text-gray-400' : 'border-gray-200 bg-white/80 text-gray-500'}`}>
                      <span className="size-1.5 rounded-full bg-emerald-500/80" />
                      hover to preview
                    </div>

                    {/* Top Left Dark Mode Toggle */}
                    <button onClick={(e) => togglePreviewMode(e, comp.id)} className={`absolute top-3 left-3 z-10 flex size-7 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${isDark ? 'border-gray-700 bg-black/50 text-gray-400 hover:text-white' : 'border-gray-200 bg-white/80 text-gray-500 hover:text-black'}`}>
                       {isDark ? (
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
                       ) : (
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                       )}
                    </button>
                    
                    <div className="relative z-10">
                      <ButtonPreview comp={comp} />
                    </div>
                  </>
                )}

                {isComingSoon && (
                  <div className="relative z-20 flex flex-col items-center justify-center gap-2">
                    <div className="flex size-10 items-center justify-center text-gray-400">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-6">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div className="text-center">
                      <p className="font-mono text-[12px] font-bold tracking-widest text-gray-500 uppercase">Coming Soon</p>
                      <p className="mt-1 font-mono text-[9px] text-gray-400">In Development</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="px-5 py-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-[16px] font-bold text-black">{comp.name}</h3>
                  <span className="font-sans text-[18px] font-bold text-[#f59e0b]">
                    {!loading ? `${getPrice('component').symbol}${getPrice('component').value}` : ""}
                  </span>
                </div>
                
                {/* Badges row */}
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="font-mono tracking-wider text-gray-400">ANIMATED</span>
                  <span className="text-gray-300">|</span>
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-gray-500">React</span>
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-gray-500">Tailwind</span>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex border-t border-gray-100">
                <button
                  type="button"
                  disabled={isComingSoon}
                  onClick={() => {}}
                  className={`flex flex-1 items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-wider transition-colors ${isComingSoon ? 'cursor-not-allowed text-gray-300' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                  SAVE
                </button>
                <div className="w-px bg-gray-100" />
                {comp.unlocked && !isComingSoon ? (
                  <button
                    type="button"
                    onClick={() => setViewSource(comp.id)}
                    className="flex flex-1 items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-wider text-emerald-500 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
                  >
                    GET CODE <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isProcessing === comp.id || isComingSoon}
                    onClick={() => !isComingSoon && handleUnlock(comp)}
                    className={`flex flex-1 items-center justify-center gap-2 py-3.5 font-mono text-[11px] tracking-wider transition-colors ${isComingSoon ? 'cursor-not-allowed text-gray-300' : 'text-[#ff3333] hover:bg-red-50'}`}
                  >
                    {isProcessing === comp.id ? "PROCESSING..." : "BUY NOW"}
                    {!isProcessing && !isComingSoon && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>}
                  </button>
                )}
              </div>
            </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>

      {!isLoading && (
        <div className="mt-12 mb-8 rounded-3xl border border-primary/20 bg-primary/[0.03] p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Unlock the Ultimate UI Toolkit</h2>
          <p className="mx-auto mt-3 max-w-lg text-foreground/60">
            Get instant access to all 30 premium components, full source code, and commercial usage rights.
          </p>
          <button onClick={() => router.push('/dashboard/pricing')} className="mt-8 rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground shadow-sm transition-all hover:scale-[1.02] hover:bg-primary/90 active:scale-[0.98]">
            Unlock All Components for {!loading ? `${getPrice('bundle').symbol}${getPrice('bundle').value}` : "..."}
          </button>
        </div>
      )}

      {/* Premium Source Code Modal */}
      <AnimatePresence>
        {viewSource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setViewSource(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 24 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.8)]"
            >
              {/* Terminal header bar */}
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#161b22] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  {/* Mac-style traffic lights */}
                  <div className="flex items-center gap-1.5">
                    <div className="size-3 rounded-full bg-[#ff5f57]" />
                    <div className="size-3 rounded-full bg-[#febc2e]" />
                    <div className="size-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="h-4 w-px bg-white/10" />
                  <div className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-3.5 text-[#58a6ff]">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                    </svg>
                    <span className="font-mono text-[11px] font-medium text-[#8b949e]">{COMPONENT_DETAILS[activeComp?.style || '']?.filename || 'Button.tsx'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Dependencies badge */}
                  <div className="flex items-center gap-1.5 rounded-md border border-[#30363d] bg-[#21262d] px-2.5 py-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3 text-[#58a6ff]">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 7-9-4-9 4m18 0-9 4m9-4v10l-9 4m0-14L3 7m9 4v10M3 7v10l9 4" />
                    </svg>
                    <span className="font-mono text-[9px] text-[#8b949e]">{COMPONENT_DETAILS[activeComp?.style || '']?.deps || 'react'}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewSource(null)}
                    className="flex size-7 items-center justify-center rounded-lg bg-white/[0.04] text-[#8b949e] transition-colors hover:bg-white/[0.08] hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Install command bar */}
              <div className="border-b border-white/[0.06] bg-[#0d1117] px-5 py-2.5">
                <div className="flex items-center gap-2 rounded-lg border border-[#30363d] bg-[#161b22] px-3 py-2">
                  <span className="font-mono text-[11px] text-[#3fb950]">$</span>
                  <code className="font-mono text-[11px] text-[#8b949e]">
                    {COMPONENT_DETAILS[activeComp?.style || '']?.install || 'npm i react'}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(COMPONENT_DETAILS[activeComp?.style || '']?.install || 'npm i react')
                      toast.success("Install command copied!")
                    }}
                    className="ml-auto flex items-center gap-1 rounded border border-[#30363d] bg-[#21262d] px-2 py-0.5 font-mono text-[9px] text-[#8b949e] transition-colors hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-2.5">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    copy
                  </button>
                </div>
              </div>

              {/* Syntax-highlighted code */}
              <div className="relative max-h-[55vh] overflow-y-auto">
                <div className={activeComp?.unlocked ? "" : "pointer-events-none opacity-40 blur-[8px] select-none"}>
                  <SyntaxHighlighter
                    language="tsx"
                    style={oneDark}
                    customStyle={{
                      margin: 0,
                      padding: "20px 24px",
                      background: "#0d1117",
                      fontSize: "12.5px",
                      lineHeight: "1.7",
                      fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
                    }}
                    showLineNumbers
                    lineNumberStyle={{
                      color: "#484f58",
                      minWidth: "2.5em",
                      paddingRight: "16px",
                      userSelect: "none",
                    }}
                  >
                    {COMPONENT_DETAILS[activeComp?.style || '']?.code || '// Component code goes here...'}
                  </SyntaxHighlighter>
                </div>

                {!activeComp?.unlocked && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-t from-[#0d1117]/90 via-transparent to-transparent p-6">
                     <div className="flex max-w-sm flex-col items-center rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-2xl backdrop-blur-md">
                       <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                       </div>
                       <h3 className="mb-2 text-lg font-bold text-white">Component Locked</h3>
                       <p className="mb-6 text-sm text-[#8b949e]">Unlock {activeComp?.name} to get the full source code and use it in your projects.</p>
                       <button onClick={() => { setViewSource(null); handleUnlock(activeComp); }} className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all hover:opacity-90">
                          Unlock Component ({!loading ? `${getPrice('component').symbol}${getPrice('component').value}` : "..."})
                       </button>
                       <button onClick={() => router.push('/dashboard/pricing')} className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 text-sm font-bold text-white transition-all hover:bg-white/[0.08]">
                          Unlock All 30 for {!loading ? `${getPrice('bundle').symbol}${getPrice('bundle').value}` : "..."}
                       </button>
                     </div>
                  </div>
                )}
              </div>

              {/* Footer action bar */}
              <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#161b22] px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex size-5 items-center justify-center rounded bg-emerald-500/10 text-emerald-500">
                    <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="size-3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="font-mono text-[10px] text-[#8b949e]">Premium Glow · React + Tailwind CSS</span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 ${
                    copied
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-[#238636] text-white hover:bg-[#2ea043]"
                  }`}
                >
                  {copied ? (
                    <>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="size-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      Copy Code
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}