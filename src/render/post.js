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
    sunPos: { value: new THREE.Vector2(0.5, 0.5) },
    sunVis: { value: 0 },
    sunTint: { value: new THREE.Vector3(1.0, 0.92, 0.75) },
    aspect: { value: 1.6 },
    heat: { value: 0 },
    horizon: { value: 0.6 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float speed, time, vignette, contrast, saturation, flash, sunVis, aspect, heat, horizon;
    uniform vec2 sunPos;
    uniform vec3 lift, gain, sunTint;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - 0.5;
      float dist = length(dir * vec2(1.0, 0.8));
      vec2 uv0 = vUv;
      if (heat > 0.001) {
        // heat shimmer: a thin wobbling band just below the horizon (hot tarmac in the distance)
        float band = smoothstep(0.075, 0.0, abs(vUv.y - horizon + 0.025)) * heat;
        uv0.x += sin(vUv.y * 520.0 + time * 9.0) * 0.0011 * band + sin(vUv.y * 190.0 - time * 5.0 + vUv.x * 30.0) * 0.0007 * band;
        uv0.y += sin(vUv.x * 260.0 + time * 7.0) * 0.0006 * band;
      }
      vec3 c = texture2D(tDiffuse, uv0).rgb;
      #if TAPS > 0
        float amt = speed * smoothstep(0.22, 0.7, dist) * 0.045;
        if (amt > 0.0005) {
          for (int i = 1; i <= TAPS; i++) c += texture2D(tDiffuse, vUv - dir * amt * float(i) / float(TAPS)).rgb;
          c /= float(TAPS + 1);
        }
      #endif
      #if SHAFTS > 0
        if (sunVis > 0.001) {
          // occlusion: how bright the sky is right at the sun (trees, hills and riders block it)
          float occ = 0.0;
          for (int k = 0; k < 5; k++) {
            vec2 o = vec2(float(k % 3) - 1.0, float(k / 3) - 0.5) * 0.012;
            occ += smoothstep(0.72, 0.95, dot(texture2D(tDiffuse, sunPos + o).rgb, vec3(0.333)));
          }
          float vis = sunVis * occ / 5.0;
          if (vis > 0.001) {
            // light shafts: march towards the sun and gather the bright sky between the occluders
            vec2 step = (sunPos - vUv) / float(SHAFTS) * 0.85;
            vec2 sp = vUv;
            float acc = 0.0, w = 1.0;
            for (int i = 0; i < SHAFTS; i++) {
              sp += step;
              vec3 sc = texture2D(tDiffuse, sp).rgb;
              acc += smoothstep(0.78, 0.98, dot(sc, vec3(0.333))) * w;
              w *= 0.94;
            }
            vec2 toSun = (vUv - sunPos) * vec2(aspect, 1.0);
            float fall = exp(-dot(toSun, toSun) * 2.2);
            c += sunTint * acc / float(SHAFTS) * 0.32 * fall * vis;
            // lens ghosts along the line through the screen centre
            vec2 axis = vec2(0.5) - sunPos;
            for (int g = 0; g < 4; g++) {
              float f = g == 0 ? 0.55 : g == 1 ? 1.15 : g == 2 ? 1.5 : 1.9;
              float rad = g == 0 ? 0.035 : g == 1 ? 0.06 : g == 2 ? 0.022 : 0.09;
              vec2 gp = sunPos + axis * f;
              float dd = length((vUv - gp) * vec2(aspect, 1.0));
              vec3 gc = g == 0 ? vec3(0.5, 0.9, 0.6) : g == 1 ? vec3(0.9, 0.6, 0.4) : g == 2 ? vec3(0.6, 0.7, 1.0) : vec3(0.7, 0.55, 0.9);
              c += gc * (smoothstep(rad, rad * 0.6, dd) * 0.035 + smoothstep(rad * 1.2, rad, dd) * smoothstep(rad * 0.8, rad, dd) * 0.03) * vis;
            }
            // veiling glare: the whole image washes slightly when looking into the sun
            float centre = 1.0 - smoothstep(0.0, 0.7, length((sunPos - 0.5) * vec2(aspect, 1.0)));
            c = mix(c, sunTint, 0.06 * vis * centre);
          }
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
    const gradePass = new ShaderPass({ ...GradeShader, defines: { TAPS: quality === 'high' ? 6 : 3, SHAFTS: quality === 'high' ? 24 : 12 } });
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
      // sun: screen position (uv), visibility 0..1 (0 = behind the camera / off screen / no sun), tint
      setHeat(amount, horizonY) { u.heat.value = amount; u.horizon.value = horizonY; },
      setSun(x, y, vis, tint) {
        u.sunPos.value.set(x, y); u.sunVis.value = vis;
        if (tint) u.sunTint.value.set(tint.r, tint.g, tint.b);
      },
      update(dt, speedFactor, flash) {
        u.time.value = (u.time.value + dt) % 100;
        u.speed.value = speedFactor;
        u.flash.value = flash;
      },
      setSize(w, h, dpr) { composer.setPixelRatio(dpr); composer.setSize(w, h); u.aspect.value = w / Math.max(1, h); },
      render(dt) { composer.render(dt); },
      dispose() { composer.dispose(); rt.dispose(); },
    };
  } catch (e) {
    console.warn('post-processing disabled:', e && e.message);
    return null;
  }
}
