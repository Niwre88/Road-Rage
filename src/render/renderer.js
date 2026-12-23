// Three.js scene management: builds the world for a race and mirrors the race state every frame.
import * as THREE from 'three';
import { createSky, createMountains } from './sky.js';
import { createTerrainModel, buildRoad } from './road.js';
import { buildScenery } from './scenery.js';
import { createBikeModel, weaponGeometries } from './bikeModel.js';
import { createCarModel, updateCarFx } from './carModel.js';
import { themeOf, weatherTheme } from './themes.js';
import { createSkidMarks, createSpectators, createBirds, createTumbleweeds } from './details.js';
import { createSnow, createRain, createSplashes, createStreetLamps, addVehicleGlows, createLightning } from './weatherFx.js';
import { createPost } from './post.js';
import { wind } from './vegetation.js';

const VIEW_RANGE = 420;

export function createRenderer(canvas, device) {
  const quality = device.quality;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = quality !== 'low';
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const maxDpr = quality === 'high' ? 2 : quality === 'medium' ? 1.6 : 1;
  let resScale = 1;
  const camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 5000);
  let scene = null, world = null, post = null, onLightning = null;

  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr) * resScale);
    renderer.setSize(w, h, false);
    if (post) post.setSize(w, h, renderer.getPixelRatio());
    camera.aspect = w / h;
    // keep a wide enough horizontal view in portrait
    camera.userData.baseFov = camera.aspect < 1 ? 80 : 62;
    camera.updateProjectionMatrix();
  }

  let pending = null;   // a scene still being built
  function disposeScene(sc) {
    sc.traverse((o) => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
        if (m.userData.shared) return;
        for (const k of ['map', 'normalMap', 'roughnessMap', 'alphaMap']) if (m[k] && !m[k].userData.shared) m[k].dispose();
        m.dispose();
      });
    });
    if (sc.userData.envRT) sc.userData.envRT.dispose();
  }
  function disposeWorld() {
    if (!scene) return;
    disposeScene(scene);
    scene = null; world = null;
  }

  // Builds the world in stages and yields between them so a loading bar can paint (phones take a while).
  let buildId = 0;
  const nextFrame = () => new Promise((res) => {
    let done = false;
    const go = () => { if (!done) { done = true; res(); } };
    requestAnimationFrame(() => setTimeout(go, 0));
    setTimeout(go, 120);   // hidden tabs get no animation frames
  });
  async function setRace(race, onProgress = () => {}) {
    const id = ++buildId;
    const step = async (p, label) => {
      onProgress(p, label);
      await nextFrame();
      if (id !== buildId) throw new Error('superseded');
    };
    if (pending) { disposeScene(pending); pending = null; }
    disposeWorld();
    await step(0.04, 'Himmel');
    const theme = weatherTheme(themeOf(race.trackDef.theme), race.weather || 'clear');
    const ns = new THREE.Scene();
    pending = ns;
    ns.fog = new THREE.Fog(theme.fog, theme.fogNear, theme.fogFar);
    ns.background = new THREE.Color(theme.fog);

    const sky = createSky(theme, quality);
    // environment map from the sky, for glossy paint and chrome
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envSky = createSky(theme, 'low');
    envScene.add(envSky.mesh);
    const groundDisk = new THREE.Mesh(new THREE.CircleGeometry(3000, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: theme.far }));
    groundDisk.position.y = -20;
    envScene.add(groundDisk);
    const envRT = pmrem.fromScene(envScene, 0.02);
    ns.environment = envRT.texture;
    ns.userData.envRT = envRT;
    ns.environmentIntensity = 0.55;
    pmrem.dispose();

    ns.add(sky.mesh);
    const mountains = createMountains(theme, race.trackDef.seed, quality);
    ns.add(mountains);

    const hemi = new THREE.HemisphereLight(theme.hemi[0], theme.hemi[1], theme.hemi[2]);
    ns.add(hemi);
    const sun = new THREE.DirectionalLight(theme.sun.color, theme.sun.intensity);
    sun.castShadow = quality !== 'low';
    const sm = quality === 'high' ? 2048 : 1024;
    sun.shadow.mapSize.set(sm, sm);
    const sc = sun.shadow.camera;
    sc.left = -38; sc.right = 38; sc.top = 38; sc.bottom = -38; sc.near = 1; sc.far = 500;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.04;
    ns.add(sun, sun.target);

    const seed = race.trackDef.seed;
    await step(0.14, 'Gelände');
    const terrain = createTerrainModel(race.track, theme, seed, quality);
    if (import.meta.env && import.meta.env.DEV) window.__terrain = terrain;
    await step(0.26, 'Asphalt');
    const road = buildRoad(race.track, theme, terrain, renderer, quality);
    ns.add(road.group);
    await step(0.5, 'Bäume & Häuser');
    const scenery = buildScenery(race.track, theme, terrain, race.roadside, renderer, quality, race.finishS);
    ns.add(scenery.group);
    // at night unlit signs/banners would glow: make them lit (retro-reflective: bright in headlights)
    if (theme.night) {
      const swap = new Map();
      scenery.group.traverse((o) => {
        if (!o.isMesh) return;
        const conv = (m) => {
          if (!m || !m.isMeshBasicMaterial || !m.map || m.toneMapped === false) return m;
          if (!swap.has(m)) swap.set(m, new THREE.MeshStandardMaterial({ map: m.map, roughness: 0.35, metalness: 0.2, side: m.side, envMapIntensity: 0.2 }));
          return swap.get(m);
        };
        o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
      });
    }
    const details = { skid: createSkidMarks(race.track, quality, !!theme.wet), crowd: createSpectators(race.track, terrain, race.finishS, quality, seed, theme.night, !!theme.snow) };
    ns.add(details.skid.mesh, details.crowd.group);
    if (theme.mesas && !theme.wet) { details.weeds = createTumbleweeds(race.track, terrain, quality === 'low' ? 2 : 4, seed); ns.add(details.weeds.group); }
    if (!theme.night && !theme.wet && !theme.fogDense && !theme.snowfall && quality !== 'low') { details.birds = createBirds(quality === 'high' ? 22 : 12, seed); ns.add(details.birds.mesh); }
    // weather / night
    const fx = { rain: null, splashes: null, lamps: null, spot: null, lightning: null, flash: 0, theme };
    if (theme.wet) {
      fx.rain = createRain(quality, race.weather === 'storm', theme.night);
      fx.splashes = createSplashes(race.track, quality);
      ns.add(fx.rain.mesh, fx.splashes.mesh);
    }
    if (theme.snowfall) {
      fx.snow = createSnow(quality, theme.snowfall, theme.night);
      ns.add(fx.snow.mesh);
    }
    if (theme.night) {
      fx.lamps = createStreetLamps(race.track, race.finishS, quality, seed, terrain, !!theme.city);
      ns.add(fx.lamps.group);
      // the followed rider's headlight
      fx.spot = new THREE.SpotLight(0xfff1dc, 26, 110, 0.42, 0.55, 0.5);   // slow falloff: riders right in front are not burnt out
      ns.add(fx.spot, fx.spot.target);
    }
    else if (theme.city) {
      fx.lamps = createStreetLamps(race.track, race.finishS, quality, seed, terrain, true, false);
      ns.add(fx.lamps.group);
    }
    if (race.weather === 'storm') fx.lightning = createLightning((a) => { if (onLightning) onLightning(a); });
    await step(0.74, 'Motorräder');

    // riders
    const bikes = new Map();
    for (const r of race.riders) bikes.set(r, makeBike(r, theme.night));
    const pickups = createPickups(ns, race);
    const nworld = { race, pickups, theme, sky, mountains, sun, hemi, road, terrain, scenery, bikes, cars: new Map(), cops: new Map(), envRT, camState: null, particles: createParticles(ns, theme), shake: 0, fx, details };
    ns.add(...[...bikes.values()].map((b) => b.root));
    await step(0.84, 'Shader');
    // compile every program up front (in parallel where the driver allows it) so the first seconds don't stutter
    try { await renderer.compileAsync(ns, camera); } catch (e) { /* best effort */ }
    if (id !== buildId) throw new Error('superseded');
    pending = null;
    scene = ns; world = nworld;
    if (!post) post = createPost(renderer, ns, camera, quality);
    else post.setScene(ns, camera);
    if (post) post.setGrade(theme.grade || {});
    renderer.toneMappingExposure = theme.exposure || 1.0;
    resize();
    onProgress(1, 'Los');
  }

  function makeBike(r, night = false) {
    const b = makeBikeModel(r);
    if (night) {
      addVehicleGlows(b.bike, { head: [b.headPos], tail: [b.tailPos], headSize: 0.75, tailSize: 0.42 });
      if (!r.isPlayer) addVehicleGlows(b.root, { beam: [-1.0, 16, 6, 0.32] });
    }
    return b;
  }
  function makeBikeModel(r) {
    const helmet = r.isPlayer ? 0xffd23f : new THREE.Color(r.color).offsetHSL(0.08, 0, 0.12).getHex();
    return createBikeModel({ color: r.isPlayer && r.paint != null ? r.paint : r.isPlayer || r.isCop ? r.bike.color : new THREE.Color(r.color).offsetHSL(0, 0, -0.05).getHex(), accent: r.isPlayer ? r.bike.accent : 0xf2f2f2, riderColor: r.isCop ? 0x1d3c8f : r.color, helmetColor: r.isCop ? 0xf4f4f4 : helmet, quality, isCop: !!r.isCop, number: (r.id % 99) || 1, kind: r.isCop ? 'sport' : (r.bike && r.bike.cls === 'Einsteiger') || (!r.isPlayer && !r.human && r.id % 3 === 1) ? 'naked' : r.bike && r.bike.cls === 'Superbike' ? 'super' : 'sport' });
  }

  const w = {}, smp = {};
  // just back on the bike after a crash: blinks while nobody can hit them
  const blinkOff = (r) => r.state === 'ride' && r.safeT > 0 && (r.safeT * 7) % 1 < 0.38;
  function placeOnTrack(obj, track, s, x, yawExtra = 0, air = 0) {
    track.toWorld(s, x, w);
    track.sample(s, smp);
    obj.position.set(w.x, smp.y + air, w.z);
    obj.rotation.order = 'YXZ';
    obj.rotation.set(smp.pitch, -smp.heading - yawExtra, 0);
  }

  // Head yaw (bike-local, + = left) towards the closest rider within striking-ish distance, or null.
  function lookAt(r, race) {
    let best = null, bd = 64;
    const consider = (o) => {
      if (o === r || o.state === 'crash') return;
      const ds = o.s - r.s, dx = o.x - r.x;
      const d = ds * ds + dx * dx * 4;
      if (d < bd && ds > -6) { bd = d; best = Math.atan2(-dx, Math.max(0.3, ds)); }
    };
    for (const o of race.riders) consider(o);
    for (const o of race.police) consider(o);
    return best === null ? null : best - (r.yaw || 0);
  }

  const FAR_LOD = (quality === 'high' ? 26 : 16) ** 2;   // beyond this distance riders use the simple model
  const projV = new THREE.Vector3();
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), tmpV = new THREE.Vector3();
  function sync(race, dt, view = 'chase', focus = null) {
    if (!world || world.race !== race) return;
    const track = race.track;
    const p = focus || race.player;
    world.player = p;
    const cockpit = view === 'cockpit';
    // bikes
    for (const r of race.riders) {
      const b = world.bikes.get(r);
      const visible = Math.abs(r.s - p.s) < VIEW_RANGE;
      b.root.visible = visible && !blinkOff(r);
      if (!visible) continue;
      placeOnTrack(b.root, track, r.s, r.x, r.state === 'crash' ? 0 : r.yaw, r.air);
      b.update(r, dt, { cockpit: cockpit && r.isPlayer, look: lookAt(r, race) });
      b.setFar(r !== p && b.root.position.distanceToSquared(camera.position) > FAR_LOD);
    }
    // police (dynamic)
    const seenCops = new Set();
    for (const c of race.police) {
      seenCops.add(c);
      let b = world.cops.get(c);
      if (!b) { b = makeBike(c, world.theme.night); world.cops.set(c, b); scene.add(b.root); }
      placeOnTrack(b.root, track, c.s, c.x, c.state === 'crash' ? 0 : c.yaw, c.air);
      b.root.visible = !blinkOff(c);
      b.update(c, dt, { look: lookAt(c, race) });
      b.setFar(b.root.position.distanceToSquared(camera.position) > FAR_LOD);
    }
    for (const [c, b] of world.cops) if (!seenCops.has(c)) { scene.remove(b.root); b.dispose(); world.cops.delete(c); }
    // cars
    if (race.traffic) {
      const seen = new Set();
      for (const c of race.traffic.cars) {
        seen.add(c.id);
        let m = world.cars.get(c.id);
        if (!m) { m = createCarModel(c.kind, c.color); if (world.theme.night) carGlows(m); world.cars.set(c.id, m); scene.add(m); }
        placeOnTrack(m, track, c.s, c.x, c.yaw ?? (c.dir < 0 ? Math.PI : 0));
        m.visible = Math.abs(c.s - p.s) < VIEW_RANGE + 200;
        if (m.visible) {
          const br = c.braking || c.brakeT > 0;
          m.userData.update(dt, c.speed, br, m.position.distanceToSquared(camera.position) > FAR_LOD * 1.6);
          if (m.userData.tailGlows) for (const g of m.userData.tailGlows) g.scale.setScalar(br ? 1.25 : 0.7);
        }
      }
      for (const [id, m] of world.cars) if (!seen.has(id)) { scene.remove(m); world.cars.delete(id); }
    }

    // camera
    const fovBoost = Math.min(1, p.speed / 75) * 12;
    camera.fov += ((camera.userData.baseFov || 62) + (cockpit ? 6 : 0) + fovBoost - camera.fov) * Math.min(1, dt * 3);
    camera.near = cockpit ? 0.05 : 0.1;
    camera.updateProjectionMatrix();
    const cs = world.camState || (world.camState = { x: p.x, s: p.s, y: 0, roll: 0, air: 0 });
    cs.x += (p.x - cs.x) * Math.min(1, dt * (cockpit ? 20 : 5));
    cs.air += ((p.air || 0) * (cockpit ? 1 : 0.55) - cs.air) * Math.min(1, dt * (cockpit ? 25 : 9));
    cs.roll += ((cockpit ? -p.lean * 0.55 : -p.lean * 0.04) - cs.roll) * Math.min(1, dt * 6);
    if (view === 'replay') {
      replayCamera(p, dt, track);
    } else if (cockpit && p.state !== 'crash') {
      track.toWorld(p.s - 0.2, cs.x, w);
      track.sample(p.s, smp);
      camPos.set(w.x, smp.y + 1.55 + cs.air, w.z);
      track.toWorld(p.s + 30, cs.x * 0.9 + p.vx * 1.2, w);
      camLook.set(w.x, track.sample(p.s + 30, smp).y + 1.0, w.z);
    } else {
      const back = 4.7 + Math.min(1.2, p.speed / 50);
      track.toWorld(p.s - back, cs.x * 0.88, w);
      const gy = track.sample(p.s - back, smp).y;
      const py = track.sample(p.s, smp).y;
      camPos.set(w.x, Math.max(gy, py) + 1.95 + cs.air, w.z);
      track.toWorld(p.s + 10, cs.x * 0.95, w);
      camLook.set(w.x, track.sample(p.s + 10, smp).y + 1.0, w.z);
    }
    if (view === 'replay') {
      camera.position.copy(camPos);
      camera.up.set(0, 1, 0);
      camera.lookAt(camLook);
      camera.fov = world.rc.fov;
      camera.updateProjectionMatrix();
    } else {
    // shake on hits / off-road
    world.shake = Math.max(0, world.shake - dt * 2.5);
    const sh = world.shake * 0.25 + (p.offroad ? 0.04 * Math.min(1, p.speed / 20) : 0);
    if (sh > 0) camPos.add(tmpV.set((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh));
    camera.position.copy(camPos);
    camera.up.set(0, 1, 0);
    camera.lookAt(camLook);
    camera.rotateZ(cs.roll);
    }

    // follow sky, mountains, ground plates, sun
    world.sky.mesh.position.copy(camera.position);
    world.sky.material.uniforms.time.value += dt;
    world.mountains.position.set(camera.position.x, world.terrain.minY - 5, camera.position.z);
    world.road.ground.position.x = camera.position.x; world.road.ground.position.z = camera.position.z;
    if (world.road.water) { world.road.water.position.x = camera.position.x; world.road.water.position.z = camera.position.z; }
    world.road.update(dt, camera.position);
    world.scenery.update(p.s);
    wind.value += dt;
    track.toWorld(p.s + 12, p.x, w);
    const sy = track.sample(p.s, smp).y;
    world.sun.target.position.set(w.x, sy, w.z);
    world.sun.position.set(w.x + world.sky.sunDir.x * 200, sy + world.sky.sunDir.y * 200, w.z + world.sky.sunDir.z * 200);
    world.particles.update(dt, race, track, camera);
    world.pickups.update(dt, p, track);
    updateCarFx(performance.now() / 1000);
    syncWeather(dt, p, track);
    if (world.ghost) syncGhost(race, dt, p, track);
    world.details.skid.update(race, p.s);
    world.details.crowd.update(dt, p.s);
    if (world.details.birds) world.details.birds.update(dt, camera);
    if (world.details.weeds) world.details.weeds.update(dt, p.s);
  }

  // Replay director: trackside TV cameras, helicopter, low front shots and the chase cam, cut every few seconds.
  const KINDS = ['tv', 'heli', 'low', 'tv', 'chase', 'side'];
  const rv = new THREE.Vector3();
  function replayCamera(p, dt, track) {
    const rc = world.rc || (world.rc = { kind: 'tv', t: 0, dur: 0, n: 0, anchorS: 0, side: 1, h: 2, fov: 50, pos: new THREE.Vector3(), init: false });
    rc.t += dt;
    const hw = track.halfWidth;
    const subjectPast = rc.kind === 'tv' && p.s > rc.anchorS + 10;
    if (world.rcCut || rc.t > rc.dur || subjectPast) {
      world.rcCut = false;
      rc.n++;
      rc.kind = KINDS[(rc.n * 7 + Math.floor(Math.random() * 2)) % KINDS.length];
      rc.t = 0; rc.dur = 2.2 + Math.random() * 1.4;
      rc.side = Math.random() < 0.5 ? -1 : 1;
      rc.anchorS = p.s + Math.max(8, p.speed * 1.1) + Math.random() * 10;
      rc.h = 1.4 + Math.random() * 2.6;
      rc.init = false;
    }
    track.toWorld(p.s, p.x, w);
    const py = track.sample(p.s, smp).y + (p.air || 0);
    camLook.set(w.x, py + 0.9, w.z);
    if (rc.kind === 'tv') {
      track.toWorld(rc.anchorS, rc.side * (hw + 5.5), w);
      rv.set(w.x, track.heightAt(rc.anchorS) + rc.h, w.z);
      // zoom so the bike stays about the same size on screen
      const d = rv.distanceTo(camLook);
      rc.fov += (Math.max(14, Math.min(60, 900 / Math.max(6, d))) - rc.fov) * Math.min(1, dt * 4);
    } else if (rc.kind === 'heli') {
      track.toWorld(p.s - 11, p.x + rc.side * 7, w);
      rv.set(w.x, py + 8, w.z);
      rc.fov = 48;
    } else if (rc.kind === 'low') {
      track.toWorld(p.s + 4.2, p.x + rc.side * 1.4, w);
      rv.set(w.x, track.heightAt(p.s + 4.2) + 0.42, w.z);
      camLook.y -= 0.25;
      rc.fov = 62;
    } else if (rc.kind === 'side') {
      track.toWorld(p.s + 1.5, p.x + rc.side * 4.2, w);
      rv.set(w.x, py + 1.1, w.z);
      rc.fov = 58;
    } else {
      track.toWorld(p.s - 5.5, p.x * 0.9, w);
      rv.set(w.x, py + 2.1, w.z);
      track.toWorld(p.s + 10, p.x, w);
      camLook.set(w.x, track.sample(p.s + 10, smp).y + 1.0, w.z);
      rc.fov = 64;
    }
    if (!rc.init || rc.kind === 'tv') { rc.pos.copy(rv); rc.init = true; }
    else rc.pos.lerp(rv, Math.min(1, dt * 8));
    camPos.copy(rc.pos);
  }

  // Glow sprites + road beam for a car at night (positions from the light geometry's bounds).
  function carGlows(m) {
    const { head, tail } = m.userData.lights;
    head.geometry.computeBoundingBox(); tail.geometry.computeBoundingBox();
    const hb = head.geometry.boundingBox, tb = tail.geometry.boundingBox;
    const hy = (hb.min.y + hb.max.y) / 2, ty = (tb.min.y + tb.max.y) / 2;
    const hx = hb.max.x - 0.14, tx = tb.max.x - 0.13;
    addVehicleGlows(m, { head: [[-hx, hy, hb.min.z - 0.05], [hx, hy, hb.min.z - 0.05]], headSize: 0.7, headStrength: 1.6, beam: [hb.min.z, 26, 9, 0.2] });
    const tg = addVehicleGlows(m, { tail: [[-tx, ty, tb.max.z + 0.05], [tx, ty, tb.max.z + 0.05]], tailSize: 0.7 });
    m.userData.tailGlows = tg;
  }

  function syncGhost(race, dt, p, track) {
    const { b, g, r } = world.ghost;
    const n = g.d.length / 4;
    const f = Math.max(0, race.time * g.hz);
    const i = Math.min(n - 1, Math.floor(f)), j = Math.min(n - 1, i + 1), k = f - Math.floor(f);
    const v = (o) => g.d[i * 4 + o] + (g.d[j * 4 + o] - g.d[i * 4 + o]) * k;
    r.s = race.countdown > 0 ? g.d[0] : v(0); r.x = v(1); r.lean = v(2); r.speed = race.countdown > 0 ? 0 : v(3);
    const done = i >= n - 1;
    b.root.visible = !done && Math.abs(r.s - p.s) < 250 && !(Math.abs(r.s - p.s) < 2.5 && Math.abs(r.x - p.x) < 0.8);
    if (!b.root.visible) return;
    placeOnTrack(b.root, track, r.s, r.x, 0);
    b.update(r, dt, {});
  }

  const spotV = new THREE.Vector3();
  function syncWeather(dt, p, track) {
    const fx = world.fx;
    fx.flash = fx.lightning ? fx.lightning.update(dt) : 0;
    if (fx.rain) fx.rain.update(dt, camera, fx.flash);
    if (fx.snow) fx.snow.update(dt, camera, renderer.domElement.height);
    if (fx.splashes) fx.splashes.update(dt, p.s, renderer.domElement.height);
    if (fx.lamps) fx.lamps.update(p.s);
    if (fx.spot) {
      const b = world.bikes.get(p) || world.cops.get(p);
      if (b && p.state !== 'crash') {
        b.bike.updateWorldMatrix(true, false);
        fx.spot.position.copy(spotV.set(0, 0.95, -0.9).applyMatrix4(b.bike.matrixWorld));
        fx.spot.target.position.copy(spotV.set(0, 0.0, -26).applyMatrix4(b.root.matrixWorld));
        fx.spot.intensity = 26;
      } else fx.spot.intensity = 0;
    }
    // lightning brightens sky, ambient and the rain
    world.sky.material.uniforms.flash.value = fx.flash;
    world.hemi.intensity = fx.theme.hemi[2] * (1 + fx.flash * 6);
  }

  // dynamic resolution
  let frameAvg = 16, adjustT = 0;
  const sunV = new THREE.Vector3(), sunTint = new THREE.Color();
  function render(dt = 1 / 60) {
    if (!scene) return;
    if (post) {
      const p = world.player;
      post.update(dt, p ? Math.max(0, (p.speed - 30) / 45) : 0, p && p.hitFlash > 0 ? p.hitFlash * 1.2 : 0);
      // sun shafts + lens ghosts when the sun is on screen
      const th = world.theme;
      if (th && world.sky && th.sunDisk > 0 && !th.night && !th.fogDense) {
        sunV.copy(world.sky.sunDir).multiplyScalar(1000).add(camera.position).project(camera);
        const edge = Math.max(Math.abs(sunV.x), Math.abs(sunV.y));
        const vis = sunV.z < 1 ? (1 - Math.min(1, Math.max(0, (edge - 1.0) / 0.35))) * Math.min(1, th.sunDisk) * (th.wet ? 0.3 : 1) : 0;
        post.setSun(sunV.x * 0.5 + 0.5, sunV.y * 0.5 + 0.5, vis, sunTint.set(th.sun.color));
      } else post.setSun(0.5, 0.5, 0);
      // heat shimmer over the desert road on clear days
      if (th && th.mesas && !th.night && !th.wet && !th.fogDense) {
        camera.getWorldDirection(sunV); sunV.y = 0; sunV.normalize().multiplyScalar(2000).add(camera.position).project(camera);
        post.setHeat(0.9, sunV.y * 0.5 + 0.5);
      } else post.setHeat(0, 0.5);
      post.render(dt);
    } else renderer.render(scene, camera);
    frameAvg += (dt * 1000 - frameAvg) * 0.05;
    adjustT += dt;
    if (adjustT > 1.5 && !device.fixedRes) {
      adjustT = 0;
      if (frameAvg > 22 && resScale > 0.55) { resScale = Math.max(0.55, resScale - 0.1); resize(); }
      else if (frameAvg < 15 && resScale < 1) { resScale = Math.min(1, resScale + 0.05); resize(); }
    }
  }

  // Studio shot of a bike for the garage cards, rendered once per livery with the game's own renderer and
  // cached as an image (no rider, three-quarter front view, soft key + rim light on a dark backdrop).
  const thumbs = new Map();
  function bikeThumb(color, accent, kind = 'sport') {
    const key = color + ':' + accent + ':' + kind;
    if (thumbs.has(key)) return thumbs.get(key);
    const W = 420, H = 150;
    const sc = new THREE.Scene();
    const m = createBikeModel({ color, accent, riderColor: 0x222222, helmetColor: 0x222222, quality: 'high', number: 0, kind });
    m.update({ speed: 0.5, lean: 0, wobble: 0, punchT: 0, punchSide: 0, state: 'ride', hitFlash: 0 }, 1 / 60, {});
    m.rider.visible = false;
    m.root.rotation.y = -1.95;
    sc.add(m.root);
    sc.add(new THREE.HemisphereLight(0xcfe0ff, 0x302820, 1.4));
    const key1 = new THREE.DirectionalLight(0xfff2e0, 3.2); key1.position.set(3, 4, 3); sc.add(key1);
    const rim = new THREE.DirectionalLight(0x9fc4ff, 2.4); rim.position.set(-3, 2, -4); sc.add(rim);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.5, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45 }));
    floor.scale.set(1.1, 1, 0.5); floor.position.y = 0.002; sc.add(floor);
    const cam = new THREE.PerspectiveCamera(22, W / H, 0.1, 50);
    cam.position.set(0, 1.0, 4.7); cam.lookAt(0, 0.66, 0);
    const rt = new THREE.WebGLRenderTarget(W * 2, H * 2, { samples: 4, type: THREE.UnsignedByteType });
    const prevT = renderer.getRenderTarget(), prevC = renderer.getClearColor(new THREE.Color()), prevA = renderer.getClearAlpha();
    let url = '';
    try {
      renderer.setRenderTarget(rt);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.render(sc, cam);
      const px = new Uint8Array(W * 2 * H * 2 * 4);
      renderer.readRenderTargetPixels(rt, 0, 0, W * 2, H * 2, px);
      const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2;
      const ctx = cv.getContext('2d'), img = ctx.createImageData(W * 2, H * 2);
      // render targets get neither tone mapping nor the sRGB transfer: apply a soft shoulder + sRGB curve here
      const lut = new Uint8Array(256);
      for (let i = 0; i < 256; i++) { const v = i / 255, t = v * 1.15 / (1 + v * 0.35); lut[i] = Math.round(255 * Math.min(1, t <= 0.0031308 ? t * 12.92 : 1.055 * Math.pow(t, 1 / 2.4) - 0.055)); }
      for (let y = 0; y < H * 2; y++) {
        const src = (H * 2 - 1 - y) * W * 8, dst = y * W * 8;   // flip rows
        for (let i = 0; i < W * 8; i += 4) {
          const al = px[src + i + 3];
          img.data[dst + i] = lut[px[src + i]]; img.data[dst + i + 1] = lut[px[src + i + 1]]; img.data[dst + i + 2] = lut[px[src + i + 2]]; img.data[dst + i + 3] = al;
        }
      }
      ctx.putImageData(img, 0, 0);
      url = cv.toDataURL('image/png');
    } catch { url = ''; }
    renderer.setRenderTarget(prevT);
    renderer.setClearColor(prevC, prevA);
    rt.dispose(); m.dispose(); floor.geometry.dispose(); floor.material.dispose();
    thumbs.set(key, url);
    return url;
  }

  return {
    renderer, camera, setRace, sync, render, resize, quality, bikeThumb,
    get scene() { return scene; },
    get perf() { return { frameAvg, resScale }; },
    set onLightning(fn) { onLightning = fn; },
    // A see-through copy of the player's best run on this track (ghost = { hz, d: [s, x, lean, speed, ...] }).
    setGhost(g) {
      if (!world) return;
      const b = createBikeModel({ color: 0x9fd8ff, accent: 0xffffff, riderColor: 0x9fd8ff, helmetColor: 0xffffff, quality: 'low', number: 0 });
      b.root.traverse((o) => {
        if (!o.isMesh) return;
        const mats = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => {
          const c = m.clone();
          c.userData = {};
          c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey;   // keeps the mask colours
          c.transparent = true; c.opacity = 0.32; c.depthWrite = false;
          if (c.emissive) { c.emissive.set(0x3a8cff); c.emissiveIntensity = 0.6; }
          return c;
        });
        o.material = Array.isArray(o.material) ? mats : mats[0];
        o.castShadow = false;
        o.renderOrder = 3;
      });
      scene.add(b.root);
      world.ghost = { b, g, r: { state: 'ride', speed: 0, lean: 0, yaw: 0, punchT: 0, kickT: 0, weapon: null, boost: false, hitFlash: 0, wobble: 0 } };
    },
    // screen position above a rider's head (for speech bubbles), or null when off screen
    project(r) {
      if (!world) return null;
      const b = world.bikes.get(r) || world.cops.get(r);
      if (!b || !b.root.visible) return null;
      projV.set(0, 2.15, 0);
      b.root.localToWorld(projV);
      const dist = projV.distanceTo(camera.position);
      projV.project(camera);
      if (projV.z > 1 || Math.abs(projV.x) > 1.1 || Math.abs(projV.y) > 1.1 || dist > 90) return null;
      return { x: (projV.x * 0.5 + 0.5) * canvas.clientWidth, y: (-projV.y * 0.5 + 0.5) * canvas.clientHeight, scale: 14 / Math.max(6, dist) };
    },
    shake(v) { if (world) world.shake = Math.max(world.shake, v); },
    replayCut() { if (world) world.rcCut = true; },
    replayEnd() { if (world) { world.rc = null; world.camState = null; } },
    puff(kind, race, rider) { if (world) world.particles.emit(kind, race.track, rider); },
    dispose() { disposeWorld(); if (post) { post.dispose(); post = null; } },
  };
}

// Roadside pickups: a slowly spinning weapon or nitro can over a glowing ring.
function createPickups(scene, race) {
  const wg = weaponGeometries();
  const weaponMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.4, emissive: 0x332200, emissiveIntensity: 0.6 });
  const canGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.42, 18);
  const capGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.08, 12).translate(0, 0.25, 0);
  const canMat = new THREE.MeshStandardMaterial({ color: 0x1e6fff, roughness: 0.25, metalness: 0.6, emissive: 0x0a3a9a, emissiveIntensity: 0.8 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.3, metalness: 0.9 });
  const ringGeo = new THREE.RingGeometry(0.42, 0.62, 32).rotateX(-Math.PI / 2);
  const ringMat = (c) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.15), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });   // kept under the bloom threshold: no fuzzy blobs from afar
  const ringW = ringMat(0xffb020), ringN = ringMat(0x30a0ff);
  const w = {}, smp = {};
  const items = race.pickups.map((pk) => {
    const g = new THREE.Group();
    const spin = new THREE.Group();
    if (pk.kind === 'nitro') { spin.add(new THREE.Mesh(canGeo, canMat), new THREE.Mesh(capGeo, capMat)); spin.position.y = 0.75; }
    else { const m = new THREE.Mesh(wg[pk.kind], weaponMat); m.rotation.z = 0.5; m.position.y = 0.35; spin.add(m); spin.position.y = 0.95; }
    spin.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const ring = new THREE.Mesh(ringGeo, pk.kind === 'nitro' ? ringN : ringW);
    ring.position.y = 0.04;
    g.add(spin, ring);
    race.track.toWorld(pk.s, pk.x, w);
    race.track.sample(pk.s, smp);
    g.position.set(w.x, race.track.heightAt(pk.s), w.z);
    g.rotation.y = -smp.heading;
    scene.add(g);
    return { pk, g, spin, ring };
  });
  let t = 0;
  return {
    update(dt, p) {
      t += dt;
      for (const it of items) {
        const near = Math.abs(it.pk.s - p.s) < 380;
        it.g.visible = near && it.pk.takenT <= 0;
        if (!it.g.visible) continue;
        it.spin.rotation.y = t * 2.2 + it.pk.i;
        it.spin.position.y += (0.85 + Math.sin(t * 2.5 + it.pk.i) * 0.08 + (it.pk.kind === 'nitro' ? -0.1 : 0.1) - it.spin.position.y) * 0.2;
        it.ring.scale.setScalar(1 + Math.sin(t * 4 + it.pk.i) * 0.08);
      }
    },
  };
}

// Small pooled sprite particles: dust (off-road), smoke (crash), sparks (rail).
function createParticles(scene, theme = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  const pool = [];
  for (let i = 0; i < (theme.wet ? 170 : 90); i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    m.visible = false;
    scene.add(m);
    pool.push({ m, life: 0, max: 1, vx: 0, vy: 0, vz: 0, grow: 1 });
  }
  let idx = 0;
  const w = {};
  function spawn(x, y, z, color, size, life, vx, vy, vz, grow, glow = false, alpha = 0.7) {
    const p = pool[idx = (idx + 1) % pool.length];
    p.m.position.set(x, y, z);
    p.m.material.color.set(color);
    if (glow) p.m.material.color.multiplyScalar(3);
    else if (theme.night) p.m.material.color.multiplyScalar(0.3);
    p.m.material.blending = glow ? THREE.AdditiveBlending : THREE.NormalBlending;
    p.m.material.toneMapped = !glow;
    p.m.scale.setScalar(size);
    p.m.visible = true;
    Object.assign(p, { life, max: life, vx, vy, vz, grow, size, alpha });
  }
  let acc = 0;
  const sprayCol = theme.night ? 0x4a5462 : 0xc9d1da;
  const dustCol = theme.night ? 0x5a5144 : 0xc8b496;
  return {
    emit(kind, track, r) {
      track.toWorld(r.s, r.x, w);
      const y = track.sample(r.s).y;
      if (kind === 'crash') for (let i = 0; i < 12; i++) spawn(w.x + (Math.random() - 0.5), y + 0.4, w.z + (Math.random() - 0.5), 0xb8aa98, 1.2, 1.4, (Math.random() - 0.5) * 3, 1 + Math.random() * 1.5, (Math.random() - 0.5) * 3, 2.2);
      if (kind === 'crash') for (let i = 0; i < 10; i++) spawn(w.x, y + 0.4, w.z, 0xffb040, 0.18, 0.45, (Math.random() - 0.5) * 9, Math.random() * 4, (Math.random() - 0.5) * 9, 0.1, true);
      if (kind === 'spark') for (let i = 0; i < 10; i++) spawn(w.x, y + 0.6, w.z, 0xffb040, 0.16, 0.35, (Math.random() - 0.5) * 7, Math.random() * 3.5, (Math.random() - 0.5) * 7, 0.1, true);
      if (kind === 'land') for (let i = 0; i < 8; i++) spawn(w.x + (Math.random() - 0.5) * 0.5, y + 0.15, w.z + (Math.random() - 0.5) * 0.5, theme.wet ? sprayCol : 0xc4c0b8, 0.5, 0.5, (Math.random() - 0.5) * 3, 0.5 + Math.random(), (Math.random() - 0.5) * 3, 2.2, false, 0.4);
      if (kind === 'hit') for (let i = 0; i < 6; i++) spawn(w.x, y + 1.3, w.z, 0xfff0d0, 0.3, 0.22, (Math.random() - 0.5) * 5, Math.random() * 2.5, (Math.random() - 0.5) * 5, 1.2, true);
    },
    update(dt, race, track, camera) {
      // continuous dust for riders off-road
      acc += dt;
      if (acc > 0.05) {
        acc = 0;
        const focus = race.player;
        if (theme.wet && race.traffic) for (const c of race.traffic.cars) {
          if (c.parked || c.speed < 10 || Math.abs(c.s - focus.s) > 90) continue;
          for (const sx of [-0.75, 0.75]) {
            track.toWorld(c.s - c.dir * 2.1, c.x + sx, w);
            const y = track.sample(c.s).y;
            spawn(w.x, y + 0.3, w.z, sprayCol, 0.7, 0.5, (Math.random() - 0.5) * 1.6, 1.0, (Math.random() - 0.5) * 1.6, 2.4, false, 0.3);
          }
        }
        for (const r of race.riders) {
          if (Math.abs(r.s - focus.s) > 120) continue;
          if (r.state === 'crash') {
            if (r.speed > 5 && !r.offroad && !theme.wet && Math.random() < 0.8) {
              track.toWorld(r.s, r.x, w);
              const y = track.sample(r.s).y;
              for (let i = 0; i < 3; i++) spawn(w.x, y + 0.15, w.z, 0xffa040, 0.11, 0.3 + Math.random() * 0.2, (Math.random() - 0.5) * 4, 0.6 + Math.random() * 2.2, (Math.random() - 0.5) * 4, 0.05, true);
            }
            continue;
          }
          if (r.state !== 'ride' || r.air > 0.12) continue;
          // knee slider on the tarmac in a hard lean: a few sparks off the inside knee
          if (!r.offroad && !theme.wet && Math.abs(r.lean) > 0.6 && r.speed > 20 && Math.random() < 0.55) {
            track.toWorld(r.s - 0.05, r.x + Math.sign(r.lean) * 0.62, w);
            const y = track.sample(r.s).y;
            for (let i = 0; i < 2; i++) spawn(w.x, y + 0.04, w.z, 0xffb050, 0.07, 0.18 + Math.random() * 0.15, (Math.random() - 0.5) * 2.5, 0.4 + Math.random() * 1.2, (Math.random() - 0.5) * 2.5, 0.05, true);
          }
          // tyres sliding wide in a bend: smoke off the rear wheel
          if (r.slide > 0.25 && !r.offroad && !theme.wet) {
            track.toWorld(r.s - 0.7, r.x, w);
            const y = track.sample(r.s).y;
            spawn(w.x, y + 0.2, w.z, 0xd8d8d8, 0.45, 0.6, (Math.random() - 0.5) * 1.4, 0.7, (Math.random() - 0.5) * 1.4, 2.6, false, 0.2 + 0.25 * r.slide);
          }
          if (r.offroad && r.speed > 5) {
            track.toWorld(r.s - 0.8, r.x, w);
            const y = track.sample(r.s).y;
            spawn(w.x, y + 0.3, w.z, theme.wet ? 0x6d6152 : dustCol, 0.9, 0.9, (Math.random() - 0.5) * 1.5, 0.8, (Math.random() - 0.5) * 1.5, 2.5);
          } else if (theme.wet && r.speed > 12) {
            // rooster tail of spray off the rear tyre
            const k = Math.min(1, (r.speed - 12) / 40);
            track.toWorld(r.s - 1.0, r.x + (Math.random() - 0.5) * 0.2, w);
            const y = track.sample(r.s).y;
            if (Math.random() < 0.6) spawn(w.x, y + 0.2, w.z, sprayCol, 0.35 + k * 0.35, 0.45, (Math.random() - 0.5) * 1.0, 0.6 + k * 1.2, (Math.random() - 0.5) * 1.0, 2.4, false, 0.28);
          }
        }
      }
      for (const p of pool) {
        if (p.life <= 0) { if (p.m.visible) p.m.visible = false; continue; }
        p.life -= dt;
        const k = p.life / p.max;
        p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
        if (p.grow < 0.5) p.vy -= 9.8 * dt;
        p.m.scale.setScalar(p.size * (1 + (1 - k) * p.grow));
        p.m.material.opacity = k * p.alpha;
      }
    },
  };
}
