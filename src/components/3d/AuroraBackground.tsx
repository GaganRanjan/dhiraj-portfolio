import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ScreenQuad } from '@react-three/drei'
import * as THREE from 'three'

/* ───────── shared mouse/scroll state ───────── */
const pointer = { x: 0.5, y: 0.5, sx: 0.5, sy: 0.5, scroll: 0 }
if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX / window.innerWidth
    pointer.y = 1 - e.clientY / window.innerHeight
  })
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    pointer.scroll = max > 0 ? window.scrollY / max : 0
  }, { passive: true })
}

/* ───────── Aurora fullscreen shader ───────── */
const auroraVert = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const auroraFrag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uScroll;
  uniform vec2  uRes;

  /* Simplex noise (Ashima) */
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
  float snoise(vec2 v){
    const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
    vec2 i=floor(v+dot(v,C.yy)); vec2 x0=v-i+dot(i,C.xx);
    vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
    vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1; i=mod289(i);
    vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
    vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
    m=m*m; m=m*m;
    vec3 x=2.0*fract(p*C.www)-1.0; vec3 h=abs(x)-0.5; vec3 ox=floor(x+0.5); vec3 a0=x-ox;
    m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
    vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw;
    return 130.0*dot(m,g);
  }
  float fbm(vec2 p){
    float f=0.0, a=0.5;
    for(int i=0;i<5;i++){ f+=a*snoise(p); p*=2.02; a*=0.5; }
    return f;
  }

  /* palette */
  vec3 cIris   = vec3(0.388,0.400,0.945);
  vec3 cViolet = vec3(0.545,0.361,0.965);
  vec3 cFuchsia= vec3(0.851,0.275,0.937);
  vec3 cCyan   = vec3(0.133,0.827,0.933);
  vec3 cTeal   = vec3(0.176,0.831,0.749);

  void main(){
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    /* very subtle mouse parallax — no palette distortion */
    vec2 m = (uMouse - 0.5);
    p += m * 0.03;

    float t = uTime * 0.035;
    float n1 = fbm(p * 1.6 + vec2(t, -t*0.6));
    float n2 = fbm(p * 2.4 - vec2(t*0.8, t*0.5) + n1);
    float flow = fbm(p * 3.0 + vec2(n2, n1));

    /* blend palette by noise bands — iridescent */
    vec3 col = mix(cIris, cViolet, smoothstep(-0.6, 0.6, n1));
    col = mix(col, cFuchsia, smoothstep(0.0, 1.0, n2 * 0.5 + 0.5));
    col = mix(col, cCyan,  smoothstep(0.25, 1.0, flow) * 0.75);
    col = mix(col, cTeal,  smoothstep(-1.0, -0.1, n2) * 0.5);

    /* aurora streaks — soft ribbons */
    float band = smoothstep(0.15, 0.85, abs(n1 * n2));
    col += band * band * 0.22;

    /* soft glow toward upper-right; rest stays dim but visible */
    vec2 gpos = vec2(0.78, 0.74);
    float d = length((uv - gpos) * vec2(aspect, 1.0));
    float glow = smoothstep(1.25, 0.0, d);
    col *= 0.30 + 0.85 * glow;         // raised floor → aurora visible everywhere

    col *= 0.68 + 0.4 * smoothstep(-1.0, 1.0, flow);

    /* overall level — ambient backdrop, still legible */
    col *= 0.82;

    /* subtle grain */
    float g = fract(sin(dot(uv*uRes, vec2(12.9898,78.233))) * 43758.5453);
    col += (g - 0.5) * 0.02;

    gl_FragColor = vec4(col, 1.0);
  }
`

function Aurora() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size, viewport } = useThree()
  const uniforms = useMemo(
    () => ({
      uTime:   { value: 0 },
      uMouse:  { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uRes:    { value: new THREE.Vector2(1, 1) },
    }),
    [],
  )

  useFrame((_, delta) => {
    if (!mat.current) return
    const u = mat.current.uniforms
    u.uTime.value += delta
    pointer.sx += (pointer.x - pointer.sx) * 0.05
    pointer.sy += (pointer.y - pointer.sy) * 0.05
    u.uMouse.value.set(pointer.sx, pointer.sy)
    u.uScroll.value += (pointer.scroll - u.uScroll.value) * 0.06
    u.uRes.value.set(size.width * viewport.dpr, size.height * viewport.dpr)
  })

  return (
    <ScreenQuad>
      <shaderMaterial
        ref={mat}
        vertexShader={auroraVert}
        fragmentShader={auroraFrag}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </ScreenQuad>
  )
}

/* ───────── drifting particle field ───────── */
function Particles({ count = 500 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null)
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.cos(i * 12.9898) * 43758.5453 % 1) * 2 - 1 || 0
      positions[i * 3 + 1] = (Math.sin(i * 78.233) * 43758.5453 % 1) * 2 - 1 || 0
      positions[i * 3 + 2] = (Math.sin(i * 3.7) * 0.5)
      seeds[i] = i
    }
    return { positions, seeds }
  }, [count])

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0.5, 0.5) } },
        vertexShader: /* glsl */ `
          attribute float seed;
          uniform float uTime;
          uniform vec2 uMouse;
          varying float vA;
          void main(){
            vec3 p = position;
            float t = uTime * 0.1 + seed;
            p.x += sin(t * 0.8 + seed) * 0.15;
            p.y += cos(t * 0.6 + seed * 1.3) * 0.15;
            p.x += (uMouse.x - 0.5) * 0.1;
            p.y += (uMouse.y - 0.5) * 0.1;
            vA = 0.4 + 0.6 * abs(sin(t + seed));
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = (1.5 + 2.5 * fract(seed * 0.013)) * (1.0 / -mv.z) * 60.0;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vA;
          void main(){
            vec2 c = gl_PointCoord - 0.5;
            float d = length(c);
            if(d > 0.5) discard;
            float a = smoothstep(0.5, 0.0, d) * vA;
            vec3 col = mix(vec3(0.13,0.83,0.93), vec3(0.85,0.27,0.94), vA);
            gl_FragColor = vec4(col, a * 0.45);
          }
        `,
      }),
    [],
  )

  useFrame((_, delta) => {
    mat.uniforms.uTime.value += delta
    mat.uniforms.uMouse.value.set(pointer.sx, pointer.sy)
    if (ref.current) ref.current.rotation.z += delta * 0.01
  })

  return (
    <points ref={ref} material={mat} position={[0, 0, -1]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-seed" args={[seeds, 1]} />
      </bufferGeometry>
    </points>
  )
}

export default function AuroraBackground() {
  const coarse =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  return (
    <div className="aurora-canvas">
      <Canvas
        dpr={coarse ? [1, 1.3] : [1, 1.6]}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 2], fov: 50 }}
        style={{ background: '#07070D' }}
      >
        <Aurora />
        <Particles count={coarse ? 180 : 360} />
      </Canvas>
    </div>
  )
}
