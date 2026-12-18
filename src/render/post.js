// Post-processing: HDR render with MSAA → bloom → tone mapping (OutputPass) → grade, vignette, speed blur, grain.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const GradeShader = {
  name: 'GradeShader',
  uniforms: {
    tDiffuse: { value: null },
    speed: { value: 0 },
    time: { value: 0 },
    vignette: { value: 0.32 },
    contrast: { value: 1.06 },
    saturation: { value: 1.08 },
    lift: { value: new THREE.Vector3(0.01, 0.012, 0.02) },
    gain: { value: new THREE.Vector3(1.02, 1.0, 0.97) },
    flash: { value: 0 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float speed, time, vignette, contrast, saturation, flash;
    uniform vec3 lift, gain;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir * vec2(1.0, 0.8));
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      #if TAPS > 0
        float amt = speed * smoothstep(0.22, 0.7, dist) * 0.045;
        if (amt > 0.0005) {
          for (int i = 1; i <= TAPS; i++) c += texture2D(tDiffuse, vUv - dir * amt * float(i) / float(TAPS)).rgb;
          c /= float(TAPS + 1);
        }
      #endif
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, saturation);
      c = (c - 0.5) * contrast + 0.5;
      c = c * gain + lift * (1.0 - c);
      c *= 1.0 - vignette * smoothstep(0.3, 0.85, dist);
      c = mix(c, vec3(0.75, 0.05, 0.02), flash * smoothstep(0.2, 0.8, dist));
      float n = fract(sin(dot(vUv * 1000.0 + time, vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * 0.014;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`,
};

// Returns null when post-processing is off (low quality) or not supported.
export function createPost(renderer, scene, camera, quality, grade = {}) {
  if (quality === 'low') return null;
  try {
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    // HDR target when the GPU can render to float buffers (needed for bloom on bright highlights), else 8-bit
    const ext = renderer.extensions;
    const hdr = ext.has('EXT_color_buffer_float') || ext.has('EXT_color_buffer_half_float');
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: hdr ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: 4 });
    const composer = new EffectComposer(renderer, rt);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);
    let bloom = null;
    if (hdr) {
      bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), quality === 'high' ? 0.32 : 0.26, 0.5, 0.92);
      if (quality !== 'high') {
        // half-resolution bloom on phones
        const setSize = bloom.setSize.bind(bloom);
        bloom.setSize = (w, h) => setSize(Math.max(64, w / 2), Math.max(64, h / 2));
        bloom.setSize(size.x, size.y);
      }
      composer.addPass(bloom);
    }
    composer.addPass(new OutputPass());
    const gradePass = new ShaderPass({ ...GradeShader, defines: { TAPS: quality === 'high' ? 6 : 3 } });
    composer.addPass(gradePass);
    const u = gradePass.uniforms;
    return {
      composer,
      setScene(s, c) { renderPass.scene = s; renderPass.camera = c; },
      setGrade(g) {
        g = { contrast: 1.06, saturation: 1.08, vignette: 0.32, lift: [0.01, 0.012, 0.02], gain: [1.02, 1.0, 0.97], bloom: 0.32, ...g };
        if (g.contrast != null) u.contrast.value = g.contrast;
        if (g.saturation != null) u.saturation.value = g.saturation;
        if (g.vignette != null) u.vignette.value = g.vignette;
        if (g.lift) u.lift.value.set(...g.lift);
        if (g.gain) u.gain.value.set(...g.gain);
        if (g.bloom != null && bloom) bloom.strength = g.bloom * (quality === 'high' ? 1 : 0.8);
      },
      update(dt, speedFactor, flash) {
        u.time.value = (u.time.value + dt) % 100;
        u.speed.value = speedFactor;
        u.flash.value = flash;
      },
      setSize(w, h, dpr) { composer.setPixelRatio(dpr); composer.setSize(w, h); },
      render(dt) { composer.render(dt); },
      dispose() { composer.dispose(); rt.dispose(); },
    };
  } catch (e) {
    console.warn('post-processing disabled:', e && e.message);
    return null;
  }
}
