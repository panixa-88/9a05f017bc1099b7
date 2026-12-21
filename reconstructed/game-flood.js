/**
 * The game orchestrator - the flood/water subsystem.
 *
 * The flood block of `game-Bxk5mZlM.js` (deployed 8869+), after the kayak subsystem: the flood zones, the rain/flood
 * tuning constants, the point-to-segment distance helper `nh`, and the flood/rain world class `rh`.
 *
 * The code is the deployed declarations with identifiers renamed; the literals and the branches are copied exactly.
 */
import { ir as Matrix4, Wr as Quaternion, ro as Vector3, jt as Euler, Dt as DynamicDrawUsage, no as Vector2, Ar as Plane, io as Vector4, kr as PerspectiveCamera, mr as MeshStandardMaterial, or as MeshBasicMaterial, j as BufferGeometry, Lt as Float32BufferAttribute, E as Box3, fa as Sphere, ar as Mesh, do as WebGLRenderTarget, Yt as HalfFloatType, Qt as IcosahedronGeometry, sn as InstancedMesh, ya as Sprite, ba as SpriteMaterial, Z as ConeGeometry, U as Color, O as BoxGeometry, tr as MathUtils, Li as Raycaster, L as CanvasTexture, Qi as SRGBColorSpace, jr as PlaneGeometry, qt as Group, wr as Object3D, Ht as Frustum, A as BufferAttribute, pa as SphereGeometry, La as TorusGeometry, B as CircleGeometry, ct as CylinderGeometry, qi as RingGeometry, Nr as PointLight, ja as Texture, Fr as Points, Ir as PointsMaterial, _a as SpotLight } from "../src/js/three.core-Dp-eO7LC.js";
import { X as ShaderChunk, s as THREE } from "../src/js/three.module-DZdNhZSH.js";
import { t as bufferGeometryUtils } from "../src/js/BufferGeometryUtils-CuR3rE1C.js";
import { blockAt as rp, xzDistance as np, pick as G, nodeById as roadNodeById } from "./game-location-helpers.js";
import { spotMarker as vp, bannerCanvas as bp, labelCanvas as xp } from "./game-market-banners.js";
import { KitBuilder } from "./geo.js";
import { a as damage, o as damageTuning, n as damageMaterial, r as damage4 } from "../src/js/damage-7eOSI1eh.js";
import { t as preload } from "../src/js/preload-helper-CRzLMJPS.js";
import { pickFarSpot as fp, pickNearSpot as pp } from "./game-spot-pickers.js";
import { nearestRoadEdgeWhere, wallSpots as _p } from "./game-road-spots.js";
import { i as playVoice, n as pace2, r as PlayerCharacter, t as SPRINT_SPEED } from "./player.js";
import { HAND_RIGHT } from "./character-props.js";
import { floodState, floodsFlag, cityHooks, c as resolveDate, s as isWeekend } from "./bangalore.js";
import { c as roadGraph, t as mapData, o as pLACES, a as parkingSpots, S as nearestOnStrips, w as wrapAngle, m as walk, s as map12, h as map6, p as map11, i as lake } from "./map.js";
import { I as windNormalTexture, L as library11, R as time2, d as library7, f as library8, j as library10, x as library17, w as createLibraryMaterials, b as PART_INDEX, o as hasAsset, t as PROP_NAMES } from "./library.js";
import { PLACE_CONFIGS } from "./city-place-configs.js";
import { Room as City } from "./city-room.js";
import { Batch } from "./batch.js";
import { t as audio, E as audio5, M as audio6, N as audio7, _ as audio11, f as STATIONS, d as audio13, g as audio15, h as audio16, i as audio17, j as audio18, p as audio22 } from "./audio-IUsiQurG.js";
import { KayakActor, KayakController } from "./game-kayak.js";
import { a as quality2, c as qualitySelection, o as quality4, r as quality5, u as isSoftwareRenderer } from "./quality.js";
import { n as Vehicle, o as vehicleLod, s as RagdollManager, u as PhysicsWorld } from "./vehicle.js";
import { i as occluders, r as occluderList, t as inOccluder } from "./occluders.js";
import { n as rig2, t as rig3 } from "./rig.js";
import { n as createArtMaterials, t as art3 } from "./art.js";
import { n as Effects, t as CameraRig } from "./camera.js";
import { t as Weather } from "./weather.js";
import { StreakField } from "./game-streaks.js";
import { freezeStatic } from "./game-static-patch.js";
import { createCityModule } from "./city.js";
import { n as fieldMaterial, r as TrafficRiders, t as WantedArrest } from "./police.js";
import { c as makeBlockers, y as propAt, u as surfaceAt, w as boxAt, x as setDressing, _ as placeable, l as isFree, C as freeSpot, state as queryState } from "./query.js";
import { x as routePath, i as hud9, a as hud4, S as hud3, C as hud2, b as hud5, d as hud7, f as hud8, m as hud11, n as hud12, p as hud14, r as hud15, u as hud17, l as hud10, y as hud20, t as Hud } from "../src/js/hud-UnwZESeu.js";
import { a as character2, c as character3, d as createProp, l as createCharacter, p as isCharacter, s as character12, t as character13, u as createCoatCharacter } from "../src/js/character-Da2-KKut.js";
import { g as softenCharacterMaterials, P as idCard } from "../src/js/npc-DYTDxfWo.js";
import { A as menus, N as menus7, C as menus2, S as menus10, h as menus19, _ as menus12, d as menus16, n as menus25, u as menus31, p as menus27, k as menus22, x as menus34, O as menus8, b as menus14, F as menus5, P as menus9, y as menus35, w as menus33, KANNADA_PHRASES, T as menus11, M as menus6, j as menus21, s as menus29, r as menus28, g as menus18, l as menus23, m as menus24, E as menus4, f as menus17, t as menus30, a as titleScreen, c as installQuality } from "./menus.js";
import { ensureToasts as Eo, showCard as Oo } from "./game-hud-toasts.js";
import { d as trackOnce, l as analytics3, o as analytics4, u as analytics5 } from "./analytics.js";
import { t as captions } from "./captions.js";
import { i as Pedestrian, p as seededRandom, t as CrowdManager, h as walkGraph, m as walkPath, _ as detourPoint, C as SHOUTS, E as shout, o as showCaption, n as pedFooting, u as npc25, S as npc10, w as npc26, x as npc27, b as cheatSting, j as dosaModel, D as WEAPON_ICONS, O as WEAPON_SPECS, k as WEAPON_NAMES, N as weaponModel, A as attachHeld, M as applyPose } from "./npc.js";
import { character6 } from "./character-rig.js";
import { a as randomPedestrian, i as randomDriver, l as cast5, n as VEHICLES, t as CAST } from "./cast.js";
import { d as interactionGroups, f as rapier, l as GROUPS } from "./vehicle.js";
import { a as warmVehicles, i as assembleVehicle, r as preloadVehicles, t as VEHICLE_TEMPLATES } from "./vehicles.js";
import { i as slabAt, t as footpathState, u as patchAt } from "./footpath-breaks.js";
import { o as vehicles5 } from "../src/js/vehicles-5gdTDuWi.js";
import { a as input, i as input2, l as BUTTON_LEFT, u as device } from "./input.js";
import { jumpChallenge, registerServiceWorker, reportDistance, tickChallenge } from "./game-challenge-share.js";
import { installPrewarm } from "./game-prewarm.js";
import { LifeWorld } from "./game-life-world.js";
import { initTextureLoaders } from "./gltf-init-loaders.js";
import { store, t as prefs2 } from "./prefs.js";
import { a as recover2, c as recover3, d as recover4, l as recover5, p as recover6, r as recover7, u as recover8 } from "../src/js/recover-BynQrD5r.js";
import { detailVisibility } from "./city-detail-cards.js";
import { FramePacer } from "./game-frame-pacer.js";
import { RideCore } from "./game-ride-core.js";
import { SpringUpdater, idleAim } from "./game-spring-update.js";
import { ta as ShaderMaterial } from "../src/js/three.core-Dp-eO7LC.js";
import { i as analytics2 } from "./analytics.js";
import { makeClipPanel } from "./game-clip-recorder.js";
import { showRadio } from "./game-badges.js";
import { vehicles2 as vehicleNames } from "../src/js/vehicles-5gdTDuWi.js";
import { P as library3 } from "../src/js/library-BbsUTHuN.js";

let cityModule;
const cityExports = () => (cityModule ??= createCityModule());

/** Distance from (x, z) to the 2D segment `segment` (the deployed `nh`). */
function segmentDistance(segment, x, z) {
  let dx = segment.bx - segment.ax,
    dz = segment.bz - segment.az,
    lengthSq = dx * dx + dz * dz,
    frac = lengthSq > 0 ? Math.min(1, Math.max(0, ((x - segment.ax) * dx + (z - segment.az) * dz) / lengthSq)) : 0;
  return Math.hypot(x - (segment.ax + dx * frac), z - (segment.az + dz * frac));
}

/** The flood/rain zones (the deployed `km`). */
const FLOOD_ZONES = [{
    id: `underpass`,
    label: `the Madiwala underpass`,
    struct: `madiwalaUnderpass`,
    lag: 1.15
  }, {
    id: `flyover`,
    label: `the road under the Mahayogi Vemana flyover`,
    roads: [`Mahayogi Vemana Road`],
    c: [100, 320],
    R: 80,
    maxD: 0.75
  }, {
    id: `80ft`,
    label: `80 Feet Road`,
    roads: [`80 Feet Road`],
    c: [465, -185],
    R: 110,
    maxD: 0.85
  }, {
    id: `srinivagilu`,
    label: `Srinivagilu Main Road`,
    roads: [`Srinivagilu Main Road`],
    c: [290, -445],
    R: 105,
    maxD: 0.8
  }, {
    id: `ejipura`,
    label: `Ejipura Main Road`,
    roads: [`Ejipura Main Road`],
    c: [640, -490],
    R: 110,
    maxD: 0.9
  }, {
    id: `silkboard`,
    label: `Silk Board junction`,
    roads: [`Outer Ring Road`],
    c: [215, 925],
    R: 95,
    maxD: 0.75
  }];

// The rain/flood tuning (deployed `Am`..`th`, `vector3`-free).
const EDGE_MARGIN = 4,
  TRENCH_LIFT = 1.4,
  GRID_CELL = 1.5,
  RAIN_FILL_SLOW = 300,
  RAIN_FILL_FAST = 60,
  RAIN_FADE = 180,
  STORM_TIME = 420,
  RAIN_DELAY = [480, 720],
  RAIN_ROAM = [1800, 2700],
  rangeValue = (range) => range[0] + Math.random() * (range[1] - range[0]),
  smoothstep = (edge0, edge1, value) => {
    let t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  },
  scratchMatrixA = new Matrix4(),
  scratchQuaternion = new Quaternion(),
  scratchVecA = new Vector3(),
  scratchVecB = new Vector3(),
  scratchEuler = new Euler(),
  scratchVec2 = new Vector2(),
  cameraPos = new Vector3(),
  scratchMatrixB = new Matrix4(),
  scratchVecC = new Vector3(),
  UP = new Vector3(0, 1, 0),
  scratchVecD = new Vector3(),
  clipPlane = new Plane(),
  clipA = new Vector4(),
  clipB = new Vector4(),
  EFFECT_LAYERS = [`art`, `grass tufts`, `far-crowd`, `life`, `blob shadows`, `wet streaks`, `damage decals`, `skid marks`];

/** The flood/rain world (the deployed `rh`) - COMPLETE: the head/constructor, `zone`, the `inside`/`basin`/`depthOf`/`surface`/`kayakSpots` queries, `material`, `build`, `start`/`stop`/`rainOnly`, `tick`, `news`/`boats`, `trenchSpots`, the ride `near`/`board`/`leave`/`control`/`frame`, the mirror `reflect`, `wash`, the floating `makeLitter`/`drift`, and `underpassWrecks`. Followed by the story-block helpers (`Fail`/`MissionAbort`, `placeOf`/`placeNear`/`blockPoint`/`atJunction`), the story string/cue utilities (SKIP_HOLD, DEFAULT_FOV, activeStory, clearSubtitles, STRING_LITERAL, SAY_PATTERN, ESCAPES, unescape, extractSay), and the head of the `StoryDirector` (`Sh`). */
class FloodWorld {
  g;
  zones = [];
  get level() {
    return floodState.level;
  }
  kayaks = [];
  ride = null;
  storm = 0;
  forced = false;
  fast = false;
  roam = 0;
  nextAt = rangeValue(RAIN_DELAY);
  told = 0;
  wrecks = [];
  fixed;
  mat;
  skip = [];
  mirror = {
    rt: null,
    cam: new PerspectiveCamera(),
    tm: {
      value: new Matrix4()
    },
    tex: {
      value: null
    },
    on: false,
    zone: null,
    tick: -1,
    last: -9,
    usedAt: 0,
    busy: false
  };
  tickN = 0;
  warmed = false;
  wallLight = {
    value: 0.5
  };
  night = {
    value: 0
  };
  constructor(game) {
    this.g = game;
    let param = game.q.get(`flood`);
    if (this.fixed = param === null ? null : Math.min(1, Math.max(0, Number(param) || 0)), this.mat = this.material(), !floodsFlag) game.tickers.add((dt) => {
      this.rainOnly(dt);
    }); else {
      for (let zone of FLOOD_ZONES) {
        let built = this.zone(zone);
        built && this.zones.push(built);
      }
      cityHooks.surface = (x, z) => this.surface(x, z), game.tickers.add((dt) => {
        this.tick(dt);
      });
    }
  }
  zone(config) {
    let nodes = roadGraph.nodes,
      edges = roadGraph.edges,
      segs = [],
      flyoverEdges = new Set(mapData.structures?.filter((s) => s.kind === `flyover`).flatMap((s) => s.edges) ?? []),
      addSeg = (index, margin) => {
        let edge = edges[index],
          a = nodes[edge.a],
          b = nodes[edge.b];
        if (!a || !b) return;
        let hw = edge.width / 2 + margin;
        segs.push({
          ax: a.x,
          az: a.z,
          bx: b.x,
          bz: b.z,
          hw: hw,
          x0: Math.min(a.x, b.x) - hw,
          x1: Math.max(a.x, b.x) + hw,
          z0: Math.min(a.z, b.z) - hw,
          z1: Math.max(a.z, b.z) + hw
        });
      },
      trench = false,
      base = 0,
      top = 0,
      cx = 0,
      cz = 0,
      R = 0;
    if (config.struct) {
      let struct = mapData.structures?.find((s) => s.id === config.struct);
      if (!struct) return null;
      for (let edge of struct.edges) addSeg(edge, 1);
      trench = true, base = -(struct.depth ?? 5.5), top = base + TRENCH_LIFT;
    } else [cx, cz] = config.c, R = config.R, edges.forEach((edge, index) => {
      if (edge.phantom || flyoverEdges.has(index)) return;
      let a = nodes[edge.a],
        b = nodes[edge.b];
      a && b && segmentDistance({
        ax: a.x,
        az: a.z,
        bx: b.x,
        bz: b.z
      }, cx, cz) < R && addSeg(index, EDGE_MARGIN);
    });
    if (!segs.length) return null;
    let x0 = 1 / 0,
      x1 = -1 / 0,
      z0 = 1 / 0,
      z1 = -1 / 0;
    for (let seg of segs) x0 = Math.min(x0, seg.x0), x1 = Math.max(x1, seg.x1), z0 = Math.min(z0, seg.z0), z1 = Math.max(z1, seg.z1);
    trench ? (cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, R = Math.hypot(x1 - x0, z1 - z0) / 2) : (x0 = Math.max(x0, cx - R), x1 = Math.min(x1, cx + R), z0 = Math.max(z0, cz - R), z1 = Math.min(z1, cz + R));
    let zone = {
      id: config.id,
      label: config.label,
      trench: trench,
      segs: segs,
      cx: cx,
      cz: cz,
      R: R,
      maxD: config.maxD ?? top - base,
      base: base,
      top: top,
      lag: config.lag ?? 1,
      x0: x0,
      x1: x1,
      z0: z0,
      z1: z1,
      mesh: null,
      uLevel: {
        value: 0
      },
      level: 0,
      kayakAt: [],
      kayaksOut: false
    };
    return trench || (zone.kayakAt = this.kayakSpots(zone)), zone;
  }
  inside(zone, x, z) {
    let depth = -1 / 0;
    for (let seg of zone.segs) x < seg.x0 - 3 || x > seg.x1 + 3 || z < seg.z0 - 3 || z > seg.z1 + 3 || (depth = Math.max(depth, seg.hw - segmentDistance(seg, x, z)));
    return depth;
  }
  basin(zone, x, z) {
    let depth = this.inside(zone, x, z);
    if (depth <= 0) return 0;
    let dist = Math.hypot(x - zone.cx, z - zone.cz) / zone.R;
    return dist >= 1 ? 0 : smoothstep(0, 4.5, depth) * (1 - smoothstep(0.15, 1, dist));
  }
  depthOf(zone, level) {
    return zone.maxD * Math.min(1, Math.max(0, (level - (1 - zone.level)) / 0.85));
  }
  surface(x, z) {
    if (floodState.level <= 0.002) return -1 / 0;
    for (let zone of this.zones) {
      if (zone.level <= 0.002 || x < zone.x0 || x > zone.x1 || z < zone.z0 || z > zone.z1) continue;
      if (zone.trench) {
        if (this.inside(zone, x, z) > 0) return zone.base + zone.level * (zone.top - zone.base);
        continue;
      }
      let depth = this.depthOf(zone, this.basin(zone, x, z));
      if (depth > 0.001) return zone.base + depth;
    }
    return -1 / 0;
  }
  kayakSpots(zone) {
    let spots = [],
      radius = zone.R * 0.38,
      wide = zone.segs.filter((seg) => seg.hw - EDGE_MARGIN >= 5);
    for (let seg of wide.length ? wide : zone.segs) {
      let dx = seg.bx - seg.ax,
        dz = seg.bz - seg.az,
        ox = seg.ax - zone.cx,
        oz = seg.az - zone.cz,
        a = dx * dx + dz * dz,
        b = 2 * (ox * dx + oz * dz),
        c = ox * ox + oz * oz - radius * radius,
        disc = b * b - 4 * a * c;
      if (!(a <= 0 || disc < 0)) for (let t of [(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)]) {
        if (t < 0 || t > 1) continue;
        let len = Math.sqrt(a),
          nx = -dz / len,
          nz = dx / len,
          offset = (seg.hw - EDGE_MARGIN) * 0.55;
        spots.push({
          x: seg.ax + dx * t + nx * offset,
          z: seg.az + dz * t + nz * offset,
          ry: Math.atan2(dx, dz)
        });
      }
    }
    let best = spots.slice(0, 2),
      maxDist = -1;
    for (let i = 0; i < spots.length; i++) for (let j = i + 1; j < spots.length; j++) {
      let dist = Math.hypot(spots[i].x - spots[j].x, spots[i].z - spots[j].z);
      dist > maxDist && (maxDist = dist, best = [spots[i], spots[j]]);
    }
    return best;
  }
  material() {
    let mat = new MeshStandardMaterial({
      color: 16777215,
      roughness: 0.12,
      metalness: 0,
      transparent: true,
      depthWrite: false,
      normalMap: windNormalTexture(),
      envMapIntensity: 0.65
    });
    return mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        uLevel: {
          value: 0
        },
        uMaxD: {
          value: 0.8
        },
        uBase: {
          value: 0
        },
        uTop: {
          value: 0
        },
        uTrench: {
          value: 0
        },
        uHW: {
          value: 14
        },
        uWallLight: this.wallLight,
        uNight: this.night,
        uRefl: {
          value: 0
        },
        uMirror: this.mirror.tex,
        uMirrorM: this.mirror.tm,
        time: time2,
        fRain: library11.rain
      }), mat.userData.shader = shader, shader.vertexShader = shader.vertexShader.replace(`#include <common>`, `#include <common>
attribute float bw, gy; attribute vec4 fl; uniform float uLevel, uMaxD, uBase, uTop, uTrench; varying float vFA, vDep; varying vec3 vWPos; varying vec4 vFl;`).replace(`#include <begin_vertex>`, `vec3 transformed = vec3(position);
float fD = uMaxD * clamp((bw - (1.0 - uLevel)) / 0.85, 0.0, 1.0); // (as Flood.depthOf)
transformed.y = uTrench > 0.5 ? uBase + uLevel * (uTop - uBase) : uBase + fD + 0.015;
vFA = uTrench > 0.5 ? 0.97 : smoothstep(0.0, 0.07, fD) * (0.86 + 0.11 * smoothstep(0.05, 0.4, fD)); // silt: opaque once it is more than ankle deep
vDep = uTrench > 0.5 ? transformed.y - gy : fD; // how deep the water is over the floor here (the shore line, the foam)
vFl = fl;`).replace(`#include <worldpos_vertex>`, `#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`), shader.fragmentShader = shader.fragmentShader.replace(`#include <common>`, `#include <common>
uniform float time, fRain, uTrench, uHW, uWallLight, uNight, uRefl; uniform sampler2D uMirror; uniform mat4 uMirrorM; varying float vFA, vDep; varying vec3 vWPos; varying vec4 vFl;
float fHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace(`#include <map_fragment>`, `#include <map_fragment>
// Bengaluru flood water: silty brown-khaki, a shade lighter where it churns, scraps of foam drifting
float fN = texture2D(normalMap, vWPos.xz * 0.021 + vec2(time * 0.004, time * 0.0025)).r;
vec3 fCol = mix(vec3(0.072, 0.058, 0.038), vec3(0.112, 0.088, 0.056), fN); // silty grey-brown (the owner's photos): dark, so what it reflects stands out
float fFoam = smoothstep(0.80, 0.93, texture2D(normalMap, vWPos.xz * 0.09 - vec2(time * 0.012, 0.0)).g) * 0.35;
diffuseColor.rgb = mix(fCol, vec3(0.42, 0.40, 0.34), fFoam) * (1.0 - 0.6 * uNight); // at night dark water and bright reflections: the lamps lit the silt into an orange glow
// the edge: a band of dirty foam and scum where the water laps the ramp or the road, fading out to nothing at the line itself
float fShore = 1.0 - smoothstep(0.0, 0.16, vDep);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.27, 0.21), fShore * 0.55 * smoothstep(0.35, 0.65, texture2D(normalMap, vWPos.xz * 0.6 + time * 0.01).b));
diffuseColor.a = vFA * smoothstep(0.0, 0.035, vDep);`).replace(`#include <lights_fragment_maps>`, `#include <lights_fragment_maps>
// silt-laden water mirrors the sky dimly and brown: at a grazing look the plain Fresnel turned the whole street milky white
radiance *= vec3(0.70, 0.65, 0.55);
if (uRefl > 0.5) {
  // the mirror image (a second view from under the surface, rendered for the flood nearest the camera): the street, its buildings, people
  // and the sky in the water, broken up by the ripples and the rain, a little dimmed and browned by the silt
  vec3 fNm = inverseTransformDirection(normal, viewMatrix);
  vec4 fRc = uMirrorM * vec4(vWPos + vec3(fNm.x, 0.0, fNm.z) * 0.6, 1.0);
  vec3 fRef = texture2D(uMirror, clamp(fRc.xy / fRc.w, 0.002, 0.998)).rgb;
  radiance = mix(radiance, fRef * vec3(0.80, 0.76, 0.68), 0.92);
} else if (uTrench > 0.5) {
  // the underpass walls in the water (the owner's photos: the blue and white stripes run on down into the flood): trace the reflected view
  // ray to the side wall it meets (the trench's two walls, straight in the local frame of the nearest stretch) and draw the stripe there
  vec3 fV = normalize(vWPos - cameraPosition), fNW = inverseTransformDirection(normal, viewMatrix), fR = reflect(fV, fNW);
  vec2 fT = normalize(vFl.zw + 1e-5), fNn = vec2(-fT.y, fT.x);
  float rn = dot(fR.xz, fNn), rt = dot(fR.xz, fT);
  float tw = (sign(rn) * uHW - vFl.y) / (abs(rn) < 1e-3 ? 1e-3 * sign(rn + 1e-6) : rn);
  float hy = vWPos.y + fR.y * tw, ha = vFl.x + rt * tw;
  if (tw > 0.0 && hy < 1.05) {
    float blur = clamp(tw * 0.04, 0.14, 0.45), st = smoothstep(0.5 - blur, 0.5 + blur, abs(fract(ha / 1.5) - 0.5) * 2.0);
    vec3 wc = mix(vec3(0.020, 0.090, 0.42), vec3(0.80, 0.80, 0.76), st);
    wc = mix(wc, wc * 0.5, 1.0 - smoothstep(vWPos.y + 0.3, vWPos.y + 0.7, hy)); // the mud line just above the water
    if (hy > 0.15) wc = vec3(0.42, 0.41, 0.38); // the parapet
    radiance = mix(radiance, wc * uWallLight, 0.92);
  }
}`).replace(`#include <normal_fragment_maps>`, `{
  vec3 mapN = texture2D(normalMap, vWPos.xz * 0.13 + vec2(time * 0.02, time * 0.013)).xyz * 2.0 - 1.0;
  mapN += texture2D(normalMap, vWPos.xz * 0.37 - vec2(time * 0.017, time * 0.029)).xyz * 2.0 - 1.0;
  mapN.xy *= 0.5;
  float fNear = 1.0 - smoothstep(12.0, 30.0, distance(vWPos, cameraPosition));
  if (fRain > 0.01 && fNear > 0.0) { // rain on the water: a dense patter of small rings (10-15 cm, fast), close up; further off it only roughens
    vec2 rp = vWPos.xz / 0.22, rc = floor(rp);
    for (int k = 0; k < 4; k++) {
      vec2 cc = rc + vec2(float(k & 1), float(k >> 1)) - 0.5;
      float h = fHash(cc), ph = fract(time * (1.8 + h * 0.9) + h * 7.0);
      if (h > fRain * 0.85) continue;
      vec2 d = rp - (cc + 0.5 + (vec2(fHash(cc + 3.1), fHash(cc + 7.7)) - 0.5) * 0.6);
      float r = length(d), R = ph * 0.55;
      mapN.xy += normalize(d + 1e-4) * (1.0 - smoothstep(0.0, 0.08, abs(r - R))) * (1.0 - ph) * 0.9 * fNear;
    }
  }
  mapN.z = max(mapN.z, 0.2);
  normal = normalize(mat3(viewMatrix) * normalize(vec3(mapN.x, mapN.z, mapN.y)));
}`);
    }, mat.customProgramCacheKey = () => `flood-water-10`, mat;
  }
  build(zone) {
    let cols = Math.ceil((zone.x1 - zone.x0) / GRID_CELL) + 1,
      rows = Math.ceil((zone.z1 - zone.z0) / GRID_CELL) + 1,
      height = new Float32Array(cols * rows);
    for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
      let x = zone.x0 + col * GRID_CELL,
        z = zone.z0 + row * GRID_CELL;
      height[row * cols + col] = zone.trench ? +(this.inside(zone, x, z) > -1.5) : this.basin(zone, x, z);
    }
    let index = new Int32Array(cols * rows).fill(-1),
      positions = [],
      depth = [],
      ground = [],
      flow = [],
      indices = [],
      vertex = (col, row) => {
        let at = row * cols + col;
        if (index[at] < 0) {
          let x = zone.x0 + col * GRID_CELL,
            z = zone.z0 + row * GRID_CELL;
          index[at] = positions.length / 3, positions.push(x, 0, z), depth.push(height[at]);
          let seg = zone.segs[0],
            best = 1 / 0;
          for (let other of zone.segs) {
            let dist = segmentDistance(other, x, z);
            dist < best && (best = dist, seg = other);
          }
          let dx = seg.bx - seg.ax,
            dz = seg.bz - seg.az,
            len = Math.hypot(dx, dz) || 1,
            tx = dx / len,
            tz = dz / len;
          flow.push((x - seg.ax) * tx + (z - seg.az) * tz, (x - seg.ax) * -tz + (z - seg.az) * tx, tx, tz), ground.push(zone.trench ? this.g.phys.groundY(x, zone.top + 0.5, z) : 0);
        }
        return index[at];
      };
    for (let row = 0; row < rows - 1; row++) for (let col = 0; col < cols - 1; col++) {
      if (Math.max(height[row * cols + col], height[row * cols + col + 1], height[(row + 1) * cols + col], height[(row + 1) * cols + col + 1]) <= 0) continue;
      let a = vertex(col, row),
        b = vertex(col + 1, row),
        c = vertex(col, row + 1),
        d = vertex(col + 1, row + 1);
      indices.push(a, c, b, b, c, d);
    }
    let geometry = new BufferGeometry();
    geometry.setAttribute(`position`, new Float32BufferAttribute(positions, 3)), geometry.setAttribute(`normal`, new Float32BufferAttribute(new Float32Array(positions.length).map((value, i) => +(i % 3 == 1)), 3)), geometry.setAttribute(`bw`, new Float32BufferAttribute(depth, 1)), geometry.setAttribute(`gy`, new Float32BufferAttribute(ground, 1)), geometry.setAttribute(`fl`, new Float32BufferAttribute(flow, 4)), geometry.setIndex(indices), geometry.boundingBox = new Box3(new Vector3(zone.x0, Math.min(zone.base, 0) - 0.5, zone.z0), new Vector3(zone.x1, Math.max(zone.top, zone.maxD) + 0.5, zone.z1)), geometry.boundingSphere = geometry.boundingBox.getBoundingSphere(new Sphere());
    let zoneMat = this.mat.clone();
    zoneMat.onBeforeCompile = (shader, renderer) => {
      this.mat.onBeforeCompile(shader, renderer), shader.uniforms.uLevel = zone.uLevel, shader.uniforms.uMaxD = {
        value: zone.maxD
      }, shader.uniforms.uBase = {
        value: zone.base
      }, shader.uniforms.uTop = {
        value: zone.top
      }, shader.uniforms.uTrench = {
        value: +!!zone.trench
      }, shader.uniforms.uHW = {
        value: zone.segs[0].hw - 1
      };
      let mirror = this.mirror;
      shader.uniforms.uRefl = {
        get value() {
          return mirror.on && mirror.zone === zone ? 1 : 0;
        }
      };
    }, zoneMat.customProgramCacheKey = this.mat.customProgramCacheKey;
    let mesh = new Mesh(geometry, zoneMat);
    mesh.name = `flood ` + zone.id, mesh.renderOrder = 3.5, mesh.receiveShadow = true, mesh.visible = false, mesh.onBeforeRender = (renderer, scene, camera) => this.reflect(renderer, scene, camera), this.g.r.scene.add(mesh), zone.mesh = mesh;
  }
  start(fast = false) {
    if (!floodsFlag) return;
    let weather = this.g.weather;
    this.storm = STORM_TIME, this.forced = true, this.fast = fast, weather.targetRain = 1, weather.storm = true, weather.cloud = Math.max(weather.cloud, 0.9), audio.play(`thunder`), this.g.hud.toast(`Cloudburst over Koramangala. The low roads will flood in minutes.`, 4200);
  }
  stop() {
    let weather = this.g.weather;
    this.forced && weather.targetRain === 1 && (weather.targetRain = weather.live?.rain ?? 0, weather.storm = (weather.live?.code ?? 0) >= 95), this.storm = 0, this.forced = false, this.fast = false;
  }
  rainOnly(dt) {
    let rain = this.g.weather.rain;
    floodState.level = this.fixed === null ? rain > 0.7 ? Math.min(1, floodState.level + dt / 90) : rain < 0.4 ? Math.max(0, floodState.level - dt / 240) : floodState.level : this.fixed;
  }
  tick(dt) {
    let game = this.g,
      weather = game.weather,
      storyActive = !!game.story?.current;
    this.tickN++, !storyActive && !game.locked && !this.storm && this.fixed === null && (this.roam += dt, this.roam > this.nextAt && (this.roam = 0, this.nextAt = rangeValue(RAIN_ROAM), this.start())), this.storm && (storyActive || (this.storm -= dt) <= 0) ? this.stop() : this.storm && (weather.targetRain = 1);
    let level = floodState.level;
    this.fixed === null ? storyActive ? level = Math.max(0, level - dt / 20) : weather.rain > 0.7 ? level = Math.min(1, level + dt / (this.fast ? RAIN_FILL_FAST : RAIN_FILL_SLOW)) : weather.rain < 0.4 && (level = Math.max(0, level - dt / RAIN_FADE)) : level = this.fixed, floodState.level = level;
    let built = false;
    for (let zone of this.zones) zone.level = Math.min(1, level * zone.lag), zone.level > 0.002 && !zone.mesh && !built && (this.build(zone), built = true), zone.mesh && (zone.mesh.visible = zone.level > 0.002, zone.uLevel.value = zone.level);
    let mirror = this.mirror;
    if (mirror.rt && level === 0 && game.time - mirror.usedAt > 60 && (mirror.rt.dispose(), mirror.rt = null, mirror.tex.value = null, mirror.on = false), !this.warmed && game.time > 12 && this.zones[0]) {
      this.warmed = true;
      let zone = this.zones[0];
      zone.mesh || this.build(zone);
      let mesh = zone.mesh,
        wasVisible = mesh.visible;
      mesh.visible = true;
      let previous = game.r.renderer.getRenderTarget();
      game.r.renderer.setRenderTarget(game.r.composer.renderTarget1);
      try {
        game.r.renderer.compileAsync(mesh, game.r.camera, game.r.scene).catch(() => {});
      } catch {}
      game.r.renderer.setRenderTarget(previous), mesh.visible = wasVisible;
    }
    this.wallLight.value = 0.55 * (1 - 0.85 * Math.min(1, game.r.lamps)), this.night.value = Math.min(1, game.r.lamps), this.news(level), this.boats(dt, level, storyActive), this.underpassWrecks(level), this.drift(dt, level), this.wash(dt, level);
  }
  news(level) {
    let hud = this.g.hud;
    level > 0.3 && this.told < 1 ? (this.told = 1, hud.notify(`Gumpu`, `Koramangala Residents`, `Madiwala underpass is a swimming pool again 🙏 and someone is renting kayaks on 80 Feet Road`)) : level > 0.75 && this.told < 2 ? (this.told = 2, hud.notify(`Daari`, `Roads under water`, `Silk Board, 80 Feet Road, Srinivagilu, Ejipura, Madiwala underpass. Expected delay: yes.`)) : level < 0.5 && this.told === 2 && this.g.weather.rain < 0.4 ? (this.told = 3, hud.toast(`The water is going down. The drains, we are told, are "under process".`, 4200)) : level <= 0.001 && this.told && (this.told = 0);
  }
  boats(dt, level, storyActive) {
    let game = this.g;
    for (let zone of this.zones) if (!(zone.kayaksOut || zone.level < 0.55)) {
      zone.kayaksOut = true, zone.trench && (zone.kayakAt = this.trenchSpots(zone));
      for (let spot of zone.kayakAt) this.kayaks.push(new KayakActor(game.r.scene, spot.x, spot.z, spot.ry + (Math.random() - 0.5) * 0.6));
    }
    if (this.ride) {
      let ride = this.ride;
      (storyActive || game.ride || game.player.downT > 0 || ride.done || Math.hypot(game.player.position.x - ride.k.x, game.player.position.z - ride.k.z) > 3 || ride.dry > 4) && this.leave();
    }
    let playerPos = game.player.position;
    for (let kayak of this.kayaks) {
      if (kayak.inUse) continue;
      if (Math.abs(kayak.x - playerPos.x) > 160 || Math.abs(kayak.z - playerPos.z) > 160) {
        kayak.root.visible = false;
        continue;
      }
      kayak.root.visible = true;
      let ground = game.phys.groundY(kayak.x, kayak.y + 1.5, kayak.z);
      kayak.idle(dt, game.phys.waterLevel(kayak.x, kayak.z, ground), ground);
    }
    if (level <= 0.002 && this.kayaks.length && (this.kayaks = this.kayaks.filter((kayak) => kayak.inUse || Math.hypot(kayak.x - playerPos.x, kayak.z - playerPos.z) < 40 ? true : (kayak.dispose(), false)), !this.kayaks.length)) for (let zone of this.zones) zone.kayaksOut = false;
  }
  trenchSpots(zone) {
    let spots = [];
    for (let seg of zone.segs) {
      let dx = seg.bx - seg.ax,
        dz = seg.bz - seg.az,
        length = Math.hypot(dx, dz);
      for (let along = 0; along <= length; along += 2) {
        let x = seg.ax + dx / length * along - dz / length * 3,
          z = seg.az + dz / length * along + dx / length * 3,
          ground = this.g.phys.groundY(x, zone.top + 0.5, z),
          depth = zone.top - ground;
        depth > 0.5 && depth < 1 && !spots.some((other) => Math.hypot(other.x - x, other.z - z) < 40) && spots.push({
          x: x,
          z: z,
          ry: Math.atan2(dx, dz)
        });
      }
    }
    return spots.slice(0, 2);
  }
  near() {
    if (this.ride || !this.kayaks.length) return null;
    let playerPos = this.g.player.position,
      best = null,
      bestDist = 2.6;
    for (let kayak of this.kayaks) {
      if (kayak.inUse) continue;
      let dist = Math.hypot(kayak.x - playerPos.x, kayak.z - playerPos.z);
      dist < bestDist && Math.abs(kayak.y - playerPos.y) < 1.8 && (bestDist = dist, best = kayak);
    }
    return best;
  }
  board(kayak) {
    let game = this.g;
    game.money >= 50 ? (game.addMoney(-50), game.hud.notify(`KaasuPay`, `Paid ₹50`, `Doni Rides · one kayak, one flood. No refunds if the water goes down.`)) : game.hud.toast(`The kayak man waves you on: "Pay me next flood."`, 3e3), this.ride = new KayakController(kayak, game.player, game.phys, (x, z, y, radius) => game.traffic.wake(x, z, y, radius)), audio.play(`splash`, {
      vol: 0.5
    });
  }
  leave() {
    this.ride && (this.ride.end(), this.ride = null, this.g.hud.hint(null));
  }
  control(move, hard, exit) {
    let ride = this.ride;
    ride.fwd = move.y, ride.turn = move.x, ride.hard = hard, exit ? this.leave() : this.g.hud.hint(ride.dry > 1 ? `[F] Get out (aground)` : `[W/S] Paddle  [A/D] Turn  [Shift] Hard  [F] Get out`);
  }
  frame(dt) {
    this.ride?.frame(dt);
  }
  reflect(renderer, scene, camera) {
    let mirror = this.mirror,
      game = this.g;
    if (mirror.busy || camera !== game.r.camera || mirror.tick === this.tickN || (mirror.tick = this.tickN, mirror.on = false, qualitySelection.tier !== `high`)) return;
    let camPos = camera.position,
      best = null,
      bestDist = 160;
    for (let zone of this.zones) {
      if (zone.level < 0.05 || !zone.mesh?.visible) continue;
      let dx = Math.max(zone.x0 - camPos.x, 0, camPos.x - zone.x1),
        dz = Math.max(zone.z0 - camPos.z, 0, camPos.z - zone.z1),
        dist = Math.hypot(dx, dz);
      dist < bestDist && (bestDist = dist, best = zone);
    }
    if (!best) return;
    let water = best.trench ? best.base + best.level * (best.top - best.base) : best.base + this.depthOf(best, 1);
    if (camPos.y < water + 0.05) return;
    if (this.tickN - mirror.last < 2 && mirror.zone === best) {
      mirror.on = true;
      return;
    }
    let size = renderer.getDrawingBufferSize(scratchVec2),
      width = Math.max(64, Math.floor(size.x * 0.5)),
      height = Math.max(64, Math.floor(size.y * 0.5));
    mirror.rt ? (mirror.rt.width !== width || mirror.rt.height !== height) && mirror.rt.setSize(width, height) : (mirror.rt = new WebGLRenderTarget(width, height, {
      type: HalfFloatType,
      depthBuffer: true
    }), mirror.rt.texture.generateMipmaps = false, mirror.tex.value = mirror.rt.texture);
    let sourceCam = camera,
      mirrorCam = mirror.cam;
    mirrorCam.copy(sourceCam, false), cameraPos.setFromMatrixPosition(sourceCam.matrixWorld), scratchMatrixB.extractRotation(sourceCam.matrixWorld), scratchVecC.set(0, 0, -1).applyMatrix4(scratchMatrixB).add(cameraPos), mirrorCam.position.set(cameraPos.x, 2 * water - cameraPos.y, cameraPos.z), mirrorCam.up.set(0, 1, 0).applyMatrix4(scratchMatrixB), mirrorCam.up.y = -mirrorCam.up.y, mirrorCam.lookAt(scratchVecC.x, 2 * water - scratchVecC.y, scratchVecC.z), mirrorCam.updateMatrixWorld(), mirrorCam.projectionMatrix.copy(sourceCam.projectionMatrix), mirror.tm.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse), clipPlane.setFromNormalAndCoplanarPoint(UP, scratchVecD.set(0, water, 0)).applyMatrix4(mirrorCam.matrixWorldInverse), clipA.set(clipPlane.normal.x, clipPlane.normal.y, clipPlane.normal.z, clipPlane.constant);
    let elements = mirrorCam.projectionMatrix.elements;
    clipB.set((Math.sign(clipA.x) + elements[8]) / elements[0], (Math.sign(clipA.y) + elements[9]) / elements[5], -1, (1 + elements[10]) / elements[14]), clipA.multiplyScalar(2 / clipA.dot(clipB)), elements[2] = clipA.x, elements[6] = clipA.y, elements[10] = clipA.z + 1 - 0.003, elements[14] = clipA.w, mirror.busy = true;
    let hidden = [];
    for (let zone of this.zones) zone.mesh?.visible && (zone.mesh.visible = false, hidden.push(zone.mesh));
    this.litter?.visible && (this.litter.visible = false, hidden.push(this.litter));
    for (let i = 0; i < EFFECT_LAYERS.length; i++) {
      let object = this.skip[i];
      (!object || !object.parent) && (object = this.skip[i] = scene.getObjectByName(EFFECT_LAYERS[i]) ?? null), object?.visible && (object.visible = false, hidden.push(object));
    }
    for (let npc of game.npcs) npc.rig.root.visible && (npc.rig.root.visible = false, hidden.push(npc.rig.root));
    let previousTarget = renderer.getRenderTarget(),
      previousAutoUpdate = renderer.shadowMap.autoUpdate,
      previousXr = renderer.xr.enabled;
    renderer.xr.enabled = false, renderer.shadowMap.autoUpdate = false;
    try {
      renderer.setRenderTarget(mirror.rt), renderer.state.buffers.depth.setMask(true), renderer.clear(true, true, false), renderer.render(scene, mirrorCam), mirror.on = true, mirror.last = this.tickN, mirror.usedAt = game.time;
    } catch (error) {
      console.warn(`[flood] mirror`, error);
    } finally {
      renderer.xr.enabled = previousXr, renderer.shadowMap.autoUpdate = previousAutoUpdate, renderer.setRenderTarget(previousTarget);
      for (let object of hidden) object.visible = true;
      mirror.busy = false;
    }
    mirror.zone = best;
  }
  washT = 0;
  wash(dt, level) {
    if (level <= 0.002 || this.ride) return;
    let game = this.g,
      ride = game.ride;
    if (!((this.washT -= dt) > 0)) {
      if (ride) {
        let position = ride.position,
          speed = Math.abs(ride.speed),
          bottom = position.y - ride.model.half.y,
          waterS = this.surface(position.x, position.z);
        if (!(waterS - bottom > 0.06) || speed < 1.2) return;
        this.washT = speed > 6 ? 0.12 : 0.25, game.traffic.wake(position.x, position.z, waterS, ride.model.half.x * (0.8 + Math.min(1, speed / 10)));
        let forward = ride.forward(scratchVecA),
          halfX = ride.model.half.x,
          halfZ = ride.model.half.z;
        for (let side of [-1, 1]) {
          let x = position.x + forward.x * halfZ * 0.7 + forward.z * halfX * side,
            z = position.z + forward.z * halfZ * 0.7 - forward.x * halfX * side;
          Vehicle.fx?.puff(`splash`, x, waterS + 0.05, z, forward.z * side * 0.8 + forward.x * speed * 0.15, 0.9 + Math.min(2.2, speed * 0.18), -forward.x * side * 0.8 + forward.z * speed * 0.15, Math.min(6, 1 + speed / 3 | 0));
        }
        Math.random() < (speed > 5 ? 0.35 : 0.18) && audio.play(`splash`, {
          vol: Math.min(0.55, 0.15 + speed * 0.04),
          pitch: 0.7 + Math.random() * 0.3,
          pos: {
            x: position.x,
            z: position.z
          }
        });
      } else {
        let player = game.player,
          position = player.position,
          speed = Math.hypot(player.vel.x, player.vel.z);
        if (player.swimming || player.depth < 0.18 || speed < 0.6) return;
        this.washT = Math.max(0.28, 0.6 - speed * 0.06), game.traffic.wake(position.x, position.z, position.y + player.depth, 0.35), audio.play(`splash`, {
          vol: 0.12 + Math.min(0.15, player.depth * 0.2),
          pitch: 1.2 + Math.random() * 0.4,
          pos: {
            x: position.x,
            z: position.z
          }
        });
      }
    }
  }
  litter = null;
  bits = [];
  driftT = 0;
  makeLitter() {
    let game = this.g,
      kinds = [{
        n: 5,
        s: [0.11, 0.035, 0.04],
        c: [4165450, 14213862, 3895216, 9420752]
      }, {
        n: 3,
        s: [0.16, 0.01, 0.13],
        c: [15921386, 4882368, 14180474, 2763306]
      }, {
        n: 3,
        s: [0.13, 0.012, 0.12],
        c: [14209728, 13156522]
      }, {
        n: 1,
        s: [0.22, 0.03, 0.06],
        c: [6965806, 8022608]
      }],
      expanded = [];
    for (let kind of kinds) for (let i = 0; i < kind.n; i++) expanded.push(kind);
    let texture = new IcosahedronGeometry(1, 1),
      material = new MeshStandardMaterial({
        roughness: 0.45,
        metalness: 0
      }),
      zoneCount = (zone) => zone.trench ? 110 : 75,
      total = this.zones.reduce((sum, zone) => sum + zoneCount(zone), 0),
      mesh = new InstancedMesh(texture, material, total);
    mesh.name = `flood litter`, mesh.frustumCulled = false, mesh.castShadow = false;
    let colour = new Color(),
      count = 0;
    for (let zone of this.zones) for (let placed = 0, tries = 0; placed < zoneCount(zone) && tries < zoneCount(zone) * 40; tries++) {
      let x = zone.x0 + Math.random() * (zone.x1 - zone.x0),
        z = zone.z0 + Math.random() * (zone.z1 - zone.z0);
      if (zone.trench ? this.inside(zone, x, z) < 1.5 : this.basin(zone, x, z) < 0.5) continue;
      let ground = game.phys.groundY(x, zone.trench ? zone.top + 0.5 : 2, z);
      if (zone.trench && ground > zone.top - 0.15) continue;
      let kind = expanded[Math.random() * expanded.length | 0],
        scale = 0.8 + Math.random() * 0.5,
        angle = Math.random() * Math.PI * 2,
        driftSpeed = 0.03 + Math.random() * 0.09;
      this.bits.push({
        x: x,
        z: z,
        g: ground,
        vx: Math.sin(angle) * driftSpeed,
        vz: Math.cos(angle) * driftSpeed,
        ry: Math.random() * 6.3,
        sx: kind.s[0] * scale,
        sy: kind.s[1] * scale,
        sz: kind.s[2] * scale,
        spin: (Math.random() - 0.5) * 0.3,
        ph: Math.random() * 6.3
      }), mesh.setColorAt(count++, colour.set(kind.c[Math.random() * kind.c.length | 0])), placed++;
    }
    mesh.count = count, game.r.scene.add(mesh), this.litter = mesh;
  }
  drift(dt, level) {
    if (level <= 0.002) {
      this.litter && (this.litter.visible = false);
      return;
    }
    this.litter || this.makeLitter();
    let mesh = this.litter;
    if (mesh.visible = true, this.driftT += dt, this.driftT < 0.1) return;
    let step = this.driftT;
    this.driftT = 0;
    let camPos = this.g.r.camera.position,
      time = this.g.time,
      matrix = scratchMatrixA,
      quaternion = scratchQuaternion,
      position = scratchVecA,
      scale = scratchVecB;
    for (let i = 0; i < this.bits.length; i++) {
      let bit = this.bits[i];
      if (Math.abs(bit.x - camPos.x) > 140 || Math.abs(bit.z - camPos.z) > 140) {
        scale.set(0, 0, 0), matrix.compose(position.set(bit.x, -50, bit.z), quaternion.identity(), scale), mesh.setMatrixAt(i, matrix);
        continue;
      }
      let nx = bit.x + bit.vx * step,
        nz = bit.z + bit.vz * step;
      this.surface(nx, nz) > bit.g + 0.06 ? (bit.x = nx, bit.z = nz) : (bit.vx = -bit.vx, bit.vz = -bit.vz);
      let surface = this.surface(bit.x, bit.z);
      bit.ry += bit.spin * step, surface > bit.g + 0.03 ? (quaternion.setFromEuler(scratchEuler.set(Math.sin(time * 1.3 + bit.ph) * 0.12, bit.ry, Math.cos(time * 1.1 + bit.ph) * 0.12)), matrix.compose(position.set(bit.x, surface + 0.004 + Math.sin(time * 1.7 + bit.ph) * 0.008, bit.z), quaternion, scale.set(bit.sx, bit.sy, bit.sz)), mesh.setMatrixAt(i, matrix)) : (scale.set(0, 0, 0), matrix.compose(position.set(bit.x, -50, bit.z), quaternion.identity(), scale), mesh.setMatrixAt(i, matrix));
    }
    mesh.instanceMatrix.needsUpdate = true, mesh.instanceColor && (mesh.instanceColor.needsUpdate = false);
  }
  underpassWrecks(level) {
    let game = this.g,
      trench = this.zones.find((zone) => zone.trench);
    if (trench) {
      if (level > 0.15 && !this.wrecks.length) {
        let playerPos = game.playerPos,
          kinds = [`hatchback`, `auto`, `sedan`, `auto`, `taxi`],
          longest = trench.segs.reduce((best, seg) => Math.hypot(seg.bx - seg.ax, seg.bz - seg.az) > Math.hypot(best.bx - best.ax, best.bz - best.az) ? seg : best);
        for (let i = 0; i < 4; i++) {
          let along = 0.3 + i * 0.13,
            dx = longest.bx - longest.ax,
            dz = longest.bz - longest.az,
            len = Math.hypot(dx, dz) || 1,
            offset = (i % 2 ? 1 : -1) * (2.5 + i % 3),
            x = longest.ax + dx * along + -dz / len * offset,
            z = longest.az + dz * along + dx / len * offset;
          if (Math.hypot(x - playerPos.x, z - playerPos.z) < 30 || [...game.vehicles].some((vehicle) => Math.hypot(vehicle.position.x - x, vehicle.position.z - z) < 6)) continue;
          let ground = game.phys.groundY(x, 1, z);
          if (ground > trench.top - 0.9) continue;
          let vehicle = game.spawnVehicle(kinds[i], new Vector3(x, ground, z), Math.atan2(dx, dz) + (Math.random() - 0.5) * 0.5, 9e3 + i);
          vehicle.controls = {
            throttle: 0,
            brake: 0,
            steer: 0,
            handbrake: true
          }, this.wrecks.push({
            v: vehicle,
            t: 0
          });
        }
      } else if (level <= 0.002 && this.wrecks.length) {
        let playerPos = game.playerPos;
        this.wrecks = this.wrecks.filter((wreck) => game.vehicles.has(wreck.v) ? game.ride === wreck.v || Math.hypot(wreck.v.position.x - playerPos.x, wreck.v.position.z - playerPos.z) < 80 || (game.removeVehicle(wreck.v), false) : false);
      }
    }
  }
}

class Fail extends Error {
  name = `Fail`;
}
class MissionAbort extends Error {
  name = `MissionAbort`;
}
const placeOf = (target) => typeof target === "string" ? pLACES[target] : target;
function placeNear(place, offset = 0, clearance = 1.1) {
  let target = placeOf(place),
    start = blockPoint(target.x, target.z, clearance);
  for (let step = 0; step <= 36; step += 3) for (let dist of step ? [offset + step, offset - step] : [offset]) {
    let candidate = blockPoint(start.x + start.t[0] * dist, start.z + start.t[1] * dist, clearance);
    if (!atJunction(candidate.x, candidate.z)) return {
      ...candidate,
      out: clearance
    };
  }
  return {
    ...blockPoint(start.x + start.t[0] * offset, start.z + start.t[1] * offset, clearance),
    out: clearance
  };
}
function blockPoint(x, z, clearance) {
  let block = nearestOnStrips(mapData.blocks, x, z, -clearance),
    ry = wrapAngle(block.ry - Math.PI / 2),
    sin = Math.sin(ry),
    cos = Math.cos(ry);
  return {
    x: block.x,
    z: block.z,
    ry: ry,
    t: [sin, cos]
  };
}
let junctionCache = null;
function atJunction(x, z) {
  if (!junctionCache) {
    let counts = new Map(),
      widths = new Map();
    for (let edge of roadGraph.edges) for (let end of [edge.a, edge.b]) counts.set(end, (counts.get(end) ?? 0) + 1), widths.set(end, Math.max(widths.get(end) ?? 0, edge.width));
    junctionCache = roadGraph.nodes.filter((node) => (counts.get(node.id) ?? 0) >= 3 || node.busy || node.signal).map((node) => ({
      x: node.x,
      z: node.z,
      r: (widths.get(node.id) ?? 8) / 2 + 8
    }));
  }
  return junctionCache.some((junction) => Math.hypot(junction.x - x, junction.z - z) < junction.r);
}

const SKIP_HOLD = 0.7,
  DEFAULT_FOV = 50;
let activeStory = null;
const clearSubtitles = (game) => game.hud.clearSubs(),
  STRING_LITERAL = String.raw`"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\x60(?:[^\x60\\$]|\\.)*\x60`,
  SAY_PATTERN = new RegExp(String.raw`(?:\.say\(|\[)\s*(${STRING_LITERAL})\s*,\s*(${STRING_LITERAL})\s*[,)\]]`, `g`),
  ESCAPES = {
    n: `
`,
    t: `	`,
    r: `\r`
  },
  unescape = (token) => token.slice(1, -1).replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (match, escape) => escape[0] === `u` && escape.length > 1 ? String.fromCodePoint(parseInt(escape.replace(/[u{}]/g, ``), 16)) : escape[0] === `x` && escape.length === 3 ? String.fromCharCode(parseInt(escape.slice(1), 16)) : escape === `
` ? `` : ESCAPES[escape] ?? escape);
function extractSay(source) {
  let pairs = [];
  for (let match of source.matchAll(SAY_PATTERN)) pairs.push([unescape(match[1]), unescape(match[2])]);
  return pairs;
}
let storyVecA = new Vector3(),
  storyVecB = new Vector3(),
  storyVehicles = new Map();

class StoryDirector {
  g;
  cleanup = [];
  failChecks = [];
  aborted = false;
  tries = 0;
  starCap = 1 / 0;
  from = 0;
  onCheckpoint = null;
  skipping = false;
  inCut = 0;
  get inScene() {
    return this.inCut > 0;
  }
  lastQ = 1;
  dark = false;
  lifting = null;
  cutPending = false;
  cutEnd = -99;
  live = null;
  driftOn = false;
  master = null;
  cov = {
    who: ``,
    prev: ``,
    since: 0,
    single: ``,
    n: 0,
    line: 0,
    flip: 0
  };
  directing = false;
  talker = null;
  fetched = new Set();
  constructor(game) {
    this.g = game;
  }
  until(condition, limit = 1 / 0) {
    let promise = new Promise((resolve, reject) => {
      let elapsed = 0;
      this.g.tickers.add((dt) => {
        if (this.aborted) return reject(new MissionAbort()), true;
        for (let check of this.failChecks) {
          let message = check();
          if (message) return reject(new Fail(message)), true;
        }
        if (elapsed += dt, condition()) return resolve(true), true;
        if (elapsed >= limit) return resolve(false), true;
      });
    });
    return promise.catch(() => {}), promise;
  }
  wait(timeout) {
    return this.skipping ? (this.check(), Promise.resolve(false)) : (this.lift(), this.until(() => this.skipping, timeout));
  }
  fail(message) {
    throw new Fail(message);
  }
  failIf(check) {
    return this.failChecks.push(check), () => {
      this.failChecks = this.failChecks.filter((entry) => entry !== check);
    };
  }
  onEnd(callback) {
    this.cleanup.push(callback);
  }
  every(callback) {
    let active = true;
    this.g.tickers.add((dt) => {
      if (!active || this.aborted) return true;
      callback(dt);
    }), this.onEnd(() => active = false);
  }
  jolts(ride, onJolt, cooldown = 2) {
    let heat = 0,
      lastHit = ride.lastHit,
      lastSpeed = 0,
      airborne = 0;
    this.every((dt) => {
      heat = Math.max(0, heat - dt);
      let speed = Math.abs(ride.speed),
        hit = ride.lastHit !== lastHit && lastSpeed - speed > 2.5;
      lastHit = ride.lastHit, lastSpeed = speed, airborne = ride.contacts === 0 ? airborne + dt : 0, this.g.ride === ride && !this.g.locked && speed > 2 && heat <= 0 && (hit || Math.abs(ride.body.linvel().y) > 1.8 || airborne > 0.3) && (heat = cooldown, onJolt());
    });
  }
  timer(seconds, message = `Too late, macha.`) {
    let remaining = Math.round(seconds * (1 + 0.2 * Math.min(3, this.tries))),
      running = true;
    this.g.hud.timer(remaining), this.g.tickers.add((dt) => {
      if (!running || this.aborted) return true;
      if (this.g.locked || (remaining -= dt), this.g.hud.timer(Math.max(0, remaining)), remaining <= 0) return this.g.hud.timer(null), this.failChecks.push(() => message), true;
    });
    let cancel = () => (running && (running = false, this.g.hud.timer(null)), remaining);
    return this.onEnd(cancel), cancel;
  }
  bg(promise) {
    promise.catch(() => {});
  }
  checkpoint(index) {
    index <= this.from || (this.onCheckpoint?.(index), this.g.hud.toast(`Checkpoint`));
  }
  play(index) {
    return this.from < index;
  }
  async say(speaker, line, options) {
    if (this.check(), this.skipping || (this.prefetch(), this.direct(speaker), await this.ready(), this.skipping || activeStory && activeStory !== this)) return;
    this.check(), this.act(speaker);
    let index = ++this.cov.line,
      result = this.g.hud.say(speaker, line, options);
    return this.inCut && !options && line.length > 85 && this.react(speaker, index, line.length * 0.06), result;
  }
  async hold(timeout) {
    this.skipping || (await this.ready(), await this.wait(timeout));
  }
  async talk(lines) {
    for (let [speaker, line] of lines) await this.say(speaker, line);
  }
  async choice(options, config) {
    this.check(), this.skipping = false, await this.ready(), this.check();
    let game = this.g,
      wasLocked = game.locked;
    game.locked = true;
    try {
      return await game.hud.choice(options, config);
    } finally {
      wasLocked || (game.locked = false);
    }
  }
  async ready() {
    if (this.dark ? await this.lift() : this.lifting && (await this.lifting), this.cutPending && !this.skipping) {
      this.cutPending = false;
      let steady = 0,
        elapsed = 0;
      await new Promise((resolve) => this.g.tickers.add((dt) => {
        if (elapsed += dt, steady = dt < 0.045 ? steady + 1 : 0, steady >= 3 || elapsed > 1.2 || this.skipping || this.aborted) return resolve(), true;
      }));
    }
  }
  lift() {
    return this.dark ? (this.dark = false, this.lifting = this.g.hud.fade(false, 380).then(() => {
      this.lifting = null;
    }), this.lifting) : this.lifting ?? Promise.resolve();
  }
  markCut() {
    this.cutPending = true, this.g.snapStreams(), this.dark && this.lift();
  }
  step = 0;
  stepWhat = ``;
  goal = null;
  objective(text, options) {
    this.g.hud.setObjective(text, options), text && (this.step++, this.stepWhat = text.replace(/<[^>]+>/g, ``).toLowerCase().replace(/[^a-z ]/g, ``).trim().split(/\s+/).slice(0, 4).join(`-`).slice(0, 32), this.goal = null);
  }
  async call(who, lines, app = `Gumpu`) {
    this.check(), this.sfx(`callBeep`), this.g.hud.notify(app, `Incoming call · ${who}`, `Answered on the earphones. Eyes on the road.`), await this.until(() => false, 1.4);
    for (let [speaker, line] of lines) await this.say(speaker, line), await this.until(() => false, 0.25);
  }
  chatter(lines, config = {}) {
    let active = true,
      game = this.g,
      gap = config.gap ?? 1.2,
      canTalk = () => !game.locked && !this.inCut && !this.aborted && (!config.when || config.when());
    (async () => {
      if (config.delay && (await this.until(() => !active, config.delay)), config.phone && active) {
        if (await this.until(() => !active || canTalk()), !active) return;
        this.sfx(`callBeep`), game.hud.notify(config.phone.app ?? `Gumpu`, `Incoming call · ${config.phone.who}`, `Answered on the earphones. Eyes on the road.`), await this.until(() => !active, 1.4);
      }
      for (let [speaker, line] of lines) {
        if (await this.until(() => !active || canTalk()), !active) return;
        await game.hud.say(speaker, line), await this.until(() => !active, gap);
      }
    })().catch(() => {});
    let stop = () => {
      active = false;
    };
    return this.onEnd(stop), stop;
  }
  clear(x, z, margin = 0.45) {
    let phys = this.g.phys,
      ride = this.g.ride,
      blocked = (px, pz) => {
        for (let vehicle of this.g.vehicles) {
          if (vehicle === ride) continue;
          let half = vehicle.model.half,
            dx = px - vehicle.position.x,
            dz = pz - vehicle.position.z,
            cos = Math.cos(vehicle.heading),
            sin = Math.sin(vehicle.heading);
          if (Math.abs(dx * cos - dz * sin) < half.x + 0.2 && Math.abs(dx * sin + dz * cos) < half.z + 0.2) return true;
        }
        return false;
      },
      free = (px, pz) => {
        for (let [ox, oz] of [[0, 0], [margin, 0], [-margin, 0], [0, margin], [0, -margin], [margin * 0.7, margin * 0.7], [-margin * 0.7, -margin * 0.7], [margin * 0.7, -margin * 0.7], [-margin * 0.7, margin * 0.7]]) if (phys.groundY(px + ox, 2.4, pz + oz) > 0.45 || inOccluder(px + ox, pz + oz) || propAt(px + ox, pz + oz, 0.05) || blocked(px + ox, pz + oz)) return false;
        return true;
      };
    if (free(x, z)) return {
      x: x,
      z: z
    };
    for (let radius = 0.5; radius <= 10; radius += 0.5) {
      let steps = Math.max(8, Math.round(radius * 6));
      for (let i = 0; i < steps; i++) {
        let angle = i / steps * Math.PI * 2,
          px = x + Math.sin(angle) * radius,
          pz = z + Math.cos(angle) * radius;
        if (free(px, pz)) return {
          x: px,
          z: pz
        };
      }
    }
    return {
      x: x,
      z: z
    };
  }
  inside(kind, forward, right, turn = Math.PI) {
    let landmark = mapData.landmarks.find((entry) => entry.kind === kind);
    if (!landmark) throw Error(`no landmark ${kind}`);
    let cos = Math.cos(landmark.ry),
      sin = Math.sin(landmark.ry);
    return {
      x: landmark.x + forward * cos + right * sin,
      z: landmark.z - forward * sin + right * cos,
      ry: landmark.ry + turn
    };
  }
  resident(kind, id) {
    return window.__int?.resident(kind, id) ?? null;
  }
  crowdOf(kind) {
    return window.__int?.people(kind) ?? [];
  }
  async reach(place, label, options = {}) {
    let target = placeOf(place),
      radius = options.radius ?? 4;
    this.prefetch();
    let marker = {
      x: target.x,
      z: target.z,
      kind: options.kind ?? `objective`
    };
    this.objective(label, marker.kind), this.goal = target, this.g.markers.push(marker);
    let beacon = this.g.beacon(target.x, target.z),
      routeTimer = 99,
      holdOff = 0,
      wanted = typeof options.on == `object` && options.on.position.distanceTo(new Vector3(target.x, options.on.position.y, target.z)) < 3 ? options.on : null;
    wanted && (this.g.wanted = wanted);
    let lastRide = null,
      tickers = this.g.tickers,
      step = (dt) => {
        if (wanted) {
          marker.x = wanted.position.x, marker.z = wanted.position.z, beacon.position.set(marker.x, 0, marker.z);
          let ride = this.g.ride;
          ride && ride !== wanted && ride !== lastRide && ride.position.distanceTo(wanted.position) < 40 && !options.skip?.() && (lastRide = ride, holdOff = 4, this.g.hud.toast(`Not this one, macha: ${wanted.model.spec.twoWheeler ? `get on` : `get in`} the one with the marker. [F] to get ${ride.model.spec.twoWheeler ? `off` : `out`}.`, 4e3)), ride || (lastRide = null);
        }
        if ((routeTimer += dt) > 1.5) {
          routeTimer = 0;
          let playerPos = this.g.playerPos;
          this.g.route = Math.hypot(playerPos.x - target.x, playerPos.z - target.z) > 25 ? routePath(playerPos.x, playerPos.z, target.x, target.z, options.avoid) : void 0;
        }
        let playerPos = this.g.playerPos;
        if (Math.hypot(playerPos.x - target.x, playerPos.z - target.z) < radius && (holdOff -= dt) <= 0) {
          let message = options.on === `foot` && this.g.ride ? `Get off first: [F]` : options.on && options.on !== `foot` && !this.g.ride && !(typeof options.on == `object` && options.on.position.distanceTo(playerPos) < 5) ? `You need your ride for this.` : typeof options.on == `object` && this.g.ride && this.g.ride !== options.on ? `Wrong vehicle, macha.` : options.slow && this.g.ride && Math.abs(this.g.ride.speed) > 3 ? `Slow down and stop here.` : null;
          message && (this.g.hud.toast(message), holdOff = 4);
        }
        return this.aborted;
      };
    tickers.add(step);
    try {
      await this.until(() => {
        if (options.skip?.()) return true;
        let playerPos = this.g.playerPos;
        return !(Math.hypot(playerPos.x - target.x, playerPos.z - target.z) > radius || options.on === `foot` && this.g.ride || options.on === `vehicle` && !this.g.ride || options.on && typeof options.on == `object` && this.g.ride !== options.on || options.slow && this.g.ride && Math.abs(this.g.ride.speed) > 3);
      });
    } finally {
      tickers.delete(step), wanted && this.g.wanted === wanted && (this.g.wanted = null), this.g.markers.splice(this.g.markers.indexOf(marker), 1), this.g.route = void 0, beacon.removeFromParent();
    }
  }
  near(place, radius = 4) {
    let point = place instanceof Vector3 ? place : placeOf(place),
      playerPos = this.g.playerPos;
    return Math.hypot(playerPos.x - point.x, playerPos.z - point.z) < radius;
  }
  place(place, vehicle) {
    let game = this.g,
      target = placeOf(place);
    if (game.ride && game.ride !== vehicle && game.exitVehicle(), vehicle) {
      let spot = this.clear(target.x, target.z, 1.3);
      vehicle.teleport(new Vector3(spot.x, 0.3, spot.z), target.ry ?? vehicle.heading), game.ride !== vehicle && game.enterVehicle(vehicle);
    } else {
      let spot = this.clear(target.x, target.z);
      game.player.teleport(new Vector3(spot.x, 0.15, spot.z), target.ry ?? game.player.heading);
    }
    game.cam.yaw = game.playerHeading + Math.PI, game.cam.snap(), game.police?.clear(true);
  }
  npc(definition, place, name) {
    let target = placeOf(place),
      spot = this.clear(target.x, target.z),
      actor = new Pedestrian(this.g, typeof definition === "string" ? CAST[definition] : definition, new Vector3(spot.x, 0.15, spot.z), target.ry ?? 0);
    return actor.name = name, this.onEnd(() => actor.dispose()), name && this.failIf(() => actor.runOver ? `You ran over ${name}.` : null), actor;
  }
  critical(vehicle, name) {
    return vehicle.tough = this.tries > 0 ? 0.25 : 0.4, this.onEnd(() => {
      vehicle.tough = 1;
    }), this.failIf(() => !this.g.vehicles.has(vehicle) || vehicle.health <= 0 ? `${name} was wrecked.` : null), vehicle;
  }
  vehicle(kind, place, persist = false, colour = 1) {
    let target = placeOf(place),
      big = kind === `tanker` || kind === `bus`,
      margin = big ? 2 : 1.2,
      key = `${kind}@${Math.round(target.x)},${Math.round(target.z)}`,
      cached = persist ? storyVehicles.get(key) : void 0;
    cached && this.g.vehicles.has(cached) && cached !== this.g.ride && !cached.driver && Math.hypot(cached.position.x - target.x, cached.position.z - target.z) < 60 && this.g.removeVehicle(cached);
    let spot = this.clear(target.x, target.z, margin),
      taken = (point) => [...this.g.vehicles].some((other) => Math.hypot(other.position.x - point.x, other.position.z - point.z) < (big ? 5.5 : 3.2)),
      block = typeof place == `object` && `t` in place ? place : null,
      heading = target.ry ?? 0;
    if (block && taken(spot)) kerb: for (let step = 3; step <= 36; step += 3) for (let side of [step, -step]) {
      let candidate = blockPoint(target.x + block.t[0] * side, target.z + block.t[1] * side, block.out),
        cleared = this.clear(candidate.x, candidate.z, 0.8);
      if (surfaceAt(cleared.x, cleared.z) < 0.05 && Math.hypot(cleared.x - candidate.x, cleared.z - candidate.z) < 0.8 && !atJunction(cleared.x, cleared.z) && !taken(cleared)) {
        spot = cleared, heading = candidate.ry;
        break kerb;
      }
    }
    if (taken(spot)) search: for (let radius = 2; radius <= 14; radius += 1.5) for (let i = 0; i < 12; i++) {
      let angle = i / 12 * Math.PI * 2,
        cleared = this.clear(spot.x + Math.sin(angle) * radius, spot.z + Math.cos(angle) * radius, margin);
      if (!taken(cleared)) {
        spot = cleared;
        break search;
      }
    }
    let spawned = this.g.spawnVehicle(kind, new Vector3(spot.x, 0, spot.z), heading, colour);
    return this.own.add(spawned), persist ? storyVehicles.set(key, spawned) : this.onEnd(() => this.g.vehicles.has(spawned) && this.g.removeVehicle(spawned)), spawned;
  }
  own = new Set();
  clearWay(place, radius = 9) {
    let target = placeOf(place),
      game = this.g,
      cleared = game.traffic.clearAround(target.x, target.z, radius);
    for (let other of [...game.vehicles]) other !== game.ride && !this.own.has(other) && !other.driver && Math.hypot(other.position.x - target.x, other.position.z - target.z) < radius && (game.removeVehicle(other), cleared++);
    return cleared;
  }
  ride(actor, vehicle, seat = 1) {
    actor.enterVehicle(vehicle, seat);
    let left = false,
      leave = () => {
        left || (left = true, !actor.disposed && actor.vehicle && actor.leaveVehicle());
      };
    return this.onEnd(leave), leave;
  }
  async come(actor, vehicle, path = []) {
    let game = this.g,
      arriveGap = () => Math.max(2.4, vehicle.model.half.x + 1.5),
      distance = () => Math.hypot(actor.position.x - vehicle.position.x, actor.position.z - vehicle.position.z),
      isVisible = () => {
        let camera = game.r.camera,
          offset = storyVecA.copy(actor.position).sub(camera.position),
          length = offset.length();
        return length < 70 && offset.dot(camera.getWorldDirection(storyVecB)) > length * 0.55;
      };
    if (distance() <= arriveGap() || actor.disposed) return;
    actor.name && this.objective(`Wait for <b>${actor.name}</b>`);
    let startTime = game.time,
      lastRepath = -9,
      index = 0,
      bestCost = 1 / 0,
      bestCostTime = game.time;
    await this.until(() => {
      if (actor.disposed || distance() <= arriveGap()) return true;
      let dir = vehicle.forward(),
        along = dir.z,
        side = -dir.x,
        cost = distance() + path.slice(index).reduce((total, node, i, arr) => total + Math.hypot(node.x - (i ? arr[i - 1].x : actor.position.x), node.z - (i ? arr[i - 1].z : actor.position.z)), 0);
      if (cost < bestCost - 0.4 && (bestCost = cost, bestCostTime = game.time), game.time - startTime > (distance() > 45 ? 1.5 : 14) && !isVisible() || game.time - bestCostTime > 8) {
        let gap = vehicle.model.half.x + 1.1;
        return actor.walker.teleport(new Vector3(vehicle.position.x + along * gap, Math.max(0, vehicle.position.y) + 0.15, vehicle.position.z + side * gap), vehicle.heading), true;
      }
      if (index < path.length) {
        let node = path[index];
        if (Math.hypot(actor.position.x - node.x, actor.position.z - node.z) < 0.7 ? (index++, lastRepath = -9) : game.time - lastRepath > 0.8 && (lastRepath = game.time, actor.goTo(node.x, node.z, 1.6, true)), index < path.length) return false;
      }
      if (game.time - lastRepath > 0.8) {
        lastRepath = game.time;
        let gap = vehicle.model.half.x + 0.9,
          position = actor.position,
          lane = (position.x - vehicle.position.x) * along + (position.z - vehicle.position.z) * side >= 0 ? 1 : -1;
        actor.goTo(vehicle.position.x + along * gap * lane, vehicle.position.z + side * gap * lane, distance() > 9 ? 4.6 : 1.6);
      }
      return false;
    });
  }
  mark(source, kind = `person`) {
    let marker = {
      x: 0,
      z: 0,
      kind
    };
    this.g.markers.push(marker);
    let live = true;
    this.every(() => {
      if (!live) return;
      let point = source();
      marker.x = point.x, marker.z = point.z;
    });
    let remove = () => {
      live = false;
      let index = this.g.markers.indexOf(marker);
      index >= 0 && this.g.markers.splice(index, 1);
    };
    return this.onEnd(remove), remove;
  }
  async cutscene(run, options = {}) {
    let game = this.g;
    game.locked = true, this.inCut++, this.inCut === 1 && game.police.clear();
    let first = this.inCut === 1,
      dip = first && options.dip !== false,
      held = 0,
      watched = false,
      watch = (dt) => {
        if (this.aborted || !this.inCut) return true;
        watched = true, input.held(`Space`) ? held += dt : held = 0;
        let clicked = game.hud.skipClicked();
        this.skipping || game.hud.skipButton(Math.min(1, held / SKIP_HOLD)), (held > SKIP_HOLD || clicked) && !this.skipping && (this.skipping = true, game.hud.endSay?.(), audio.stopVoice(), game.hud.skipButton(null));
      };
    game.tickers.add(watch), first && (activeStory = this, clearSubtitles(game), this.prefetch(run.toString()), this.cov.who = ``, this.master = null);
    try {
      dip && !this.skipping && (await game.hud.fade(true, 220), this.check(), this.dark = true), first && game.ride && Math.abs(game.ride.speed) < 4 && game.exitVehicle(), game.hud.letterbox(true), first && (this.cutPending = false), await run(), this.dark && (await this.lift());
    } finally {
      this.inCut--;
      let skipped = this.skipping;
      if (this.skipping = false, game.tickers.delete(watch), watched && !this.inCut && game.hud.skipButton(null), first && this.act(``), first) {
        this.cutPending = false, this.cutEnd = game.time;
        let fadeIn = dip && !skipped && !this.aborted && !this.dark;
        this.lifting && (await this.lifting.catch(() => {})), fadeIn && (await game.hud.fade(true, 200)), game.camShot = null, game.cam.yaw = this.backYaw(), game.cam.snap(), game.hud.letterbox(false), activeStory === this && (activeStory = null), clearSubtitles(game), game.locked = false, (fadeIn || this.dark || dip) && (this.dark = false, this.lifting = null, game.hud.fade(false, fadeIn ? 340 : 200));
      } else game.camShot = null;
    }
  }
  backYaw() {
    let game = this.g,
      player = game.playerPos,
      base = game.playerHeading + Math.PI;
    for (let offset of [0, 1, -1, 2, -2, 4]) {
      let angle = base + offset * 0.7,
        sin = Math.sin(angle),
        cos = Math.cos(angle);
      if (![...game.npcs].some((npc) => {
        if (npc.disposed || npc.vehicle) return false;
        let dx = npc.position.x - player.x,
          dz = npc.position.z - player.z,
          ahead = dx * sin + dz * cos;
        return ahead > 0.2 && ahead < 3.8 && Math.abs(dx * cos - dz * sin) < 0.75;
      })) return angle;
    }
    return base;
  }
  shot(from, to, move, fov = DEFAULT_FOV) {
    let request = {
      from: this.pushOut(from),
      to,
      move,
      t: 0
    };
    this.g.camShot = request;
    let camera = this.g.r.camera;
    Math.abs(camera.fov - fov) > 0.01 && (camera.fov = fov, camera.updateProjectionMatrix()), this.markCut(), this.live = move ? null : this.drift(request), this.directing || (this.master = {
      from: request.from.clone(),
      to: to.clone()
    }, this.cov.single = ``), this.cov.since = this.g.time;
  }
  track(target) {
    this.live && (this.live.track = target ? {
      n: target,
      p: target.position
    } : null);
  }
  drift(request) {
    let phys = this.g.phys,
      from = request.from,
      dir = request.to.clone().sub(from),
      length = dir.length();
    if (length < 1) return null;
    dir.multiplyScalar(1 / length);
    let push = MathUtils.clamp((length - 2.2) * 0.12, 0, 0.5);
    push > 0 && (push = Math.min(push, Math.max(0, phys.rayStatic(from, dir, push + 0.5) - 0.5)));
    let flip = this.cov.flip++ % 2 ? 1 : -1,
      side = new Vector3(-dir.z * flip, 0, dir.x * flip).normalize(),
      lean = Math.min(0.2, Math.max(0, phys.rayStatic(from, side, 0.7) - 0.5));
    return this.driftOn || (this.driftOn = true, this.g.tickers.add((dt) => {
      if (this.aborted) return this.driftOn = false, true;
      let live = this.live,
        active = this.g.camShot;
      if (!live || active !== live.shot || !active) return;
      live.t += dt;
      let progress = Math.min(live.t / 8, 1),
        eased = 1 - (1 - progress) * (1 - progress);
      if (active.from.copy(live.from0).addScaledVector(live.push, eased).addScaledVector(live.side, eased), active.from.y += 0.012 * Math.sin(live.t * 0.8), live.track) {
        let look = this.head(live.track);
        active.to.lerp(look.setY(look.y - 0.2), 1 - Math.exp(-dt * 2.5));
      }
    })), {
      shot: request,
      from0: from.clone(),
      push: dir.multiplyScalar(push),
      side: side.multiplyScalar(lean),
      t: 0,
      track: null
    };
  }
  prefetch(source = this.g.story?.current?.run?.toString()) {
    if (!source || this.fetched.has(source)) return;
    this.fetched.add(source);
    let lines = extractSay(source);
    lines.length && audio.prefetchVO(lines);
  }
  person(name) {
    let game = this.g;
    if (!name) return null;
    if (name === `Arjun`) return game.ride || !game.player.rig.root.visible ? null : {
      n: null,
      p: game.player.position
    };
    let here = game.player.position;
    for (let npc of game.npcs) if (npc.name === name && !npc.disposed && !npc.vehicle && Math.hypot(npc.position.x - here.x, npc.position.z - here.z) < 9) return {
      n: npc,
      p: npc.position
    };
    return null;
  }
  head(target) {
    let bone = (target.n ? target.n.rig : this.g.player.rig).root.getObjectByName(`Head`);
    return bone ? bone.getWorldPosition(new Vector3()) : target.p.clone().setY(target.p.y + 1.6);
  }
  direct(name) {
    let game = this.g,
      previous = this.cov.who;
    if (!this.inCut || this.skipping || !name || (this.cov.who = name, previous && previous !== name && (this.cov.prev = previous), !this.live || game.camShot !== this.live.shot || !previous || previous === name || game.time - this.cov.since < 2)) return;
    let subject = this.person(name),
      other = this.person(previous) ?? (name === `Arjun` ? null : this.person(`Arjun`));
    if (subject && other && subject.p !== other.p) {
      if (this.cov.single && this.master && ++this.cov.n % 3 == 0) return this.cutTo(this.master.from.clone(), this.master.to.clone(), ``);
      this.single(subject, other, name);
    }
  }
  single(subject, other, name) {
    let head = this.head(subject),
      head2 = this.head(other),
      axis = head2.clone().sub(head).setY(0);
    if (axis.lengthSq() < 0.04) return false;
    axis.normalize();
    let baseAngle = Math.atan2(axis.x, axis.z),
      eye = head.clone().setY(head.y - 0.2),
      scratch = new Vector3(),
      bystanders = [this.g.player.position, ...[...this.g.npcs].filter((npc) => !npc.disposed && !npc.vehicle).map((npc) => npc.position)].filter((point) => point !== subject.p && point !== other.p && point.distanceToSquared(head) < 100),
      rayDistance = (from, to, point) => {
        let dir = scratch.copy(to).sub(from),
          t = MathUtils.clamp(point.clone().sub(from).dot(dir) / dir.lengthSq(), 0, 1);
        return from.clone().addScaledVector(dir, t).distanceTo(point);
      },
      best = null,
      bestScore = 0,
      log = [],
      height = Math.max(head.y + 0.05, subject.p.y + 1.45);
    search: for (let angleDeg of [42, -42, 56, -56, 70, -70, 28, -28]) for (let radius of [3, 2.6, 3.5]) {
      let angle = baseAngle + angleDeg * Math.PI / 180,
        spot = new Vector3(head.x + Math.sin(angle) * radius, height, head.z + Math.cos(angle) * radius);
      if (spot.distanceTo(head2) < 2 || rayDistance(spot, eye, head2) < 0.5) {
        log.push(-1);
        continue;
      }
      if (bystanders.some((point) => {
        let raised = point.clone().setY(point.y + 1.1);
        return spot.distanceTo(raised) < 1.3 || rayDistance(spot, eye, raised) < 0.55 && raised.distanceTo(spot) < eye.distanceTo(spot);
      })) {
        log.push(-2);
        continue;
      }
      let score = this.clearness(spot, [head]);
      if (log.push(+score.toFixed(2)), score > bestScore + 0.02 && (bestScore = score, best = spot), score >= 0.97) break search;
    }
    if (window.__kitCov?.push({
      name,
      top: +bestScore.toFixed(2),
      log
    }), !best || bestScore < 0.88) return false;
    this.cutTo(best, eye, name), this.live && (this.live.track = subject);
    let pose = other.n ? other.n.pose : ``;
    return other.n && !other.n.disposed && (pose === `idle` || pose === `talk`) ? other.n.face(head.x, head.z) : other.n || this.turnPlayer(head), true;
  }
  cutTo(from, to, name) {
    this.directing = true;
    try {
      this.shot(from, to);
    } finally {
      this.directing = false;
    }
    this.cov.single = name;
  }
  turnPlayer(target) {
    let player = this.g.player,
      position = player.position,
      heading = Math.atan2(target.x - position.x, target.z - position.z);
    Math.abs(Math.atan2(Math.sin(heading - player.heading), Math.cos(heading - player.heading))) > 0.45 && player.teleport(position.clone(), heading);
  }
  async react(name, line, timeout) {
    if (await this.until(() => this.skipping || this.cov.line !== line, timeout * 0.55).catch(() => {}), this.skipping || this.aborted || this.cov.line !== line || !this.live || this.g.camShot !== this.live.shot || this.g.time - this.cov.since < 2.4) return;
    let subject = this.person(name);
    if (!subject) return;
    let counterpart = name !== `Arjun` && this.person(`Arjun`) ? `Arjun` : this.cov.prev && this.cov.prev !== name && this.person(this.cov.prev) ? this.cov.prev : ``,
      other = counterpart ? this.person(counterpart) : null;
    other && (this.cov.single === name ? !this.single(other, subject, counterpart) && this.master && this.cutTo(this.master.from.clone(), this.master.to.clone(), ``) : this.single(subject, other, name));
  }
  cover(name) {
    let subject = this.person(name),
      other = this.person(this.cov.who === name ? this.cov.prev : this.cov.who);
    subject && other && subject.p !== other.p && this.single(subject, other, name) && (this.cov.prev = this.cov.who, this.cov.who = name);
  }
  act(name) {
    let game = this.g,
      talker = this.talker;
    if (talker && talker.n && !talker.n.disposed && talker.n.pose === (talker.was === `chair` ? `sittalk` : `talk`) && (talker.n.pose = talker.was), talker && !talker.n && !game.player.loco && (game.player.loco = true), this.talker = null, !this.inCut || !name) return;
    if (name === `Arjun`) {
      if (game.ride || !game.player.rig.root.visible || !game.player.loco) return;
      game.player.loco = false, game.player.rig.anim = `talk`, this.talker = {
        n: null,
        was: ``
      };
      return;
    }
    let npc = this.person(name)?.n;
    if (!npc) return;
    let actor = npc;
    actor.mode === `idle` && actor.pose === `idle` && (this.talker = {
      n: npc,
      was: actor.pose
    }, actor.pose = `talk`);
  }
  pushOut(spot, clearance = 0.8) {
    let people = [this.g.player.position, ...[...this.g.npcs].filter((npc) => !npc.disposed && !npc.vehicle).map((npc) => npc.position)];
    for (let person of people) {
      if (spot.y > person.y + 2.3 || spot.y < person.y - 0.2) continue;
      let dx = spot.x - person.x,
        dz = spot.z - person.z,
        dist = Math.hypot(dx, dz);
      if (dist < clearance) {
        let scale = dist < 0.001 ? 0 : clearance / dist;
        spot.x = dist < 0.001 ? person.x + clearance : person.x + dx * scale, spot.z = dist < 0.001 ? person.z : person.z + dz * scale;
      }
    }
    return spot;
  }
  clearness(spot, avoid) {
    let phys = this.g.phys,
      rayDistance = (origin, direction, maxDistance, ignore) => Math.min(phys.rayStatic(origin, direction, maxDistance), occluders(origin, direction, maxDistance, ignore));
    for (let vehicle of this.g.vehicles) {
      let half = vehicle.model.half,
        dx = spot.x - vehicle.position.x,
        dz = spot.z - vehicle.position.z,
        cos = Math.cos(vehicle.heading),
        sin = Math.sin(vehicle.heading);
      if (Math.abs(dx * cos - dz * sin) < half.x + 0.7 && Math.abs(dx * sin + dz * cos) < half.z + 0.7 && spot.y < vehicle.position.y + half.y * 2 + 0.6) return 0.1;
    }
    let score = 1;
    for (let point of avoid) for (let drop of [0, -0.45]) {
      let dir = new Vector3(point.x, point.y + drop, point.z).clone().sub(spot),
        dist = dir.length();
      if (dist < 0.6) {
        score = Math.min(score, 0.2);
        continue;
      }
      let clear = rayDistance(spot, dir.normalize(), dist - 0.15, point);
      score = Math.min(score, clear / (dist - 0.15));
    }
    for (let [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let clear = rayDistance(spot, {
        x,
        y: 0,
        z
      }, 0.6);
      clear < 0.6 && (score = Math.min(score, 0.6 * (clear / 0.6) ** 0.5));
    }
    let centroid = new Vector3();
    avoid.forEach((point) => centroid.add(point)), centroid.multiplyScalar(1 / avoid.length);
    let toCentroid = centroid.clone().sub(spot),
      centroidDist = toCentroid.length();
    if (centroidDist > 0.6) {
      let yaw = Math.atan2(toCentroid.x, toCentroid.z),
        pitch = Math.asin(MathUtils.clamp(toCentroid.y / centroidDist, -1, 1)),
        blocked = 0,
        samples = 0;
      for (let yawOffset of [-0.43, -0.21, 0, 0.21, 0.43]) for (let pitchOffset of [-0.25, 0, 0.25]) {
        let angle = yaw + yawOffset,
          elevation = pitch + pitchOffset,
          cos = Math.cos(elevation),
          clear = rayDistance(spot, {
            x: Math.sin(angle) * cos,
            y: Math.sin(elevation),
            z: Math.cos(angle) * cos
          }, centroidDist);
        samples++, clear < centroidDist * 0.8 && blocked++;
      }
      score = Math.min(score, 1 - Math.max(0, blocked / samples - 0.13) * 3);
      let closed = 0,
        total = 0;
      for (let ring = -4; ring <= 4; ring++) for (let pitchOffset of [-0.2, 0, 0.2]) {
        let angle = yaw + ring * 0.15,
          elevation = pitch + pitchOffset,
          cos = Math.cos(elevation);
        total++, occluders(spot, {
          x: Math.sin(angle) * cos,
          y: Math.sin(elevation),
          z: Math.cos(angle) * cos
        }, centroidDist + 0.5) < centroidDist + 0.5 && closed++;
      }
      score = Math.min(score, 1 - closed / total * 0.9);
    }
    let ringBlocked = 0;
    for (let i = 0; i < 8; i++) {
      let angle = i / 8 * Math.PI * 2;
      rayDistance(spot, {
        x: Math.sin(angle),
        y: 0,
        z: Math.cos(angle)
      }, 2) < 2 && ringBlocked++;
    }
    return ringBlocked && (score = Math.min(score, 0.96 - 0.01 * ringBlocked)), rayDistance(spot, {
      x: 0,
      y: 1,
      z: 0
    }, 0.8) < 0.8 && (score = Math.min(score, 0.8)), phys.groundY(spot.x, spot.y, spot.z) > spot.y - 0.8 && (score = Math.min(score, 0.5)), score >= 0.85 && (score = Math.min(score, this.meshClear(spot, avoid))), score;
  }
  rc = new Raycaster();
  meshClear(spot, avoid) {
    let ray = this.rc,
      scene = this.g.r.scene,
      playerRig = this.g.player.rig.root,
      visible = (object) => {
        for (; object; object = object.parent) if (!object.visible || object === playerRig) return false;
        return true;
      },
      probe = (direction, maxDistance) => {
        ray.set(spot, direction), ray.near = 0.2, ray.far = maxDistance;
        let hits = [];
        try {
          hits = ray.intersectObject(scene, true);
        } catch {
          return maxDistance;
        }
        let hit = hits.find((entry) => {
          let object = entry.object,
            material = Array.isArray(object.material) ? object.material[0] : object.material;
          return !(!object.isMesh || object.isSkinnedMesh || !visible(object) || material && (material.blending !== 1 || material.transparent && !material.depthWrite));
        });
        return hit ? hit.distance : maxDistance;
      },
      score = 1,
      centroid = new Vector3();
    for (let point of avoid) {
      centroid.add(point);
      let dir = point.clone().sub(spot),
        dist = dir.length();
      if (dist < 1.2) continue;
      let clear = probe(dir.multiplyScalar(1 / dist), dist - 0.6);
      clear < dist - 0.6 && (score = Math.min(score, clear / dist * 0.6));
    }
    centroid.multiplyScalar(1 / avoid.length).sub(spot);
    let centroidDist = centroid.length();
    if (score > 0.6 && centroidDist > 1.5) {
      let yaw = Math.atan2(centroid.x, centroid.z),
        pitch = Math.asin(MathUtils.clamp(centroid.y / centroidDist, -1, 1)),
        cos = Math.cos(pitch),
        blocked = 0;
      for (let yawOffset of [-0.32, -0.16, 0, 0.16, 0.32]) probe(new Vector3(Math.sin(yaw + yawOffset) * cos, Math.sin(pitch), Math.cos(yaw + yawOffset) * cos), centroidDist * 0.6) < centroidDist * 0.6 && blocked++;
      if (blocked >= 2 && (score = Math.min(score, 0.85 - 0.08 * blocked)), avoid.length > 1) {
        let dir = centroid.clone().setY(centroid.y - 0.45),
          dist = dir.length();
        dir.multiplyScalar(1 / dist), probe(dir, dist * 0.98) < dist * 0.98 ? score = Math.min(score, 0.7) : occluders(spot, dir, dist + 1.6) < dist + 1.6 && (score = Math.min(score, 0.75));
      }
    }
    return score;
  }
  best(candidates, lookAt, avoid) {
    let chosen = candidates[0],
      bestScore = -1;
    for (let spot of candidates) {
      let score = this.clearness(spot, avoid);
      if (score >= 0.97) {
        chosen = spot, bestScore = score;
        break;
      }
      score > bestScore && (bestScore = score, chosen = spot);
    }
    this.shot(chosen, lookAt);
  }
  two(from, to, side = 1) {
    this.over(from, to, side, 1.55, false, true);
  }
  over(from, to, side = 1, height = 1.55, i = false, a = false) {
    let start = performance.now(),
      axis = to.clone().sub(from).setY(0).normalize(),
      cross = new Vector3(-axis.z, 0, axis.x),
      headFrom = from.clone().setY(from.y + 1.6),
      headTo = to.clone().setY(to.y + height),
      mid = headFrom.clone().add(headTo).multiplyScalar(0.5),
      at = (anchor, along, sideParam, lateral, y) => anchor.clone().addScaledVector(axis, along).addScaledVector(cross, lateral * sideParam).setY(anchor.y + y),
      candidates = [at(from, -1.8, side, 0.75, 1.75), at(from, -1.8, -side, 0.75, 1.75), at(to, 1.8, side, 0.75, 1.75), at(to, 1.8, -side, 0.75, 1.75), mid.clone().addScaledVector(cross, 3.8 * side).setY(from.y + 1.7), mid.clone().addScaledVector(cross, -3.8 * side).setY(from.y + 1.7), at(from, -3.2, side, 1.6, 3.4), at(from, -3.2, -side, 1.6, 3.4)],
      order = a ? [4, 5, 6, 7, 0, 1, 2, 3] : i ? [6, 7, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6, 7],
      lookAt = (index) => index < 2 ? headTo : index < 4 ? headFrom : mid,
      chosen = 0,
      bestScore = -1;
    for (let index of order) {
      let score = this.clearness(candidates[index], [headFrom, headTo]);
      if (score >= 0.97) {
        chosen = index, bestScore = score;
        break;
      }
      score > bestScore && (bestScore = score, chosen = index);
    }
    let spot = candidates[chosen],
      look = lookAt(chosen);
    if (bestScore < 0.9) for (let [radius, lift] of [[3.2, 1.8], [4.6, 2.2], [6, 3], [4.6, 3.6]]) for (let k = 0; k < 12; k++) {
      let angle = k / 12 * Math.PI * 2,
        candidate = mid.clone().add(new Vector3(Math.sin(angle) * radius, 0, Math.cos(angle) * radius)).setY(from.y + lift),
        score = this.clearness(candidate, [headFrom, headTo]);
      score > bestScore + 0.02 && (bestScore = score, spot = candidate, look = mid);
    }
    if (this.lastQ = bestScore, bestScore < 0.5) {
      this.g.camShot = null, this.g.cam.yaw = Math.atan2(axis.x, axis.z) + Math.PI, this.g.cam.snap(), this.markCut();
      return;
    }
    this.shot(spot, look.clone());
    let elapsed = performance.now() - start;
    elapsed > 40 && console.warn(`[kit] over() took ${elapsed.toFixed(0)} ms (q ${bestScore.toFixed(2)})`);
  }
  close(npc, dist = 2.7) {
    let position = npc.position,
      headA = position.clone().setY(position.y + 1.5),
      headB = position.clone().setY(position.y + 1.3),
      candidates = [20, -20, 50, -50, 80, -80, 115, -115].map((offset) => {
        let toPlayer = this.g.player.position.clone().sub(position).setY(0).normalize(),
          angle = Math.atan2(toPlayer.x, toPlayer.z) + offset * Math.PI / 180;
        return new Vector3(position.x + Math.sin(angle) * dist, position.y + 1.65, position.z + Math.cos(angle) * dist);
      });
    this.best(candidates, headB, [headA]);
  }
  face(npc, dist = 1.75) {
    if (npc.vehicle || npc.disposed || this.g.ride) return;
    let player = this.g.player,
      origin = player.position,
      target = npc.position,
      dx = target.x - origin.x,
      dz = target.z - origin.z,
      span = Math.hypot(dx, dz),
      overlapsVehicle = (x, z) => [...this.g.vehicles].some((vehicle) => {
        let half = vehicle.model.half,
          vx = x - vehicle.position.x,
          vz = z - vehicle.position.z,
          cos = Math.cos(vehicle.heading),
          sin = Math.sin(vehicle.heading);
        return Math.abs(vx * cos - vz * sin) < half.x + 1 && Math.abs(vx * sin + vz * cos) < half.z + 1;
      }),
      blockedOrigin = (() => {
        let cleared = this.clear(target.x, target.z);
        return Math.hypot(cleared.x - target.x, cleared.z - target.z) > 0.01;
      })(),
      free = (x, z) => !overlapsVehicle(x, z),
      sightline = (x, z) => {
        let eye = new Vector3(origin.x, origin.y + 1.1, origin.z),
          dir = new Vector3(x - origin.x, 0, z - origin.z),
          dist = dir.length();
        return dist < 0.3 || (dir.multiplyScalar(1 / dist), occluders(eye, dir, dist) >= dist - 0.3);
      };
    if (span < 1.2 || span > 3 || blockedOrigin || !free(target.x, target.z) || !sightline(target.x, target.z)) {
      span < 0.05 && (dx = Math.sin(player.heading), dz = Math.cos(player.heading), span = 1);
      let angle = Math.atan2(dx, dz),
        chosen = this.clear(origin.x + dx / span * dist, origin.z + dz / span * dist);
      for (let offset of [0, 1, -1, 2, -2, 3]) {
        let candidateAngle = angle + offset * Math.PI / 3,
          candidate = this.clear(origin.x + Math.sin(candidateAngle) * dist, origin.z + Math.cos(candidateAngle) * dist);
        if (Math.abs(Math.hypot(candidate.x - origin.x, candidate.z - origin.z) - dist) < 0.6 && free(candidate.x, candidate.z) && sightline(candidate.x, candidate.z)) {
          chosen = candidate;
          break;
        }
      }
      npc.walker.teleport(new Vector3(chosen.x, Math.max(target.y, 0.15), chosen.z), Math.atan2(origin.x - chosen.x, origin.z - chosen.z)), dx = chosen.x - origin.x, dz = chosen.z - origin.z;
    }
    npc.face(origin.x, origin.z), player.teleport(origin.clone(), Math.atan2(dx, dz));
  }
  async establish(point, timeout = 2.6, heading) {
    if (this.skipping) return;
    let eye = point.clone().setY(point.y + 1.3),
      base = heading ?? this.g.player.heading + Math.PI,
      chosen = null,
      bestScore = -1;
    search: for (let [radius, lift] of [[13, 4.5], [10, 3.5], [17, 7]]) for (let step = 0; step < 8; step++) {
      let angle = base + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * (Math.PI / 4.5),
        candidate = new Vector3(point.x + Math.sin(angle) * radius, point.y + lift, point.z + Math.cos(angle) * radius),
        score = this.clearness(candidate, [eye]);
      if (score > bestScore + 0.02 && (bestScore = score, chosen = candidate), score >= 0.97) break search;
    }
    !chosen || bestScore < 0.7 || (this.shot(chosen, eye, chosen.clone().lerp(eye, 0.14), 48), await this.ready(), await this.wait(timeout));
  }
  wide(point, dist, angleDeg, height = 2.2, i) {
    let angle = angleDeg * Math.PI / 180,
      origin = new Vector3(point.x, height, point.z),
      dir = new Vector3(Math.sin(angle), 0, Math.cos(angle)),
      hit = this.g.phys.rayStatic(origin, dir, dist),
      spot = origin.clone().addScaledVector(dir, Math.max(1.5, Math.min(dist, hit - 0.4))),
      look = point.clone().setY(point.y + 1.3);
    this.shot(spot, look, i ? origin.clone().addScaledVector(dir, Math.max(1.5, Math.min(dist, hit - 0.4) * i)).setY(height * 0.9) : void 0);
  }
  hour(h) {
    this.g.q.has(`hour`) || (this.g.weather.fixedHour = h);
  }
  rain(value) {
    this.g.weather.targetRain = value;
  }
  music(name) {
    audio.music(name);
  }
  sfx(name, position) {
    audio.play(name, position ? {
      pos: position
    } : void 0);
  }
  check() {
    if (this.aborted) throw new MissionAbort();
  }
  end() {
    this.aborted = true;
    for (let callback of this.cleanup.reverse()) try {
      callback();
    } catch {}
    this.cleanup = [], this.failChecks = [], this.g.hud.timer(null), this.objective(null);
  }
}
function Ch(spec = {}) {
  let found = spec.landmark ? mapData.landmarks.find((entry) => entry.kind === spec.landmark) : spec.place ? pLACES[spec.place] : void 0;
  return {
    x: found?.x ?? spec.x ?? 0,
    z: found?.z ?? spec.z ?? 0,
    ry: found?.ry ?? 0
  };
}
var wh = (config) => {
  let at = Ch(config.at);
  return new rig3(config.cam, new Vector3(at.x, 0, at.z), config.dur, at.ry);
};
function Th(config, time) {
  return wh(config).pose(Math.min(Math.max(time, 0), config.dur), 0);
}
function Eh(director, config, focus) {
  let game = director.g,
    rig = wh(config);
  focus && (rig.target = focus);
  let state = {
      pos: new Vector3(),
      look: new Vector3(),
      fov: 50,
      roll: 0,
      focus: null
    },
    elapsed = 0,
    clearTraffic = config.clear ?? !!focus;
  rig.pose(0, 0, state), clearTraffic && jh(game, state), kh(director, state);
  let shot = {
    from: state.pos.clone(),
    to: state.look.clone(),
    t: 0
  };
  game.camShot = shot, director.markCut();
  let camera = game.r.camera,
    syncFov = () => {
      Math.abs(camera.fov - state.fov) > 0.01 && (camera.fov = state.fov, camera.updateProjectionMatrix());
    };
  syncFov();
  let live = true,
    traffic = game.traffic,
    blockId = 0,
    lastBlock = new Vector3(1e9, 0, 0),
    updateBlock = () => {
      let nearGround = state.pos.y - Math.max(0, game.phys.groundY(state.pos.x, state.pos.y + 1, state.pos.z) || 0) < 5;
      nearGround && state.pos.distanceTo(lastBlock) < 3 || (blockId && (traffic.unblock(blockId), blockId = 0, lastBlock.set(1e9, 0, 0)), nearGround && (blockId = traffic.block(state.pos.x, state.pos.z, 2.6), lastBlock.copy(state.pos)));
    };
  updateBlock(), director.onEnd(() => {
    blockId &&= (traffic.unblock(blockId), 0);
  }), director.every((dt) => {
    !live || game.camShot !== shot ? (live && blockId && (traffic.unblock(blockId), blockId = 0), live = false) : (elapsed += dt, rig.pose(Math.min(elapsed, config.dur), dt, state), updateBlock(), clearTraffic && jh(game, state), shot.from.copy(state.pos), shot.to.copy(state.look), shot.t = 0, syncFov());
  });
  let promise = director.wait(config.dur).then(() => void 0);
  return promise.catch(() => {}), promise;
}
var Dh = new Set(),
  Oh = false;
function kh(director, state, focus) {
  let game = director.g;
  for (let entry of Dh) entry.model.root.visible = true;
  Dh.clear(), Oh || (Oh = true, director.onEnd(() => {
    Oh = false;
    for (let entry of Dh) entry.model.root.visible = true;
    Dh.clear();
  }));
  let dx = state.look.x - state.pos.x,
    dz = state.look.z - state.pos.z,
    planar = Math.hypot(dx, dz) || 1,
    dist = state.pos.distanceTo(state.look),
    traffic = game.traffic,
    inShot = (position, range) => {
      let rx = position.x - state.pos.x,
        rz = position.z - state.pos.z,
        r = Math.hypot(rx, rz);
      return r < range && (r < 2.5 || (rx * dx + rz * dz) / (r * planar) > 0.35);
    };
  for (let car of [...traffic.cars]) game.ride !== car.v && car.v !== focus && inShot(car.v.position, Math.min(8, dist * 0.6)) && traffic.remove(car);
  for (let vehicle of game.vehicles) vehicle !== game.ride && vehicle !== focus && vehicle.model.root.visible && inShot(vehicle.position, Math.min(6, dist * 0.5)) && (vehicle.model.root.visible = false, Dh.add(vehicle));
}
var Ah = new Vector3();
function jh(game, state) {
  let dir = Ah.copy(state.pos).sub(state.look),
    dist = dir.length();
  if (dist < 0.5) return;
  dir.multiplyScalar(1 / dist);
  let hit = game.phys.rayStatic(state.look, dir, dist);
  hit > 0.05 && hit < dist && state.pos.copy(state.look).addScaledVector(dir, Math.max(0.5, hit - 0.6));
}
function Mh(game, x, z) {
  let player = game.player;
  if (Math.hypot(player.position.x - x, player.position.z - z) < 20) return;
  let ground = game.phys.groundY(x, 3, z);
  player.teleport(new Vector3(x, Number.isFinite(ground) ? Math.max(ground, 0) + 0.15 : 0.15, z)), game.traffic.warm = true;
}
function Nh(game, x, z, range) {
  let traffic = game.traffic;
  for (let car of [...traffic.cars]) Math.hypot(car.v.position.x - x, car.v.position.z - z) < range && game.ride !== car.v && traffic.remove(car);
}
async function Ph(director, shots, frames = 3, onProgress) {
  let game = director.g;
  for (let [index, shot] of shots.entries()) {
    game.camShot = {
      from: shot.pos.clone(),
      to: shot.look.clone(),
      t: 0
    }, game.r.camera.fov = shot.fov, game.r.camera.updateProjectionMatrix(), game.snapStreams();
    let waited = 0,
      start = performance.now();
    await director.until(() => ++waited <= frames ? false : !art3.nearPending(40) || performance.now() - start > 300), onProgress?.(index + 1, shots.length);
  }
}
function Fh(points, passes = 2) {
  let current = points;
  for (let pass = 0; pass < passes; pass++) {
    let next = [current[0]];
    for (let index = 0; index < current.length - 1; index++) {
      let [ax, az] = current[index],
        [bx, bz] = current[index + 1];
      next.push([ax * 0.75 + bx * 0.25, az * 0.75 + bz * 0.25], [ax * 0.25 + bx * 0.75, az * 0.25 + bz * 0.75]);
    }
    next.push(current[current.length - 1]), current = next;
  }
  return current;
}
var Ih = class {
  k;
  model;
  shim;
  driver;
  riders = [];
  s = 0;
  v = 0;
  heading = 0;
  path = [[0, 0], [0, 1]];
  cum = [0, 1];
  body;
  alive = true;
  wheelbase;
  spin = 0;
  pitch = 0;
  gen = 0;
  constructor(director, seats = 3, riders = 6, passenger) {
    this.k = director;
    let game = director.g;
    this.model = assembleVehicle(`bus`, seats), game.r.scene.add(this.model.root);
    let model = this.model,
      root = model.root,
      wheelZ = model.wheels.map((wheel) => wheel.pivot.position.z);
    this.wheelbase = Math.max(3, Math.max(...wheelZ) - Math.min(...wheelZ));
    let self = this;
    this.shim = {
      model,
      driver: null,
      get position() {
        return root.position;
      },
      get quaternion() {
        return root.quaternion;
      },
      get heading() {
        return root.rotation.y;
      },
      get speed() {
        return self.v;
      },
      forward: (out) => out.set(Math.sin(root.rotation.y), 0, Math.cos(root.rotation.y))
    }, game.traffic.extra.push(this.shim);
    let hidden = new Vector3(0, -50, 0);
    this.driver = new Pedestrian(game, randomDriver(seats * 31 + 5), hidden.clone(), 0), this.driver.name = `Bus driver`, this.driver.enterVehicle(this.shim, 0);
    let seatCount = model.seats.length,
      seatList = Array.from({
        length: Math.max(0, seatCount - 1)
      }, (unused, index) => index + 1),
      order = [...seatList.filter((seat) => seat % 2), ...seatList.filter((seat) => !(seat % 2))];
    if (passenger) {
      let seat = order.splice(Math.min(1, order.length - 1), 1)[0] ?? 1;
      passenger.enterVehicle(this.shim, seat), this.riders.push(passenger);
    }
    for (let index = 0; index < Math.min(riders, order.length); index++) {
      let npc = new Pedestrian(game, randomPedestrian(seats * 97 + 13 + index), hidden.clone(), 0);
      npc.enterVehicle(this.shim, order[index]), this.riders.push(npc);
    }
    let half = model.half;
    this.body = game.phys.world.createRigidBody(rapier.RigidBodyDesc.kinematicPositionBased().setTranslation(0, -50, 0)), game.phys.world.createCollider(rapier.ColliderDesc.cuboid(half.x, half.y * 0.8, half.z).setTranslation(0, half.y, 0).setCollisionGroups(interactionGroups(GROUPS.VEHICLE, GROUPS.VEHICLE | GROUPS.PED | GROUPS.PLAYER)), this.body), director.onEnd(() => this.dispose());
  }
  setPath(path, start = 0, speed = 0) {
    this.path = path, this.cum = [0];
    for (let index = 1; index < path.length; index++) this.cum.push(this.cum[index - 1] + Math.hypot(path[index][0] - path[index - 1][0], path[index][1] - path[index - 1][1]));
    this.s = start, this.v = speed, this.pose(0, true);
  }
  get length() {
    return this.cum[this.cum.length - 1];
  }
  at(distance, out = new Vector2()) {
    let cum = this.cum,
      path = this.path;
    distance = Math.min(Math.max(distance, 0), cum[cum.length - 1]);
    let index = 0;
    for (; index < cum.length - 2 && cum[index + 1] < distance;) index++;
    let span = cum[index + 1] - cum[index] || 1,
      t = (distance - cum[index]) / span;
    return out.set(path[index][0] + (path[index + 1][0] - path[index][0]) * t, path[index][1] + (path[index + 1][1] - path[index][1]) * t);
  }
  pose(dt, snap = false) {
    let model = this.model,
      rear = this.at(this.s - this.wheelbase / 2, Lh),
      front = this.at(this.s + this.wheelbase / 2, Rh),
      heading = Math.atan2(front.x - rear.x, front.y - rear.y);
    front.distanceTo(rear) < 0.5 && (heading = this.heading);
    let delta = heading - this.heading;
    delta = Math.atan2(Math.sin(delta), Math.cos(delta));
    let prev = this.heading;
    this.heading = snap ? heading : this.heading + delta * Math.min(1, dt * 8);
    let centre = this.at(this.s, zh);
    model.root.position.set(centre.x, 0, centre.y), model.root.rotation.set(0, this.heading, 0), this.spin += this.v * dt / (model.wheels[0]?.radius ?? 0.5);
    let yawRate = dt > 0 ? Math.atan2(Math.sin(this.heading - prev), Math.cos(this.heading - prev)) / dt : 0,
      steer = MathUtils.clamp(Math.atan(yawRate * this.wheelbase / Math.max(this.v, 0.5)), -0.5, 0.5);
    for (let wheel of model.wheels) wheel.node.rotation.x = this.spin, wheel.front && (wheel.pivot.rotation.y = steer);
    this.body.setNextKinematicTranslation({
      x: centre.x,
      y: 0,
      z: centre.y
    }), this.body.setNextKinematicRotation({
      x: 0,
      y: Math.sin(this.heading / 2),
      z: 0,
      w: Math.cos(this.heading / 2)
    });
  }
  drive(options = {}) {
    let director = this.k,
      game = director.g,
      cruise = options.cruise ?? 8,
      stopAt = Math.min(options.stopAt ?? this.length, this.length),
      accel = options.accel ?? 0.9,
      brake = options.brake ?? 1.15,
      done = false,
      stuck = 0,
      generation = ++this.gen;
    return new Promise((resolve) => {
      director.every((dt) => {
        if (done || !this.alive) return;
        if (generation !== this.gen) {
          done = true;
          return;
        }
        let remaining = stopAt - this.s,
          target = Math.min(cruise, Math.sqrt(Math.max(0, 2 * brake * remaining))),
          free = target,
          forward = Bh.set(Math.sin(this.heading), 0, Math.cos(this.heading)),
          position = this.model.root.position,
          half = this.model.half;
        for (let other of game.vehicles) {
          let dx = other.position.x - position.x,
            dz = other.position.z - position.z,
            ahead = dx * forward.x + dz * forward.z,
            lateral = Math.abs(dx * forward.z - dz * forward.x);
          if (ahead < 0 || ahead > 30 || lateral > half.x + other.model.half.x + 0.3) continue;
          let gap = ahead - half.z - other.model.half.z - 2.5;
          target = Math.min(target, Math.max(0, gap) * 0.7);
        }
        stuck = target < 0.3 && free > 1 ? stuck + dt : 0, stuck > 6 && (target = free);
        let delta = target - this.v;
        this.v += MathUtils.clamp(delta, -brake * 2.2 * dt, accel * dt), (remaining < 0.04 || remaining < 0.6 && this.v < 0.12) && (this.v = 0, this.s = stopAt), this.s += this.v * dt;
        let decel = -delta / Math.max(dt, 0.001);
        this.pitch += (MathUtils.clamp(decel * 0.004, -0.01, 0.014) - this.pitch) * Math.min(1, dt * 4), this.model.body.rotation.x = this.pitch, this.pose(dt), this.v === 0 && this.s >= stopAt - 1e-6 && (done = true, resolve());
      });
    });
  }
  jump(distance) {
    this.gen++, this.s = Math.min(Math.max(distance, 0), this.length), this.v = 0, this.pose(0, true), this.model.body.rotation.x = 0;
  }
  door(reach = 1.6) {
    let model = this.model,
      heading = this.heading,
      cos = Math.cos(heading),
      sin = Math.sin(heading),
      out = model.half.x + 0.35,
      along = model.half.z - 2.1,
      position = model.root.position,
      at = (offset) => new Vector3(position.x + offset * cos + along * sin, 0.15, position.z - offset * sin + along * cos);
    return {
      step: at(out),
      kerb: at(out + reach)
    };
  }
  alight(rider) {
    let index = this.riders.indexOf(rider);
    index >= 0 && this.riders.splice(index, 1), rider.leaveVehicle(), rider.walker.teleport(this.door().step, this.heading + Math.PI / 2);
  }
  dispose() {
    if (!this.alive) return;
    this.alive = false;
    let extra = this.k.g.traffic.extra,
      index = extra.indexOf(this.shim);
    index >= 0 && extra.splice(index, 1);
    for (let occupant of [this.driver, ...this.riders]) occupant.dispose();
    this.riders = [], this.model.root.removeFromParent();
    try {
      this.k.g.phys.world.removeRigidBody(this.body);
    } catch {}
  }
};
const Lh = new Vector2(),
  Rh = new Vector2(),
  zh = new Vector2(),
  Bh = new Vector3();
function Vh(origin, clearance, maxRoute = 340, maxReturn = 110) {
  let byId = new Map(roadGraph.nodes.map((node) => [node.id, node])),
    adjacency = new Map();
  for (let edge of roadGraph.edges) byId.has(edge.a) && byId.has(edge.b) && ((adjacency.get(edge.a) ?? adjacency.set(edge.a, []).get(edge.a)).push({
    e: edge,
    to: edge.b,
    fwd: true
  }), (adjacency.get(edge.b) ?? adjacency.set(edge.b, []).get(edge.b)).push({
    e: edge,
    to: edge.a,
    fwd: false
  }));
  let nearest = null;
  for (let edge of roadGraph.edges) {
    let a = byId.get(edge.a),
      b = byId.get(edge.b);
    if (!a || !b || edge.rank > 2) continue;
    let dx = b.x - a.x,
      dz = b.z - a.z,
      lenSq = dx * dx + dz * dz || 1,
      t = MathUtils.clamp(((origin.x - a.x) * dx + (origin.z - a.z) * dz) / lenSq, 0, 1),
      dist = Math.hypot(a.x + dx * t - origin.x, a.z + dz * t - origin.z) + edge.rank * 4;
    (!nearest || dist < nearest.d) && (nearest = {
      e: edge,
      t,
      d: dist
    });
  }
  if (!nearest) return null;
  let edge = nearest.e,
    from = byId.get(edge.a),
    to = byId.get(edge.b),
    px = from.x + (to.x - from.x) * nearest.t,
    pz = from.z + (to.z - from.z) * nearest.t,
    [startNode, endNode] = (to.z - from.z) * (origin.x - px) - (to.x - from.x) * (origin.z - pz) > 0 ? [from, to] : [to, from],
    walk = (a, b, steps, rank) => {
      let points = [],
        prev = a,
        current = b,
        travelled = 0;
      for (let guard = 0; guard < 200 && travelled < steps; guard++) {
        let dx = current.x - prev.x,
          dz = current.z - prev.z,
          len = Math.hypot(dx, dz) || 1,
          bestStep = null;
        for (let link of adjacency.get(current.id) ?? []) {
          if (link.to === prev.id) continue;
          let node = byId.get(link.to),
            lx = node.x - current.x,
            lz = node.z - current.z,
            llen = Math.hypot(lx, lz) || 1,
            dot = (dx * lx + dz * lz) / (len * llen),
            score = dot - Math.max(0, link.e.rank - rank) * 0.35;
          dot > 0.5 && (!bestStep || score > bestStep.score) && (bestStep = {
            to: link.to,
            score
          });
        }
        if (!bestStep) break;
        let next = byId.get(bestStep.to);
        travelled += Math.hypot(next.x - current.x, next.z - current.z), points.push([next.x, next.z]), prev = current, current = next;
      }
      return points;
    },
    backward = walk(endNode, startNode, maxRoute, edge.rank).reverse(),
    forward = walk(startNode, endNode, maxReturn, edge.rank),
    spine = [...backward, [startNode.x, startNode.z], [px, pz], [endNode.x, endNode.z], ...forward],
    cumulative = [0];
  for (let i = 1; i < spine.length; i++) cumulative.push(cumulative[i - 1] + Math.hypot(spine[i][0] - spine[i - 1][0], spine[i][1] - spine[i - 1][1]));
  let apex = cumulative[backward.length + 1],
    halfWidth = edge.width / 2,
    inner = Math.min(halfWidth - clearance - 0.5, Math.max(2.2, halfWidth / 2)),
    outer = Math.max(inner, halfWidth - clearance - 0.45),
    widthAt = (distance) => {
      let t = MathUtils.clamp(1 - Math.abs(distance - apex) / 45, 0, 1);
      return inner + (outer - inner) * t * t * (3 - 2 * t);
    },
    offset = spine.map((point, index) => {
      let before = spine[Math.max(0, index - 1)],
        after = spine[Math.min(spine.length - 1, index + 1)],
        ax = after[0] - before[0],
        az = after[1] - before[1],
        len = Math.hypot(ax, az) || 1,
        width = widthAt(cumulative[index]);
      return [point[0] + az / len * width, point[1] - ax / len * width];
    }),
    path = Fh(offset),
    apexPoint = offset[backward.length + 1],
    stopS = 0,
    bestDist = 1 / 0,
    travelled = 0;
  for (let i = 0; i < path.length - 1; i++) {
    let [ax, az] = path[i],
      [bx, bz] = path[i + 1],
      dx = bx - ax,
      dz = bz - az,
      seg = Math.hypot(dx, dz) || 1e-6,
      t = MathUtils.clamp(((apexPoint[0] - ax) * dx + (apexPoint[1] - az) * dz) / (seg * seg), 0, 1),
      dist = Math.hypot(ax + dx * t - apexPoint[0], az + dz * t - apexPoint[1]);
    dist < bestDist && (bestDist = dist, stopS = travelled + t * seg), travelled += seg;
  }
  return {
    path,
    stopS,
    road: edge.name,
    width: edge.width,
    rank: edge.rank
  };
}
function Hh(game, path, right, radius = 6) {
  let cumulative = [0];
  for (let i = 1; i < path.length; i++) cumulative.push(cumulative[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  let length = cumulative[cumulative.length - 1],
    sample = (distance) => {
      distance = Math.min(Math.max(distance, 0), length);
      let index = 0;
      for (; index < cumulative.length - 2 && cumulative[index + 1] < distance;) index++;
      let span = cumulative[index + 1] - cumulative[index] || 1,
        t = (distance - cumulative[index]) / span;
      return [path[index][0] + (path[index + 1][0] - path[index][0]) * t, path[index][1] + (path[index + 1][1] - path[index][1]) * t];
    },
    bad = [],
    soft = [],
    merge = (ranges, at) => {
      let last = ranges[ranges.length - 1];
      last && at - last[1] <= 1.01 ? last[1] = at : ranges.push([at, at]);
    };
  for (let at = 0; at <= length; at += 1) {
    let [ax, az] = sample(at - radius / 2),
      [bx, bz] = sample(at + radius / 2),
      [cx, cz] = sample(at),
      heading = Math.atan2(bx - ax, bz - az),
      cos = Math.cos(heading),
      sin = Math.sin(heading),
      isBad = false,
      isSoft = false;
    for (let [side, depth] of [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 0.5], [-1, 0.5], [1, -0.5], [-1, -0.5]]) {
      let x = cx + side * right.x * cos + depth * right.z * sin,
        z = cz - side * right.x * sin + depth * right.z * cos;
      game.phys.groundY(x, 3.2, z) > 0.4 ? isBad = true : inOccluder(x, z, 0) && (isSoft = true);
    }
    isBad ? merge(bad, at) : isSoft && merge(soft, at);
  }
  return {
    bad,
    soft,
    length
  };
}
var Uh = 1 / 60;
function Wh(director) {
  let game = director.g,
    savedRandom = Math.random,
    active = true,
    credit = 0;
  Math.random = seededRandom(6592), game.traffic.calm = true, CrowdManager.calm = true;
  let savedAutoQuality = game.r.autoQuality;
  game.r.autoQuality = false, game.lockstep = (dt) => dt < 0 ? +(credit >= Uh * 0.75) : (credit = Math.min(credit + dt, Uh * 3), credit < Uh * 0.75 ? 0 : (credit -= Uh, Uh));
  let end = () => {
    active && (active = false, Math.random = savedRandom, game.traffic.calm = false, CrowdManager.calm = false, game.lockstep = null, game.r.autoQuality = savedAutoQuality);
  };
  return director.onEnd(end), {
    cut(seed) {
      if (!active || director.skipping) return;
      game.camShot && (game.r.camera.position.copy(game.camShot.from), game.r.camera.lookAt(game.camShot.to), game.r.camera.updateMatrixWorld());
      let target = game;
      target.parkTimer = 0, target.streamParking(0), Math.random = seededRandom(6592 + seed * 7919), game.traffic.calmReset(), Math.random = seededRandom(10833 + seed * 104729), game.crowd.calmReset(), Math.random = seededRandom(15229 + seed * 1299709), credit = 0;
      let cameraPosition = game.r.camera.position,
        playerPos = game.playerPos,
        round1 = (value) => Math.round(value * 10) / 10;
      (window.__calmLog ??= []).push({
        seed,
        cars: game.traffic.cars.length,
        vehicles: game.vehicles.size,
        npcs: game.npcs.size,
        far: game.crowd.far.length,
        cam: [round1(cameraPosition.x), round1(cameraPosition.z)],
        player: [round1(playerPos.x), round1(playerPos.z)],
        lamps: round1(game.r.lamps),
        tier: qualitySelection.tier
      });
    },
    end
  };
}

var Gh = `
.op-cap { position: absolute; left: calc(var(--edge, 2em) * 1.2); bottom: 24%; pointer-events: none; text-shadow: 0 2px 12px rgb(0 0 0 / .6);
  animation: op-in .7s var(--ease, ease-out) both; }
.op-cap small { display: block; font: 700 .8em/1.2 var(--f-ui, sans-serif); letter-spacing: .14em; text-transform: uppercase; color: var(--soft, #ddd); }
.op-cap b { display: block; font: var(--dw, 800) 2.1em/1.05 var(--f-display, sans-serif); color: #fff; }
.op-cap.out { opacity: 0; translate: -.6em 0; transition: opacity .6s, translate .6s; }
@keyframes op-in { from { opacity: 0; translate: -.8em 0; } }
.ph.op-phone { pointer-events: none; }
.op-phone .ph-chat { overflow: hidden; justify-content: flex-end; }
.op-phone .ph-status { justify-content: space-between; }
.ph-vn { min-width: 13em; }
.ph-vn .vn { display: flex; align-items: center; gap: .55em; margin-top: .25em; }
.ph-vn .pl { flex: none; width: 2.1em; height: 2.1em; border-radius: 50%; background: var(--marigold, #f5a524); display: grid; place-items: center; }
.ph-vn .pl::before { content: ''; margin-left: .18em; border-left: .62em solid #1a1206; border-top: .38em solid transparent; border-bottom: .38em solid transparent; }
.ph-vn.on .pl::before { margin: 0; width: .58em; height: .66em; border: 0; background: linear-gradient(90deg, #1a1206 34%, transparent 34% 66%, #1a1206 66%); }
.ph-vn .wv { flex: 1; height: 1.7em; display: flex; align-items: center; gap: .14em; }
.ph-vn .wv i { flex: 1; min-width: .12em; border-radius: 1em; background: rgb(255 255 255 / .32); transition: background .2s; }
.ph-vn .wv i.d { background: var(--marigold, #f5a524); }
.ph-vn em { font-style: normal; font-size: .72em; opacity: .8; font-variant-numeric: tabular-nums; }
`,
  Kh = `
/* owner 10-20: the music started over a black screen while the shots below loaded ("people might think something is stuck"): a title card
   holds the black from the first moment instead (logo, chapter, a moving line), and lifts as the first shot fades in. */
.op-card { position: fixed; inset: 0; z-index: 30; display: grid; place-content: center; justify-items: center; gap: 1.4em; background: #000; pointer-events: none;
  transition: opacity .9s ease; }
.op-card.out { opacity: 0; }
.op-card img { width: min(30vw, 20em); height: auto; animation: op-card-rise 2.4s cubic-bezier(.2, .7, .2, 1) both; }
.op-card :is(p, i) { animation: op-card-in .6s .35s ease-out both; }
.op-card p { margin: 0; font: 700 .95em/1 var(--f-ui, sans-serif); letter-spacing: .3em; text-transform: uppercase; color: #e9e2d0; opacity: .85; }
.op-card p b { color: var(--marigold, #f5a524); }
.op-card i { display: block; width: 7.5em; height: 2px; border-radius: 2px; overflow: hidden; background: rgb(255 255 255 / .12); position: relative; }
.op-card i::after { content: ''; position: absolute; inset: 0; width: 40%; border-radius: 2px; background: var(--marigold, #f5a524); animation: op-card-run 1.3s ease-in-out infinite; }
/* day-1 load (11-01): once the shots warm up, the line fills with their progress instead of running (it shows the wait is moving) */
.op-card i.fill::after { animation: none; width: calc(var(--p, 0) * 100%); transition: width .35s ease-out; }
@keyframes op-card-in { from { opacity: 0; } }
@keyframes op-card-rise { from { opacity: 0; scale: .96; } }
@keyframes op-card-run { from { translate: -100% 0; } to { translate: 250% 0; } }
@media (prefers-reduced-motion: reduce) { .op-card i::after { animation: none; width: 100%; opacity: .5; } }
/* 10-24: still up after 20 s (a slow laptop, or the browser drawing 3D without the graphics card): say so, and offer a reload */
.op-card .op-slow { display: grid; justify-items: center; gap: .9em; margin-top: 1.2em; max-width: 30em; padding: 0 1.2em; text-align: center; pointer-events: auto;
  font: 500 .95em/1.45 var(--f-ui, sans-serif); color: #e9e2d0; animation: op-card-in .6s ease-out both; }
.op-card .op-slow p { font: inherit; letter-spacing: normal; text-transform: none; opacity: .9; }
.op-card .op-slow button { font: 700 .9em/1 var(--f-ui, sans-serif); letter-spacing: .08em; text-transform: uppercase; padding: .8em 1.6em; border: 0; border-radius: 999px;
  background: var(--marigold, #f5a524); color: #1a1208; cursor: pointer; }
.op-card .op-slow button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
`,
  qh = !1,
  Jh = () => {
    if (qh) return;
    qh = !0;
    let e = document.createElement(`style`);
    e.textContent = Gh + Kh, document.head.append(e);
  };
function Yh(director, duration = 2.2) {
  Jh();
  let card = hud9(`div`, `op-card`, `<img src="./brand/namma-benglooru-en-dark-nobg.svg" alt="Namma Benglooru" decoding="async" draggable="false"><p>Chapter 1 · <b>Koramangala</b></p><i></i>`);
  document.body.append(card);
  let start = performance.now(),
    lifted = false,
    slow = setTimeout(() => {
      if (lifted) return;
      analytics3(`slow_title_card`);
      let panel = hud9(`div`, `op-slow`, `<p>Still loading. Slow laptop? Close other tabs, or check that graphics acceleration is on.</p><button type="button">Reload</button>`),
        button = panel.querySelector(`button`);
      button.addEventListener(`click`, () => location.reload()), card.append(panel), document.exitPointerLock?.(), button.focus({
        preventScroll: true
      });
    }, 2e4),
    lift = () => {
      lifted || (lifted = true, clearTimeout(slow), card.classList.add(`out`), setTimeout(() => card.remove(), 950));
    };
  director.onEnd(() => {
    lifted = true, clearTimeout(slow), card.remove();
  });
  let fill = card.querySelector(`i`);
  return {
    async held() {
      let remaining = duration - (performance.now() - start) / 1e3;
      remaining > 0 && (await director.wait(remaining));
    },
    lift,
    progress(value) {
      fill.classList.add(`fill`), fill.style.setProperty(`--p`, String(Math.min(1, value)));
    }
  };
}
function Xh(director, eyebrow, title, hold = 4.2) {
  if (director.skipping) return;
  Jh();
  let caption = hud9(`div`, `op-cap`, `<small>${hud4(eyebrow)}</small><b>${hud4(title)}</b>`);
  Eo().append(caption);
  let timer = setTimeout(() => {
    caption.classList.add(`out`), setTimeout(() => caption.remove(), 700);
  }, hold * 1e3);
  director.onEnd(() => {
    clearTimeout(timer), caption.remove();
  });
}
var Zh = (speaker, line, time, direction = `in`, colour = ``) => `<div class="ph-b ${direction}">${direction === `in` ? `<b style="color:${colour}">${hud4(speaker)}</b>` : ``}<p>${hud4(captions(line))}</p><time>${time}</time></div>`,
  Qh = [[`Amma`, `Kanda, bus hattidya? Bag-alli mele zip-alli chapathi ide. Auto-davrige jaasti duddu kodbeda, gottaytha?`], [`Appa`, `Saroja, phone kodu... Arjun, kelu. Yaarindanu loan thagobeda. Press vishya naanu nodkothini.`], [`Amma`, `Ayyo, avru heege. Jopaana kanda. Reach aadmele call maadu!`]];
async function $h(director) {
  if (director.skipping) return;
  Jh();
  let total = Qh.reduce((sum, [, line]) => sum + line.length, 0),
    duration = Math.round(total * 0.068),
    waveform = Array.from({
      length: 26
    }, (unused, index) => `<i style="height:${Math.round(22 + 70 * Math.abs(Math.sin(index * 1.7) * Math.cos(index * 0.6)))}%"></i>`).join(``),
    phone = hud9(`div`, `ph is-in op-phone`, `
<div class="ph-body"><div class="ph-screen">
  <i class="ph-hole"></i>
  <div class="ph-status"><b class="nu-num">6:32</b><span>4G · 61%</span></div>
  <div class="ph-view"><header class="ph-head"><div class="ph-ht"><h2>Family (Official)</h2><small>Amma, Appa, you</small></div></header>
  <div class="ph-chat">
    ${Zh(`Appa`, `Bus 5:15-ge. Late maadbeda.`, `21:40`, `in`, `#7fd08a`)}
    ${Zh(`Amma`, `Chapathi bag-alli ittidini. Mele zip.`, `21:52`, `in`, `#ffb347`)}
    <div class="ph-b in"><b style="color:#ffb347">Amma</b><span class="ph-fwd">↪ Forwarded many times</span><p>Drinking hot water before a journey removes all bad luck.</p><time>22:03</time></div>
    ${Zh(`Arjun`, `Bus hattide Amma. Malkoli.`, `05:31`, `me`)}
  </div></div>
  <div class="ph-glare"></div>
</div></div>`);
  Eo().append(phone);
  let chat = phone.querySelector(`.ph-chat`),
    add = (html) => {
      let bubble = hud9(`div`, ``, html).firstElementChild;
      return chat.append(bubble), bubble;
    },
    closed = false,
    close = () => {
      closed || (closed = true, phone.classList.add(`is-out`), setTimeout(() => phone.remove(), 460));
    };
  director.onEnd(close), director.sfx(`callBeep`), await director.wait(1.3);
  let typing = add(`<div class="ph-b in ph-typing"><i></i><i></i><i></i></div>`);
  await director.wait(1.1), typing.remove();
  let voice = add(`<div class="ph-b in ph-vn"><b style="color:#ffb347">Amma</b><div class="vn"><span class="pl"></span><span class="wv">${waveform}</span><em>0:${String(duration).padStart(2, `0`)}</em></div><time>06:32</time></div>`),
    bars = [...voice.querySelectorAll(`.wv i`)],
    fillBars = (fraction) => bars.forEach((bar, index) => bar.classList.toggle(`d`, index / bars.length < fraction));
  await director.wait(0.7), voice.classList.add(`on`);
  let played = 0,
    lineLength = 0,
    elapsed = 0,
    rate = 1,
    ticking = true;
  director.every((dt) => {
    ticking && (elapsed += dt, fillBars((played + lineLength * Math.min(elapsed / rate, 1)) / total));
  });
  for (let [speaker, line] of Qh) lineLength = line.length, elapsed = 0, rate = line.length * 0.068, await director.say(speaker, line), played += line.length;
  ticking = false, fillBars(1), voice.classList.remove(`on`), await director.wait(0.6), add(Zh(`Arjun`, `Sari Amma. Reach aadmele call maadthini.`, `06:33`, `me`)), await director.wait(1.5), close();
}
var eg = (name, duration, override) => {
    let shot = rig2[name];
    return {
      cam: {
        ...shot.camera,
        ...(override ?? {})
      },
      at: shot.anchor,
      dur: duration
    };
  },
  tg = (shot, duration) => {
    let cam = shot.cam;
    if (cam.type === `path` || cam.type === `follow`) {
      let span = cam.keys[cam.keys.length - 1].t || 1;
      return {
        ...shot,
        dur: duration,
        cam: {
          ...cam,
          keys: cam.keys.map((key) => ({
            ...key,
            t: key.t / span * duration
          })),
          fov: typeof cam.fov == `number` || cam.fov === void 0 ? cam.fov : cam.fov.map((key) => ({
            ...key,
            t: key.t / span * duration
          }))
        }
      };
    }
    return {
      ...shot,
      dur: duration
    };
  },
  ng = {
    junction: () => tg(eg(`t14-junction-orbit`, 3), 6),
    road80: () => tg(eg(`t19-80ft-flythrough`, 1.25, {
      keys: [{
        t: 0,
        pos: [-75, 2.9, 12],
        look: [0, 2.5, 12]
      }, {
        t: 1,
        pos: [-38, 2.7, 12],
        look: [40, 2.3, 12]
      }]
    }), 5.5),
    chai: () => tg(eg(`t04-tea-stall`, 1.25, {
      fov: 44,
      keys: [{
        t: 0,
        pos: [-2.6, 1.6, 9.5],
        look: [0, 1.3, 0]
      }, {
        t: 1.25,
        pos: [-1.8, 1.5, 8.2],
        look: [0, 1.3, 0]
      }]
    }), 5),
    temple: () => tg(eg(`t03-temple-dawn`, 1.25), 5),
    darshini: () => tg(eg(`t05-darshini`, 1.875), 6),
    lake: () => tg(eg(`t39-title`, 2, {
      keys: [{
        t: 0,
        pos: [321, 3.2, 92],
        look: [450, 7, 100]
      }, {
        t: 2,
        pos: [327, 2.9, 93],
        look: [450, 6.6, 100]
      }]
    }), 11),
    tamra: () => tg(eg(`t13-tamra`, 1.25, {
      keys: [{
        t: 0,
        pos: [0, 1.6, 32],
        look: [0, 7, -13]
      }, {
        t: 1.25,
        pos: [0, 1.5, 23],
        look: [0, 8.5, -13]
      }]
    }), 13),
    skyline: () => tg(eg(`t39-title`, 2), 6)
  };
function rg(director, from, to, ramp) {
  if (director.g.q.has(`hour`)) return;
  let elapsed = 0,
    active = from;
  director.g.weather.fixedHour = from, director.every((dt) => {
    active === null || director.g.weather.fixedHour !== active ? active = null : (elapsed = Math.min(elapsed + dt, ramp), director.g.weather.fixedHour = active = from + (to - from) * (elapsed / ramp), elapsed >= ramp && (active = null));
  });
}
async function ig(director, replay = false) {
  let game = director.g,
    full = replay || !game.story.save.opened,
    savedHour = game.weather.fixedHour;
  replay && director.onEnd(() => {
    game.weather.fixedHour = savedHour;
  }), director.hour(6.5), director.music(`title`);
  let busStop = placeOf(`busStop`);
  game.hud.show(!1), game.hud.fade(!0, 0);
  let card = director.skipping ? null : Yh(director);
  director.onEnd(() => void game.hud.fade(!1, 300)), game.player.rig.root.visible = !1, game.player.setActive(!1), full && audio.prefetchVO(Qh);
  let arjun = new Pedestrian(game, CAST.arjun, new Vector3(busStop.x, -40, busStop.z), 0);
  arjun.name = `Arjun`;
  let bus = new Ih(director, 3, full ? 7 : 5, arjun),
    line = Vh(busStop, bus.model.half.x);
  if (!line) throw Error(`opening: no road at the bus stop`);
  bus.setPath(line.path, 0);
  let busLength = bus.length,
    stopS = line.stopS,
    arrivalChk = Hh(game, line.path, bus.model.half, 6),
    beatLine = Vh(placeOf(`babusBar`), bus.model.half.x, 320, 120) ?? line,
    beatChk = Hh(game, beatLine.path, bus.model.half, 6),
    beatLength = beatLine.path.reduce((total, point, index, path) => index ? total + Math.hypot(point[0] - path[index - 1][0], point[1] - path[index - 1][1]) : 0, 0),
    clashFree = (from, to) => !beatChk.bad.some(([start, end]) => end >= from - 7 && start <= to + 7),
    beatStart = 10;
  for (; beatStart < beatLength - 150 && !clashFree(beatStart, beatStart + 140);) beatStart += 5;
  let describe = (check) => (check.bad.length ? `HIT ` + JSON.stringify(check.bad) : `clear`) + (check.soft.length ? `, foliage ` + JSON.stringify(check.soft) : ``);
  console.log(`[opening] arrival line on ${line.road} (rank ${line.rank}, ${line.width.toFixed(1)} m): ${busLength.toFixed(0)} m, stop at ${stopS.toFixed(0)}; colliders: ${describe(arrivalChk)}`), console.log(`[opening] beat-1 line on ${beatLine.road}: ${beatLength.toFixed(0)} m, beat 1 from ${beatStart.toFixed(0)}; colliders: ${describe(beatChk)}`);
  let state = {
    line: line,
    chk: arrivalChk,
    ride: beatLine,
    chk1: beatChk,
    s1: beatStart,
    bus: bus,
    full: full,
    shot: ``,
    st: 0
  };
  window.__opening = state, bus.jump(stopS);
  let heading = bus.heading,
    origin = bus.model.root.position.clone(),
    offsetPoint = (forward, height, right) => [origin.x - forward * Math.cos(heading) + right * Math.sin(heading), height, origin.z + forward * Math.sin(heading) + right * Math.cos(heading)],
    busFocus = () => ({
      position: bus.model.root.position,
      heading: bus.heading
    }),
    busFollowIn = {
      dur: 7.5,
      cam: {
        type: `follow`,
        target: {},
        smooth: 0.6,
        fov: [{
          t: 0,
          v: 40
        }, {
          t: 7.5,
          v: 42
        }],
        ease: `inout`,
        keys: [{
          t: 0,
          pos: [3.8, 1.6, 26],
          look: [0, 2.1, 0]
        }, {
          t: 7.5,
          pos: [3.3, 1.8, 14],
          look: [0, 2.2, -1]
        }]
      }
    },
    busFollowSettle = {
      dur: 6.5,
      cam: {
        type: `follow`,
        target: {},
        smooth: 0.5,
        fov: 44,
        keys: [{
          t: 0,
          pos: [5.4, 2.3, -15],
          look: [0, 2.1, 5]
        }, {
          t: 6.5,
          pos: [4.6, 2.9, -12],
          look: [-0.4, 2, 12]
        }]
      }
    },
    kerbLeft = {
      clear: !0,
      dur: 5,
      cam: {
        type: `path`,
        fov: 44,
        keys: [{
          t: 0,
          pos: offsetPoint(5, 4.5, 24),
          look: offsetPoint(-1, 1.5, -20)
        }, {
          t: 5,
          pos: offsetPoint(4.8, 4.1, 23),
          look: offsetPoint(-1, 1.6, -8)
        }]
      }
    },
    kerbCruise = {
      clear: !0,
      dur: 9,
      cam: {
        type: `path`,
        ease: `out`,
        fov: 44,
        keys: [{
          t: 0,
          pos: offsetPoint(4.5, 2.3, 17),
          look: offsetPoint(-1.5, 1.5, 1)
        }, {
          t: 9,
          pos: offsetPoint(3.8, 2.1, 14.5),
          look: offsetPoint(-2.5, 1.4, 2.5)
        }]
      }
    },
    stoopShort = {
      clear: !0,
      dur: 3.6,
      cam: {
        type: `path`,
        ease: `inout`,
        fov: 44,
        keys: [{
          t: 0,
          pos: offsetPoint(-2.3, 3, -8),
          look: offsetPoint(-3.2, 1.3, 3)
        }, {
          t: 3.6,
          pos: offsetPoint(-2.3, 2.9, -7.4),
          look: offsetPoint(-3.2, 1.35, 3.5)
        }]
      }
    },
    wideRoll = {
      clear: !0,
      dur: 6.5,
      cam: {
        type: `path`,
        ease: `inout`,
        fov: 38,
        keys: [{
          t: 0,
          pos: offsetPoint(10, 2.6, -3),
          look: offsetPoint(-3, 1.2, 2.5)
        }, {
          t: 6.5,
          pos: offsetPoint(9.4, 2.4, -1.2),
          look: offsetPoint(-3, 1.25, 2.2)
        }]
      }
    },
    pgApproach = {
      dur: 8,
      at: {
        place: `pg`
      },
      cam: {
        type: `path`,
        space: `place`,
        ease: `inout`,
        fov: 46,
        keys: [{
          t: 0,
          pos: [-17.5, 2.4, 10.4],
          look: [0, 3.6, 1]
        }, {
          t: 8,
          pos: [-11.5, 2.2, 9.2],
          look: [0, 4.1, 0]
        }]
      }
    },
    catalogA = full ? [ng.junction(), ng.road80(), ng.chai(), ng.temple(), ng.darshini()] : [],
    catalogB = full ? [ng.lake(), ng.tamra(), ng.skyline()] : [],
    flyover = full ? [{
      dur: 6.5,
      at: {
        place: `thaathaKamba`
      },
      cam: {
        type: `path`,
        space: `place`,
        ease: `inout`,
        fov: 50,
        keys: [{
          t: 0,
          pos: [-6.1, 2.8, 33],
          look: [1.5, 8, -5]
        }, {
          t: 6.5,
          pos: [-5.5, 2.6, 28],
          look: [1.2, 8.5, -6]
        }]
      }
    }] : [],
    calm = null,
    cue = (name, seed) => {
      state.shot = name, state.st = 0, seed !== void 0 && calm?.cut(seed);
    },
    playShot = (config, name, seed) => {
      let at = Ch(config.at),
        pose = Th(config, 0);
      Mh(game, config.at ? at.x : pose.pos.x, config.at ? at.z : pose.pos.z);
      let shot = Eh(director, config);
      return cue(name, seed), shot;
    },
    cruiseTo = (distance, options) => (bus.jump(distance), bus.v = options?.cruise ?? 8, bus.drive(options)),
    skipping = () => director.skipping;
  return await director.cutscene(async () => {
    calm = Wh(director), audio.calm(1), director.every((dt) => {
      state.st += dt;
    }), bus.setPath(beatLine.path, beatStart + 40);
    let shots = [...catalogA, ...catalogB, ...flyover, pgApproach].map((config) => Th(config, 0)),
      poseOf = (pos, look) => {
        let pose = {
          pos: new Vector3(...pos),
          look: new Vector3(...look),
          fov: 44,
          roll: 0,
          focus: null
        };
        return jh(game, pose), pose;
      };
    shots.push(poseOf(offsetPoint(4.5, 2.3, 17), offsetPoint(-1.5, 1.5, 1)), poseOf(offsetPoint(-2.3, 3, -8), offsetPoint(-3.2, 1.3, 3)), poseOf(offsetPoint(5, 4.5, 24), offsetPoint(-1, 1.5, -20)), poseOf(offsetPoint(10, 2.6, -3), offsetPoint(-3, 1.2, 2.5)));
    let warmStart = performance.now();
    skipping() || (await Ph(director, shots, 3, (index, total) => card?.progress(index / total))), console.log(`[opening] prewarm ${shots.length} shots in ${((performance.now() - warmStart) / 1e3).toFixed(1)} s`), skipping() || analytics3(`opening_warm`, {
      secs: +((performance.now() - warmStart) / 1e3).toFixed(1)
    }), await card?.held(), rg(director, 6.5, full ? 7 : 6.75, full ? 85 : 30), Mh(game, ...(() => {
      let point = bus.at(beatStart + 50);
      return [point.x, point.y];
    })()), bus.jump(beatStart), bus.v = 8.5, bus.drive({
      cruise: 8.5,
      stopAt: beatLength
    });
    let arrivalShot = Eh(director, busFollowIn, busFocus);
    if (cue(`B1`, 1), card?.lift(), game.hud.fade(!1, 1400), full && Xh(director, `Gubbi → Koramangala`, `First bus · 6:30 am`, 5), await director.wait(2.2), full) {
      let spoken = director.say(`Arjun`, `First bus from Gubbi. One bag on my lap, eleven hundred rupees, and one backlog.`);
      await arrivalShot, cue(`B2`);
      let settle = Eh(director, busFollowSettle, busFocus);
      await Promise.all([spoken, settle]);
    } else game.hud.chapterCard(`Chapter 1`, `Koramangala`, `ಕೋರಮಂಗಲ`), await arrivalShot;
    if (full && !skipping()) {
      bus.jump(beatStart);
      let call = $h(director),
        callDone = !1;
      call.then(() => callDone = !0);
      for (let index = 0; index < catalogA.length && !skipping(); index++) {
        let beat = playShot(catalogA[index], [`junction`, `road80`, `chai`, `temple`, `darshini`][index], 10 + index);
        index === catalogA.length - 1 ? await Promise.race([call, director.wait(14)]) : await Promise.race([beat, director.until(() => callDone && index >= 2)]);
      }
      await call, skipping() || (playShot(catalogB[0], `lake`, 20), await director.say(`Arjun`, `Appa's press, Prakash Printers. Thirty years of wedding cards. One loan, one smiling moneylender, and the machine was gone. Four lakhs to get it back.`)), skipping() || (playShot(catalogB[1], `tamra`, 21), await director.say(`Arjun`, `Me? Final year B.Com, one failed paper, zero placement. Nikhil says Koramangala has work for anyone with a phone and a scooter. I have a phone. The scooter part... swalpa adjust maadkothini.`)), skipping() || (playShot(catalogB[2], `skyline`, 22), await director.wait(0.6), game.hud.chapterCard(`Chapter 1`, `Koramangala`, `ಕೋರಮಂಗಲ`), await director.wait(5.2)), skipping() || (playShot(flyover[0], `flyover`, 23), Xh(director, `Naale Baa Flyover`, `Since 2017. Opening soon.`, 5), await director.wait(0.8), await director.say(`Bus conductor`, `Koramangala! Flyover? Naale baa, saar.`), await director.wait(1.4));
    } else full || game.hud.notify(`Amma`, `Amma`, `Reach aadya? Modlu yenaadru thinnu. Auto-davrna nambbeda. Appa-ge call maadu, worry maadthidaare.`);
    bus.setPath(line.path, Math.max(0, stopS - 58)), Mh(game, origin.x, origin.z);
    let arrived = !1;
    if (!skipping()) {
      cruiseTo(Math.max(0, stopS - 58), {
        cruise: 8.5,
        stopAt: stopS,
        brake: 1.3
      }).then(() => arrived = !0);
      let brakeShot = Eh(director, kerbLeft);
      cue(`A1`, 30), await Promise.race([brakeShot, director.until(() => arrived)]), skipping() || (cue(`A2`), Eh(director, kerbCruise)), await director.until(() => arrived || director.skipping), await director.wait(1.1), director.sfx(`door`, bus.door().step);
    }
    skipping() && bus.jump(stopS), bus.alight(arjun);
    let door = bus.door(1.9),
      alightAt = director.clear(door.kerb.x, door.kerb.z);
    if (!skipping()) {
      let walk = arjun.goTo(alightAt.x, alightAt.z, 1.25);
      await Promise.race([walk, director.wait(3.2)]), arjun.face(arjun.position.x - Math.sin(heading) * 3, arjun.position.z - Math.cos(heading) * 3), await director.wait(0.5);
    }
    let alightPos = skipping() ? new Vector3(alightAt.x, 0.15, alightAt.z) : arjun.position.clone();
    if (arjun.dispose(), game.player.teleport(new Vector3(alightPos.x, Math.max(alightPos.y, 0.15), alightPos.z), heading + Math.PI * 0.8), game.player.setActive(!0), game.player.rig.root.visible = !0, skipping() && bus.jump(Math.min(stopS + 35, busLength)), bus.v = 0, bus.drive({
      cruise: 9,
      accel: 0.8,
      stopAt: busLength
    }).then(() => bus.dispose()), !skipping()) {
      let point = offsetPoint(0.5, 0, -16);
      Nh(game, point[0], point[2], 13), cue(`A3`), Eh(director, stoopShort);
      let spoken = full ? Promise.resolve() : director.say(`Arjun`, `Koramangala. Sari. New city, new Arjun. Same backlog.`);
      await director.wait(3.4), skipping() || (bus.jump(Math.min(stopS + 30, busLength)), bus.v = 7, bus.drive({
        cruise: 9,
        accel: 0.8,
        stopAt: busLength
      }).then(() => bus.dispose()), cue(`A4`), Eh(director, wideRoll)), await Promise.all([spoken, director.wait(4.8)]);
    }
    full && !skipping() && (Eh(director, pgApproach), cue(`PG`, 40), await director.say(`Arjun`, `Nikhil said the PG is "just close" to the bus stop. In Bangalore, "just close" means anything under one hour, maga.`)), skipping() || (await game.hud.fade(!0, 450));
  }, {
    dip: !1
  }), calm?.end(), audio.calm(0), game.hud.fade(!1, 500), full && !replay && (game.story.save.opened = !0, game.story.persist()), {
    bus: bus
  };
}
function q(place, distance, angleDeg = 0) {
  let target = placeOf(place),
    angle = (target.ry ?? 0) + angleDeg * Math.PI / 180;
  return {
    x: target.x + Math.sin(angle) * distance,
    z: target.z + Math.cos(angle) * distance,
    ry: (target.ry ?? 0) + Math.PI
  };
}
var ag = (place, y = 0) => new Vector3(place.x, y, place.z);
function og(place, forward, y, right) {
  let target = placeOf(place),
    angle = (target.ry ?? 0) + Math.PI,
    cos = Math.cos(angle),
    sin = Math.sin(angle);
  return new Vector3(target.x + forward * cos + right * sin, y, target.z - forward * sin + right * cos);
}
function sg(director, place, npc, scale = 1, reach = 2.7) {
  let spot = director.clear(og(place, 0, 0, reach).x, og(place, 0, 0, reach).z),
    beside = director.clear(og(place, 1.8 * scale, 0, reach).x, og(place, 1.8 * scale, 0, reach).z);
  director.g.player.teleport(new Vector3(spot.x, 0.15, spot.z), director.g.player.heading), npc.walker.teleport(new Vector3(beside.x, 0.15, beside.z), 0), director.face(npc), npc.idle(`talk`), director.shot(og(place, 0.9 * scale, 1.75, reach + 5.6), og(place, 0.9 * scale, 1.3, reach), og(place, 0.9 * scale, 1.65, reach + 4.7));
}
function cg(npc, vehicle, seat = 1) {
  npc.enterVehicle(vehicle, seat), seat >= vehicle.model.seats.length && (npc.rig.root.position.z -= 0.45);
  let left = !1;
  return () => {
    left || (left = !0, !npc.disposed && npc.vehicle && npc.leaveVehicle());
  };
}
async function ug(director, actor, vehicle, seat = 1, avoid = []) {
  return await director.come(actor, vehicle, avoid), cg(actor, vehicle, seat);
}
function lg(director, from, target) {
  let goal = director.clear(target.x, target.z),
    path = [],
    current = {
      x: from.x,
      z: from.z
    };
  for (let point of [...walk(from, goal).slice(0, -1).filter((step) => !boxAt(step.x, step.z, 0.45)), goal]) {
    for (let count = 0; count < 3; count++) {
      let step = detourPoint(current.x, current.z, point.x, point.z);
      if (!step) break;
      path.push(step), current = step;
    }
    path.push(point), current = point;
  }
  return path;
}
function dg(director, vehicle, target, scale = 1) {
  let game = director.g,
    probe = new Vector3(),
    scratch = new Vector3(),
    path = [],
    index = 1,
    repath = 99,
    stuck = 0,
    braking = 0,
    flips = 0,
    active = !0,
    onScreen = (point) => {
      let camera = game.r.camera,
        offset = point.clone().sub(camera.position),
        distance = offset.length();
      return distance < 70 && offset.dot(camera.getWorldDirection(scratch)) > distance * 0.5;
    };
  director.every((dt) => {
    if (!active || !game.vehicles.has(vehicle)) return;
    let goal = target(),
      position = vehicle.position,
      speed = vehicle.speed,
      forward = vehicle.forward(),
      distance = Math.hypot(goal.x - position.x, goal.z - position.z);
    for (((repath += dt) > 1.5 || path.length < 2) && (repath = 0, path = hud3(position.x, position.z, goal.x, goal.z), index = 1); index < path.length - 1 && Math.hypot(path[index][0] - position.x, path[index][1] - position.z) < 8 + Math.max(0, speed) * 0.45;) index++;
    probe.set(position.x + forward.x * vehicle.model.half.z, 1.2, position.z + forward.z * vehicle.model.half.z);
    let clear = distance < 26 && game.phys.rayStatic(probe, scratch.set(goal.x - probe.x, 0, goal.z - probe.z).normalize(), distance) >= distance - 2.5,
      aimX = clear || path.length < 2 ? goal.x : path[index][0],
      aimZ = clear || path.length < 2 ? goal.z : path[index][1],
      dx = aimX - position.x,
      dz = aimZ - position.z,
      turn = Math.atan2(dx * forward.z - dz * forward.x, dx * forward.x + dz * forward.z),
      steer = MathUtils.clamp(turn * 2.2, -1, 1),
      want = Math.min(vehicle.model.spec.topSpeed * scale, 24);
    Math.abs(turn) > 0.6 && (want = Math.min(want, 8));
    let look = 5 + Math.max(speed, 0) * 0.55,
      ahead = game.phys.rayStatic(probe, scratch.set(forward.x, 0, forward.z), look);
    if (ahead < look && !clear && (want = Math.min(want, 3 + ahead), steer += steer >= 0 ? 0.6 : -0.6), stuck = want > 3 && Math.abs(speed) < 1 && braking <= 0 ? stuck + dt : 0, stuck > 1.5 && (braking = 1.2, stuck = 0, flips++), braking > 0) braking -= dt, vehicle.controls = {
      throttle: 0,
      brake: 1,
      steer: -Math.sign(steer || 1),
      handbrake: !1
    };else {
      let diff = want - speed;
      vehicle.controls = {
        throttle: MathUtils.clamp(diff * 0.35 + 0.2, 0, 1),
        brake: diff < -3 && speed > 3 ? Math.min(1, -diff * 0.2) : 0,
        steer: MathUtils.clamp(steer, -1, 1),
        handbrake: !1
      };
    }
    if ((vehicle.upsideDown || flips >= 3) && path.length > 1 && !onScreen(position)) {
      let back = path[Math.max(0, index - 1)],
        next = path[index];
      vehicle.teleport(new Vector3(back[0], Math.max(0, position.y) + 0.5, back[1]), Math.atan2(next[0] - back[0], next[1] - back[1])), flips = 0;
    }
  });
  let cleanup = () => {
    active && (active = !1, game.vehicles.has(vehicle) && (vehicle.controls = {
      throttle: 0,
      brake: 1,
      steer: 0,
      handbrake: !0
    }));
  };
  return director.onEnd(cleanup), cleanup;
}
var fg = [0.94, 1, 1.1, 1.17, 0.97, 1.05],
  pg = [0.86, 1.12, 0.95, 1.2, 0.9, 1.05];
function mg(director, index, position, ry, weapon) {
  let goon = director.npc(index % 2 ? `goon` : `goon2`, position, ry),
    scale = fg[(index * 5 + 1) % fg.length];
  return goon.rig.root.scale.x *= scale, goon.rig.root.scale.z *= scale, goon.voicePitch = pg[(index * 5 + 2) % pg.length], weapon && director.g.combat.arm(goon, weapon), goon;
}
function hg(director, enemies, kinds) {
  let cooldown = 4,
    picks = kinds.map((kind) => SHOUTS.goon.indexOf(kind)).filter((index) => index >= 0);
  director.every((dt) => {
    if ((cooldown -= dt) > 0) return;
    cooldown = 5 + Math.random() * 4;
    let targets = enemies.filter((enemy) => !enemy.down && !enemy.disposed && enemy.hostile);
    if (!targets.length) return;
    let target = targets[Math.random() * targets.length | 0];
    picks.length === kinds.length ? shout(director.g, `goon`, target.position, {
      pick: picks,
      pitch: target.voicePitch
    }) : showCaption(director.g, target.position, kinds[Math.random() * kinds.length | 0], 2.4);
  });
}
var gg = (director, enemies) => enemies.forEach((enemy) => {
    let unmark = director.mark(() => enemy.position, `enemy`);
    director.every(() => {
      (enemy.disposed || enemy.down && enemy.health <= 0 || !enemy.hostile) && unmark();
    });
  }),
  _g = (director, enemies) => director.until(() => enemies.every((enemy) => enemy.down));
var vg = [{
    id: `arrival`,
    title: `Shobha Aunty's PG`,
    subtitle: `Ten months deposit. No guests after nine.`,
    start: `busStop`,
    hint: `arrive in Koramangala`,
    reward: 0,
    texts: [[`Amma`, `Amma`, `Reach aadya kanda? Room photo kalsu. Bathroom alla, ROOM. Mosaranna thinnu.`], [`Gumpu`, `Nikhil`, `[Hostel-Leftovers] Nikhil added you. Group rules: no rules. Pinned: Aunty's rasam is a lifestyle.`]],
    auto: !0,
    lateCard: !0,
    async run(e) {
      let t = e.g;
      if (t.story.save.opened) {
        let t = placeOf(`busStop`),
          n = placeOf(`pg`);
        e.place({
          x: t.x,
          z: t.z,
          ry: Math.atan2(n.x - t.x, n.z - t.z)
        });
      } else {
        await ig(e);
        let n = t.player.position,
          r = placeOf(`pg`);
        e.place({
          x: n.x,
          z: n.z,
          ry: Math.atan2(r.x - n.x, r.z - n.z)
        });
      }
      let n = e.vehicle(`scooter`, placeNear(`busStop`, 7), !1, 4);
      {
        let r = t.player.position;
        e.place({
          x: r.x,
          z: r.z,
          ry: Math.atan2(n.position.x - r.x, n.position.z - r.z)
        });
      }
      t.police.cap = 1.4, t.hurtMul = 0.5, e.onEnd(() => {
        t.police.cap = 1 / 0, t.hurtMul = 1;
      }), t.hud.show(!0), await t.hud.missionStart(`Shobha Aunty's PG`, `Ten months deposit. No guests after nine.`), e.music(`explore`), t.hud.notify(`Daari`, `Daari Maps`, `Shobha Aunty's PG — 800 m. Grab the scooter at the stop and follow the line on your map.`), t.ride || (await e.reach(n.position, `Get on <b>the scooter</b>`, {
        on: n,
        radius: 3,
        skip: () => !!t.ride && t.ride !== n || !t.ride && t.player.position.distanceTo(n.position) > 30
      })), await e.reach(`pg`, t.ride ? `Ride to <b>Shobha Aunty's PG</b>: follow the line on the map` : `Get to <b>Shobha Aunty's PG</b>`, {
        radius: 5,
        slow: !0
      });
      let r = e.resident(`pg`, `Shobha Aunty`);
      await e.cutscene(async () => {
        e.place(e.inside(`pg`, -1.3, 1.6, -Math.PI / 2)), r.face(t.player.position.x, t.player.position.z), e.face(r);
        let n = e.inside(`pg`, -2.15, -1.3),
          i = e.inside(`pg`, -2.15, 1.5);
        e.shot(new Vector3(n.x, 1.45, n.z), new Vector3(i.x, 1.3, i.z)), await e.say(`Shobha Aunty`, `Nikhil friend aa nee? Engineering-aa?`), await e.say(`Arjun`, `B.Com, aunty. Final year. Almost final year.`), await e.say(`Shobha Aunty`, `Almost-aa. Hmm. Rules kelu: no guests after nine, room-alli non-veg cooking beda, water man jothe fighting beda. Rent nine thousand. Deposit ten months.`), e.cover(`Arjun`);
        let a = await e.choice(`Ten months deposit?`, [`"Aunty, ninety thousand? I have eleven hundred rupees and a bag."`, `"Your rasam is famous all over Koramangala, aunty. Even the OotaGo delivery guys talk about it."`, `"Okay aunty. I'll pay. Somehow."`]);
        a === 0 ? (await e.say(`Shobha Aunty`, `Eleven hundred-aa! Ayyo devre. Sari, sari. Two months ivaga, baaki job sikkidmele. Nanna regret maadsbeda, nodu.`), t.addMoney(500)) : a === 1 ? (await e.say(`Shobha Aunty`, `...Yaaru helidru? OotaGo hudugru-aa? Hmm. Avrige taste aadru ide. Sari. Three months. Mattu Sunday namjothe oota maadbeku.`), e.g.story.bond(`Shobha Aunty`, 1), t.addMoney(600)) : (await e.say(`Shobha Aunty`, `Olle hudga. Honest face. Ivaga eshtu ide adu kodu, baaki month end-ge. Nanna book-alli bardidini, nodu.`), t.addMoney(200));
        let o = e.npc(`nikhil`, e.inside(`pg`, 1, 4.7, Math.PI), `Nikhil`),
          s = e.inside(`pg`, -0.1, 1.7),
          c = o.goTo(s.x, s.z, 3);
        e.two(t.player.position, ag(s, 0), -1), await e.say(`Nikhil`, `ARJUN! Bandbitya maga! Aunty, he is a very good boy. Topper. Basically topper.`), await Promise.race([c, e.wait(1)]), o.face(t.player.position.x, t.player.position.z), await e.say(`Shobha Aunty`, `Avne helida, B.Com almost final year antha.`), await e.say(`Nikhil`, `...Topper in spirit, aunty.`), await e.say(`Nikhil`, `Room top floor-alli ide. Fan works if you hit it. Kelu maga, duddu beku alva? Take my old scooter. OotaGo-alli sign up maadu. Ee PG-alli everyone has done it at least once.`);
        let l = e.npc({
          ...randomPedestrian(77, !1),
          model: `ped_student_m`,
          height: 1.74
        }, e.inside(`pg`, 0.5, 0.1, -Math.PI / 2), `Rohan`);
        l.face(t.player.position.x, t.player.position.z), l.idle(`talk`), e.two(t.player.position, l.position), await e.say(`Rohan`, `Arrey, new banda! Welcome to PG, bhai. Main Rohan, Delhi se. Kannada gothilla, but "oota aytha" mujhe aata hai!`), await e.say(`Shobha Aunty`, `Adu "oota aaytha", Rohan. Three months aaytu, innu kalthilla.`), await e.hold(0.7);
      });
    },
    async after(e) {
      await e.hud.fade(!0, 800), e.story.baseHour();
      let t = placeOf(`pg`);
      e.player.teleport(new Vector3(t.x, 0.15, t.z), (t.ry ?? 0) + Math.PI), e.cam.yaw = e.player.heading + Math.PI, e.cam.snap(), await e.hud.fade(!1, 800);
    }
  }, {
    id: `first-order`,
    title: `First Order`,
    subtitle: `OotaGo: hot food, cold riders.`,
    start: `pgScooter`,
    hint: `Nikhil's scooter is parked outside the PG.`,
    reward: 120,
    texts: [[`Gumpu`, `Nikhil`, `Maga, 5 stars on your first order?! The customer wrote 'emotionally onion'. Legend. Meme attached.`]],
    async run(e) {
      let t = e.g;
      e.music(`explore`);
      let n = e.vehicle(`delivery`, placeNear(e.play(1) ? `pgScooter` : `darshini`, e.play(1) ? 0 : 4), !0, 2);
      e.play(1) ? (t.hud.notify(`OotaGo`, `Welcome, Arjun!`, `You are now an OotaGo Delivery Partner. Your first order is waiting.`), await e.reach(n.position, `Get on <b>the OotaGo scooter</b>`, {
        on: n,
        radius: 3
      }), t.hud.notify(`OotaGo`, `New order · ₹80`, `Hotel Sampige Darshini → Canopy Heights, Tower C. 2 × Ghee Podi Masala Dosa.`), await e.reach(`darshini`, `Pick up the order at <b>Hotel Sampige Darshini</b>`, {
        radius: 4.5,
        slow: !0
      }), e.sfx(`pickup`), t.hud.notify(`OotaGo`, `Order picked up ✓`, `2 × Ghee Podi Masala Dosa. Deliver to Canopy Heights, Tower C. Keep it flat!`), await e.say(`Counter Anna`, `OotaGo-aa? Hosa mukha. Flat-aagi hidko, wheelie gilie beda. Dosa stuntman alla, guru.`), e.checkpoint(1)) : e.place({
        x: n.position.x,
        z: n.position.z,
        ry: n.heading
      }, n);
      let r = Math.hypot(placeOf(`darshini`).x - placeOf(`canopyTowerC`).x, placeOf(`darshini`).z - placeOf(`canopyTowerC`).z),
        i = Math.round(r / 5.5 + 55);
      t.hud.rating(5);
      let a = e.timer(i, `The dosa went cold. One star.`);
      e.failIf(() => n.upsideDown ? `You dropped the dosa. And the scooter.` : null);
      let o = 5;
      e.jolts(n, () => {
        o = Math.max(1, o - 0.5), t.hud.rating(o), t.hud.toast(`Careful! The dosa felt that.`);
      }), await e.reach(`canopyTowerC`, `Deliver to <b>Canopy Heights, Tower C</b>`, {
        radius: 5
      }), t.ride && (await e.reach(`canopyTowerC`, `Park and walk to the <b>Tower C</b> entrance`, {
        on: `foot`,
        radius: 3
      })), a(), await e.cutscene(async () => {
        let r = og(`canopyTowerC`, 1.6, 0, -2),
          i = og(`canopyTowerC`, -0.7, 0, 0.3),
          a = e.npc({
            model: `ped_elder`,
            height: 1.66,
            top: 2767442,
            bottom: 1974832
          }, r, `Security Uncle`),
          o = e.clear(r.x, r.z),
          s = e.clear(i.x, i.z);
        if (t.player.teleport(new Vector3(s.x, 0.15, s.z), Math.atan2(o.x - s.x, o.z - s.z)), a.walker.teleport(new Vector3(o.x, 0.15, o.z), Math.atan2(s.x - o.x, s.z - o.z)), a.face(s.x, s.z), a.idle(`talk`), !n.driver && Math.hypot(n.position.x - s.x, n.position.z - s.z) < 7) {
          let t = e.clear(og(`canopyTowerC`, -7, 0, 2).x, og(`canopyTowerC`, -7, 0, 2).z, 1.2);
          n.teleport(new Vector3(t.x, 0.3, t.z), n.heading);
        }
        e.shot(og(`canopyTowerC`, 0.45, 1.7, 3.4), og(`canopyTowerC`, 0.45, 1.3, -0.85)), await e.say(`Security Uncle`, `Lift kelsa maadtilla. Under maintenance.`), await e.say(`Arjun`, `Yaavaginda?`), await e.say(`Security Uncle`, `Two thousand nineteen-inda.`), await t.hud.fade(!0, 600), await e.say(``, `Seven floors later...`, 1800), t.player.rig.root.visible = !1, e.onEnd(() => t.player.rig.root.visible = !0);
        let c = placeOf(`canopyTowerC`),
          l = Math.cos(c.ry ?? 0),
          u = Math.sin(c.ry ?? 0),
          d = (e, t, n) => new Vector3(c.x - e * l + n * u, t, c.z + e * u + n * l);
        e.shot(d(15, 25, -45), d(0, 20, 20), d(13, 23.5, -41), 46), await t.hud.fade(!1, 600), await e.say(`Customer`, `Bro, you're late. Also I said no onion.`), await e.say(`Arjun`, `Sir, it's a dosa. Onion-e illa.`), await e.say(`Customer`, `...Emotionally there is onion.`), t.player.rig.root.visible = !0;
      }), t.hud.rating(o);
      let s = o >= 4.5 ? 40 : o >= 3 ? 10 : 0;
      s && t.addMoney(s), t.hud.notify(`OotaGo`, `Delivered · ${o.toFixed(1)} rating`, s ? `₹80 earned + ₹${s} tip. Keep it up!` : `₹80 earned. Customers love careful riders.`), await e.wait(1.5), t.hud.rating(null);
    }
  }, {
    id: `wrong-order`,
    title: `Wrong Order`,
    subtitle: `One chicken biryani. One very confused photographer.`,
    start: `darshini`,
    hint: `more orders waiting at Hotel Sampige Darshini`,
    reward: 150,
    texts: [[`Amma`, `Amma`, `Why is your location showing a LAKE? Are you safe? Eat something warm. Appa says hi (he did not say hi).`]],
    async run(e) {
      let t = e.g;
      e.hour(17.6), e.rain(0.75);
      let n = og(`lakeBund`, -5.5, 0, -4.2),
        r = og(`lakeBund`, -3.7, 0, -4.2),
        i = e.npc(`kavya`, n, `Kavya`);
      if (i.idle(`phone`), e.play(1)) {
        t.hud.notify(`OotaGo`, `New order · ₹90`, `Biryani Junction → "Sampige Kere, near the old sluice gate. Ask for K."`), t.ride || e.vehicle(`delivery`, placeNear(`darshini`, 4), !1, 2), await e.say(`Arjun`, `Lake address. Flat number illa, landmark illa. Just "ask for K". Sakkath.`), e.music(`explore`);
        let a = Math.hypot(placeOf(`darshini`).x - placeOf(`lakeBund`).x, placeOf(`darshini`).z - placeOf(`lakeBund`).z),
          o = e.timer(Math.max(150, Math.round(a / 3.2 + 60)), `Order cancelled. The biryani is now your dinner.`);
        t.hud.toast(`It starts to rain. Rain bonus: +₹20 on every order.`), await e.reach(`lakeBund`, `Deliver to <b>Sampige Kere</b> bund`, {
          radius: 6
        }), t.ride && (await e.reach(`lakeBund`, `Walk up the bund to find <b>"K"</b>`, {
          on: `foot`,
          radius: 8
        })), o(), e.music(`romance`), await e.cutscene(async () => {
          let a = e.clear(n.x, n.z),
            o = e.clear(r.x, r.z);
          t.player.teleport(new Vector3(o.x, 0.15, o.z), Math.atan2(a.x - o.x, a.z - o.z)), i.walker.teleport(new Vector3(a.x, 0.15, a.z), Math.atan2(o.x - a.x, o.z - a.z)), i.face(o.x, o.z);
          let s = og(`lakeBund`, -4.6, 1.3, -4.2),
            c = () => e.shot(og(`lakeBund`, -6.7, 1.7, -0.6), s),
            l = () => e.shot(og(`lakeBund`, -2.5, 1.7, -7.8), s),
            u = () => e.shot(og(`lakeBund`, -1, 1.7, -6.3), s);
          await e.establish(i.position), c(), await e.say(`Arjun`, `Excuse me, madam? Neevu K-aa? Chicken biryani?`), await e.say(`Kavya`, `I'm Kavya. I ordered one filter coffee. Three hours ago. From a different app.`), await e.say(`Arjun`, `Then lake-ge biryani yaaru order maadidru?`), await e.say(`Kavya`, `Maybe the egrets. Avru mane kaledkothidaare, they deserve biryani.`), l();
          let d = await e.choice(`She looks soaked and annoyed.`, [`"Half-half? It's getting cold anyway."`, `"Your coffee is on me. Next time, from a proper darshini."`, `"Not my problem, madam. I need a signature."`]);
          d === 2 ? (await e.say(`Kavya`, `Signature. Sure. *signs "Not My Problem"* Have a lovely evening.`), e.g.story.bond(`Kavya`, -1)) : (await e.say(`Kavya`, d === 0 ? `Biryani in the rain with a stranger. Amma would faint. ...Sari, kodi.` : `Proper darshini coffee? That's the most romantic thing anyone has said to me this year. Which is sad.`), e.g.story.bond(`Kavya`, 1)), u(), await e.say(`Kavya`, `I'm documenting this lake. Nanna ajji illi iddaga, it was three times this size. Every month swalpa swalpa shrink aagthide, and nobody can say who took it.`), await e.say(`Kavya`, `Banni, ondu thing torsthini. Bring your torch-light face.`);
        }), e.checkpoint(1);
      } else e.music(`romance`), e.place({
        x: r.x,
        z: r.z,
        ry: Math.atan2(n.x - r.x, n.z - r.z)
      });
      i.idle();
      let a = i.goVia(lg(e, i.position, placeOf(`sluiceGate`)), 1.8);
      e.mark(() => i.position), e.every(() => {
        if (i.mode === `go`) {
          let e = t.player.position.distanceTo(i.position),
            n = t.player.vel;
          i.pace = e < 7 && n.x * n.x + n.z * n.z > 6 ? 3.4 : e < 4 ? 2.4 : 1.8;
        }
      }), await e.reach(q(`sluiceGate`, 3, 180), `Follow <b>Kavya</b> to the sluice gate`, {
        on: `foot`,
        radius: 4
      });
      {
        let t = q(`sluiceGate`, 1.5, 180),
          n = () => Math.hypot(i.position.x - t.x, i.position.z - t.z) > 3.5;
        for (let t = 0; t < 4 && n(); t += 0.25) await e.wait(0.25);
        n() && i.walker.teleport(new Vector3(t.x, 0.3, t.z), i.walker.heading);
      }
      await Promise.race([a, e.wait(1.2)]), i.idle(), await e.cutscene(async () => {
        e.face(i, 1.9);
        let n = placeOf(`sluiceGate`);
        e.shot(ag(q(`sluiceGate`, 7, 40), 2.4), ag(n, 1)), await e.say(`Kavya`, `This gate controls the overflow into the drain. Yaaro weld maadbittidaare. The lake can't breathe.`);
        let r = placeOf(`surveyPegs`);
        e.shot(ag(q(`surveyPegs`, 12, 30), 3), ag(r, 0.5)), await e.say(`Kavya`, `And those red flags came last week. Survey pegs. On a lake bed. Nobody surveys water, Arjun.`), e.over(t.player.position, i.position), await e.say(`Arjun`, `So yaaro idu land antha think maadthidaare.`), await e.say(`Kavya`, `Someone thinks it will be. Thogoli, nanna number. Raatri illi hattira delivery bandaaga trucks kaanisidre, call me.`), t.hud.notify(`Gumpu`, `Kavya (Lake) 📷`, `Don't be a stranger. Also don't be weird.`);
      }), t.addMoney(20);
    },
    async after(e) {
      e.weather.targetRain = 0;
    }
  }, {
    id: `meter-mele`,
    title: `Meter Mele`,
    subtitle: `Meter plus half. The oldest negotiation in Bengaluru.`,
    start: `autoStand`,
    hint: `Auto Ramanna is looking for a night driver.`,
    reward: 400,
    texts: [[`Gumpu`, `Chirag`, `Bro. Posted 'Bangalore Bro Ep 1'. Your auto is in the thumbnail. Eleven followers became twelve.`]],
    async run(e) {
      let t = e.g;
      e.music(`explore`), e.hour(16.9);
      let n = e.npc(`ramanna`, q(`autoStand`, 2.2, 20), `Auto Ramanna`);
      n.idle(`talk`);
      let r = e.critical(e.vehicle(`auto`, placeNear(`autoStand`, 6), !0, 1), `Ramanna's auto`);
      if (e.play(1)) {
        await e.cutscene(async () => {
          e.face(n), await e.establish(n.position), e.over(t.player.position, n.position), await e.say(`Auto Ramanna`, `Neenena OotaGo hudga? Nikhil friend? Wheels iro yaavdaadru odsthiya antha helida.`), await e.say(`Arjun`, `Scooter, houdu. Auto... I have sat in one. Many times. In the back.`), await e.say(`Auto Ramanna`, `Same thing only, guru. Mooru chakra, ondu brain. Aa green auto thago. First passenger food street-alli kaaythidaare. Meter ide. Haakthiya illva, ninna conscience.`);
        }), await e.reach(r.position, `Get in <b>the auto</b>`, {
          on: r,
          radius: 3
        });
        let i = e.npc(`chirag`, q(`foodStreet`, 2.2, 10), `Chirag`);
        i.idle(`wave`), e.mark(() => i.position), await e.reach({
          x: i.position.x,
          z: i.position.z
        }, `Pick up the passenger at <b>5th Block food street</b>`, {
          radius: 6,
          slow: !0,
          on: r
        });
        let a = await ug(e, i, r, 1);
        e.onEnd(() => {
          try {
            a();
          } catch {}
        }), await e.say(`Chirag`, `Bro, Junction Square mall. Fast. I'm shooting a reel there at golden hour. Meter, is it? Meter haaki, right?`);
        let o = await e.choice(`Meter or haggle?`, [`"Meter, sir. Always meter."`, `"Meter mele ondu-vare, sir. Meter plus half. Peak time."`, `"Fixed. Three hundred."`]),
          s = 0;
        o !== 0 && hud2.add(`haggles`), o === 0 ? (await e.say(`Chirag`, `An honest auto driver?! Bro, this is content. Say hi to my eleven followers.`), s = 140, t.story.bond(`Ramanna`, 1)) : o === 1 ? (await e.say(`Chirag`, `One and a half? Bro it's 5 pm, not 5 am. ...Fine. Only because the light is perfect.`), s = 210) : (await e.say(`Chirag`, `Three hundred?? I'll walk. ...I can't walk, my shoes are white. Okay, go. Bega... hogi? Is that right?`), s = 300, t.story.bond(`Ramanna`, -1));
        let c = 0;
        e.every(e => {
          t.ride === r && (c += Math.abs(r.speed) * e * 0.06, t.hud.fare(Math.round(30 + c), o === 1 ? `×1.5` : void 0));
        }), e.onEnd(() => t.hud.fare(null));
        let l = [[`Chirag`, `Bro, can you drive a bit more... cinematic? Like, lean into turns?`], [`Chirag`, `Do you know any lake with a nice sunset? Everything here is either a lake or a parking lot.`], [`Chirag`, `My vlog is called "Bangalore Bro". It's about how to survive Bangalore. I moved here last Tuesday. Swalpa adjust maadi. See? Fluent.`]],
          u = 0;
        e.every(() => {
          if (u < l.length && c > 4 + u * 9) {
            let [e, n] = l[u++];
            t.hud.say(e, n);
          }
        }), await e.reach(`mall`, `Drop him at <b>Junction Square mall</b>`, {
          radius: 8,
          slow: !0,
          on: r
        }), a(), i.goTo(placeOf(`mall`).x, placeOf(`mall`).z, 1.6), t.addMoney(s), t.hud.fare(null), t.hud.toast(`Fare · ₹${s}`), await e.say(`Chirag`, `Here, bro, keep it. Five-star ride. Four-star. The turns were not cinematic.`), e.checkpoint(1);
      } else e.place(q(`mall`, 8, 0), r);
      let i = e.chatter([[`Auto Ramanna`, `Arjun, yelli iddiya? Stand-ge baa, bega. Aa app hudugaru matte bandidaare.`], [`Arjun`, `Again? They came yesterday only, no?`], [`Auto Ramanna`, `Ivattu innobba bandidaane. Dodda meese. Meese nodi naanu hedarolla, aadre swalpa company beku.`], [`Arjun`, `Bartini, Ramanna. Five minutes.`], [`Auto Ramanna`, `Bangalore five minutes-aa, nijavaada five minutes-aa? Bega baa.`]], {
        delay: 1.5,
        phone: {
          who: `Auto Ramanna`
        }
      });
      await e.reach(`autoStand`, `Return to <b>the auto stand</b>`, {
        radius: 8
      }), i();
      let a = mg(e, 3, q(`autoStand`, 4, 120), `App driver`),
        o = mg(e, 4, q(`autoStand`, 4, 160), `App driver`);
      await e.cutscene(async () => {
        t.ride && t.exitVehicle(), e.face(n, 1.9), e.over(t.player.position, n.position, -1), await e.say(`App driver`, `Ramanna, ee stand ivaga Nimma Savari partners-du. Company ward jothe "partner" aagide. Nimma hale autos thegeyiri.`), await e.say(`Auto Ramanna`, `Ee stand ninna company-ginta, ninna app-ginta, ninna meese-ginta hale-du, gothaa?`), e.two(t.player.position, a.position), await e.say(`App driver`, `Yaaru ivnu? Delivery boy-aa? Hogo, ninnanne yellaadru deliver maadko.`);
      }), t.ride && t.exitVehicle(), e.music(`mission`), t.hud.hint(`[Left click / J] Punch    [Shift] Sprint`), a.hostile = o.hostile = !0, a.fight(`player`), o.fight(`player`), hg(e, [a, o], [`Stand ivaga namdu!`, `Meter-ge bai!`, `Delivery boy-ge yen kelsa?`]), gg(e, [a, o]), e.objective(`Defend the stand: <b>knock out the app drivers</b>`, `enemy`), await _g(e, [a, o]), t.hud.hint(null), e.music(`explore`), await e.cutscene(async () => {
        e.face(n), e.over(t.player.position, n.position), await e.say(`Auto Ramanna`, `Hah! Kai boxer-du, driving yetthina gaadi-du. Auto ittko. Rent dina-ge three hundred, first week free.`), await e.say(`Auto Ramanna`, `Mattu Arjun, stand andre concrete alla. Stand andre jana. Yaaraadru idakke duddu kottaaga, idanna nenpinalli itko.`);
      });
    }
  }, {
    id: `xerox`,
    title: `Xerox and Notary`,
    subtitle: `Every file in the ward office passes through one machine.`,
    start: `xeroxShop`,
    hint: `Kavya says a xerox aunty knows everything about the lake.`,
    reward: 600,
    texts: [[`Amma`, `Amma`, `Aa moneylender matte bandidda. Nanna maga engineer antha helde. Engineer aagu kanda. Illa andre manager aadru.`]],
    async run(e) {
      let t = e.g,
        n = e.inside(`xerox`, -0.9, 2.7, Math.PI),
        r = () => e.resident(`xerox`, `Leela`),
        i = !1;
      if (e.play(1)) {
        await e.reach(n, `Step into <b>the xerox shop</b> and talk to <b>Leela</b>`, {
          on: `foot`,
          radius: 2.4
        }), r().face(t.player.position.x, t.player.position.z), r().idle(`talk`), await e.cutscene(async () => {
          e.over(t.player.position, r().position), await e.say(`Leela`, `Kavya-na auto-driver friend. Kootko. Machine muttbeda, adu kachchutte.`), await e.say(`Leela`, `Shetty antha ondu broker ward office-inda ondu file thagondhogidaane: survey number forty-seven. Sampige Kere. Ivattu raatri avna office-alli ide. Naale adu "lost" aagutte.`), await e.say(`Arjun`, `Naanu adanna kadiyabeka?`), await e.say(`Leela`, `Borrow. Permanently. Avna hudugru horge koothirthaare. Quiet-aagi hogu, crouch with C, delivery boy-nna yaaru nodalla. Sikkhaakkondre, odbeku.`);
        }), e.music(`tense`);
        let a = placeOf(`brokerOffice`),
          o = mg(e, 1, q(`brokerOffice`, 3, -30), `Shetty's boy`, `lathi`),
          s = mg(e, 2, q(`brokerOffice`, 4, 40), `Shetty's boy`, `bat`);
        o.idle(`phone`), s.idle(`talk`);
        {
          let e = q(`brokerOffice`, 8, -95);
          o.face(e.x, e.z), o.walker.heading = Math.atan2(e.x - o.position.x, e.z - o.position.z);
        }
        let c = !0;
        (async () => {
          let t = q(`brokerOffice`, 5, 70),
            n = q(`brokerOffice`, 5, -70);
          for (; c && !e.aborted;) await s.goTo(t.x, t.z, 1.2), await e.wait(2).catch(() => {}), await s.goTo(n.x, n.z, 1.2), await e.wait(2).catch(() => {});
        })(), e.onEnd(() => c = !1);
        let vector16 = new Vector3(),
          u = new Vector3(),
          d = e => {
            if (e.down) return 0;
            let n = t.player.position,
              r = n.clone().sub(e.position).setY(0),
              i = r.length(),
              a = new Vector3(Math.sin(e.walker.heading), 0, Math.cos(e.walker.heading)),
              o = t.player.stance === `sneak`,
              s = o ? 1.1 : 2.4,
              c = o ? 6 : 13,
              d = i > 0.001 ? r.normalize().dot(a) : 1;
            if (i >= s && !(i < c && d > 0.45)) return 0;
            vector16.copy(e.position).setY(e.position.y + 1.55), u.set(n.x - vector16.x, n.y + 1.1 - vector16.y, n.z - vector16.z);
            let f = u.length();
            return f > 0.5 && t.phys.rayStatic(vector16, u.normalize(), f) < f - 0.35 ? 0 : i < s ? 2.5 : (1 - i / c) * 2 + 0.6;
          },
          f = 0,
          p = 0;
        e.every(e => {
          if (i) return;
          let n = d(o),
            r = d(s),
            a = Math.max(n, r);
          if (f = a > 0 ? f + a * e : Math.max(0, f - e * 0.45), f > 0.3 && t.time - p > 4) {
            p = t.time;
            {
              let e = n >= r ? o : s;
              shout(t, `goon`, e.position, {
                pick: [SHOUTS.goon.indexOf(`Yaaru adu?`)],
                pitch: e.voicePitch
              });
            }
          }
        }), e.every(() => {
          !i && f >= 1 && (i = !0, c = !1, t.hud.toast(`Spotted!`), e.sfx(`whistle`), e.music(`chase`), o.hostile = s.hostile = !0, o.fight(`player`), s.fight(`player`), hg(e, [o, s], [`Ee kade bandidda!`, `Hidi avnu!`, `File thogo, file!`, `Office-alli yaaru?`]));
        }), e.onEnd(() => t.player.stance = `idle`), t.hud.hint(`[C] Crouch / sneak`);
        let m = e.chatter([[`Kavya`, `Leela aunty helidru nee hogthiddiya antha. Arjun, careful. Shetty hudugaru college hudugaru alla.`], [`Arjun`, `Naanu delivery boy. Nanna yaaru nodalla. Leela aunty-ne helidru.`], [`Kavya`, `Aunty is always right. Except about my haircut. Hogu. Crouch maadu.`]], {
          delay: 1,
          phone: {
            who: `Kavya`
          },
          when: () => !i && t.player.position.distanceTo(ag(a)) > 22
        });
        await e.reach(ag(a), `Sneak into <b>the broker's office</b> and take the file`, {
          on: `foot`,
          radius: 2.2
        }), m(), t.hud.hint(null), e.sfx(`pickup`), t.hud.toast(`Got it: Survey No. 47 — Sampige Kere`), e.checkpoint(1);
      } else e.place(q(`brokerOffice`, 4, 0));
      let a = i ? () => {} : e.chatter([[`Arjun`, `Survey forty-seven... Ondu file-ge ishtu security. Hagaadre ondu kere bele yeshtu?`]], {
        delay: 6,
        when: () => !i
      });
      await e.reach(n, i ? `Lose Shetty's boys and get back to <b>Leela</b>` : `Bring the file back to <b>Leela</b>`, {
        radius: 2.4,
        on: `foot`
      }), a(), t.player.stance = `idle`, e.music(`none`), r().face(t.player.position.x, t.player.position.z), r().idle(`talk`), await e.cutscene(async () => {
        e.over(t.player.position, r().position), await e.say(`Leela`, i ? `Ninnanna nodbittru. Next time, furniture thara iru.` : `Yaaru thale kooda etthlilla? Good. Delivery boy is invisible. Adanna use maadko.`), await e.say(`Leela`, `Survey forty-seven... Ee page hosadu. Yaaro hale record-nna re-type maadidaare. Same stamp. Different lake.`), await e.say(`Leela`, `Hogu. Naanu swalpa copies maadbeku.`);
      }), i && t.addMoney(-200);
    }
  }, {
    id: `old-friend`,
    title: `Old Friend`,
    subtitle: `Summer. The city is thirsty, and Pipeline Putta is selling.`,
    start: `tankerDepot`,
    hint: `A familiar voice calls from the tanker depot.`,
    reward: 1500,
    texts: [[`Gumpu`, `Nikhil`, `Mani called me. Don't mix with Putta's people maga. Also can you lend me five hundred. For a meeting. With a biryani.`]],
    async run(e) {
      let t = e.g;
      e.hour(16.2);
      let n = e.npc(`mani`, q(`tankerDepot`, 2.5), `Mani`);
      n.idle(`cheer`);
      let r = e.critical(e.vehicle(`tanker`, e.from ? q(`canopyTowerC`, 14, 0) : q(`tankerDepot`, 10.5), !1, 1), `The tanker`);
      e.play(1) ? (await e.cutscene(async () => {
        e.shot(og(`tankerDepot`, 0, 8, 16), og(`tankerDepot`, 0, 1.5, -6), og(`tankerDepot`, 1.2, 6.8, 13.5)), await e.hold(1.6), await e.say(`Mani`, `ARJUN-aa?! Gubbi Arjun? Canteen-bench Arjun? Maga, Koramangala-alli yen maadthidiya?`), sg(e, `tankerDepot`, n), await e.say(`Arjun`, `Delivering dosas. Driving autos. Stealing files for a xerox aunty. The usual, maga.`), await e.say(`Mani`, `Hah! Baa, ondu round nan jothe. Canopy Heights-ge ondu load beku. Summer-alli tanker-ge three thousand, mele thank you bere helthaare.`), await e.say(`Arjun`, `Three thousand-aa? Neerige?`), await e.say(`Mani`, `April-alli Bangalore-alli neerige, maga. Nee odsu, naanu navigate maadthini. Nanna back novu.`);
        let t = pLACES.tankerDepot;
        e.clearWay({
          x: t.x - Math.sin(t.ry ?? 0) * 4,
          z: t.z - Math.cos(t.ry ?? 0) * 4
        }, 16);
        let i = placeNear(`tankerDepot`, 10, 1.7),
          a = placeOf(`canopyTowerC`),
          o = hud3(i.x, i.z, a.x, a.z).find(([e, t]) => Math.hypot(e - i.x, t - i.z) > 8) ?? [a.x, a.z],
          s = Math.atan2(o[0] - i.x, o[1] - i.z),
          c = Math.cos(s - i.ry) >= 0 ? i.ry : i.ry + Math.PI;
        r.teleport(new Vector3(i.x, 0.3, i.z), c), e.clearWay({
          x: i.x,
          z: i.z
        }, 12);
      }), await e.reach(r.position, `Get in <b>the tanker</b>`, {
        on: r,
        radius: 4
      })) : e.place(q(`canopyTowerC`, 14, 0), r);
      let i = async () => {
          t.ride !== r && (await e.reach(r.position.clone(), `Get in <b>the tanker</b> again`, {
            on: r,
            radius: 4
          }));
        },
        a = await ug(e, n, r, 1);
      if (e.onEnd(() => {
        try {
          a();
        } catch {}
      }), e.play(1)) {
        e.music(`mission`), await e.say(`Mani`, `Turns-alli nidhaana. Eight thousand litres nee nilsidaaga nillalla.`), await i();
        let n = e.chatter([[`Mani`, `Ninge nenpideya, college-alli canteen bench mele nidde maadthidde? Principal photo thegedru. Notice board-alli haakidru.`], [`Arjun`, `Adu nidde alla, maga. Adu meditation.`], [`Mani`, `Meditation-alli gorke barolla, Arjun.`], [`Mani`, `Putta anna olle manushya. Swalpa... business-minded. Neeru illa andre avnu neeru kodthaane. Bele swalpa jaasti, ashte.`], [`Arjun`, `Swalpa jaasti andre?`], [`Mani`, `Neerina bele, mele ondu convenience fee. App thara.`]], {
          delay: 2,
          gap: 2.2,
          when: () => t.ride === r
        });
        await e.reach(`canopyTowerC`, `Deliver water to <b>Canopy Heights</b>`, {
          radius: 9,
          slow: !0,
          on: r
        }), n(), e.sfx(`splash`), t.hud.toast(`Water delivered. Residents applaud. Then complain about the price.`), await e.wait(1.5), e.checkpoint(1);
      }
      if (e.play(2)) {
        await e.say(`Mani`, `Ayyo. Police. Ee tanker-ge permit illa. Putta tankers-ge yaavaglu permit irolla. HODI HODI HODI!`), t.police.addHeat(e.tries > 0 ? 1.2 : 2.2, `unlicensed tanker`), e.music(`chase`), e.objective(`Lose the cops: get out of their sight, then out of the <b>red circle</b> on the map`);
        let n = e.chatter([[`Mani`, `Mirror nodu, mirror! Hinde jeep ide!`], [`Mani`, `Ayyo, nanna back! Speed breaker, maga, speed breaker!`], [`Arjun`, `Neene helidya, nidhaana antha!`], [`Mani`, `Adu police baruva mundhe!`], [`Mani`, `College fest bike race nenpideya? Adu bike. Idu eight thousand litres.`]], {
          delay: 3,
          gap: 3.5,
          when: () => t.ride === r
        });
        await e.wait(3), await e.until(() => t.police.level === 0), n(), e.checkpoint(2);
      }
      e.music(`mission`), await i(), await e.say(`Mani`, `Hahaha! Just like college fest, maga! Putta scratches nodo mundhe depot-ge thagondhogu.`);
      let o = e.chatter([[`Mani`, `Nijavaagi, Arjun. Nee illi yaake bande? Gubbi-alli ninna appa-ge shop ittu alva?`], [`Arjun`, `Shop hoythu. Saala bantu. Amma helidru, Bangalore-ge hogu, engineer aagu.`], [`Mani`, `Aaytha? Engineer?`], [`Arjun`, `Dosa engineer. Delivery department.`], [`Mani`, `Hah. Naanu tanker engineer. Namma batch chennaagi bandide, maga.`]], {
        delay: 2.5,
        gap: 2,
        when: () => t.ride === r
      });
      await e.reach(`tankerDepot`, `Return the tanker to <b>the depot</b>`, {
        radius: 10,
        slow: !0,
        on: r
      }), o(), a(), await e.cutscene(async () => {
        t.ride && t.exitVehicle();
        let i = q(`tankerDepot`, 10.5);
        r.teleport(new Vector3(i.x, 0.3, i.z), i.ry), sg(e, `tankerDepot`, n), await e.say(`Mani`, `Thago. Fifteen hundred. Neeru yellinda barutte antha kelalilla andre Putta jaasti kodthaane.`), await e.say(`Arjun`, `Yellinda barutte?`), await e.say(`Mani`, `...Nodu? Kelbitte. Adakke ninge fifteen hundred maathra.`), await e.say(`Mani`, `Arjun. Illige jaasti barbeda. Hinge start aagodu.`);
        let a = q(`tankerDepot`, 6, 20);
        n.goTo(a.x, a.z, 1.3), e.shot(og(`tankerDepot`, -2.5, 6.5, 14), og(`tankerDepot`, 0, 1.4, -3), og(`tankerDepot`, -1.5, 7.2, 15.5)), t.player.teleport(t.player.position.clone(), placeOf(`tankerDepot`).ry ?? 0), await e.hold(3);
      }), t.story.bond(`Mani`, 1);
    }
  }, {
    id: `ee-sala`,
    title: `Ee Sala Night`,
    subtitle: `The final. A bet. A very drunk best friend. A curfew.`,
    start: `pub`,
    hint: `Nikhil wants to watch the cricket final at the sports pub.`,
    reward: 500,
    texts: [[`Amma`, `Amma`, `Nikhil's mother called me. Why was he singing at 11 pm outside Aunty's gate? Is this what Bangalore does to people?`]],
    keepHour: !1,
    async run(e) {
      let t = e.g;
      e.hour(21.6);
      let n = e.play(1),
        r = e.npc(`nikhil`, n ? e.inside(`pub`, -1.7, 0.8, Math.PI / 2) : q(`pub`, 2), `Nikhil`);
      r.idle(`cheer`);
      let i = [];
      n && (i.push(...e.crowdOf(`pub`).filter(e => e.name !== `Bartender` && e.name !== `Bouncer`)), [[-3.3, 1.2], [-2.6, -1.2], [-1, -0.9]].forEach(([t, n], r) => i.push(e.npc({
        ...randomPedestrian(1e3 + r, !1),
        model: [`ped_club_m1`, `ped_office_m`, `ped_club_m2`][r]
      }, e.inside(`pub`, t, n, -Math.PI / 2)))), i.forEach(e => e.idle(`cheer`)));
      let a = n ? e.npc({
        ...randomPedestrian(2024, !1),
        model: `ped_club_m2`,
        top: 8004915
      }, e.inside(`pub`, -0.6, -0.2, -Math.PI / 2), `Rich kid`) : null;
      if (a?.idle(`talk`), n) {
        let n = mapData.landmarks.find(e => e.kind === `pub`).d;
        await e.reach(e.inside(`pub`, 0, n / 2 + 1.3), `Go to <b>the pub</b>: Nikhil is inside, watching the match`, {
          radius: 3.5
        }), await e.cutscene(async () => {
          e.place(e.inside(`pub`, -0.2, 1.7, -Math.PI / 2)), e.over(t.player.position, r.position), await e.say(`Nikhil`, `Last over, maga! Six runs beku! If we win this, I'm quitting my job! I'm kidding! I'm not kidding!`), a && e.over(a.position, t.player.position, -1), await e.say(`Rich kid`, `Ten thousand says they choke. Like every year.`);
          let n = await e.choice(`Take the bet?`, [`"Done. Ee sala cup namde."`, `"I don't bet. I deliver."`]);
          await e.say(`TV commentator`, `Last ball... and THAT is a SIX! Stadium-alli full gala-ta!`, 2600), i.forEach(e => e.idle(`cheer`)), n === 0 && (await e.say(`Rich kid`, `...Fine. Here. Don't tell my dad.`), t.addMoney(2e3)), await e.say(`Nikhil`, `WE WON! Ee sala cup namdu! I love everyone! I love this pub! I love Bhoomi.ai! ...Arjun, room spin aagthide. Is the room spinning?`), await e.say(`Rohan`, `Ee sala cup... namde? Namdu? Whatever bhai, we WON! Sakkath! Did I say it right?`), await e.say(`Arjun`, `Curfew eleven-ge, maga. Shobha Aunty eleven-ge gate lock maadthaare. Hogona, bega.`);
        }), e.checkpoint(1);
      } else e.place(q(`pub`, 3, 0));
      e.music(`mission`);
      let o = e.critical(e.vehicle(`scooter`, placeNear(`pub`, 3), !1, 3), `The scooter`),
        s = mapData.landmarks.find(e => e.kind === `pub`).d,
        c = n ? [e.inside(`pub`, 0, s / 2 - 2.6), e.inside(`pub`, 0, s / 2 - 0.4)] : [];
      c.length ? r.goVia([...c, o.position], 2.4) : r.goTo(o.position.x, o.position.z, 2.4), await e.reach(o.position, `Get on <b>the scooter</b> with Nikhil`, {
        on: o,
        radius: 3
      });
      let l = mapData.landmarks.find(e => e.kind === `pub`),
        u = await ug(e, r, o, 1, c.length && (r.position.x - l.x) * Math.sin(l.ry) + (r.position.z - l.z) * Math.cos(l.ry) < s / 2 - 1.5 ? c : []);
      e.onEnd(() => {
        try {
          u();
        } catch {}
      }), e.timer(140, `Gate locked. You sleep on the bench outside. Shobha Aunty will hear about this.`);
      let d = e.chatter([[`Nikhil`, `Maga... ninge gottha... naanu ninna best friend. Ninge gottha?`], [`Arjun`, `Gottu, Nikhil. Five times helidya.`], [`Nikhil`, `Six. Ee sala... six. Last ball six. Life-alli ondu six beku, maga.`], [`Nikhil`, `Naale manager-ge mail maadthini. Dear sir, cup namdu. Regards, Nikhil. Resignation.`], [`Arjun`, `Naale nee nidde maadthiya. Mail maadalla.`], [`Nikhil`, `Arjun... Shobha Aunty-ge helbeda. Aunty-ge nanna mele trust ide. Rasam trust.`]], {
          delay: 4,
          gap: 3,
          when: () => t.ride === o
        }),
        f = 0,
        p = 0;
      e.every(e => {
        if (t.ride !== o) return;
        let n = Math.abs(o.body.angvel().y) * Math.abs(o.speed) * 0.08 + (o.controls.brake > 0.5 && o.speed > 6 ? 0.6 : 0);
        f = Math.max(0, f + (n - 0.25) * e * 0.12), f > 0.5 && p < 1 && (p = 1, t.hud.say(`Nikhil`, `Nidhaana maga... nidhaana... dosa vaapas barthide...`)), f > 0.8 && p < 2 && (p = 2, t.hud.say(`Nikhil`, `ARJUN. Ivaga naanu joke maadthilla.`));
      }), e.failIf(() => f >= 1 ? `Nikhil threw up. On you. On the scooter. On the city.` : null);
      let m = hud3(placeOf(`pub`).x, placeOf(`pub`).z, placeOf(`pg`).x, placeOf(`pg`).z),
        h = m[Math.floor(m.length * 0.45)] ?? [placeOf(`checkpoint`).x, placeOf(`checkpoint`).z],
        g = {
          x: h[0],
          z: h[1]
        };
      [e.npc(`police`, {
        x: g.x + 2,
        z: g.z,
        ry: 0
      }), e.npc(`police`, {
        x: g.x - 2,
        z: g.z,
        ry: Math.PI
      })].forEach(e => e.idle()), t.markers.push({
        x: g.x,
        z: g.z,
        kind: `police`
      }), e.onEnd(() => {
        let e = t.markers.findIndex(e => e.kind === `police` && e.x === g.x);
        e >= 0 && t.markers.splice(e, 1);
      }), t.hud.toast(`Drunk-driving checkpoint ahead. Nikhil is drunk, you're not, but explain that to them. Avoid it.`, 5e3);
      let _ = !1;
      e.every(() => {
        !_ && e.near(g, 18) && (_ = !0, t.police.addHeat(1.5, `skipped checkpoint`), e.sfx(`whistle`), t.hud.say(`Constable`, `Oi! Nillsu! Idakke oodu!`));
      });
      let v = e.failIf(() => t.ride !== o && t.player.position.distanceTo(o.position) > 60 ? `You left Nikhil behind. He is now asleep on a footpath.` : null);
      await e.reach(`pg`, `Get Nikhil home to <b>the PG</b> before the 11 o'clock curfew: go round the <b>police checkpoint</b>`, {
        radius: 6,
        slow: !0,
        on: o,
        avoid: {
          x: g.x,
          z: g.z,
          r: 30
        }
      }), d(), t.police.level > 0 && (e.objective(`Lose the cops first: out of their sight and out of the <b>red circle</b> on the map. Aunty will not open the gate for a police escort`), await e.until(() => t.police.level === 0), await e.reach(`pg`, `Back to <b>the PG</b>`, {
        radius: 6,
        slow: !0,
        on: o
      })), v(), u();
      let y = e.npc(`shobha`, q(`pg`, -2.4, 25), `Shobha Aunty`);
      await e.cutscene(async () => {
        t.ride && t.exitVehicle(), await e.establish(y.position), sg(e, `pg`, y), await e.say(`Shobha Aunty`, `Ten fifty-eight. Hmm. Mattu ee Nikhil yaake kumbalakaayi thara nagthaidaane?`), await e.say(`Nikhil`, `Aunty... cup namdu... I love your rasam...`), await e.say(`Shobha Aunty`, `Olage. Ibbru. Nimbe juice, aamele nidde. Arjun, nee olle friend. Thalege hathsko beda.`);
      }), t.story.bond(`Nikhil`, 1);
    }
  }, {
    id: `lake`,
    title: `The Lake Doesn't Lie`,
    subtitle: `Some photos are worth more than the photographer.`,
    start: `lakeBund`,
    hint: `Kavya: "Trucks at the lake. Come now. Quietly."`,
    reward: 3e3,
    async run(e) {
      let t = e.g;
      e.hour(18.4), e.music(`tense`);
      let n = e.npc(`kavya`, q(`lakeBund`, e.from ? 8 : 3, e.from ? 60 : 20), `Kavya`);
      if (n.idle(`phone`), e.play(1)) {
        await e.cutscene(async () => {
          e.face(n), e.over(t.player.position, n.position), await e.say(`Kavya`, `You came. Nodi, pegs hattira. Those men are filling the lake edge with debris. Every night, swalpa more land.`), e.shot(ag(q(`surveyPegs`, 7, 20), 2), ag(q(`surveyPegs`, 2, 200), 0.9)), await e.say(`Kavya`, `If I get their tanker's number plate and the dumping in one photo, it's proof. Cover me.`);
        });
        let r = [`lathi`, `bat`, `hockey`, `plank`],
          i = [0, 1, 2, 3].map(t => mg(e, t + 5, q(`surveyPegs`, 3 + t, t * 80), `Putta's boy`, r[t]));
        i.forEach((e, t) => e.idle(t % 2 ? `talk` : `folded`)), e.vehicle(`tanker`, q(`surveyPegs`, 9, 120), !1, 2);
        let a = e.clear(q(`surveyPegs`, 14, 200).x, q(`surveyPegs`, 14, 200).z);
        n.goVia(lg(e, n.position, a), 1.4), e.mark(() => n.position), await e.reach(q(`surveyPegs`, 12, 210), `Stay close to <b>Kavya</b> while she shoots`, {
          on: `foot`,
          radius: 6
        });
        let o = () => Math.hypot(n.position.x - a.x, n.position.z - a.z) > 3;
        for (let t = 0; t < 4 && o(); t += 0.25) await e.wait(0.25);
        o() && n.walker.teleport(new Vector3(a.x, 0.3, a.z), n.walker.heading), n.idle(`phone`), e.sfx(`camera`), await e.wait(1.2), e.sfx(`camera`), await e.cutscene(async () => {
          e.face(n, 1.6), e.shot(ag(q(`surveyPegs`, 7, 20), 2), ag(q(`surveyPegs`, 4, 200), 1.2), ag(q(`surveyPegs`, 6.2, 25), 1.95)), await e.say(`Putta's boy`, `Oi! Camera! Madam photo hodithidaare!`), await e.say(`Putta's boy`, `Aa camera kodi, madam. Chennaagi. Illa andre... chennaagi alla.`), e.two(t.player.position, n.position), await e.say(`Kavya`, `Arjun...`), await e.say(`Arjun`, `Sluice gate-ge odi. Naanu nodkothini. App drivers mele practice aagide.`);
        }), n.goVia(lg(e, n.position, placeOf(`sluiceGate`)), 4), e.music(`chase`), i.forEach(e => {
          e.hostile = !0, e.fight(`player`);
        }), hg(e, i, [`Camera kodi, madam!`, `Putta anna-ge gotthide!`, `Odi hogbeda!`, `Lake namdu, guru!`, `Hodi avnanna!`]), gg(e, i), e.objective(`Fight off <b>Putta's crew</b>`, `enemy`), await _g(e, i), e.checkpoint(1);
      } else e.place(q(`lakeBund`, 10, 30));
      e.music(`mission`);
      let r = e.vehicle(`tanker`, q(`lakeBund`, 50, 180), !1, 1),
        i = e.critical(e.vehicle(`scooter`, q(`lakeBund`, 4, 100), !1, 5), `The scooter`);
      n.goTo(i.position.x, i.position.z, 4.6), await e.say(`Kavya`, `Arjun! Innondu tanker! That's Putta's own! Scooter thagoli!`), await e.reach(i.position, `Get on <b>the scooter</b>`, {
        on: i,
        radius: 3.5
      });
      let a = await ug(e, n, i, 1);
      e.onEnd(() => {
        try {
          a();
        } catch {}
      });
      let o = dg(e, r, () => t.playerPos, 0.9),
        s = e.mark(() => r.position, `enemy`),
        c = 0,
        l = !1,
        u = [`Kavya`, `Avnu hinde illa! Lost him! Ayyo, nanna heart...`];
      e.every(n => {
        l || (c = r.position.distanceTo(t.playerPos) > 130 ? c + n : 0, c > 3 && (l = !0, o(), s(), t.hud.toast(`You lost Putta's tanker`), t.hud.say(...u), e.objective(`Get to <b>Leela's xerox shop</b>`)));
      }), await e.say(`Kavya`, `Leela aunty xerox shop-ge! Avrige gottu what to do with these!`), e.objective(`Escape Putta's tanker: get to <b>Leela's xerox shop</b>`);
      let d = e.chatter([[`Kavya`, `Avnu hattira barthidaane! Left! Illa, nanna left alla, ninna left!`], [`Arjun`, `Ondu vaara munche naanu dosa deliver maadthidde, Kavya.`], [`Kavya`, `Ivattu nee proof deliver maadthidiya. Bega!`], [`Kavya`, `Photo safe ide. Cloud-ge upload aaythu. Network ondu bar ashte, aadru aaythu.`], [`Kavya`, `Leela aunty-ge gottu yaarige kodbeku antha. Avrige yellaru gottu.`]], {
          delay: 2,
          gap: 2.5,
          when: () => t.ride === i
        }),
        f = e.failIf(() => t.ride !== i && t.player.position.distanceTo(i.position) > 60 ? `You left Kavya behind with Putta's tanker.` : null);
      await e.reach(`xeroxShop`, l ? `Get to <b>Leela's xerox shop</b>` : `Putta's tanker is chasing you: outrun it to <b>Leela's xerox shop</b>`, {
        radius: 6,
        on: i
      }), s(), d(), f(), a(), o();
      let p = e.inside(`xerox`, -0.9, 2.7, Math.PI),
        m = e.inside(`xerox`, 0.5, 2.7, Math.PI);
      n.goTo(m.x, m.z, 3.5), await e.reach(p, `Run inside <b>Leela's shop</b>`, {
        on: `foot`,
        radius: 2.4
      });
      let h = e.resident(`xerox`, `Leela`);
      h.face(t.player.position.x, t.player.position.z), h.idle(`talk`), e.music(`none`), await e.cutscene(async () => {
        e.over(t.player.position, h.position), await e.say(`Kavya`, `Aunty, nodi. The dumping, the pegs, the tanker's plate. All in one frame.`), e.over(n.position, h.position), await e.say(`Leela`, `...Survey forty-seven. Re-typed. Neerina mele pegs. Raatri Putta trucks edge fill maadthive.`), e.close(h), await e.say(`Leela`, `Yaaro ee kere two thousand crore bele antha think maadthidaare.`, 4200);
      }), t.story.bond(`Kavya`, 1);
    },
    finale: !0
  }];
var   textContent4 = `
.cr-roll { position: absolute; inset: 0; overflow: hidden; z-index: 60; background: radial-gradient(120% 90% at 50% 40%, #1c1030 0%, #0b0714 70%); color: #fff; pointer-events: auto; animation: cr-in 1s ease-out both; }
.cr-scroll { position: absolute; left: 50%; top: 0; width: min(36em, 88vw); translate: -50% 0; text-align: center; will-change: transform; font-size: clamp(14px, 1.9vh, 20px); }
.cr-head h1 { margin: 0; font: var(--dw, 800) 4.4em/1 var(--f-display, sans-serif); letter-spacing: .02em; }
.cr-head p { margin: .2em 0 0; font-size: 1.6em; color: var(--marigold, #f5a524); }
.cr-head span { display: block; margin-top: .8em; font: 700 .85em/1.2 var(--f-ui, sans-serif); letter-spacing: .18em; text-transform: uppercase; color: var(--soft, #cfc8e0); }
.cr-lede, .cr-thanks, .cr-scroll > p { color: var(--soft, #cfc8e0); line-height: 1.5; margin: 1.6em 0; }
.cr-row { margin: 1.5em 0; }
.cr-row small { display: block; font: 700 .72em/1.2 var(--f-ui, sans-serif); letter-spacing: .16em; text-transform: uppercase; color: var(--marigold, #f5a524); }
.cr-row b { display: block; margin-top: .25em; font-weight: 600; font-size: 1.05em; line-height: 1.35; }
.cr-scroll h3 { margin: 3em 0 1em; font: 800 1.1em/1.2 var(--f-display, sans-serif); letter-spacing: .12em; text-transform: uppercase; }
.cr-end { margin: 5em 0 0; font: var(--dw, 800) 1.8em/1.2 var(--f-display, sans-serif); }
.cr-skip { position: absolute; right: 1.2em; bottom: 1em; font: 600 .8em/1 var(--f-ui, sans-serif); letter-spacing: .08em; color: rgb(255 255 255 / .55); }
.cr-tag { position: absolute; left: 0; right: 0; bottom: 14%; text-align: center; font: 600 1.25em/1.4 var(--f-ui, sans-serif); color: #fff; text-shadow: 0 2px 14px rgb(0 0 0 / .8); pointer-events: none; z-index: 50; animation: cr-in .9s ease-out both; }
.cr-tag.big { bottom: 22%; font: var(--dw, 800) 2.4em/1.1 var(--f-display, sans-serif); letter-spacing: .01em; }
.cr-tag.out { opacity: 0; transition: opacity .6s; }
.cr-done { position: absolute; inset: 0; z-index: 61; display: grid; place-items: center; background: radial-gradient(120% 90% at 50% 40%, rgb(28 16 48 / .94) 0%, rgb(11 7 20 / .97) 70%); color: #fff; pointer-events: auto; animation: cr-in .8s ease-out both; }
.cr-done > div { width: min(34em, 88vw); text-align: center; font-size: clamp(14px, 1.9vh, 19px); }
.cr-done small { display: block; font: 700 .8em/1.2 var(--f-ui, sans-serif); letter-spacing: .2em; text-transform: uppercase; color: var(--marigold, #f5a524); }
.cr-done h1 { margin: .35em 0 .2em; font: var(--dw, 800) 3.4em/1 var(--f-display, sans-serif); }
.cr-done p { margin: .9em 0; color: var(--soft, #cfc8e0); line-height: 1.5; }
.cr-done p b { color: #fff; }
.cr-done .cr-acts { display: flex; flex-direction: column; gap: .7em; margin-top: 1.8em; }
.cr-done button { font: 700 1.05em/1 var(--f-ui, sans-serif); padding: 1em 1.2em; border-radius: .7em; border: 0; cursor: pointer; }
.cr-done .cr-vote { background: var(--marigold, #f5a524); color: #1a1022; }
.cr-done .cr-stay { background: rgb(255 255 255 / .1); color: #fff; border: 1px solid rgb(255 255 255 / .25); }
.cr-done button:hover, .cr-done button:focus-visible { filter: brightness(1.1); outline: 2px solid #fff; outline-offset: 2px; }
.cr-done kbd { font: 700 .75em/1 var(--f-ui, sans-serif); padding: .2em .45em; margin-left: .6em; border-radius: .3em; background: rgb(0 0 0 / .18); }
.cr-done .cr-stay kbd { background: rgb(255 255 255 / .16); color: #fff; }
@keyframes cr-in { from { opacity: 0; } }
`,
  bg = !1,
  xg = () => {
    if (bg) return;
    bg = !0;
    let e = document.createElement(`style`);
    e.textContent = textContent4, document.head.append(e);
  },
  Sg = e => new Promise(t => setTimeout(t, e));
async function Cg(director, title, subtitle, script) {
  let card = director.g.hud.chapterCard(title, subtitle, script);
  await Sg(250), director.g.hud.fade(!1, 1300), await Sg(3700), director.g.hud.fade(!0, 700), await card;
}
async function wg(html, hold, big = !1) {
  xg();
  let tag = hud9(`div`, big ? `cr-tag big` : `cr-tag`, html);
  Eo().append(tag);
  let start = performance.now(),
    visible = () => !!document.querySelector(`.nu-subs .nu-sub, .nu-cards > *`),
    showing = visible();
  for (; performance.now() - start < hold * 1e3 && (showing || !visible());) await Sg(100);
  tag.classList.add(`out`), setTimeout(() => tag.remove(), 700);
}
function Tg(director) {
  xg();
  let roll = hud9(`div`, `cr-roll`, `<div class="cr-scroll">${menus19()}</div><span class="cr-skip">Space to skip</span>`);
  Eo().append(roll);
  let scroll = roll.querySelector(`.cr-scroll`);
  return new Promise((resolve) => {
    let done = !1,
      animation,
      interval = 0,
      start = performance.now(),
      close = () => {
        done || (done = !0, removeEventListener(`keydown`, onKey, !0), removeEventListener(`pointerdown`, onPointer, !0), clearInterval(interval), animation?.cancel(), roll.style.transition = `opacity .7s`, roll.style.opacity = `0`, setTimeout(() => {
          roll.remove(), resolve();
        }, 700));
      },
      early = () => performance.now() - start < 1200,
      onKey = (event) => {
        !event.repeat && !early() && [`Space`, `Enter`, `NumpadEnter`].includes(event.code) && (event.preventDefault(), close());
      },
      onPointer = () => {
        early() || close();
      };
    addEventListener(`keydown`, onKey, !0), addEventListener(`pointerdown`, onPointer, !0), interval = window.setInterval(() => {
      if (!early()) for (let pad of navigator.getGamepads?.() ?? []) pad && [0, 1, 9].some((index) => pad.buttons[index]?.pressed) && close();
    }, 120), director.onEnd(close), requestAnimationFrame(() => {
      let height = scroll.scrollHeight,
        viewHeight = innerHeight,
        duration = (height + viewHeight) / 62 * 1e3;
      animation = scroll.animate([{
        transform: `translateY(${viewHeight}px)`
      }, {
        transform: `translateY(${-height - 40}px)`
      }], {
        duration: duration,
        easing: `linear`,
        fill: `forwards`
      }), animation.finished.then(close, () => {});
    });
  });
}
function Eg() {
  xg();
  let screen = hud9(`div`, `cr-done`, `<div>
    <small>Chapter 1 complete</small>
    <h1>Thank you for playing</h1>
    <p>That was <b>Koramangala</b>. <b>Chapter 2, Indiranagar's 100 Feet Road</b>, is being built right now.</p>
    <p>Pick the area you want after that, and leave your email to hear the day Chapter 2 is out.</p>
    <div class="cr-acts">
      <button class="cr-vote">Vote and get told when Chapter 2 is out ↗<kbd>Enter</kbd></button>
      <button class="cr-stay">Keep exploring Koramangala<kbd>Esc</kbd></button>
    </div></div>`);
  Eo().append(screen), analytics3(`chapter_end_screen`, {});
  let vote = screen.querySelector(`.cr-vote`),
    stay = screen.querySelector(`.cr-stay`);
  return new Promise((resolve) => {
    let start = performance.now(),
      early = () => performance.now() - start < 900,
      done = !1,
      close = () => {
        done || (done = !0, removeEventListener(`keydown`, onKey, !0), clearInterval(tick), screen.style.transition = `opacity .6s`, screen.style.opacity = `0`, setTimeout(() => {
          screen.remove(), resolve();
        }, 600));
      },
      openVote = () => {
        early() || menus12(null, `game-chapter-end`) && (vote.textContent = `Vote opened in a new tab ↗`, stay.focus());
      },
      onKey = (event) => {
        event.repeat || early() || (event.code === `Enter` || event.code === `NumpadEnter` ? (event.preventDefault(), event.stopPropagation(), document.activeElement === stay ? close() : openVote()) : (event.code === `Escape` || event.code === `Space`) && (event.preventDefault(), event.stopPropagation(), close()));
      };
    vote.addEventListener(`click`, openVote), stay.addEventListener(`click`, () => {
      early() || close();
    }), addEventListener(`keydown`, onKey, !0);
    let tick = window.setInterval(() => {
      if (!early()) for (let pad of navigator.getGamepads?.() ?? []) pad && [1, 9].some((index) => pad.buttons[index]?.pressed) && close();
    }, 120);
    vote.focus();
  });
}
async function Dg(director) {
  let game = director.g,
    leelaPos = director.inside(`xerox`, -0.9, 2.7, Math.PI),
    kavyaPos = director.inside(`xerox`, 0.5, 2.7, Math.PI),
    xeroxShop = placeOf(`xeroxShop`);
  await game.hud.fade(!0, 700), director.hour(20.3), director.music(`romance`), director.place(leelaPos);
  let leela = director.resident(`xerox`, `Leela`),
    kavya = director.npc(`kavya`, kavyaPos, `Kavya`);
  leela.face(game.player.position.x, game.player.position.z), kavya.face(game.player.position.x, game.player.position.z), kavya.idle(`phone`), await director.cutscene(async () => {
    game.hud.fade(!1, 900), director.over(game.player.position, leela.position), await director.say(`Leela`, `Moru copy ide. Ondu nange, ondu Kavya-ge. Moorneyadu... bere yaarigu gottagbaardu.`), director.over(kavya.position, leela.position), await director.say(`Kavya`, `Naale first page-alli bartide. Putta-ge ivattu nidde barolla, Leela aunty.`), await director.say(`Leela`, `Nidde barbeda. Kere-ge innu jana beku, kayuthide.`), director.over(game.player.position, kavya.position, -1), await director.say(`Arjun`, `Delivery boy aagi bandhe. Ivattu kere-ge deliver maadidhe.`), game.hud.notify(`Gumpu`, `Unknown number`, `Interesting photos, delivery boy. 100 Feet Road, Indiranagar. Come alone. Bring the scooter.`), await director.wait(1.6), director.close(game.player), await director.say(`Arjun`, `"Come alone"? Maga, naanu yaavaglu alone alla. Aadre Indiranagar... innu modalu.`);
  }), await game.hud.fade(!0, 700), kavya.dispose(), director.place({
    x: xeroxShop.x,
    z: xeroxShop.z,
    ry: (xeroxShop.ry ?? 0) + Math.PI
  }), await Sg(300), await director.cutscene(async () => {
    game.hud.fade(!1, 900);
    let playerPos = game.player.position,
      lakeBund = placeOf(`lakeBund`),
      toLake = new Vector3(lakeBund.x - playerPos.x, 0, lakeBund.z - playerPos.z).normalize();
    director.shot(playerPos.clone().addScaledVector(toLake, -8).setY(10), playerPos.clone().addScaledVector(toLake, 140).setY(3), playerPos.clone().addScaledVector(toLake, -40).setY(85)), await director.wait(1.5), await director.say(`Arjun`, `Sampige Kere. Eradu saavira crore. Mooru copy, ondu scooter, ondu backlog. Namma ooru, maga. Modalu ide.`), await director.wait(2.5);
  }), await game.hud.fade(!0, 900), game.hud.show(!1), director.music(`title`), game.hud.clearSubs(), wg(`Sakkath, Arjun. Aunty has kept the rasam hot.`, 4.2), await Cg(director, `End of Chapter 1`, `Koramangala`, `ಮೊದಲ ಅಧ್ಯಾಯ ಮುಗಿಯಿತು`), await Tg(director), wg(`Indiranagar. Coming soon.`, 4.2), await Cg(director, `Next · Chapter 2`, `100 Feet Road`, `ಇಂದಿರಾನಗರ`), await Eg(), director.music(`none`), game.hud.show(!0), game.cam.snap(), await game.hud.fade(!1, 1200), wg(`Keep exploring Koramangala`, 6, !0), game.hud.toast(`Chapter 1 complete. The lake, the lanes and the side stories are yours.`, 6e3), setTimeout(() => {
    game.hud.notify(`Amma`, `Amma`, `Indiranagar next, is it? After that come to Malleshwaram. Filter coffee is on me.`), game.hud.toast(`Changed your mind about the next area? [Esc] Unlock the next area`, 7e3);
  }, 9e3);
}
function Og(target, distance, degrees = 0) {
  let place = placeOf(target),
    bearing = (place.ry ?? 0) + degrees * Math.PI / 180;
  return {
    x: place.x + Math.sin(bearing) * distance,
    z: place.z + Math.cos(bearing) * distance,
    ry: (place.ry ?? 0) + Math.PI
  };
}
function kg(director, target) {
  let place = placeOf(target),
    spot = director.clear(place.x, place.z, 0.6),
    dog = new Pedestrian(director.g, CAST.arjun, new Vector3(spot.x, 0.15, spot.z), place.ry ?? 0, {
      dog: !0
    });
  return dog.name = `Biscuit`, director.onEnd(() => dog.dispose()), dog;
}
var Ag = (director, promise, limit) => {
    let done = !1;
    return promise.then(() => done = !0), director.until(() => done, limit);
  },
  jg = [{
    id: `side-biscuit`,
    title: `Biscuit Is Missing`,
    subtitle: `Colonel Uncle. Retired. Not retired from worrying.`,
    start: `park`,
    hint: `a retired colonel is pacing at the park`,
    unlock: 1,
    reward: 150,
    texts: [[`Gumpu`, `Colonel Uncle`, `Arjun. Biscuit is home. You are hereby awarded the Order of the Filter Coffee, Third Class.`]],
    async run(director) {
      let game = director.g;
      director.music(`explore`);
      let colonel = director.npc(`colonel`, Og(`park`, 3, 30), `Colonel Uncle`);
      colonel.idle(`talk`), colonel.face(game.player.position.x, game.player.position.z), await director.cutscene(async () => {
        director.face(colonel), await director.establish(colonel.position), director.over(game.player.position, colonel.position), await director.say(`Colonel Uncle`, `You! Young man! Delivery boy-aa? Good. Do you know how to follow orders?`), await director.say(`Arjun`, `Uncle, I just follow the blue dot on the map.`), await director.say(`Colonel Uncle`, `Same thing. My dog, Biscuit, has gone AWOL. Six hours. Last seen at oh-six-hundred hours at the food street, chasing a vada.`), director.over(colonel.position, game.player.position, -1);
        let answer = await director.choice(`Colonel Uncle wants your help.`, [`"Uncle, did you file a missing report?"`, `"Uncle, is Biscuit... a real dog?"`, `"I will find him, sir."`]);
        answer === 0 ? await director.say(`Colonel Uncle`, `I filed it with myself. Cases of this nature are solved faster that way.`) : answer === 1 ? await director.say(`Colonel Uncle`, `He has a pension, boy. Of course he is real.`) : (await director.say(`Colonel Uncle`, `Spoken like a soldier. Shabhash! Dismissed!`), director.g.story.bond(`Colonel Uncle`, 1)), await director.say(`Colonel Uncle`, `He answers to "Biscuit", "Biscuitu", and the sound of a steel plate.`);
      }), await director.reach(`foodStreet`, `Look for <b>Biscuit</b> at the 5th Block food street`, {
        on: `foot`,
        radius: 12
      });
      let dog = kg(director, Og(`foodStreet`, 4, 25));
      dog.idle(), director.mark(() => dog.position), director.objective(`Catch <b>Biscuit</b>`, `person`), await director.until(() => director.near(dog.position, 7)), await director.cutscene(async () => {
        dog.face(game.player.position.x, game.player.position.z), director.over(game.player.position, dog.position, 1, 0.55), await director.say(`Arjun`, `Biscuit? Biscuitu? Baa illi, baa.`), await director.say(`Arjun`, `*rattles an imaginary steel plate*`), await director.wait(0.8), await director.say(``, `Biscuit looks at him. Biscuit looks at the vada. Biscuit chooses the vada.`, 2400);
      });
      let teaStall = placeOf(`teaStall`);
      director.music(`chase`), dog.flee(game.player.position, 5);
      let chase = dog.goTo(teaStall.x, teaStall.z, 4.6);
      if (game.hud.toast(`He is fast for a dog with a pension.`), await director.reach(`teaStall`, `Chase <b>Biscuit</b> to the tea stall`, {
        on: `foot`,
        radius: 7
      }), await Ag(director, chase, 12), Math.hypot(dog.position.x - teaStall.x, dog.position.z - teaStall.z) > 8) {
        let spot = director.clear(teaStall.x + 2, teaStall.z - 1, 0.6);
        dog.walker.teleport(new Vector3(spot.x, 0.15, spot.z), dog.walker.heading);
      }
      dog.idle(), director.music(`explore`), await director.cutscene(async () => {
        director.over(game.player.position, dog.position, 1, 0.55), await director.say(`Arjun`, `Sari. New plan. Tea stall. Illi yellara hatra biscuit packet irutte.`), await director.say(`Chai Anna`, `Hatthu rupaayi, thambi. Naayige biscuit-aa?`), await director.say(`Arjun`, `Biscuit for Biscuit. Houdu. This is exactly the plan.`), game.addMoney(-10), game.hud.toast(`Bought one packet of biscuits · −₹10`), dog.face(game.player.position.x, game.player.position.z);
      }), dog.follow(() => game.player.position, 2.2, 3.2), director.objective(`Walk <b>Biscuit</b> back to <b>Colonel Uncle</b> at the park`), await director.reach(`park`, `Walk <b>Biscuit</b> back to <b>Colonel Uncle</b> at the park`, {
        on: `foot`,
        radius: 9
      }), dog.idle(), dog.face(colonel.position.x, colonel.position.z), await director.cutscene(async () => {
        director.face(colonel, 1.9), director.over(game.player.position, colonel.position), await director.say(`Colonel Uncle`, `Biscuit! Report!`), await director.say(`Colonel Uncle`, `Hmm. He does that on Tuesdays. ...Today is Tuesday. I had forgotten.`), await director.say(`Arjun`, `Uncle?!`), await director.say(`Colonel Uncle`, `Still. You followed orders under fire. In my day this was worth a medal. Here, take a hundred and fifty rupees. Do not tell my wife it came from the biscuit fund.`);
      });
    }
  }, {
    id: `side-guests`,
    title: `No Guests After Nine`,
    subtitle: `Shobha Aunty's rules. Nikhil's cricket friends. Arjun in the middle.`,
    start: `pg`,
    hint: `Nikhil needs a favour at the PG gate`,
    unlock: 2,
    reward: 200,
    texts: [[`Gumpu`, `Nikhil`, `Maga you saved my life. Biryani is on me. (Also Aunty is now asking who "Raju from Hubli" is. Do not ask.)`]],
    async run(director) {
      let game = director.g;
      director.hour(19.1), director.music(`tension`);
      let aunty = director.npc(`shobha`, Og(`pg`, -2.4, 25), `Shobha Aunty`);
      aunty.idle(`talk`), director.play(1) ? (game.hud.notify(`Gumpu`, `Nikhil`, `MACHA EMERGENCY. 4 friends coming for the match. Aunty is at the gate. Keep her busy. I will owe you a biryani.`), await director.say(`Arjun`, `Rule is no guests after nine. Ivaga eight-thirty. Technically they are early. For nine.`), await director.reach(`pg`, `Reach <b>Shobha Aunty's PG</b> gate`, {
        on: `foot`,
        radius: 6
      }), aunty.face(game.player.position.x, game.player.position.z), await director.cutscene(async () => {
        director.face(aunty), await director.establish(aunty.position), director.over(game.player.position, aunty.position), await director.say(`Shobha Aunty`, `Arjun. Yaake security guard thara nintidiya? Nikhil yelli? Avna phone off.`), director.over(aunty.position, game.player.position, -1);
        let answer = await director.choice(`Keep her busy. How?`, [`"Aunty, teach me how you make your rasam. I want to cook for my mother."`, `"Aunty! I think someone is stealing your water motor!"`, `"Aunty, I want to pay my full rent in advance."`]);
        answer === 0 ? (await director.say(`Shobha Aunty`, `Rasam-aa? Aah. First, hunase. Packet hunase alla, original-du. Nanna attheyavru helthidru...`), await director.say(`Shobha Aunty`, `...adakke tomato-nna bele-ginta modlu kudsbaardu. Yaavaglu. Gottaytha?`), await director.say(`Arjun`, `Gottaytu, aunty. (Yenu gottaagilla. But the rasam smells holy.)`), director.g.story.bond(`Shobha Aunty`, 1)) : answer === 1 ? (await director.say(`Shobha Aunty`, `YENU! Nanna motor-aa?! Arjun, illi nillu. Yaaraadru bandre, kirchko.`), await director.say(`Shobha Aunty`, `...Motor-ge yenu aagilla. Yaake haage helde? Yen nadeethide illi?`), await director.say(`Arjun`, `Adu... nanna funny-aagi nodthu, aunty. Bhaya aaythu.`)) : (await director.say(`Shobha Aunty`, `Advance rent-aa?! Hmm. Yeno thumba thappaagide. Yaaru advance kodalla. Idara hinde Nikhil idaane. Twenty twenty-one-inda yella-dara hinde Nikhil-e.`), await director.say(`Arjun`, `Nikhil alla, aunty. Nanna conscience.`)), await director.say(`Shobha Aunty`, `Sari. Illi iddiya andmele: tea stall-ge hogi eradu filter coffee thagondbaa. Bega, thale novu barthide. Hogu!`);
      })) : director.place(Og(`pg`, 4, 0)), director.music(`explore`);
      let friends = [];
      for (let t = 0; t < 4; t++) {
        let spot = Og(`pg`, 14 + t * 1.2, 70 + t * 12),
          friend = director.npc({
            ...randomPedestrian(300 + t, !1),
            model: [`ped_student_m`, `ped_techie`, `ped_club_m1`, `ped_club_m2`][t]
          }, spot, `Nikhil's friend`);
        friends.push(friend), friend.goTo(placeOf(`pg`).x, placeOf(`pg`).z, 2.3 + t % 2 * 0.4);
      }
      director.checkpoint(1);
      let scooterSpot = placeOf(`pgScooter`);
      [...game.vehicles].some(vehicle => Math.hypot(vehicle.position.x - scooterSpot.x, vehicle.position.z - scooterSpot.z) < 30) || director.vehicle(`scooter`, `pgScooter`, !1, 5);
      let timer = director.timer(240, `Aunty got tired of waiting and went inside. The match is cancelled.`);
      await director.reach(`teaStall`, `Ride to the tea stall and buy <b>two filter coffees</b>`, {
        on: `foot`,
        radius: 3.5
      }), game.hud.toast(`Two filter coffees · −₹30`), game.addMoney(-30), director.sfx(`pickup`), await director.say(`Chai Anna`, `Eradu-aa? Yaarige, thambi? Ondu ninge, ondu landlady-ge? Sakkare kammi antha helu.`), await director.reach(`pg`, `Take the coffee back to <b>Shobha Aunty</b>`, {
        on: `foot`,
        radius: 3
      }), timer();
      for (let friend of friends) friend.dispose();
      await director.cutscene(async () => {
        director.face(aunty), director.over(game.player.position, aunty.position), await director.say(`Shobha Aunty`, `Hm. Olle coffee. Nikhil bagilu horge aaru jodi chappli yaake ive?`), await director.say(`Arjun`, `Avnu... a very serious collector, aunty.`), director.close(aunty);
        let answer = await director.choice(`Aunty is counting chappals.`, [`"Aunty, it is for the match. Just six. They are very quiet."`, `"Aunty, it is my fault. I invited them."`, `"What chappals, aunty? Where?"`]);
        answer === 0 ? (await director.say(`Shobha Aunty`, `Match-aa! Yaava match? India-aa? Naanu bartini. Nikhil-ge helu, naanu chakli thartini. Mattu sofa mele naane koothkolodu.`), await director.say(`Shobha Aunty`, `Rule andre rule, aadre cricket andre cricket. Nine o'clock-ge yellaru hogbeku. Aa udda hudga bittu. Avnu koothkolli.`), game.addMoney(60), director.g.story.bond(`Shobha Aunty`, 1)) : answer === 1 ? (await director.say(`Shobha Aunty`, `Neena? Eleven hundred rupees mattu ondu bag ide antha helida neena? Honest hudga. Sari. Next month sofa-ge five hundred extra. Mattu chappli nee clean maadu.`), game.addMoney(20)) : await director.say(`Shobha Aunty`, `Arjun. Nanna nodu. ...Aa chappli naanu yaavaglu marayalla. Hogu. Ivaga hogu. Nee kett liar, olle hudga.`), await director.say(`Nikhil`, `Psst. Maga. Biryani nandu. Also, Aunty-ge helu match TV-alli ide, nan room-alli alla.`);
      });
    }
  }, {
    id: `side-meter`,
    title: `The Meter Inspection`,
    subtitle: `Auto Ramanna swears the meter runs honest. The inspector swears otherwise.`,
    start: `autoStand`,
    hint: `Auto Ramanna has a visitor at the stand`,
    unlock: 4,
    reward: 250,
    texts: [[`Gumpu`, `Auto Ramanna`, `The meter is certified. In my head. On paper pending. Come for tea, bring no questions.`]],
    async run(director) {
      let game = director.g;
      director.music(`explore`);
      let ramanna = director.npc(`ramanna`, Og(`autoStand`, 2.2, 20), `Auto Ramanna`);
      ramanna.idle(`talk`);
      let auto = director.critical(director.vehicle(`auto`, placeNear(`autoStand`, 6), !0, 1), `The auto`),
        inspector = director.npc({
          model: `ped_office_m`,
          height: 1.68,
          top: 11060452,
          bottom: 3816002
        }, Og(`autoStand`, 3.5, 60), `Weights Inspector`);
      inspector.idle(`talk`), director.play(1) ? (await director.cutscene(async () => {
        director.face(ramanna), await director.establish(ramanna.position), director.over(game.player.position, ramanna.position), await director.say(`Auto Ramanna`, `Arjun! Ee manushya nanna meter fast odthide antha helthaare. Nanna meter fast odalla. Nanna meter... enthusiastic-aagi odutte.`), director.over(game.player.position, inspector.position, -1), await director.say(`Weights Inspector`, `Complaint bandide. Test ride beku: stand-inda Junction Square mall, normal driving, meter on. Meter-nna road distance jothe compare maadthini.`), await director.say(`Weights Inspector`, `I do not trust autos. I do not trust drivers. I do not trust the meter. Nanna notebook-nna maathra trust maadthini.`), await director.say(`Auto Ramanna`, `Arjun, nee odsu. Naanu odsidre, "meter-friendly" driving antha bardbidthaare.`);
      }), await director.reach(auto.position, `Get in <b>the auto</b>`, {
        on: auto,
        radius: 3
      })) : director.place(Og(`autoStand`, 7, -70), auto), await director.come(inspector, auto);
      let stopRide = director.ride(inspector, auto, 1);
      game.hud.rating(5);
      let rating = 5,
        distance = 0;
      director.every(dt => {
        game.ride === auto && (distance += Math.abs(auto.speed) * dt * 0.05, game.hud.fare(Math.round(30 + distance)));
      }), director.jolts(auto, () => {
        rating = Math.max(1, rating - 0.5), game.hud.rating(rating), game.hud.toast(`The inspector writes something in his notebook.`);
      }, 2.5), director.onEnd(() => {
        game.hud.fare(null), game.hud.rating(null);
      }), director.failIf(() => auto.upsideDown ? `The meter is certified. The auto is now upside down.` : null);
      let chatter = [[`Weights Inspector`, `Swalpa nidhaana hogi. Meter keep up maadakke aagthilla. ...Athva neeve meter-ge keep up maadthilla?`], [`Weights Inspector`, `My last inspection was a tea stall. Avru scale "family" antha helidru. I wrote them up.`], [`Weights Inspector`, `Ee pothole nanna list-alli illa. Nanna list-ge add maadthini.`]],
        said = 0;
      director.every(() => {
        if (said < chatter.length && distance > 3 + said * 8) {
          let [who, line] = chatter[said++];
          game.hud.say(who, line);
        }
      }), director.checkpoint(1);
      let giveUp = director.timer(150, `The inspector got bored and walked. Ramanna will hear about this.`);
      await director.reach(`mall`, `Drive the inspector to <b>Junction Square mall</b>`, {
        radius: 8,
        slow: !0,
        on: auto
      }), giveUp(), game.hud.fare(null), stopRide(), inspector.face(game.player.position.x, game.player.position.z), await director.cutscene(async () => {
        game.ride && game.exitVehicle(), director.face(inspector), director.over(game.player.position, inspector.position), await director.say(`Weights Inspector`, rating >= 4 ? `Meter reading: correct. Road distance: correct. Smooth driving. Idu ishtu correct-aagirodu nodi... suspicious aagthide.` : `Meter reading: correct. Road distance: correct. Driving: shaky. "Bangalore" antha note maadthini.`), await director.say(`Weights Inspector`, `Meter limit-alli ide. Technically. Aadre verification certificate-ge five hundred rupees. Cash aadre olledu. Receipt-u... swalpa complicated.`);
        let answer = await director.choice(`A certificate for ₹500, no receipt.`, [`"Sir, can I have a receipt?"`, `"Sir, will two hundred do? Fruit-juice money."`, `"Sir, Ramanna says: meter plus half for the inspector."`]);
        answer === 0 ? (await director.say(`Weights Inspector`, `Receipt-aa? ...Hm. Receipt. Written. Stamp jothe. Aamele naanu file maadbeku. Aamele adu file-alli irutte.`), await director.say(`Weights Inspector`, `Certificate approved. Free of charge. Dayavittu nanna supervisor-ge neevu kelidri antha helbedi.`), director.g.story.bond(`Ramanna`, 2), game.addMoney(50)) : answer === 1 ? (await director.say(`Weights Inspector`, `Fruit-juice-aa? Nanage mosambi ishta. Sari. Certificate. Mosambi vishya yellu helbedi.`), game.addMoney(-100), director.g.story.bond(`Ramanna`, -1)) : (await director.say(`Weights Inspector`, `Meter mele ondu-vare-aa?! Adu weekend-alli nanna rate. Hm. Yaaru mukhada mele helirlilla. Certificate approved, with respect.`), director.g.story.bond(`Ramanna`, 1)), await director.say(`Auto Ramanna`, `Hah! Enthusiastic meter. Certified enthusiasm. Baa Arjun, tea on the house. Tea yaavaglu on the house. Sakkare maathra extra.`);
      });
    }
  }, {
    id: `side-potholes`,
    title: `Pothole Census`,
    subtitle: `Gopal Uncle has thirty-one complaints filed and one scooter-shaped solution.`,
    start: `teaStall`,
    hint: `a retired road engineer waves from the tea stall`,
    unlock: 2,
    reward: 200,
    texts: [[`Gumpu`, `Gopal Uncle`, `Complaint No. 32 filed, with your photographs. They have replied. They have sent a pothole. I will frame it.`]],
    async run(director) {
      let game = director.g;
      director.music(`explore`);
      let gopal = director.npc(`gopal`, Og(`teaStall`, 2.2, 20), `Gopal Uncle`);
      gopal.idle(`talk`);
      let scooter = director.critical(director.vehicle(`delivery`, Og(`teaStall`, 4, -60), !0, 5), `The scooter`),
        measuring = director.play(1);
      measuring && (await director.cutscene(async () => {
        let spot = (side, height, across) => {
            let base = placeOf(`teaStall`),
              yaw = (base.ry ?? 0) + Math.PI;
            return new Vector3(base.x + side * Math.cos(yaw) + across * Math.sin(yaw), height, base.z - side * Math.sin(yaw) + across * Math.cos(yaw));
          },
          start = director.clear(spot(-0.5, 0, 3.2).x, spot(-0.5, 0, 3.2).z),
          end = director.clear(spot(1.3, 0, 3.2).x, spot(1.3, 0, 3.2).z);
        game.player.teleport(new Vector3(start.x, 0.15, start.z), Math.atan2(end.x - start.x, end.z - start.z)), gopal.walker.teleport(new Vector3(end.x, 0.15, end.z), Math.atan2(start.x - end.x, start.z - end.z)), gopal.face(start.x, start.z), await director.establish(gopal.position), director.shot(spot(0.4, 2.9, 6), spot(0.4, 0.9, 3.2)), await director.say(`Gopal Uncle`, `Young man! Dina aa delivery scooter odsthiya. So you know. Ee ward-ina prathi bump, ninna spine-ge gottu.`), await director.say(`Gopal Uncle`, `I am a retired road engineer. Thirty years. Now full-time pothole historian. Nanna hatra ondu census ide. Four stations. Measure maadakke ondu instrument beku.`), await director.say(`Gopal Uncle`, `Neene instrument. Prathi ondralli ride maadu. Feel aagovashtu slow, brave aagovashtu quick. Ninna suspension nanna ruler.`), await director.say(`Arjun`, `Uncle, naanu delivery boy, ruler alla.`), await director.say(`Gopal Uncle`, `Bangalore-alli, eradu same job, maga.`);
      }));
      let start = placeOf(`teaStall`),
        candidates = [...map12].filter(spot => spot.r > 0.35).sort((a, b) => Math.hypot(a.x - start.x, a.z - start.z) - Math.hypot(b.x - start.x, b.z - start.z)),
        stations = [],
        cursor = {
          x: start.x,
          z: start.z
        };
      for (; stations.length < 4 && candidates.length;) {
        candidates.sort((a, b) => Math.hypot(a.x - cursor.x, a.z - cursor.z) - Math.hypot(b.x - cursor.x, b.z - cursor.z));
        let next = candidates.find(spot => Math.hypot(spot.x - cursor.x, spot.z - cursor.z) > 35 && stations.every(chosen => Math.hypot(chosen.x - spot.x, chosen.z - spot.z) > 30));
        if (!next) break;
        stations.push(next), cursor = next, candidates.splice(candidates.indexOf(next), 1);
      }
      let grades = [[`Grade B`, `"Swallowed a chappal. Not mine."`], [`Grade A`, `"Rain-fed. Fish may be living here."`], [`Grade C`, `"Respectable. Medium-size. Good manners."`], [`Grade A+`, `"This is not a pothole. This is a gazetteer."`]];
      measuring ? await director.reach(scooter.position, `Get on <b>the scooter</b>`, {
        on: scooter,
        radius: 3
      }) : director.place(Og(`teaStall`, 6, -60), scooter), director.failIf(() => scooter.upsideDown ? `The census is over. The instrument fell off.` : null);
      let giveUp = director.timer(220, `Gopal Uncle got tired of waiting and wrote another letter.`);
      director.checkpoint(1);
      let index = 0;
      for (let station of stations) {
        index++, await director.reach({
          x: station.x,
          z: station.z
        }, `Ride over <b>pothole ${index} of ${stations.length}</b>`, {
          radius: Math.max(3, station.r + 1.8),
          on: scooter,
          kind: `objective`
        }), director.sfx(`pickup`);
        let grade = grades[index - 1] ?? grades[0];
        game.hud.toast(`Pothole ${index}: ${grade[0]} · ${grade[1]}`, 3500), game.hud.notify(`Gumpu`, `Gopal Uncle`, `Station ${index}: ${grade[0]}. ${grade[1].replace(/"/g, ``)} Continue.`);
      }
      giveUp(), await director.reach(`teaStall`, `Park at the tea stall and walk to <b>Gopal Uncle</b>`, {
        radius: 6,
        on: `foot`
      }), await director.cutscene(async () => {
        director.face(gopal), director.over(game.player.position, gopal.position), await director.say(`Gopal Uncle`, `Excellent data. Thirty years hinde repair maadthidde. Ivaga archive maadthini.`), await director.say(`Arjun`, `Uncle, ward-ge helidra?`), await director.say(`Gopal Uncle`, `Thirty-one complaints. Ondu reply. Avru ondu pothole kalsidru. Free of charge. Nanna mane munde ide.`), await director.say(`Gopal Uncle`, `Thogo. Research-ge two hundred rupees. Petrol-ge kharchu maadbeda; pothole-ge innu bega thalputhiya.`);
      });
    }
  }];
var Mg = null,
  Ng = 0,
  Pg = 0;
function Fg(delay = 1300) {
  let now = performance.now();
  now - Pg < 500 && Mg?.classList.contains(`on`) ? (clearTimeout(Ng), Ng = window.setTimeout(Ig, delay)) : (Pg = now, Mg || (Mg = document.createElement(`div`), Mg.className = `nu-saving`, Mg.setAttribute(`role`, `status`), Mg.setAttribute(`aria-label`, `Saving`), Mg.innerHTML = `<i></i><span>Saving</span>`, (document.getElementById(`ui`) ?? document.body).append(Mg)), Mg.offsetWidth, Mg.classList.add(`on`), clearTimeout(Ng), Ng = window.setTimeout(Ig, delay));
}
function Ig() {
  Mg?.classList.remove(`on`);
}
function Lg() {
  let defaults = () => ({
      v: 1,
      next: 0,
      money: 0,
      bonds: {},
      side: []
    }),
    saved = menus16();
  return {
    save: saved.save ? {
      ...defaults(),
      ...saved.save
    } : defaults(),
    restored: saved.restored
  };
}
var Rg = new Vector3(),
  current2 = {
    id: `opening`,
    title: `Opening`,
    start: `busStop`,
    hint: ``,
    run: async () => {}
  },
  current3 = {
    id: `ending`,
    title: `The end of Chapter 1`,
    start: `xeroxShop`,
    hint: ``,
    run: async () => {}
  };
var Vg = class {
  g;
  loaded = Lg();
  save = this.loaded.save;
  kit = null;
  current = null;
  checkpoint = {
    n: 0,
    money: 0
  };
  offers = [];
  inbox = [];
  inboxT = 8;
  runInfo = {
    from: 0,
    replay: !1
  };
  retrying = !1;
  fails = {
    key: ``,
    n: 0
  };
  calmUntil = 0;
  calm() {
    return this.g.time < this.calmUntil;
  }
  constructor(game) {
    this.g = game;
    let query = game.q;
    query.has(`mission`) && (this.save.next = Number(query.get(`mission`))), game.money = this.save.money, game.hud.setMoney(game.money), game.tickers.add(dt => {
      if (!this.inbox.length || this.current || game.locked || (this.inboxT -= dt) > 0) return;
      let item = this.inbox.shift();
      game.hud.notify(item.app, item.title, item.body), this.inboxT = 14;
    }), Object.assign(window, {
      __story: this
    }), menus31();
  }
  runBonds = new Map();
  bond(role, delta) {
    this.save.bonds[role] = (this.save.bonds[role] ?? 0) + delta, this.current && this.runBonds.set(role, (this.runBonds.get(role) ?? 0) + delta), this.g.hud.bond(role, delta);
  }
  hasProgress() {
    return this.save.next > 0 || !!this.save.opened || !!this.save.cp || this.save.money > 0;
  }
  newGame() {
    let query = this.g.q;
    this.save = {
      v: 1,
      next: query.has(`mission`) ? Number(query.get(`mission`)) : 0,
      money: 0,
      bonds: {},
      side: []
    }, this.g.money = 0, this.g.hud.setMoney(0), this.persist(!0);
  }
  persist(silent = !1) {
    if (this.quick) return !1;
    this.save.money = Math.max(0, this.g.money), this.save.v = 1;
    let saved = menus27(this.save);
    return saved && !silent && Fg(), saved;
  }
  canRest() {
    let game = this.g;
    return this.current || game.locked || game.ride ? (game.hud.toast(this.current ? `Not now. Finish what you are doing first.` : `Not now.`), !1) : !0;
  }
  restAtPG() {
    let pg = pLACES.pg;
    this.save.pos = {
      x: pg.x,
      z: pg.z,
      ry: pg.ry ?? 0
    }, this.save.cp = void 0, this.save.hour = this.pinned(), this.persist();
  }
  saveHere() {
    let game = this.g;
    if (this.quick) return `Quick Play keeps no story save. Start the story from Play on the title screen.`;
    let failed = `Could not save: this browser is not keeping game data (a private window, or storage full or blocked). Progress lasts until you close the tab.`;
    if (this.current || game.locked) return this.persist() ? this.save.cp ? `Saved. Continue picks this mission up at its last checkpoint.` : `Saved. Continue starts this mission from the top.` : failed;
    let where = window.__int?.current,
      place = where ? pLACES[where] : void 0;
    return this.save.pos = place ? {
      x: place.x,
      z: place.z,
      ry: place.ry ?? 0
    } : this.here(), this.save.cp = void 0, this.save.hour = this.pinned(), this.persist() ? place ? `Saved. Continue starts you at the door outside.` : `Saved. Continue starts you right here.` : failed;
  }
  here() {
    let at = this.g.playerPos;
    return {
      x: +at.x.toFixed(2),
      z: +at.z.toFixed(2),
      ry: +this.g.player.heading.toFixed(3)
    };
  }
  pinned() {
    return this.g.q.has(`hour`) ? null : this.g.weather.fixedHour;
  }
  begin() {
    let game = this.g,
      query = game.q;
    if (game.quickPlay || query.has(`quick`) || jumpChallenge.jump) {
      this.quickStart();
      return;
    }
    this.loaded.restored && (this.loaded.restored = !1, game.hud.toast(`Your save was damaged, so the backup copy was loaded.`, 5e3));
    let mission = vg[this.save.next],
      cp = this.save.cp;
    if (!query.has(`mission`) && cp) {
      let found = [...vg, ...jg].find(entry => entry.id === cp.id);
      if (found) {
        game.money = cp.money, game.hud.setMoney(game.money), this.checkpoint = {
          n: cp.n,
          money: cp.money
        }, cp.hour !== null && !query.has(`hour`) && (game.weather.fixedHour = cp.hour), new StoryDirector(game).place(cp.pos), this.run(found, cp.n);
        return;
      }
    }
    !query.has(`mission`) && this.save.pos && this.save.next > 0 && new StoryDirector(game).place(this.save.pos), mission && (this.save.next === 0 || mission.auto) ? this.run(mission) : this.offerNext();
  }
  async ending() {
    let game = this.g;
    if (this.save.ended) return;
    this.save.ended = !0, analytics3(`chapter_completed`), this.persist(), this.current = current3, this.clearOffer();
    let kit = this.kit = new StoryDirector(game);
    try {
      await Dg(kit);
    } catch (error) {
      error instanceof MissionAbort || console.error(error);
    } finally {
      kit.end(), this.current = null, this.resetScene(), game.hud.show(!0), this.save.pos = this.here(), this.save.hour = null, this.save.cp = void 0, this.persist();
    }
  }
  sideOpen() {
    return jg.filter(quest => this.save.next >= (quest.unlock ?? 0) && !this.save.side.includes(quest.id));
  }
  offerNext() {
    this.clearOffer();
    let game = this.g,
      mission = vg[this.save.next],
      entries = [...(mission ? [{
        m: mission,
        side: !1
      }] : []), ...this.sideOpen().map(quest => ({
        m: quest,
        side: !0
      }))],
      at = game.playerPos;
    for (let {
      m: quest,
      side: isSide
    } of entries) {
      let place = placeOf(quest.start),
        blip = {
          x: place.x,
          z: place.z,
          kind: isSide ? `story` : `objective`,
          label: isSide ? `Side: ${quest.title}` : quest.title,
          low: !0
        };
      game.markers.push(blip), this.offers.push({
        m: quest,
        side: isSide,
        blip: blip,
        beacon: game.beacon(place.x, place.z, isSide ? 10189823 : 16756782, !isSide),
        armed: !isSide || Math.hypot(at.x - place.x, at.z - place.z) > 5
      });
    }
    let hint = mission ? mission.hint.trim().replace(/\.$/, ``) : ``;
    game.hud.setObjective(mission ? `Next: <b>${mission.title}</b>. ${hint.charAt(0).toUpperCase()}${hint.slice(1)}. Follow the <b>gold marker</b>.` : `Chapter 1 complete. Keep exploring Koramangala: side stories are marked in purple. Next: Chapter 2, 100 Feet Road.`);
    let offers = this.offers,
      primary = offers.find(offer => !offer.side),
      pillar = primary?.beacon.getObjectByName(`pillar`),
      wait = 99;
    game.tickers.add(dt => {
      if (this.current || this.offers !== offers) return !0;
      let pos = game.playerPos;
      if (primary) {
        let targeted = game.hud.minimap.target === primary.blip;
        if (pillar && (pillar.visible = targeted), !targeted) this.offerRoute && (game.route === this.offerRoute && (game.route = void 0), this.offerRoute = void 0, wait = 99);else if ((wait += dt) > 1.5) {
          wait = 0;
          let far = Math.hypot(pos.x - primary.blip.x, pos.z - primary.blip.z) > 25;
          (!this.offerRoute || game.route === this.offerRoute || !game.route) && (this.offerRoute = far ? routePath(pos.x, pos.z, primary.blip.x, primary.blip.z) : void 0, game.route = this.offerRoute);
        }
      }
      for (let offer of offers) {
        let dist = Math.hypot(pos.x - offer.blip.x, pos.z - offer.blip.z);
        if (!offer.armed) dist > 5 && (offer.armed = !0);else if (dist < 3.5 && (!game.ride || Math.abs(game.ride.speed) < 2) && !game.locked) return this.run(offer.m), !0;
      }
    });
  }
  offerRoute;
  clearOffer() {
    for (let offer of this.offers) {
      offer.beacon.removeFromParent();
      let index = this.g.markers.indexOf(offer.blip);
      index >= 0 && this.g.markers.splice(index, 1);
    }
    this.offers = [], this.offerRoute && this.g.route === this.offerRoute && (this.g.route = void 0), this.offerRoute = void 0;
  }
  replayable() {
    return vg.slice(0, this.save.next).map((mission, index) => ({
      index: index,
      id: mission.id,
      title: mission.title
    }));
  }
  replay(index) {
    if (index === -1) return this.replayOpening();
    let mission = vg[index];
    return !mission || index >= this.save.next ? !1 : (this.kit && this.current && (this.kit.end(), this.current = null), this.resetScene(), this.g.police.clear(), this.run(mission, 0, !0), !0);
  }
  replayOpening() {
    let game = this.g;
    if (this.current || game.ride || game.locked) return game.hud.toast(game.ride ? `Park and get off first.` : `Finish this mission first.`), !1;
    let position = game.player.position.clone(),
      heading = game.player.heading,
      kit = this.kit = new StoryDirector(game);
    return this.current = current2, this.clearOffer(), ig(kit, !0).catch(error => {
      error instanceof MissionAbort || console.error(error);
    }).finally(() => {
      kit.end(), this.current = null, game.player.teleport(position, heading), game.player.setActive(!0), game.player.rig.root.visible = !0, game.hud.show(!0), this.resetScene(), this.offerNext();
    }), !0;
  }
  quick = !1;
  async quickStart() {
    let game = this.g;
    this.quick = !0, game.q.has(`hour`) || (game.weather.fixedHour = 17.2);
    let ramp;
    for (let i = 0; i < 40 && !(ramp = game.r.scene.children.find(object => object.name === `stunt ramp`)); i++) await new Promise(resolve => setTimeout(resolve, 100));
    if (ramp) {
      let sin = Math.sin(ramp.rotation.y),
        cos = Math.cos(ramp.rotation.y),
        ref = surfaceAt(ramp.position.x - sin * 3, ramp.position.z - cos * 3),
        dist = 14;
      for (let step = 20; step >= 14; step -= 2) {
        let clear = !0;
        for (let a = 3; a <= step && clear; a++) surfaceAt(ramp.position.x - sin * a, ramp.position.z - cos * a) !== ref && (clear = !1);
        if (clear) {
          dist = step;
          break;
        }
      }
      let px = ramp.position.x - sin * dist,
        pz = ramp.position.z - cos * dist;
      game.player.teleport(new Vector3(px - cos * 1.6, 0.3, pz + sin * 1.6), ramp.rotation.y);
      let scooter = game.spawnVehicle(`scooter`, new Vector3(px, 0, pz), ramp.rotation.y, 7);
      game.enterVehicle(scooter), game.cam.yaw = ramp.rotation.y + Math.PI, game.cam.snap();
    }
    jumpChallenge.jump ? game.hud.toast(`Challenge: your friend jumped ${jumpChallenge.jump} m off this ramp. Beat it! (The story starts from Play on the title screen.)`, 9e3) : game.hud.toast(`Quick Play: the ramp is straight ahead. Press P for delivery gigs, M for the map. The story starts from Play on the title screen.`, 9e3);
  }
  async run(mission, from = 0, replay = !1) {
    if (this.current) return;
    this.clearOffer(), this.g.hud.clearWaypoint(), this.current = mission;
    let director = this.kit = new StoryDirector(this.g);
    director.from = from, director.tries = this.fails.key.startsWith(`${mission.id}#`) ? this.fails.n : 0, (mission.id === `first-order` || director.tries >= 2) && (director.starCap = 1.4), this.runInfo = {
      from: from,
      replay: replay
    };
    let side = jg.includes(mission),
      info = {
        id: mission.id,
        index: vg.indexOf(mission),
        side: side,
        replay: replay,
        checkpoint: from > 0
      },
      began = performance.now();
    analytics3(`mission_started`, info);
    let money = from ? this.checkpoint.money : this.g.money,
      time = this.g.time,
      health = this.g.health,
      lost = 0,
      watch = () => this.current !== mission || (lost += Math.max(0, last - this.g.health), last = this.g.health, !1),
      last = health;
    this.g.tickers.add(watch), from || this.runBonds.clear(), from || (this.checkpoint = {
      n: 0,
      money: this.g.money
    }), director.onCheckpoint = n => {
      this.checkpoint = {
        n: n,
        money: this.g.money
      }, !replay && (this.save.cp = {
        id: mission.id,
        n: n,
        money: this.g.money,
        pos: this.here(),
        hour: this.pinned()
      }, this.persist());
    }, this.g.hud.setObjective(null);
    try {
      await Promise.all([mission.title && (!mission.lateCard || from) ? this.g.hud.missionStart(mission.title, from ? `From the checkpoint` : mission.subtitle) : null, character12(character2)]), await mission.run(director, this), director.end(), this.calmUntil = this.g.time + 30, this.g.police.clear(), mission.keepHour || this.baseHour(), audio.music(`none`), audio.sting(`passed`), mission.reward && !replay && this.g.addMoney(mission.reward);
      let secs = this.g.time - time,
        best = (this.save.best ??= {})[mission.id];
      !from && !replay && (!best || secs < best) && (this.save.best[mission.id] = secs);
      let clock = value => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, `0`)}`,
        bonds = [...this.runBonds].filter(([, value]) => value).map(([name, value]) => `${name} ${value > 0 ? `+` : ``}${value}`).join(` · `),
        line = [`Time ${clock(secs)}${best && !from ? secs < best ? ` · new best` : ` · best ${clock(best)}` : ``}`, lost > 0.05 ? `Health lost ${Math.round(lost * 100)}%` : `Not a scratch`, bonds].filter(Boolean).join(`   ·   `);
      if (await this.g.hud.missionPassed(mission.title, replay ? 0 : mission.reward, line), analytics3(`mission_completed`, {
        ...info,
        secs: Math.round((performance.now() - began) / 1e3)
      }), replay || hud2.add(`missions`), this.current = null, this.fails = {
        key: ``,
        n: 0
      }, !replay) {
        side ? this.save.side.push(mission.id) : this.save.next = vg.indexOf(mission) + 1, this.save.cp = void 0, this.save.pos = this.here(), this.save.hour = this.pinned(), this.persist(), this.g.hud.toast(`Progress saved`);
        for (let [app, title, body] of mission.texts ?? []) this.inbox.push({
          app: app,
          title: title,
          body: body
        });
        this.inboxT = 10, mission.after && (await mission.after(this.g)), mission.finale && (await this.ending()), this.save.pos = this.here(), this.persist();
      }
      if (replay || side ? this.offerNext() : this.begin(), !this.current) {
        let offer = this.offers.find(candidate => !candidate.side),
          at = this.g.playerPos;
        if (offer) {
          let dist = Math.hypot(at.x - offer.blip.x, at.z - offer.blip.z),
            route = dist > 25 ? hud3(at.x, at.z, offer.blip.x, offer.blip.z) : null;
          if (route && route.length > 1) {
            dist = Math.hypot(route[0][0] - at.x, route[0][1] - at.z);
            for (let step = 1; step < route.length; step++) dist += Math.hypot(route[step][0] - route[step - 1][0], route[step][1] - route[step - 1][1]);
          }
          this.g.hud.toast(`Next mission: ${offer.m.title} · ${hud5(dist)} away. Follow the gold marker.`, 5200);
        }
      }
    } catch (error) {
      if (director.end(), this.kit !== director || (this.current = null, this.resetScene(), error instanceof MissionAbort)) return;
      let cause = error instanceof Fail ? error.message.toLowerCase().replace(/[^a-z ]/g, ``).trim().split(/\s+/).slice(0, 4).join(`-`).slice(0, 32) : `error`;
      analytics3(`mission_failed`, {
        ...info,
        reason: `other`,
        cause: cause,
        secs: Math.round((performance.now() - began) / 1e3)
      }), hud2.add(`failed`), error instanceof Fail || console.error(error), this.g.police.clear(), this.g.money = Math.min(this.g.money, money), this.g.hud.setMoney(this.g.money), audio.sting(`failed`), await this.g.hud.missionFailed(error instanceof Fail ? error.message : `Something went wrong.`), await this.retryPrompt(mission);
    }
  }
  baseHour() {
    let query = this.g.q;
    this.g.weather.fixedHour = query.has(`hour`) ? Number(query.get(`hour`)) : null;
  }
  resetScene() {
    let game = this.g;
    game.locked = !1, game.camShot = null, game.hud.letterbox(!1), game.hud.timer(null), game.hud.fare(null), game.hud.rating(null), this.baseHour(), game.weather.targetRain = 0, audio.music(`none`);
  }
  async retryPrompt(mission) {
    if (this.retrying) return;
    this.retrying = !0;
    let from = this.checkpoint.n,
      key = `${mission.id}#${from}`;
    this.fails = this.fails.key === key ? {
      key: key,
      n: this.fails.n + 1
    } : {
      key: key,
      n: 1
    };
    let last = Math.max(0, ...[...mission.run.toString().matchAll(/checkpoint\((\d+)\)/g)].map(match => Number(match[1]))),
      options = [...(this.fails.n >= 3 && from < last ? [`Skip this part`] : []), ...(from > 0 ? [`Retry from checkpoint`, `Restart mission`, `Quit mission`] : [`Retry mission`, `Quit mission`])],
      picked = await this.g.hud.choice(`Try again?`, options);
    this.retrying = !1;
    let answer = options[picked];
    if (answer === `Quit mission`) {
      this.g.police.clear(), this.save.cp = void 0, this.persist(), this.offerNext();
      return;
    }
    await this.g.hud.fade(!0, 500), this.g.police.clear(), this.g.health = Math.max(this.g.health, 1), this.g.hud.setHealth(this.g.health), answer === `Retry from checkpoint` || answer === `Skip this part` ? this.g.money = this.checkpoint.money : this.g.money = Math.max(this.g.money, this.checkpoint.money), this.g.hud.setMoney(this.g.money);
    let to = answer === `Skip this part` ? from + 1 : answer === `Retry from checkpoint` ? from : 0;
    answer === `Skip this part` && (this.checkpoint = {
      n: to,
      money: this.g.money
    }, this.fails = {
      key: ``,
      n: 0
    }), to || this.toStart(mission), setTimeout(() => this.g.hud.fade(!1, 500), 250), this.run(mission, to, this.runInfo.replay);
  }
  toStart(mission) {
    this.g.ride && this.g.exitVehicle();
    let place = placeOf(mission.start);
    this.g.player.teleport(new Vector3(place.x, 0.15, place.z), (place.ry ?? 0) + Math.PI), this.g.cam.yaw = this.g.player.heading + Math.PI, this.g.cam.snap();
  }
  restartMission() {
    this.endSlowMo(!0);
    let mission = this.current;
    if (!this.kit || !mission || mission === current2 || mission === current3) return;
    this.kit.end(), this.current = null, this.resetScene(), this.g.police.clear(), this.toStart(mission);
    let replay = this.runInfo.replay;
    setTimeout(() => this.run(mission, 0, replay), 50);
  }
  busy = !1;
  async wasted(reason) {
    if (!this.busy) {
      this.busy = !0, this.g.police.cancelArrest();
      try {
        await this.knockout(`Rain Tree Hospital`, `hospital`, 500, reason === `lake` ? `A fisherman hauled you out of Sampige Kere. Rain Tree Hospital: ₹500, two injections and a lecture about lake water.` : `You wake up at Rain Tree Hospital. The bill: ₹500 and a lecture about helmets.`);
      } finally {
        this.g.health = Math.max(this.g.health, 1), this.g.hud.setHealth(this.g.health), this.busy = !1;
      }
    }
  }
  canBust() {
    return !this.busy && !this.calm() && !(this.current && this.kit && this.g.time - this.kit.cutEnd < 5);
  }
  bustWord = null;
  bustTips;
  bustBegin() {
    let game = this.g;
    this.bustWord?.close();
    let word = this.bustWord = game.hud.knockWord(`Busted`, !0);
    audio.play(`sting-wasted`, {
      vol: 0.75
    });
    let t = 0;
    game.tickers.add(dt => this.bustWord !== word || (t += dt, game.r.satMul = 1 - 0.75 * Math.min(t / 1.6, 1), !1));
  }
  bustCancel() {
    let word = this.bustWord;
    word && (this.bustWord = null, word.close(), this.g.r.satMul = 1);
  }
  async busted() {
    let word = this.bustWord;
    if (this.bustWord = null, this.busy) {
      word?.close(), this.g.r.satMul = 1;
      return;
    }
    if (!this.canBust()) {
      word?.close(), this.g.r.satMul = 1, this.g.police.clear();
      return;
    }
    this.busy = !0;
    let why = this.g.police.why;
    try {
      await this.knockout(`Challan!`, `policeOutpost`, 1e3, `Inspector Nanju writes you a challan for ₹1,000. "Thirty-two, Arjun. Thirty-two."`, word), this.g.police.clear();
    } finally {
      this.busy = !1;
    }
    (this.bustTips = (this.bustTips ?? 0) + 1) <= 2 && this.g.hud.beat(`How to lose the police`, `${why ? `Wanted for: ${why.toLowerCase()}. ` : ``}Keep moving and get out of their sight; leave the red circle on the map. Police caps and the Adjust Maadi garage take stars off. One star is only a fine.`, `info`);
  }
  vehicleSunk(vehicle) {
    this.g.hud.toast(`Your ride is now part of the lake ecosystem.`), setTimeout(() => {
      this.g.vehicles.has(vehicle) && this.g.ride !== vehicle && this.g.removeVehicle(vehicle);
    }, 1500);
  }
  slow = null;
  slowMo(aborted) {
    let game = this.g;
    this.endSlowMo(), game.locked = !0;
    let focus = game.playerPos.clone();
    focus.y += game.ride ? 0.9 : 1.1;
    let from = game.r.camera.position.clone(),
      dir = from.clone().sub(focus).setY(0);
    dir.lengthSq() < 0.01 && dir.set(-Math.sin(game.playerHeading), 0, -Math.cos(game.playerHeading)), dir.normalize();
    let blocked = occluderList.some(occ => occ.y1 - occ.y0 > 3 && Math.hypot(occ.x - focus.x, occ.z - focus.z) < occ.r + 6),
      lift = blocked ? 1 : 3.2,
      back = blocked ? 5 : 4.2,
      shot = {
        from: from.clone(),
        to: focus.clone(),
        t: 0
      },
      state = {
        shot: shot,
        aborted: !1,
        done: !1
      };
    this.slow = state, game.camShot = shot, audio.play(`sting-wasted`, {
      vol: aborted ? 0.75 : 1
    });
    let elapsed = 0;
    return new Promise(resolve => {
      let finish = () => {
        state.done || (state.done = !0, resolve(!state.aborted));
      };
      setTimeout(() => {
        state.done || (this.endSlowMo(), finish());
      }, 6e3), game.tickers.add(dt => {
        if (this.slow !== state) return finish(), !0;
        elapsed += dt / Math.max(game.timeScale, 0.05);
        let blend = Math.min(elapsed / 0.35, 1);
        game.timeScale = 1 - 0.72 * blend, game.r.satMul = 1 - 0.88 * Math.min(elapsed / 0.9, 1);
        let ease = 1 - (1 - Math.min(elapsed / 2.6, 1)) ** 3;
        shot.from.copy(from).addScaledVector(dir, back * ease), shot.from.y += lift * ease;
        let dx = shot.from.x - focus.x,
          dy = shot.from.y - focus.y,
          dz = shot.from.z - focus.z,
          dist = Math.hypot(dx, dy, dz);
        if (dist > 0.5) {
          let axis = {
              x: dx / dist,
              y: dy / dist,
              z: dz / dist
            },
            hit = Math.min(game.phys.sweepStatic(focus, axis, dist), occluders(focus, axis, dist));
          hit < dist && shot.from.set(focus.x + axis.x * Math.max(0.6, hit - 0.35), focus.y + axis.y * Math.max(0.6, hit - 0.35), focus.z + axis.z * Math.max(0.6, hit - 0.35));
        }
        let playerPos = game.playerPos;
        return shot.to.lerp(Rg.set(playerPos.x, playerPos.y + (game.ride ? 0.9 : 1.1), playerPos.z), Math.min(1, dt / Math.max(game.timeScale, 0.05) * 3)), elapsed >= 1.45 && finish(), !1;
      });
    });
  }
  endSlowMo(abort = !1) {
    let game = this.g,
      state = this.slow;
    game.timeScale = 1, game.r.satMul = 1, state && (this.slow = null, game.camShot === state.shot && (game.camShot = null), abort && (state.aborted = !0, game.locked = !1));
  }
  async knockout(place, kind, amount, message, word = null) {
    let game = this.g,
      isBust = kind === `policeOutpost`,
      card = word ?? game.hud.knockWord(isBust ? `Busted` : `Wasted`, isBust);
    if (!word && !(await this.slowMo(isBust))) {
      card.close();
      return;
    }
    let shot = this.slow?.shot,
      mission = this.current;
    mission && analytics3(`mission_failed`, {
      id: mission.id,
      index: vg.indexOf(mission),
      side: jg.includes(mission),
      reason: isBust ? `busted` : `wasted`,
      cause: isBust ? `busted` : `wasted`
    }), hud2.add(isBust ? `busted` : `hospital`), mission && hud2.add(`failed`);
    let finished = !1;
    try {
      this.kit && this.current && (this.kit.end(), this.current = null, this.resetScene()), game.locked = !0, shot && (game.camShot = shot);
      try {
        await game.hud.fade(!0, 900);
      } finally {
        this.endSlowMo();
      }
      game.ride && game.exitVehicle();
      let spot = pLACES[kind],
        spawn = window.__int?.spawnAt(kind === `policeOutpost` ? `police` : kind);
      game.player.teleport(new Vector3(spawn?.x ?? spot.x, 0.15, spawn?.z ?? spot.z), spawn ? spawn.ry : (spot.ry ?? 0) + Math.PI), game.player.loco = !0, game.cam.yaw = game.player.heading + Math.PI, game.cam.snap(), game.police.clear(!0);
      let bill = Math.min(amount, game.money);
      game.money -= bill, game.hud.setMoney(game.money), game.hud.toast(message, 5e3);
      let label = kind === `policeOutpost` ? `Challan` : `Hospital bill`;
      card.info(bill > 0 ? `${label} ₹${bill.toLocaleString(`en-IN`)}` : kind === `policeOutpost` ? `Challan waived: empty pockets, stern warning` : `Bill waived: the doctor felt sorry for you`, `${kind === `policeOutpost` ? `You wake at the police outpost` : `You wake at ${place}`}. Weapons kept.`, !!mission), await new Promise(resolve => setTimeout(resolve, 1700)), card.close(), await game.hud.fade(!1, 900), finished = !0;
    } finally {
      finished || (card.close(), this.endSlowMo(), game.camShot === shot && (game.camShot = null), game.player.loco = !0, game.hud.fade(!1, 300)), game.locked = !1;
    }
    this.persist(), mission ? (this.g.health = 1, this.g.hud.setHealth(1), await this.retryPrompt(mission)) : this.offerNext();
  }
};
/** The base tee colour (the deployed `Hg`). */
const Hg = 2388602,
  /** The 12 tee colours, name + hex (the deployed `Ug`). */
  Ug = [[`Maroon`, 8004915], [`Sky blue`, 9417946], [`Mustard`, 13015604], [`Bottle green`, 3103290], [`Black`, 2236966], [`White`, 15526886], [`Navy`, 2569562], [`Coral pink`, 14251887], [`Grey melange`, 9080210], [`Match-day red`, 11541540], [`Teal`, 2388602], [`Lavender`, 10654918]],
  /** The vendor's patter (the deployed `Wg`). */
  Wg = [`Branded look, local price, saar!`, `Two-hundred? Ayyo, one-ninety-nine, final.`, `Mall-alli five thousand. Illi one-ninety-nine. Same cloth, guru.`, `Size free-size. Everyone is free-size.`];
/** Raju's T-shirt stall (the deployed `Gg`): the mesh + collider + tee stacks + the sign, and the `arm`/`buy` flow. */
class Gg {
  g;
  save;
  persist;
  at;
  vendor = null;
  constructor(game, save, persist) {
    this.g = game, this.save = save, this.persist = persist;
    let spot = pLACES.mallBusStop ?? pLACES.mall,
      ry = spot.ry ?? 0,
      at = rp(spot.x + Math.cos(ry) * 11, spot.z - Math.sin(ry) * 11, 1.6),
      base = rp(spot.x + Math.cos(ry) * 11, spot.z - Math.sin(ry) * 11, 2.7);
    this.at = {
      x: at.x,
      z: at.z
    };
    let local = (forward, right) => new Vector3(base.x + Math.cos(base.ry) * forward + Math.sin(base.ry) * right, 0, base.z - Math.sin(base.ry) * forward + Math.cos(base.ry) * right),
      parts = [],
      add = (w, h, d, forward, y, right) => {
        let box = new BoxGeometry(w, h, d);
        box.rotateY(base.ry);
        let point = local(forward, right);
        box.translate(point.x, y, point.z), parts.push(box);
      };
    add(1.5, 0.04, 0.7, 0, 0.92, 0);
    for (let forward of [-0.7, 0.7]) for (let right of [-0.3, 0.3]) add(0.04, 0.77, 0.04, forward, 0.535, right);
    for (let forward of [-0.85, 0.85]) add(0.035, 1.9, 0.035, forward, 1.1, -0.42);
    add(1.74, 0.03, 0.03, 0, 2.03, -0.42);
    let stall = new Mesh(bufferGeometryUtils(parts), new MeshStandardMaterial({
      color: 5922406,
      roughness: 0.6,
      metalness: 0.4
    }));
    stall.name = `tee stall`, stall.castShadow = !0, game.r.scene.add(stall);
    {
      let point = local(0, -0.1),
        rotation = {
          x: 0,
          y: Math.sin(base.ry / 2),
          z: 0,
          w: Math.cos(base.ry / 2)
        };
      game.phys.world.createCollider(rapier.ColliderDesc.cuboid(0.85, 0.5, 0.5).setTranslation(point.x, 0.65, point.z).setRotation(rotation).setCollisionGroups(interactionGroups(GROUPS.STATIC, 65535)));
    }
    let stacks = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial({
        roughness: 0.92
      }), 17),
      matrix = new Matrix4(),
      spin = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), base.ry),
      colour = new Color(),
      index = 0;
    for (let n = 0; n < 5; n++) stacks.setMatrixAt(index, matrix.compose(local((n - 2) * 0.33, -0.42).setY(1.72), spin, new Vector3(0.3, 0.5, 0.02))), stacks.setColorAt(index++, colour.setHex(Ug[n * 5 % Ug.length][1]));
    for (let n = 0; n < 4; n++) for (let r = 0; r < 3; r++) stacks.setMatrixAt(index, matrix.compose(local((n - 1.5) * 0.36, 0.05).setY(0.97 + r * 0.05), spin, new Vector3(0.3, 0.045, 0.24))), stacks.setColorAt(index++, colour.setHex(Ug[(n * 3 + r * 7 + 2) % Ug.length][1]));
    stacks.count = index, stacks.name = `tee stacks`, game.r.scene.add(stacks);
    let sign = vp(game, {
      pos: new Vector3(base.x, 0, base.z),
      normal: new Vector3(),
      ry: base.ry + Math.PI
    }, xp(`RAJU T-SHIRTS`, `branded look · local price · ₹199 only`, `#1d3a7a`, `#ffe36a`), 1.4, 0.45, 2.15);
    sign.material.side = 2, game.markers.push({
      x: at.x,
      z: at.z,
      kind: `shop`,
      label: `Raju T-shirts (₹199)`
    }), save.outfit !== void 0 && game.player.rig.setGarments?.(save.outfit), game.tickers.add(() => {
      this.keepVendor(base);
    });
  }
  keepVendor(place) {
    let game = this.g,
      distance = Math.hypot(game.playerPos.x - place.x, game.playerPos.z - place.z);
    if (distance < 60 && !this.vendor) {
      let vendorX = place.x - Math.sin(place.ry) * 0.9,
        vendorZ = place.z - Math.cos(place.ry) * 0.9;
      this.vendor = new Pedestrian(game, {
        ...randomPedestrian(4242),
        model: `ped_mechanic`,
        top: 4157360,
        bottom: -1
      }, new Vector3(vendorX, 0.2, vendorZ), place.ry + Math.PI), this.vendor.name = `Raju`;
    } else distance > 80 && this.vendor && (this.vendor.dispose(), this.vendor = null);
  }
  action() {
    return {
      x: this.at.x,
      z: this.at.z,
      r: 2.6,
      hint: `[E] Buy a T-shirt · ₹199`,
      act: () => this.buy()
    };
  }
  async buy() {
    let game = this.g,
      day = Math.floor(Date.now() / 864e5),
      current = this.save.outfit ?? Hg,
      near = (a, b) => Math.abs((a >> 16) - (b >> 16)) + Math.abs((a >> 8 & 255) - (b >> 8 & 255)) + Math.abs((a & 255) - (b & 255)) < 90,
      available = Ug.filter(([, hex]) => !near(hex, current)),
      choices = [0, 1, 2].map(n => available[(day * 7 + n * 5 + (this.save.outfit ?? 0)) % available.length]);
    game.locked = !0;
    let picked = 3;
    try {
      picked = await game.hud.choice(`Raju T-shirts: which colour?`, [...choices.map(([name]) => `${name} · ₹199`), `Keep my shirt`]);
    } finally {
      game.locked = !1;
    }
    if (picked >= 3) return;
    if (game.money < 199) {
      game.hud.say(`Raju`, `Kaasu illa-aa? Ondu delivery maadkondu baa, maga. Shirt illi ne irutthe.`, 2800);
      return;
    }
    game.addMoney(-199), audio.play(`coin`);
    let [name, hex] = choices[picked];
    game.hud.fade(!0, 250), await new Promise(resolve => setTimeout(resolve, 300)), game.player.rig.setGarments?.(hex), this.save.outfit = hex, this.persist(), hud2.add(`shirts`), await game.hud.fade(!1, 350), game.hud.toast(`${name} T-shirt · −₹199 · looking sharp, maga`), await game.hud.say(`Raju`, Wg[Math.floor(Math.random() * Wg.length)], 2400);
  }
}
/** The two-wheeler vehicle kinds the delivery gigs accept (the deployed `Kg`). */
const Kg = new Set([`scooter`, `delivery`, `motorbike`, `policeBike`]),
  /** Is this a two-wheeler? (the deployed `qg`). */
  qg = vehicle => !!vehicle && Kg.has(vehicle.model.kind),
  /** The TenMinit dark-store spot (the deployed `Jg`). */
  Jg = () => rp(...map6(map11.darkStore), 1.4, `TenMinit dark store`),
  /** A padded distance score (the deployed `Yg`). */
  Yg = (a, b) => np(a, b) * 1.3;
/** The fare "she drove carefully" watcher (the deployed `Xg`): report a hard drop and the per-second delta. */
function Xg(director, onDrop, onTick) {
  let last = 0;
  director.every(seconds => {
    let ride = director.g.ride,
      speed = ride ? Math.abs(ride.speed) : 0;
    ride && last - speed > 4.5 ? onDrop(last - speed) : ride && onTick && seconds > 0 && onTick((last - speed) / seconds, seconds), last = speed;
  });
}
/** Spawn the pickup passenger (the deployed `Zg`) and return it. */
function Zg(director, castSeed, role) {
  let spot = pp(director.g, 35, 85, !0),
    actor = director.npc(randomPedestrian(castSeed, role), {
      x: spot.x,
      z: spot.z,
      ry: 0
    });
  return actor.idle(`wave`), director.mark(() => actor.position, `pickup`), director.every(() => {
    actor.mode === `idle` && actor.face(director.g.playerPos.x, director.g.playerPos.z);
  }), Qg(director, actor), actor;
}
/** Fail the ride if the passenger is hurt (the deployed `Qg`). */
function Qg(director, actor) {
  let alive = !0;
  director.failIf(() => (actor.vehicle && (alive = !1), alive && (actor.disposed || actor.health <= 0) ? `Your passenger got hurt. Ride cancelled.` : null));
}
/** Seat the passenger (the deployed `$g`); a single-seat bike shifts the rider back. */
function $g(director, vehicle) {
  director.enterVehicle(vehicle, 1), vehicle.model.seats.length < 2 && (director.rig.root.position.z -= 0.45);
}
/** Walk the passenger to the kerb and read the OTP (the deployed `e_`), releasing the lock on the way out. */
async function e_(director, vehicle, actor, role, onArrive) {
  let game = director.g,
    wasLocked = game.locked,
    active = !0,
    release = () => {
      active && (active = !1, wasLocked || (game.locked = !1));
    };
  director.onEnd(release), game.locked = !0;
  try {
    let startTime = game.time;
    await director.until(() => Math.abs(vehicle.speed) < 0.4 || game.time - startTime > 2.5);
    let forward = vehicle.forward(),
      fz = forward.z,
      nx = -forward.x,
      half = vehicle.model.half,
      side = (actor.position.x - vehicle.position.x) * fz + (actor.position.z - vehicle.position.z) * nx >= 0 ? 1 : -1,
      targetX = vehicle.position.x + fz * side * (half.x + 0.65) - forward.x * half.z * 0.15,
      targetZ = vehicle.position.z + nx * side * (half.x + 0.65) - forward.z * half.z * 0.15;
    if (Math.hypot(actor.position.x - targetX, actor.position.z - targetZ) > 0.8) {
      actor.goTo(targetX, targetZ, pace2);
      let walkTime = game.time;
      await director.until(() => Math.hypot(actor.position.x - targetX, actor.position.z - targetZ) < 0.9 || game.time - walkTime > 5);
    }
    actor.face(vehicle.position.x, vehicle.position.z);
    let otp = String(1e3 + Math.floor(Math.random() * 9e3)).split(``).join(` `);
    return await director.say(role, `OTP ${otp}, ${role === `Passenger` ? `anna` : `guru`}.`, 1900), onArrive(), release;
  } catch (error) {
    throw release(), error;
  }
}
/** Let the dropped-off passenger wander away (the deployed `t_`). */
function t_(actor) {
  actor.leaveVehicle();
  let at = actor.position;
  actor.goTo(at.x + (Math.random() - 0.5) * 12, at.z + (Math.random() - 0.5) * 12, pace2);
}
/** The gig job table (the deployed `n_`) - one app entry per job, opened with the food-delivery `ootago`. */
const n_ = {
  ootago: {
    app: `OotaGo`,
    brand: `OotaGo`,
    color: `#ff8a3d`,
    blurb: `Food delivery · any ride, scooter best`,
    async run(director) {
      let game = director.g,
        customer = G(menus22),
        order = G(menus34),
        from = pLACES[customer.place],
        to = fp(from, 90, 280),
        distance = Yg(from, to),
        base = Math.round((40 + distance * 0.18) / 5) * 5;
      game.hud.notify(`OotaGo`, `New order · ₹${base}`, `${customer.name} → ${to.label}. ${order}.`), game.hud.beat(`New order`, `Pick up ${order} at ${customer.name}. Follow the route on the map.`, `go`), await director.reach(customer.place, `Pick up <b>${order}</b> at <b>${customer.name}</b>`, {
        radius: 5,
        slow: !0
      }), director.sfx(`pickup`), game.hud.beat(`Order picked up`, `Deliver to ${to.label} before the timer runs out`, `good`), director.say(customer.name, G(menus8), 2600);
      let rating = 5;
      game.hud.rating(rating), director.onEnd(() => game.hud.rating(null)), Xg(director, () => {
        rating = Math.max(1, rating - 0.5), game.hud.rating(rating), game.hud.toast(`Careful! The chutney felt that.`);
      });
      let limit = Math.round(35 + distance / 6.5),
        checkTimer = director.timer(limit, `Customer cancelled. The dosa went cold and so did their heart.`);
      await director.reach(to, `Deliver to <b>${to.label}</b>`, {
        radius: 5,
        slow: !0
      });
      let elapsed = checkTimer();
      return elapsed > limit * 0.4 && (rating = Math.min(5, rating + 0.3)), director.sfx(`drop`), director.say(`Customer`, G(menus14), 2800), {
        base: base,
        rating: rating,
        note: elapsed > limit * 0.4 ? `Speedy delivery` : void 0
      };
    }
  },
  tenminit: {
    app: `KaasuPay`,
    brand: `TenMinit`,
    color: `#7cdb5a`,
    blurb: `10-minute groceries · two-wheeler`,
    async run(director, context) {
      let game = director.g,
        store = Jg(),
        order = G(menus9);
      if (game.hud.notify(`KaasuPay`, `TenMinit · Order #` + (1e3 + Math.floor(Math.random() * 9e3)), `${order}. Promise: 10 minutes. Daari says 14. Good luck.`), game.hud.beat(`New order`, `Collect the bag at the TenMinit dark store`, `go`), await director.reach(store, `Collect the bag at the <b>TenMinit dark store</b>`, {
        radius: 6
      }), !qg(game.ride)) {
        let scooter = director.vehicle(`delivery`, {
          x: store.x + Math.sin(store.ry) * -3.2,
          z: store.z + Math.cos(store.ry) * -3.2,
          ry: store.ry + Math.PI / 2
        }, !0, vehicles5(`delivery`, `VEH-BAG-02`, 3));
        game.hud.toast(`Picker: "Take the company scooter. Charge is 12%. Pray."`), await director.reach({
          x: scooter.position.x,
          z: scooter.position.z
        }, `Get on the <b>TenMinit scooter</b>`, {
          on: scooter,
          radius: 3
        });
      }
      director.sfx(`pickup`);
      let target = fp(store, 80, 240),
        distance = Yg(store, target),
        base = Math.round((35 + distance * 0.16) / 5) * 5;
      game.hud.beat(`Bag collected`, `Deliver to ${target.label}. Ten minutes, they promised`, `good`);
      let rating = 5,
        eggs = order.includes(`egg`);
      game.hud.rating(rating), director.onEnd(() => game.hud.rating(null)), Xg(director, () => {
        rating = Math.max(1, rating - 0.7), game.hud.rating(rating), game.hud.toast(eggs ? `The eggs are now scrambled.` : `Something in the bag went crunch.`), eggs = !1;
      });
      let limit = Math.round(30 + distance / 7),
        checkTimer = director.timer(limit, `Ten-minute promise broken. Customer posted a reel about it on Reelu.`);
      await director.reach(target, `Deliver groceries to <b>${target.label}</b>`, {
        radius: 5,
        slow: !0
      });
      let elapsed = checkTimer();
      return director.sfx(`drop`), director.say(`Customer`, elapsed > limit / 2 ? `Nine minutes! Is this a dream?` : `Ten minutes is a lifestyle, not a promise. Thanks anyway.`, 2600), context.learnChance(0.15), {
        base: base,
        rating: rating,
        note: elapsed > limit / 2 ? `Promise kept` : void 0
      };
    }
  },
  savari: {
    app: `Nimma Savari`,
    brand: `Nimma Savari`,
    color: `#f7d23e`,
    blurb: `Auto rides · drive an auto`,
    async run(director) {
      let game = director.g,
        ride = game.ride;
      (!ride || ride.model.kind !== `auto`) && director.fail(`You need an auto. Try the auto stand.`);
      let passenger = Zg(director, Math.random() * 1e4 | 0, !0);
      game.hud.notify(`Nimma Savari`, `Passenger waving ahead`, G(menus35.hail)), game.hud.beat(`Passenger waiting`, `Pull up next to the waving passenger and stop`, `go`), director.failIf(() => np(game.playerPos, passenger.position) > 180 ? `Passenger got another auto.` : null), await director.reach({
        x: passenger.position.x,
        z: passenger.position.z
      }, `Pick up the <b>waving passenger</b>: pull up next to them`, {
        radius: 8,
        on: ride,
        slow: !0
      });
      let drop = fp(passenger.position, 100, 300),
        boarded = await e_(director, ride, passenger, `Passenger`, () => $g(passenger, ride));
      await director.say(`Passenger`, G([`Illi hattira, anna. Naanu daari heltini. Meter haaki.`, `Swalpa munde, anna, map-alli ide. Meter haaki.`, `Anna, barthira? Daari map-alli ide. Meter haaki, please.`]), 2600);
      let fareMode = await director.choice(`Meter or haggle?`, [`Meter haaki (fair fare)`, `Meter mele ondu-vare (meter + half)`, `Flat ₹200, no meter`]),
        multiplier = 1,
        rating = 5;
      if (fareMode === 1) Math.random() < 0.55 ? (multiplier = 1.5, rating = 3.5, await director.say(`Passenger`, G(menus35.okHaggle))) : (await director.say(`Passenger`, G(menus35.noHaggle)), t_(passenger), passenger.wander(), director.fail(`Passenger walked off. Haggling is an art.`));else if (fareMode === 2) {
        let flat = 30 + Yg(passenger.position, drop) * 0.15;
        flat > 120 ? (multiplier = 200 / flat, rating = 4, await director.say(`Passenger`, `Two hundred-aa? Sari, sari, bega hogi.`)) : (await director.say(`Passenger`, `Idakke two hundred-aa?! Nadkondu hogthini. Health-ge olledu.`), t_(passenger), passenger.wander(), director.fail(`Passenger chose to walk.`));
      } else await director.say(`Passenger`, G(menus35.okMeter));
      boarded(), game.hud.beat(`Passenger on board`, `Drop them at ${drop.label}. The meter is running`, `good`), director.failIf(() => game.ride === ride ? null : `You abandoned your passenger. One star, lifetime.`);
      let meter = 30,
        chatter = 8,
        lastPos = ride.position.clone();
      return director.every(dt => {
        meter += ride.position.distanceTo(lastPos) * 0.15, lastPos.copy(ride.position), game.hud.fare(Math.round(meter * multiplier), multiplier > 1 ? `Meter × ${multiplier.toFixed(1)}` : `Meter on`), (chatter -= dt) < 0 && (chatter = 14 + Math.random() * 10, game.hud.say(`Passenger`, G(menus35.ride), 2600));
      }), director.onEnd(() => game.hud.fare(null)), Xg(director, () => {
        rating = Math.max(1, rating - 0.6), game.hud.toast(`Passenger: "Ayyo, my coffee!"`);
      }), await director.reach(drop, `Drop at <b>${drop.label}</b>`, {
        radius: 6,
        on: ride,
        slow: !0
      }), t_(passenger), director.say(`Passenger`, G(menus35.drop), 2400), await director.wait(0.3), {
        base: Math.round(meter * multiplier),
        rating: rating,
        note: fareMode === 0 ? `Honest meter` : void 0
      };
    }
  },
  zippy: {
    app: `KaasuPay`,
    brand: `Zippy`,
    color: `#3cc6c0`,
    blurb: `Bike taxi · scooter or motorbike`,
    async run(director, context) {
      let game = director.g,
        ride = game.ride;
      qg(ride) || director.fail(`Zippy needs a bike or scooter, guru.`);
      let rider = Zg(director, Math.random() * 1e4 | 0, !1);
      game.hud.notify(`KaasuPay`, `Zippy · Ride request`, `Pillion waiting nearby. Comfort rating matters. Brake gently.`), game.hud.beat(`Rider waiting`, `Pull up next to the waving rider and stop`, `go`), director.failIf(() => np(game.playerPos, rider.position) > 180 ? `Rider cancelled. Took an auto. Ouch.` : null), await director.reach({
        x: rider.position.x,
        z: rider.position.z
      }, `Pick up your <b>Zippy rider</b>: pull up next to them`, {
        radius: 7,
        on: ride,
        slow: !0
      });
      let boarded = await e_(director, ride, rider, `Rider`, () => $g(rider, ride));
      await director.say(`Rider`, G(menus5.board), 2600), boarded(), director.failIf(() => game.ride === ride ? null : `You left your rider on the bike. Bold.`);
      let drop = fp(rider.position, 110, 300),
        base = Math.round((45 + Yg(rider.position, drop) * 0.15) / 5) * 5;
      game.hud.beat(`Rider on board`, `Drop them at ${drop.label}. Brake gently`, `good`);
      let rating = 5,
        cooldown = 0;
      game.hud.rating(rating), director.onEnd(() => game.hud.rating(null));
      let brake = () => {
        cooldown <= 0 && (cooldown = 3, game.hud.say(`Rider`, G(menus5.brake), 2200));
      };
      return Xg(director, () => {
        rating = Math.max(0, rating - 1.5), game.hud.rating(rating), brake();
      }, (dropAmount, dt) => {
        cooldown -= dt, dropAmount > 9 && (rating = Math.max(0, rating - dt * 2.2), game.hud.rating(rating), brake());
      }), await director.reach(drop, `Drop your rider at <b>${drop.label}</b>`, {
        radius: 6,
        on: ride,
        slow: !0
      }), t_(rider), director.say(`Rider`, rating < 2 ? `One star. Nanna spine complaint file maadthide.` : G(menus5.drop), 2400), context.learnChance(0.2), {
        base: base,
        rating: rating
      };
    }
  }
};
/** The "shift" window predicate (the deployed `r_`). */
const isShift = shift => shift >= 8 && shift < 11 || shift >= 17 && shift < 21,
  /** Vehicle kind -> job role (the deployed `i_`). */
  vehicleRoles = {
    ambulance: `paramedic`,
    police: `vigilante`,
    policeBike: `vigilante`,
    firetruck: `firefighter`,
    taxi: `taxi`,
    delivery: `ootago`
  },
  /** Role -> display name (the deployed `a_`). */
  roleLabels = {
    paramedic: `Paramedic`,
    vigilante: `Vigilante`,
    firefighter: `Firefighter`,
    taxi: `Hogi Cabs`,
    ootago: `OotaGo shift`
  },
  /** Role -> perk blurb (the deployed `o_`). */
  perkTexts = {
    paramedic: `Health now heals back to 75% on its own (it was 50%).`,
    vigilante: `Helmets you pick up also heal 25% health.`,
    firefighter: `Fire and blasts hurt you half as much.`,
    taxi: `Every fare tips ₹20 more.`,
    ootago: `Every order tips ₹15 more.`
  },
  /** The localStorage key for the job progress (the deployed `s_`). */
  JOBS_KEY = `nu.jobs`,
  /** Load the persisted job progress, or a fresh default (the deployed `c_`). */
  loadJobs = () => {
    try {
      let saved = JSON.parse(localStorage.getItem(JOBS_KEY) ?? ``);
      if (saved && saved.best && Array.isArray(saved.perks)) return saved;
    } catch {}
    return {
      best: {},
      perks: []
    };
  };
/** A countdown timer for a shift (the deployed `l_`): report via `every`/`failIf`/`onEnd`, with `add`/`stop`/`left`. */
function makeTimer(director, timeout, message) {
  let game = director.g,
    left = timeout,
    active = !0;
  return director.every(dt => {
    active && (game.locked || (left -= dt), game.hud.timer(Math.max(0, left)));
  }), director.failIf(() => active && left <= 0 ? message : null), director.onEnd(() => game.hud.timer(null)), {
    add(seconds) {
      left = Math.max(1, left + seconds);
    },
    stop() {
      return active = !1, game.hud.timer(null), left;
    },
    get left() {
      return left;
    }
  };
}
/** Watch a ride for a hard speed drop and report it (the deployed `u_`). */
function watchDrop(director, vehicle, onDrop) {
  let last = 0;
  director.every(() => {
    let speed = director.g.ride === vehicle ? Math.abs(vehicle.speed) : 0;
    last - speed > 5 && onDrop(last - speed), last = speed;
  });
}
/** Push a temporary beacon marker (the deployed `d_`); returns and registers the remover. */
function addBeacon(director, place, kind) {
  let game = director.g,
    marker = {
      x: place.x,
      z: place.z,
      kind: kind
    },
    beacon = game.beacon(place.x, place.z);
  game.markers.push(marker);
  let active = !0,
    remove = () => {
      if (!active) return;
      active = !1;
      let index = game.markers.indexOf(marker);
      index >= 0 && game.markers.splice(index, 1), beacon.removeFromParent();
    };
  return director.onEnd(remove), remove;
}
/** Point the route at the nearest target about every 1.5 s (the deployed `f_`). */
function guideRoute(director, targets) {
  let game = director.g,
    elapsed = 99;
  director.every(dt => {
    if ((elapsed += dt) < 1.5) return;
    elapsed = 0;
    let pos = game.playerPos,
      nearest = null,
      best = 1 / 0;
    for (let target of targets()) {
      let distance = Math.hypot(target.x - pos.x, target.z - pos.z);
      distance < best && (best = distance, nearest = target);
    }
    game.route = nearest && best > 25 ? routePath(pos.x, pos.z, nearest.x, nearest.z) : void 0;
  }), director.onEnd(() => game.route = void 0);
}
/** Scatter `count` far spots from the player, keeping them >= 30 apart (the deployed `p_`). */
function scatterSpots(game, count, min, max) {
  let spots = [];
  for (let n = 0; n < count; n++) {
    let spot = fp(game.playerPos, min, max);
    for (let retry = 0; retry < 12 && spots.some(placed => np(placed, spot) < 30); retry++) spot = fp(game.playerPos, min, max);
    spots.push(spot);
  }
  return spots;
}
/** Is the game stopped on this ride? (the deployed `m_`). */
const rideAtRest = (game, vehicle) => game.ride === vehicle && Math.abs(vehicle.speed) < 2.2,
  /** Is this place within `n` of the player? (the deployed `h_`). */
  nearPlayer = (game, place, n) => Math.hypot(place.x - game.playerPos.x, place.z - game.playerPos.z) < n;
/** The ambulance shift (the deployed `g_`): pick up `count` injured and deliver them to Rain Tree Hospital. */
async function runPatientsShift(director, vehicle, count) {
  let game = director.g,
    hospitalPlace = pLACES.hospital,
    hospital = rp(hospitalPlace.x, hospitalPlace.z, 1.2, `Rain Tree Hospital`),
    pace = Math.max(6.5, 8.5 - count * 0.12),
    patients = scatterSpots(game, count, 50, 150 + 25 * count).map((spot, index) => {
      let actor = director.npc(randomPedestrian(Math.random() * 1e5 | 0, index % 2 == 0), {
        x: spot.x,
        z: spot.z,
        ry: spot.ry
      });
      return actor.idle(`down`), {
        n: actor,
        off: director.mark(() => actor.position, `pickup`)
      };
    }),
    timer = makeTimer(director, 18 + Math.min(...patients.map(patient => np(patient.n.position, game.playerPos))) / pace, count === 1 ? `The patient didn't make it. Faster next time.` : `Too slow. A patient didn't make it.`),
    carried = 0,
    beacon = null,
    ready = () => patients.filter(patient => !patient.n.disposed);
  for (guideRoute(director, () => [...(carried < 3 ? ready().map(patient => patient.n.position) : []), ...(carried ? [hospital] : [])]), watchDrop(director, vehicle, drop => {
    !carried || drop < 7 || (timer.add(-3), game.hud.toast(`Careful! Your patients felt that. −3 s`));
  });;) {
    let remaining = ready();
    if (!remaining.length && !carried) break;
    director.objective(carried >= 3 || !remaining.length ? `Take the patients to <b>Rain Tree Hospital</b> (${carried} in the back)` : `Pick up the <b>injured</b>: ${remaining.length} to go · ${carried}/3 in the back${carried ? ` · or drop them at <b>Rain Tree Hospital</b>` : ``}`), carried && !beacon && (beacon = addBeacon(director, hospital, `dropoff`));
    let picked = null;
    if (await director.until(() => rideAtRest(game, vehicle) ? (carried < 3 && (picked = remaining.find(patient => nearPlayer(game, patient.n.position, 6.5)) ?? null), !!picked || carried > 0 && nearPlayer(game, hospital, 10)) : !1), picked) {
      let patient = picked;
      patient.off(), patient.n.dispose(), carried++, audio.play(`door`, {
        pos: vehicle.position,
        vol: 0.8
      });
      let left = ready(),
        distance = carried >= 3 || !left.length ? np(game.playerPos, hospital) : Math.min(...left.map(patient => np(patient.n.position, game.playerPos)));
      timer.add(5 + distance / pace), game.hud.beat(`Patient on board`, `+${Math.round(5 + distance / pace)} s on the clock · ${carried < 3 && left.length ? `pick up the next one or ` : ``}take them to Rain Tree Hospital`, `good`);
    } else hud2.add(`patients`, carried), game.hud.beat(`${carried} patient${carried > 1 ? `s` : ``} delivered`, `Nurses wave`, `good`), audio.play(`drop`, {
      vol: 0.7
    }), carried = 0, beacon?.(), beacon = null, ready().length && timer.add(4 + Math.min(...ready().map(patient => np(patient.n.position, game.playerPos))) / pace);
  }
  return timer.stop(), 60 * count + 15 * count * count;
}
/** The chain-snatcher fight shift (the deployed `__`): bring down `count` goons. */
async function runGoonShift(director, vehicle, count) {
  let game = director.g,
    goons = scatterSpots(game, Math.min(count, 6), 70, 170 + 20 * count).map((spot, index) => {
      let actor = director.npc(index % 2 ? `goon` : `goon2`, {
        x: spot.x,
        z: spot.z,
        ry: spot.ry
      });
      return actor.hostile = !0, actor.tough = count >= 4, actor.idle(Math.random() < 0.5 ? `phone` : `idle`), {
        n: actor,
        off: director.mark(() => actor.position, `enemy`),
        ran: !1
      };
    }),
    timer = makeTimer(director, 50 + 22 * goons.length, `They got away. The chain is gone.`),
    alive = () => goons.filter(goon => !goon.n.disposed && !goon.n.down);
  for (guideRoute(director, () => alive().map(goon => goon.n.position)), game.hud.notify(`Gumpu`, `Control room`, `${goons.length} chain snatcher${goons.length > 1 ? `s` : ``} reported. Bring ${goons.length > 1 ? `them` : `him`} down.`), director.every(() => {
    for (let goon of goons) {
      if (goon.n.disposed || goon.n.down) {
        goon.off();
        continue;
      }
      let distance = np(goon.n.position, game.playerPos);
      !goon.ran && distance < 30 ? (goon.ran = !0, goon.n.flee(game.playerPos, 60)) : goon.ran && goon.n.mode !== `flee` && distance < 25 && (game.ride || count < 3 || Math.random() < 0.5 ? goon.n.flee(game.playerPos, 40) : goon.n.fight(`player`));
    }
  });;) {
    let remaining = alive();
    if (!remaining.length) break;
    director.objective(`Bring down the <b>chain snatchers</b>: ${remaining.length} left`, `enemy`), await director.until(() => alive().length < remaining.length || !alive().length), alive().length && game.hud.toast(`One down.`);
  }
  return timer.stop(), 80 * count + 20 * count * count;
}
/** The fire-control shift (the deployed `v_`): put out `count` burning cars and garbage fires. */
async function runFireShift(director, vehicle, count) {
  let game = director.g,
    destruction = game.destruction.dmg,
    pace = Math.max(6, 8 - count * 0.12),
    fires = scatterSpots(game, Math.min(count, 8), 60, 150 + 25 * count).map((spot, index) => {
      if (count >= 2 && index % 3 == 2) {
        let heapBuilder = new KitBuilder();
        for (let i = 0; i < 6; i++) heapBuilder.body.blob(0.35 + Math.random() * 0.2, [1842204, 2767402, 3812386, 4472886][i % 4], {
          x: (Math.random() - 0.5) * 1.4,
          y: 0.2,
          z: (Math.random() - 0.5) * 1.2
        }, 0.3, 1, i);
        let heap = heapBuilder.toObject(`garbage fire`),
          ground = game.phys.groundY(spot.x, 2, spot.z);
        heap.position.set(spot.x, ground, spot.z), game.r.scene.add(heap), director.onEnd(() => heap.removeFromParent());
        let heapPoint = new Vector3(spot.x, ground + 0.5, spot.z);
        return {
          at: heapPoint,
          car: null,
          heap: heap,
          hp: 1,
          off: director.mark(() => heapPoint, `enemy`)
        };
      }
      let place = rp(spot.x, spot.z, -2.4),
        car = game.spawnVehicle(G([`hatchback`, `sedan`, `auto`, `hatchback`, `suv`]), new Vector3(place.x, 0, place.z), place.ry + Math.PI / 2, Math.random() * 1e6 | 0);
      return director.onEnd(() => {
        game.vehicles.has(car) && game.ride !== car && car.position.distanceTo(game.playerPos) > 40 && game.removeVehicle(car);
      }), destruction.ignite(car, !0), {
        at: car.position,
        car: car,
        heap: null,
        hp: 1,
        off: director.mark(() => car.position, `enemy`)
      };
    }),
    aliveFires = () => fires.filter(fire => fire.car ? destruction.burning(fire.car) : fire.hp > 0),
    timer = makeTimer(director, 22 + Math.min(...fires.map(fire => np(fire.at, game.playerPos))) / pace + 6 * fires.length, `The fire spread. The building owners are not happy.`);
  guideRoute(director, () => aliveFires().map(fire => fire.at)), game.hud.notify(`Gumpu`, `Fire control`, `${fires.length} fire${fires.length > 1 ? `s` : ``} reported. Hold J or left click to use the water cannon.`);
  let sprayAcc = 0,
    splashCd = 0;
  for (director.every(dt => {
    for (let fire of fires) if (fire.heap && fire.hp > 0 && fire.at.distanceTo(game.playerPos) < 140 && Math.random() < 0.8) {
      let scale = 0.4 + 0.6 * fire.hp;
      destruction.flames.emit(!0, fire.at.x + (Math.random() - 0.5) * 0.9, fire.at.y, fire.at.z + (Math.random() - 0.5) * 0.8, 0, 2.2, 0, 0.5 * scale, 0.6, 2), Math.random() < 0.4 && destruction.flames.emit(!1, fire.at.x, fire.at.y + 0.9, fire.at.z, 0, 1.6, 0, 0.8, 2.6);
    }
    if (game.ride !== vehicle || game.locked || !input.held(`Mouse0`, `KeyJ`)) return;
    let yaw = game.cam.yaw,
      dirX = -Math.sin(yaw),
      dirZ = -Math.cos(yaw),
      forward = vehicle.forward(),
      half = vehicle.model.half,
      mx = vehicle.position.x + forward.x * half.z * 0.45,
      my = vehicle.position.y + half.y * 2 + 0.25,
      mz = vehicle.position.z + forward.z * half.z * 0.45;
    for (sprayAcc += dt * 50; sprayAcc >= 1; sprayAcc--) vehicle6.fx?.puff(`jet`, mx + dirX * 0.6, my, mz + dirZ * 0.6, dirX * 19 + vehicle.body.linvel().x, 3.4, dirZ * 19 + vehicle.body.linvel().z, 1);
    (splashCd -= dt) <= 0 && (splashCd = 0.22, audio23.play(`splash`, {
      pos: vehicle.position,
      vol: 0.35
    }));
    for (let target of aliveFires()) {
      let dx = target.at.x - mx,
        dz = target.at.z - mz,
        along = dx * dirX + dz * dirZ,
        lateral = Math.abs(dx * dirZ - dz * dirX);
      if (along < 1.5 || along > 26 || lateral > 1.8 + along * 0.06) continue;
      let damage = dt / (1.6 + count * 0.08);
      Math.random() < dt * 20 && vehicle6.fx?.puff(`smoke`, target.at.x, target.at.y + 0.8, target.at.z, 0, 1.8, 0, 1), target.car ? destruction.douse(target.car, damage) && (target.hp = 0) : (target.hp -= damage) <= 0 && (target.hp = 0);
    }
  });;) {
    let burning = aliveFires();
    for (let fire of fires) burning.includes(fire) || fire.off();
    if (!burning.length) break;
    director.objective(`Put out the <b>fires</b>: ${burning.length} to go · hold J or left click to spray`, `enemy`), await director.until(() => aliveFires().length < burning.length);
    let left = aliveFires();
    if (left.length) {
      let distance = Math.min(...left.map(fire => np(fire.at, game.playerPos)));
      timer.add(6 + distance / pace), game.hud.toast(`Fire out · +${Math.round(6 + distance / pace)} s`), audio23.play(`drop`, {
        vol: 0.5
      });
    }
  }
  return timer.stop(), hud2.add(`fires`, fires.length), 70 * count + 18 * count * count;
}
/** The fare shift (the deployed `y_`): pick up a waving fare and drop them off. */
async function runFareShift(director, vehicle, level, bonus) {
  let game = director.g,
    spot = pp(game, 40, 110, !0),
    isPassenger = Math.random() < 0.5,
    fare = director.npc(randomPedestrian(Math.random() * 1e5 | 0, isPassenger), {
      x: spot.x,
      z: spot.z,
      ry: 0
    });
  fare.idle(`wave`), director.every(() => {
    fare.mode === `idle` && fare.face(game.playerPos.x, game.playerPos.z);
  });
  let clearMark = director.mark(() => fare.position, `pickup`);
  director.failIf(() => np(game.playerPos, fare.position) > 220 ? `The fare took an auto.` : null), Qg(director, fare), await director.reach({
    x: fare.position.x,
    z: fare.position.z
  }, `Pick up the <b>fare</b> waving on the footpath: pull up next to them`, {
    radius: 8,
    on: vehicle,
    slow: !0
  }), clearMark(), (await e_(director, vehicle, fare, isPassenger ? `Passenger` : `Fare`, () => fare.enterVehicle(vehicle, Math.min(1, vehicle.model.seats.length - 1))))();
  let drop = fp(fare.position, 120, 300 + 10 * Math.min(level, 15)),
    distance = np(fare.position, drop);
  game.hud.beat(`Fare on board`, `Drop them at ${drop.label} before the clock runs out`, `good`), game.hud.say(isPassenger ? `Passenger` : `Fare`, G(menus35.ride), 2600);
  let timer = makeTimer(director, 14 + distance * 1.3 / Math.max(7, 9 - level * 0.08), `The fare got out and walked. No pay.`),
    jolts = 0;
  watchDrop(director, vehicle, felt => {
    felt < 7 || (jolts++, game.hud.toast(`${isPassenger ? `Passenger` : `Fare`}: "Anna, gently!"`));
  }), await director.reach(drop, `Drop the fare at <b>${drop.label}</b>`, {
    radius: 7,
    on: vehicle,
    slow: !0
  });
  let left = timer.stop();
  fare.leaveVehicle(), fare.goTo(fare.position.x + (Math.random() - 0.5) * 12, fare.position.z + (Math.random() - 0.5) * 12, pace2), game.hud.say(isPassenger ? `Passenger` : `Fare`, G(menus35.drop), 2400);
  let base = Math.round((40 + distance * 0.2) / 5) * 5,
    tip = (left > 10 && !jolts ? 10 + Math.round(left) : 0) + (bonus ? 20 : 0);
  return tip && game.hud.toast(`Tip ₹${tip}`), base + tip + (level % 5 == 0 ? 50 * level : 0);
}
/** Score a completed OotaGo gig (the deployed `b_`): base fare by level, a rating tip, an optional bonus. */
async function scoreGig(director, jobs, level, bonus) {
  let result = await n_.ootago.run(director, jobs),
    rating = result.rating >= 4.5 ? 10 : 0;
  return Math.round(result.base * (1 + 0.1 * (level - 1))) + rating + (bonus ? 15 : 0);
}
/** The depot table for the paramedic/vigilante shifts (the deployed `x_`). */
var SHIFT_DEPOTS = [{
    kind: `ambulance`,
    place: `hospital`,
    seed: 71
  }, {
    kind: `police`,
    place: `policeOutpost`,
    seed: 72
  }],
  /** The shift/jobs system (the deployed `S_`): the per-job level, save record, depots and the gig loop. */
  JobsManager = class {
    g;
    a;
    job = null;
    level = 0;
    save = loadJobs();
    shown = ``;
    shownAt = 0;
    parked = new Map();
    parkT = 0;
    marks = [];
    constructor(game, jobs) {
      this.g = game, this.a = jobs, this.applyPerks();
      for (let depot of SHIFT_DEPOTS) {
        let place = map10[depot.place];
        if (place) {
          let marker = {
            x: place.x,
            z: place.z,
            kind: `vehicle`,
            label: depot.kind === `ambulance` ? `Paramedic` : `Vigilante`,
            low: !0
          };
          this.marks.push(marker), game.markers.push(marker);
        }
      }
      for (let parked of game.cityParked) if (parked.kind === `firetruck`) {
        let marker = {
          x: parked.x,
          z: parked.z,
          kind: `vehicle`,
          label: `Firefighter`,
          low: !0
        };
        this.marks.push(marker), game.markers.push(marker);
      }
      Object.assign(window, {
        __jobs: this
      });
    }
    get name() {
      return this.job ? roleLabels[this.job] : ``;
    }
    best(job) {
      return this.save.best[job] ?? 0;
    }
    persist() {
      try {
        localStorage.setItem(JOBS_KEY, JSON.stringify(this.save));
      } catch {}
    }
    applyPerks() {
      this.save.perks.includes(`paramedic`) && (damageTuning.to = 0.75), this.save.perks.includes(`vigilante`) && (damageTuning.helmet = 0.25), this.save.perks.includes(`firefighter`) && (damageTuning.blast = 0.5);
    }
    update(dt) {
      let game = this.g,
        ride = game.ride,
        role = ride ? vehicleRoles[ride.model.kind] : void 0;
      if (this.depots(dt), ride?.model.kind === `auto` && !game.story.current && !game.locked) {
        let label = `Nimma Savari: ${this.a.savariOnline ? `online · T to go offline` : `offline · T to go online`}`;
        label === this.shown ? game.time - this.shownAt > 7 && game.hud.prompt(null, ``, `job`) : (this.shown = label, this.shownAt = game.time, game.hud.prompt(`T`, label.replace(` · T to`, ` ·`), `job`)), input.pressed(`KeyT`) && (this.a.savariOnline = !this.a.savariOnline, !this.a.savariOnline && this.a.gig === `savari` && this.a.endGig(), game.hud.beat(`Nimma Savari ${this.a.savariOnline ? `online` : `offline`}`, this.a.savariOnline ? `Drive around: passengers will wave you down` : ``, `info`));
        return;
      }
      let available = !!ride && !!role && !game.story.current && !game.locked && (this.job ? !0 : !this.a.kit),
        label = available ? this.job ? `End ${roleLabels[this.job]} (level ${this.level})` : `${roleLabels[role]}${this.best(role) ? ` · best level ${this.best(role)}` : ``}` : ``;
      label === this.shown ? label && game.time - this.shownAt > 7 && game.hud.prompt(null, ``, `job`) : (this.shown = label, this.shownAt = game.time, game.hud.prompt(label ? `T` : null, label, `job`)), available && input.pressed(`KeyT`) && (this.job ? this.a.endGig() : this.start(role, ride));
    }
    spots = [];
    depots(dt) {
      if ((this.parkT -= dt) > 0) return;
      this.parkT = 1;
      let game = this.g,
        pos = game.playerPos;
      SHIFT_DEPOTS.forEach((depot, index) => {
        let place = map10[depot.place];
        if (!place) return;
        let spot = this.spots[index] ??= rp(place.x, place.z, -2.4),
          parked = this.parked.get(index),
          distance = Math.hypot(spot.x - pos.x, spot.z - pos.z);
        parked && (!game.vehicles.has(parked) || parked.position.distanceTo(new Vector3(spot.x, parked.position.y, spot.z)) > 4) ? this.parked.delete(index) : !parked && distance < 120 && distance > 25 && ![...game.vehicles].some(vehicle => Math.hypot(vehicle.position.x - spot.x, vehicle.position.z - spot.z) < 5) ? this.parked.set(index, game.spawnVehicle(depot.kind, new Vector3(spot.x, 0, spot.z), spot.ry + Math.PI / 2, depot.seed)) : parked && distance > 170 && game.ride !== parked && (game.removeVehicle(parked), this.parked.delete(index));
      });
    }
    async start(job, vehicle) {
      let game = this.g,
        kit = new StoryDirector(game);
      this.a.kit = kit, this.job = job, this.level = 1;
      let earned = 0,
        failure = ``;
      analytics3(`job_started`, {
        job: job
      }), game.hud.beat(`${roleLabels[job]} · on duty`, `${job === `taxi` ? `Fares wave from the footpath: pull up and stop` : job === `ootago` ? `Orders keep coming` : `Level 1 of 12`} · T again to stop`, `go`), game.hud.notify(`Gumpu`, `${roleLabels[job]} · on duty`, job === `taxi` || job === `ootago` ? `${job === `taxi` ? `Fares wave from the footpath` : `Orders keep coming`}; pay rises each level. T again to go off duty.` : `Level 1. Keep going for bigger pay; level 12 earns a perk. T again to stop.`), audio23.play(`pickup`, {
        vol: 0.6
      });
      try {
        kit.failIf(() => !game.vehicles.has(vehicle) || vehicle.health <= 0 ? `The vehicle is wrecked.` : null);
        let away = 0,
          warned = 0;
        for (kit.every(dt => {
          away = game.ride === vehicle ? 0 : away + dt, away > 0 && Math.ceil(10 - away) !== warned && (warned = Math.ceil(10 - away), warned > 0 && game.hud.toast(`Back in the vehicle: ${warned} s`));
        }), kit.failIf(() => away > 10 ? `You left the vehicle.` : null);;) {
          (job === `paramedic` || job === `vigilante` || job === `firefighter`) && game.hud.beat(`${roleLabels[job]} · level ${this.level}`, job === `paramedic` ? `Pick up the injured (marked on the map) and take them to the hospital` : job === `vigilante` ? `Bring down the chain snatchers marked on the map` : `Put out the fires: drive up, hold J or left click to spray`, `go`);
          let perk = this.save.perks.includes(job),
            reward = job === `paramedic` ? await runPatientsShift(kit, vehicle, this.level) : job === `vigilante` ? await runGoonShift(kit, vehicle, this.level) : job === `firefighter` ? await runFireShift(kit, vehicle, this.level) : job === `ootago` ? await scoreGig(kit, this.a, this.level, perk) : await runFareShift(kit, vehicle, this.level, perk);
          earned += reward, game.addMoney(reward), hud2.add(`earned`, reward), hud2.add(`jobs`), game.hud.notify(`Gumpu`, `${roleLabels[job]} · level ${this.level} done · +₹${reward}`, job === `taxi` ? `Fare ${this.level}${this.level % 5 == 0 ? ` · streak bonus` : ``}` : `Total this shift ₹${earned}`), game.hud.beat(job === `taxi` ? `Fare complete` : job === `ootago` ? `Delivered` : `Level ${this.level} complete`, `${roleLabels[job]} · this shift ₹${earned.toLocaleString(`en-IN`)}`, `good`, reward), audio23.play(`drop`, {
            vol: 0.7
          }), this.level > this.best(job) && (this.save.best[job] = this.level, this.persist()), this.level === 12 && !this.save.perks.includes(job) && (this.save.perks.push(job), this.persist(), this.applyPerks(), game.hud.notify(`Gumpu`, `${roleLabels[job]} · level 12!`, perkTexts[job]), audio23.play(`passed`, {
            vol: 0.8
          })), this.level++, kit.objective(job === `ootago` ? `Waiting for the next order…` : job === `taxi` ? `Looking for the next fare…` : `Next call coming in… (level ${this.level})`), await kit.wait(job === `paramedic` || job === `vigilante` || job === `firefighter` ? 4 : 3);
        }
      } catch (error) {
        error instanceof Fail ? (failure = error.message, audio23.play(`fail`, {
          vol: 0.5
        })) : error instanceof MissionAbort || console.error(error);
      } finally {
        kit.end(), this.a.kit === kit && (this.a.kit = null), this.job = null, analytics3(`job_ended`, {
          job: job,
          level: this.level,
          earned: earned,
          failed: !!failure
        }), game.hud.timer(null), this.a.restoreObjective(), game.hud.notify(`Gumpu`, `${roleLabels[job]} · off duty`, `${failure ? failure + ` ` : ``}Reached level ${this.level}. This shift: ₹${earned}.`), game.hud.beat(failure ? `${roleLabels[job]} failed` : `${roleLabels[job]} · off duty`, failure || `Reached level ${this.level} · ₹${earned.toLocaleString(`en-IN`)} this shift`, failure ? `bad` : `info`);
      }
    }
  };
/** The buyable property listings (the deployed `C_`): homes and businesses with their place, price and yield. */
var PROPERTY_LISTINGS = [{
    id: `terrace`,
    name: `Terrace room, 6th Block`,
    place: `teaStall`,
    dx: 22,
    dz: -8,
    price: 2500,
    kind: `home`,
    garage: 1,
    seller: `House owner`,
    line: `Water comes at six in the morning only. Terrace is yours, the tank is mine.`,
    blurb: `Save point, garage for one.`
  }, {
    id: `onebhk`,
    name: `1BHK, 5th Block`,
    place: `foodStreet`,
    dx: -30,
    dz: 18,
    price: 8e3,
    kind: `home`,
    garage: 2,
    seller: `Broker`,
    line: `Semi-furnished, sir. Fan is there. Furnished means the fan works.`,
    blurb: `Save point, garage for two.`
  }, {
    id: `cart`,
    name: `Chai and bun cart`,
    place: `park`,
    dx: 16,
    dz: 6,
    price: 4e3,
    kind: `business`,
    income: 180,
    seller: `Cart owner`,
    line: `My son is in Canada. You take it. The morning crowd is guaranteed.`,
    blurb: `Earns ₹180 a day.`
  }, {
    id: `juice`,
    name: `Juice shop by the mall`,
    place: `mall`,
    dx: 34,
    dz: 12,
    price: 6500,
    kind: `business`,
    income: 280,
    seller: `Shop owner`,
    line: `Summer it prints money. Monsoon also, people still drink. Bangalore never stops drinking juice.`,
    blurb: `Earns ₹280 a day.`
  }, {
    id: `parking`,
    name: `Pay-and-park lot`,
    place: `mallBusStop`,
    dx: -24,
    dz: -6,
    price: 9500,
    kind: `business`,
    income: 420,
    garage: 1,
    seller: `Lot owner`,
    line: `Forty rupees an hour, and nobody argues with the uncle in the booth. He comes with it.`,
    blurb: `Earns ₹420 a day, and keeps one vehicle.`
  }];
/** The takings cap in game-days (the deployed `w_`): a business piles at most this many days of income. */
var PILE_DAYS = 3;
/** The property showroom (the deployed `T_`): the buyable listings, garage bays and FOR SALE boards. */
var PropertyShowroom = class {
    g;
    sites = [];
    lastHour = -1;
    confirm = null;
    t = 0;
    constructor(game) {
      this.g = game;
      for (let def of PROPERTY_LISTINGS) {
        let place = map10[def.place];
        if (!place) continue;
        let door = rp(place.x + def.dx, place.z + def.dz, 1.2, def.name),
          cos = Math.cos(door.ry),
          sin = -Math.sin(door.ry),
          garage = rp(door.x, door.z, -2.4),
          bays = Array.from({
            length: def.garage ?? 0
          }, (unused, index) => ({
            x: garage.x + cos * (index * 6.5 - ((def.garage ?? 1) - 1) * 3.25),
            z: garage.z + sin * (index * 6.5 - ((def.garage ?? 1) - 1) * 3.25),
            ry: garage.ry + Math.PI / 2,
            label: ``
          })),
          board = this.board(door, def),
          marker = {
            x: door.x,
            z: door.z,
            kind: `sale`,
            label: def.name,
            low: !0
          };
        game.markers.push(marker), this.sites.push({
          def: def,
          door: door,
          bays: bays,
          board: board,
          mark: marker,
          parked: bays.map(() => null)
        });
      }
      this.refresh(), Object.assign(window, {
        __props: this
      });
    }
    get state() {
      let save = this.g.story.save;
      return save.props ??= {};
    }
    persist() {
      this.g.story.persist();
    }
    owns(id) {
      return !!this.state[id];
    }
    board(place, def) {
      let game = this.g,
        cos = Math.cos(place.ry),
        sin = -Math.sin(place.ry),
        sign = rp(place.x + cos * 1.6, place.z + sin * 1.6, 0.35),
        texture = new CanvasTexture(xp(`FOR SALE`, ``, `#1e7d3a`, `#ffffff`, 512, 300));
      texture.colorSpace = SRGBColorSpace;
      let plane = new Mesh(new PlaneGeometry(1.6, 0.94), new MeshStandardMaterial({
          map: texture,
          roughness: 0.7,
          side: 2
        })),
        post = new Mesh(new BoxGeometry(0.07, 1.9, 0.07), new MeshStandardMaterial({
          color: 3815994,
          roughness: 0.6
        })),
        ground = game.phys.groundY(sign.x, 2, sign.z),
        facing = sign.ry + Math.PI;
      return post.position.set(sign.x - Math.sin(facing) * 0.06, ground + 0.95, sign.z - Math.cos(facing) * 0.06), plane.position.set(sign.x, ground + 1.6, sign.z), plane.rotation.y = facing, post.castShadow = plane.castShadow = !0, game.r.scene.add(post, plane), plane.userData.def = def, plane;
    }
    paint(site) {
      let owned = this.owns(site.def.id),
        def = site.def,
        canvas = owned ? xp((def.kind, `ARJUN'S`), def.name, `#f4efe4`, `#1d1a2b`, 512, 300) : xp(`FOR SALE`, `${def.name} · ₹${def.price.toLocaleString(`en-IN`)}`, `#1e7d3a`, `#ffffff`, 512, 300),
        material = site.board.material;
      material.map?.dispose(), material.map = new CanvasTexture(canvas), material.map.colorSpace = SRGBColorSpace, material.needsUpdate = !0, site.mark.kind = owned ? `owned` : `sale`, site.mark.label = owned ? `${def.name} (yours)` : `${def.name} · ₹${def.price.toLocaleString(`en-IN`)}`;
    }
    refresh() {
      for (let site of this.sites) this.paint(site);
    }
    action() {
      let game = this.g,
        pos = game.playerPos;
      for (let site of this.sites) {
        let def = site.def,
          owned = this.state[def.id];
        if (game.ride) {
          if (!owned || !site.bays.length || Math.abs(game.ride.speed) > 2) continue;
          let index = site.bays.findIndex((bay, i) => Math.hypot(bay.x - pos.x, bay.z - pos.z) < 7 && !owned.slots[i]);
          if (index >= 0) return {
            x: site.bays[index].x,
            z: site.bays[index].z,
            r: 7,
            ride: !0,
            hint: `[E] Keep the ${vehicleLabel(game.ride)} in the garage`,
            act: () => this.store(site, index)
          };
        } else if (!(Math.hypot(site.door.x - pos.x, site.door.z - pos.z) > 2.6)) {
          if (!owned) return {
            x: site.door.x,
            z: site.door.z,
            r: 2.6,
            hint: `[E] Buy ${def.name} · ₹${def.price.toLocaleString(`en-IN`)} (${def.blurb})`,
            act: () => this.buy(site)
          };
          if (def.kind === `business` && owned.pile >= 1) return {
            x: site.door.x,
            z: site.door.z,
            r: 2.6,
            hint: `[E] Collect the takings · ₹${Math.floor(owned.pile)}`,
            act: () => this.collect(site)
          };
          if (def.kind === `home`) return {
            x: site.door.x,
            z: site.door.z,
            r: 2.6,
            hint: `[E] Rest and save here`,
            act: () => this.rest(site)
          };
        }
      }
      return null;
    }
    buy(site) {
      let game = this.g,
        def = site.def;
      game.money < def.price ? game.hud.say(def.seller, `₹${def.price.toLocaleString(`en-IN`)}, fixed. Come back with the money, then we talk.`, 3e3) : !this.confirm || this.confirm.id !== def.id || game.time > this.confirm.until ? (this.confirm = {
        id: def.id,
        until: game.time + 5
      }, game.hud.say(def.seller, def.line, 3600), game.hud.toast(`${def.name}: ₹${def.price.toLocaleString(`en-IN`)}. ${def.blurb} Press E again to buy.`, 4500)) : (this.confirm = null, game.hud.untoast(`${def.name}:`), game.addMoney(-def.price), this.state[def.id] = {
        pile: 0,
        slots: site.bays.map(() => null)
      }, hud2.add(`properties`), this.paint(site), this.persist(), audio23.play(`cash`, {
        vol: 0.8
      }), game.hud.notify(`KaasuPay`, `${def.name} · bought`, def.kind === `home` ? `A place of your own. Rest here to save; park in the bay out front to keep a vehicle.` : `Yours. It earns ₹${def.income} a game day; collect the takings at the door.`));
    }
    collect(site) {
      let game = this.g,
        owned = this.state[site.def.id],
        amount = Math.floor(owned.pile);
      owned.pile -= amount, owned.told = !1, game.addMoney(amount), hud2.add(`earned`, amount), audio23.play(`cash`, {
        vol: 0.8
      }), game.hud.toast(`${site.def.name}: ₹${amount} collected.`), this.persist();
    }
    async rest(site) {
      let game = this.g;
      if (game.story.canRest()) {
        game.locked = !0;
        try {
          await game.hud.fade(!0, 700), game.health = 1, game.hud.setHealth(1);
          let save = game.story.save;
          save.pos = {
            x: site.door.x,
            z: site.door.z,
            ry: site.door.ry + Math.PI,
            label: ``
          }, save.cp = void 0, this.persist(), await new Promise(resolve => setTimeout(resolve, 500)), await game.hud.fade(!1, 700);
        } finally {
          game.locked = !1;
        }
        game.hud.toast(`Rested at ${site.def.name}. Health full. Progress saved.`);
      }
    }
    store(site, bay) {
      let game = this.g,
        ride = game.ride,
        owned = this.state[site.def.id];
      owned.slots[bay] = {
        kind: ride.model.kind,
        seed: ride.seed
      }, site.parked[bay] = ride, game.exitVehicle(), ride.controls = {
        throttle: 0,
        brake: 0,
        steer: 0,
        handbrake: !0
      }, this.persist(), game.hud.toast(`The ${vehicleLabel(ride)} will wait here for you.`);
    }
    update(dt) {
      let game = this.g,
        hour = game.weather.hour;
      if (this.lastHour >= 0) {
        let elapsed = (hour - this.lastHour + 24) % 24;
        if (elapsed > 0 && elapsed < 3) for (let site of this.sites) {
          let owned = this.state[site.def.id],
            income = site.def.income;
          owned && income && (owned.pile = Math.min(income * PILE_DAYS, owned.pile + income * elapsed / 24), !owned.told && owned.pile >= income && (owned.told = !0, game.hud.notify(`KaasuPay`, `${site.def.name} · ₹${Math.floor(owned.pile)} waiting`, `A day of takings. Collect it at the door.`)));
        }
      }
      if (this.lastHour = hour, (this.t -= dt) > 0) return;
      this.t = 1;
      let pos = game.playerPos;
      for (let site of this.sites) {
        let owned = this.state[site.def.id];
        owned && site.bays.forEach((bay, index) => {
          let slot = owned.slots[index],
            parked = site.parked[index],
            distance = Math.hypot(bay.x - pos.x, bay.z - pos.z);
          parked && (!game.vehicles.has(parked) || Math.hypot(parked.position.x - bay.x, parked.position.z - bay.z) > 10) ? (site.parked[index] = null, game.vehicles.has(parked) && (owned.slots[index] = null, this.persist())) : slot && !parked && distance < 130 && distance > 20 && ![...game.vehicles].some(vehicle => Math.hypot(vehicle.position.x - bay.x, vehicle.position.z - bay.z) < 4) ? site.parked[index] = game.spawnVehicle(slot.kind, new Vector3(bay.x, 0, bay.z), bay.ry, slot.seed) : parked && distance > 190 && game.ride !== parked && (game.removeVehicle(parked), site.parked[index] = null);
        });
      }
    }
  };
/** The short vehicle label (the deployed `E_`): auto, bike or car. */
function vehicleLabel(vehicle) {
  return vehicle.model.kind === `auto` ? `auto` : vehicle.model.spec.twoWheeler ? `bike` : `car`;
}
/** The race table (the deployed `D_`): the Koramangala Loop and the Tea Stall Sprint. */
var RACES = [{
    id: `loop`,
    name: `Koramangala Loop`,
    bikes: !1,
    start: `mall`,
    via: [`foodStreet`, `hospital`, `park`, `mall`],
    entry: 200,
    prize: 1200
  }, {
    id: `sprint`,
    name: `Tea Stall Sprint`,
    bikes: !0,
    start: `teaStall`,
    via: [`pg`, `darshini`, `xeroxShop`],
    entry: 100,
    prize: 700
  }],
  /** The race-eligible vehicle kinds (the deployed `O_`). */
  RACE_VEHICLES = {
    car: [`sedan`, `hatchback`, `suv`],
    bike: [`motorbike`, `scooter`, `motorbike`]
  },
  /** The localStorage key for the race records (the deployed `k_`). */
  RACES_KEY = `nu.races`,
  /** Load the race records (the deployed `A_`), or a fresh `{}`. */
  loadRaces = () => {
    try {
      return JSON.parse(localStorage.getItem(RACES_KEY) ?? `{}`) ?? {};
    } catch {
      return {};
    }
  },
  /** The race-body collision groups (the deployed `vehicle32`). */
  raceCollisionGroups = interactionGroups(65535, GROUPS.STATIC | GROUPS.VEHICLE | GROUPS.PROP),
  /** Format seconds as `m:ss.s` (the deployed `M_`). */
  formatRaceTime = elapsed => `${Math.floor(elapsed / 60)}:${(elapsed % 60).toFixed(1).padStart(4, `0`)}`;
/** Build a race route (the deployed `N_`): the smoothed path, its cumulative lengths and the checkpoints. */
function buildRaceRoute(race) {
  let start = pLACES[race.start],
    pts = [],
    cursor = {
      x: start.x,
      z: start.z
    };
  for (let place of race.via) {
    let target = pLACES[place],
      path = hud3(cursor.x, cursor.z, target.x, target.z).slice(1, -1);
    for (let point of path) {
      let last = pts[pts.length - 1];
      (!last || Math.hypot(last[0] - point[0], last[1] - point[1]) > 2) && pts.push(point);
    }
    cursor = target;
  }
  let nodeIds = new Map();
  for (let node of roadGraph.nodes) nodeIds.set(`${node.x.toFixed(1)},${node.z.toFixed(1)}`, node.id);
  let edgeMap = new Map();
  for (let edge of roadGraph.edges) edgeMap.set(`${edge.a}-${edge.b}`, edge), edgeMap.set(`${edge.b}-${edge.a}`, edge);
  let halfWidth = index => {
      let a = nodeIds.get(`${pts[index][0].toFixed(1)},${pts[index][1].toFixed(1)}`),
        b = nodeIds.get(`${pts[index + 1][0].toFixed(1)},${pts[index + 1][1].toFixed(1)}`),
        edge = a !== void 0 && b !== void 0 ? edgeMap.get(`${a}-${b}`) : void 0;
      return edge ? edge.medianW ? edge.medianW / 2 + (edge.width - edge.medianW) / 4 : edge.median ? Math.min(edge.width, 20) / 4 + 0.4 : !edge.oneWay && edge.width >= 8 ? Math.min(2.4, edge.width / 4) : 0 : 0;
    },
    offsets = pts.map(([x, z], index) => {
      let dirX = 0,
        dirZ = 0,
        width = 0,
        count = 0;
      for (let i of [index - 1, index]) {
        if (i < 0 || i >= pts.length - 1) continue;
        let dx = pts[i + 1][0] - pts[i][0],
          dz = pts[i + 1][1] - pts[i][1],
          length = Math.hypot(dx, dz) || 1;
        dirX += dz / length, dirZ += -dx / length, width += halfWidth(i), count++;
      }
      let length = Math.hypot(dirX, dirZ) || 1;
      return [x + dirX / length * (width / Math.max(1, count)), z + dirZ / length * (width / Math.max(1, count))];
    });
  pts.splice(0, pts.length, ...offsets);
  let cumulative = [0];
  for (let i = 1; i < pts.length; i++) cumulative.push(cumulative[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  let total = cumulative[cumulative.length - 1],
    checkpoints = [],
    startDistance = Math.min(35, total * 0.1);
  for (let distance = startDistance + 110; distance < total - 40; distance += 110) checkpoints.push({
    ...pointAtDistance(pts, cumulative, distance),
    s: distance
  });
  checkpoints.push({
    x: pts[pts.length - 1][0],
    z: pts[pts.length - 1][1],
    s: total
  });
  let gridPoint = pointAtDistance(pts, cumulative, startDistance),
    gridAhead = pointAtDistance(pts, cumulative, startDistance + 6);
  return {
    pts: pts,
    len: cumulative,
    total: total,
    cps: checkpoints,
    start: startDistance,
    grid: {
      x: gridPoint.x,
      z: gridPoint.z,
      ry: Math.atan2(gridAhead.x - gridPoint.x, gridAhead.z - gridPoint.z)
    }
  };
}
/** The point at a distance along a polyline (the deployed `P_`). */
function pointAtDistance(pts, cumulative, distance) {
  let index = 1;
  for (; index < cumulative.length - 1 && cumulative[index] < distance;) index++;
  let t = (distance - cumulative[index - 1]) / Math.max(1e-6, cumulative[index] - cumulative[index - 1]);
  return {
    x: pts[index - 1][0] + (pts[index][0] - pts[index - 1][0]) * t,
    z: pts[index - 1][1] + (pts[index][1] - pts[index - 1][1]) * t
  };
}
/** The nearest point on a route (the deployed `F_`): the arc-length `s`, the distance `d` and the segment index `i`. */
function nearestOnRoute(pts, cumulative, x, z, from) {
  let bestDistance = 1 / 0,
    bestArc = from,
    bestIndex = 1;
  for (let index = 1; index < pts.length; index++) {
    if (from > 0 && (cumulative[index - 1] > from + 160 || cumulative[index] < from - 160)) continue;
    let ax = pts[index - 1][0],
      az = pts[index - 1][1],
      dx = pts[index][0] - ax,
      dz = pts[index][1] - az,
      lengthSq = dx * dx + dz * dz || 1,
      t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / lengthSq)),
      px = ax + dx * t,
      pz = az + dz * t,
      distance = Math.hypot(x - px, z - pz);
    distance < bestDistance && (bestDistance = distance, bestArc = cumulative[index - 1] + Math.sqrt(lengthSq) * t, bestIndex = index);
  }
  return {
    s: bestArc,
    d: bestDistance,
    i: bestIndex
  };
}
/** The street-race director (the deployed `I_`): the race markers and the cached courses. */
var RaceDirector = class {
  g;
  a;
  marks = [];
  cur = null;
  last = null;
  constructor(game, api) {
    this.g = game, this.a = api;
    for (let race of RACES) {
      if (!pLACES[race.start]) continue;
      let course = this.course(race),
        point = {
          x: course.grid.x,
          z: course.grid.z
        },
        marker = {
          x: point.x,
          z: point.z,
          kind: `race`,
          label: `${race.name} (${race.bikes ? `bikes` : `cars`})`,
          low: !0
        };
      this.marks.push(marker), game.markers.push(marker);
    }
    Object.assign(window, {
      __races: this
    });
  }
  courses = new Map();
  course(race) {
    let cached = this.courses.get(race.id);
    return cached || this.courses.set(race.id, cached = buildRaceRoute(race)), cached;
  }
  action() {
    let game = this.g,
      ride = game.ride;
    if (!ride || this.a.kit || game.story.current || game.police.level) return null;
    for (let race of RACES) {
      if (!pLACES[race.start]) continue;
      let course = this.course(race),
        point = {
          x: course.grid.x,
          z: course.grid.z
        };
      if (Math.hypot(point.x - game.playerPos.x, point.z - game.playerPos.z) > 12 || ride.model.spec.twoWheeler !== race.bikes || ride.model.kind === `auto`) continue;
      let best = loadRaces()[race.id];
      return {
        x: point.x,
        z: point.z,
        r: 12,
        ride: !0,
        hint: `[E] Street race: ${race.name} · entry ₹${race.entry}${best ? ` · best ${formatRaceTime(best)}` : ``}`,
        act: () => this.start(race, ride)
      };
    }
    return null;
  }
  async start(race, ride) {
    let game = this.g;
    if (game.money < race.entry) {
      game.hud.toast(`Entry is ₹${race.entry}. Come back with cash.`);
      return;
    }
    let course = this.course(race);
    if (course.pts.length < 3) return;
    game.addMoney(-race.entry);
    let director = new StoryDirector(game);
    this.a.kit = director;
    let rivals = [],
      place = 0,
      why = ``,
      checkpoint = 0;
    try {
      let gridX = course.grid.x,
        gridZ = course.grid.z,
        ry = course.grid.ry,
        sin = Math.sin(ry),
        cos = Math.cos(ry),
        rightX = cos,
        rightZ = -sin;
      game.locked = !0, await game.hud.fade(!0, 400);
      let slot = index => ({
          x: gridX + rightX * (index % 2 ? 2.6 : -2.6) * (race.bikes ? 0.6 : 1) - sin * Math.floor(index / 2) * 8,
          z: gridZ + rightZ * (index % 2 ? 2.6 : -2.6) * (race.bikes ? 0.6 : 1) - cos * Math.floor(index / 2) * 8
        }),
        grid = slot(0);
      ride.teleport(new N(grid.x, ride.position.y + 0.2, grid.z), ry), ride.body.setLinvel({
        x: 0,
        y: 0,
        z: 0
      }, !0);
      let kinds = RACE_VEHICLES[race.bikes ? `bike` : `car`];
      for (let index = 1; index <= 3; index++) {
        let spawnPoint = slot(index),
          rival = game.spawnVehicle(kinds[index - 1], new N(spawnPoint.x, 0, spawnPoint.z), ry, Math.random() * 1e6 | 0);
        director.npc(cast2(Math.random() * 1e5 | 0, !1), {
          x: spawnPoint.x,
          z: spawnPoint.z,
          ry: ry
        }).enterVehicle(rival, 0), rival.controls = {
          throttle: 0,
          brake: 1,
          steer: 0,
          handbrake: !0
        }, rival.model.spec.topSpeed *= 1.06, rivals.push({
          v: rival,
          s: course.start - Math.floor(index / 2) * 8,
          stuck: 0,
          rev: 0,
          done: 0,
          skill: 0.9 + index * 0.025 + Math.random() * 0.03
        });
      }
      director.onEnd(() => {
        for (let rival of rivals) if (game.vehicles.has(rival.v)) {
          for (let npc of [...game.npcs]) npc.vehicle === rival.v && npc.dispose();
          game.removeVehicle(rival.v);
        }
      }), game.cam.recentre(), await game.hud.fade(!1, 400);
      let plaque = document.createElement(`div`);
      plaque.style.cssText = `position:absolute;left:50%;top:34%;translate:-50% 0;font:900 7em/1 var(--f-display, Impact);color:#fff;text-shadow:0 0.06em 0.3em rgb(0 0 0 / 0.7);pointer-events:none;letter-spacing:0.02em`, Eo().append(plaque), director.onEnd(() => plaque.remove());
      for (let label of [`3`, `2`, `1`]) plaque.textContent = label, audio23.play(`ui`, {
        vol: 0.8
      }), await director.wait(0.9);
      plaque.textContent = `GO!`, audio23.play(`notify`, {
        vol: 0.9
      }), game.locked = !1, setTimeout(() => plaque.remove(), 700);
      let time2 = game.time;
      this.cur = {
        rivals: rivals,
        cp: () => checkpoint,
        total: course.total
      };
      let beacon = null,
        arc = course.start,
        objective = {
          x: 0,
          z: 0,
          kind: `objective`
        },
        waypoint = {
          x: 0,
          z: 0,
          kind: `waypoint`,
          low: !0
        };
      game.markers.push(objective, waypoint), director.onEnd(() => {
        for (let marker of [objective, waypoint]) {
          let index = game.markers.indexOf(marker);
          index >= 0 && game.markers.splice(index, 1);
        }
        beacon?.removeFromParent(), game.route = void 0;
      });
      let aim = () => {
        beacon?.removeFromParent();
        let current = course.cps[checkpoint],
          next = course.cps[checkpoint + 1];
        beacon = game.beacon(current.x, current.z, checkpoint === course.cps.length - 1 ? 16777215 : 16756782, !1), objective.x = current.x, objective.z = current.z, next ? (waypoint.x = next.x, waypoint.z = next.z) : (waypoint.x = current.x, waypoint.z = current.z), game.route = hud19(game.playerPos.x, game.playerPos.z, current.x, current.z);
      };
      aim();
      let awayT = 0;
      for (arc = course.start, director.failIf(() => !game.vehicles.has(ride) || ride.health <= 0 ? `Your ride is wrecked.` : null), director.every(dt => {
        awayT = game.ride === ride ? 0 : awayT + dt;
      }), director.failIf(() => awayT > 8 ? `You left your ride.` : null), director.failIf(() => Math.hypot(course.cps[checkpoint].x - game.playerPos.x, course.cps[checkpoint].z - game.playerPos.z) > 260 ? `You went off the course.` : null), director.every(dt => {
        arc = nearestOnRoute(course.pts, course.len, game.playerPos.x, game.playerPos.z, arc).s;
        for (let rival of rivals) this.drive(rival, course, dt, arc, time2);
        let ahead = rivals.filter(rival => rival.done || rival.s > arc).length;
        director.objective(`<b>${race.name}</b> · ${[`1st`, `2nd`, `3rd`, `4th`][ahead]} of 4 · checkpoint ${checkpoint + 1}/${course.cps.length} · ${formatRaceTime(game.time - time2)}`);
      }); checkpoint < course.cps.length; checkpoint++) {
        aim();
        let target = course.cps[checkpoint];
        await director.until(() => game.ride === ride && Math.hypot(target.x - ride.position.x, target.z - ride.position.z) < (race.bikes ? 9 : 11)), audio23.play(`coin`, {
          vol: 0.7
        });
      }
      let elapsed = game.time - time2;
      place = 1 + rivals.filter(rival => rival.done && rival.done < game.time).length;
      let bestTimes = loadRaces(),
        previous = bestTimes[race.id];
      if (!previous || elapsed < previous) {
        bestTimes[race.id] = elapsed;
        try {
          localStorage.setItem(RACES_KEY, JSON.stringify(bestTimes));
        } catch {}
      }
      let prize = place === 1 ? race.prize : place === 2 ? Math.round(race.entry * 1.5) : 0;
      prize && game.addMoney(prize), hud2.add(`races`), place === 1 && hud2.add(`racesWon`), audio23.play(place === 1 ? `pass` : `drop`, {
        vol: 0.8
      }), game.hud.stuntCard(place === 1 ? `Race won!` : `${[``, ``, `2nd`, `3rd`, `4th`][place]} place`, `${race.name} · ${formatRaceTime(elapsed)}${!previous || elapsed < previous ? ` · best time` : ``}`, prize);
    } catch (error) {
      error instanceof Fail ? (why = error.message, audio23.play(`fail`, {
        vol: 0.5
      }), game.hud.toast(`Race over. ${why}`, 3500)) : error instanceof MissionAbort || console.error(error), game.locked = !1;
    } finally {
      this.last = {
        why: why,
        place: place,
        time: 0
      }, this.cur = null, director.end(), this.a.kit === director && (this.a.kit = null), this.a.restoreObjective();
    }
  }
  drive(rival, course, dt, arc, time2) {
    let game = this.g,
      vehicle = rival.v;
    if (!game.vehicles.has(vehicle)) return;
    if (rival.done) {
      vehicle.controls = {
        throttle: 0,
        brake: 0.6,
        steer: 0,
        handbrake: !1
      };
      return;
    }
    let position = vehicle.position,
      nearest = nearestOnRoute(course.pts, course.len, position.x, position.z, rival.s);
    if (rival.s = Math.max(rival.s, nearest.s), rival.s >= course.total - 8) {
      rival.done = game.time;
      return;
    }
    let speed = vehicle.speed,
      topSpeed = vehicle.model.spec.topSpeed,
      lookahead = 6 + Math.max(0, speed) * 0.65,
      nearPoint = pointAtDistance(course.pts, course.len, Math.min(course.total, rival.s + lookahead)),
      midPoint = pointAtDistance(course.pts, course.len, Math.min(course.total, rival.s + 12)),
      farPoint = pointAtDistance(course.pts, course.len, Math.min(course.total, rival.s + 30)),
      nearHeading = Math.atan2(midPoint.x - position.x, midPoint.z - position.z),
      farHeading = Math.atan2(farPoint.x - midPoint.x, farPoint.z - midPoint.z),
      bend = Math.abs(Math.atan2(Math.sin(farHeading - nearHeading), Math.cos(farHeading - nearHeading))),
      forward = vehicle.forward(),
      toX = nearPoint.x - position.x,
      toZ = nearPoint.z - position.z,
      steer = Math.atan2(toX * forward.z - toZ * forward.x, toX * forward.x + toZ * forward.z),
      steerClamped = Math.max(-1, Math.min(1, steer * 2.2)),
      gap = rival.s - arc,
      pace = gap < -150 ? 1.35 : gap < -60 ? 1.2 : gap > 120 ? 0.88 : 1,
      targetSpeed = Math.min(topSpeed * rival.skill * pace, 34) * (1 - Math.min(0.6, bend * 0.55));
    Math.abs(steer) > 0.7 && (targetSpeed = Math.min(targetSpeed, 8));
    let probe = new N(position.x + forward.x * vehicle.model.half.z, 0.7, position.z + forward.z * vehicle.model.half.z),
      probeDist = 4 + Math.max(speed, 0) * 0.5,
      cast = angle => {
        let cos = Math.cos(angle),
          sin = Math.sin(angle);
        return npc23(game, probe, forward.x * cos + forward.z * sin, -forward.x * sin + forward.z * cos, probeDist, vehicle.body, raceCollisionGroups);
      },
      clear = cast(0);
    if (clear < probeDist) {
      let best = clear,
        bestAngle = 0;
      for (let angle of [0.22, -0.22, 0.45, -0.45, 0.7, -0.7]) {
        let score = cast(angle) - Math.abs(angle - steer) * 2;
        score > best + 0.5 && (best = score, bestAngle = angle);
      }
      steerClamped += bestAngle * 2.4, targetSpeed = Math.min(targetSpeed, best >= probeDist - 1 ? targetSpeed : 5 + best * 0.9);
    }
    if (rival.why = [targetSpeed, steer, clear, bend], rival.stuck = targetSpeed > 3 && Math.abs(speed) < 1 && rival.rev <= 0 && game.time - time2 > 3 ? rival.stuck + dt : 0, rival.stuck > 1 && (rival.rev = 1, rival.stuck = 0), rival.rev > 0) rival.rev -= dt, vehicle.controls = {
      throttle: 0,
      brake: 1,
      steer: -Math.sign(steerClamped || 1),
      handbrake: !1
    };else {
      let delta = targetSpeed - speed;
      vehicle.controls = {
        throttle: Math.max(0, Math.min(1, delta * 0.35 + 0.15)),
        brake: delta < -2 && speed > 2 ? Math.min(1, -delta * 0.25) : 0,
        steer: Math.max(-1, Math.min(1, steerClamped)),
        handbrake: !1
      };
    }
    if ((vehicle.upsideDown || nearest.d > 40) && !isOnScreen(game, position)) {
      let back = pointAtDistance(course.pts, course.len, Math.max(0, rival.s - 10)),
        here = pointAtDistance(course.pts, course.len, rival.s);
      vehicle.teleport(new N(back.x, position.y + 0.5, back.z), Math.atan2(here.x - back.x, here.z - back.z));
    }
    if (rival.bestS === void 0 || rival.s > rival.bestS + 5) rival.bestS = rival.s, rival.bestT = game.time;else if (game.time - time2 > 6 && game.time - (rival.bestT ?? game.time) > (isOnScreen(game, position) ? 8 : 5)) {
      let target = Math.min(course.total - 10, rival.s + 12),
        point = pointAtDistance(course.pts, course.len, target),
        ahead = pointAtDistance(course.pts, course.len, Math.min(course.total, target + 4));
      vehicle.teleport(new N(point.x, position.y + 0.5, point.z), Math.atan2(ahead.x - point.x, ahead.z - point.z)), vehicle.body.setLinvel({
        x: 0,
        y: 0,
        z: 0
      }, !0), rival.s = target, rival.bestS = target, rival.bestT = game.time, rival.rev = 0, rival.stuck = 0;
    }
  }
};
/** Whether a point is on screen ahead of the camera (the deployed `L_`). */
function isOnScreen(game, point) {
  let camera = game.r.camera,
    offset = point.clone().sub(camera.position);
  return offset.length() < 60 && offset.normalize().dot(camera.getWorldDirection(new N())) > 0.5;
}
/** The band/procession/rally beat table (the deployed `R_`): [bpm, offset] by audio clip name. */
var MUSIC_SYNC = {
  "band-baraat": [125.02, 0.041],
  "band-nadaswaram": [120.01, 0.104],
  "band-tamte": [121.78, 0],
  "procession-ganesha": [135, 0.075],
  "procession-karaga": [110, 0.029],
  "procession-tamte": [130, 0.023],
  "rally-dhol": [110.06, 0.25],
  "rally-dollu": [110, 0],
  "rally-tamte": [144, 0.25]
};
/** Keep a beat clock in step with the audio (the deployed `z_`). */
var MusicSync = class {
  bpm;
  t = Math.random() * 4;
  sync = 0;
  constructor(bpm) {
    this.bpm = bpm;
  }
  update(dt) {
    if (this.t += dt * this.bpm / 60, (this.sync -= dt) > 0) return;
    this.sync = 0.4;
    let clock = audio23.eventClock?.();
    if (!clock) return;
    let entry = MUSIC_SYNC[clock.f.split(`/`).pop().replace(/\.(webm|mp3|ogg).*$/, ``)];
    if (!entry) return;
    this.bpm = entry[0];
    let drift = (clock.t - 0.05 - entry[1]) * entry[0] / 60 - this.t,
      beats = drift - Math.round(drift / 4) * 4;
    this.t += Math.abs(beats) > 0.5 ? beats : beats * 0.5;
  }
};
/** The rig bones the IK needs (the deployed `B_`). */
var RIG_BONES = [`pelvis`, `spine_01`, `spine_02`, `spine_03`, `neck_01`, `Head`, `upperarm_l`, `lowerarm_l`, `hand_l`, `upperarm_r`, `lowerarm_r`, `hand_r`, `thigh_l`, `calf_l`, `foot_l`, `thigh_r`, `calf_r`, `foot_r`];
/** Collect the rig bones by name (the deployed `V_`): the map or null when any is missing. */
function findRigBones(rig) {
  let bones = {};
  return rig.root.traverse(node => {
    RIG_BONES.includes(node.name) && !(node.name in bones) && (bones[node.name] = node);
  }), RIG_BONES.every(name => bones[name]) ? bones : null;
}
var aimRotation = new Quaternion(),
  ikScratchQuat = new Quaternion(),
  spareQuaternion = new Quaternion(),
  rootPos = new Vector3(),
  midPos = new Vector3(),
  endPos = new Vector3(),
  jointDir = new Vector3(),
  bendAxis = new Vector3(),
  elbowPos = new Vector3(),
  aimFrom = new Vector3(),
  aimTo = new Vector3(),
  farPos = new Vector3(),
  tmpPos = new Vector3(),
  tmpScale = new Vector3(),
  setFromMatrixPosition2 = (node, out) => out.setFromMatrixPosition(node.matrixWorld),
  decomposeQuaternion = (node, out) => (node.matrixWorld.decompose(tmpPos, out, tmpScale), out);
function aimBone(node, from, to) {
  aimRotation.setFromUnitVectors(from.normalize(), to.normalize()), decomposeQuaternion(node, ikScratchQuat), aimRotation.multiply(ikScratchQuat), decomposeQuaternion(node.parent, ikScratchQuat).invert(), node.quaternion.copy(aimRotation.premultiply(ikScratchQuat)), node.updateWorldMatrix(!1, !0);
}
function solveTwoBone(rootBone, midBone, endBone, target, pole) {
  setFromMatrixPosition2(rootBone, rootPos), setFromMatrixPosition2(midBone, midPos), setFromMatrixPosition2(endBone, endPos);
  let rootToMid = midPos.distanceTo(rootPos),
    midToEnd = endPos.distanceTo(midPos);
  jointDir.copy(target).sub(rootPos);
  let reach = rootToMid + midToEnd,
    dist = jointDir.length(),
    softReach = reach * 0.96;
  dist > softReach && (dist = softReach + (reach - softReach) * (1 - Math.exp(-(dist - softReach) / (reach - softReach)))), dist = Math.min(Math.max(dist, Math.abs(rootToMid - midToEnd) + 0.001), reach - 1e-4), jointDir.normalize(), bendAxis.copy(pole).addScaledVector(jointDir, -pole.dot(jointDir)), bendAxis.lengthSq() < 1e-8 && bendAxis.set(0, -1, 0).addScaledVector(jointDir, -jointDir.y), bendAxis.normalize();
  let along = (rootToMid * rootToMid - midToEnd * midToEnd + dist * dist) / (2 * dist),
    across = Math.sqrt(Math.max(0, rootToMid * rootToMid - along * along));
  elbowPos.copy(rootPos).addScaledVector(jointDir, along).addScaledVector(bendAxis, across), aimBone(rootBone, aimFrom.copy(midPos).sub(rootPos), aimTo.copy(elbowPos).sub(rootPos)), setFromMatrixPosition2(midBone, midPos), setFromMatrixPosition2(endBone, endPos), farPos.copy(rootPos).addScaledVector(jointDir, dist), aimBone(midBone, aimFrom.copy(endPos).sub(midPos), aimTo.copy(farPos).sub(midPos));
}
function rotateBone(node, axis, angle) {
  Math.abs(angle) < 1e-4 || (aimRotation.setFromAxisAngle(axis, angle), decomposeQuaternion(node, ikScratchQuat), aimRotation.multiply(ikScratchQuat), decomposeQuaternion(node.parent, ikScratchQuat).invert(), node.quaternion.copy(aimRotation.premultiply(ikScratchQuat)), node.updateWorldMatrix(!1, !0));
}
var aimAxisZ = new Vector3(),
  aimAxisY = new Vector3(),
  aimAxisX = new Vector3(),
  aimBasis = new Matrix4();
function aimBoneWithUp(bone, forward, up, weight = 1) {
  aimAxisZ.copy(forward).normalize(), aimAxisY.copy(up).addScaledVector(aimAxisZ, -up.dot(aimAxisZ)).normalize(), aimAxisX.crossVectors(aimAxisY, aimAxisZ), aimRotation.setFromRotationMatrix(aimBasis.makeBasis(aimAxisX, aimAxisY, aimAxisZ)), decomposeQuaternion(bone.parent, ikScratchQuat).invert(), spareQuaternion.copy(ikScratchQuat.multiply(aimRotation)), weight < 1 ? bone.quaternion.slerp(spareQuaternion, weight) : bone.quaternion.copy(spareQuaternion), bone.updateWorldMatrix(!1, !0);
}
var spareBasis = new Matrix4(),
  spareVecA = new Vector3(),
  attachScale = new Vector3();
function attachToBone(object, bone, position, rotation) {
  object.position.copy(position), bone.worldToLocal(object.position), decomposeQuaternion(bone, ikScratchQuat).invert(), object.quaternion.copy(ikScratchQuat.multiply(rotation)), bone.getWorldScale(attachScale), object.scale.setScalar(1 / (attachScale.x || 1));
}
/** The band/cart/drum materials (the deployed `mv`). */
var MATERIALS = {
  skin: new MeshStandardMaterial({
    color: 13613198,
    roughness: 0.85
  }),
  rim: new MeshStandardMaterial({
    color: 4860950,
    roughness: 0.7
  }),
  dholSide: new MeshStandardMaterial({
    color: 9313051,
    roughness: 0.55
  }),
  bassSide: new MeshStandardMaterial({
    color: 15921906,
    roughness: 0.4
  }),
  brass: new MeshStandardMaterial({
    color: 14264389,
    metalness: 0.9,
    roughness: 0.28
  }),
  silver: new MeshStandardMaterial({
    color: 13159634,
    metalness: 0.9,
    roughness: 0.25
  }),
  black: new MeshStandardMaterial({
    color: 1381914,
    roughness: 0.35,
    metalness: 0.2
  }),
  bamboo: new MeshStandardMaterial({
    color: 13215339,
    roughness: 0.8
  }),
  screen: new MeshBasicMaterial({
    color: 13624575
  }),
  flower: new MeshStandardMaterial({
    vertexColors: !0,
    roughness: 0.85,
    flatShading: !0
  }),
  lens: new MeshStandardMaterial({
    color: 329224,
    roughness: 0.08,
    metalness: 0.6
  }),
  capRed: new MeshStandardMaterial({
    color: 11735581,
    roughness: 0.6
  }),
  gold: new MeshStandardMaterial({
    color: 14725184,
    metalness: 0.75,
    roughness: 0.35
  }),
  peta: new MeshStandardMaterial({
    color: 13116474,
    roughness: 0.55
  }),
  paper: new MeshStandardMaterial({
    color: 15261951,
    metalness: 0.65,
    roughness: 0.35
  }),
  cream: new MeshStandardMaterial({
    color: 16774890,
    roughness: 0.6
  }),
  pink: new MeshStandardMaterial({
    color: 16748472,
    roughness: 0.6
  }),
  blade: new MeshStandardMaterial({
    color: 14212579,
    metalness: 1,
    roughness: 0.2
  })
},
  materialCache = {},
  cachedMaterial = (key, factory) => materialCache[key] ??= factory();
function makeTamate() {
  let geometry = cachedMaterial(`tamate`, () => new CylinderGeometry(0.24, 0.24, 0.05, 22, 1)),
    mesh = new Mesh(geometry, [MATERIALS.rim, MATERIALS.skin, MATERIALS.skin]);
  return mesh.castShadow = !0, mesh;
}
function makeBarrel(size, height, side) {
  let geometry = cachedMaterial(`barrel${size}${height}`, () => new CylinderGeometry(size, size, height, 18, 1)),
    mesh = new Mesh(geometry, [side, MATERIALS.skin, MATERIALS.skin]);
  return mesh.castShadow = !0, mesh;
}
function makeStick(length = 0.36, radius = 0.009, material = MATERIALS.bamboo) {
  let geometry = cachedMaterial(`stick${length}${radius}`, () => new CylinderGeometry(radius * 0.8, radius, length, 6).translate(0, length / 2 - 0.05, 0));
  return new Mesh(geometry, material);
}
function makeTrumpet() {
  let geometry = cachedMaterial(`trumpet`, () => bufferGeometryUtils([new CylinderGeometry(0.009, 0.009, 0.42, 8).translate(0, 0.21, 0), new CylinderGeometry(0.065, 0.012, 0.16, 14, 1, !0).translate(0, 0.46, 0), new BoxGeometry(0.035, 0.09, 0.05).translate(0, 0.16, -0.03), new CylinderGeometry(0.009, 0.009, 0.24, 8).translate(0, 0.2, -0.055)])),
    mesh = new Mesh(geometry, MATERIALS.brass);
  return mesh.castShadow = !0, mesh;
}
function makeClarinet() {
  let geometry = cachedMaterial(`clarinet`, () => bufferGeometryUtils([new CylinderGeometry(0.012, 0.009, 0.5, 8).translate(0, 0.25, 0), new CylinderGeometry(0.04, 0.013, 0.08, 12, 1, !0).translate(0, 0.53, 0)]));
  return new Mesh(geometry, MATERIALS.black);
}
function makePhone() {
  let group = new Group();
  group.add(new Mesh(cachedMaterial(`phone`, () => new BoxGeometry(0.155, 0.075, 0.009)), MATERIALS.black));
  let screen = new Mesh(cachedMaterial(`phoneScr`, () => new PlaneGeometry(0.145, 0.066)), MATERIALS.screen);
  return screen.position.z = 0.0052, group.add(screen), group;
}
var GARLAND_COLOURS = [new Color(16747024), new Color(16753439), new Color(16761390), new Color(15886860)],
  GARLAND_GOLD_A = new Color(11735594),
  GARLAND_GOLD_B = new Color(16184036);
function buildRibbon(count, radius, place, variant = 0) {
  let parts = [],
    point = new Vector3(),
    colour = new Color();
  for (let index = 0; index < count; index++) {
    place(index / (count - 1), point);
    let part = new IcosahedronGeometry(radius * (0.85 + index * 7 % 5 * 0.06), 0).toNonIndexed();
    part.translate(point.x, point.y, point.z), colour.copy(variant && index % 6 == 3 ? index % 12 == 3 ? GARLAND_GOLD_A : GARLAND_GOLD_B : GARLAND_COLOURS[index * 3 % 4]);
    let values = new Float32Array(part.attributes.position.count * 3);
    for (let index2 = 0; index2 < values.length; index2 += 3) values[index2] = colour.r, values[index2 + 1] = colour.g, values[index2 + 2] = colour.b;
    part.setAttribute(`color`, new BufferAttribute(values, 3)), part.deleteAttribute(`uv`), parts.push(part);
  }
  return bufferGeometryUtils(parts);
}
function makeNecklace(scale = 1, variant = 0) {
  let geometry = cachedMaterial(`neck${scale}${variant}`, () => buildRibbon(Math.round(34 * scale), 0.034 * scale, (t, point) => {
      let angle = t * Math.PI * 2,
        bulge = Math.max(0, Math.cos(angle)),
        drop = 0.36 * scale * bulge * bulge;
      point.set(Math.sin(angle) * (0.13 + 0.05 * bulge), -0.02 - drop, Math.cos(angle) * 0.1 + 0.07 * bulge - 0.02);
    }, variant)),
    mesh = new Mesh(geometry, MATERIALS.flower);
  return mesh.castShadow = !0, mesh;
}
function makeGarland(from, to, sag, count = 40, radius = 0.04) {
  let mesh = new Mesh(buildRibbon(count, radius, (t, point) => point.lerpVectors(from, to, t).setY(point.y - sag * 4 * t * (1 - t)), 1), MATERIALS.flower);
  return mesh.castShadow = !0, mesh;
}
function makeShades() {
  let geometry = cachedMaterial(`shades`, () => bufferGeometryUtils([new SphereGeometry(0.026, 10, 6).scale(1.15, 0.8, 0.35).translate(0.034, 0, 0), new SphereGeometry(0.026, 10, 6).scale(1.15, 0.8, 0.35).translate(-0.034, 0, 0), new BoxGeometry(0.03, 0.006, 0.006).translate(0, 0.012, 0), new BoxGeometry(0.006, 0.006, 0.09).translate(0.066, 0.008, -0.045), new BoxGeometry(0.006, 0.006, 0.09).translate(-0.066, 0.008, -0.045)]));
  return new Mesh(geometry, MATERIALS.lens);
}
function makeCap() {
  let group = new Group();
  return group.add(new Mesh(cachedMaterial(`cap`, () => new CylinderGeometry(0.105, 0.1, 0.09, 16).translate(0, 0.045, 0)), MATERIALS.capRed)), group.add(new Mesh(cachedMaterial(`capBand`, () => new CylinderGeometry(0.102, 0.102, 0.022, 16).translate(0, 0.02, 0)), MATERIALS.gold)), group.add(new Mesh(cachedMaterial(`capVisor`, () => new CylinderGeometry(0.075, 0.075, 0.008, 12, 1, !1, -Math.PI / 2, Math.PI).scale(1, 1, 0.8).translate(0, 0.004, 0.06)), MATERIALS.black)), group;
}
function makeTurban() {
  let group = new Group();
  group.add(new Mesh(cachedMaterial(`peta`, () => new SphereGeometry(0.115, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55).scale(1, 0.85, 1.05)), MATERIALS.peta)), group.add(new Mesh(cachedMaterial(`petaBand`, () => new TorusGeometry(0.108, 0.012, 6, 20).rotateX(Math.PI / 2).translate(0, 0.012, 0)), MATERIALS.gold));
  let fan = new Mesh(cachedMaterial(`petaFan`, () => new CircleGeometry(0.07, 10, 0, Math.PI).rotateY(Math.PI / 2)), MATERIALS.gold);
  return fan.position.set(0.085, 0.08, -0.01), fan.rotation.z = -0.4, group.add(fan), group;
}
function makeCannon() {
  let geometry = cachedMaterial(`cannon`, () => new CylinderGeometry(0.035, 0.03, 0.42, 10).translate(0, 0.12, 0));
  return new Mesh(geometry, MATERIALS.paper);
}
function makeKnife() {
  let geometry = cachedMaterial(`knife`, () => bufferGeometryUtils([new BoxGeometry(0.012, 0.13, 0.03).translate(0, 0.02, 0), new BoxGeometry(0.004, 0.5, 0.045).translate(0, 0.33, 0.006)]));
  return new Mesh(geometry, MATERIALS.blade);
}
function makeCake(map) {
  let group = new Group(),
    base = new Mesh(cachedMaterial(`cake1`, () => new CylinderGeometry(0.2, 0.2, 0.11, 24).translate(0, 0.055, 0)), [MATERIALS.cream, new MeshStandardMaterial({
      map: map,
      roughness: 0.6
    }), MATERIALS.cream]),
    top = new Mesh(cachedMaterial(`cake2`, () => new CylinderGeometry(0.11, 0.11, 0.08, 20).translate(0, 0.15, 0)), MATERIALS.pink);
  group.add(base, top);
  for (let index = 0; index < 14; index++) {
    let angle = index / 14 * Math.PI * 2,
      rosette = new Mesh(cachedMaterial(`rosette`, () => new SphereGeometry(0.018, 6, 4)), index % 2 ? MATERIALS.pink : MATERIALS.cream);
    rosette.position.set(Math.cos(angle) * 0.19, 0.11, Math.sin(angle) * 0.19), group.add(rosette);
  }
  return base.castShadow = top.castShadow = !0, group;
}
var edgeCache = null,
  findNode = (id) => roadGraph.nodes.find((node) => node.id === id),
  nodeCache = null,
  nodeById = (id) => (nodeCache ??= new Map(roadGraph.nodes.map((node) => [node.id, node]))).get(id) ?? findNode(id),
  PathTrack = class {
    width;
    x = [];
    z = [];
    s = [];
    len = 0;
    i = 0;
    constructor(width) {
      this.width = width;
    }
    push(x, z) {
      let count = this.x.length;
      if (count) {
        let gap = Math.hypot(x - this.x[count - 1], z - this.z[count - 1]);
        if (gap < 0.5) return;
        this.len += gap;
      }
      this.x.push(x), this.z.push(z), this.s.push(this.len);
    }
    at(s, out) {
      s = Math.max(0, Math.min(this.len, s)), this.raw(s + 3, pathScratchA), this.raw(s - 3, pathScratchB);
      let dx = pathScratchA.x - pathScratchB.x,
        dz = pathScratchA.z - pathScratchB.z,
        length = Math.hypot(dx, dz) || 1;
      return dx /= length, dz /= length, this.raw(s, pathScratchA), out.x = pathScratchA.x, out.z = pathScratchA.z, out.dx = dx, out.dz = dz, out;
    }
    raw(s, out) {
      let stops = this.s,
        count = stops.length;
      s = Math.max(0, Math.min(this.len, s));
      let index = Math.min(this.i, count - 2);
      for (; index > 0 && stops[index] > s;) index--;
      for (; index < count - 2 && stops[index + 1] < s;) index++;
      this.i = index;
      let t = stops[index + 1] > stops[index] ? (s - stops[index]) / (stops[index + 1] - stops[index]) : 0;
      out.x = this.x[index] + (this.x[index + 1] - this.x[index]) * t, out.z = this.z[index] + (this.z[index + 1] - this.z[index]) * t;
    }
  },
  pathScratchA = {
    x: 0,
    z: 0
  },
  pathScratchB = {
    x: 0,
    z: 0
  };
function buildRoadPath(hit, aheadBudget, behindBudget) {
  let edge = hit.edge,
    from = nodeById(edge.a),
    to = nodeById(edge.b),
    forwardAlongB = (to.x - from.x) * hit.dx + (to.z - from.z) * hit.dz > 0,
    aheadId = forwardAlongB ? edge.b : edge.a,
    behindId = forwardAlongB ? edge.a : edge.b,
    behind = [{
      x: nodeById(behindId).x,
      z: nodeById(behindId).z
    }];
  walkEdgeChain(behindId, edge, Math.max(0, behindBudget - Math.hypot(nodeById(behindId).x - hit.x, nodeById(behindId).z - hit.z)), Math.max(2, edge.rank), behind);
  let ahead = [{
      x: nodeById(aheadId).x,
      z: nodeById(aheadId).z
    }];
  walkEdgeChain(aheadId, edge, Math.max(0, aheadBudget - Math.hypot(nodeById(aheadId).x - hit.x, nodeById(aheadId).z - hit.z)), Math.max(2, edge.rank), ahead);
  let path = new PathTrack(edge.width);
  for (let index = behind.length - 1; index >= 0; index--) path.push(behind[index].x, behind[index].z);
  let s0 = path.len + Math.hypot(hit.x - behind[0].x, hit.z - behind[0].z);
  path.push(hit.x, hit.z);
  for (let point of ahead) path.push(point.x, point.z);
  return {
    path: path,
    s0: Math.max(0, Math.min(path.len, s0))
  };
}
var scratchA = new Vector3(),
  scratchB = new Vector3(),
  scratchUpA = new Vector3(0, 1, 0),
  scratchC = new Vector3(),
  scratchD = new Vector3(),
  scratchE = new Vector3(),
  scratchF = new Vector3(),
  scratchG = new Vector3(),
  scratchH = new Vector3(),
  scratchI = new Vector3(),
  scratchJ = new Vector3(),
  scratchK = new Vector3(),
  scratchL = new Vector3(),
  scratchM = new Vector3(),
  scratchN = new Vector3(),
  scratchQuat = new Quaternion(),
  scratchUpB = new Vector3(0, 1, 0),
  vector7 = {
    x: 0,
    y: 0,
    z: 0
  };
var fract = (value) => value - Math.floor(value),
  smooth01 = (value) => (value = Math.min(1, Math.max(0, value)), value * value * (3 - 2 * value)),
  easeSine = (value) => value < 0.5 ? Math.sin(value / 0.5 * Math.PI * 0.5) : Math.cos((value - 0.5) / 0.5 * Math.PI * 0.5),
  wave01 = (value) => 0.5 + 0.5 * Math.cos(fract(value) * Math.PI * 2),
  BEAT_NAMES = [`teenmaar`, `point`, `shimmy`, `hanky`, `jump`, `flail`, `lungi`, `whistle`, `bhangra`],
  LOOP_BEATS = new Set([`naagin`, `charmer`, `jump`]);
var Procession = class {
  st;
  path;
  o;
  members = [];
  beat;
  s;
  speed = 0;
  moving = !1;
  phaseT = 2;
  onStop = null;
  onMove = null;
  broken = !1;
  riderM;
  lifterM;
  at = {
    x: 0,
    z: 0,
    dx: 0,
    dz: 1
  };
  tmp = {
    x: 0,
    z: 0,
    dx: 0,
    dz: 1
  };
  t = 0;
  constructor(host, path, s, members, options) {
    this.st = host, this.path = path, this.o = options, this.s = s, this.beat = new MusicSync(options.bpm), path.at(s, this.at);
    for (let member of members) this.join(member);
    this.moving = options.pace > 0 && Math.random() < 0.5, this.phaseT = 1 + Math.random() * 3;
  }
  join(member) {
    let point = this.path.at(this.s + member.u, this.tmp),
      nx = point.dz,
      nz = -point.dx,
      lane = member.v + this.o.lane,
      x = member.pin ? member.pin.x : point.x + nx * lane,
      z = member.pin ? member.pin.z : point.z + nz * lane,
      heading = member.faceTo ? Math.atan2(member.faceTo.x - x, member.faceTo.z - z) : Math.atan2(point.dx, point.dz) + (member.back ? Math.PI : 0),
      npc = this.st.npc(member.spec, x, z, heading),
      walker = npc.walker,
      groups = walker.collider.collisionGroups();
    walker.setActive(!1), walker.collider.setCollisionGroups(groups);
    let record = Object.assign({}, member, {
      npc: npc,
      bones: findRigBones(npc.rig),
      s: this.s + member.u,
      x: x,
      z: z,
      y: queryState.ready ? surfaceAt(x, z) : 0,
      h: heading,
      vx: 0,
      vz: 0,
      speed: 0,
      ph: (Math.random() - 0.5) * (member.role === `dance` ? 0.24 : 0.05),
      energy: 0.75 + Math.random() * 0.5,
      mirror: Math.random() < 0.5 ? 1 : -1,
      style: `teenmaar`,
      styleT: 0,
      spinT: 8 + Math.random() * 30,
      yaw: 0,
      flo: 6 + Math.random() * 20,
      anim: null,
      lift: 0,
      prop: null,
      prop2: null,
      held: [],
      handL: null,
      handR: null,
      act: null,
      actT: 0,
      actDur: 1,
      actAt: null,
      free: !1,
      feet: [new Quaternion(), new Quaternion()],
      out: 0,
      gy: Math.random() * 0.25
    });
    record.style = this.pickStyle(record);
    let flee = npc.flee.bind(npc),
      game = this.st.g;
    return npc.flee = (a, b) => {
      (record.free || Math.hypot(a.x - game.playerPos.x, a.z - game.playerPos.z) < 12) && flee(a, b);
    }, this.dress(record), this.hook(record), this.members.push(record), record.role === `rider` && (this.riderM ??= record), record.role === `lifter` && (this.lifterM ??= record), record;
  }
  dress(member) {
    let rig = member.npc.rig,
      root = rig.root,
      add = (child, parent = root) => (this.st.add(child, parent), member.held.push(child), child),
      hand = (name) => rig.hand?.(name) ?? root;
    switch (member.role) {
      case `tamate`:
        member.prop = add(makeTamate()), add(makeStick(0.34), hand(`r`)), add(makeStick(0.24, 0.006), hand(`l`));
        break;
      case `dhol`:
        member.prop = add(makeBarrel(0.17, 0.5, MATERIALS.dholSide)), add(makeStick(0.3, 0.012), hand(`r`)), add(makeStick(0.34, 0.005), hand(`l`));
        break;
      case `bass`:
        member.prop = add(makeBarrel(0.3, 0.26, MATERIALS.bassSide)), add(makeStick(0.3, 0.01, MATERIALS.silver), hand(`r`));
        break;
      case `trumpet`:
        member.prop = add(makeTrumpet());
        break;
      case `clarinet`:
        member.prop = add(makeClarinet());
        break;
      case `film`:
        member.prop = add(makePhone());
        break;
      case `cannon`:
        member.prop = add(makeCannon());
        break;
      case `anna`:
        member.prop2 = add(makeKnife(), hand(`r`)), member.prop2.visible = !1;
    }
    let bones = member.bones;
    if (!bones) return;
    root.updateMatrixWorld(!0);
    let factor = this.scale(member);
    root.getWorldDirection(scratchA), scratchB.crossVectors(scratchUpA, scratchA).normalize(), bones.Head.getWorldPosition(scratchC), bones.spine_03.getWorldPosition(scratchD), bones.neck_01.getWorldPosition(scratchJ);
    let pin = (bone, object, at) => {
      this.st.add(object), member.held.push(object), object.position.copy(at), object.scale.setScalar(factor), object.lookAt(scratchL.copy(at).add(scratchA)), bone.attach(object);
    };
    if (member.garland) for (let index = 0; index < Math.min(3, member.garland); index++) pin(bones.spine_03, makeNecklace(1 + index * 0.22, +(member.role === `anna`)), scratchL.copy(scratchJ).addScaledVector(scratchUpA, -0.03 * factor - index * 0.02).addScaledVector(scratchA, 0.005 + index * 0.012));
    member.shades && pin(bones.Head, makeShades(), attachScale.copy(scratchC).addScaledVector(scratchUpA, 0.085 * factor).addScaledVector(scratchA, 0.1 * factor)), member.cap && pin(bones.Head, makeCap(), attachScale.copy(scratchC).addScaledVector(scratchUpA, 0.15 * factor).addScaledVector(scratchA, 0.01 * factor)), member.peta && pin(bones.Head, makeTurban(), attachScale.copy(scratchC).addScaledVector(scratchUpA, 0.14 * factor).addScaledVector(scratchA, 0 * factor));
  }
  scale(member) {
    let root = member.npc.rig.root;
    return (root.userData.baseH || member.npc.rig.height) * root.scale.y / 1.74;
  }
  pickStyle(member) {
    let styles = member.styles ?? BEAT_NAMES,
      style = styles[Math.random() * styles.length | 0];
    return style === member.style && styles.length > 1 && (style = styles[(styles.indexOf(style) + 1) % styles.length]), style;
  }
  hook(member) {
    this.st.onEnd(this.layer(member));
  }
  layer(member) {
    let rig = member.npc.rig,
      update = rig.update.bind(rig),
      self = this,
      skipped = 0,
      parity = Math.random() * 2 | 0;
    rig.update = function (dt, speed) {
      if (pedFooting && !member.free) {
        let camera = self.st.g.r.camera.position,
          gap = (member.x - camera.x) ** 2 + (member.z - camera.z) ** 2;
        if (gap > 144 && gap < 2500 && ++parity & 1) {
          skipped += dt;
          return;
        }
        dt += skipped, skipped = 0;
      }
      let bones = member.bones;
      bones && (bones.foot_l.quaternion.copy(member.feet[0]), bones.foot_r.quaternion.copy(member.feet[1])), member.free || self.pre(member, dt), update(dt, member.free ? speed : member.speed), bones && (member.feet[0].copy(bones.foot_l.quaternion), member.feet[1].copy(bones.foot_r.quaternion)), bones && self.post(member, dt);
    };
    let stopped = !1;
    return () => {
      if (!stopped) {
        stopped = !0, delete rig.update, member.bones && (member.bones.foot_l.quaternion.copy(member.feet[0]), member.bones.foot_r.quaternion.copy(member.feet[1]));
        for (let child of member.held) child.removeFromParent();
      }
    };
  }
  playerDance(style, seconds, withGarland = !1) {
    let player = this.st.g.player,
      rig = player.rig,
      member = {
        spec: {
          model: ``
        },
        role: `dance`,
        u: 0,
        v: 0,
        styles: [style],
        npc: {
          rig: rig,
          walker: player,
          mode: `idle`,
          health: 1,
          disposed: !1
        },
        bones: findRigBones(rig),
        s: 0,
        x: player.position.x,
        z: player.position.z,
        y: 0,
        h: 0,
        vx: 0,
        vz: 0,
        speed: 0,
        ph: 0,
        energy: 1.1,
        mirror: 1,
        style: style,
        styleT: 1e9,
        spinT: 1e9,
        yaw: 0,
        flo: 0,
        anim: null,
        lift: 0,
        prop: null,
        prop2: null,
        held: [],
        handL: null,
        handR: null,
        act: null,
        actT: 0,
        actDur: 1,
        actAt: null,
        free: !0,
        feet: [new Quaternion(), new Quaternion()],
        out: 0,
        gy: 0,
        garland: +!!withGarland
      };
    member.bones && (member.feet[0].copy(member.bones.foot_l.quaternion), member.feet[1].copy(member.bones.foot_r.quaternion)), withGarland && this.dress(member);
    let props = withGarland ? member.held.splice(0) : [],
      stop = this.layer(member);
    return player.loco = !1, rig.anim = `idle`, this.st.onEnd(stop), this.st.onEnd(() => {
      for (let child of props) child.removeFromParent();
    }), new Promise(resolve => setTimeout(() => {
      stop(), player.loco = !0, resolve();
    }, seconds * 1e3));
  }
  pre(member, dt) {
    let rig = member.npc.rig,
      walking = member.speed > 0.22 && member.anim !== `ride`;
    if (rig.anim = member.anim ?? (walking ? `walk` : `idle`), rig.anim === `walk`) {
      let sin = Math.sin(member.h),
        cos = Math.cos(member.h),
        backwards = member.vx * sin + member.vz * cos < -0.1,
        action = rig.cur;
      if (backwards && action && action.getClip().name.includes(`walk`)) {
        let base = (character6.walk?.speed ?? 1.3) * this.scale(member);
        action.time -= 2 * dt * Math.max(0.15, member.speed / base);
      }
    }
  }
  post(member, dt) {
    let bones = member.bones,
      root = member.npc.rig.root,
      camera = this.st.g.r.camera.position,
      gap = (member.x - camera.x) ** 2 + (member.z - camera.z) ** 2;
    if (gap > 2500 && member.role !== `rider`) return;
    let near = gap < (pedFooting ? 196 : 576);
    member.actT += dt / member.actDur, pedFooting || root.updateMatrixWorld(!0), scratchA.setFromMatrixColumn(root.matrixWorld, 2).normalize(), scratchB.setFromMatrixColumn(root.matrixWorld, 0).normalize();
    let factor = this.scale(member),
      beat = this.beat.t + member.ph,
      moving = member.speed > 0.22;
    if (member.role === `rider` && member.lift > 0.3) {
      this.rider(member, bones, factor, beat);
      return;
    }
    let bob = 0,
      crouch = 0,
      style = member.role === `dance` || member.role === `rider` || member.role === `lifter` && !(this.riderM?.lift ?? 0) ? !near && LOOP_BEATS.has(member.style) ? `teenmaar` : member.style : null;
    if (!moving) {
      if (member.role === `tamate` || member.role === `dhol` || member.role === `bass`) bob = -0.035 * factor * wave01(beat);
      else if (member.role === `trumpet` || member.role === `clarinet` || member.role === `clap` || member.role === `cheer`) bob = -0.025 * factor * wave01(beat);
      else if (style === `naagin`) crouch = 0.42 * factor, bob = -crouch + 0.05 * factor * Math.sin(beat * Math.PI * 0.5);
      else if (style === `charmer`) crouch = 0.2 * factor, bob = -crouch - 0.03 * factor * wave01(beat);
      else if (style === `jump`) {
        let t = fract(beat / 2),
          energy = member.energy;
        bob = t < 0.18 ? -0.1 * factor * smooth01(t / 0.18) : t < 0.62 ? -0.1 * factor + (0.1 + 0.26 * energy) * factor * Math.sin((t - 0.18) / 0.44 * Math.PI) : -0.1 * factor * (1 - smooth01((t - 0.62) / 0.38));
      } else style && (bob = -(style === `flail` || style === `teenmaar` ? 0.075 : 0.05) * factor * member.energy * wave01(beat) ** 2);
    }
    if (member.act === `cheerjump` && member.actT < 1 && (bob += 0.22 * factor * Math.sin(fract(member.actT * 3) * Math.PI)), Math.abs(bob) > 1e-4) {
      near && (setFromMatrixPosition2(bones.foot_l, scratchM), setFromMatrixPosition2(bones.foot_r, scratchN));
      let hip = root.children[0];
      if (hip.position.y += bob / (root.scale.y || 1), hip.updateMatrixWorld(!0), near && bob < 0.02 * factor) {
        let lift = +(style === `lungi` || style === `point` || style === `hanky`),
          phase = fract(beat),
          parity = Math.floor(beat) % 2;
        for (let side of [0, 1]) {
          let foot = side ? scratchN : scratchM,
            swing = lift && parity === side ? Math.sin(phase * Math.PI) : 0;
          swing && (foot.addScaledVector(scratchUpA, (style === `lungi` ? 0.22 : 0.1) * factor * swing), style === `lungi` && foot.addScaledVector(scratchA, 0.22 * factor * swing)), attachScale.copy(scratchA).multiplyScalar(1).addScaledVector(scratchB, side ? -0.25 : 0.25), solveTwoBone(side ? bones.thigh_r : bones.thigh_l, side ? bones.calf_r : bones.calf_l, side ? bones.foot_r : bones.foot_l, foot, attachScale);
        }
      } else if (near && bob > 0) for (let side of [0, 1]) {
        let foot = (side ? scratchN : scratchM).addScaledVector(scratchUpA, bob * 0.75);
        attachScale.copy(scratchA), solveTwoBone(side ? bones.thigh_r : bones.thigh_l, side ? bones.calf_r : bones.calf_l, side ? bones.foot_r : bones.foot_l, foot, attachScale);
      }
    }
    switch (setFromMatrixPosition2(bones.Head, scratchC), setFromMatrixPosition2(bones.spine_03, scratchD), setFromMatrixPosition2(bones.pelvis, scratchE), member.role) {
      case `tamate`:
        this.tamate(member, bones, factor, beat, near);
        break;
      case `dhol`:
      case `bass`:
        this.barrel(member, bones, factor, beat);
        break;
      case `trumpet`:
      case `clarinet`:
        this.horn(member, bones, factor, beat, moving);
        break;
      case `dance`:
      case `rider`:
        this.dance(member, bones, factor, beat, style, moving, near);
        break;
      case `clap`:
        this.clap(member, bones, factor, beat, moving);
        break;
      case `cheer`:
        this.cheer(member, bones, factor, beat, moving);
        break;
      case `wave`:
      case `anna`:
        this.anna(member, bones, factor, beat, moving);
        break;
      case `film`:
        this.film(member, bones, factor, beat);
        break;
      case `lifter`:
        this.lifter(member, bones, factor, beat);
        break;
      case `cannon`:
        this.cannon(member, bones, factor, beat);
        break;
      case `pole`:
      case `push`:
        this.hands(member, bones);
    }
  }
  arm(bones, side, target, pole) {
    solveTwoBone(side === `l` ? bones.upperarm_l : bones.upperarm_r, side === `l` ? bones.lowerarm_l : bones.lowerarm_r, side === `l` ? bones.hand_l : bones.hand_r, target, pole);
  }
  pt(origin, right, up, forward, scale, out) {
    return out.copy(origin).addScaledVector(scratchB, right * scale).addScaledVector(scratchUpA, up * scale).addScaledVector(scratchA, forward * scale);
  }
  pole(right, up, forward, out) {
    return out.copy(scratchB).multiplyScalar(right).addScaledVector(scratchUpA, -up).addScaledVector(scratchA, -forward);
  }
  tamate(member, bones, factor, beat, near) {
    beat > member.flo + 4 && (member.flo = beat + 10 + Math.random() * 24);
    let blend = smooth01((beat - member.flo) / 0.6) * (1 - smooth01((beat - member.flo - 3) / 0.8));
    this.pt(scratchD, 0.12, -0.12, 0.3, factor, scratchJ).lerp(this.pt(scratchC, 0.05, 0.32, 0.25, factor, scratchL), blend), scratchK.copy(scratchA).multiplyScalar(0.62).addScaledVector(scratchUpA, 0.58).addScaledVector(scratchB, -0.4).normalize(), scratchL.copy(scratchA).multiplyScalar(0.95).addScaledVector(scratchUpA, -0.25).normalize(), scratchK.lerp(scratchL, blend).normalize(), scratchQuat.setFromUnitVectors(scratchUpB, scratchK), scratchJ.addScaledVector(scratchK, 0.01 * wave01(beat * 2)), member.prop && attachToBone(member.prop, member.npc.rig.root, scratchJ, scratchQuat), scratchH.copy(scratchUpA).addScaledVector(scratchK, -scratchUpA.dot(scratchK)).normalize(), scratchI.crossVectors(scratchK, scratchH), this.pt(scratchJ, 0, 0, 0, factor, scratchF).addScaledVector(scratchH, -0.2).addScaledVector(scratchI, 0.12 * Math.sign(scratchI.dot(scratchB)) || 0.12).addScaledVector(scratchK, -0.04), this.arm(bones, `l`, scratchF, this.pole(0.6, 0.8, 0.2, spareVecA)), near && aimBoneWithUp(bones.hand_l, scratchL.copy(scratchK).negate().addScaledVector(scratchUpA, 0.4), scratchH);
    let roll = blend > 0.3 || fract(beat / 16) > 15 / 16,
      rate = beat * (roll ? 4 : 2),
      phase = fract(rate),
      weight = roll ? 0.45 : Math.floor(rate) % 2 == 0 ? 1 : 0.6,
      strike = easeSine(phase) * weight * member.energy;
    scratchG.copy(scratchJ).addScaledVector(scratchI, -0.06 * Math.sign(scratchI.dot(scratchB)) || -0.06).addScaledVector(scratchK, 0.2 + 0.2 * strike).addScaledVector(scratchB, -0.1 - 0.06 * strike).addScaledVector(scratchUpA, 0.04 * strike), this.arm(bones, `r`, scratchG, this.pole(-0.7, 0.7, 0.3, spareVecA)), scratchL.copy(scratchJ).sub(scratchG).normalize().addScaledVector(scratchK, 0.9 * strike).normalize(), aimBoneWithUp(bones.hand_r, scratchL, spareVecA.copy(scratchUpA).multiplyScalar(-1).addScaledVector(scratchA, -0.3)), rotateBone(bones.spine_02, scratchB, 0.05 * wave01(beat) + 0.08 * blend), rotateBone(bones.Head, scratchB, 0.1 * wave01(beat) - 0.15 * blend), rotateBone(bones.spine_01, scratchUpA, 0.08 * Math.sin(beat * Math.PI * 0.5) * member.mirror);
  }
  barrel(member, bones, factor, beat) {
    let bass = member.role === `bass`;
    this.pt(scratchE, 0, bass ? 0.32 : 0.16, bass ? 0.36 : 0.3, factor, scratchJ), scratchQuat.setFromUnitVectors(scratchUpB, scratchB), member.prop && attachToBone(member.prop, member.npc.rig.root, scratchJ, scratchQuat);
    let mount = bass ? 0.14 : 0.26,
      swing = easeSine(fract(bass ? beat / 2 : beat)) * member.energy;
    if (scratchG.copy(scratchJ).addScaledVector(scratchB, -mount - 0.1 - 0.14 * swing).addScaledVector(scratchA, 0.04).addScaledVector(scratchUpA, 0.05 + 0.1 * swing), this.arm(bones, `r`, scratchG, this.pole(-0.8, 0.6, 0.3, spareVecA)), scratchL.copy(scratchB).multiplyScalar(1).addScaledVector(scratchUpA, -0.2 + 0.7 * swing).normalize(), aimBoneWithUp(bones.hand_r, scratchL, spareVecA.set(0, -1, 0).addScaledVector(scratchA, -0.5)), bass) scratchF.copy(scratchJ).addScaledVector(scratchB, mount + 0.02).addScaledVector(scratchUpA, 0.2), this.arm(bones, `l`, scratchF, this.pole(0.8, 0.6, 0.2, spareVecA)); else {
      let bounce = easeSine(fract(beat * 2 + 0.5)) * 0.7 * member.energy;
      scratchF.copy(scratchJ).addScaledVector(scratchB, mount + 0.12 + 0.12 * bounce).addScaledVector(scratchA, 0.05).addScaledVector(scratchUpA, 0.04 + 0.08 * bounce), this.arm(bones, `l`, scratchF, this.pole(0.8, 0.6, 0.3, spareVecA)), scratchL.copy(scratchB).multiplyScalar(-1).addScaledVector(scratchUpA, -0.2 + 0.7 * bounce).normalize(), aimBoneWithUp(bones.hand_l, scratchL, spareVecA.set(0, -1, 0).addScaledVector(scratchA, -0.5));
    }
    rotateBone(bones.spine_02, scratchB, 0.06 * wave01(beat)), rotateBone(bones.spine_01, scratchUpA, 0.1 * Math.sin(beat * Math.PI * 0.5) * member.mirror), rotateBone(bones.Head, scratchB, 0.08 * wave01(beat));
  }
  horn(member, bones, factor, beat, moving) {
    let trumpet = member.role === `trumpet`,
      puff = fract((beat + member.ph * 8) / 16),
      blow = trumpet ? smooth01((puff - 0.5) / 0.08) * (1 - smooth01((puff - 0.92) / 0.08)) : 0;
    rotateBone(bones.spine_01, scratchUpA, (moving ? 0.05 : 0.14) * Math.sin(beat * Math.PI) * member.mirror), rotateBone(bones.spine_02, scratchB, -0.18 * blow + (trumpet ? 0 : 0.12)), setFromMatrixPosition2(bones.Head, scratchC), this.pt(scratchC, 0, 0.065, 0.12, factor, scratchJ), trumpet ? scratchK.copy(scratchA).addScaledVector(scratchUpA, 0.12 + 0.55 * blow).addScaledVector(scratchB, 0.08 * Math.sin(beat * Math.PI) * member.mirror).normalize() : scratchK.copy(scratchA).multiplyScalar(0.55).addScaledVector(scratchUpA, -0.85).addScaledVector(scratchB, 0.1 * Math.sin(beat * Math.PI * 0.5)).normalize(), scratchQuat.setFromUnitVectors(scratchUpB, scratchK), member.prop && attachToBone(member.prop, member.npc.rig.root, scratchJ, scratchQuat), scratchG.copy(scratchJ).addScaledVector(scratchK, trumpet ? 0.17 : 0.2).addScaledVector(scratchUpA, trumpet ? 0.03 : 0).addScaledVector(scratchB, -0.03), scratchF.copy(scratchJ).addScaledVector(scratchK, trumpet ? 0.3 : 0.36).addScaledVector(scratchUpA, trumpet ? -0.03 : 0).addScaledVector(scratchB, 0.02), this.arm(bones, `r`, scratchG, this.pole(-0.7, 0.8, 0.2, spareVecA)), this.arm(bones, `l`, scratchF, this.pole(0.7, 0.8, 0.2, spareVecA));
  }
  dance(member, bones, factor, beat, style, moving, near) {
    beat > member.styleT && (member.styleT = Math.ceil(beat / 8) * 8 + (Math.random() < 0.5 ? 8 : 16), member.style = this.pickStyle(member));
    let energy = member.energy,
      mirror = member.mirror,
      sameSide = mirror,
      otherSide = -mirror,
      lead = mirror > 0 ? `l` : `r`,
      trail = mirror > 0 ? `r` : `l`,
      leadPole = amount => this.pole(amount * 0.8, 0.2, 0.5, spareVecA),
      trailPole = amount => this.pole(amount * 0.6, 0.8, 0.2, spareVecA),
      sway = Math.sin(beat * Math.PI),
      swing2 = Math.sin(beat * Math.PI * 2);
    switch (moving && (style === `naagin` || style === `charmer` || style === `jump` || style === `lungi`) && (style = `teenmaar`), style) {
      case `teenmaar`:
        rotateBone(bones.spine_01, scratchUpA, 0.25 * sway * energy), rotateBone(bones.spine_02, scratchA, 0.12 * sway * energy), rotateBone(bones.Head, scratchB, 0.12 * wave01(beat)), setFromMatrixPosition2(bones.Head, scratchC), this.arm(bones, `l`, this.pt(scratchC, 0.24 + 0.14 * sway, 0.24 + 0.1 * swing2, 0.08, factor, scratchF), leadPole(1)), this.arm(bones, `r`, this.pt(scratchC, -0.24 + 0.14 * sway, 0.24 - 0.1 * swing2, 0.08, factor, scratchG), leadPole(-1));
        break;
      case `bhangra`: {
        let bounce = Math.sin(beat * Math.PI * 2) * energy;
        rotateBone(bones.spine_03, scratchA, 0.1 * bounce), rotateBone(bones.Head, scratchA, -0.08 * bounce), this.arm(bones, `l`, this.pt(scratchD, 0.45, 0.42 + 0.12 * bounce, 0.12, factor, scratchF), leadPole(1)), this.arm(bones, `r`, this.pt(scratchD, -0.45, 0.42 - 0.12 * bounce, 0.12, factor, scratchG), leadPole(-1));
        break;
      }
      case `point`: {
        let pulse = wave01(beat) ** 2 * energy;
        rotateBone(bones.spine_02, scratchB, -0.06 * pulse), rotateBone(bones.spine_01, scratchUpA, 0.12 * sway * mirror), this.arm(bones, lead, this.pt(scratchC, sameSide * 0.18, 0.12 + 0.3 * pulse, 0.14, factor, lead === `l` ? scratchF : scratchG), leadPole(sameSide)), this.arm(bones, trail, this.pt(scratchD, otherSide * 0.05, -0.24, 0.2, factor, trail === `l` ? scratchF : scratchG), trailPole(otherSide));
        break;
      }
      case `naagin`: {
        let rise = Math.sin(beat * Math.PI * 0.5);
        rotateBone(bones.spine_01, scratchA, 0.22 * rise), rotateBone(bones.spine_02, scratchA, -0.28 * rise), rotateBone(bones.spine_03, scratchUpA, 0.15 * rise), rotateBone(bones.Head, scratchA, 0.2 * rise), setFromMatrixPosition2(bones.Head, scratchC), this.arm(bones, `l`, this.pt(scratchC, 0.035, 0.2, 0.14, factor, scratchF), leadPole(1)), this.arm(bones, `r`, this.pt(scratchC, -0.035, 0.2, 0.14, factor, scratchG), leadPole(-1)), near && (scratchL.copy(scratchUpA).addScaledVector(scratchA, 0.6), aimBoneWithUp(bones.hand_l, scratchL, spareVecA.copy(scratchA)), aimBoneWithUp(bones.hand_r, scratchL, spareVecA.copy(scratchA)));
        break;
      }
      case `charmer`:
        rotateBone(bones.spine_02, scratchB, 0.2), rotateBone(bones.Head, scratchA, 0.18 * sway), setFromMatrixPosition2(bones.Head, scratchC), this.arm(bones, `l`, this.pt(scratchC, 0.03, -0.1, 0.22, factor, scratchF), trailPole(1)), this.arm(bones, `r`, this.pt(scratchC, -0.03, -0.16, 0.26, factor, scratchG), trailPole(-1));
        break;
      case `shimmy`: {
        let shake = Math.sin(beat * Math.PI * 4) * energy;
        rotateBone(bones.spine_03, scratchA, 0.12 * shake), rotateBone(bones.spine_01, scratchUpA, 0.1 * sway), this.arm(bones, `l`, this.pt(scratchD, 0.2, 0.02 + 0.08 * shake, 0.3, factor, scratchF), trailPole(1)), this.arm(bones, `r`, this.pt(scratchD, -0.2, 0.02 - 0.08 * shake, 0.3, factor, scratchG), trailPole(-1));
        break;
      }
      case `hanky`: {
        let orbit = beat * Math.PI * 2 * mirror;
        rotateBone(bones.spine_01, scratchA, 0.1 * sway), rotateBone(bones.spine_02, scratchUpA, 0.12 * sway), setFromMatrixPosition2(bones.Head, scratchC), this.arm(bones, lead, this.pt(scratchC, sameSide * 0.08 + 0.16 * Math.cos(orbit), 0.32, 0.06 + 0.16 * Math.sin(orbit), factor, lead === `l` ? scratchF : scratchG), leadPole(sameSide)), this.arm(bones, trail, this.pt(scratchE, otherSide * 0.24, 0.06, 0.02, factor, trail === `l` ? scratchF : scratchG), this.pole(otherSide * 0.9, 0.1, 0.5, spareVecA));
        break;
      }
      case `jump`: {
        let phase = fract(beat / 2),
          arc = phase > 0.18 && phase < 0.62 ? Math.sin((phase - 0.18) / 0.44 * Math.PI) : 0;
        this.arm(bones, `l`, this.pt(scratchC, 0.3, -0.25 + 0.6 * arc, 0.12, factor, scratchF), leadPole(1)), this.arm(bones, `r`, this.pt(scratchC, -0.3, -0.25 + 0.6 * arc, 0.12, factor, scratchG), leadPole(-1));
        break;
      }
      case `flail`: {
        let wave = Math.sin(beat * Math.PI * 2 + member.ph * 9),
          lean = Math.sin(beat * Math.PI + 1.7 * mirror),
          beat4 = Math.sin(beat * Math.PI * 4);
        rotateBone(bones.spine_01, scratchUpA, 0.3 * lean * energy), rotateBone(bones.spine_02, scratchB, -0.12 * wave01(beat)), rotateBone(bones.Head, scratchA, 0.25 * beat4 * energy), rotateBone(bones.Head, scratchB, 0.15 * wave01(beat * 2)), setFromMatrixPosition2(bones.Head, scratchC), this.arm(bones, `l`, this.pt(scratchC, 0.35 + 0.15 * lean, 0.05 + 0.35 * wave, 0.1 + 0.15 * beat4, factor, scratchF), leadPole(1)), this.arm(bones, `r`, this.pt(scratchC, -0.35 + 0.15 * lean, 0.05 - 0.35 * wave, 0.1 - 0.15 * beat4, factor, scratchG), leadPole(-1));
        break;
      }
      case `lungi`:
        rotateBone(bones.spine_02, scratchB, -0.08), rotateBone(bones.spine_01, scratchUpA, 0.15 * sway * mirror), this.arm(bones, lead, this.pt(scratchE, sameSide * 0.16, -0.18, 0.16, factor, lead === `l` ? scratchF : scratchG), trailPole(sameSide)), this.arm(bones, trail, this.pt(scratchD, otherSide * 0.3, 0.1 + 0.25 * wave01(beat), 0.25 * sway, factor, trail === `l` ? scratchF : scratchG), leadPole(otherSide));
        break;
      case `whistle`:
        rotateBone(bones.Head, scratchB, -0.15), rotateBone(bones.spine_02, scratchB, -0.08), setFromMatrixPosition2(bones.Head, scratchC), this.arm(bones, lead, this.pt(scratchC, sameSide * 0.02, 0, 0.11, factor, lead === `l` ? scratchF : scratchG), trailPole(sameSide)), this.arm(bones, trail, this.pt(scratchC, otherSide * 0.3 + 0.1 * sway, 0.28, 0.05, factor, trail === `l` ? scratchF : scratchG), leadPole(otherSide));
    }
  }
  clap(member, bones, factor, beat, moving) {
    if (member.act === `smear` && member.actT < 1 && member.actAt) {
      let smear = smooth01(member.actT / 0.3) * (1 - smooth01((member.actT - 0.75) / 0.25));
      scratchG.copy(this.pt(scratchD, -0.15, 0.05, 0.3, factor, scratchL)).lerp(member.actAt, smear).addScaledVector(scratchUpA, 0.03 * Math.sin(member.actT * 40) * smear).addScaledVector(scratchB, 0.03 * Math.cos(member.actT * 33) * smear), this.arm(bones, `r`, scratchG, this.pole(-0.8, 0.5, 0.2, spareVecA)), this.arm(bones, `l`, this.pt(scratchD, 0.12, 0, 0.25, factor, scratchF), this.pole(0.7, 0.8, 0.1, spareVecA));
      return;
    }
    let phase = fract(beat),
      spread = 0.02 + 0.14 * (1 - Math.cos(Math.min(1, phase / 0.8) * Math.PI * 2)) * 0.5,
      wobble = moving ? 0 : 0.1 * Math.sin(beat * Math.PI * 0.25 + member.ph * 7);
    this.arm(bones, `l`, this.pt(scratchD, spread, 0.04 + wobble, 0.32, factor, scratchF), this.pole(0.7, 0.8, 0.1, spareVecA)), this.arm(bones, `r`, this.pt(scratchD, -spread, 0.04 + wobble, 0.32, factor, scratchG), this.pole(-0.7, 0.8, 0.1, spareVecA)), rotateBone(bones.Head, scratchB, 0.06 * wave01(beat));
  }
  cheer(member, bones, factor, beat, moving) {
    let lift = wave01(beat + 0.5) ** 2,
      mirror = member.mirror,
      second = Math.floor(beat / 8 + member.ph * 10) % 2 == 0;
    this.arm(bones, mirror > 0 ? `l` : `r`, this.pt(scratchC, mirror * 0.22, 0.1 + 0.25 * lift, 0.1, factor, mirror > 0 ? scratchF : scratchG), this.pole(mirror * 0.8, 0.3, 0.4, spareVecA)), (second || moving) && this.arm(bones, mirror > 0 ? `r` : `l`, this.pt(scratchC, -mirror * 0.22, 0.1 + 0.25 * lift, 0.1, factor, mirror > 0 ? scratchG : scratchF), this.pole(-mirror * 0.8, 0.3, 0.4, spareVecA)), rotateBone(bones.Head, scratchB, -0.08 - 0.06 * lift);
  }
  anna(member, bones, factor, beat, moving) {
    if (member.act === `cut` && member.actT < 1 && member.actAt) {
      let actT = member.actT,
        cut = smooth01(actT / 0.35) * (1 - smooth01((actT - 0.62) / 0.06)),
        at = member.actAt;
      scratchG.copy(at).addScaledVector(scratchUpA, 0.12 + 0.55 * cut).addScaledVector(scratchB, -0.05), this.arm(bones, `r`, scratchG, this.pole(-0.8, 0.5, 0.3, spareVecA)), aimBoneWithUp(bones.hand_r, scratchL.copy(scratchUpA).multiplyScalar(-1).addScaledVector(scratchA, 0.4 - 0.9 * cut), spareVecA.copy(scratchB).multiplyScalar(-1)), scratchF.copy(at).addScaledVector(scratchB, 0.32).addScaledVector(scratchUpA, -0.08), this.arm(bones, `l`, scratchF, this.pole(0.8, 0.6, 0.2, spareVecA)), rotateBone(bones.spine_02, scratchB, 0.2 + 0.1 * (1 - cut));
      return;
    }
    if (member.role === `wave` && !moving && Math.floor(beat / 16 + member.ph * 3) % 3 == 2) {
      this.arm(bones, `l`, this.pt(scratchD, 0.02, 0.06, 0.24, factor, scratchF), this.pole(0.8, 0.7, 0.1, spareVecA)), this.arm(bones, `r`, this.pt(scratchD, -0.02, 0.06, 0.24, factor, scratchG), this.pole(-0.8, 0.7, 0.1, spareVecA)), aimBoneWithUp(bones.hand_l, scratchL.copy(scratchA).multiplyScalar(-1).addScaledVector(scratchB, 0.2), spareVecA.copy(scratchUpA)), aimBoneWithUp(bones.hand_r, scratchL.copy(scratchA).multiplyScalar(-1).addScaledVector(scratchB, -0.2), spareVecA.copy(scratchUpA)), rotateBone(bones.Head, scratchB, 0.12);
      return;
    }
    let swing = Math.sin(beat * Math.PI * 0.75);
    this.arm(bones, `r`, this.pt(scratchC, -0.3 + 0.06 * swing, 0.18, 0.12, factor, scratchG), this.pole(-0.9, 0.4, 0.3, spareVecA)), aimBoneWithUp(bones.hand_r, scratchL.copy(scratchUpA).addScaledVector(scratchB, 0.25 * swing), spareVecA.copy(scratchA).multiplyScalar(-1)), rotateBone(bones.Head, scratchUpA, 0.25 * Math.sin(beat * Math.PI * 0.125 + member.ph * 5));
  }
  film(member, bones, factor, beat) {
    let left = Math.floor(beat / 12 + member.ph * 6) % 3 != 1;
    this.pt(scratchC, -0.03 + 0.015 * Math.sin(beat * 0.4), 0, 0.33, factor, scratchJ), scratchQuat.setFromRotationMatrix(spareBasis.makeBasis(scratchL.copy(scratchB).multiplyScalar(-1), scratchUpA, spareVecA.copy(scratchA).multiplyScalar(-1))), member.prop && attachToBone(member.prop, member.npc.rig.root, scratchJ, scratchQuat), this.arm(bones, `r`, scratchG.copy(scratchJ).addScaledVector(scratchB, -0.07).addScaledVector(scratchA, -0.02), this.pole(-0.5, 0.9, 0.1, spareVecA)), left && this.arm(bones, `l`, scratchF.copy(scratchJ).addScaledVector(scratchB, 0.07).addScaledVector(scratchA, -0.02), this.pole(0.5, 0.9, 0.1, spareVecA)), rotateBone(bones.Head, scratchB, 0.1);
  }
  rider(member, bones, factor, beat) {
    if (member.lift < 0.5) return;
    member.npc.rig.root.updateMatrixWorld(!0), setFromMatrixPosition2(bones.Head, scratchC);
    let sway = Math.sin(beat * Math.PI);
    this.arm(bones, `l`, this.pt(scratchC, 0.26 + 0.12 * sway, 0.28 + 0.08 * wave01(beat), 0.08, factor, scratchF), this.pole(0.8, 0.2, 0.5, spareVecA)), this.arm(bones, `r`, this.pt(scratchC, -0.26 + 0.12 * sway, 0.28 + 0.08 * wave01(beat + 0.5), 0.08, factor, scratchG), this.pole(-0.8, 0.2, 0.5, spareVecA));
  }
  lifter(member, bones, factor, beat) {
    let rider = this.riderM;
    !rider?.bones || rider.lift < 0.3 ? this.dance(member, bones, factor, beat, member.style === `naagin` || member.style === `charmer` ? `teenmaar` : member.style, !1, !0) : (rider.bones.calf_l.getWorldPosition(scratchF).lerp(rider.bones.foot_l.getWorldPosition(scratchL), 0.35), rider.bones.calf_r.getWorldPosition(scratchG).lerp(rider.bones.foot_r.getWorldPosition(scratchL), 0.35), this.arm(bones, `l`, scratchF, this.pole(0.7, 0.7, 0.1, spareVecA)), this.arm(bones, `r`, scratchG, this.pole(-0.7, 0.7, 0.1, spareVecA)), rotateBone(bones.spine_02, scratchB, 0.06));
  }
  cannon(member, bones, factor, beat) {
    let fire = member.act === `fire` && member.actT < 1 ? Math.sin(Math.min(1, member.actT * 4) * Math.PI) * (1 - member.actT) : 0;
    this.pt(scratchD, -0.05, 0.25 - 0.06 * fire, 0.35, factor, scratchJ), scratchK.copy(scratchUpA).multiplyScalar(1).addScaledVector(scratchA, 0.55 + 0.25 * fire).normalize(), scratchQuat.setFromUnitVectors(scratchUpB, scratchK), member.prop && attachToBone(member.prop, member.npc.rig.root, scratchJ, scratchQuat), this.arm(bones, `r`, scratchG.copy(scratchJ).addScaledVector(scratchB, -0.02), this.pole(-0.8, 0.7, 0.1, spareVecA)), this.arm(bones, `l`, scratchF.copy(scratchJ).addScaledVector(scratchK, 0.16).addScaledVector(scratchB, 0.03), this.pole(0.8, 0.7, 0.1, spareVecA));
  }
  hands(member, bones) {
    member.handL && this.arm(bones, `l`, member.handL, this.pole(0.8, 0.7, 0.2, spareVecA)), member.handR && this.arm(bones, `r`, member.handR, this.pole(-0.8, 0.7, 0.2, spareVecA));
  }
  muzzle(member, out, up) {
    return member.prop ? (member.prop.updateWorldMatrix(!0, !1), out.set(0, 0.33, 0).applyMatrix4(member.prop.matrixWorld), up.set(0, 1, 0).applyQuaternion(member.prop.getWorldQuaternion(scratchQuat)), out) : out.set(member.x, 2, member.z);
  }
  act(member, name, duration, at = null) {
    member.act = name, member.actT = 0, member.actDur = duration, member.actAt = at;
  }
  release(member) {
    if (member.free) return;
    member.free = !0, member.anim = null, member.lift = 0;
    let walker = member.npc.walker;
    walker.setActive(!0), walker.teleport(new Vector3(member.x, member.y, member.z), member.h), member.prop && (member.prop.visible = !1);
  }
  breakUp(member) {
    if (!this.broken) {
      this.broken = !0;
      for (let target of this.members) this.release(target), target.npc.flee(member, 8);
    }
  }
  place(offset, lane, out) {
    let point = this.path.at(this.s + offset, out),
      lateral = lane + this.o.lane;
    return out.x = point.x + point.dz * lateral, out.z = point.z - point.dx * lateral, out;
  }
  tick(dt) {
    if (this.t += dt, this.beat.update(dt), this.broken) return;
    for (let member of this.members) if (!member.free && (member.npc.disposed || member.npc.mode === `down` || member.npc.mode === `flee` || member.npc.mode === `fight` || member.npc.health < 1)) {
      this.breakUp(this.st.g.playerPos.clone());
      return;
    }
    let options = this.o;
    options.pace > 0 && (this.phaseT -= dt) <= 0 && (this.moving = !this.moving && this.s < this.path.len - 12, this.phaseT = this.moving ? options.move[0] + Math.random() * (options.move[1] - options.move[0]) : options.stop[0] + Math.random() * (options.stop[1] - options.stop[0]), (this.moving ? this.onMove : this.onStop)?.());
    let pace = this.moving ? options.pace : 0;
    this.speed += (pace - this.speed) * Math.min(1, dt * 1.2), this.s = Math.min(this.path.len - 6, this.s + this.speed * dt), this.path.at(this.s, this.at);
    let tangent = Math.atan2(this.at.dx, this.at.dz),
      still = this.speed < 0.15;
    for (let member of this.members) {
      if (member.free) continue;
      let spot = this.place(member.u, member.v, this.tmp),
        tx = member.pin ? member.pin.x : spot.x,
        tz = member.pin ? member.pin.z : spot.z;
      if (member.role === `dance` && still) {
        let angle = this.t * 0.35 * member.mirror + member.ph * 20,
          radius = 0.35 * member.energy;
        tx += Math.cos(angle) * radius, tz += Math.sin(angle) * radius;
      }
      if (member.role === `rider` && member.lift > 0) {
        let lifter = this.lifterM;
        lifter && (tx = lifter.x - Math.sin(lifter.h) * 0.08, tz = lifter.z - Math.cos(lifter.h) * 0.08);
      }
      let ease = Math.min(1, dt / (member.role === `rider` && member.lift > 0 ? member.lift > 0.5 ? 0.04 : 0.25 : 0.45)),
        nx = member.x + (tx - member.x) * ease,
        nz = member.z + (tz - member.z) * ease;
      member.vx = (nx - member.x) / Math.max(dt, 1e-4), member.vz = (nz - member.z) / Math.max(dt, 1e-4), member.x = nx, member.z = nz, member.speed += (Math.hypot(member.vx, member.vz) - member.speed) * Math.min(1, dt * 6);
      let heading = tangent + (member.back ? Math.PI : 0);
      if (still && member.role === `dance` && ((member.spinT -= dt) < 0 && (member.spinT = 10 + Math.random() * 25, member.yaw += Math.PI * 2 * member.mirror), heading += Math.sin(this.t * 0.2 + member.ph * 30) * 0.9), member.faceTo) heading = Math.atan2(member.faceTo.x - member.x, member.faceTo.z - member.z) + (member.role === `dance` && still ? Math.sin(this.t * 0.2 + member.ph * 30) * 0.9 : 0); else if (member.role === `film` || still && member.role === `clap`) {
        let at = this.at;
        heading = Math.atan2(at.x - member.x, at.z - member.z);
      }
      if (member.role === `rider` && member.lift > 0) {
        let lifter = this.lifterM;
        lifter && (heading = lifter.h);
      }
      let turn = Math.atan2(Math.sin(heading - member.h), Math.cos(heading - member.h));
      if (member.yaw !== 0) {
        let step = Math.sign(member.yaw) * Math.min(Math.abs(member.yaw), dt * 7);
        member.yaw -= step, member.h += step, turn = 0;
      }
      member.h += Math.max(-dt * 3, Math.min(dt * 3, turn));
      let y = member.y;
      if (member.role === `rider`) {
        let lifter = this.lifterM;
        if (lifter) {
          let top = lifter.y + 1.43 * this.scale(lifter);
          y = lifter.y + (top - lifter.y) * smooth01(member.lift);
        }
      }
      if ((member.gy -= dt) < 0 && queryState.ready) {
        member.gy = 0.25;
        let ground = surfaceAt(member.x, member.z);
        Number.isFinite(ground) && Math.abs(ground - member.y) < 1 && (member.y += (ground - member.y) * 0.6);
      }
      let walker = member.npc.walker;
      walker.cur.set(member.x, member.y, member.z), walker.prev.copy(walker.cur), walker.vel.set(member.vx, 0, member.vz), vector7.x = member.x, vector7.y = member.y + 0.93, vector7.z = member.z, member.npc.walker.body.setNextKinematicTranslation(vector7), walker.vel.lengthSq() < 0.003 && walker.vel.set(0.06, 0, 0);
      let root = member.npc.rig.root;
      root.position.set(member.x, y, member.z), root.rotation.y = member.h, member.npc.walker.heading = member.h;
    }
  }
  head() {
    let first = null;
    for (let member of this.members) !member.pin && (!first || member.u > first.u) && (first = member);
    return first;
  }
  tail() {
    let last = null;
    for (let member of this.members) !member.pin && (!last || member.u < last.u) && (last = member);
    return last;
  }
};

/** The confetti pool size (the deployed `dy`): 700 recyclable particles. */
const CONFETTI_MAX = 700;
/** The confetti burst pool (the deployed `fy`): one `InstancedMesh` of tiny planes driven by a ring buffer. */
var Confetti = class {
  mesh;
  p = new Float32Array(CONFETTI_MAX * 3);
  v = new Float32Array(CONFETTI_MAX * 3);
  r = new Float32Array(CONFETTI_MAX * 3);
  w = new Float32Array(CONFETTI_MAX * 3);
  ground = new Float32Array(CONFETTI_MAX);
  live = new Uint8Array(CONFETTI_MAX);
  next = 0;
  any = !1;
  e = new Euler();
  m = new Matrix4();
  q = new Quaternion();
  one = new Vector3(1, 1, 1);
  pos = new Vector3();
  col = new Color();
  constructor(host) {
    let material = new MeshStandardMaterial({
      metalness: 0.55,
      roughness: 0.35,
      side: 2,
      emissive: 2236962
    });
    this.mesh = new InstancedMesh(cachedMaterial(`confetti`, () => new PlaneGeometry(0.03, 0.075)), material, CONFETTI_MAX), this.mesh.instanceMatrix.setUsage(DynamicDrawUsage), this.mesh.frustumCulled = !1, this.mesh.count = 0;
    for (let index = 0; index < CONFETTI_MAX; index++) this.mesh.setMatrixAt(index, this.m.makeScale(0, 0, 0)), this.mesh.setColorAt(index, this.col.set(16777215));
    host.add(this.mesh);
  }
  burst(position, direction, count, speed, spread, ground, colours) {
    for (let spawned = 0; spawned < count; spawned++) {
      let slot = this.next;
      this.next = (this.next + 1) % CONFETTI_MAX, this.mesh.count = Math.max(this.mesh.count, slot + 1);
      let scale = speed * (0.5 + Math.random() * 0.7);
      this.p[slot * 3] = position.x, this.p[slot * 3 + 1] = position.y, this.p[slot * 3 + 2] = position.z, this.v[slot * 3] = (direction.x + (Math.random() - 0.5) * spread * 2) * scale, this.v[slot * 3 + 1] = (direction.y + (Math.random() - 0.5) * spread) * scale, this.v[slot * 3 + 2] = (direction.z + (Math.random() - 0.5) * spread * 2) * scale;
      for (let axis = 0; axis < 3; axis++) this.r[slot * 3 + axis] = Math.random() * 6.3, this.w[slot * 3 + axis] = (Math.random() - 0.5) * 18;
      this.ground[slot] = ground + 0.005 + Math.random() * 0.01, this.live[slot] = 1, this.mesh.setColorAt(slot, this.col.set(colours[Math.random() * colours.length | 0]).multiplyScalar(0.8 + Math.random() * 0.4));
    }
    this.mesh.instanceColor && (this.mesh.instanceColor.needsUpdate = !0), this.any = !0;
  }
  update(dt, time) {
    if (!this.any) return;
    let alive = !1;
    for (let index = 0; index < this.mesh.count; index++) {
      if (!this.live[index]) continue;
      let p = this.p,
        v = this.v,
        rot = this.r,
        spin = this.w,
        c = index * 3,
        damp = Math.min(1, dt * 2.6);
      v[c] -= v[c] * damp, v[c + 2] -= v[c + 2] * damp, v[c + 1] += (-0.6 - v[c + 1]) * Math.min(1, dt * (v[c + 1] > 0 ? 1.6 : 3)) - (v[c + 1] > 0 ? 9.8 * dt * 0.5 : 0), p[c] += (v[c] + Math.sin(time * 3 + index) * 0.25) * dt, p[c + 1] += v[c + 1] * dt, p[c + 2] += (v[c + 2] + Math.cos(time * 2.6 + index * 1.3) * 0.25) * dt;
      for (let axis = 0; axis < 3; axis++) rot[c + axis] += spin[c + axis] * dt;
      p[c + 1] <= this.ground[index] ? (p[c + 1] = this.ground[index], rot[c] = Math.PI / 2, rot[c + 2] = 0, this.live[index] = 0) : alive = !0, this.e.set(rot[c], rot[c + 1], rot[c + 2]), this.mesh.setMatrixAt(index, this.m.compose(this.pos.set(p[c], p[c + 1], p[c + 2]), this.q.setFromEuler(this.e), this.one));
    }
    this.mesh.instanceMatrix.needsUpdate = !0, this.any = alive;
  }
};

/** The cached firework glow sprite (the deployed `py`). */
var fireworkSpriteCache = null;
/** The 64x64 radial-gradient glow sprite the firework flashes use (the deployed `my`). */
function makeFireworkSprite() {
  if (fireworkSpriteCache) return fireworkSpriteCache;
  let canvas = document.createElement(`canvas`);
  canvas.width = canvas.height = 64;
  let context = canvas.getContext(`2d`),
    gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  return gradient.addColorStop(0, `rgba(255,255,255,1)`), gradient.addColorStop(0.25, `rgba(255,220,150,0.8)`), gradient.addColorStop(1, `rgba(255,140,40,0)`), context.fillStyle = gradient, context.fillRect(0, 0, 64, 64), fireworkSpriteCache = new CanvasTexture(canvas), fireworkSpriteCache;
}
/** The firecracker/flash system (the deployed `hy`): six pooled glow sprites, a lit crack chain and a floor flash. */
var Fireworks = class {
  st;
  paper;
  flashes = [];
  pool = [];
  floor;
  chain = null;
  sndT = 0;
  flash = 0;
  constructor(host, paper) {
    this.st = host, this.paper = paper;
    for (let index = 0; index < 6; index++) {
      let sprite = new Sprite(new SpriteMaterial({
        map: makeFireworkSprite(),
        blending: 2,
        depthWrite: !1,
        transparent: !0,
        color: new Color(5, 3.6, 2)
      }));
      sprite.visible = !1, host.add(sprite), this.flashes.push(sprite), this.pool.push({
        s: sprite,
        t: 1,
        size: 1
      });
    }
    this.floor = new Mesh(cachedMaterial(`crackFloor`, () => new CircleGeometry(3, 20).rotateX(-Math.PI / 2)), new MeshBasicMaterial({
      map: makeFireworkSprite(),
      blending: 2,
      depthWrite: !1,
      transparent: !0,
      color: new Color(1.4, 0.9, 0.45)
    })), this.floor.visible = !1, host.add(this.floor);
  }
  saravedi(a, b) {
    this.chain && this.chain.line.removeFromParent();
    let line = new Mesh(cachedMaterial(`chain`, () => new BoxGeometry(0.035, 0.03, 1)), MATERIALS.capRed);
    line.position.lerpVectors(a, b, 0.5).setY(a.y + 0.015), line.scale.z = a.distanceTo(b), line.lookAt(b.x, a.y + 0.015, b.z), this.st.add(line), this.chain = {
      a: a.clone(),
      b: b.clone(),
      t: 0,
      dur: a.distanceTo(b) * 1.2 + 1.5,
      next: 0,
      done: !1,
      line: line
    };
  }
  flashAt(position, size = 0.35) {
    let slot = this.pool.reduce((best, entry) => entry.t > best.t ? entry : best);
    slot.t = 0.04, slot.size = size, slot.s.position.copy(position), slot.s.visible = !0;
  }
  pop(position, big = !1) {
    let slot = this.pool.reduce((best, entry) => entry.t > best.t ? entry : best);
    slot.t = 0, slot.size = big ? 3.2 : 0.9 + Math.random() * 0.8, slot.s.position.set(position.x, position.y + (big ? 0.5 : 0.15), position.z), slot.s.visible = !0;
    let fx = Vehicle.fx;
    fx && (fx.puff(`spark`, position.x, position.y + 0.1, position.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 2, (Math.random() - 0.5) * 3, big ? 12 : 3), fx.puff(`smoke`, position.x, position.y + 0.2, position.z, (Math.random() - 0.5) * 0.4, 0.6, (Math.random() - 0.5) * 0.4, big ? 6 : 1)), spareVecA.set(0, 1, 0), this.paper.burst(position, spareVecA, big ? 30 : 4, big ? 5 : 2.5, 1.2, position.y, [13114910, 14694954, 10359828, 15913120]), this.flash = Math.max(this.flash, big ? 1 : 0.55), this.floor.position.set(position.x, position.y + 0.03, position.z), this.floor.visible = !0, (big || this.sndT <= 0) && (audio.play(`firecracker`, {
      pos: position,
      vol: big ? 1 : 0.55,
      pitch: big ? 0.8 : 0.9 + Math.random() * 0.3
    }), this.sndT = 0.22);
  }
  update(dt) {
    this.sndT -= dt;
    let chain = this.chain;
    if (chain && !chain.done && (chain.t += dt, (chain.next -= dt) <= 0)) {
      chain.next = 0.05 + Math.random() * 0.12;
      let progress = Math.min(1, chain.t / chain.dur),
        point = attachScale.lerpVectors(chain.a, chain.b, progress);
      point.x += (Math.random() - 0.5) * 0.3, point.z += (Math.random() - 0.5) * 0.3, this.pop(point, progress >= 1), progress >= 1 ? (chain.done = !0, chain.line.removeFromParent()) : (chain.line.scale.z = Math.max(0.01, chain.a.distanceTo(chain.b) * (1 - progress)), chain.line.position.lerpVectors(point, chain.b, 0.5).setY(chain.a.y + 0.015));
    }
    for (let entry of this.pool) {
      if (!entry.s.visible) continue;
      entry.t += dt;
      let fade = entry.t / 0.12;
      fade >= 1 ? entry.s.visible = !1 : (entry.s.scale.setScalar(entry.size * (0.6 + fade)), entry.s.material.opacity = 1 - fade);
    }
    this.flash = Math.max(0, this.flash - dt * 6);
    let lamps = this.st.g.r.lamps ?? 0.5;
    this.floor.visible = this.flash > 0.01, this.floor.material.opacity = this.flash * (0.35 + 0.65 * lamps);
  }
};

/** The flex banner a pair of dancers hold between them (the deployed `gy`). */
var FlexBanner = class {
  w;
  h;
  low;
  group = new Group();
  flex;
  back;
  mat;
  constructor(host, texture, width = 3.3, height = 1.65, low = 1.75) {
    this.w = width, this.h = height, this.low = low, this.mat = new MeshStandardMaterial({
      map: texture,
      roughness: 0.75,
      emissive: 16777215,
      emissiveMap: texture,
      emissiveIntensity: 0.05
    });
    let plane = cachedMaterial(`flexPlane`, () => new PlaneGeometry(1, 1, 8, 2));
    this.flex = new Mesh(plane, this.mat), this.back = new Mesh(plane, new MeshStandardMaterial({
      map: texture,
      color: 6710886,
      roughness: 0.9
    })), this.back.rotation.y = Math.PI;
    for (let mesh of [this.flex, this.back]) mesh.scale.set(width, height, 1), mesh.position.y = low + height / 2, mesh.castShadow = !0, this.group.add(mesh);
    for (let side of [-1, 1]) {
      let pole = new Mesh(cachedMaterial(`bannerPole`, () => new CylinderGeometry(0.022, 0.03, 3.1, 6)), MATERIALS.bamboo);
      pole.position.set(side * width / 2, 2.05, 0.01), pole.castShadow = !0, this.group.add(pole);
    }
    let top = low + height;
    this.group.add(makeGarland(new Vector3(-width / 2, top, 0.04), new Vector3(width / 2, top, 0.04), 0.28, 46, 0.045)), this.group.add(makeGarland(new Vector3(-width / 2, top - 0.05, 0.05), new Vector3(-width / 2 + 0.05, low + 0.2, 0.05), 0, 18, 0.04)), this.group.add(makeGarland(new Vector3(width / 2, top - 0.05, 0.05), new Vector3(width / 2 - 0.05, low + 0.2, 0.05), 0, 18, 0.04)), host.add(this.group);
  }
  update(a, b, time, glow) {
    let dx = a.x - b.x,
      dz = a.z - b.z,
      span = Math.hypot(dx, dz) || 1,
      ux = dx / span,
      uz = -(dz / span),
      nx = ux,
      midY = (a.y + b.y) / 2;
    this.group.position.set((a.x + b.x) / 2 + uz * 0.34, midY + 0.03 * Math.sin(time * 3.1), (a.z + b.z) / 2 + nx * 0.34), this.group.rotation.set(0, Math.atan2(uz, nx), 0.025 * Math.sin(time * 1.3));
    let scale = Math.min(1.15, Math.max(0.85, span / this.w));
    this.group.scale.set(scale, 1, 1), this.mat.emissiveIntensity = 0.05 + 0.3 * glow, this.group.updateMatrixWorld(!0);
    let aScale = (a.npc.rig.root.userData.baseH || a.npc.rig.height) * a.npc.rig.root.scale.y / 1.74,
      bScale = (b.npc.rig.root.userData.baseH || b.npc.rig.height) * b.npc.rig.root.scale.y / 1.74;
    a.handR = this.group.localToWorld((a.handR ?? new Vector3()).set(this.w / 2, 1.42 * aScale, 0)), a.handL = this.group.localToWorld((a.handL ?? new Vector3()).set(this.w / 2, 1 * aScale, 0)), b.handL = this.group.localToWorld((b.handL ?? new Vector3()).set(-this.w / 2, 1.42 * bScale, 0)), b.handR = this.group.localToWorld((b.handR ?? new Vector3()).set(-this.w / 2, 1 * bScale, 0));
  }
};
/** The vehicle-kind -> horn-clip table (the deployed `_y`). */
var HORN_CLIPS = {
  auto: `horn-bike`,
  scooter: `horn-bike`,
  motorbike: `horn-bike`,
  hatchback: `horn-car`,
  sedan: `horn-car`,
  taxi: `horn-car`,
  suv: `horn-suv`,
  bus: `horn-bus`
};
/** The queue of stopped traffic that lines up behind a procession (the deployed `vy`). */
var TrafficQueue = class {
  st;
  tr;
  lane;
  cars = [];
  onShout = null;
  shoutT = 6;
  tmp = {
    x: 0,
    z: 0,
    dx: 0,
    dz: 1
  };
  quiet = new Set();
  constructor(host, track, kinds, lane) {
    this.st = host, this.tr = track, this.lane = lane;
    let tail = track.tail(),
      cursor = track.s + (tail?.u ?? 0) - 6,
      playerPos = host.g.playerPos,
      gap = 0;
    kinds.forEach((kind, index) => {
      gap += kind === `scooter` || kind === `motorbike` ? 3.2 : kind === `auto` ? 4.2 : 5.6;
      let s = cursor - gap;
      if (s < 3) return;
      let point = track.path.at(s, this.tmp),
        x = point.x + point.dz * lane,
        z = point.z - point.dx * lane;
      if (Math.hypot(x - playerPos.x, z - playerPos.z) < 6) return;
      for (let other of host.g.vehicles) if (Math.hypot(other.position.x - x, other.position.z - z) < 3) return;
      let vehicle = host.vehicle(kind, x, z, Math.atan2(point.dx, point.dz));
      host.npc(VEHICLES.has(kind) ? randomDriver(900 + index * 13) : randomPedestrian(900 + index * 13), x, z).enterVehicle(vehicle, 0), vehicle.controls = {
        throttle: 0,
        brake: 1,
        steer: 0,
        handbrake: !0
      }, this.cars.push({
        v: vehicle,
        s: s,
        honk: 1 + Math.random() * 3,
        gap: gap
      });
    });
  }
  update(dt) {
    let track = this.tr,
      tail = track.tail(),
      cursor = track.s + (tail?.u ?? 0) - 6,
      game = this.st.g,
      playerPos = game.playerPos;
    for (let car of this.cars) {
      let vehicle = car.v;
      if (!game.vehicles.has(vehicle) || game.ride === vehicle || !vehicle.driver) continue;
      car.s += Math.max(0, vehicle.speed) * dt;
      let target = cursor - car.gap - car.s,
        pace = Math.max(0, Math.min(2.2, target * 0.5)),
        point = track.path.at(car.s + 5, this.tmp),
        x = point.x + point.dz * this.lane,
        z = point.z - point.dx * this.lane,
        forward = vehicle.forward(spareVecA),
        position = vehicle.position,
        ox = x - position.x,
        oz = z - position.z,
        cross = ox * forward.z - oz * forward.x,
        distSq = Math.max(ox * ox + oz * oz, 1),
        steer = Math.atan(2 * vehicle.model.half.z * 1.2 * cross / distSq) / 0.6,
        delta = pace - vehicle.speed,
        stopped = pace < 0.3 && vehicle.speed < 1;
      vehicle.controls = {
        throttle: stopped ? 0 : Math.max(0, Math.min(1, delta * 0.35 + 0.1)),
        brake: stopped ? 0 : delta < -0.5 ? Math.min(1, -delta * 0.5) : 0,
        steer: Math.max(-1, Math.min(1, steer)),
        handbrake: stopped
      };
      let playerDist = Math.hypot(position.x - playerPos.x, position.z - playerPos.z);
      this.quiet.has(vehicle) || (pace < 0.4 && playerDist < 90 && (car.honk -= dt) < 0 && (car.honk = 1.5 + Math.random() * 4, audio.play(HORN_CLIPS[vehicle.model.kind] ?? `horn-car`, {
        pos: position,
        vol: 0.8,
        pitch: 0.95 + Math.random() * 0.1
      }), Math.random() < 0.35 && audio.play(HORN_CLIPS[vehicle.model.kind] ?? `horn-car`, {
        pos: position,
        vol: 0.7
      })), playerDist < 18 && (this.shoutT -= dt) < 0 && (this.shoutT = 14 + Math.random() * 10, this.onShout?.(vehicle)));
    }
  }
};

/** Dresses a procession car with garlands, a roof banner, bamboo poles and a balloon cluster (the deployed `yy`). */
function decorateProcessionCar(host, vehicle, texture) {
  let root = vehicle.model.root,
    half = vehicle.model.half,
    roofY = half.y * 2,
    garlandY = half.y * 1.05,
    vec = (x, y, z) => new Vector3(x, y, z),
    group = new Group();
  group.add(makeGarland(vec(-half.x * 0.92, garlandY, half.z * 0.98), vec(half.x * 0.92, garlandY, half.z * 0.98), 0.16, 34, 0.045)), group.add(makeGarland(vec(-half.x * 0.8, garlandY + 0.08, half.z * 0.97), vec(half.x * 0.8, garlandY + 0.08, half.z * 0.97), 0.3, 34, 0.04));
  for (let side of [-1, 1]) group.add(makeGarland(vec(side * half.x * 1.01, garlandY + 0.05, half.z * 0.9), vec(side * half.x * 1.01, garlandY + 0.05, -half.z * 0.9), 0.32, 60, 0.04));
  let width = half.x * 1.9,
    height = width * 0.5,
    banner = new Mesh(cachedMaterial(`roofFlex${width.toFixed(2)}`, () => new PlaneGeometry(width, height)), new MeshStandardMaterial({
      map: texture,
      roughness: 0.7,
      side: 2
    }));
  banner.position.set(0, roofY + 0.12 + height / 2, half.z * 0.05), group.add(banner);
  for (let side of [-1, 1]) {
    let pole = new Mesh(cachedMaterial(`roofPole`, () => new CylinderGeometry(0.018, 0.018, 1, 5)), MATERIALS.bamboo);
    pole.scale.y = height + 0.16, pole.position.set(side * width / 2, roofY + (height + 0.16) / 2, half.z * 0.05 - 0.01), group.add(pole);
  }
  let balloons = new InstancedMesh(cachedMaterial(`balloon`, () => new SphereGeometry(0.13, 10, 8).scale(1, 1.15, 1)), new MeshStandardMaterial({
      metalness: 0.6,
      roughness: 0.25
    }), 10),
    matrix = new Matrix4(),
    colour = new Color(),
    palette = [16732058, 16765770, 14212324, 4892927, 16726843];
  for (let index = 0; index < 10; index++) {
    let side = index < 5 ? -1 : 1,
      slot = index % 5,
      angle = slot * 1.3;
    matrix.makeTranslation(side * half.x * 0.95 + Math.cos(angle) * 0.14, garlandY + 0.55 + slot % 3 * 0.17, half.z * 0.9 + Math.sin(angle) * 0.14), balloons.setMatrixAt(index, matrix), balloons.setColorAt(index, colour.setHex(palette[index % palette.length]));
  }
  return group.add(balloons), group.traverse(object => {
    object.isMesh && (object.castShadow = !0);
  }), host.add(group, root), vehicle.lights = !0, group;
}
/** A warm lamp that follows a moving point and re-registers itself with the renderer's lamp list (the deployed `by`). */
var MovingLamp = class {
  st;
  lamp;
  t = 0;
  constructor(host, radius = 7) {
    this.st = host, this.lamp = {
      x: 0,
      y: 0,
      z: 0,
      c: new Color(1, 0.82, 0.58),
      r: radius
    }, this.join(), host.onEnd(() => this.leave());
  }
  list() {
    return this.st.g.r.lampList;
  }
  join() {
    let lamps = this.list();
    lamps && !lamps.includes(this.lamp) && lamps.push(this.lamp);
  }
  leave() {
    let lamps = this.list(),
      index = lamps ? lamps.indexOf(this.lamp) : -1;
    index >= 0 && lamps.splice(index, 1);
  }
  update(dt, x, y, z) {
    this.lamp.x = x, this.lamp.y = y, this.lamp.z = z, (this.t -= dt) < 0 && (this.t = 1, this.join());
  }
};
/** The decorated push-cart float: poles, a cone roof, garlands, a flower spiral, a brass pot and 64 bulbs (the deployed `xy`). */
var PushCart = class {
  group = new Group();
  bulbs;
  cols = [new Color(3, 0.5, 0.4), new Color(0.4, 2.6, 0.6), new Color(0.5, 0.8, 3.2), new Color(3, 2.2, 0.4)];
  c = new Color();
  constructor(host, model) {
    let cart = model(`push_cart`);
    cart && (cart.rotation.y = -Math.PI / 2, this.group.add(cart));
    let inset = 0.45,
      depth = 0.85,
      roofY = 2.6;
    for (let [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      let pole = new Mesh(cachedMaterial(`floatPole`, () => new CylinderGeometry(0.03, 0.03, 1.75, 6)), MATERIALS.bamboo);
      pole.position.set(x * inset, 1.725, z * depth), this.group.add(pole);
    }
    let roof = new Mesh(cachedMaterial(`floatRoof`, () => new ConeGeometry(1.25, 0.6, 4, 1, !0).rotateY(Math.PI / 4)), new MeshStandardMaterial({
      color: 12589100,
      roughness: 0.6,
      side: 2
    }));
    roof.position.y = 2.85, roof.scale.set(0.68, 1, 1.08), this.group.add(roof);
    let vec = (x, y, z) => new Vector3(x, y, z);
    for (let [from, to] of [[vec(-0.45, 2.5500000000000003, -0.85), vec(inset, 2.5500000000000003, -0.85)], [vec(-0.45, 2.5500000000000003, depth), vec(inset, 2.5500000000000003, depth)], [vec(-0.45, 2.5500000000000003, -0.85), vec(-0.45, 2.5500000000000003, depth)], [vec(inset, 2.5500000000000003, -0.85), vec(inset, 2.5500000000000003, depth)]]) this.group.add(makeGarland(from, to, 0.3, 30, 0.04));
    let spiral = new Mesh(buildRibbon(60, 0.06, (t, point) => {
      let angle = t * Math.PI * 14,
        radius = 0.42 * (1 - t * 0.8);
      point.set(Math.cos(angle) * radius, 1 + t * 0.45, Math.sin(angle) * radius);
    }, 1), MATERIALS.flower);
    this.group.add(spiral);
    let pot = model(`brass_pot_a`);
    pot && (pot.position.y = 1.42, pot.scale.setScalar(0.8), this.group.add(pot)), this.bulbs = new InstancedMesh(cachedMaterial(`bulb`, () => new SphereGeometry(0.025, 6, 4)), new MeshBasicMaterial({
      color: 16777215
    }), 64);
    let matrix = new Matrix4();
    for (let index = 0; index < 64; index++) {
      let side = index / 16 | 0,
        along = index % 16 / 15,
        corners = [vec(-0.45, roofY, -0.85), vec(inset, roofY, -0.85), vec(inset, roofY, depth), vec(-0.45, roofY, depth)],
        point = new Vector3().lerpVectors(corners[side], corners[(side + 1) % 4], along).addScaledVector(new Vector3(0, 1, 0), -0.12 * Math.sin(along * Math.PI));
      this.bulbs.setMatrixAt(index, matrix.makeTranslation(point.x, point.y, point.z)), this.bulbs.setColorAt(index, this.cols[index % 4]);
    }
    this.group.add(this.bulbs), this.group.traverse(object => {
      object.isMesh && object !== this.bulbs && (object.castShadow = !0);
    }), host.add(this.group);
  }
  update(x, y, z, yaw, time) {
    this.group.position.set(x, y, z), this.group.rotation.y = yaw;
    let offset = (Math.floor(time * 2) % 12 + 12) % 12 || 0;
    for (let index = 0; index < 64; index++) this.bulbs.setColorAt(index, this.c.copy(this.cols[(index + offset) % 4]).multiplyScalar((index + offset) % 3 == 0 ? 0.25 : 1));
    this.bulbs.instanceColor && (this.bulbs.instanceColor.needsUpdate = !0);
  }
  handle(steer, out) {
    return this.group.localToWorld(out.set(Math.sign(steer) * 0.38, 0.9 - (1 - Math.abs(steer)) * 0.04, -1.5 + (1 - Math.abs(steer)) * 0.5));
  }
};

/** The Kannada UI font stack (the deployed `Sy`). */
const FONT_KANNADA = `"Noto Sans Kannada", "Kannada Sangam MN", "Kannada MN", "Tunga", sans-serif`;
/** The display font stack (the deployed `Cy`). */
const FONT_DISPLAY = `"Big Shoulders Display", Impact, "Arial Black", sans-serif`;
/** Fills an 8-point starburst (the deployed `wy`). */
function starBurst(context, x, y, radius) {
  context.beginPath();
  for (let index = 0; index < 8; index++) {
    let angle = index / 8 * Math.PI * 2,
      r = index % 2 ? radius * 0.22 : radius;
    context.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
  }
  context.closePath(), context.fill();
}
/** Paints a cartoon face (the deployed `Ty`). */
function paintFace(context, x, y, radius, face) {
  context.fillStyle = face.skin, context.beginPath(), context.ellipse(x - radius * 0.78, y + radius * 0.05, radius * 0.14, radius * 0.22, 0, 0, Math.PI * 2), context.fill(), context.beginPath(), context.ellipse(x + radius * 0.78, y + radius * 0.05, radius * 0.14, radius * 0.22, 0, 0, Math.PI * 2), context.fill();
  let head = context.createRadialGradient(x - radius * 0.3, y - radius * 0.35, radius * 0.1, x, y, radius * 1.05);
  if (head.addColorStop(0, `#d79a6a`), head.addColorStop(0.55, face.skin), head.addColorStop(1, `#6b3a1e`), context.fillStyle = head, context.beginPath(), context.ellipse(x, y, radius * 0.78, radius, 0, 0, Math.PI * 2), context.fill(), context.fillStyle = `#121014`, context.beginPath(), context.moveTo(x - radius * 0.8, y - radius * 0.05), context.bezierCurveTo(x - radius * 0.95, y - radius * (1.1 + (face.hair ?? 0.25)), x + radius * 0.3, y - radius * (1.45 + (face.hair ?? 0.25)), x + radius * 0.82, y - radius * 0.55), context.lineTo(x + radius * 0.8, y - radius * 0.05), context.bezierCurveTo(x + radius * 0.7, y - radius * 0.55, x + radius * 0.2, y - radius * 0.62, x - radius * 0.1, y - radius * 0.7), context.bezierCurveTo(x - radius * 0.5, y - radius * 0.6, x - radius * 0.72, y - radius * 0.4, x - radius * 0.8, y - radius * 0.05), context.fill(), face.beard && (context.fillStyle = `rgba(20,16,20,0.75)`, context.beginPath(), context.ellipse(x, y + radius * 0.55, radius * 0.62, radius * 0.45, 0, 0, Math.PI), context.fill()), face.shades) {
    let lens = context.createLinearGradient(0, y - radius * 0.3, 0, y + radius * 0.05);
    lens.addColorStop(0, `#2a2f3a`), lens.addColorStop(1, `#050608`), context.fillStyle = lens, context.strokeStyle = `#c9a23a`, context.lineWidth = Math.max(1, radius * 0.04);
    for (let side of [-1, 1]) context.beginPath(), context.ellipse(x + side * radius * 0.33, y - radius * 0.14, radius * 0.3, radius * 0.2, side * 0.12, 0, Math.PI * 2), context.fill(), context.stroke();
    context.beginPath(), context.moveTo(x - radius * 0.06, y - radius * 0.2), context.lineTo(x + radius * 0.06, y - radius * 0.2), context.stroke(), context.fillStyle = `rgba(255,255,255,0.85)`;
    for (let side of [-1, 1]) context.beginPath(), context.ellipse(x + side * radius * 0.33 - radius * 0.12, y - radius * 0.22, radius * 0.07, radius * 0.035, -0.5, 0, Math.PI * 2), context.fill();
  } else {
    context.fillStyle = `#fff`;
    for (let side of [-1, 1]) context.beginPath(), context.ellipse(x + side * radius * 0.3, y - radius * 0.15, radius * 0.13, radius * 0.08, 0, 0, Math.PI * 2), context.fill();
    context.fillStyle = `#1a1010`;
    for (let side of [-1, 1]) context.beginPath(), context.arc(x + side * radius * 0.3, y - radius * 0.15, radius * 0.06, 0, Math.PI * 2), context.fill();
    context.strokeStyle = `#1a1010`, context.lineWidth = Math.max(1, radius * 0.05);
    for (let side of [-1, 1]) context.beginPath(), context.moveTo(x + side * radius * 0.15, y - radius * 0.32), context.lineTo(x + side * radius * 0.45, y - radius * 0.34), context.stroke();
  }
  context.strokeStyle = `rgba(90,40,20,0.6)`, context.lineWidth = Math.max(1, radius * 0.04), context.beginPath(), context.moveTo(x, y - radius * 0.05), context.quadraticCurveTo(x + radius * 0.1, y + radius * 0.18, x - radius * 0.04, y + radius * 0.2), context.stroke(), context.fillStyle = `#5a1616`, context.beginPath(), context.moveTo(x - radius * 0.32, y + radius * 0.4), context.quadraticCurveTo(x, y + radius * 0.78, x + radius * 0.32, y + radius * 0.4), context.closePath(), context.fill(), context.fillStyle = `#fbf8f0`, context.beginPath(), context.moveTo(x - radius * 0.28, y + radius * 0.42), context.quadraticCurveTo(x, y + radius * 0.56, x + radius * 0.28, y + radius * 0.42), context.closePath(), context.fill(), face.tache !== !1 && (context.fillStyle = `#0e0c10`, context.beginPath(), context.moveTo(x - radius * 0.42, y + radius * 0.4), context.quadraticCurveTo(x - radius * 0.2, y + radius * 0.2, x, y + radius * 0.3), context.quadraticCurveTo(x + radius * 0.2, y + radius * 0.2, x + radius * 0.42, y + radius * 0.4), context.quadraticCurveTo(x, y + radius * 0.36, x - radius * 0.42, y + radius * 0.4), context.fill());
}
/** Fills sparkle rings (the deployed `Ey`). */
function paintSparkles(context, points, radius) {
  for (let [x, y] of points) {
    let glow = context.createRadialGradient(x - radius * 0.3, y - radius * 0.3, radius * 0.1, x, y, radius);
    glow.addColorStop(0, `#ffd34a`), glow.addColorStop(0.6, `#ff9a12`), glow.addColorStop(1, `#c55a06`), context.fillStyle = glow, context.beginPath(), context.arc(x, y, radius, 0, Math.PI * 2), context.fill();
  }
}
/** Draws the tilted outlined banner text (the deployed `Dy`). */
function paintBannerText(context, text, x, y, size, font, shadow) {
  context.font = `${font}`, context.textAlign = `center`, context.textBaseline = `middle`, context.fillStyle = `#4a0a12`;
  for (let offset = shadow; offset > 0; offset--) context.fillText(text, x + offset * 0.6, y + offset);
  context.lineWidth = size * 0.12, context.strokeStyle = `#3a0610`, context.lineJoin = `round`, context.strokeText(text, x, y);
  let sheen = context.createLinearGradient(0, y - size * 0.5, 0, y + size * 0.5);
  sheen.addColorStop(0, `#fff6c0`), sheen.addColorStop(0.45, `#ffd04a`), sheen.addColorStop(0.55, `#e09a18`), sheen.addColorStop(1, `#ffe27a`), context.fillStyle = sheen, context.fillText(text, x, y);
}

/** The cached birthday-banner canvas texture (the deployed `Oy`). */
var birthdayBannerCache = null;
/** Paints the 1024x512 "Happy Birthday" flex banner and caches it as a `CanvasTexture` (the deployed `ky`). */
function makeBirthdayBanner() {
  if (birthdayBannerCache) return birthdayBannerCache;
  let width = 1024,
    canvas = document.createElement(`canvas`);
  canvas.width = width, canvas.height = 512;
  let context = canvas.getContext(`2d`),
    backdrop = context.createRadialGradient(270, 230, 30, 380, 260, 700);
  backdrop.addColorStop(0, `#ffe9a8`), backdrop.addColorStop(0.12, `#ff7ac0`), backdrop.addColorStop(0.45, `#a0148c`), backdrop.addColorStop(1, `#2a0a5c`), context.fillStyle = backdrop, context.fillRect(0, 0, width, 512), context.save(), context.translate(270, 230);
  for (let ray = 0; ray < 28; ray++) context.rotate(Math.PI * 2 / 28), context.fillStyle = ray % 2 ? `rgba(255,220,120,0.16)` : `rgba(255,255,255,0.05)`, context.beginPath(), context.moveTo(0, 0), context.lineTo(900, -55), context.lineTo(900, 55), context.fill();
  context.restore(), context.fillStyle = `rgba(255,255,255,0.9)`;
  for (let star = 0; star < 40; star++) starBurst(context, star * 397 % width, star * 211 % 420, 3 + star % 5 * 2);
  let shirt = context.createLinearGradient(75, 0, 455, 0);
  shirt.addColorStop(0, `#cfd3da`), shirt.addColorStop(0.4, `#ffffff`), shirt.addColorStop(1, `#bfc4cc`), context.fillStyle = shirt, context.beginPath(), context.moveTo(65, 470), context.quadraticCurveTo(75, 330, 205, 315), context.lineTo(325, 315), context.quadraticCurveTo(455, 330, 465, 470), context.closePath(), context.fill(), context.fillStyle = `#9a5a33`, context.beginPath(), context.moveTo(220, 290), context.lineTo(310, 290), context.lineTo(295, 355), context.lineTo(265, 380), context.lineTo(235, 355), context.closePath(), context.fill(), context.strokeStyle = `#e8c04a`, context.lineWidth = 6, context.beginPath(), context.moveTo(225, 320), context.quadraticCurveTo(265, 395, 305, 320), context.stroke(), paintFace(context, 265, 210, 105, {
    skin: `#a5653c`,
    shades: !0,
    hair: 0.3
  });
  let outer = [];
  for (let index = 0; index <= 26; index++) {
    let t = index / 26,
      angle = Math.PI * (0.05 + 0.9 * t);
    outer.push([265 - Math.cos(angle) * 120, 312 + Math.sin(angle) * 120]);
  }
  paintSparkles(context, outer, 15);
  let inner = [];
  for (let index = 0; index <= 20; index++) {
    let t = index / 20,
      angle = Math.PI * (0.12 + 0.76 * t);
    inner.push([265 - Math.cos(angle) * 92, 318 + Math.sin(angle) * 88]);
  }
  paintSparkles(context, inner, 12), context.textAlign = `center`, context.textBaseline = `middle`, context.font = `700 42px ${FONT_KANNADA}`, context.lineWidth = 7, context.strokeStyle = `#3a0636`, context.lineJoin = `round`, context.strokeText(`ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು`, 745, 52), context.fillStyle = `#ffe14a`, context.fillText(`ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು`, 745, 52), context.save(), context.translate(745, 128), context.transform(1, 0, -0.18, 1, 0, 0), context.font = `900 76px ${FONT_DISPLAY}`, context.lineWidth = 10, context.strokeStyle = `#b0102a`, context.strokeText(`HAPPY BIRTHDAY`, 0, 0), context.fillStyle = `#ffffff`, context.fillText(`HAPPY BIRTHDAY`, 0, 0), context.restore(), paintBannerText(context, `SEENU ANNA`, 745, 228, 118, `900 118px ${FONT_DISPLAY}`, 9), context.fillStyle = `#d0102c`, context.beginPath(), context.moveTo(560, 300), context.lineTo(930, 300), context.lineTo(912, 322), context.lineTo(930, 344), context.lineTo(560, 344), context.lineTo(578, 322), context.closePath(), context.fill(), context.font = `800 30px ${FONT_DISPLAY}`, context.fillStyle = `#fff`, context.fillText(`5th BLOCK-ina BOSS  ·  NAMMA PRIDE`, 745, 323), context.font = `600 22px ${FONT_KANNADA}`, context.fillStyle = `#ffe9b0`, context.fillText(`ನೂರು ವರ್ಷ ಸುಖವಾಗಿ ಬಾಳಿ`, 745, 372), context.fillStyle = `rgba(20,4,40,0.88)`, context.fillRect(0, 404, width, 108), context.font = `700 16px ${FONT_KANNADA}`, context.fillStyle = `#ffd34a`, context.textAlign = `left`, context.fillText(`ಶುಭ ಹಾರೈಕೆ`, 18, 428), context.font = `800 17px ${FONT_DISPLAY}`, context.fillStyle = `#fff`, context.fillText(`5th BLOCK BOYS`, 18, 452);
  let crew = [`MACHA`, `KITTY`, `BABU`, `CHINNI`, `PAPPU`, `MANJU`, `GUNDU`, `DEVU`],
    skins = [`#9a5a33`, `#b87348`, `#7d4527`, `#a8683f`];
  return context.textAlign = `center`, crew.forEach((name, index) => {
    let x = 205 + index * 102;
    context.fillStyle = `#ffd34a`, context.beginPath(), context.arc(x, 446, 31, 0, Math.PI * 2), context.fill(), context.save(), context.beginPath(), context.arc(x, 446, 28, 0, Math.PI * 2), context.clip(), context.fillStyle = index % 2 ? `#3a1a6a` : `#6a1a5a`, context.fillRect(x - 30, 416, 60, 60), paintFace(context, x, 450, 20, {
      skin: skins[index % 4],
      shades: index % 3 == 0,
      hair: 0.1 + index % 3 * 0.1,
      tache: index % 4 != 2,
      beard: index % 4 == 1
    }), context.restore(), context.font = `800 14px ${FONT_DISPLAY}`, context.fillStyle = `#fff`, context.fillText(name, x, 492);
  }), context.font = `600 11px sans-serif`, context.fillStyle = `rgba(255,255,255,0.6)`, context.textAlign = `right`, context.fillText(`Design: Sakkath Flex Works`, 1014, 505), birthdayBannerCache = new CanvasTexture(canvas), birthdayBannerCache.colorSpace = SRGBColorSpace, birthdayBannerCache.anisotropy = 4, birthdayBannerCache;
}

/** The memoised birthday-seal canvas texture (the deployed `Ay`/`jy`: a pink ring, the greeting and six green dots). */
var birthdaySealCache = null;

function makeBirthdaySeal() {
  if (birthdaySealCache) return birthdaySealCache;
  let canvas = document.createElement(`canvas`);
  canvas.width = canvas.height = 256;
  let context = canvas.getContext(`2d`);
  context.fillStyle = `#fff7ec`, context.fillRect(0, 0, 256, 256), context.strokeStyle = `#ff8fb8`, context.lineWidth = 8, context.beginPath(), context.arc(128, 128, 112, 0, Math.PI * 2), context.stroke(), context.fillStyle = `#e0306a`, context.textAlign = `center`, context.textBaseline = `middle`, context.font = `italic 700 30px Georgia, serif`, context.fillText(`Happy Birthday`, 128, 96), context.font = `italic 800 36px Georgia, serif`, context.fillText(`Seenu Anna`, 128, 146), context.fillStyle = `#37a845`;
  for (let index = 0; index < 6; index++) {
    let angle = index / 6 * Math.PI * 2;
    context.beginPath(), context.arc(128 + Math.cos(angle) * 92, 128 + Math.sin(angle) * 92, 6, 0, Math.PI * 2), context.fill();
  }
  return birthdaySealCache = new CanvasTexture(canvas), birthdaySealCache.colorSpace = SRGBColorSpace, birthdaySealCache;
}

/**
 * A live set-piece for the event director (the deployed `My`): every npc/prop/vehicle it spawns is tracked in `undo`
 * and torn down by `end`, with `at`/`life`/`t`/`hold` driving the director's lifetime and `near` its cull radius.
 */
var EventStage = class {
  g;
  at;
  life;
  t = 0;
  hold = !1;
  undo = [];
  constructor(game, at, life) {
    this.g = game, this.at = at, this.life = life;
  }
  npc(spec, x, z, ry = 0) {
    let actor = new Pedestrian(this.g, spec, new Vector3(x, 0.2, z), ry);
    return this.undo.push(() => actor.dispose()), actor;
  }
  prop(model, x, z, ry = 0, y = 0.15) {
    try {
      let object = library8(model);
      return object.position.set(x, y, z), object.rotation.y = ry, this.add(object);
    } catch {
      return null;
    }
  }
  add(object, parent = this.g.r.scene) {
    return parent.add(object), this.undo.push(() => object.removeFromParent()), object;
  }
  vehicle(kind, x, z, ry) {
    let spawned = this.g.spawnVehicle(kind, new Vector3(x, 0, z), ry, 3);
    return this.undo.push(() => {
      this.g.vehicles.has(spawned) && this.g.ride !== spawned && this.g.removeVehicle(spawned);
    }), spawned;
  }
  onEnd(callback) {
    this.undo.push(callback);
  }
  end() {
    for (let callback of this.undo.reverse()) try {
      callback();
    } catch {}
    this.undo = [];
  }
  near(radius) {
    return np(this.g.playerPos, this.at) < radius;
  }
};

/** The nearest accepted long road edge to a picked near-spot, 12 m inside it (the deployed `Ny`). */
function eventRoadSpot(game, min, max, minRank, maxRank, minSpan = 30) {
  let spot = pp(game, min, max),
    hit = nearestRoadEdgeWhere(spot.x, spot.z, (edge) => edge.rank >= minRank && edge.rank <= maxRank && Math.hypot(roadNodeById(edge.a).x - roadNodeById(edge.b).x, roadNodeById(edge.a).z - roadNodeById(edge.b).z) > minSpan);
  if (!hit || hit.d > 40) return null;
  let a = roadNodeById(hit.e.a),
    len = Math.hypot(roadNodeById(hit.e.b).x - a.x, roadNodeById(hit.e.b).z - a.z),
    along = Math.max(12, Math.min(len - 12, hit.t));
  return {
    x: a.x + hit.dx * along,
    z: a.z + hit.dz * along,
    dx: hit.dx,
    dz: hit.dz,
    edge: hit.e,
    len,
    t: along
  };
}

/** A ticker that makes the stage speak a fresh line every `cooldown` s while the player is near (the deployed `Py`). */
function proximityChatter(stage, radius, cooldown, pickLines) {
  let left = 2;
  return (dt) => {
    if (stage.near(radius) && (left -= dt) <= 0) {
      left = cooldown;
      let [speaker, line] = pickLines();
      stage.g.hud.say(speaker, line, 2600);
    }
  };
}

/** The club-model aliases applied to the stocking-cast pedestrian specs (the deployed `Fy`). */
var PED_MODEL_ALIASES = {
  ped_student_m: `ped_club_m2`,
  ped_techie: `ped_club_m1`,
  ped_delivery: `ped_club_m1`,
  ped_student_f: `ped_club_f1`,
  ped_office_f: `ped_club_f1`
};

/** Apply the club-model alias to a pedestrian spec (the deployed `Iy`). */
var applyPedAlias = (spec) => ({
  ...spec,
  model: PED_MODEL_ALIASES[spec.model] ?? spec.model
});

/** A random pedestrian spec with its club-model alias applied (the deployed `Ly`). */
var clubPedestrian = (seed) => applyPedAlias(randomPedestrian(seed));

/** The wide pedestrian-model list (the deployed `Ry`). */
var PED_MODELS = [`ped_student_m`, `ped_techie`, `ped_labourer`, `ped_mechanic`, `ped_office_m`, `ped_auto`, `ped_jogger`, `ped_vendor`];

/** The narrow loiter-model list (the deployed `zy`). */
var LOITER_MODELS = [`ped_labourer`, `ped_vendor`, `ped_labourer`, `ped_mechanic`];

/** A loitering pedestrian spec from the narrow list (the deployed `By`). */
var stallPedestrian = (index) => ({
  model: LOITER_MODELS[index % LOITER_MODELS.length],
  height: 1.6 + index * 3 % 5 * 0.03
});

/** A seeded pedestrian spec from the wide list, aliased (the deployed `Vy`). */
var crowdPedestrian = (index, variant = 0) => applyPedAlias({
  model: PED_MODELS[(index * 5 + variant * 3) % PED_MODELS.length],
  height: 1.62 + (index * 7 + variant) % 5 * 0.035
});

/**
 * Spawn a `Procession` along the longer of the two road paths from a spot (the deployed `Hy`): pick a random side,
 * build the road path on it, and if less than 60% of the ahead budget remains in front of the spot, build the other
 * side too and keep whichever leaves more path ahead; then run in a lane `min(3, roadWidth / 4)`.
 */
function laneProcession(game, spot, makeMembers, options, aheadBudget = 240, behindBudget = 45) {
  let side = Math.random() < 0.5 ? 1 : -1,
    route = buildRoadPath({
      x: spot.x,
      z: spot.z,
      dx: spot.dx * side,
      dz: spot.dz * side,
      edge: spot.edge
    }, aheadBudget, behindBudget);
  if (route.path.len - route.s0 < aheadBudget * 0.6) {
    let flip = buildRoadPath({
      x: spot.x,
      z: spot.z,
      dx: -spot.dx * side,
      dz: -spot.dz * side,
      edge: spot.edge
    }, aheadBudget, behindBudget);
    flip.path.len - flip.s0 > route.path.len - route.s0 && (route = flip, side = -side);
  }
  let {
      path,
      s0
    } = route,
    lane = Math.min(3, path.width / 4);
  return new Procession(game, path, s0, makeMembers(lane), {
    ...options,
    lane
  });
}

/** A dt-driven deferred-task queue: `later(seconds, fn)` schedules, `tick(dt)` fires what is due (the deployed `Uy`). */
function deferredQueue() {
  let tasks = [];
  return {
    later(seconds, fn) {
      tasks.push({
        t: seconds,
        f: fn
      });
    },
    tick(dt) {
      for (let index = tasks.length - 1; index >= 0; index--) if ((tasks[index].t -= dt) <= 0) {
        let fn = tasks[index].f;
        tasks.splice(index, 1), fn();
      }
    }
  };
}

/** The event-music clip set for the procession/rally scenes (the deployed `Wy`). */
var PROCESSION_MUSIC = `procession-tamte|rally-tamte|rally-dhol`;

/** The renderer's lamp level, clamped to 0..1 (the deployed `Gy`). */
var lampLevel = (game) => Math.min(1, Math.max(0, game.r.lamps ?? 0));

/** The firecracker confetti colours (the deployed `Ky`). */
var CRACKER_COLOURS = [16765770, 15263984, 16736168, 4579450, 4892927, 16747039];

/** The shared firecracker muzzle position/direction scratch (the deployed `vector8`/`vector9`). */
var crackerPos = new Vector3(),
  crackerDir = new Vector3();

/** Fire one member's cracker: act `fire`, burst confetti at the muzzle, cue and puff smoke (the deployed `Yy`). */
function burstCracker(procession, member, confetti) {
  member.free || (procession.act(member, `fire`, 0.7), procession.muzzle(member, crackerPos, crackerDir), confetti.burst(crackerPos, crackerDir, 170, 8.5, 0.32, member.y, CRACKER_COLOURS), audio.play(`firecracker`, {
    pos: crackerPos,
    vol: 0.45,
    pitch: 1.7
  }), Vehicle.fx?.puff(`smoke`, crackerPos.x, crackerPos.y, crackerPos.z, crackerDir.x, crackerDir.y, crackerDir.z, 3));
}

/** Light a cracker chain across the lane at `at` / `at + 0.4` (the deployed `Xy`). */
function crackerLine(procession, fireworks, at) {
  let a = procession.place(at, -2.3, {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    }),
    b = procession.place(at + 0.4, 2.3, {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    }),
    y = procession.members[0]?.y ?? 0;
  fireworks.saravedi(new Vector3(a.x, y, a.z), new Vector3(b.x, y, b.z));
}

/** Scatter `count` pinned film/clap extras along the parade, `first` in and `stride` apart (the deployed `Zy`). */
function filmExtras(stage, procession, count, first = 14, stride = 13) {
  let members = [],
    point = {
      x: 0,
      z: 0,
      dx: 0,
      dz: 1
    };
  for (let index = 0; index < count; index++) {
    let side = index % 2 ? 1 : -1,
      at = procession.path.at(procession.s + first + index * stride, point),
      offset = side * (procession.path.width / 2 + 1.2),
      spot = rp(at.x + at.dz * offset, at.z - at.dx * offset, 0.9);
    np(spot, at) > procession.path.width / 2 + 5 || boxAt(spot.x, spot.z, 0.3) || members.push({
      spec: clubPedestrian(400 + index * 31 + Math.floor(Math.random() * 50)),
      role: index % 3 == 2 ? `clap` : `film`,
      u: 0,
      v: 0,
      pin: {
        x: spot.x,
        z: spot.z
      }
    });
  }
  return members;
}

/** The memoised `MUNNADE` rally-banner canvas (the deployed `Qy`). */
var rallyBanner = (() => {
  let cached = null;
  return () => {
    if (cached) return cached;
    let canvas = document.createElement(`canvas`);
    canvas.width = 256, canvas.height = 160;
    let context = canvas.getContext(`2d`);
    return context.fillStyle = `#6b2fa3`, context.fillRect(0, 0, 256, 80), context.fillStyle = `#16a6a0`, context.fillRect(0, 80, 256, 80), context.fillStyle = `#fff`, context.font = `900 40px "Big Shoulders Display", Impact, sans-serif`, context.textAlign = `center`, context.fillText(`MUNNADE`, 128, 95), context.beginPath(), context.moveTo(128, 18), context.lineTo(150, 50), context.lineTo(106, 50), context.fill(), cached = new CanvasTexture(canvas), cached.colorSpace = SRGBColorSpace, cached;
  };
})();

/**
 * The birthday-cake SUV event scene (the deployed `$y`): pick the road spot, build the lane procession at bpm 138,
 * place the SUV on its lane, put the cake on its nose and switch it on, then cast the band/dance/film/dance crowd
 * around it, arm the sparkle/cracker props and the nine-entry scene schedule, and return the `{ tick, action }` API.
 * NOTE the deployed's `n = e.g` alias is INLINED as `stage.g`, and its 2nd argument (the game) is only read by the
 * `action().act` closure (`learnChance`).
 */
function birthdayScene(stage, game) {
  let spot = eventRoadSpot(stage.g, 35, 80, 2, 3, 26) ?? eventRoadSpot(stage.g, 35, 80, 1, 3, 26);
  if (!spot) return null;
  stage.life = 140;
  let vehicle = null,
    anna = null,
    note = new Vector3(),
    point = {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    },
    procession = laneProcession(stage, spot, () => [], {
      pace: 0,
      move: [1, 1],
      stop: [1, 1],
      bpm: 138
    }, 60, 20),
    here = procession.path.at(procession.s, point),
    normalX = here.dz,
    normalZ = -here.dx,
    lateral = procession.path.width / 2 - 1.15,
    yaw = Math.atan2(here.dx, here.dz),
    x = here.x + normalX * lateral,
    z = here.z + normalZ * lateral;
  stage.at = {
    x,
    z
  }, vehicle = stage.vehicle(G([`suv`, `sedan`]), x, z, yaw), vehicle.controls = {
    throttle: 0,
    brake: 1,
    steer: 0,
    handbrake: !0
  }, vehicle.lights = !0;
  let sinYaw = Math.sin(yaw),
    cosYaw = Math.cos(yaw),
    nose = vehicle.model.half.z - 0.62,
    cakeX = x + sinYaw * nose,
    cakeZ = z + cosYaw * nose;
  vehicle.model.root.updateMatrixWorld(!0);
  let cakeHit = new Raycaster(new Vector3(cakeX, 5, cakeZ), new Vector3(0, -1, 0), 0, 6).intersectObject(vehicle.model.root, !0)[0],
    cakeY = cakeHit ? cakeHit.point.y : vehicle.position.y + vehicle.model.half.y * 1.2,
    cake = makeCake(makeBirthdaySeal());
  cake.scale.setScalar(1.3), cake.position.set(cakeX, cakeY, cakeZ), stage.add(cake), vehicle.model.root.attach(cake), note.set(cakeX, cakeY + 0.16, cakeZ);
  let ring = {
      x: cakeX + sinYaw * 1.05,
      z: cakeZ + cosYaw * 1.05
    },
    centre = {
      x: cakeX,
      z: cakeZ
    },
    ringPoint = (index, count, radius) => {
      let angle = -1.3 + 2.6 * index / Math.max(1, count - 1);
      return {
        x: ring.x + (sinYaw * Math.cos(angle) + normalX * Math.sin(angle)) * radius,
        z: ring.z + (cosYaw * Math.cos(angle) + normalZ * Math.sin(angle)) * radius
      };
    };
  anna = procession.join({
    spec: {
      model: `ped_office_m`,
      height: 1.72
    },
    role: `anna`,
    u: 0,
    v: 0,
    garland: 3,
    shades: !0,
    pin: ring,
    faceTo: centre
  });
  let clapper = procession.join({
      spec: crowdPedestrian(6, 9),
      role: `clap`,
      u: 0,
      v: 0,
      garland: 1,
      pin: {
        x: ring.x + normalX * 0.75 + sinYaw * 0.15,
        z: ring.z + normalZ * 0.75 + cosYaw * 0.15
      },
      faceTo: centre
    }),
    sideRoles = [`film`, `cheer`, `film`, `clap`, `film`, `cheer`, `film`];
  sideRoles.forEach((role, index) => procession.join({
    spec: crowdPedestrian(index, 13),
    role,
    u: 0,
    v: 0,
    garland: +(index === 3),
    pin: ringPoint(index, sideRoles.length, 1.6 + index % 2 * 0.55),
    faceTo: centre
  }));
  let pinPoint = (angle, radius) => ({
      x: ring.x + (sinYaw * Math.cos(angle) + normalX * Math.sin(angle)) * radius,
      z: ring.z + (cosYaw * Math.cos(angle) + normalZ * Math.sin(angle)) * radius
    }),
    cannons = [procession.join({
      spec: crowdPedestrian(3, 8),
      role: `cannon`,
      u: 0,
      v: 0,
      pin: pinPoint(-0.75, 3.1),
      faceTo: centre
    }), procession.join({
      spec: crowdPedestrian(4, 8),
      role: `cannon`,
      u: 0,
      v: 0,
      pin: pinPoint(0.75, 3.1),
      faceTo: centre
    })];
  for (let index = 0; index < 6; index++) {
    let across = -2.6 + index * 1.05,
      back = -3.8 - index % 2 * 0.9;
    procession.join({
      spec: stallPedestrian(index),
      role: `tamate`,
      u: 0,
      v: 0,
      pin: {
        x: ring.x + sinYaw * across + normalX * back,
        z: ring.z + cosYaw * across + normalZ * back
      },
      faceTo: ring
    });
  }
  [[`teenmaar`, `flail`], [`lungi`, `point`], [`shimmy`, `jump`]].forEach((styles, index) => procession.join({
    spec: crowdPedestrian(index, 3),
    role: `dance`,
    styles,
    u: 0,
    v: 0,
    pin: {
      x: ring.x + sinYaw * (1.2 + index * 1.1) + normalX * -2.4,
      z: ring.z + cosYaw * (1.2 + index * 1.1) + normalZ * -2.4
    },
    faceTo: ring
  }));
  for (let member of filmExtras(stage, procession, 3, -14, 14)) procession.join(member);
  let sparkle = new Mesh(new SphereGeometry(0.05, 8, 6), new MeshStandardMaterial({
    color: 16774378,
    roughness: 0.5
  }));
  sparkle.scale.set(1, 0.7, 0.35), sparkle.visible = !1;
  let confetti = new Confetti(stage),
    fireworks = new Fireworks(stage, confetti),
    film = procession.members.filter((member) => member.role === `film`),
    queue = deferredQueue(),
    headPos = new Vector3(),
    sparkT = 0,
    sayT = 0,
    nearBy = (radius) => stage.near(radius),
    cue = () => {
      for (let member of procession.members) member.role !== `tamate` && member.role !== `anna` && member.role !== `cannon` && procession.act(member, `cheerjump`, 1.8);
      cannons.forEach((member, index) => queue.later(0.1 + index * 0.25, () => burstCracker(procession, member, confetti)));
      for (let member of film) Math.random() < 0.6 && queue.later(Math.random() * 0.6, () => member.prop && fireworks.flashAt(member.prop.getWorldPosition(crackerPos), 0.3));
      let spot = procession.place(4, -3.5, point),
        y = anna.y;
      fireworks.saravedi(new Vector3(spot.x, y, spot.z), new Vector3(spot.x + sinYaw * 5, y, spot.z + cosYaw * 5)), nearBy(45) && stage.g.hud.say(`Seenu anna's boys`, menus33.birthdayCake[0], 2800);
    };
  queue.later(12, () => nearBy(45) && stage.g.hud.toast(menus33.birthdayCount[0], 1800)), queue.later(14.4, () => nearBy(45) && stage.g.hud.toast(menus33.birthdayCount[1], 1800)), queue.later(14.5, () => {
    anna?.prop2 && (anna.prop2.visible = !0);
  }), queue.later(15.2, () => anna && procession.act(anna, `cut`, 2.6, note)), queue.later(16.85, cue), queue.later(18.6, () => {
    anna?.prop2 && (anna.prop2.visible = !1), procession.act(clapper, `smear`, 1.7, headPos);
  }), queue.later(19.2, () => {
    if (anna?.bones) {
      anna.bones.Head.add(sparkle), sparkle.position.set(0, 0.1, 0.1);
      let scale = 1 / (anna.bones.Head.getWorldScale(crackerPos).x || 1);
      sparkle.scale.set(scale, 0.7 * scale, 0.35 * scale), sparkle.visible = !0;
    }
  }), queue.later(20.5, () => nearBy(30) && stage.g.hud.say(`Seenu anna's boys`, menus33.birthdayCake[1], 2600)), queue.later(45, cue), stage.onEnd(() => {
    audio.eventMusic(null), sparkle.removeFromParent();
  });
  let lamp = new MovingLamp(stage, 5);
  lamp.update(0, ring.x, cakeY - 0.9, ring.z);
  let wished = !1;
  return {
    tick(dt) {
      if (procession.tick(dt), lamp.update(dt, ring.x, cakeY - 0.9, ring.z), confetti.update(dt, stage.t), fireworks.update(dt), queue.tick(dt), procession.broken) audio.eventMusic(null);else {
        if (anna?.bones && (anna.bones.Head.getWorldPosition(headPos), headPos.addScaledVector(crackerPos.set(sinYaw, 0, cosYaw), -0.12).y += 0.06), stage.t > 6 && stage.t < 40 && nearBy(70) && (sparkT -= dt) < 0) {
          sparkT = 0.035;
          for (let side of [-0.06, 0.06]) Vehicle.fx?.puff(`spark`, note.x + normalX * side, note.y + 0.22, note.z + normalZ * side, (Math.random() - 0.5) * 1.2, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 1.2, 1);
        }
        audio.eventMusic(PROCESSION_MUSIC, procession.members.find((member) => member.role === `tamate`).npc.position), nearBy(25) && stage.t > 25 && (sayT -= dt) < 0 && (sayT = 14, stage.g.hud.say(`Seenu anna's boys`, G(menus33.birthdayCake.slice(2)), 2400));
      }
    },
    action() {
      return wished || procession.broken || !anna || stage.g.ride ? null : {
        x: anna.x,
        z: anna.z,
        r: 3.5,
        hint: `[E] Wish Seenu anna`,
        act: async () => {
          wished = !0, await stage.g.hud.say(`You`, `Happy birthday, anna!`, 1600), await stage.g.hud.say(`Seenu anna`, G(menus33.birthdayWish), 3200), stage.g.hud.toast(`A piece of midnight cake. Frosting on your sleeve.`, 2600), game.learnChance(0.4);
        }
      };
    }
  };
}

/** The per-event spawn weights (the deployed `eb`). */
var EVENT_WEIGHTS = {
  birthday: (hour, weekend) => hour >= 18.5 || hour < 1 ? 2.5 : weekend && hour >= 12 ? 1.6 : hour >= 10 ? 0.25 : 0
};

/** Pick a random event id, weighted by `EVENT_WEIGHTS` (the deployed `tb`). */
function pickEvent(game) {
  let hour = game.weather.hour,
    weekend = isWeekend(resolveDate(game.q)),
    ids = Object.keys(eventTable),
    weights = ids.map((id) => EVENT_WEIGHTS[id]?.(hour, weekend) ?? 1),
    roll = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
  for (let index = 0; index < ids.length; index++) if ((roll -= weights[index]) <= 0) return ids[index];
  return ids[0];
}

/** The event scene table (the deployed `nb`) - opened with the wedding `baraat`. */
var eventTable = {
  baraat(stage, game) {
    let spot = eventRoadSpot(stage.g, 50, 100, 1, 2);
    if (!spot) return null;
    stage.at = spot;
    let procession = laneProcession(stage, spot, () => {
        let members = [];
        return [`trumpet`, `clarinet`, `trumpet`, `bass`, `dhol`, `trumpet`].forEach((role, index) => members.push({
          spec: crowdPedestrian(index, 4),
          role,
          u: 6.6 + (index % 2 ? 1.3 : 0) + (index >> 2) * 1.2,
          v: -1.3 + index % 3 * 1.3,
          cap: !0
        })), [[`ped_saree`, [`hanky`, `shimmy`]], [`ped_office_m`, [`bhangra`, `point`]], [`ped_salwar`, [`bhangra`, `hanky`]], [`ped_student_m`, [`teenmaar`, `flail`, `whistle`]], [`ped_aunty`, [`shimmy`, `hanky`]], [`ped_techie`, [`bhangra`, `lungi`]]].forEach(([model, styles], index) => members.push({
          spec: {
            model,
            height: 1.5 + index % 3 * 0.1
          },
          role: `dance`,
          styles,
          u: 2.2 + index % 3 * 1.2,
          v: -1.4 + (index >> 1) * 1
        })), members.push({
          spec: {
            model: `ped_office_m`,
            height: 1.75,
            tint: 16769696
          },
          role: `wave`,
          u: -0.4,
          v: 0,
          peta: !0,
          garland: 2
        }), members.push({
          spec: {
            model: `ped_elder`,
            height: 1.62
          },
          role: `clap`,
          u: -1.1,
          v: 1.1
        }, {
          spec: {
            model: `ped_saree_old`,
            height: 1.52
          },
          role: `clap`,
          u: -1.2,
          v: -1.1
        }), members;
      }, {
        pace: 0.8,
        move: [5, 8],
        stop: [8, 12],
        bpm: 125
      });
      let confetti = new Confetti(stage),
        fireworks = new Fireworks(stage, confetti),
        queue = new TrafficQueue(stage, procession, [`hatchback`, `auto`, `sedan`], procession.o.lane),
        lamp = new MovingLamp(stage),
        later = deferredQueue();
      procession.onStop = () => {
        Math.random() < 0.3 && later.later(1.5, () => crackerLine(procession, fireworks, 10.5));
      };
      let wished = !1,
        sayT = 0;
      stage.g.hud.toast(`A wedding baraat is dancing down the road. Band, baja, full road block.`, 4e3);
      let chatter = proximityChatter(stage, 30, 9, () => [`Band uncle`, G(menus33.baraat)]);
      stage.onEnd(() => audio.eventMusic(null));
      let lead = procession.members[0];
      return {
        tick(dt) {
          procession.tick(dt), stage.at = procession.at, lamp.update(dt, procession.at.x, procession.members[0]?.y ?? 0, procession.at.z), confetti.update(dt, stage.t), fireworks.update(dt), queue.update(dt), later.tick(dt), chatter(dt), procession.broken ? audio.eventMusic(null) : (audio.eventMusic(`band`, lead.npc.position), stage.near(60) && (sayT -= dt) < 0 && (sayT = 0.7 + Math.random(), audio.play(Math.random() < 0.5 ? `whistle` : `bell`, {
            pos: lead.npc.position,
            vol: 0.5
          })));
        },
        action() {
          let dancer = procession.members.find((member) => member.role === `dance`);
          return wished || procession.broken ? null : {
            x: dancer.x,
            z: dancer.z,
            r: 4.5,
            hint: `[E] Dance with the baraat`,
            act: async () => {
              wished = !0, stage.g.locked = !0;
              try {
                await procession.playerDance(`bhangra`, 4);
              } finally {
                stage.g.locked = !1;
              }
              await stage.g.hud.say(`Bride's uncle`, `Sakkath steps! Thogo, nooru rupaayi. Nanna hendthi-ge helbeda.`, 3e3), stage.g.addMoney(100), game.learnChance(0.5);
            }
          };
        }
      };
  },
  procession(stage, game) {
    let spot = eventRoadSpot(stage.g, 50, 100, 1, 2);
    if (!spot) return null;
    stage.at = spot;
    let procession = laneProcession(stage, spot, () => {
        let members = [];
        for (let index = 0; index < 6; index++) members.push({
          spec: stallPedestrian(index + 1),
          role: `tamate`,
          u: 8 + (index >> 1) * 0 + index % 2 * 1.2,
          v: -1.4 + (index >> 1) * 1.4,
          back: !0
        });
        return [[`teenmaar`, `jump`], [`flail`, `teenmaar`], [`hanky`, `whistle`], [`jump`, `point`], [`teenmaar`, `shimmy`]].forEach((styles, index) => members.push({
          spec: crowdPedestrian(index, 6),
          role: `dance`,
          styles,
          u: 3.6 + index % 2 * 1.3,
          v: -1.5 + index * 0.75
        })), members.push({
          spec: crowdPedestrian(1, 7),
          role: `push`,
          u: -2.85,
          v: 0.38
        }, {
          spec: crowdPedestrian(2, 7),
          role: `push`,
          u: -2.85,
          v: -0.38
        }), [`ped_saree`, `ped_aunty`, `ped_elder`, `ped_student_f`, `ped_salwar`].forEach((model, index) => members.push({
          spec: {
            model,
            height: 1.5 + index % 3 * 0.08
          },
          role: `clap`,
          u: -4.2 - (index >> 1) * 1.1,
          v: -1.2 + index % 3 * 1.2
        })), members;
      }, {
        pace: 0.7,
        move: [6, 9],
        stop: [10, 14],
        bpm: 130
      });
      let cart = new PushCart(stage, (model) => {
          try {
            return library8(model);
          } catch {
            return null;
          }
        }),
        pushMembers = procession.members.filter((member) => member.role === `push`),
        confetti = new Confetti(stage),
        fireworks = new Fireworks(stage, confetti),
        queue = new TrafficQueue(stage, procession, [`auto`, `hatchback`, `scooter`, `sedan`], procession.o.lane),
        lamp = new MovingLamp(stage),
        later = deferredQueue(),
        hand = {
          x: 0,
          z: 0,
          dx: 0,
          dz: 1
        };
      return procession.onStop = () => {
        Math.random() < 0.35 && later.later(2, () => crackerLine(procession, fireworks, 11));
      }, stage.g.hud.toast(`A festival procession is heading to the lake. Tamte drums, full road block, zero chance of reaching on time.`, 4500), stage.onEnd(() => audio.eventMusic(null)), {
        tick(dt) {
          procession.tick(dt), stage.at = procession.at, lamp.update(dt, procession.at.x, procession.members[0]?.y ?? 0, procession.at.z), confetti.update(dt, stage.t), fireworks.update(dt), queue.update(dt), later.tick(dt), procession.place(-0.9, 0, hand), cart.update(hand.x, procession.members[0].y, hand.z, Math.atan2(hand.dx, hand.dz), procession.beat.t), pushMembers.forEach((member, index) => {
            member.handL = cart.handle(index ? -1 : 1, member.handL ?? new Vector3()).addScaledVector(crackerPos.set(0, 1, 0), -0.02), member.handR = cart.handle(index ? -0.6 : 0.6, member.handR ?? new Vector3());
          }), procession.broken ? audio.eventMusic(null) : audio.eventMusic(`procession`, procession.members[0].npc.position);
        }
      };
  },
  birthday(stage, game) {
    let host = stage.g,
      hour = host.weather.hour;
    if (hour >= 23.25 || hour < 1) return birthdayScene(stage, game);
    let spot = eventRoadSpot(host, 45, 90, 1, 2, 30) ?? eventRoadSpot(host, 45, 90, 1, 3, 30);
    if (!spot) return null;
    stage.at = spot, stage.life = 150;
    let procession = laneProcession(stage, spot, () => {
        let members = [];
        for (let index = 0; index < 8; index++) members.push({
          spec: stallPedestrian(index),
          role: `tamate`,
          u: 7.8 + (index >> 2) * 1.25,
          v: -1.7 + (index & 3) * 1.12 + (index >> 2) * 0.35,
          back: !0
        });
        return [[`teenmaar`, `flail`, `jump`], [`point`, `lungi`, `whistle`], [`naagin`, `teenmaar`], [`charmer`, `shimmy`, `teenmaar`], [`hanky`, `lungi`, `point`], [`flail`, `jump`, `teenmaar`], [`shimmy`, `bhangra`, `whistle`]].forEach((styles, index) => members.push({
          spec: crowdPedestrian(index, 3),
          role: `dance`,
          styles,
          u: 2.4 + index % 3 * 1.35,
          v: -1.9 + index * 0.62,
          garland: +(index === 1)
        })), members.push({
          spec: crowdPedestrian(2, 5),
          role: `lifter`,
          styles: [`teenmaar`, `point`],
          u: 4.3,
          v: 0.4
        }, {
          spec: {
            ...crowdPedestrian(5, 5),
            height: 1.6
          },
          role: `rider`,
          styles: [`teenmaar`, `flail`],
          u: 3.6,
          v: -0.5
        }), members.push({
          spec: crowdPedestrian(3, 8),
          role: `cannon`,
          u: 1.2,
          v: 2
        }), members.push({
          spec: {
            model: `ped_office_m`,
            height: 1.72
          },
          role: `wave`,
          u: 0,
          v: 0,
          garland: 3,
          shades: !0
        }), members.push({
          spec: crowdPedestrian(4, 9),
          role: `cheer`,
          u: -0.7,
          v: 1.15,
          garland: 1
        }, {
          spec: crowdPedestrian(6, 9),
          role: `clap`,
          u: -0.7,
          v: -1.15,
          garland: 1,
          shades: !0
        }), members.push({
          spec: crowdPedestrian(7, 9),
          role: `film`,
          u: 1.3,
          v: -1.5,
          back: !0
        }), members.push({
          spec: crowdPedestrian(0, 10),
          role: `pole`,
          u: -2.7,
          v: 1.65
        }, {
          spec: crowdPedestrian(1, 10),
          role: `pole`,
          u: -2.7,
          v: -1.65
        }), members.push({
          spec: crowdPedestrian(8, 11),
          role: `clap`,
          u: -4.5,
          v: 0.6
        }, {
          spec: clubPedestrian(77),
          role: `film`,
          u: -4.7,
          v: -0.9
        }), members;
      });
      for (let member of filmExtras(stage, procession, 4)) procession.join(member);
      let wave = procession.members.find((member) => member.role === `wave`),
        backFilm = procession.members.find((member) => member.role === `film` && member.back);
      backFilm && (backFilm.faceTo = wave);
      let [poleA, poleB] = procession.members.filter((member) => member.role === `pole`).sort((a, b) => b.v - a.v),
        banner = new FlexBanner(stage, rallyBanner()),
        confetti = new Confetti(stage),
        fireworks = new Fireworks(stage, confetti),
        queue = new TrafficQueue(stage, procession, [`suv`, `hatchback`, `auto`, `scooter`, `sedan`], procession.o.lane),
        suv = queue.cars[0]?.v.model.kind === `suv` ? queue.cars[0].v : null;
      suv && (decorateProcessionCar(stage, suv, rallyBanner()), queue.quiet.add(suv)), queue.onShout = (car) => {
        let driver = car.driver;
        car !== suv && driver instanceof Pedestrian && (npc26.test(driver.charSpec.model) ? host.hud.say(`Stuck driver`, G(menus33.birthdayHonk), 2600) : shout(host, `driver`, car.position, {
          model: driver.charSpec.model
        }));
      };
      let lamp = new MovingLamp(stage),
        rider = procession.members.find((member) => member.role === `rider`),
        cannon = procession.members.find((member) => member.role === `cannon`),
        later = deferredQueue(),
        liftT = -1,
        startLift = () => {
          rider && liftT < 0 && !rider.free && (liftT = 0);
        };
      procession.onStop = () => {
        let roll = Math.random();
        (roll < 0.45 || Math.random() < 0.3) && later.later(2.2 + Math.random(), () => cannon && burstCracker(procession, cannon, confetti)), (roll >= 0.45 && roll < 0.8 || Math.random() < 0.25) && later.later(1.5, () => crackerLine(procession, fireworks, 10.8)), (roll >= 0.8 || Math.random() < 0.3) && later.later(0.8, startLift);
      }, later.later(3, () => cannon && burstCracker(procession, cannon, confetti)), host.hud.toast(`Tamate drums ahead: somebody's Anna is having a birthday. Full road block, full volume.`, 4500);
      let chatter = proximityChatter(stage, 28, 7, () => [G([`Anna's boys`, `Seenu anna fan`, `Tamate troupe`]), G(menus33.birthday)]),
        sayT = 10;
      stage.onEnd(() => audio.eventMusic(null));
      let wished = !1;
      return {
        tick(dt) {
          procession.tick(dt), stage.at = procession.at, lamp.update(dt, procession.at.x, procession.members[0]?.y ?? 0, procession.at.z), banner.update(poleA, poleB, stage.t, lampLevel(host)), confetti.update(dt, stage.t), fireworks.update(dt), queue.update(dt), later.tick(dt), procession.broken ? audio.eventMusic(null) : (rider && liftT >= 0 && (liftT += dt, rider.anim = liftT > 0.5 && liftT < 8.4 ? `ride` : null, rider.lift = liftT < 0.5 ? 0.01 : liftT < 1.6 ? (liftT - 0.5) / 1.1 : liftT < 7.4 ? 1 : liftT < 8.4 ? 1 - (liftT - 7.4) : 0, liftT > 8.6 && (liftT = -1, rider.lift = 0)), audio.eventMusic(PROCESSION_MUSIC, procession.members[0].npc.position), host.locked || chatter(dt), stage.near(25) && (sayT -= dt) < 0 && (sayT = 16 + Math.random() * 10, host.hud.say(`Onlooker`, G(menus33.birthdayCrowd), 2400)));
        },
        action() {
          if (wished || procession.broken || host.ride) return null;
          let spot = procession.place(3.2, 0, {
            x: 0,
            z: 0,
            dx: 0,
            dz: 0
          });
          return {
            x: spot.x,
            z: spot.z,
            r: 5,
            hint: `[E] Dance with Anna's boys`,
            act: async () => {
              wished = !0, host.locked = !0;
              try {
                await procession.playerDance(G([`teenmaar`, `lungi`, `point`]), 5.5, !0);
              } finally {
                host.locked = !1;
              }
              await host.hud.say(`Anna's boys`, menus33.birthdayJoin[0], 2600), await host.hud.say(`Anna's boys`, menus33.birthdayJoin[1], 2600), game.learnChance(0.5);
            }
          };
        }
      };
    },
  cricket(stage, game) {
    let spot = eventRoadSpot(stage.g, 35, 90, 3, 3, 26);
    if (!spot) return null;
    stage.at = spot;
    let host = stage.g,
      along = new Vector3(spot.dx, 0, spot.dz),
      centre = new Vector3(spot.x, 0, spot.z),
      across = new Vector3(spot.dz, 0, -spot.dx),
      batSpot = centre.clone().addScaledVector(along, -8),
      bowlSpot = centre.clone().addScaledVector(along, 8),
      kidSpec = (index) => ({
        model: [`ped_student_m`, `ped_student_f`, `ped_jogger`, `ped_techie`, `ped_student_m`][index],
        height: 1.45 + index * 0.05
      }),
      batter = stage.npc(kidSpec(0), batSpot.x, batSpot.z, Math.atan2(spot.dx, spot.dz)),
      bowler = stage.npc(kidSpec(1), bowlSpot.x, bowlSpot.z, Math.atan2(-spot.dx, -spot.dz)),
      fielders = [2, 3, 4].map((index) => {
        let point = centre.clone().addScaledVector(across, (index - 3) * 4.5).addScaledVector(along, index * 2);
        return Object.assign(stage.npc(kidSpec(index), point.x, point.z), {
          home: point
        });
      });
    stage.prop(`crate_a`, batSpot.x - spot.dx * 1.2, batSpot.z - spot.dz * 1.2, Math.atan2(spot.dx, spot.dz), 0);
    let ball = stage.add(new Mesh(new SphereGeometry(0.075, 10, 8), new MeshStandardMaterial({
      color: 14217306,
      roughness: 0.6
    })));
    ball.castShadow = !0, ball.position.copy(bowlSpot).setY(1);
    let shot = null,
      phase = `wait`,
      phaseT = 2,
      batting = !1,
      struck = !1,
      launch = (from, to, dur, height, hits = !1) => {
        shot = {
          a: from.clone().setY(Math.max(from.y, 0.9)),
          b: to.clone(),
          dur,
          t: 0,
          h: height,
          hits
        };
      },
      chatter = proximityChatter(stage, 25, 11, () => [`Gully captain`, G(menus33.cricket)]);
    host.hud.toast(`Gully cricket in the lane ahead. Mind the ball.`, 3500);
    let tickBall = (dt) => {
        if (shot) {
          let flight = shot;
          flight.t += dt;
          let progress = Math.min(1, flight.t / flight.dur);
          if (ball.position.lerpVectors(flight.a, flight.b, progress).setY(MathUtils.lerp(flight.a.y, flight.b.y, progress) + Math.sin(progress * Math.PI) * flight.h), flight.hits && !struck) {
            let ride = host.ride;
            ride && ball.position.distanceTo(ride.position) < Math.max(ride.model.half.x, ride.model.half.z) + 0.4 ? (struck = !0, audio.play(`thud`, {
              pos: ride.position
            }), host.cam.shake = Math.max(host.cam.shake, 0.25), host.hud.say(`Gully kids`, G(menus33.ballHit), 2600)) : !ride && ball.position.distanceTo(host.player.position.clone().setY(1.2)) < 0.6 && (struck = !0, host.hurt(0.03, ball.position), host.hud.say(`Gully kids`, `Ayyo! Sorry anna, ball kodi please!`, 2600));
          }
          progress >= 1 && (shot = null);
        }
        if (!batting && !((phaseT -= dt) > 0)) {
          if (phase === `wait`) phase = `bowl`, phaseT = 0.8, bowler.rig.action(`shove`), launch(bowlSpot.clone().setY(1.8), batSpot.clone().setY(0.5), 0.8, 0.4);else if (phase === `bowl`) {
            phase = `hit`, phaseT = 1.3, batter.rig.action(`punch`), struck = !1;
            let playerPos = host.playerPos,
              target = np(playerPos, batSpot) < 28 && Math.random() < 0.4 ? playerPos.clone() : batSpot.clone().addScaledVector(along, 10 + Math.random() * 14).addScaledVector(across, (Math.random() - 0.5) * 16);
            launch(batSpot.clone().setY(0.9), target.setY(0.08), 1.3, 3 + Math.random() * 3, !0);
          } else if (phase === `hit`) {
            phase = `fetch`, phaseT = 4;
            let fielder = fielders.reduce((a, b) => b.position.distanceTo(ball.position) < a.position.distanceTo(ball.position) ? b : a);
            fielder.goTo(ball.position.x, ball.position.z, 4.2).then(() => {
              ball.position.copy(bowlSpot).setY(1), fielder.goTo(fielder.home.x, fielder.home.z, 3);
            });
          } else phase = `wait`, phaseT = 1.5, ball.position.copy(bowlSpot).setY(1);
        }
      },
      playBatting = async () => {
        batting = stage.hold = !0, host.locked = !0;
        try {
          await host.hud.say(`Gully captain`, `Anna batting! Aaru ball. One tip one hand. Kitaki out.`, 2800), batter.goTo(batSpot.x + across.x * 3, batSpot.z + across.z * 3), host.player.teleport(batSpot.clone().setY(0.15), Math.atan2(spot.dx, spot.dz)), host.cam.yaw = host.player.heading + Math.PI, host.cam.snap();
          let runs = 0,
            out = !1;
          for (let ballIndex = 1; ballIndex <= 6 && !out; ballIndex++) {
            host.hud.prompt(`Space`, `Swing as it arrives (ball ${ballIndex} of 6)`, `activities`), await new Promise((resolve) => setTimeout(resolve, 1200));
            let travel = 0.7 + Math.random() * 0.35,
              started = performance.now();
            bowler.rig.action(`shove`), launch(bowlSpot.clone().setY(1.8), batSpot.clone().setY(0.5), travel, 0.35);
            let offset = await new Promise((resolve) => {
              let onKey = (event) => {
                  (event.code === `Space` || event.code === `KeyE`) && (removeEventListener(`keydown`, onKey, !0), clearTimeout(timer), resolve((performance.now() - started) / 1e3 - travel));
                },
                timer = setTimeout(() => {
                  removeEventListener(`keydown`, onKey, !0), resolve(9);
                }, (travel + 0.5) * 1e3);
              addEventListener(`keydown`, onKey, !0);
            });
            host.player.rig.action(`punch`);
            let miss = Math.abs(offset),
              scored = miss < 0.07 ? 6 : miss < 0.13 ? 4 : miss < 0.2 ? 2 : +(miss < 0.3);
            scored ? (runs += scored, launch(batSpot.clone().setY(0.9), batSpot.clone().addScaledVector(along, 18 + scored * 4).addScaledVector(across, (Math.random() - 0.5) * 20).setY(0.08), 1.2, scored === 6 ? 8 : 3), audio.play(`punch`, {
              pos: batSpot,
              vol: 0.7
            }), host.hud.toast(scored === 6 ? `SIX! Over the compound wall!` : scored === 4 ? `FOUR! Past the parked scooters.` : `${scored} run${scored > 1 ? `s` : ``}.`)) : Math.random() < 0.45 ? (out = !0, host.hud.toast(`Bowled! The crate is down. So is your pride.`), audio.play(`thud`, {
              pos: batSpot
            })) : host.hud.toast(`Swing and a miss.`), await new Promise((resolve) => setTimeout(resolve, 1300));
          }
          host.hud.prompt(null, ``, `activities`), host.hud.toast(`${runs} run${runs === 1 ? `` : `s`}`), await host.hud.say(`Gully captain`, runs >= 20 ? `Sakkath batting! Gully legend! Prathi Sunday banni, anna.` : runs >= 8 ? `Paravagilla, anna. Not bad!` : `Ayyo anna... Uncle-u nimginta chennaagi aadthaare. Uncle-ge seventy.`, 3200), runs && host.addMoney(runs * 5), game.learnChance(0.4), batter.goTo(batSpot.x, batSpot.z);
        } finally {
          host.locked = !1, batting = stage.hold = !1, host.hud.prompt(null, ``, `activities`);
        }
        phase = `wait`, phaseT = 2;
      },
      used = !1;
    return {
      tick(dt) {
        tickBall(dt), batting || chatter(dt);
      },
      action: () => used || host.ride ? null : {
        x: batSpot.x,
        z: batSpot.z,
        r: 4,
        hint: `[E] Join gully cricket (bat)`,
        act: () => (used = !0, playBatting())
      }
    };
  },
  rally(stage, game) {
    let spot = eventRoadSpot(stage.g, 45, 90, 1, 2);
    if (!spot) return null;
    stage.at = spot;
    let marcherModels = [`ped_office_m`, `ped_labourer`, `ped_aunty`, `ped_student_m`, `ped_elder`, `ped_mechanic`, `ped_vendor`],
      procession = laneProcession(stage, spot, () => [{
        spec: stallPedestrian(0),
        role: `dhol`,
        u: 6.5,
        v: -0.8,
        back: !0
      }, {
        spec: stallPedestrian(1),
        role: `dhol`,
        u: 6.7,
        v: 0.8,
        back: !0
      }, ...marcherModels.map((model, index) => ({
        spec: {
          model
        },
        role: index % 2 == 0 ? `walk` : `cheer`,
        u: 3 - (index >> 1) * 1.6,
        v: (index & 1 ? 1 : -1) * 0.8
      }))], {
        pace: 0.95,
        move: [12, 20],
        stop: [3, 5],
        bpm: 110
      }),
      leafletMat = new MeshStandardMaterial({
        map: rallyBanner(),
        side: 2,
        roughness: 0.9
      }),
      stickMat = new MeshStandardMaterial({
        color: 9071173
      }),
      leafletRigs = procession.members.filter((member) => member.role === `walk`).map((member) => {
        let stick = stage.add(new Mesh(new CylinderGeometry(0.02, 0.02, 2.4), stickMat), member.npc.rig.root);
        return stick.position.set(0.28, 1.9, 0.15), stage.add(new Mesh(new PlaneGeometry(0.9, 0.56), leafletMat), stick).position.set(0.46, 0.85, 0), stick;
      }),
      queue = new TrafficQueue(stage, procession, [`auto`, `hatchback`, `scooter`], procession.o.lane),
      lamp = new MovingLamp(stage),
      used = !1;
    stage.g.hud.toast(`A Munnade Party rally is coming down the road. Slogans at full volume.`, 4e3);
    let chatter = proximityChatter(stage, 30, 7, () => [`Munnade Party`, G(menus33.rally)]);
    return stage.onEnd(() => audio.eventMusic(null)), {
      tick(dt) {
        procession.tick(dt), stage.at = procession.at, lamp.update(dt, procession.at.x, procession.members[0]?.y ?? 0, procession.at.z), queue.update(dt), chatter(dt), procession.broken ? audio.eventMusic(null) : (audio.eventMusic(`rally`, procession.members[0].npc.position), leafletRigs.forEach((rig, index) => rig.rotation.z = Math.sin(stage.t * 3 + index) * 0.12));
      },
      action() {
        let marcher = procession.members[2];
        return used || procession.broken ? null : {
          x: marcher.x,
          z: marcher.z,
          r: 4.5,
          hint: `[E] Take a leaflet`,
          act: async () => {
            used = !0, await stage.g.hud.say(`Leaflet`, G(menus33.leaflets), 3600), game.learnChance(0.3);
          }
        };
      }
    };
  },
  downpour(stage) {
    let weather = stage.g.weather,
      previous = weather.targetRain;
    return weather.rain > 0.3 ? null : (stage.at = stage.g.playerPos.clone(), weather.targetRain = 0.95, stage.onEnd(() => weather.targetRain = previous), audio.play(`thunder`), stage.g.hud.toast(`Sudden downpour. Classic Bengaluru: four o'clock, whatever the time.`, 4e3), stage.g.hud.notify(`OotaGo`, `Rain surge!`, `+25% on every order while it rains. Partners, drive safe. Customers, tip well.`), {
      tick() {
        stage.at = stage.g.playerPos.clone();
      }
    });
  },
  jam(stage, game) {
    let playerPos = stage.g.playerPos,
      signals = roadGraph.nodes.filter((node) => node.signal && Math.hypot(node.x - playerPos.x, node.z - playerPos.z) > 50 && Math.hypot(node.x - playerPos.x, node.z - playerPos.z) < 150);
    if (!signals.length) return null;
    let signal = G(signals),
      edge = roadGraph.edges.find((candidate) => (candidate.b === signal.id || !candidate.oneWay && candidate.a === signal.id) && candidate.rank <= 2 && !candidate.phantom);
    if (!edge) return null;
    let other = roadNodeById(edge.b === signal.id ? edge.a : edge.b),
      span = Math.hypot(signal.x - other.x, signal.z - other.z);
    if (span < 25) return null;
    let dx = (signal.x - other.x) / span,
      dz = (signal.z - other.z) / span,
      halfWidth = edge.width / 4,
      x = signal.x - dx * 14 + dz * halfWidth,
      z = signal.z - dz * 14 - dx * halfWidth;
    stage.at = {
      x,
      z
    };
    let bus = stage.vehicle(`bus`, x, z, Math.atan2(dx, dz));
    bus.controls = {
      throttle: 0,
      brake: 1,
      steer: 0,
      handbrake: !0
    };
    let driver = stage.npc({
      model: `ped_mechanic`
    }, x + dz * 2.4, z - dx * 2.4, Math.atan2(-dz, dx));
    driver.idle(`phone`), stage.g.hud.toast(`Jam at the ${edge.name || `junction`} signal: a city bus broke down. Everyone is honking. Nobody is moving.`, 4500);
    let asked = !1;
    return {
      tick() {
        bus.controls = {
          throttle: 0,
          brake: 1,
          steer: 0,
          handbrake: !0
        };
      },
      action: () => asked ? null : {
        x: driver.position.x,
        z: driver.position.z,
        r: 3.5,
        hint: `[E] Ask the driver what happened`,
        act: async () => {
          asked = !0, driver.idle(`talk`), await stage.g.hud.say(`Bus driver`, `Clutch plate hoytu, anna. Mechanic hatthu nimishadalli barthaane. Bengaluru hatthu nimisha.`, 3200), await stage.g.hud.say(`Bus driver`, `Swalpa adjust maadi. Bakery hinde iro lane-alli hogi.`, 2600), game.learn(4);
        }
      }
    };
  },
  argue(stage, game) {
    let nearSpot = pp(stage.g, 25, 60),
      block = rp(nearSpot.x, nearSpot.z, -1.3);
    stage.at = block;
    let auto = stage.vehicle(`auto`, block.x, block.z, block.ry + Math.PI / 2);
    auto.controls = {
      throttle: 0,
      brake: 1,
      steer: 0,
      handbrake: !0
    };
    let alongX = Math.sin(block.ry) * 2.6,
      alongZ = Math.cos(block.ry) * 2.6,
      acrossX = Math.sin(block.ry + Math.PI / 2) * 0.8,
      acrossZ = Math.cos(block.ry + Math.PI / 2) * 0.8,
      driver = stage.npc({
        model: `ped_auto`
      }, block.x + alongX + acrossX, block.z + alongZ + acrossZ),
      customer = stage.npc(applyPedAlias(randomPedestrian(Math.floor(Math.random() * 999), !1)), block.x + alongX - acrossX, block.z + alongZ - acrossZ);
    driver.idle(`talk`), customer.idle(`talk`), driver.face(customer.position.x, customer.position.z), customer.face(driver.position.x, driver.position.z);
    let line = 0,
      sayT = 0,
      settled = !1,
      driverIsNew = Math.random() < 0.5;
    return {
      tick(dt) {
        settled || !stage.near(16) || (sayT -= dt) > 0 || (sayT = 3.4, stage.g.hud.say(line % 2 ? driverIsNew ? `Newcomer` : `Customer` : `Auto driver`, G(line++ % 2 ? driverIsNew ? menus33.argueNewcomer : menus33.argueCustomer : driverIsNew ? menus33.argueDriverNew : menus33.argueDriver), 3e3));
      },
      action: () => settled ? null : {
        x: driver.position.x,
        z: driver.position.z,
        r: 3.5,
        hint: `[E] Settle the argument`,
        act: async () => {
          settled = !0, stage.g.locked = !0;
          let choice = 2;
          try {
            choice = await stage.g.hud.choice(`Auto driver vs customer`, [`"Swalpa adjust maadi, both of you."`, `Pay the extra ₹20 yourself`, `Walk away. Not your fight.`]);
          } finally {
            stage.g.locked = !1;
          }
          choice === 0 ? (await stage.g.hud.say(`Auto driver`, `Sari, sari. Meter-e. Nimgoskara, guru.`, 2600), game.learn(4)) : choice === 1 && (stage.g.addMoney(-20), await stage.g.hud.say(`Auto driver`, `Sakkath manushya neevu! Banni, next time free ride. (He will not remember.)`, 3e3)), customer.wander(), driver.idle(`phone`);
        }
      }
    };
  },
  crash(stage, game) {
    let nearSpot = pp(stage.g, 30, 70),
      block = rp(nearSpot.x, nearSpot.z, -1.6);
    stage.at = block;
    let scooter = stage.vehicle(`delivery`, block.x, block.z, block.ry + 2.2),
      tilt = new Quaternion().setFromEuler(new Euler(0, block.ry + 2.2, 1.35, `YXZ`));
    scooter.body.setRotation({
      x: tilt.x,
      y: tilt.y,
      z: tilt.z,
      w: tilt.w
    }, !0);
    let rider = stage.npc({
      model: `ped_delivery`
    }, block.x + Math.sin(block.ry) * -1.8, block.z + Math.cos(block.ry) * -1.8);
    rider.idle(`down`);
    for (let [kind, offset] of [[`cardboard_box`, 1.2], [`crate_b`, 2.4], [`trash_bag`, 3]]) stage.prop(kind, block.x + Math.sin(block.ry + offset) * offset * 1.4, block.z + Math.cos(block.ry + offset) * offset * 1.4, offset, 0);
    stage.g.hud.toast(`A TenMinit rider came off his scooter up ahead.`, 3500);
    let helped = !1;
    return {
      action: () => helped ? null : {
        x: rider.position.x,
        z: rider.position.z,
        r: 3,
        hint: `[E] Help the TenMinit rider`,
        act: async () => {
          helped = !0, rider.idle(), await stage.g.hud.say(`TenMinit rider`, G(menus33.crash), 2800), await stage.g.hud.say(`TenMinit rider`, `Dhanyavaadagalu, anna. Nillisida first manushya neeve. Naayi kooda nodkondu hoytu.`, 3200), stage.g.hud.notify(`KaasuPay`, `TenMinit · ₹50 cashback`, `Thanks for helping a partner. Good karma, now with cashback.`), stage.g.addMoney(50), game.learn(15), rider.idle(`phone`);
        }
      }
    };
  }
};
function walkEdgeChain(startId, avoidEdge, distance, maxRank, out) {
  edgeCache ??= (() => {
    let index = new Map();
    for (let edge of roadGraph.edges) edge.phantom || ((index.get(edge.a) ?? index.set(edge.a, []).get(edge.a)).push(edge), (index.get(edge.b) ?? index.set(edge.b, []).get(edge.b)).push(edge));
    return index;
  })();
  let node = startId,
    from = avoidEdge,
    left = distance;
  for (let step = 0; step < 12 && left > 0; step++) {
    let current = nodeById(node),
      previous = nodeById(from.a === node ? from.b : from.a),
      dx = (current.x - previous.x) / (Math.hypot(current.x - previous.x, current.z - previous.z) || 1),
      dz = (current.z - previous.z) / (Math.hypot(current.x - previous.x, current.z - previous.z) || 1),
      best = null,
      bestDot = 0.2;
    for (let edge of edgeCache.get(node) ?? []) {
      if (edge === from || edge.rank > maxRank) continue;
      let candidate = nodeById(edge.a === node ? edge.b : edge.a),
        gap = Math.hypot(candidate.x - current.x, candidate.z - current.z) || 1,
        dot = ((candidate.x - current.x) * dx + (candidate.z - current.z) * dz) / gap;
      dot > bestDot && (bestDot = dot, best = edge);
    }
    if (!best) break;
    let nextId = best.a === node ? best.b : best.a,
      next = nodeById(nextId);
    out.push({
      x: next.x,
      z: next.z
    }), left -= Math.hypot(next.x - current.x, next.z - current.z), from = best, node = nextId;
  }
}

// The event director `rb`: at most one event scene is live at a time. It counts a spawn timer down, starts a table
// entry through `pickEvent`, ticks the live scene, and stops it when its life runs out or the player walks away.
// `update`'s second argument is the call site's `!story.current && !locked && !kit?.aborted` (deployed 19415).
var EventDirector = class {
  g;
  a;
  scene = null;
  live = null;
  wait = 45;
  constructor(game, session) {
    this.g = game, this.a = session;
    let requested = game.q.get(`event`);
    requested === `none` ? this.wait = 1 / 0 : requested && (this.wait = 4, this.forced = requested);
  }
  forced = null;
  start(id = pickEvent(this.g)) {
    this.stop();
    let stage = new EventStage(this.g, this.g.playerPos.clone(), 120),
      live = null;
    try {
      live = eventTable[id]?.(stage, this.a) ?? null;
    } catch (error) {
      console.error(`event ${id} failed to start`, error);
    }
    return live ? (this.scene = stage, this.live = live, !0) : (stage.end(), !1);
  }
  stop() {
    this.scene?.end(), this.scene = this.live = null;
  }
  update(dt, allowEvent) {
    let scene = this.scene;
    if (scene) {
      scene.t += dt;
      try {
        this.live.tick?.(dt);
      } catch (error) {
        console.error(`event tick failed, stopping it`, error), this.stop(), this.wait = 120;
        return;
      }
      !scene.hold && (scene.t > scene.life || !scene.near(200)) && (this.stop(), this.wait = 90 + Math.random() * 90);
    } else !allowEvent || (this.wait -= dt) > 0 || (this.wait = 20, this.start(this.forced ?? void 0) && (this.forced = null));
  }
  action() {
    try {
      return this.live?.action?.() ?? null;
    } catch (error) {
      return console.error(`event action failed, stopping it`, error), this.stop(), null;
    }
  }
};

// The photo-mode frame kit: the frame table (`ib`), a memoised loader (`ob`) and the mask builder (`sb`). The mask is a
// flood fill from the canvas centre that marks the frame art's transparent interior, with a white fallback when the
// interior is under 2% of the canvas.
var PHOTO_FRAMES = [{
  id: null,
  name: `No frame`
}, {
  id: `UI-FRAME-01`,
  name: `Postcard`
}, {
  id: `UI-FRAME-02`,
  name: `Polaroid`
}, {
  id: `UI-FRAME-03`,
  name: `Film strip`
}, {
  id: `UI-FRAME-04`,
  name: `Reelu`
}],
  photoFrameCache = new Map();

function loadPhotoFrame(id) {
  let cached = photoFrameCache.get(id);
  return cached || (cached = new Promise((resolve) => {
    let url = menus26(id, `photo-mode frame`);
    if (!url) return resolve(null);
    let img = new Image();
    img.onload = () => resolve({
      img,
      mask: buildFrameMask(img)
    }), img.onerror = () => resolve(null), img.src = url;
  }), photoFrameCache.set(id, cached), cached);
}

function buildFrameMask(img) {
  let height = Math.max(1, Math.round(320 * img.naturalHeight / img.naturalWidth)),
    canvas = document.createElement(`canvas`);
  canvas.width = 320, canvas.height = height;
  let ctx = canvas.getContext(`2d`, {
    willReadFrequently: !0
  });
  ctx.drawImage(img, 0, 0, 320, height);
  let pixels = ctx.getImageData(0, 0, 320, height).data,
    seen = new Uint8Array(320 * height),
    stack = [(height >> 1) * 320 + 160],
    out = ctx.createImageData(320, height),
    count = 0;
  for (; stack.length;) {
    let at = stack.pop();
    if (seen[at] || pixels[at * 4 + 3] > 200) continue;
    seen[at] = 1, count++, out.data[at * 4] = out.data[at * 4 + 1] = out.data[at * 4 + 2] = out.data[at * 4 + 3] = 255;
    let x = at % 320;
    x > 0 && stack.push(at - 1), x < 319 && stack.push(at + 1), at >= 320 && stack.push(at - 320), at < 320 * (height - 1) && stack.push(at + 320);
  }
  return count < 320 * height * 0.02 ? (ctx.fillStyle = `#fff`, ctx.fillRect(0, 0, 320, height), canvas) : (ctx.putImageData(out, 0, 0), canvas);
}

// The photo-mode frame view `cb` (the photo mode's `frames` field): cycles the `PHOTO_FRAMES` table, prepends the
// overlay box for the current frame, and composites the captured canvas through the frame mask.
var PhotoFrames = class {
  host;
  i = 0;
  box = null;
  cur = null;
  constructor(host) {
    this.host = host;
  }
  get name() {
    return PHOTO_FRAMES[this.i].name;
  }
  get active() {
    return this.i > 0 && !!this.cur;
  }
  async cycle() {
    this.i = (this.i + 1) % PHOTO_FRAMES.length, this.box?.remove(), this.box = null, this.cur = null;
    let id = PHOTO_FRAMES[this.i].id;
    if (!id) return;
    let index = this.i,
      frame = await loadPhotoFrame(id);
    if (index !== this.i || !frame) return;
    this.cur = frame;
    let width = frame.img.naturalWidth,
      height = frame.img.naturalHeight,
      box = document.createElement(`div`);
    box.className = `nu-pf`, box.style.aspectRatio = `${width} / ${height}`, box.style.width = `min(94vw, calc(88vh * ${width / height}))`;
    let img = document.createElement(`img`);
    img.src = frame.img.src, img.alt = ``, img.draggable = !1, box.append(img), this.host.prepend(box), this.box = box;
  }
  remove() {
    this.box?.remove(), this.box = null, this.cur = null;
  }
  compose(source) {
    let frame = this.cur,
      box = this.box;
    if (!frame || !box) return null;
    let rect = box.getBoundingClientRect(),
      scaleX = source.width / innerWidth,
      scaleY = source.height / innerHeight,
      width = Math.max(1, Math.round(rect.width * scaleX)),
      height = Math.max(1, Math.round(rect.height * scaleY)),
      canvas = document.createElement(`canvas`);
    canvas.width = width, canvas.height = height;
    let ctx = canvas.getContext(`2d`);
    return ctx.drawImage(source, rect.left * scaleX, rect.top * scaleY, rect.width * scaleX, rect.height * scaleY, 0, 0, width, height), ctx.globalCompositeOperation = `destination-in`, ctx.imageSmoothingQuality = `high`, ctx.drawImage(frame.mask, 0, 0, width, height), ctx.globalCompositeOperation = `source-over`, ctx.drawImage(frame.img, 0, 0, width, height), canvas;
  }
};

// The photo-mode filters `lb`, the two scratch vectors and the photo mode `fb` (`PhotoMode`): the fields, the
// constructor, and the open/close/setFilter lifecycle. The class continues into slice 317 (`onKey`/`tick`/`save`).
var PHOTO_FILTERS = [[`None`, `none`], [`Golden hour`, `sepia(0.35) saturate(1.45) hue-rotate(-12deg) brightness(1.06) contrast(1.05)`], [`Film`, `contrast(1.12) saturate(0.82) sepia(0.18) brightness(1.02)`], [`B/W`, `grayscale(1) contrast(1.25) brightness(1.04)`], [`Monsoon`, `saturate(0.85) hue-rotate(12deg) brightness(0.96) contrast(1.1) sepia(0.08)`], [`Sodium night`, `sepia(0.55) saturate(1.7) hue-rotate(-22deg) contrast(1.12) brightness(1.02)`]],
  photoScratchA = new Vector3(),
  photoScratchB = new Vector3(),
  PhotoMode = class {
    g;
    score;
    on = !1;
    ui = null;
    filter = 0;
    portrait = !1;
    frames = null;
    yaw = 0;
    pitch = 0;
    pos = new Vector3();
    saved = {
      pos: new Vector3(),
      quat: new Quaternion()
    };
    exitIn = 0;
    mx = 0;
    my = 0;
    key = (event) => this.onKey(event);
    move = (event) => {
      (document.pointerLockElement || event.buttons & 1) && (this.mx += event.movementX, this.my += event.movementY);
    };
    constructor(game, score) {
      this.g = game, this.score = score;
    }
    open() {
      let game = this.g;
      if (this.on || game.paused || game.locked) return;
      this.on = !0, game.paused = !0, game.hud.show(!1);
      let camera = game.r.camera;
      this.saved.pos.copy(camera.position), this.saved.quat.copy(camera.quaternion), this.pos.copy(camera.position);
      let view = new Euler().setFromQuaternion(camera.quaternion, `YXZ`);
      this.yaw = view.y, this.pitch = view.x, this.ui = hud9(`div`, `nu-photo`, `<div class="vig"></div><div class="bar nu-glass">${hud13(`[WASD] Move`)} ${hud13(`[Q]/[E] Down/Up`)} ${hud13(`[1-6] Filter`)} ${hud13(`[F] Frame`)} ${hud13(`[R] 4:5`)} ${hud13(`[H] Hide Arjun`)} <em></em> ${hud13(`[Enter] Save photo`)} ${hud13(`[O] Exit`)}</div>`), Eo().append(this.ui), this.frames = new PhotoFrames(this.ui), this.setFilter(this.filter), addEventListener(`keydown`, this.key, !0), addEventListener(`mousemove`, this.move), audio23.play(`camera`, {
        vol: 0.4
      });
      let loop = () => {
        this.on && (this.tick(), requestAnimationFrame(loop));
      };
      requestAnimationFrame(loop);
    }
    close() {
      this.g.player.rig.root.visible = !0, removeEventListener(`keydown`, this.key, !0), removeEventListener(`mousemove`, this.move), this.ui?.remove(), this.ui = null, this.frames = null, this.g.r.renderer.domElement.style.filter = ``, this.g.r.camera.position.copy(this.saved.pos), this.g.r.camera.quaternion.copy(this.saved.quat), this.exitIn = 2;
    }
    setFilter(index) {
      this.filter = index, this.g.r.renderer.domElement.style.filter = PHOTO_FILTERS[index][1] === `none` ? `` : PHOTO_FILTERS[index][1], this.ui?.classList.toggle(`film`, index === 2);
      let label = this.ui?.querySelector(`em`);
      label && (label.textContent = PHOTO_FILTERS[index][0] + (this.frames?.active ? ` · ` + this.frames.name : ``) + (this.portrait ? ` · 4:5` : ``));
    }
  onKey(event) {
      if (event.repeat) return;
      let filter = Number(event.key);
      if (filter >= 1 && filter <= PHOTO_FILTERS.length) this.setFilter(filter - 1);else if (event.code === `KeyF`) this.frames?.cycle().then(() => this.setFilter(this.filter));else if (event.code === `KeyR`) this.portrait = !this.portrait, this.ui?.classList.toggle(`p45`, this.portrait), this.setFilter(this.filter);else if (event.code === `KeyH`) {
        let root = this.g.player.rig.root;
        root.visible = !root.visible;
      } else if (event.code === `Enter`) this.save();else if (event.code === `KeyO` || event.code === `Escape`) this.close();else return;
      event.preventDefault(), event.stopImmediatePropagation();
    }
    tick() {
      if (this.exitIn > 0) {
        --this.exitIn === 0 && (this.on = !1, this.g.paused = !1, this.g.hud.show(!0), input.mouse());
        return;
      }
      if (!this.ui) return;
      let camera = this.g.r.camera,
        dt = 1 / 60;
      this.yaw -= this.mx * 0.0025, this.pitch = Math.max(-1.4, Math.min(1.4, this.pitch - this.my * 0.0025)), this.mx = this.my = 0, camera.quaternion.setFromEuler(new Euler(this.pitch, this.yaw, 0, `YXZ`)), camera.getWorldDirection(photoScratchA), photoScratchB.set(-photoScratchA.z, 0, photoScratchA.x).normalize();
      let axis = input.axis(),
        speed = input.held(`ShiftLeft`) ? 12 : 4;
      this.pos.addScaledVector(photoScratchA, axis.y * speed * dt).addScaledVector(photoScratchB, axis.x * speed * dt), this.pos.y += (+!!input.held(`KeyE`, `Space`) - !!input.held(`KeyQ`, `KeyC`)) * speed * dt;
      let anchor = this.g.playerPos,
        offset = this.pos.clone().sub(anchor);
      offset.length() > 40 && this.pos.copy(anchor).add(offset.setLength(40)), this.pos.y = Math.max(0.4, this.pos.y), camera.position.copy(this.pos);
    }
    save() {
      let game = this.g,
        target = game.r.renderer.domElement;
      game.r.render();
      let width = target.width,
        height = target.height,
        canvas = document.createElement(`canvas`);
      canvas.width = width, canvas.height = height;
      let ctx = canvas.getContext(`2d`);
      if (ctx.filter = PHOTO_FILTERS[this.filter][1], ctx.drawImage(target, 0, 0), ctx.filter = `none`, this.filter === 2) {
        let vignette = ctx.createRadialGradient(width / 2, height / 2, height * 0.35, width / 2, height / 2, height * 0.85);
        vignette.addColorStop(0, `rgba(0,0,0,0)`), vignette.addColorStop(1, `rgba(0,0,0,0.55)`), ctx.fillStyle = vignette, ctx.fillRect(0, 0, width, height);
        for (let speck = 0; speck < width * height / 60; speck++) ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`, ctx.fillRect(Math.random() * width, Math.random() * height, 1.5, 1.5);
      }
      let framed = this.frames?.compose(canvas) ?? null;
      if (!framed) {
        let scale = height / 720,
          left = (this.portrait ? Math.max(0, (width - height * 0.8) / 2) : 0) + 28 * scale,
          fade = ctx.createLinearGradient(0, height - 190 * scale, 0, height);
        fade.addColorStop(0, `rgba(18,15,29,0)`), fade.addColorStop(1, `rgba(18,15,29,0.75)`), ctx.fillStyle = fade, ctx.fillRect(0, height - 190 * scale, width, 190 * scale), ctx.fillStyle = `#ffb22e`, ctx.save(), ctx.translate(left, height - 112 * scale), ctx.transform(1, 0, -0.32, 1, 0, 0), ctx.fillRect(0, 0, 230 * scale, 16 * scale), ctx.restore(), ctx.fillStyle = `#fff`, ctx.textBaseline = `alphabetic`, ctx.font = `900 ${64 * scale}px "Big Shoulders Display", Impact, sans-serif`, ctx.fillText(`NAMMA BENGLOORU`, left, height - 104 * scale), ctx.font = `800 ${22 * scale}px "Baloo Tamma 2", sans-serif`, ctx.fillStyle = `#ffc23d`, ctx.fillText(`ಕೋರಮಂಗಲ · Koramangala`, left, height - 70 * scale), ctx.fillStyle = `rgba(255,255,255,0.8)`, ctx.font = `600 ${16 * scale}px "Inter Tight", sans-serif`, ctx.fillText(this.score(), left, height - 42 * scale), this.portrait ? ctx.fillText(`Play free · benglooru.com`, left, height - 18 * scale) : (ctx.textAlign = `right`, ctx.fillText(`Play free · benglooru.com`, width - left, height - 42 * scale));
      }
      hud2.add(`photos`);
      let photo = framed ?? canvas;
      if (this.portrait) {
        let crop = Math.round(photo.height * 0.8),
          narrow = document.createElement(`canvas`);
        narrow.width = Math.min(crop, photo.width), narrow.height = photo.height, narrow.getContext(`2d`).drawImage(photo, (photo.width - narrow.width) / 2, 0, narrow.width, narrow.height, 0, 0, narrow.width, narrow.height), photo = narrow;
      }
      let dataUrl = photo.toDataURL(`image/png`);
      window.__lastPhoto = dataUrl;
      let link = document.createElement(`a`);
      link.href = dataUrl, link.download = `namma-benglooru-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, `-`)}.png`, link.click(), Do(), audio23.play(`camera`);
      let toast = hud9(`div`, `saved nu-glass`, `<img alt="Saved photo" src="${dataUrl}"><small>Saved to your downloads</small>`);
      this.ui?.append(toast), photo.toBlob(blob => {
        if (!blob) return;
        let file = new File([blob], `namma-benglooru-photo.png`, {
          type: `image/png`
        });
        if (!navigator.canShare?.({
          files: [file]
        })) return;
        let button = document.createElement(`button`);
        button.type = `button`, button.textContent = `Share`, button.className = `nu-btn`, button.addEventListener(`click`, () => {
          navigator.share({
            files: [file],
            text: `Benglooru, a playable Koramangala. Play free: https://benglooru.com/`
          }).catch(() => {});
        }), toast.append(button);
      }, `image/png`), setTimeout(() => toast.remove(), 6e3);
    }
  };

/**
 * The phone/message store (the deployed `pb`/`mb`/`hb`/`gb`/`_b`/`vb`): the prefs key, the starter family thread,
 * the live record restored from prefs when it is v1 with a threads array (else a fresh structured clone of the
 * starter thread), and a 1.5 s debounced persist. `store` is the deployed module's plain JSON key/value store.
 */
var PHONE_STORE_KEY = `nu.phone.v1`,
  FAMILY_THREAD = {
    id: `family`,
    title: `Family (Official)`,
    sub: `Amma, Appa, you`,
    unread: 0,
    msgs: [{
      from: `Amma`,
      text: `Reached Koramangala? Call me once.`,
      t: `09:12`
    }, {
      from: `Amma`,
      text: `Drinking hot water at 4 pm reduces traffic stress.`,
      fwd: !0,
      t: `09:14`
    }, {
      from: `Appa`,
      text: `Don't take a loan from anybody.`,
      t: `09:20`
    }, {
      from: `Arjun`,
      text: `Reached Amma. PG is ok. Rasam is good.`,
      me: !0,
      t: `09:31`
    }]
  },
  phoneStore = (() => {
    let stored = store.get(PHONE_STORE_KEY, null);
    return stored && stored.v === 1 && Array.isArray(stored.threads) ? stored : {
      v: 1,
      threads: [structuredClone(FAMILY_THREAD)],
      feed: [],
      battery: 82,
      challans: 0
    };
  })(),
  phoneSaveTimer = 0,
  commitPhoneStore = () => {
    phoneSaveTimer = 0, store.set(PHONE_STORE_KEY, phoneStore);
  },
  queuePhoneStoreSave = () => {
    phoneSaveTimer ||= window.setTimeout(commitPhoneStore, 1500);
  };

/** Resolve a caller/text pair to a phone thread descriptor, or null when it is not a contact (the deployed `yb`). */
function phoneThreadFor(caller, text) {
  return /^incoming call/i.test(text) ? null : caller === `Amma` || /family/i.test(text) ? {
    id: `family`,
    title: FAMILY_THREAD.title,
    sub: FAMILY_THREAD.sub
  } : caller === `Gumpu` ? /ramanna/i.test(text) ? {
    id: `autostand`,
    title: `Auto Stand`,
    sub: `Ramanna anna`
  } : /nikhil|chirag|kavya/i.test(text) ? {
    id: `gumpu`,
    title: `Hostel-Leftovers`,
    sub: `Nikhil, Chirag, Kavya, you`
  } : {
    id: `dm-` + text.toLowerCase().replace(/[^a-z0-9]+/g, `-`),
    title: text.replace(/\s*\(.*$|\s*📷/g, ``).trim() || text,
    sub: `Gumpu`
  } : null;
}

/** Append a message to its thread, deduped and capped at 40, moving that thread to the front (the deployed `bb`). */
function appendPhoneMessage(caller, text, body, time, activeId) {
  let descriptor = phoneThreadFor(caller, text);
  if (!descriptor) return null;
  let thread = phoneStore.threads.find((candidate) => candidate.id === descriptor.id);
  thread || (thread = {
    ...descriptor,
    msgs: [],
    unread: 0
  }, phoneStore.threads.unshift(thread));
  let speaker = caller === `Amma` ? `Amma` : text.replace(/\s*\(.*$|\s*📷/g, ``).trim(),
    message = body,
    prefixed = /^(Amma|Appa|Nikhil|Chirag|Kavya):\s*(.*)$/s.exec(body);
  prefixed && (speaker = prefixed[1], message = prefixed[2]);
  let forwarded = /^forwarded many times\.?\s*/i.test(message);
  forwarded && (message = message.replace(/^forwarded many times\.?\s*/i, ``)), /^\[[^\]]+\]\s*/.test(message) && thread.id === `gumpu` && (message = message.replace(/^\[[^\]]+\]\s*/, ``));
  let previous = thread.msgs[thread.msgs.length - 1];
  if (previous && previous.from === speaker && previous.text === message) return null;
  let entry = {
    from: speaker,
    text: message,
    fwd: forwarded || void 0,
    t: time
  };
  return thread.msgs.push(entry), thread.msgs.length > 40 && thread.msgs.shift(), phoneStore.threads = [thread, ...phoneStore.threads.filter((candidate) => candidate !== thread)], activeId !== thread.id && thread.unread++, queuePhoneStoreSave(), {
    thread,
    msg: entry
  };
}

/** Unshift a notification into the phone feed, capped at 30, counting e-challans (the deployed `xb`). */
function pushPhoneFeed(app, title, body, time) {
  phoneStore.feed.unshift({
    app,
    title,
    body,
    t: time
  }), phoneStore.feed.length > 30 && phoneStore.feed.pop(), /e-challan/i.test(title) && phoneStore.challans++, queuePhoneStoreSave();
}

/** The phone wallpaper table (the deployed `Sb`). */
var PHONE_WALLPAPERS = [{
  id: null,
  name: `Dusk`
}, {
  id: `UI-WALL-01`,
  name: `Rain tree`
}, {
  id: `UI-WALL-02`,
  name: `Filter kaapi`
}, {
  id: `UI-WALL-03`,
  name: `Kannada colours`
}, {
  id: `UI-WALL-04`,
  name: `Golden hour`
}],
  /** The stored wallpaper index, clamped into the table (the deployed `Cb`). */
  currentWallpaper = () => Math.max(0, Math.min(PHONE_WALLPAPERS.length - 1, store.get(`nu.phone.wall`, 0))),
  /** Persist the chosen wallpaper index (the deployed `wb`). */
  setWallpaper = (index) => store.set(`nu.phone.wall`, index),
  /** The food-stamp table, sorted by art id (the deployed `Tb`). */
  FOOD_STAMPS = [{
    art: `UI-STAMP-07`,
    name: `Rava idli`,
    kn: `ರವೆ ಇಡ್ಲಿ`,
    re: /rava idli/i
  }, {
    art: `UI-STAMP-01`,
    name: `Idli`,
    kn: `ಇಡ್ಲಿ`,
    re: /idli/i
  }, {
    art: `UI-STAMP-02`,
    name: `Vada`,
    kn: `ವಡೆ`,
    re: /vada/i
  }, {
    art: `UI-STAMP-03`,
    name: `Dosa`,
    kn: `ದೋಸೆ`,
    re: /dosa/i
  }, {
    art: `UI-STAMP-04`,
    name: `Kesari bath`,
    kn: `ಕೇಸರಿ ಬಾತ್`,
    re: /kesari/i
  }, {
    art: `UI-STAMP-05`,
    name: `Filter coffee`,
    kn: `ಫಿಲ್ಟರ್ ಕಾಫಿ`,
    re: /filter coffee/i
  }, {
    art: `UI-STAMP-06`,
    name: `Pongal`,
    kn: `ಪೊಂಗಲ್`,
    re: /pongal/i
  }, {
    art: `UI-STAMP-08`,
    name: `Bisi bele bath`,
    kn: `ಬಿಸಿ ಬೇಳೆ ಬಾತ್`,
    re: /bisi bele/i
  }, {
    art: `UI-STAMP-09`,
    name: `Chow chow bath`,
    kn: `ಚೌ ಚೌ ಬಾತ್`,
    re: /chow chow/i
  }, {
    art: `UI-STAMP-10`,
    name: `Mangalore buns`,
    kn: `ಮಂಗಳೂರು ಬನ್ಸ್`,
    re: /\bbun/i
  }].sort((a, b) => a.art.localeCompare(b.art));

/**
 * The passport store (the deployed `Eb`/`Db`/`Ob`): the prefs key, the stamped art list restored from prefs, and a
 * `Set` view of it for fast membership.
 */
var PASSPORT_KEY = `nu.passport.v1`,
  passportStamps = store.get(PASSPORT_KEY, []),
  /** A `Set` of the stamped art ids (the deployed `Ob`). */
  stampedSet = () => new Set(passportStamps);

/** Stamp the matching darshini, deduped and persisted, with the pop-up (the deployed `kb`; `Mo` is its renderer). */
function collectStamp(text) {
  let row = FOOD_STAMPS.find((stamp) => stamp.re.test(text));
  row && !passportStamps.includes(row.art) && (passportStamps.push(row.art), store.set(PASSPORT_KEY, passportStamps), Mo(row.art, row.name, `${passportStamps.length} of ${FOOD_STAMPS.length} stamped`));
}

/** Whether a Swalpa Kannada card has been collected (the deployed `Ab`). */
var cardUnlocked = (game, phrase) => game.act.save.cards.includes(KANNADA_PHRASES.findIndex((row) => row[0] === phrase)),
  /** Whether the story has moved past the first mission with this title (the deployed `jb`). */
  missionDone = (game, title) => {
    let index = vg.filter((mission) => mission.unlock === void 0).findIndex((mission) => mission.title === title);
    return index >= 0 && game.g.story.save.next > index;
  };

/** The achievement badges (the deployed `Mb`): each carries its art, Kannada name, hint and a `test(game)` predicate. */
var BADGES = [{
  art: `UI-BADGE-01`,
  name: `First Order`,
  kn: `ಮೊದಲ ಆರ್ಡರ್`,
  how: `Finish a delivery gig`,
  test: (game) => game.act.save.gigs >= 1
}, {
  art: `UI-BADGE-02`,
  name: `5-Star Rider`,
  kn: `ಐದು ನಕ್ಷತ್ರ ರೈಡರ್`,
  how: `Five gigs in a row on time`,
  test: (game) => game.act.save.best >= 5
}, {
  art: `UI-BADGE-03`,
  name: `Pothole Survivor`,
  kn: `ಗುಂಡಿ ಗೆದ್ದವರು`,
  how: `Ride a bike for 2 km of Koramangala roads`,
  test: () => hud2.get(`bikeM`) >= 2e3
}, {
  art: `UI-BADGE-04`,
  name: `Meter Warrior`,
  kn: `ಮೀಟರ್ ವಾರಿಯರ್`,
  how: `Win the argument in Meter Mele`,
  test: (game) => missionDone(game, `Meter Mele`)
}, {
  art: `UI-BADGE-05`,
  name: `Silk Board Survivor`,
  kn: `ಸಿಲ್ಕ್ ಬೋರ್ಡ್ ಸವಾರ`,
  how: `Drive 4 km in traffic`,
  test: () => hud2.get(`driven`) >= 4e3
}, {
  art: `UI-BADGE-06`,
  name: `Darshini Hopper`,
  kn: `ದರ್ಶಿನಿ ಹಾಪರ್`,
  how: `Stamp every darshini`,
  test: (game) => game.act.save.stamps.length >= 3
}, {
  art: `UI-BADGE-07`,
  name: `Kannada Kalitha`,
  kn: `ಕನ್ನಡ ಕಲಿತ`,
  how: `Learn 10 Swalpa Kannada cards`,
  test: (game) => game.act.save.cards.length >= 10
}, {
  art: `UI-BADGE-08`,
  name: `Rain Rider`,
  kn: `ಮಳೆ ಸವಾರ`,
  how: `Ride for 90 s in the rain`,
  test: () => hud2.get(`rainRide`) >= 90
}, {
  art: `UI-BADGE-09`,
  name: `Night Owl`,
  kn: `ರಾತ್ರಿ ಹಕ್ಕಿ`,
  how: `Be out for 3 min between 11 pm and 4 am`,
  test: () => hud2.get(`nightOut`) >= 180
}, {
  art: `UI-BADGE-10`,
  name: `Lake Warrior`,
  kn: `ಕೆರೆ ರಕ್ಷಕ`,
  how: `Finish The Lake Doesn't Lie`,
  test: (game) => missionDone(game, `The Lake Doesn't Lie`)
}, {
  art: `UI-BADGE-11`,
  name: `Gully Legend`,
  kn: `ಗಲ್ಲಿ ಲೆಜೆಂಡ್`,
  how: `Walk 3 km of gullies`,
  test: () => hud2.get(`walked`) >= 3e3
}, {
  art: `UI-BADGE-12`,
  name: `Swalpa Adjust`,
  kn: `ಸ್ವಲ್ಪ ಅಡ್ಜಸ್ಟ್`,
  how: `Learn "Swalpa adjust maadi"`,
  test: (game) => cardUnlocked(game, `Swalpa adjust maadi`)
}, {
  art: `UI-BADGE-13`,
  name: `Haggle King`,
  kn: `ಬೆಲೆ ಕಮ್ಮಿರು`,
  how: `Learn both haggling phrases`,
  test: (game) => cardUnlocked(game, `Thumba jaasti`) && cardUnlocked(game, `Kammi maadi`)
}, {
  art: `UI-BADGE-14`,
  name: `Dog Lover`,
  kn: `ನಾಯಿ ಸ್ನೇಹಿತ`,
  how: `Pet 5 street dogs`,
  test: (game) => game.act.save.dogs >= 5
}, {
  art: `UI-BADGE-15`,
  name: `Mural Hunter`,
  kn: `ಗೋಡೆ ಚಿತ್ರ ಬೇಟೆ`,
  how: `Photograph 5 Namma Walls`,
  test: (game) => game.act.save.walls.length >= 5
}, {
  art: `UI-BADGE-16`,
  name: `Wasted x10`,
  kn: `ಸಂಪೂರ್ಣ ಸುಸ್ತು`,
  how: `Get knocked down ten times`,
  test: () => hud2.get(`downed`) >= 10
}],
  /** The earned-badge store (the deployed `Nb`/`Pb`/`Fb`): the prefs key, the seen map, and the membership test. */
  BADGES_KEY = `nu.badges.v1`,
  earnedBadges = store.get(BADGES_KEY, {}),
  hasBadge = (id) => id in earnedBadges,
  /** The ride-tick accumulator and the previous down state (the deployed `Ib`/`Lb`). */
  badgeTimer = 0,
  wasDown = !1;

/**
 * The per-frame badge watcher (the deployed `Rb`): the ride/rain counters, the night window, the one-shot down latch,
 * and every 2 s a sweep over `BADGES` that records, persists and announces the first newly-earned badge (`Fo` renders
 * the pop-up).
 */
function watchBadges(game, act, dt) {
  let ride = game.ride;
  ride && (game.weather.rain > 0.3 && hud2.add(`rainRide`, dt), ride.model.spec.twoWheeler && hud2.add(`bikeM`, Math.abs(ride.speed) * dt));
  let hour = game.weather.hour;
  (hour >= 23 || hour < 4) && hud2.add(`nightOut`, dt);
  let down = game.player.downT > 0;
  if (down && !wasDown && hud2.add(`downed`), wasDown = down, (badgeTimer += dt) < 2) return;
  badgeTimer = 0;
  let now = Date.now();
  for (let row of BADGES) row.art in earnedBadges || !row.test({
    g: game,
    act
  }) || (earnedBadges[row.art] = now, store.set(BADGES_KEY, earnedBadges), Fo(row.art, row.name, row.kn, row.how));
}

/** The 24 Kannada-card art records, mapped through the phrase table and filtered to known phrases (the deployed `zb`). */
var KANNADA_CARD_ARTS = [`Swalpa adjust maadi`, `Oota aayta?`, `Guru`, `Maga`, `Sakkath aagide`, `Bega banni`, `Kannada gottilla`, `Banni, kootkolli`, `En samachara?`, `Bisi bisi`, `Hogi`, `Illi nillisi`, `Meter haaki`, `Chillara illa`, `Super aagide`, `Thumba thanks`, `Yaake?`, `Elli?`, `Eshtu?`, `Kammi maadi`, `Ondu coffee`, `Hogi barthini`, `Nodona`, `Ayyo`].map((phrase, index) => {
    let found = KANNADA_PHRASES.findIndex((row) => row[0] === phrase);
    return {
      art: `UI-KAN-${String(index + 1).padStart(2, `0`)}`,
      idx: found,
      ro: phrase,
      kn: KANNADA_PHRASES[found]?.[1] ?? ``,
      en: KANNADA_PHRASES[found]?.[2] ?? ``
    };
  }).filter((entry) => entry.idx >= 0),
  /** Find a card art record by its phrase index (the deployed `Bb`). */
  cardArtFor = (index) => KANNADA_CARD_ARTS.find((entry) => entry.idx === index)?.art ?? null,
  /** The phone app destination map (the deployed `Vb`). */
  APP_DESTINATIONS = {
    chat: `messages`,
    passport: `collect`,
    badges: `collect`,
    kan: `collect`,
    kancard: `kan`
  },
  /** The phone app SVG icon paths (the deployed `Hb`). */
  APP_ICONS = {
    camera: `M4 8h3l1.5-2h7L17 8h3v11H4z M12 11.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,
    star: `M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.2 7.2 18.9l1-5.4-4-3.8L9.6 9z`,
    clip: `M8 4h8v3H8z M6 6h12v14H6z M9 11h6 M9 14.5h6`,
    radio: `M4 9h16v10H4z M7 9l9-5 M7.5 14h3 M14 13.5a1.5 1.5 0 1 0 0 .01`,
    sliders: `M5 8h14 M5 16h14 M9 5v6 M15 13v6`,
    back: `M15 5l-7 7 7 7`,
    route: `M6 18a2 2 0 1 0 0 .01 M18 6a2 2 0 1 0 0 .01 M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6`
  };

/** The phone home-screen app table (the deployed `Ub`): id, label, accent colour, icon datum and optional art id. */
var PHONE_APPS = [{
  id: `messages`,
  name: `Messages`,
  color: `#2fbf71`,
  d: hud12.chat,
  art: `UI-APP-07`
}, {
  id: `daari`,
  name: `Daari Maps`,
  color: `#3cc6c0`,
  d: hud12.pin,
  art: `UI-APP-06`
}, {
  id: `ootago`,
  name: `OotaGo`,
  color: `#ff8a3d`,
  d: hud12.bag,
  art: `UI-APP-01`
}, {
  id: `kaasu`,
  name: `KaasuPay`,
  color: `#8f7bff`,
  d: hud12.wallet,
  art: `UI-APP-09`
}, {
  id: `camera`,
  name: `Camera`,
  color: `#ff6fa5`,
  d: APP_ICONS.camera,
  art: `UI-APP-11`
}, {
  id: `collect`,
  name: `Collections`,
  color: `#ffc23d`,
  d: APP_ICONS.star
}, {
  id: `brief`,
  name: `Brief`,
  color: `#7fd0ff`,
  d: APP_ICONS.clip
}, {
  id: `radio`,
  name: `Radio`,
  color: `#ff6b5e`,
  d: APP_ICONS.radio,
  art: `UI-APP-12`
}, {
  id: `settings`,
  name: `Settings`,
  color: `#b8b3c8`,
  d: APP_ICONS.sliders,
  art: `UI-APP-15`
}, {
  id: `dialer`,
  name: `Phone`,
  color: `#5ad17a`,
  d: `M7 4h3l1.5 4-2 1.5a10 10 0 0 0 5 5L16 12.5l4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2z`
}],
  /** Find an app row by id (the deployed `Wb`). */
  appFor = (id) => PHONE_APPS.find((app) => app.id === id),
  /** Render an app icon: the art image when it resolves, else the `hud17` SVG path (the deployed `Gb`). */
  appIcon = (app) => {
    let icon = app.art ? art3.url(app.art) : null;
    return icon ? (art3.used(app.art, `phone app icon`), `<i class="ph-ico ph-art"><img src="${icon}" alt="" draggable="false"></i>`) : `<i class="ph-ico" style="--c:${app.color}">${hud17(app.d)}</i>`;
  };

/** The contact-portrait table (the deployed `Kb`): a name regex to a `UI-POR-*` art id. */
var CONTACT_PORTRAITS = [[/amma|family/i, `UI-POR-15`], [/ramanna|auto stand/i, `UI-POR-08`], [/nikhil|hostel/i, `UI-POR-03`], [/chirag/i, `UI-POR-14`], [/kavya/i, `UI-POR-02`], [/\bmani\b/i, `UI-POR-04`], [/leela/i, `UI-POR-05`], [/shobha/i, `UI-POR-06`], [/colonel/i, `UI-POR-07`], [/putta/i, `UI-POR-09`], [/raghav/i, `UI-POR-10`], [/aditya|bhoopathi/i, `UI-POR-11`], [/nanju|inspector/i, `UI-POR-12`], [/chintu/i, `UI-POR-13`], [/ootago|support/i, `UI-POR-16`], [/arjun/i, `UI-POR-01`]],
  /** Resolve a contact name to its portrait url, marking the art used (the deployed `qb`). */
  contactPortrait = (name) => {
    let art = CONTACT_PORTRAITS.find(([pattern]) => pattern.test(name))?.[1],
      url = art ? art3.url(art) : null;
    return art && url && art3.used(art, `phone contact portrait`), url;
  };

STATIONS.map((station) => station.name);
/** The phone screen header markup (the deployed `Jb`). */
var phoneHeader = (title, sub = ``) => `<header class="ph-head"><button type="button" class="ph-back" data-back aria-label="Back">${hud17(APP_ICONS.back)}</button><div class="ph-ht"><h2>${hud4(title)}</h2>${sub ? `<small>${sub}</small>` : ``}</div></header>`,
  /** The uppercase initial of a contact name (the deployed `Yb`). */
  phoneInitial = (name) => hud4(name.trim()[0]?.toUpperCase() ?? `?`),
  /** The phone avatar markup: the contact portrait image, else the initial (the deployed `Xb`). */
  phoneAvatar = (name, colour = hud10(name)) => {
    let portrait = contactPortrait(name);
    return portrait ? `<i class="ph-av ph-pic" style="--c:${colour}"><img src="${portrait}" alt="" draggable="false"></i>` : `<i class="ph-av" style="--c:${colour}">${phoneInitial(name)}</i>`;
  },
  /** The phone list-row button markup (the deployed `Zb`). */
  phoneRow = (attributes, icon, title, sub, tail = ``, off = !1) => `<button type="button" class="ph-row" ${attributes} ${off ? `data-off` : ``}>${icon}<div><b>${hud4(title)}</b><small>${hud4(sub)}</small></div>${tail}</button>`;

/** The phone home screen (the deployed `Qb`). */
function phoneHome(game) {
  let weather = game.g.weather,
    live = weather.live,
    label = weather.rain > 0.3 ? `Rain` : live?.label ?? (weather.hour < 6 || weather.hour >= 19 ? `Clear night` : `Fair`),
    unread = phoneStore.threads.reduce((sum, thread) => sum + thread.unread, 0),
    wallpaperId = PHONE_WALLPAPERS[currentWallpaper()].id,
    wallpaper = wallpaperId ? menus26(wallpaperId, `phone wallpaper`) : null;
  return `<div class="ph-home${wallpaper ? ` has-wall` : ``}"${wallpaper ? ` style="--wall:url('${wallpaper}')"` : ``}>
  <section class="ph-clock"><b class="ph-bigtime" data-clock>${game.clock}</b><span>Koramangala · ${hud4(label)}${live ? ` · ${Math.round(live.temp)}°` : ``}</span></section>
  <nav class="ph-grid" aria-label="Apps">${PHONE_APPS.map((app, index) => `<button type="button" class="ph-app" data-go="${app.id}" ${index === 0 ? `data-default` : ``}>${appIcon(app)}<span>${app.name}</span>${app.id === `messages` && unread ? `<em>${unread}</em>` : ``}</button>`).join(``)}</nav>
  <p class="ph-hintline">${hud13(`[P] Close`)}</p>
</div>`;
}

/** The phone thread list (the deployed `$b`). */
function phoneThreadList() {
  let threads = phoneStore.threads.filter((thread) => thread.msgs.length);
  return `${phoneHeader(`Messages`)}<div class="ph-list">${threads.map((thread, index) => {
    let last = thread.msgs[thread.msgs.length - 1];
    return phoneRow(`data-thread="${thread.id}" ${index === 0 ? `data-default` : ``}`, phoneAvatar(thread.title, thread.id === `family` ? `#ff8fbd` : void 0), thread.title, `${last.me ? `You: ` : thread.id === `family` || thread.id === `gumpu` ? last.from + `: ` : ``}${last.text}`, `<span class="ph-meta"><time>${last.t}</time>${thread.unread ? `<em>${thread.unread}</em>` : ``}</span>`);
  }).join(``)}</div>`;
}

/** A chat bubble (the deployed `ex`). */
function phoneMessage(message, family) {
  let sender = !message.me && family ? `<b style="color:${hud10(message.from)}">${hud4(message.from)}</b>` : ``;
  return `<div class="ph-b ${message.me ? `me` : `in`}${message.from === `Appa` ? ` appa` : ``}">${sender}${message.fwd ? `<span class="ph-fwd">↪ Forwarded many times</span>` : ``}<p>${hud4(message.text)}</p><time>${message.t}</time></div>`;
}

/** The typing indicator (the deployed `tx`). */
var phoneTyping = (name) => `<div class="ph-b in ph-typing" data-typing aria-label="${hud4(name)} is typing"><i></i><i></i><i></i></div>`;

/** The phone thread view, or the list for an unknown id (the deployed `nx`). */
function phoneThread(id) {
  let thread = phoneStore.threads.find((candidate) => candidate.id === id);
  if (!thread) return phoneThreadList();
  let labels = thread.id === `family` || thread.id === `gumpu`;
  return `${phoneHeader(thread.title, hud4(thread.sub))}<div class="ph-chat" tabindex="0" data-scroll>${thread.msgs.map((message) => phoneMessage(message, labels)).join(``)}</div>
<div class="ph-composer" aria-hidden="true"><span>Message</span><i>${hud17(`M5 12l14-7-5 14-3-6z`)}</i></div>`;
}

/** The OotaGo delivery screen (the deployed `rx`). */
function phoneOotaGo(game) {
  let rows = game.act.gigRows(),
    recent = phoneStore.feed.filter((item) => item.app === `OotaGo`).slice(0, 3),
    save = game.act.save;
  return `${phoneHeader(`OotaGo`, `Delivery Partner`)}
<div class="ph-card ph-stat"><div><b class="nu-num">${game.act.streak}</b><small>Streak</small></div><div><b class="nu-num">${save.gigs}</b><small>Gigs done</small></div><div><b class="nu-num">${hud6(save.earned)}</b><small>Earned</small></div></div>
<div class="ph-list">${rows.map((row, index) => phoneRow(`data-gig="${index}" ${index === 0 ? `data-default` : ``}`, `<i class="ph-key" style="--c:${row.color}">${row.key}</i>`, row.title, row.sub, ``, row.off)).join(``)}</div>
${recent.length ? `<h3 class="ph-h3">Recent</h3>${recent.map(phoneFeedRow).join(``)}` : ``}`;
}

/** A phone feed row (the deployed `ix`). */
var phoneFeedRow = (item) => `<div class="ph-feed"><time>${item.t}</time><b>${hud4(item.title)}</b><p>${hud4(item.body)}</p></div>`;

/** The KaasuPay wallet screen (the deployed `ax`). */
function phoneKaasuPay(game) {
  let save = game.act.save,
    recent = phoneStore.feed.filter((item) => item.app === `KaasuPay` || item.app === `OotaGo` && /\+₹|earned/i.test(item.title + item.body)).slice(0, 4);
  return `${phoneHeader(`KaasuPay`)}
<div class="ph-card ph-bal"><small>Wallet balance</small><b class="nu-num"><span>₹</span>${Math.round(game.g.money).toLocaleString(`en-IN`)}</b><i class="ph-tri"></i></div>
<div class="ph-card ph-stat"><div><b class="nu-num">${hud6(save.earned)}</b><small>From gigs</small></div><div><b class="nu-num">${phoneStore.challans}</b><small>Challans paid</small></div></div>
<h3 class="ph-h3">Activity</h3>${recent.length ? recent.map(phoneFeedRow).join(``) : `<p class="ph-empty">Nothing yet. Deliver something, or jump a signal.</p>`}`;
}

/** The SVG route map (the deployed `ox`). */
function phoneRouteSvg(game) {
  let route = game.route;
  if (!route || route.length < 2) return ``;
  let step = Math.max(1, Math.floor(route.length / 70)),
    points = route.filter((point, index) => index % step === 0 || index === route.length - 1),
    player = game.playerPos,
    all = [...points, [player.x, player.z]],
    minX = 1 / 0,
    maxX = -1 / 0,
    minZ = 1 / 0,
    maxZ = -1 / 0;
  for (let [x, z] of all) minX = Math.min(minX, x), maxX = Math.max(maxX, x), minZ = Math.min(minZ, z), maxZ = Math.max(maxZ, z);
  let spanX = Math.max(maxX - minX, 20),
    spanZ = Math.max(maxZ - minZ, 20),
    scale = Math.min(176 / spanX, 84 / spanZ),
    offsetX = (200 - spanX * scale) / 2,
    offsetZ = (100 - spanZ * scale) / 2,
    sx = (x) => (offsetX + (x - minX) * scale).toFixed(1),
    sy = (z) => (offsetZ + (z - minZ) * scale).toFixed(1),
    path = points.map(([x, z], index) => `${index ? `L` : `M`}${sx(x)} ${sy(z)}`).join(``),
    end = points[points.length - 1];
  return `<svg class="ph-route" viewBox="0 0 200 100" aria-hidden="true"><path d="${path}" class="ln"/><circle cx="${sx(player.x)}" cy="${sy(player.z)}" r="3.4" class="me"/><circle cx="${sx(end[0])}" cy="${sy(end[1])}" r="4" class="to"/></svg>`;
}

/** The Daari Maps screen (the deployed `sx`). */
function phoneDaari(game) {
  let world = game.g,
    player = world.playerPos,
    target = world.markers.filter((marker) => marker.kind === `objective` || marker.kind === `waypoint`).map((marker) => ({
      m: marker,
      d: Math.hypot(marker.x - player.x, marker.z - player.z)
    })).sort((a, b) => a.d - b.d)[0],
    objective = document.querySelector(`.nu-obj:not([hidden]) p`)?.textContent?.trim(),
    shortcut = (id, title, sub) => phoneRow(`data-act="mark:${id}:${hud4(title)}"`, `<i class="ph-key" style="--c:#3cc6c0">${hud17(hud12.pin)}</i>`, title, sub);
  return `${phoneHeader(`Daari Maps`)}
<div class="ph-card ph-routecard">${phoneRouteSvg(world) || `<div class="ph-noroute">${hud17(APP_ICONS.route)}<span>No route set</span></div>`}
<p>${target ? `<b>${hud4(target.m.label ?? `Destination`)}</b> · ${hud5(target.d)} · about ${Math.max(1, Math.round(target.d / (world.ride ? 7 : 1.6) / 60))} min` : `Click the big map to set a waypoint.`}</p></div>
${objective ? `<p class="ph-obj"><i></i>${hud4(objective)}</p>` : ``}
<div class="ph-list">${phoneRow(`data-act="map" data-default`, `<i class="ph-key" style="--c:#3cc6c0">${hud17(hud12.target)}</i>`, `Open the big map`, `Full Koramangala, waypoints, legend`)}
${shortcut(`autoStand`, `Auto stand`, `Ramanna anna and the others`)}${shortcut(`darshini`, `Hotel Sampige Darshini`, `Filter coffee, stamp 1`)}${shortcut(`lakeBund`, `Lake bund`, `Quiet, mostly`)}</div>`;
}

/** The Camera screen (the deployed `cx`). */
function phoneCamera() {
  return `${phoneHeader(`Camera`)}
<div class="ph-card ph-finder"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span>${hud17(APP_ICONS.camera)}</span></div>
<div class="ph-list">${phoneRow(`data-act="photo" data-default`, appIcon(appFor(`camera`)), `Photo mode`, `Free camera, filters, saves to Collections`)}</div>
<p class="ph-empty">${hud13(`[Q] Photograph a mural or signboard when you are near one.`)}</p>`;
}

/** The lazy-image markup (the deployed `lx`), and the collection peek button (the deployed `ux`). */
var phoneImage = (src, cls = ``) => src ? `<img${cls ? ` class="${cls}"` : ``} src="${src}" alt="" draggable="false" loading="lazy" decoding="async">` : ``,
  phonePeek = (id, title, count, total, thumbs, attrs = ``) => `<button type="button" class="ph-peek2" data-go="${id}" ${attrs}><div><b>${hud4(title)}</b><small>${count} of ${total}</small></div><span class="ph-thumbs">${thumbs}</span><i>${hud17(`M9 5l7 7-7 7`)}</i></button>`;

/** The Collections screen (the deployed `dx`). */
function phoneCollections(game) {
  let save = game.act.save,
    stamps = stampedSet(),
    stamped = FOOD_STAMPS.filter((row) => stamps.has(row.art)),
    badges = BADGES.filter((row) => hasBadge(row.art)),
    cards = KANNADA_CARD_ARTS.filter((row) => save.cards.includes(row.idx)),
    thumbs = (arts, total) => arts.slice(0, 4).map((art) => `<i>${phoneImage(menus29(art, `phone Collections preview`))}</i>`).join(``) || `<em>0 / ${total}</em>`,
    progress = [[`${save.walls.length}/${menus11.length}`, `Namma Walls`], [`${save.signs.length}/${menus6.length}`, `Signboard Hunt`], [`${save.stamps.length}/${menus21.filter((row) => row.stamp).length}`, `Darshini visits`], [`${save.cards.length}/${KANNADA_PHRASES.length}`, `Swalpa Kannada`], [`${save.gigs}`, `Gigs · best streak ${save.best}`], [`₹${save.earned.toLocaleString(`en-IN`)}`, `Earned from gigs`]],
    last = save.last === null ? null : KANNADA_PHRASES[save.last];
  return `${phoneHeader(`Collections`)}
<div class="ph-peeks">${phonePeek(`passport`, `Darshini passport`, stamped.length, FOOD_STAMPS.length, thumbs(stamped.map((row) => row.art), FOOD_STAMPS.length), `data-default`)}
${phonePeek(`badges`, `Badges`, badges.length, BADGES.length, thumbs(badges.map((row) => row.art), BADGES.length))}
${phonePeek(`kan`, `Swalpa Kannada cards`, cards.length, KANNADA_CARD_ARTS.length, thumbs(cards.map((row) => row.art), KANNADA_CARD_ARTS.length))}</div>
<h3 class="ph-h3">Progress</h3><div class="ph-grid2">${progress.map(([value, label]) => `<div><b class="nu-num">${hud4(value)}</b><small>${hud4(label)}</small></div>`).join(``)}</div>
${last ? `<h3 class="ph-h3">Last phrase</h3><div class="ph-card"><b>${hud4(last[0])}</b> <span class="nu-kn" lang="kn">${hud4(last[1])}</span><br><small>${hud4(last[2])}</small></div>` : ``}`;
}

/** The Passport screen (the deployed `fx`). */
function phonePassport() {
  let stamps = stampedSet();
  return `${phoneHeader(`Passport`, `Darshini dishes`)}
<div class="ph-stamps">${FOOD_STAMPS.map((row, index) => `<div class="ph-stamp${stamps.has(row.art) ? `` : ` off`}" tabindex="0" ${index === 0 ? `data-default` : ``} aria-label="${hud4(row.name)}${stamps.has(row.art) ? `, stamped` : `, not yet`}">${phoneImage(menus29(row.art, `phone passport`))}<b>${hud4(row.name)}</b></div>`).join(``)}</div>
<p class="ph-empty">${stamps.size} of ${FOOD_STAMPS.length} stamped. Order a dish at a darshini, tea stall or food stall and it gets stamped.</p>`;
}

/** The Badges screen (the deployed `px`). */
function phoneBadges() {
  return `${phoneHeader(`Badges`, `${BADGES.filter((row) => hasBadge(row.art)).length} of ${BADGES.length}`)}
<div class="ph-badges">${BADGES.map((row, index) => `<div class="ph-badge${hasBadge(row.art) ? `` : ` off`}" tabindex="0" ${index === 0 ? `data-default` : ``}>${phoneImage(menus29(row.art, `phone badges`))}<b>${hud4(row.name)}</b><small>${hud4(row.how)}</small></div>`).join(``)}</div>`;
}

/** The Swalpa Kannada card list (the deployed `mx`). */
function phoneKannada(cards) {
  return `${phoneHeader(`Swalpa Kannada`, `${KANNADA_CARD_ARTS.filter((row) => cards.includes(row.idx)).length} of ${KANNADA_CARD_ARTS.length} cards`)}
<div class="ph-kans">${KANNADA_CARD_ARTS.map((row, index) => cards.includes(row.idx) ? `<button type="button" class="ph-kan" data-go="kancard" data-arg="${row.idx}" ${index === 0 ? `data-default` : ``}>${phoneImage(menus29(row.art, `phone Kannada cards`))}<span>${hud4(row.ro)}</span></button>` : `<div class="ph-kan off" tabindex="0" ${index === 0 ? `data-default` : ``} aria-label="Locked card"><i>${hud17(`M7 11V8a5 5 0 0 1 10 0v3 M6 11h12v9H6z`)}</i><span>Ask around town</span></div>`).join(``)}</div>`;
}

/** The single Kannada card (the deployed `hx`). */
function phoneKannadaCard(index) {
  let row = KANNADA_CARD_ARTS.find((card) => card.idx === Number(index));
  return row ? `${phoneHeader(`Swalpa Kannada`)}
<figure class="ph-kcard" tabindex="0" data-default>${phoneImage(menus26(row.art, `phone Kannada card`))}<figcaption><b>${hud4(row.ro)}</b><span class="nu-kn" lang="kn">${hud4(row.kn)}</span><small>${hud4(row.en)}</small></figcaption></figure>` : phoneKannada([]);
}

/** The Brief screen (the deployed `gx`). */
function phoneBrief(game) {
  let next = game.g.story.save.next,
    objective = document.querySelector(`.nu-obj:not([hidden]) p`)?.textContent?.trim(),
    missions = vg.filter((mission) => mission.unlock === void 0).map((mission, index) => ({
      m: mission,
      i: index
    }));
  return `${phoneHeader(`Brief`, `Chapter 1`)}
${objective ? `<p class="ph-obj" data-default tabindex="0"><i></i>${hud4(objective)}</p>` : ``}
<div class="ph-list">${missions.map(({
    m: mission,
    i: index
  }) => `<div class="ph-mis ${index < next ? `done` : index === next ? `now` : ``}"><i>${index < next ? hud17(`M5 12.5l4.5 4.5L19 7.5`) : index + 1}</i><div><b>${hud4(mission.title)}</b><small>${hud4(mission.hint)}</small></div></div>`).join(``)}</div>
<p class="ph-empty">To replay a mission: Esc, then Brief.</p>`;
}

/** The Radio app (the deployed `_x`). */
function phoneRadio(game) {
  let world = game.g,
    inCar = !!world.ride && !world.ride.model.spec.twoWheeler,
    radio = world.radio,
    unlocked = audio15(),
    own = audio22.count(),
    logo = (index, on) => {
      let art = menus29(STATIONS[index].art, `phone radio app`);
      return art ? `<i class="ph-logo${on ? ` on` : ``}"><img src="${art}" alt="" draggable="false" decoding="async">${on ? `<b class="ph-eq on"><u></u><u></u><u></u></b>` : ``}</i>` : `<i class="ph-eq${on ? ` on` : ``}"><u></u><u></u><u></u></i>`;
    },
    station = radio !== null && radio < unlocked ? STATIONS[radio] : null,
    nowPlaying = station ? audio23.nowPlaying().title : ``,
    plus = hud17(`M12 5v14 M5 12h14`);
  return `${phoneHeader(`Radio`, inCar ? `In car` : ``)}
${station ? `<div class="ph-card ph-onair">${phoneImage(menus29(station.art, `phone radio now playing`))}<div><small>Now playing</small><b>${hud4(station.name)}</b><span class="nu-kn" lang="kn">${hud4(station.kn)}</span>${nowPlaying ? `<span class="ph-dim">${hud4(nowPlaying)}</span>` : ``}</div></div>` : ``}
<div class="ph-list">${STATIONS.slice(0, unlocked).map((item, index) => phoneRow(`data-act="radio:${index}" ${index === 0 ? `data-default` : ``}`, logo(index, radio === index), item.name, radio === index ? `Playing` : index === audio13 ? `${own} song${own === 1 ? `` : `s`} from this device` : item.kn, ``, !inCar)).join(``)}
${phoneRow(`data-act="radio:off"`, `<i class="ph-key" style="--c:#8a8696">${hud17(`M6 6l12 12 M18 6L6 18`)}</i>`, `Off`, radio === null ? `Radio is off` : ``, ``, !inCar)}</div>
<h3 class="ph-h3">My Radio</h3><div class="ph-list">
${phoneRow(`data-act="radio:pick"`, `<i class="ph-key" style="--c:#6b8f71">${plus}</i>`, own ? `Add more music` : `Add my music`, `Pick audio files from this device. They stay on it.`)}
${own ? phoneRow(`data-act="radio:forget"`, `<i class="ph-key" style="--c:#a05a5a">${hud17(`M6 7h12 M9 7V5h6v2 M8 7l1 12h6l1-12`)}</i>`, `Forget my files`, `Remove them from this browser`) : ``}</div>
${inCar ? `` : `<p class="ph-empty">Get into a car or an auto to tune in. Bikes cannot hear it over the engine.</p>`}`;
}

/** The Settings app (the deployed `vx`). */
function phoneSettings() {
  return `${phoneHeader(`Settings`)}<div class="ph-list">
${phoneRow(`data-act="settings" data-default`, appIcon(appFor(`settings`)), `Settings`, `Graphics, controls, audio, accessibility`)}
${phoneRow(`data-act="controls"`, `<i class="ph-key" style="--c:#b8b3c8">${hud17(`M4 8h16v9H4z M7 11h2 M11 11h2 M15 11h2 M8 14h8`)}</i>`, `Controls`, `Keys and pad buttons`)}</div>
<h3 class="ph-h3">Wallpaper</h3><div class="ph-walls" role="radiogroup" aria-label="Wallpaper">${PHONE_WALLPAPERS.map((item, index) => `<button type="button" class="ph-wall${index === currentWallpaper() ? ` on` : ``}" data-act="wall:${index}" role="radio" aria-checked="${index === currentWallpaper()}" aria-label="${hud4(item.name)}">${item.id ? phoneImage(menus29(item.id, `phone wallpaper picker`)) : `<i></i>`}<span>${hud4(item.name)}</span></button>`).join(``)}</div>
<div class="ph-card"><small>Phone</small><p>Namma Net 4G · battery ${Math.round(phoneStore.battery)}%</p><p class="ph-dim">${hud13(`[P] opens and closes it. Rebind it in Settings, Controls.`)}</p></div>`;
}

/** The dialer buffer (the deployed `yx`). */
var dialBuffer = {
  s: ``
};

/** The phone dialer screen (the deployed `bx`). */
function phoneDialer() {
  return `${phoneHeader(`Phone`)}<div class="ph-dial"><output class="ph-dial-num">${hud4(dialBuffer.s) || `&nbsp;`}</output>
<div class="ph-keypad">${[`1`, `2 ABC`, `3 DEF`, `4 GHI`, `5 JKL`, `6 MNO`, `7 PQRS`, `8 TUV`, `9 WXYZ`, `*`, `0`, `#`].map((entry) => {
    let [key, letters] = entry.split(` `);
    return `<button type="button" class="ph-key-d" data-act="dial:${key === `*` ? `star` : key === `#` ? `hash` : key}"><b>${key}</b><small>${letters ?? `&nbsp;`}</small></button>`;
  }).join(``)}</div>
<div class="ph-dial-row"><button type="button" class="ph-key-d del" data-act="dial:del">⌫</button><button type="button" class="ph-key-d call" data-act="dial:call" data-default>Call</button></div>
<p class="ph-dim">Some numbers in this city do strange things. Try spelling a word on the keypad.</p></div>`;
}

/** The phone app router (the deployed `xx`). */
function phoneAppScreen(id, arg, game) {
  switch (id) {
    case `dialer`:
      return phoneDialer();
    case `messages`:
      return phoneThreadList();
    case `chat`:
      return phoneThread(arg);
    case `daari`:
      return phoneDaari(game);
    case `ootago`:
      return phoneOotaGo(game);
    case `kaasu`:
      return phoneKaasuPay(game);
    case `camera`:
      return phoneCamera();
    case `collect`:
      return phoneCollections(game);
    case `passport`:
      return phonePassport();
    case `badges`:
      return phoneBadges();
    case `kan`:
      return phoneKannada(game.act.save.cards);
    case `kancard`:
      return phoneKannadaCard(arg);
    case `brief`:
      return phoneBrief(game);
    case `radio`:
      return phoneRadio(game);
    case `settings`:
      return phoneSettings();
    default:
      return phoneHome(game);
  }
}

/** Spawn a cheat vehicle just in front of the player, on the ground when there is one (the deployed `Sx`). */
var spawnCheatVehicle = (game, kind, distance) => {
    let heading = game.playerHeading,
      origin = game.playerPos,
      x = origin.x + Math.sin(heading) * distance,
      z = origin.z + Math.cos(heading) * distance,
      ground = game.phys.groundY(x, origin.y + 3, z);
    return game.spawnVehicle(kind, new Vector3(x, Number.isFinite(ground) ? ground + 0.3 : origin.y, z), heading);
  },
  /** Whether the cheat vehicle preview is showing (the deployed `Cx`). */
  cheatPreview = !1,
  /** The base gravity (the deployed `wx`), scaled by the moon-gravity cheat. */
  BASE_GRAVITY = -9.81,
  /** The cheat console entries (the deployed `Tx`), FIRST HALF (through `TANKER`). */
  CHEAT_TABLE = [{
    name: `MACHA`,
    msg: `Macha! Full health and a helmet`,
    run: (game, player) => {
      game.health = 1, game.hud.setHealth(1), player.armour = 1, player.hud.setArmour(1);
    }
  }, {
    name: `KASU`,
    msg: `Kasu! ₹50,000 in your pocket`,
    run: game => game.addMoney(5e4)
  }, {
    name: `POLICEBEDA`,
    msg: `Police beda! Scene cleared`,
    run: game => game.police.clear()
  }, {
    name: `SILKBOARD`,
    msg: `Silk Board! Maximum jam`,
    run: game => {
      game.traffic.day = game.traffic.night = 85, game.crowd.day = game.crowd.night = 60;
    }
  }, {
    name: `SWALPAADJUST`,
    msg: `Swalpa adjust! Calm, empty roads`,
    run: game => {
      game.traffic.day = game.traffic.night = 3, game.crowd.day = game.crowd.night = 6;
    }
  }, {
    name: `MALEBANTHU`,
    msg: `Male banthu! Rain toggled`,
    run: game => {
      let weather = game.weather;
      weather.targetRain = weather.targetRain > 0.5 ? 0 : 1, weather.storm = weather.targetRain > 0.5, weather.cloud = Math.max(weather.cloud, 0.8);
    }
  }, ...(bangalore8 ? [{
    name: `PRAVAHA`,
    msg: `Pravaha! Cloudburst: the low roads flood in a minute`,
    run: game => game.flood.start(!0)
  }] : []), {
    name: `BISILU`,
    msg: `Bisilu! Clear sun`,
    run: game => {
      let weather = game.weather;
      weather.targetRain = 0, weather.storm = !1, weather.cloud = 0;
    }
  }, {
    name: `RATRI`,
    msg: `Ratri! Midnight`,
    run: game => {
      game.weather.setClock(0);
    }
  }, {
    name: `BELAGGE`,
    msg: `Belagge! Six in the morning`,
    run: game => {
      game.weather.setClock(6);
    }
  }, {
    name: `TANKER`,
    msg: `Tanker! Water has arrived`,
    run: game => {
      spawnCheatVehicle(game, `tanker`, 9);
    }
  }, {
    name: `AUTOWALA`,
    msg: `Autowala! One and a half`,
    run: game => {
      spawnCheatVehicle(game, `auto`, 5);
    }
  }, {
    name: `BULLET`,
    msg: `Bullet! Thump thump`,
    run: game => {
      spawnCheatVehicle(game, `motorbike`, 4);
    }
  }, {
    name: `GURU`,
    msg: `Guru! Every weapon, full`,
    run: (game, player) => player.giveAll()
  }, {
    name: `CHAPPALMAN`,
    msg: `Chappalman! Infinite chappals`,
    run: (game, player) => {
      player.infiniteChappal = !0, player.give(`chappal`, 10, !0), player.equip(`chappal`);
    }
  }, {
    name: `HAARUHAARU`,
    msg: `Haaru haaru! Moon gravity`,
    run: game => {
      let physics = game.phys.world,
        lowGravity = !(physics.gravity.y > BASE_GRAVITY * 0.6);
      return physics.gravity = {
        x: 0,
        y: lowGravity ? BASE_GRAVITY * 0.28 : BASE_GRAVITY,
        z: 0
      }, lowGravity;
    }
  }, {
    name: `DOSA`,
    msg: `Dosa! Everyone has one`,
    run: () => (cheatPreview = !cheatPreview, cheatPreview)
  }, {
    name: `HASU`,
    msg: `Hasu! Cows have right of way`,
    run: game => {
      game.life?.roam.cowParade(6);
    }
  }, {
    name: `UNCLEBUS`,
    msg: `Uncle bus! Full of opinions`,
    run: game => {
      let bus = spawnCheatVehicle(game, `bus`, 12),
        seats = Math.min(8, bus.model.seats.length - 1);
      preload(async () => {
        let {
          Npc
        } = await import(`./npc-BgSNxKzM.js`);
        return {
          Npc
        };
      }, __vite__mapDeps([8, 9, 10, 5, 2, 1, 3, 4, 6, 7, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]), import.meta.url).then(({
        Npc
      }) => {
        for (let i = 1; i <= seats; i++) new Npc(game, {
          model: i % 3 ? `ped_elder` : `ped_office_m`,
          height: 1.62 + i % 4 * 0.04
        }, bus.position.clone(), 0).enterVehicle(bus, i);
      });
    }
  }],
  /** The canonical cheat name for a NORMALISED code (the deployed `Ex`). */
  cheatNameFor = code => CHEAT_TABLE.find(entry => hud11(entry.name) === code)?.name ?? null,
  /** The cheat console's stylesheet (the deployed `textContent5`). */
  cheatBoxCss = `
.nu-cheatbox { position: fixed; left: 50%; bottom: 24vh; translate: -50% 0; z-index: 40; display: grid; gap: .45em; justify-items: center;
  font: 650 1.05em/1 var(--f-ui, sans-serif); color: #fff; text-shadow: var(--shadow, 0 1px 3px #000); }
.nu-cheatbox label { display: flex; align-items: center; gap: .7em; padding: .5em .6em .5em 1.1em; border-radius: 999px;
  background: rgb(14 10 26 / .72); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgb(255 255 255 / .18);
  animation: nu-cb-in .18s var(--ease, ease-out) both; }
.nu-cheatbox label > b { font-size: .78em; letter-spacing: .14em; text-transform: uppercase; color: var(--marigold, #f5a524); }
.nu-cheatbox input { width: 11em; padding: .35em .6em; border-radius: .5em; border: 0; outline: 0; background: rgb(255 255 255 / .1); color: #fff;
  font: 700 1.1em/1 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .12em; text-transform: uppercase; }
.nu-cheatbox small { font: 600 .78em/1.3 var(--f-ui, sans-serif); opacity: .82; }
.nu-cheatbox small kbd { font: inherit; padding: .05em .4em; border-radius: .3em; background: rgb(255 255 255 / .16); }
.nu-cheatbox.bad label { animation: nu-cb-no .32s; border-color: #ff6b5a; }
@keyframes nu-cb-in { from { opacity: 0; translate: 0 .4em; } }
@keyframes nu-cb-no { 20%, 60% { translate: -.4em 0; } 40%, 80% { translate: .4em 0; } }
`,
  /** The typed-key buffer (the deployed `Ox`). */
  cheatKeys = [],
  /** The movement keys a cheat shortcut ignores (the deployed `kx`). */
  cheatMovementKeys = new Set([`U`, `W`, `A`, `S`, `D`, `E`, `F`]),
  /** Whether a NON-movement key was tapped within the last 450 ms (the deployed `Ax`). */
  cheatShortcut = time => cheatKeys.some(entry => !cheatMovementKeys.has(entry.k) && Math.abs(entry.t - time) < 450),
  /** The cheat console (the deployed `jx`), FIRST PART: the fields and the constructor. */
  CheatConsole = class {
    g;
    c;
    dosaT = 0;
    constructor(game, combat) {
      this.g = game, this.c = combat;
      for (let entry of hud14) CHEAT_TABLE.some(row => row.name === entry.name) || console.warn(`cheat-list: no such code`, entry.name);
      let typed = ``,
        last = 0,
        ui = {
          map: !1,
          phone: !1,
          photo: !1
        };
      addEventListener(`keydown`, event => {
        if (event.repeat || !/^Key[A-Z]$/.test(event.code) || this.box || (game.paused || game.locked) && !game.acts?.photo.on || event.ctrlKey || event.metaKey || event.altKey) return;
        let target = event.target;
        if (target && (target.tagName === `INPUT` || target.tagName === `TEXTAREA` || target.isContentEditable)) return;
        let now = performance.now(),
          key = event.code.slice(3);
        for (cheatKeys.push({
          k: key,
          t: now
        }); cheatKeys.length && now - cheatKeys[0].t > 2e3;) cheatKeys.shift();
        now - last > 1500 && (typed = ``, ui = {
          map: game.hud.bigMapOpen,
          phone: !!game.acts?.phone.isOpen,
          photo: !!game.acts?.photo.on
        }), last = now, typed = (typed + key).slice(-16);
        let row = CHEAT_TABLE.find(entry => entry.name.length >= 4 && typed.endsWith(entry.name));
        row && (typed = ``, setTimeout(() => {
          !ui.map && game.hud.bigMapOpen && game.hud.bigMap(!1), !ui.phone && game.acts?.phone.isOpen && game.acts.phone.close(), !ui.photo && game.acts?.photo.on && game.acts.photo.close(), this.fire(row, `typed`);
        }, 60));
      }, !0), game.tickers.add(dt => {
        input.pressed(`Backquote`, `IntlBackslash`) && !this.box && !game.paused && !game.locked && !document.querySelector(`.nu-screen, .ph.is-in`) && this.openBox(), this.dosaTick(dt), this.tips(dt);
      });
    }
    box = null;
    openBox() {
      if (this.box) return;
      if (!document.getElementById(`nu-cheatbox-css`)) {
        let style = document.createElement(`style`);
        style.id = `nu-cheatbox-css`, style.textContent = cheatBoxCss, document.head.append(style);
      }
      let box = hud9(`div`, `nu-cheatbox`, `<label><b>Cheat</b><input type="text" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Cheat code"></label><small>Type the code · <kbd>Esc</kbd> to close · every code in <kbd>Esc</kbd> › Cheats</small>`),
        input = box.querySelector(`input`),
        close = () => {
          this.box === box && (this.box = null, box.remove(), this.g.hud.prompt(null, ``, `cheat`), this.tipOn = 0);
        },
        resolve = () => CHEAT_TABLE.find(entry => entry.name === input.value.toUpperCase().replace(/[^A-Z]/g, ``));
      input.addEventListener(`keydown`, event => {
        if (event.stopPropagation(), event.code === `Escape` || event.code === `Backquote` || event.code === `IntlBackslash`) event.preventDefault(), close();else if (event.code === `Enter` || event.code === `NumpadEnter`) {
          event.preventDefault();
          let row = resolve();
          if (row) {
            close(), this.fire(row, `box`);
            return;
          }
          box.classList.remove(`bad`), box.offsetWidth, box.classList.add(`bad`);
        }
      }), input.addEventListener(`input`, () => {
        box.classList.remove(`bad`);
        let row = resolve();
        row && (close(), this.fire(row, `box`));
      }), input.addEventListener(`blur`, () => setTimeout(close, 0));
      for (let type of [`pointerdown`, `mousedown`, `click`, `wheel`]) box.addEventListener(type, event => event.stopPropagation());
      document.getElementById(`ui`).append(box), this.box = box, input.focus({
        preventScroll: !0
      });
    }
    run(code) {
      let row = CHEAT_TABLE.find(entry => entry.name === code.toUpperCase());
      return row && this.fire(row), !!row;
    }
    fire(row, how = `menu`) {
      let game = this.g;
      analytics3(`cheat_used`, {
        code: row.name,
        how
      }), row.run(game, this.c), this.c.cheated = !0;
      let save = game.story?.save;
      save && (save.cheated = !0, game.story.persist()), game.hud.beat(`Cheat activated`, row.msg, `info`), this.used.add(row.name), cheatSting();
    }
    used = new Set();
    tipT = 40;
    tipShown = {};
    tipOn = 0;
    chase = 0;
    walk = 0;
    lastPos = {
      x: 0,
      z: 0
    };
    broke = 0;
    played = 0;
    tips(dt) {
      let game = this.g;
      this.played += dt, this.tipOn > 0 && (this.tipOn -= dt) <= 0 && game.hud.prompt(null, ``, `cheat`), this.chase = game.police.level >= 2 ? this.chase + dt : 0;
      let pos = game.playerPos,
        moved = Math.hypot(pos.x - this.lastPos.x, pos.z - this.lastPos.z);
      if (this.lastPos = {
        x: pos.x,
        z: pos.z
      }, this.walk = game.ride ? 0 : this.walk + (moved < 5 ? moved : 0), this.broke = game.money < 40 ? this.broke + dt : 0, this.played < 480 || (game.story?.save?.next ?? 0) < 2 || (this.tipT -= dt) > 0 || game.locked || game.paused || !prefs2.v.hints || this.tipOn > 0 || document.documentElement.classList.contains(`nu-cine`)) return;
      let tip = game.police.level >= 2 && this.chase > 8 ? [`POLICEBEDA`, `Police on you? Cheat: press [~] and type POLICEBEDA. The stars are gone`] : game.health < 0.3 ? [`MACHA`, `Low on health? Cheat: press [~] and type MACHA for full health`] : this.walk > 250 ? [`AUTOWALA`, `Long walk? Cheat: press [~] and type AUTOWALA and an auto appears`] : this.broke > 60 ? [`KASU`, `Broke? Cheat: press [~] and type KASU for ₹50,000`] : null;
      !tip || this.used.has(tip[0]) || (this.tipShown[tip[0]] ?? 0) >= 2 || (this.tipShown[tip[0]] = (this.tipShown[tip[0]] ?? 0) + 1, game.hud.prompt(``, tip[1], `cheat`), this.tipOn = 9, this.tipT = 120, tip[0] === `AUTOWALA` && (this.walk = 0));
    }
    dosaTick(dt) {
      if (!((this.dosaT -= dt) > 0)) {
        this.dosaT = 1;
        for (let npc of this.g.npcs) {
          if (npc.disposed || npc.dog) continue;
          let hand = npc.rig.root.getObjectByName(`hand_r`),
            held = npc.rig.root.getObjectByName(`dosa_held`);
          if (cheatPreview && hand && !held) {
            let group = new Group(),
              mesh = dosaModel();
            group.name = `dosa_held`, mesh.position.set(-0.03, 0.09, 0), mesh.rotation.set(Math.PI / 2, 0, 0), group.add(mesh);
            let handScale = hand.getWorldScale(new Vector3()),
              rootScale = npc.rig.root.getWorldScale(new Vector3());
            group.scale.set(rootScale.x / handScale.x, rootScale.y / handScale.y, rootScale.z / handScale.z), hand.add(group);
          } else !cheatPreview && held && held.removeFromParent();
        }
      }
    }
  },
  /** The phone's contact list (the deployed `Mx`). */
  PHONE_CONTACTS = [`OotaGo`, `Gumpu`, `KaasuPay`, `Daari`, `Nimma Savari`, `Amma`],
  /** The arrow keys the phone's option menu reads (the deployed `Nx`). */
  PHONE_KEYS = [`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`],
  /** The cracked-screen overlay (the deployed `Px`). */
  CRACKED_SCREEN_SVG = `<svg class="ph-crack" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M100 60 L82 46 L74 48 L58 30 L46 31 L30 14"/><path d="M74 48 L70 60 M58 30 L64 20 L62 8 M82 46 L96 34"/></svg>`,
  /** The phone (the deployed `Fx`), FIRST PART: the fields, the constructor and the open/close lifecycle. */
  Phone = class {
    g;
    act;
    layer;
    root = null;
    view;
    screen = `home`;
    arg = ``;
    busy = !1;
    lock = !1;
    closing = null;
    ownLock = !1;
    prevStance = null;
    mission = null;
    lockT = 0;
    peek = null;
    peekQ = [];
    peekT = 0;
    last = null;
    t = {
      sec: 0,
      save: 0,
      warned: !1
    };
    toastEl = null;
    constructor(game, act, layer) {
      this.g = game, this.act = act, this.layer = layer, hud7.notify = (title, body, kind) => this.notify(title, body, kind), hud7.close = () => this.close();
    }
    get isOpen() {
      return this.busy || this.lock;
    }
    clock() {
      let hour = this.g.weather.hour;
      return `${String(Math.floor(hour) % 24).padStart(2, `0`)}:${String(Math.floor(hour % 1 * 60)).padStart(2, `0`)}`;
    }
    ctx() {
      return {
        g: this.g,
        act: this.act,
        clock: this.clock()
      };
    }
    inside() {
      return window.__int?.current ?? null;
    }
    toggle() {
      this.isOpen ? this.close() : this.open();
    }
    open() {
      let game = this.g;
      if (this.isOpen) return;
      this.closing &&= (clearTimeout(this.closing), this.root?.remove(), null), this.hidePeek(!0);
      let riding = !!game.ride && Math.abs(game.ride.speed) > 1.5,
        root = this.build();
      if (this.root = root, this.layer().append(root), riding) {
        this.openLock();
        return;
      }
      this.busy = !0, root.classList.add(`nu-phone`), this.mission = game.story.current, game.ride ? (game.locked = !0, this.ownLock = !0) : (game.phoneUp = !0, game.player.stance === `idle` && (this.prevStance = `idle`, game.player.stance = `text`)), document.exitPointerLock?.(), addEventListener(`keydown`, this.onKey, !0), addEventListener(`mousedown`, this.onMouse, !0), addEventListener(`click`, this.onMouse, !0), audio23.play(`ui`, {
        vol: 0.35
      });
      let note = this.last && performance.now() - this.last.at < 14e3 ? this.last.note : null;
      note?.thread ? (this.go(`messages`), this.go(`chat`, note.thread)) : note && note.screen !== `home` ? this.go(note.screen) : this.go(`home`), this.last = null;
    }
    openLock() {
      this.lock = !0, this.root.classList.add(`is-lock`), this.view.innerHTML = `<div class="ph-lockscr"><b class="nu-num">${this.clock()}</b><h2>Driving? Later.</h2><p>Namma Net says: eyes on the road. Stop first, then ${hud13(`[P]`)} again.</p></div>`, this.lockT = 2.2, input.rumble(0.25, 0.1, 120);
    }
    close() {
      if (!this.isOpen || !this.root) return;
      let game = this.g,
        root = this.root;
      removeEventListener(`keydown`, this.onKey, !0), removeEventListener(`mousedown`, this.onMouse, !0), removeEventListener(`click`, this.onMouse, !0), root.classList.remove(`nu-phone`), root.classList.add(`is-out`), this.ownLock &&= (game.locked = !1, !1), game.phoneUp = !1, this.prevStance && game.player.stance === `text` && (game.player.stance = `idle`), this.prevStance = null, this.busy = this.lock = !1, this.screen = `home`, this.closing = window.setTimeout(() => {
        root.remove(), this.closing = null;
      }, 460), audio23.play(`uiBack`, {
        vol: 0.3
      });
    }
    build() {
      let root = hud9(`div`, `ph is-in`, `
<div class="ph-body"><div class="ph-screen">
  <i class="ph-hole"></i>
  <div class="ph-status">${this.statusHTML()}</div>
  <div class="ph-view"></div>
  <div class="ph-nav"><button type="button" data-home aria-label="Home"><i></i></button></div>
  ${CRACKED_SCREEN_SVG}<div class="ph-glare"></div>
</div></div>`);
      root.setAttribute(`role`, `dialog`), root.setAttribute(`aria-label`, `Phone`), this.view = root.querySelector(`.ph-view`);
      for (let type of [`pointerdown`, `mousedown`, `click`]) root.addEventListener(type, (event) => event.stopPropagation());
      return root.addEventListener(`wheel`, (event) => event.stopPropagation(), {
        passive: !0
      }), root.addEventListener(`click`, (event) => this.onClick(event)), root;
    }
    statusHTML() {
      let signal = this.inside() === null ? 4 : 1,
        battery = phoneStore.battery,
        charging = this.inside() === `pg`,
        unread = phoneStore.threads.filter((thread) => thread.unread).slice(0, 3);
      return `<span><b data-time>${this.clock()}</b><span class="ph-net">Namma Net 4G</span></span>
<span><span class="ph-ni">${unread.map((thread) => `<i style="--c:${thread.id === `family` ? `#ff8fbd` : `#2fbf71`}"></i>`).join(``)}</span><span class="ph-sig">${[1, 2, 3, 4].map((bar) => `<i class="${bar > signal ? `off` : ``}"></i>`).join(``)}</span>
<span class="ph-bat ${battery < 15 ? `low` : ``} ${charging ? `chg` : ``}"><b style="--b:${(battery / 100).toFixed(2)}"><i></i></b><em>${Math.round(battery)}</em></span></span>`;
    }
    refreshStatus() {
      let status = this.root?.querySelector(`.ph-status`);
      if (!status) return;
      let html = this.statusHTML();
      status.getAttribute(`data-h`) !== html && (status.setAttribute(`data-h`, html), status.innerHTML = html, this.root.querySelectorAll(`[data-clock]`).forEach((clockEl) => {
        clockEl.textContent = this.clock();
      }));
    }
    go(screen, arg = ``, isBack = !1) {
      if (this.screen = screen, this.arg = arg, screen === `chat`) {
        let thread = phoneStore.threads.find((entry) => entry.id === arg);
        thread && thread.unread && (thread.unread = 0, queuePhoneStoreSave());
      }
      let html = phoneAppScreen(screen, arg, this.ctx());
      this.view.innerHTML = screen === `home` ? html : `<div class="ph-scr${isBack ? ` back` : ``}">${html}</div>`, screen === `home` && isBack && this.view.firstElementChild?.style.setProperty(`animation-name`, `ph-scr-b`);
      let scroll = this.view.querySelector(`[data-scroll]`);
      scroll && (scroll.scrollTop = scroll.scrollHeight), this.refreshStatus(), (this.view.querySelector(`[data-default]`) ?? this.focusables()[0])?.focus({
        preventScroll: !0
      });
    }
    back() {
      if (this.screen === `home`) return this.close();
      let screen = this.screen,
        arg = this.arg;
      this.go(APP_DESTINATIONS[screen] ?? `home`, ``, !0);
      let selector = `[data-go="${screen}"], [data-thread="${arg}"]`;
      this.view.querySelector(arg ? `[data-thread="${arg}"]` : selector)?.focus({
        preventScroll: !0
      });
    }
    focusables() {
      return [...(this.root?.querySelectorAll(`.ph-view button:not([data-off]), .ph-view [tabindex="0"], .ph-nav button`) ?? [])].filter((element) => element.getClientRects().length);
    }
    move(key) {
      let items = this.focusables(),
        current = document.activeElement;
      if (!items.length) return;
      if (!current || !items.includes(current)) {
        items[0].focus();
        return;
      }
      let dx = key === `ArrowRight` ? 1 : key === `ArrowLeft` ? -1 : 0,
        dy = key === `ArrowDown` ? 1 : key === `ArrowUp` ? -1 : 0,
        box = current.getBoundingClientRect(),
        cx = box.left + box.width / 2,
        cy = box.top + box.height / 2,
        best = null,
        bestScore = 1 / 0;
      for (let element of items) {
        if (element === current) continue;
        let rect = element.getBoundingClientRect(),
          ox = rect.left + rect.width / 2 - cx,
          oy = rect.top + rect.height / 2 - cy,
          ahead = ox * dx + oy * dy;
        if (ahead <= 2) continue;
        let score = ahead + Math.abs(dx ? oy : ox) * 2.5;
        score < bestScore && (bestScore = score, best = element);
      }
      if (!best && dy) {
        for (let node = current; node && node !== this.root; node = node.parentElement) if (node.scrollHeight > node.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(node).overflowY)) {
          node.scrollBy({
            top: dy * 70
          });
          break;
        }
      } else best?.focus({
        preventScroll: !1
      }), best?.scrollIntoView({
        block: `nearest`
      });
    }
    onClick(event) {
      let hit = event.target.closest(`[data-back],[data-go],[data-thread],[data-gig],[data-act],[data-home],.ph-toast`);
      if (!hit) return;
      if (hit.matches(`[data-back]`)) return this.back();
      if (hit.matches(`[data-home]`)) return this.screen === `home` ? this.close() : this.go(`home`, ``, !0);
      if (hit.dataset.go) return this.go(hit.dataset.go, hit.dataset.arg ?? ``);
      if (hit.dataset.thread) return this.go(`chat`, hit.dataset.thread);
      if (hit.matches(`.ph-toast`)) return this.openToast();
      if (hit.dataset.gig !== void 0) {
        if (hit.hasAttribute(`data-off`)) return input.rumble(0.2, 0.05, 60);
        let row = this.act.gigRows()[Number(hit.dataset.gig)];
        row && !row.off && (this.close(), row.run());
        return;
      }
      let [action, key, extra] = (hit.dataset.act ?? ``).split(`:`);
      if (hit.hasAttribute(`data-off`)) return;
      let game = this.g;
      if (action === `photo`) this.close(), setTimeout(() => this.act.photo.open(), 60);else if (action === `map`) this.close(), dispatchEvent(new CustomEvent(`nu:openmap`));else if (action === `mark`) this.close(), this.act.markPlace(key, extra);else if (action === `radio` && (key === `pick` || key === `forget`)) key === `pick` ? audio22.pick().then((songs) => {
        songs && game.hud.toast(`My Radio: ${songs} song${songs === 1 ? `` : `s`} added`), this.go(`radio`);
      }) : audio22.forget().then(() => {
        let state = game;
        state.radio === audio13 && (state.radio = null, audio23.radio(null)), this.go(`radio`);
      });else if (action === `radio`) {
        let station = key === `off` ? null : Number(key);
        game.tuneRadio(station), this.go(`radio`);
      } else if (action === `dial`) {
        if (key === `del`) dialBuffer.s = dialBuffer.s.slice(0, -1);else if (key === `call`) {
          let raw = dialBuffer.s,
            code = cheatNameFor(raw);
          if (dialBuffer.s = ``, code) {
            this.close(), game.cheats.run(code);
            return;
          }
          raw && game.hud.toast(`${raw}: the number you have dialled does not exist. Please check the number.`, 3200);
        } else dialBuffer.s.length < 14 && (dialBuffer.s += key === `star` ? `*` : key === `hash` ? `#` : key);
        let numEl = this.view.querySelector(`.ph-dial-num`);
        numEl ? numEl.textContent = dialBuffer.s || `\xA0` : this.go(`dialer`);
      } else if (action === `wall`) setWallpaper(Number(key)), this.go(`settings`), this.view.querySelector(`[data-act="wall:${key}"]`)?.focus({
        preventScroll: !0
      });else if (action === `settings` || action === `controls`) {
        this.close();
        let wasLocked = game.locked;
        game.locked = !0, (action === `settings` ? menus23() : menus18({
          title: `Controls`,
          kicker: `Keyboard and pad`,
          wide: !0,
          build: menus24
        })).done.then(() => {
          game.locked = wasLocked;
        });
      }
    }
    onKey = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey || !this.busy) return;
      let code = event.code,
        game = this.g;
      if (event.isTrusted && !game.ride && [`forward`, `left`, `back`, `right`, `sprint`, `walk`].some((action) => input2(action) === code) || (event.preventDefault(), event.stopImmediatePropagation(), event.repeat && !PHONE_KEYS.includes(code))) return;
      if (code === input2(`phone`)) return this.close();
      if (code === `Escape` || code === `Backspace`) return this.back();
      if (PHONE_KEYS.includes(code)) {
        let scroller = this.view.querySelector(`[data-scroll]`);
        scroller && (code === `ArrowUp` || code === `ArrowDown`) ? scroller.scrollBy({
          top: code === `ArrowUp` ? -60 : 60
        }) : this.move(code);
        return;
      }
      if (code === `Enter` || code === `NumpadEnter`) {
        let active = document.activeElement;
        active && this.root?.contains(active) && active.click();
        return;
      }
      let digit = /^Digit([1-9])$/.exec(code);
      digit && this.screen === `ootago` && this.view.querySelectorAll(`[data-gig]`)[Number(digit[1]) - 1]?.click();
    };
    onMouse = (event) => {
      event.button === 0 && this.busy && !this.root?.contains(event.target) && (event.target.closest?.(`.nu-set, .nu-screen, .nu-confirm, .nu-bigmap`) || event.stopImmediatePropagation());
    };
    notify(app, title, body) {
      let time = this.clock(),
        activeId = this.busy && this.screen === `chat` ? this.arg : null,
        appended = appendPhoneMessage(app, title, body, time, activeId);
      !appended && !/^incoming call/i.test(title) && pushPhoneFeed(app, title, body, time);
      let note = {
        app,
        title,
        body,
        thread: appended?.thread.id ?? null,
        screen: appended ? `messages` : app === `OotaGo` ? `ootago` : app === `KaasuPay` ? `kaasu` : app === `Daari` ? `daari` : `home`
      };
      this.last = {
        note,
        at: performance.now()
      }, audio23.play(`notify`, {
        vol: this.busy ? 0.3 : 0.5
      }), input.rumble(0.3, 0.2, 150), this.busy ? activeId && appended && activeId === appended.thread.id ? this.arrive(appended.msg, appended.thread) : ((this.screen === `home` || this.screen === `messages`) && this.go(this.screen), this.pop(note)) : this.lock || this.queuePeek(note);
    }
    arrive(msg, thread) {
      let chat = this.view.querySelector(`.ph-chat`);
      if (!chat) return;
      let typing = hud9(`div`, ``, phoneTyping(msg.from)).firstElementChild;
      chat.append(typing), chat.scrollTop = chat.scrollHeight, window.setTimeout(() => {
        if (!typing.isConnected) return;
        let bubble = hud9(`div`, ``, phoneMessage(msg, thread.id === `family` || thread.id === `gumpu`)).firstElementChild;
        typing.replaceWith(bubble), chat.scrollTop = chat.scrollHeight;
      }, 1100);
    }
    pop(note) {
      this.toastEl?.remove();
      let toast = hud9(`button`, `ph-toast`, `${PHONE_CONTACTS.includes(note.app) ? hud15(note.app) : ``}<div><b>${hud4(note.title)}</b><small>${hud4(note.body)}</small></div>`);
      toast.type = `button`, this.root?.querySelector(`.ph-screen`)?.append(toast), this.toastEl = toast, window.setTimeout(() => {
        toast.classList.add(`is-out`), window.setTimeout(() => toast.remove(), 320);
      }, 3600);
    }
    openToast() {
      let note = this.last?.note;
      this.toastEl?.remove(), note?.thread ? (this.go(`messages`), this.go(`chat`, note.thread)) : note && this.go(note.screen);
    }
    queuePeek(note) {
      this.peekQ.push(note), this.peekQ.length > 3 && this.peekQ.shift(), this.peek?.classList.contains(`is-on`) || this.nextPeek();
    }
    nextPeek() {
      let note = this.peekQ.shift();
      if (!note) return this.hidePeek();
      this.peek?.remove();
      let game = this.g,
        panel = hud9(`div`, `ph-peek` + (game.ride ? ` drive` : document.querySelector(`.nu-wpn:not([hidden])`) ? ` armed` : ``), `
<div class="ph-peekbody"><div class="ph-peekscr"><i class="ph-hole"></i>
  <div class="ph-status"><span><b>${this.clock()}</b><span class="ph-net">Namma Net 4G</span></span><span><span class="ph-sig"><i></i><i></i><i></i><i></i></span></span></div>
  <div class="ph-note">${PHONE_CONTACTS.includes(note.app) ? hud15(note.app) : ``}<div><header><span>${hud4(note.app)}</span><time>now</time></header><b>${hud4(note.title)}</b><p>${hud4(note.body)}</p></div></div>
</div></div><span class="ph-peekhint">${hud13(`[P] to open`)}</span>`);
      this.layer().append(panel), this.peek = panel, requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add(`is-on`))), this.peekT = 4.8 + Math.min(2.5, note.body.length / 60);
    }
    hidePeek(force = !1) {
      let panel = this.peek;
      this.peekQ.length = 0, this.peekT = 0, panel && (this.peek = null, panel.classList.remove(`is-on`), window.setTimeout(() => panel.remove(), force ? 0 : 600));
    }
    update(dt) {
      let game = this.g,
        store = phoneStore,
        charging = this.inside() === `pg`;
      if (store.battery = Math.max(5, Math.min(100, store.battery + dt * (charging ? 0.35 : -0.011))), store.battery < 15 && !this.t.warned && (this.t.warned = !0, game.hud.toast(`Phone battery low. Plug it in at the PG.`)), store.battery > 25 && (this.t.warned = !1), watchBadges(game, this.act, dt), (this.t.save += dt) > 20 && (this.t.save = 0, queuePhoneStoreSave()), (this.t.sec -= dt) <= 0 && (this.t.sec = 1, this.root && this.refreshStatus()), this.peek && (game.hud.bigMapOpen ? this.hidePeek() : this.peek.classList.toggle(`lift`, !!document.querySelector(`.nu.talking`)), this.peek && (this.peekT -= dt) <= 0)) {
        this.peek.classList.remove(`is-on`);
        let panel = this.peek;
        window.setTimeout(() => {
          panel.remove(), this.peek === panel && (this.peek = null, this.nextPeek());
        }, 600), this.peekT = 99;
      }
      this.lock && (this.lockT -= dt) <= 0 && this.close(), this.busy && !this.ownLock && (game.locked || game.story.current !== this.mission || game.player.downT > 0 || game.hud.bigMapOpen) && this.close(), this.busy && this.ownLock && (game.player.downT > 0 || !game.ride) && this.close();
    }
  },
  /** The spots a match-day crowd gathers at (the deployed `Ix`). */
  Ix = new Set([`matchFan`, `pub`, `patio`]),
  /** The match-day crowd distance window (the deployed `Lx`). */
  Lx = [19, 20.5],
  /** The match-day crowd radius window, ending at the audio result hour (the deployed `Rx`). */
  Rx = [20.83, audio5.result],
  /** Clamp a unit value (the deployed `zx`). */
  zx = (value) => Math.max(0, Math.min(1, value)),
  /** The match-day enthusiasm gain (the deployed `Bx`). */
  Bx = (value) => value * (0.78 + 0.22 * value),
  /** The match-day director (the deployed `Vx`), FIRST PART: the fields and the date-seeded constructor. */
  Vx = class {
    g;
    day;
    r;
    venues = [];
    nextBig;
    nextLine;
    resultDone = !1;
    reactions = [];
    celebrateUntil = -1;
    hornAt = 0;
    drums = !1;
    constructor(game) {
      this.g = game, this.day = audio18(game.q);
      let date = resolveDate(game.q),
        seed = date.y * 400 + date.m * 32 + date.d >>> 0;
      this.r = Array.from({
        length: 6
      }, () => (seed = Math.imul(seed ^ seed >>> 15, 739982445) >>> 0, seed = Math.imul(seed ^ seed >>> 12, 695872825) >>> 0, ((seed ^ seed >>> 15) >>> 0) / 4294967296));
      for (let landmark of mapData.landmarks) {
        if (![`babusBar`, `karadi`, `samaja`, `covalent`].includes(landmark.kind)) continue;
        let along = landmark.kind === `babusBar` ? 18.4 : 0,
          across = landmark.kind === `babusBar` ? 6 : 10,
          cos = Math.cos(landmark.ry),
          sin = Math.sin(landmark.ry);
        this.venues.push(new Vector3(landmark.x + along * cos + across * sin, 1.5, landmark.z - along * sin + across * cos));
      }
      pLACES.pub && this.venues.push(new Vector3(pLACES.pub.x, 1.5, pLACES.pub.z)), this.nextBig = game.time + 30 + Math.random() * 40, this.nextLine = game.time + 15 + Math.random() * 20, detailVisibility[`BLR-FLEX-01`] = () => this.day.on, this.resultDone = game.weather.hour >= audio5.result + 0.02, game.tickers.add((dt) => {
        this.tick(dt);
      }), Object.assign(window, {
        __match: {
          live: audio7,
          day: this.day,
          big: (value) => this.big(value),
          result: (value) => this.result(value ?? (this.day.win ? `win` : `loss`)),
          line: () => this.line(!0),
          fans: () => this.fans(60).length,
          venue: () => this.venue()
        }
      });
    }
    venue() {
      let position = this.g.playerPos,
        best = null,
        distance = 1 / 0;
      for (let venue of this.venues) {
        let d = Math.hypot(venue.x - position.x, venue.z - position.z);
        d < distance && (distance = d, best = venue);
      }
      return {
        p: best,
        d: distance
      };
    }
    fans(radius) {
      let game = this.g,
        position = game.playerPos,
        list = [];
      for (let occupant of game.life.occs) {
        let npc = occupant.npc;
        !Ix.has(occupant.spot.site) || occupant.state !== `dwell` || npc.disposed || npc.down || npc.hostile || npc.fighting || Math.hypot(npc.position.x - position.x, npc.position.z - position.z) < radius && list.push({
          n: npc,
          o: occupant
        });
      }
      for (let npc of game.npcs) npc.ambient || npc.life || npc.dog || npc.disposed || npc.down || npc.hostile || (npc.charSpec.tint ?? 0) < 16777216 || Math.hypot(npc.position.x - position.x, npc.position.z - position.z) < radius && list.push({
        n: npc,
        o: null
      });
      return list;
    }
    tick(dt) {
      let game = this.g,
        hour = game.weather.hour,
        rating = audio6(this.day, hour),
        live = audio7;
      live.on = rating > 0.25, live.now = game.time, audio16.match = rating > 0.2;
      for (let index = this.reactions.length - 1; index >= 0; index--) if (game.time >= this.reactions[index].at) {
        let reaction = this.reactions.splice(index, 1)[0];
        try {
          reaction.fn();
        } catch {}
      }
      if (!live.on) {
        this.drums && this.stopDrums();
        return;
      }
      if (this.score(hour), !this.resultDone && hour >= audio5.result && this.result(this.day.win ? `win` : `loss`), game.locked) return;
      let venue = this.venue();
      if ((hour >= Lx[0] && hour < Lx[1] || hour >= Rx[0] && hour < Rx[1]) && !live.result && game.time >= this.nextBig) {
        this.nextBig = game.time + 50 + Math.random() * 60;
        let draw = Math.random(),
          late = hour >= Rx[0];
        venue.d < 120 && this.big(draw < 0.42 ? `six` : draw < 0.7 ? `four` : draw < 0.92 ? `wicket` : late ? `six` : `wicket`);
      }
      venue.d < 45 && game.time >= this.nextLine && (this.nextLine = game.time + 28 + Math.random() * 30, this.line(!1)), this.celebrateUntil > game.time ? this.celebrate(dt) : this.drums && this.stopDrums();
    }
    score(hour) {
      let live = audio7,
        draws = this.r,
        target = 148 + Math.floor(draws[0] * 48);
      if (live.target = target + 1, live.chase = hour >= Rx[0], live.chase) {
        let progress = zx((hour - Rx[0]) / (Rx[1] - Rx[0])),
          win = this.day.win,
          runs = win ? live.target + Math.floor(draws[2] * 5) : target - 3 - Math.floor(draws[2] * 16);
        live.balls = Math.min(120, Math.round(120 * progress * (win ? 0.93 + 0.05 * draws[3] : 1))), live.runs = Math.round(runs * Bx(progress)), live.wkts = Math.min(win ? 7 : 9, Math.floor(progress * (win ? 3 + draws[4] * 4 : 6 + draws[4] * 4)));
      } else {
        let progress = zx((hour - Lx[0]) / (Lx[1] - Lx[0]));
        live.balls = Math.round(120 * progress), live.runs = Math.round(target * Bx(progress)), live.wkts = Math.min(9, Math.floor(progress * (4 + draws[1] * 5)));
      }
      hour >= audio5.result && (live.result = this.day.win ? `win` : `loss`);
    }
    big(moment) {
      let game = this.g,
        live = audio7,
        late = game.weather.hour >= Rx[0] || live.result !== ``;
      live.moment = moment, live.at = game.time;
      let good = moment === `win` || (moment === `six` || moment === `four`) === late,
        venue = this.venue();
      venue.p && venue.d < 140 && audio17(good ? `roar` : `groan`, venue.p), venue.p && venue.d < 140 && moment === `six` && good && this.reactions.push({
        at: game.time + 1.1,
        fn: () => {
          venue.p && audio17(`roar`, venue.p);
        }
      });
      for (let {
        n: npc,
        o: occupant
      } of this.fans(50)) {
        if (npc.seatY > 0.05) continue;
        let restPose = occupant ? occupant.act.anim : npc.pose,
          gone = () => npc.disposed || occupant !== null && game.life.occs.indexOf(occupant) < 0,
          draw = Math.random(),
          cheer = good ? moment === `win` && draw < 0.3 ? `dance` : draw < 0.78 ? `cheer` : draw < 0.9 ? `yes` : `` : draw < 0.55 ? `no` : ``;
        if (!cheer || Math.random() < 0.18) continue;
        let start = game.time + 0.1 + Math.random() * Math.random() * 1.1,
          length = good ? moment === `win` ? 4 + Math.random() * 6 : 2.2 + Math.random() * 1.8 : 1.4 + Math.random() * 1.2;
        this.reactions.push({
          at: start,
          fn: () => {
            gone() || npc.idle(cheer);
          }
        }), this.reactions.push({
          at: start + length,
          fn: () => {
            gone() || npc.idle(restPose);
          }
        });
      }
      let bubbles = moment === `loss` ? [3] : moment === `win` ? [0, 1, 4] : good && moment === `six` ? [5, 1] : good ? [1, 2] : [];
      bubbles.length && this.reactions.push({
        at: game.time + 1.4 + Math.random() * 0.8,
        fn: () => this.speak(bubbles, !0)
      });
    }
    result(moment) {
      let game = this.g;
      this.resultDone = !0, audio7.result = moment, this.big(moment), moment === `win` && (this.celebrateUntil = game.time + 35, this.hornAt = game.time + 2.5);
    }
    celebrate(dt) {
      let game = this.g,
        venue = this.venue();
      if (!this.drums && venue.p && venue.d < 110 && !audio23.eventClock() && (audio23.eventMusic(`rally-dhol`, venue.p), this.drums = !0), game.time < this.hornAt) return;
      this.hornAt = game.time + 1.6 + Math.random() * 3.2;
      let position = game.playerPos,
        cars = game.traffic.cars.filter((car) => car.two && !car.driver.disposed && car.v.position.distanceTo(position) < 70);
      if (cars.length) {
        let car = cars[Math.random() * cars.length | 0];
        game.traffic.honkBy(car.driver), Math.random() < 0.5 && this.reactions.push({
          at: game.time + 0.35,
          fn: () => game.traffic.honkBy(car.driver)
        });
      } else if (venue.p) {
        let angle = Math.random() * 6.28,
          distance = 25 + Math.random() * 30;
        audio23.horn(`bike`, {
          x: venue.p.x + Math.cos(angle) * distance,
          z: venue.p.z + Math.sin(angle) * distance
        });
      }
    }
    stopDrums() {
      this.drums = !1;
      let clock = audio23.eventClock();
      clock && /rally-dhol/.test(clock.f) && audio23.eventMusic(null);
    }
    line(force) {
      let live = audio7,
        hour = this.g.weather.hour,
        bubbles = live.result === `loss` ? [3] : live.result === `win` ? [0, 1, 4] : hour < 22 ? [0, 1, 2, 4] : [0, 1, 4];
      return this.speak(bubbles, force);
    }
    speak(bubbles, force) {
      let game = this.g,
        crowd = this.fans(26).filter(({
          n: npc
        }) => npc.position.distanceTo(game.playerPos) > 2.5).sort(() => Math.random() - 0.5);
      for (let {
        n: npc
      } of crowd) {
        let kid = npc26.test(npc.charSpec.model),
          pool = npc10(game, `fan`, bubbles, kid);
        if (pool.length && npc27(game, `fan`, pool[Math.random() * pool.length | 0], npc.position, {
          model: npc.charSpec.model,
          ignoreGap: force
        })) return !0;
      }
      return !1;
    }
  },
  /** Whether a pedestrian's model is in the kid/female class a bark line targets (the deployed `Hx`). */
  Hx = (npc) => npc26.test(npc.charSpec.model);
/** The bark-line pool for a pedestrian's model class (the deployed `Ux`). */
function Ux(npc) {
  let model = npc.charSpec.model,
    kid = Hx(npc),
    older = /aunty|saree|elder|labourer|vendor|mechanic|auto/.test(model),
    fits = (speaker) => cast5.has(speaker) === kid && (kid ? older ? speaker === `Neighbour` || speaker === `Commuter` : speaker !== `Neighbour` : !older || speaker === `Local`),
    pool = menus4.filter(([speaker]) => fits(speaker));
  return pool.length ? pool : menus4.filter(([speaker]) => cast5.has(speaker) === kid);
}
/** The no-repeat window for a bark speaker, in seconds (the deployed `Wx`). */
var Wx = 0.25,
  /** The speakers used within the no-repeat window (the deployed `Gx`). */
  Gx = new Set();
/**
 * Pick a bark line the nearby crowd has not just used (the deployed `Kx`): the candidate pool for the pedestrian's
 * model class, minus the speakers in `Gx`; when every speaker has spoken, the window is cleared first.
 */
function Kx(npc) {
  let pool = Ux(npc),
    fresh = pool.filter(([, speaker]) => !Gx.has(speaker));
  if (!fresh.length) {
    for (let [, speaker] of pool) Gx.delete(speaker);
    fresh = pool;
  }
  let chosen = G(fresh);
  return Gx.add(chosen[1]), chosen;
}
/** The stored activity-record key (the deployed `qx`). */
var qx = `nammauru.activities.v1`,
  /** A fresh activity record (the deployed `Jx`). */
  Jx = () => ({
    walls: [],
    signs: [],
    stamps: [],
    cards: [],
    gigs: 0,
    earned: 0,
    best: 0,
    home: null,
    dogs: 0,
    last: null
  }),
  /** The fine for a wall (the deployed `Yx`). */
  Yx = 1500,
  /** The fine for a sign (the deployed `Xx`). */
  Xx = 500,
  /** The fine for a wrong-way run (the deployed `Zx`). */
  Zx = 180,
  /** The gig cooldown (the deployed `Qx`). */
  Qx = 6,
  /** The activity/save director (the deployed `$x`), FIRST PART: the fields and the constructor. */
  $x = class {
    g;
    save;
    kit = null;
    gig = null;
    streak = 0;
    savariOnline = !0;
    events;
    photo;
    snaps = [];
    shops = [];
    homeSpot;
    homeV = null;
    homeMark = null;
    busy = !1;
    sitting = null;
    talked = new WeakSet();
    mood = new WeakMap();
    phone;
    jobs;
    props;
    races;
    t = {
      fine: 0,
      wrong: 0,
      home: 0,
      gigCool: 10,
      nag: 150,
      hint: 0
    };
    fined = new Map();
    snapHint = null;
    extra = [];
    providers = [];
    clothes;
    constructor(game) {
      this.g = game;
      let save = Jx();
      try {
        save = {
          ...save,
          ...JSON.parse(localStorage.getItem(qx) ?? `{}`)
        };
      } catch {}
      this.save = save, Eo(), this.phone = new Phone(game, this, Eo), this.events = new EventDirector(game, this), this.jobs = new JobsManager(game, this), this.props = new PropertyShowroom(game), this.providers.push(() => this.props.action()), this.races = new RaceDirector(game, this), this.providers.push(() => this.races.action()), this.photo = new PhotoMode(game, () => this.score()), new Vx(game), this.build(), this.clothes = new Gg(game, this.save, () => this.persist());
      let pickups = game.combat?.pickups;
      pickups && this.providers.push(() => pickups.action());
      let scooter = pLACES.pgScooter;
      this.homeSpot = {
        x: scooter.x - Math.sin(scooter.ry ?? 0) * 4.5,
        z: scooter.z - Math.cos(scooter.ry ?? 0) * 4.5,
        ry: scooter.ry ?? 0
      }, game.tickers.add((dt) => {
        this.update(dt);
      }), Object.assign(window, {
        __act: this
      });
    }
    build() {
      let game = this.g;
      for (let shop of menus21) {
        if (shop.place) {
          let place = pLACES[shop.place];
          this.shops.push({
            ...shop,
            x: place.x,
            z: place.z
          });
          continue;
        }
        let at = rp(shop.at[0], shop.at[1], 1.1),
          cart = rp(shop.at[0], shop.at[1], 2.6);
        this.shops.push({
          ...shop,
          x: at.x,
          z: at.z
        });
        try {
          let model = library8(`coffee_cart`);
          model.position.set(cart.x, 0.15, cart.z), model.rotation.y = cart.ry + Math.PI, game.r.scene.add(model);
        } catch {}
        let sign = vp(game, {
          pos: new Vector3(cart.x, 0, cart.z),
          normal: new Vector3(),
          ry: cart.ry + Math.PI
        }, xp(shop.name.toUpperCase(), `filter coffee · since morning`, `#7a1f1f`, `#ffe9b0`), 1.8, 0.56, 2.5);
        sign.material.side = 2;
      }
      for (let shop of this.shops) game.markers.push({
        x: shop.x,
        z: shop.z,
        kind: `shop`,
        label: shop.name
      });
    }
    wallAt = 1;
    buildWalls() {
      let game = this.g,
        walls = _p(game, menus11.length, 11, 5.4, 55);
      walls.length < menus11.length / 2 ? this.wallAt = game.time + 2 : (this.wallAt = 1 / 0, walls.forEach((wall, index) => this.snaps.push({
        kind: `wall`,
        id: menus11[index].id,
        title: menus11[index].title,
        wall,
        mesh: vp(game, wall, bp(menus11[index]), 5, 3, 3.1)
      })), _p(game, menus6.length, 23, 2.8, 35, walls).forEach((wall, index) => {
        let [title, sub, colour, accent] = menus6[index];
        this.snaps.push({
          kind: `sign`,
          id: index,
          title,
          wall,
          mesh: vp(game, wall, xp(title, sub, colour, accent), 2.6, 0.82, 3.9)
        });
      }));
    }
    broken = new Set();
    part(key, fn) {
      try {
        fn();
      } catch (error) {
        this.broken.has(key) || (this.broken.add(key), recover6(`ticker`, error));
      }
    }
    update(dt) {
      let game = this.g;
      if (this.part(`phone`, () => this.phone.update(dt)), this.photo.on) return;
      if (game.time > this.wallAt && this.part(`walls`, () => this.buildWalls()), game.story.current && this.part(`missionFirst`, () => {
        this.kit && this.endGig(), this.events.scene && this.events.stop();
      }), this.part(`events`, () => this.events.update(dt, !game.story.current && !game.locked && !this.kit?.aborted)), this.part(`home`, () => this.homeVehicle(dt)), this.part(`fines`, () => this.fines(dt)), this.part(`savari`, () => this.autoSavari(dt)), this.part(`jobs`, () => this.jobs.update(dt)), this.part(`props`, () => this.props.update(dt)), this.sitting) return this.sit(dt);
      if (input.pressed(`KeyP`) && (!game.locked || this.phone.lock)) return this.phone.toggle();
      if (this.phone.busy || this.busy) return;
      if (input.pressed(`KeyO`) && !game.locked) return this.photo.open();
      if (game.locked) return;
      let nearest = this.nearest();
      (this.t.hint -= dt) <= 0 && (this.t.hint = 0.25, this.snapHint = this.snapTarget(!0));
      let hints = [nearest?.hint, this.snapHint ? `[Q] Photograph ${this.snapHint.kind === `wall` ? `mural` : `signboard`}` : ``].filter(Boolean);
      this.prompt(hints.length ? hints.join(`   `) : null), input.pressed(`KeyE`) && nearest && this.run(nearest.act), input.pressed(`KeyQ`) && this.snap();
    }
    prompt(message) {
      this.g.hud.prompt(message ? `` : null, message ?? ``, `activities`);
    }
    async run(action) {
      this.busy = !0, this.prompt(null);
      try {
        await action();
      } catch (error) {
        console.error(error);
      } finally {
        this.busy = !1;
      }
    }
    actions(near) {
      let game = this.g,
        options = [];
      for (let shop of this.shops) options.push({
        x: shop.x,
        z: shop.z,
        r: 3.2,
        hint: `[E] ${shop.kind === `snack` ? `Order a snack` : shop.kind === `chai` ? `By-two chai · ₹10` : `Filter coffee · ₹${shop.menu[0][1]}`}`,
        act: () => this.buy(shop)
      });
      for (let row of menus) {
        let place = map10[row.place],
          ry = place.ry ?? 0;
        options.push({
          x: place.x + Math.cos(ry) * 2.5,
          z: place.z - Math.sin(ry) * 2.5,
          r: 2.2,
          hint: `[E] ${row.label}`,
          act: () => this.sitDown(row.prop)
        });
      }
      let pg = map10.pg;
      options.push({
        x: pg.x,
        z: pg.z,
        r: 2.5,
        hint: `[E] Rest at the PG`,
        act: () => this.rest()
      });
      let home = this.homeSpot;
      this.save.home || options.push({
        x: home.x,
        z: home.z,
        r: 3,
        hint: `[E] Buy a second-hand scooter · ₹${Yx.toLocaleString(`en-IN`)}`,
        act: () => this.buyHome()
      }), qg(game.ride) && game.ride !== this.homeV && options.push({
        x: home.x,
        z: home.z,
        r: 5,
        ride: !0,
        hint: `[E] Park here as your home vehicle`,
        act: () => this.parkHome()
      });
      for (let npc of game.npcs) {
        if (!npc.ambient || npc.down || npc.fighting || npc.mode === `flee`) continue;
        let at = npc.position;
        if (near && (at.x - near.x) ** 2 + (at.z - near.z) ** 2 > 9) continue;
        if (npc.dog) {
          options.push({
            x: at.x,
            z: at.z,
            r: 2,
            hint: `[E] Pet the dog`,
            act: () => this.pet(npc)
          });
          continue;
        }
        let mood = this.mood.get(npc);
        mood === void 0 && this.mood.set(npc, mood = Math.random() < Wx), mood && !this.talked.has(npc) && options.push({
          x: at.x,
          z: at.z,
          r: 2.2,
          hint: `[E] Talk`,
          act: () => this.talk(npc)
        });
      }
      let event = this.events.action();
      event && options.push(event);
      let clothes = this.clothes?.action();
      clothes && options.push(clothes);
      for (let provider of this.providers) {
        let option = provider();
        option && options.push(option);
      }
      return options.concat(this.extra);
    }
    nearest() {
      let game = this.g,
        at = game.playerPos,
        onFoot = !game.ride || Math.abs(game.ride.speed) < 2;
      if (!onFoot) return null;
      let best = null,
        bestD = 1 / 0;
      for (let option of this.actions(at)) {
        if (!!game.ride != !!option.ride || !onFoot) continue;
        let d = Math.hypot(option.x - at.x, option.z - at.z);
        d < option.r && d - (option.bias ?? 0) < bestD && (bestD = d - (option.bias ?? 0), best = option);
      }
      return best;
    }
    faceTo(x, z) {
      let at = this.g.player.position;
      this.g.player.heading = Math.atan2(x - at.x, z - at.z);
    }
    async pose(anim, seconds) {
      let game = this.g,
        player = game.player;
      game.locked = !0, player.loco = !1, player.rig.anim = anim, await new Promise((resolve) => setTimeout(resolve, seconds * 1e3)), player.loco = !0, game.locked = !1;
    }
    buyAt(id) {
      let shop = this.shops.find((entry) => entry.id === id);
      return shop && this.run(() => this.buy(shop));
    }
    async buy(shop) {
      let game = this.g,
        row = shop.menu[0];
      if (shop.menu.length > 1) {
        game.locked = !0;
        let choice = 3;
        try {
          choice = await game.hud.choice(`${shop.name} — what will you have?`, [...shop.menu.slice(0, 3).map(([name, price]) => `${name} · ₹${price}`), `Nothing, just looking`]);
        } finally {
          game.locked = !1;
        }
        if (choice >= Math.min(3, shop.menu.length)) return;
        row = shop.menu[choice];
      }
      game.money < row[1] ? game.hud.say(shop.name, `KaasuPay fail aaytha? Ayyo. Ondu OotaGo order maadkondu baa, naanu kaaythini.`, 2800) : (game.addMoney(-row[1]), hud2.add(shop.kind === `snack` ? `snacks` : shop.kind === `chai` ? `chai` : `coffee`), audio23.play(`coin`), game.health = Math.min(1, game.health + (shop.kind === `snack` ? 0.25 : 0.15)), game.hud.setHealth(game.health), game.hud.toast(`${row[0]} · −₹${row[1]} · feeling better`), collectStamp(row[0]), await game.hud.say(shop.name, G(shop.lines), 2600), shop.stamp && !this.save.stamps.includes(shop.id) && this.collect(`stamps`, shop.id, `Darshini stamp`, shop.name, `Filter coffee at every darshini.`), shop.kind === `chai` && this.learn(21));
    }
    async sitDown(prop) {
      let game = this.g,
        player = game.player,
        model = null;
      try {
        model = library8(prop), model.position.copy(player.position).addScaledVector(new Vector3(Math.sin(player.heading), 0, Math.cos(player.heading)), -0.1), model.rotation.y = player.heading + (prop === `chair_plastic` || prop.startsWith(`stool`) ? Math.PI : 0), game.r.scene.add(model);
      } catch {}
      game.locked = !0, player.loco = !1, this.sitting = {
        obj: model,
        t: 0,
        thought: 6
      };
    }
    sit(dt) {
      let game = this.g,
        player = game.player,
        sitting = this.sitting;
      player.rig.anim = `sit`, player.rig.root.position.y = player.position.y + (sitting.obj ? 0.45 : 0.15), sitting.t += dt, game.health = Math.min(1, game.health + dt * 0.02), game.hud.setHealth(game.health), this.prompt(`[E] Get up`), (sitting.thought -= dt) <= 0 && (sitting.thought = 14, game.hud.toast(G(menus7), 3600));
      let axis = input.axis();
      sitting.t > 0.4 && (input.pressed(`KeyE`, `Space`) || axis.x || axis.y) && (sitting.obj?.removeFromParent(), this.sitting = null, player.loco = !0, game.locked = !1, this.prompt(null));
    }
    async pet(npc) {
      let game = this.g,
        at = npc.position;
      npc.idle(), npc.face(game.player.position.x, game.player.position.z), this.faceTo(at.x, at.z), audio23.play(`bark`, {
        pos: at,
        vol: 0.4,
        pitch: 1.3
      });
      let thought = menus2[Math.abs(Math.floor(at.x * 7 + at.z * 13)) % menus2.length];
      game.hud.toast(`${thought} ${G(menus10)}.`, 3e3), this.save.dogs++, hud2.add(`dogs`), game.health = Math.min(1, game.health + 0.05), game.hud.setHealth(game.health), this.save.dogs === 10 && (game.hud.toast(`Ten street dogs petted. The whole street knows you now.`, 4e3), game.addMoney(50)), this.persist(), await this.pose(`idle`, 1.5), npc.linger = 1.5;
    }
    async talk(npc) {
      let game = this.g,
        at = npc.position;
      npc.idle(`talk`), npc.face(game.player.position.x, game.player.position.z), this.faceTo(at.x, at.z), game.player.rig.anim = `talk`;
      let [speaker, line] = Kx(npc);
      this.talked.add(npc), await game.hud.say(speaker, line, 3e3), this.learnChance(0.4, speaker), npc.linger = 1, npc.idle();
    }
    async rest() {
      let game = this.g;
      game.locked = !0;
      try {
        await game.hud.fade(!0, 700), game.health = 1, game.hud.setHealth(1), this.persist(), await new Promise((resolve) => setTimeout(resolve, 500)), await game.hud.fade(!1, 700);
      } finally {
        game.locked = !1;
      }
      game.hud.say(`Shobha Aunty`, G([`Rest aaytha? Good. Eleven-ge lights off, Arjun. Eleven.`, `Rent fifth-ge kodbeku. Sixth alla. Fifth.`, `Scooter olage tharbeda. Nee yochane maadthirodu nanage kaanisthide.`]), 3e3), game.hud.toast(`Rested. Health full. Progress saved.`);
    }
    buyHome() {
      let game = this.g;
      game.money < Yx ? game.hud.say(`Shobha Aunty`, `Nanna nephew scooter. Fixed price, bargaining illa. Duddu thagondu baa, kathe alla.`, 3e3) : (game.addMoney(-1500), this.save.home = `scooter`, this.persist(), this.homeV = null, this.t.home = 0, game.hud.say(`Shobha Aunty`, `Olle scooter. Horn kelsa maadutte, brake "adjust". Yaavaglu illene kaaythirutte.`, 3200));
    }
    parkHome() {
      let ride = this.g.ride;
      this.save.home = ride.model.kind, this.homeV = ride, this.persist(), this.g.hud.toast(`Home vehicle set. It will wait for you outside the PG.`);
    }
    homeVehicle(dt) {
      let game = this.g,
        spot = this.homeSpot;
      if (!this.save.home || (this.t.home -= dt) > 0) return;
      this.t.home = 1;
      let stale = !this.homeV || !game.vehicles.has(this.homeV),
        at = game.playerPos,
        distance = Math.hypot(at.x - spot.x, at.z - spot.z);
      stale && distance < 120 && distance > 6 && !game.story.current && (this.homeV = game.spawnVehicle(this.save.home, new Vector3(spot.x, 0, spot.z), spot.ry, 42)), this.homeMark || (this.homeMark = {
        x: spot.x,
        z: spot.z,
        kind: `vehicle`,
        label: `Home vehicle`
      }, game.markers.push(this.homeMark)), this.homeV && game.vehicles.has(this.homeV) && (this.homeMark.x = this.homeV.position.x, this.homeMark.z = this.homeV.position.z);
    }
    fines(dt) {
      let game = this.g,
        ride = game.ride;
      if ((this.t.fine -= dt) > 0) return;
      if (this.t.fine = 0.25, !ride || game.story.current) {
        this.t.wrong = Math.max(0, this.t.wrong - 0.25), this.sigIn.clear();
        return;
      }
      let edge = gp(ride.position.x, ride.position.z);
      if (this.signals(ride, edge), Math.abs(ride.speed) < 5) {
        this.t.wrong = Math.max(0, this.t.wrong - 0.25);
        return;
      }
      let dir = Math.sign(ride.speed),
        fx = Math.sin(ride.heading) * dir,
        fz = Math.cos(ride.heading) * dir;
      edge && (edge.e.oneWay && edge.d < edge.e.width / 2 + 1 && fx * edge.dx + fz * edge.dz < -0.5 ? (this.t.wrong += 0.25) > Qx && (this.t.wrong = -20, this.challan(`Wrong-side driving`, edge.e.name)) : this.t.wrong = this.t.wrong < 0 ? this.t.wrong + 0.25 : Math.max(0, this.t.wrong - 0.25));
    }
    sigIn = new Map();
    signals(ride, edge) {
      let game = this.g,
        at = ride.position,
        moving = Math.abs(ride.speed) > 1.5,
        dir = Math.sign(ride.speed) || 1,
        fx = Math.sin(ride.heading) * dir,
        fz = Math.cos(ride.heading) * dir,
        lightFor = (id) => moving ? game.traffic.lightFor(id, Math.atan2(fx, fz)) : null;
      if (edge && at.y > -1.2 && at.y < 2.5) for (let node of [hp(edge.e.a), hp(edge.e.b)]) {
        if (!node.signal || Math.hypot(node.x - at.x, node.z - at.z) > 6) continue;
        let record = this.sigIn.get(node.id);
        record ? moving ? record.light === null && (record.light = lightFor(node.id), record.fx = fx, record.fz = fz) : record.light = null : this.sigIn.set(node.id, {
          light: lightFor(node.id),
          fx,
          fz,
          x: node.x,
          z: node.z,
          name: edge.e.name
        });
      }
      for (let [id, record] of this.sigIn) {
        if (Math.hypot(record.x - at.x, record.z - at.z) <= 7) continue;
        this.sigIn.delete(id);
        let crossed = fx * record.fz - fz * record.fx > 0.5;
        record.light !== `red` || crossed || (this.fined.get(id) ?? -99) > game.time - 20 || (this.fined.set(id, game.time), this.challan(`Signal jump`, record.name));
      }
    }
    lastChallan = -1 / 0;
    challans = 0;
    challan(text, name) {
      let game = this.g;
      if (game.time - this.lastChallan < Zx) return;
      this.lastChallan = game.time;
      let fine = Math.min(Xx, Math.max(0, game.money));
      fine && (game.addMoney(-fine), hud2.add(`fines`, fine)), hud2.add(`challans`), this.challans++ === 0 ? game.hud.notify(`KaasuPay`, `e-Challan · ₹${Xx}`, `${text}${name ? ` on ${name}` : ``}. ${fine ? `Auto-debited.` : `Wallet empty, so it is pending. Forever.`} Have a nice day.`) : game.hud.toast(`📸 e-Challan ₹${Xx} · ${text}${fine ? `` : ` (pending)`}`, 3e3), this.persist();
    }
    async startGig(kind) {
      let game = this.g;
      if (this.kit || game.story.current) return;
      let director = this.kit = new StoryDirector(game);
      this.gig = kind;
      let result = null;
      try {
        result = await n_[kind].run(director, this);
      } catch (error) {
        error instanceof Fail ? (this.streak = 0, game.hud.notify(n_[kind].app, `${n_[kind].brand} · gig lost`, error.message), game.hud.beat(kind === `savari` || kind === `zippy` ? `Ride lost` : `Order lost`, error.message, `bad`), audio23.play(`fail`, {
          vol: 0.5
        })) : error instanceof MissionAbort || console.error(error);
      } finally {
        director.end(), this.kit === director && (this.kit = null, this.gig = null), this.t.gigCool = 6, this.restoreObjective();
      }
      result && this.payout(kind, result);
    }
    endGig() {
      this.kit?.end();
    }
    payout(kind, result) {
      let game = this.g,
        entry = n_[kind],
        tip = result.rating >= 4.5 ? Math.round(result.base * 0.2 / 5) * 5 + 5 : result.rating >= 3.5 ? 5 : 0,
        rain = game.weather.rain > 0.3 ? Math.round(result.base * 0.25) : 0,
        rush = (kind === `savari` || kind === `zippy`) && isShift(game.weather.hour) ? Math.round(result.base * 0.2) : 0;
      this.streak++;
      let streak = this.streak % 3 == 0 ? 25 * this.streak : 0,
        total = result.base + tip + rain + rush + streak;
      game.addMoney(total);
      let labels = [`₹${result.base} fare`, tip && `₹${tip} tip`, rain && `₹${rain} rain bonus`, rush && `₹${rush} rush hour`, streak && `₹${streak} streak ×${this.streak}`, `${result.rating.toFixed(1)} rating`, result.note].filter(Boolean);
      game.hud.notify(entry.app, `${entry.brand} · +₹${total}`, labels.join(` · `)), game.hud.beat(kind === `savari` || kind === `zippy` ? `Ride complete` : `Delivered`, `${result.rating.toFixed(1)} rating${tip ? ` · ₹${tip} tip` : ``}${streak ? ` · streak ×${this.streak}` : ``}`, `good`, total), this.save.gigs++, hud2.add(`gigs`), this.save.earned += total, hud2.add(`earned`, total), this.save.best = Math.max(this.save.best, this.streak), this.persist();
    }
    autoSavari(dt) {
      let game = this.g,
        ride = game.ride;
      !ride || ride.model.kind !== `auto` || this.kit || game.story.current || !this.savariOnline ? this.t.gigCool = Math.max(this.t.gigCool, 4) : (this.t.gigCool -= dt) <= 0 && Math.abs(ride.speed) > 2 && this.startGig(`savari`);
    }
    restoreObjective() {
      let story = this.g.story;
      if (story.current) return;
      let next = vg[story.save.next];
      this.g.hud.setObjective(next ? `Next: <b>${next.title}</b> — ${next.hint}` : `Chapter 1 complete. Koramangala is yours to explore.`);
    }
    gigRows() {
      let game = this.g,
        autoRide = game.ride?.model.kind === `auto`,
        two = qg(game.ride),
        free = !game.story.current,
        row = (key, kind, sub, off = !1) => ({
          key,
          title: n_[kind].brand,
          sub,
          color: n_[kind].color,
          off: off || !free || !!this.kit,
          run: () => this.startGig(kind)
        }),
        rows = [row(`1`, `ootago`, `${n_.ootago.blurb}${this.streak ? ` · streak ${this.streak}` : ``}`), row(`2`, `tenminit`, n_.tenminit.blurb), {
          ...row(`3`, `savari`, autoRide ? this.savariOnline ? `Online: passengers wave you down. Tap to go offline` : `Offline. Tap to go online` : `Get an auto first · auto stand marked on map`),
          off: !free || !!this.kit && this.gig !== `savari`,
          run: () => {
            autoRide ? (this.savariOnline = !this.savariOnline, this.savariOnline || this.endGig(), game.hud.beat(`Nimma Savari ${this.savariOnline ? `online` : `offline`}`, this.savariOnline ? `Drive around: passengers will wave you down` : ``, `info`)) : this.markFor(`autoStand`, `Auto stand`);
          }
        }, row(`4`, `zippy`, two ? n_.zippy.blurb : `Get on a bike or scooter first`, !two)];
      return this.kit && rows.push({
        key: `5`,
        title: this.jobs.job ? `End ${this.jobs.name}` : `Cancel current gig`,
        sub: this.jobs.job ? `Level ${this.jobs.level} · T in the vehicle too` : `${n_[this.gig].brand} · streak resets`,
        color: `#ff4b55`,
        off: !1,
        run: () => {
          this.streak = 0, this.endGig();
        }
      }), free || rows.forEach(item => item.sub = `Busy with a mission. Gigs after.`), rows;
    }
    markPlace(kind, label) {
      this.markFor(kind, label);
    }
    markFor(kind, label) {
      let spot = map10[kind];
      this.g.hud.setWaypoint(spot.x, spot.z, label);
    }
    snapTarget(requireFresh = !1) {
      let camera = this.g.r.camera,
        pos = camera.position,
        best = null,
        bestScore = 1 / 0;
      for (let snap of this.snaps) {
        if (requireFresh && (snap.kind === `wall` ? this.save.walls.includes(snap.id) : this.save.signs.includes(snap.id))) continue;
        let mesh = snap.mesh.position,
          dist = pos.distanceTo(mesh);
        if (dist > (snap.kind === `wall` ? 34 : 24) || !npc25(this.g, mesh.x, mesh.z, 0) || new N().subVectors(pos, mesh).setY(0).normalize().dot(snap.wall.normal) < 0.3) continue;
        let projected = mesh.clone().project(camera);
        if (Math.abs(projected.x) > 0.7 || Math.abs(projected.y) > 0.8 || projected.z > 1) continue;
        let dir = new N().subVectors(mesh, pos).normalize();
        if (this.g.phys.rayStatic(pos, dir, dist) < dist - 0.8) continue;
        let score = Math.hypot(projected.x, projected.y) + dist / 60;
        score < bestScore && (bestScore = score, best = snap);
      }
      return best;
    }
    snap() {
      let target = this.snapTarget();
      if (Do(), hud2.add(`photos`), audio23.play(`camera`), !target) this.g.hud.toast(`Nice photo. No mural or odd signboard in frame, though.`);
      else if (target.kind === `wall`) {
        if (this.save.walls.includes(target.id)) return this.g.hud.toast(`"${target.title}" is already in your gallery.`);
        this.collect(`walls`, target.id, `Namma Walls`, target.title, `Mural photographed. Reelu-ready.`);
      } else {
        if (this.save.signs.includes(target.id)) return this.g.hud.toast(`Already got this signboard.`);
        this.collect(`signs`, target.id, `Signboard Hunt`, target.title, menus6[target.id][1]);
      }
    }
    collect(kind, id, name, title, text, extra = ``) {
      let list = this.save[kind];
      list.push(id);
      let cap = {
        walls: menus11.length,
        signs: menus6.length,
        stamps: menus21.filter(e => e.stamp).length,
        cards: menus3.length
      }[kind];
      Oo(`${name} · ${list.length}/${cap}`, title, text, extra, 3800, kind === `cards` ? cardArtFor(id) : null), audio23.play(`pickup`);
      let reward = {
        walls: 250,
        signs: 150,
        stamps: 200,
        cards: 100
      }[kind];
      if (list.length === cap || kind !== `stamps` && list.length % 5 == 0) {
        let amount = list.length === cap ? reward * 3 : reward;
        setTimeout(() => {
          this.g.addMoney(amount), this.g.hud.toast(`${name} milestone · +₹${amount}${list.length === cap ? ` · full set, sakkath!` : ``}`, 4e3);
        }, 1500);
      }
      this.persist();
    }
    learn(id, source = ``) {
      if (this.save.cards.includes(id)) return !1;
      let [kn, art, en] = menus3[id];
      return this.save.last = id, this.collect(`cards`, id, `Swalpa Kannada`, kn, `${en}${source ? ` · learned from a ${source.toLowerCase()}` : ``}`, art), !0;
    }
    learnChance(chance, source = ``) {
      let pool = menus3.map((e, t) => t).filter(e => !this.save.cards.includes(e));
      pool.length && Math.random() < chance && this.learn(G(pool), source);
    }
    score() {
      let save = this.save,
        found = save.walls.length + save.signs.length + save.stamps.length + save.cards.length,
        total = menus11.length + menus6.length + 3 + menus3.length;
      return `Local score ${Math.round(found / total * 100)}% · ${save.walls.length} walls · ${save.cards.length} Kannada cards · ${save.gigs} gigs`;
    }
    persist() {
      if (!menus17()) {
        try {
          localStorage.setItem(qx, JSON.stringify(this.save));
        } catch {}
        this.g.story.persist();
      }
    }
  };
/** The screen-space scratch vector for the way-out arrow (the deployed `vector10`). */
var wayoutVec = new N(),
  wayoutEl = null,
  wayoutOn = !1;
/** Build the on-screen "way out" arrow element (the deployed `rS`). */
function makeWayout() {
  wayoutEl = document.createElement(`div`), wayoutEl.className = `nu-wayout`, wayoutEl.innerHTML = `<i></i><span></span>`;
  let style = document.createElement(`style`);
  style.textContent = `.nu-wayout{position:fixed;left:0;top:0;z-index:5;pointer-events:none;display:flex;align-items:center;gap:6px;
    font:600 13px/1 'Inter Tight',system-ui,sans-serif;color:#eafff4;text-shadow:0 1px 3px #000c;opacity:0;transition:opacity .4s;will-change:transform}
  .nu-wayout.on{opacity:.92}
  .nu-wayout i{width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-bottom:14px solid #3fdc8a;filter:drop-shadow(0 1px 2px #000a)}
  .nu-wayout span{background:#0b2a1ccc;border:1px solid #3fdc8a88;border-radius:4px;padding:4px 7px;white-space:nowrap}`, document.head.append(style), document.getElementById(`ui`)?.append(wayoutEl) ?? document.body.append(wayoutEl);
}
/** Position the way-out arrow from a world point (the deployed `iS`). */
function updateWayout(projector, point, label = `Way out`) {
  if (!point) {
    wayoutOn && wayoutEl && (wayoutEl.classList.remove(`on`), wayoutOn = !1);
    return;
  }
  wayoutEl || makeWayout();
  let el = wayoutEl;
  wayoutOn ||= (el.classList.add(`on`), !0);
  let labelEl = el.lastElementChild;
  labelEl.textContent !== label && (labelEl.textContent = label);
  let width = innerWidth,
    height = innerHeight;
  wayoutVec.copy(point).project(projector);
  let behind = wayoutVec.z > 1,
    x = wayoutVec.x,
    y = wayoutVec.y;
  behind && (x = -x, y = -y);
  let lift = 0.1,
    dist = Math.hypot(x / 0.72, (y - lift) / 0.5),
    inside = !behind && dist < 1;
  if (!inside) {
    let scale = 1 / Math.max(dist, 0.001);
    x *= scale, y = lift + (y - lift) * scale;
  }
  let px = (x * 0.5 + 0.5) * width,
    py = (-y * 0.5 + 0.5) * height,
    rotation = inside ? Math.PI : Math.atan2(x, y);
  el.style.transform = `translate(${(px - 40).toFixed(0)}px, ${(py - 12).toFixed(0)}px)`, el.firstElementChild.style.transform = `rotate(${rotation.toFixed(2)}rad)`;
}
/** The interior-cloth tuning constants, the faded-name set and the collision mask (the deployed `aS`/`oS`/`sS`/`cS`/`lS`/`vehicle33`). */
var aS = 12,
  oS = 42,
  sS = 80,
  cS = 0.15,
  lS = new Set([`oho`, `karadi`, `samaja`]),
  vehicle33 = vehicle3(vehicle5.STATIC, 65535),
  clothMaterialCache = null;
/** Build (once) the interior cloth material whose fade dither hides geometry between the camera and the head (the deployed `fS`). */
function makeClothMaterial() {
  if (clothMaterialCache) return clothMaterialCache;
  let material = new M({
    vertexColors: !0,
    roughness: 0.92,
    metalness: 0,
    side: 2
  });
  return material.onBeforeCompile = shader => {
    shader.uniforms.uClCam = library17.cam, shader.uniforms.uClHead = library17.head, shader.vertexShader = shader.vertexShader.replace(`#include <common>`, `#include <common>
varying vec3 vClW;`).replace(`#include <begin_vertex>`, `#include <begin_vertex>
vClW = (modelMatrix * vec4(transformed, 1.0)).xyz;`), shader.fragmentShader = shader.fragmentShader.replace(`#include <common>`, `#include <common>
uniform vec3 uClCam, uClHead;
varying vec3 vClW;`).replace(`#include <clipping_planes_fragment>`, `#include <clipping_planes_fragment>
        vec3 cab = uClHead - uClCam, crel = vClW - uClCam;
        float cL = max(length(cab), 0.01), cal = dot(crel, cab) / cL, cperp = length(crel - cab * (cal / cL));
        float cf = (1.0 - smoothstep(0.3, 0.6, cperp)) * smoothstep(0.0, 0.2, cal) * (1.0 - smoothstep(cL - 0.4, cL, cal));
        cf = max(cf, 1.0 - smoothstep(0.7, 1.2, length(crel)));
        if (cf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`);
  }, material.customProgramCacheKey = () => `interior-cloth`, clothMaterialCache = material;
}
/** Build the interior-matte material with the wet look disabled (the deployed `pS`). */
function makeInteriorMatte(envMap) {
  let material = new M({
    vertexColors: !0,
    roughness: 0.88,
    metalness: 0,
    envMap,
    envMapIntensity: 0.12
  });
  return material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace(`#include <lights_physical_fragment>`, ShaderChunk.lights_physical_fragment.replace(`nuLook.wet.x > 0.001`, `false`));
  }, material.customProgramCacheKey = () => `interior-matte`, material;
}
/** Rotate a local (forward `t`, side `n`) offset by a place's heading (the deployed `mS`). */
function localOffset(place, t, n) {
  let r = Math.cos(place.ry),
    i = Math.sin(place.ry);
  return {
    x: place.x + t * r + n * i,
    z: place.z - t * i + n * r
  };
}
/** The enterable-interior manager: landmark interiors, their materials, light and camera (the deployed `hS`). */
var InteriorManager = class {
  g;
  live = new Map();
  k = 0;
  cur = null;
  scan = 0;
  t = 0;
  cam = {
    on: !1,
    dist: 4.6,
    height: 1.55
  };
  extra = new Map();
  lms;
  ambT = 0;
  fill = new PointLight(16769200, 0, 11, 1.5);
  wasIn = !1;
  outK = 0;
  outInst = null;
  constructor(game) {
    this.g = game, this.lms = mapData.landmarks.flatMap(entry => PLACE_CONFIGS[entry.kind] ? [{
      id: entry.kind,
      lm: entry,
      def: PLACE_CONFIGS[entry.kind]
    }] : []), game.tickers.add(fn => {
      this.update(fn);
    }), game.r.scene.add(this.fill), Object.assign(window, {
      __int: this
    });
  }
  mats() {
    let base = createLibraryMaterials(this.g.r.renderer),
      extra = this.extra;
    if (!extra.size) {
      let env = base.env;
      extra.set(`steel`, new MeshStandardMaterial({
        vertexColors: !0,
        metalness: 0.9,
        roughness: 0.3,
        envMap: env,
        envMapIntensity: 1.2
      })), extra.set(`tube`, new MeshBasicMaterial({
        vertexColors: !0,
        toneMapped: !1,
        color: new Color(2.4, 2.4, 2.5)
      })), extra.set(`fanBlade`, new MeshStandardMaterial({
        color: 6965808,
        roughness: 0.7
      })), extra.set(`fanHub`, new MeshStandardMaterial({
        color: 13617592,
        roughness: 0.6,
        metalness: 0.2
      })), extra.set(`daylight`, new MeshBasicMaterial({
        vertexColors: !0,
        toneMapped: !1
      })), extra.set(`neon`, new MeshBasicMaterial({
        vertexColors: !0,
        toneMapped: !1,
        color: new Color(2.2, 2.2, 2.2)
      })), extra.set(`cloth`, makeClothMaterial()), extra.set(`matte`, makeInteriorMatte(env));
    }
    let mats = {
      ...base
    };
    for (let [key, material] of extra) mats[key] = material;
    return mats;
  }
  build(name, place, def) {
    let startedAt = performance.now(),
      game = this.g,
      room = new City(place, name.length * 31 + 7),
      placedNpcs = [];
    room.near = (x, z, radius, floor = 0) => {
      let local = localOffset(place, x, z),
        radiusSq = radius * radius,
        level = cS + floor,
        hits = point => Math.abs(point.y - level) < 2.3 && (point.x - local.x) ** 2 + (point.z - local.z) ** 2 < radiusSq;
      if (!game.ride && hits(game.playerPos)) return !0;
      for (let npc of game.npcs) if (!placedNpcs.includes(npc) && !npc.dog && hits(npc.position)) return !0;
      return !1;
    };
    let mats = this.mats();
    City.mats = mats;
    let splitDetail = Batch.splitDetail;
    Batch.splitDetail = !1;
    try {
      def.build(room, game);
    } finally {
      Batch.splitDetail = splitDetail;
    }
    let materials = {
      ...mats
    };
    room.decor && (materials.decor = new M({
      map: room.decor.tex,
      emissiveMap: room.decor.tex,
      emissive: 16777215,
      emissiveIntensity: 0.55,
      roughness: 0.8
    }), room.dispose.push(() => {
      room.decor.tex.dispose(), materials.decor.dispose();
    }));
    let group = room.b.toObject(`interior ` + name, materials, !1, PART_INDEX);
    for (let child of group.children) child.castShadow = !1, child.receiveShadow = !1;
    for (let object of room.live) group.add(object);
    for (let instance of room.instances()) group.add(instance);
    group.position.set(place.x, cS, place.z), group.rotation.y = place.ry, game.r.scene.add(group);
    let colliders = room.cols.map(entry => this.collider(place, entry)),
      routes = [],
      npcs = room.npcs.map(entry => {
        let local = localOffset(place, entry.x, entry.z),
          spec = typeof entry.spec == `function` ? entry.spec() : entry.spec,
          npc = new npc16(game, spec, new N(local.x, cS + (entry.y ?? 0), local.z), place.ry + entry.ry, {
            ambient: !1
          });
        return entry.name && (npc.name = entry.name, npc.staff = !entry.cast), npc.idle(entry.anim ?? `idle`), (entry.anim === `chair` || entry.anim === `sittalk` || entry.anim === `sitread` || entry.anim === `sittext`) && npc.sit(0.45), entry.path?.length && routes.push({
          n: npc,
          pts: entry.path.map(([x, z]) => localOffset(place, x, z)),
          k: 0,
          wait: 1 + Math.random() * 4,
          going: !1,
          anim: entry.anim ?? `idle`
        }), npc;
      });
    placedNpcs = npcs, routes.length && room.tick.push(dt => {
      for (let route of routes) {
        if (route.going || (route.wait -= dt) > 0 || route.n.disposed) continue;
        route.going = !0, route.k = (route.k + 1) % route.pts.length;
        let point = route.pts[route.k];
        route.n.goTo(point.x, point.z, 1.05 + Math.random() * 0.25).then(() => {
          route.going = !1, route.wait = 2.5 + Math.random() * 6, route.n.disposed || route.n.idle(route.anim);
        });
      }
    });
    let actions = room.actions.map(entry => {
        let local = localOffset(place, entry.x, entry.z);
        if (entry.level === void 0) return {
          x: local.x,
          z: local.z,
          r: entry.r,
          hint: entry.hint,
          act: entry.act
        };
        let level = cS + entry.level;
        return {
          get x() {
            return Math.abs(game.playerPos.y - level) < 1.4 ? local.x : 1e9;
          },
          z: local.z,
          r: entry.r,
          hint: entry.hint,
          act: entry.act
        };
      }),
      extraAct = window.__act;
    return extraAct && extraAct.extra.push(...actions), console.log(`[interior] ${name}: ${Math.round(room.b.tris_count() / 1e3)}k tris, ${group.children.length} meshes, ${colliders.length} colliders, ${npcs.length} people, ${Math.round(performance.now() - startedAt)} ms`), {
      lm: place,
      def: def,
      room: room,
      group: group,
      cols: colliders,
      npcs: npcs,
      actions: actions,
      t: 0
    };
  }
  collider(place, entry) {
    let local = localOffset(place, entry.x, entry.z),
      half = entry.h / 2,
      y = (entry.y0 ?? 0) + cS,
      angle = place.ry + (entry.ry ?? 0),
      quat = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), angle).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), entry.rx ?? 0));
    return this.g.phys.world.createCollider(rapier.ColliderDesc.cuboid(entry.w / 2, half, entry.d / 2).setTranslation(local.x, y + half, local.z).setRotation({
      x: quat.x,
      y: quat.y,
      z: quat.z,
      w: quat.w
    }).setFriction(0.6).setCollisionGroups(vehicle33));
  }
  drop(key) {
    let instance = this.live.get(key);
    if (!instance) return;
    let game = this.g;
    for (let collider of instance.cols) game.phys.world.removeCollider(collider, !1);
    for (let npc of instance.npcs) npc.dispose();
    let act = window.__act;
    act && (act.extra = act.extra.filter(entry => !instance.actions.includes(entry))), game.r.scene.remove(instance.group), instance.group.traverse(node => {
      let mesh = node;
      mesh.isMesh && mesh.geometry.userData.own !== !1 && mesh.geometry.dispose();
    });
    for (let cleanup of instance.room.dispose) cleanup();
    this.outInst === instance && (this.outInst = null), this.live.delete(key), console.log(`[interior] ${key} dropped`);
  }
  tp(id, x, z, turn = Math.PI) {
    let entry = this.lms.find(item => item.id === id);
    if (!entry) return;
    let local = localOffset(entry.lm, x, z);
    this.g.ride && this.g.exitVehicle(), this.g.player.teleport(new N(local.x, cS, local.z), entry.lm.ry + turn), this.g.cam.yaw = entry.lm.ry + turn + Math.PI, this.g.cam.snap();
  }
  spawnAt(id) {
    let entry = this.lms.find(item => item.id === id),
      spawn = entry?.def.spawn;
    if (!entry || !spawn) return null;
    this.force(id);
    let local = localOffset(entry.lm, spawn.x, spawn.z);
    return {
      x: local.x,
      z: local.z,
      ry: entry.lm.ry + spawn.face
    };
  }
  where(point) {
    for (let instance of this.live.values()) {
      let cos = Math.cos(instance.lm.ry),
        sin = Math.sin(instance.lm.ry),
        dx = point.x - instance.lm.x,
        dz = point.z - instance.lm.z,
        lx = dx * cos - dz * sin,
        lz = dx * sin + dz * cos,
        inside = instance.room.inside;
      if (lx > inside.x0 && lx < inside.x1 && lz > inside.z0 && lz < inside.z1 && (inside.y1 === void 0 || point.y - cS < inside.y1)) return {
        inst: instance,
        lx: lx,
        lz: lz
      };
    }
    return null;
  }
  entry(point, dir, maxDist) {
    let best = 1 / 0;
    for (let instance of this.live.values()) {
      let cos = Math.cos(instance.lm.ry),
        sin = Math.sin(instance.lm.ry),
        inside = instance.room.inside,
        px = (point.x - instance.lm.x) * cos - (point.z - instance.lm.z) * sin,
        pz = (point.x - instance.lm.x) * sin + (point.z - instance.lm.z) * cos;
      if (px > inside.x0 && px < inside.x1 && pz > inside.z0 && pz < inside.z1) continue;
      let dx = dir.x * cos - dir.z * sin,
        dz = dir.x * sin + dir.z * cos,
        near = 0,
        far = maxDist,
        miss = !1;
      for (let [origin, delta, min, max] of [[px, dx, inside.x0, inside.x1], [pz, dz, inside.z0, inside.z1]]) {
        if (Math.abs(delta) < 1e-6) {
          (origin < min || origin > max) && (miss = !0);
          continue;
        }
        let t0 = (min - origin) / delta,
          t1 = (max - origin) / delta;
        near = Math.max(near, Math.min(t0, t1)), far = Math.min(far, Math.max(t0, t1));
      }
      miss || near >= far || point.y + dir.y * near - cS > (inside.y1 ?? 3.5) || (best = Math.min(best, near));
    }
    return best;
  }
  snap() {
    this.scan = 0;
  }
  force(id) {
    let entry = this.lms.find(item => item.id === id);
    entry && !this.live.has(id) && this.live.set(id, this.build(id, entry.lm, entry.def));
  }
  has(id) {
    return this.live.has(id);
  }
  warm(instance) {
    let group = instance.group,
      show = () => {
        group.visible = !0;
      };
    group.visible = !1;
    let r = this.g.r,
      previous = r.renderer.getRenderTarget();
    r.adoptScene?.(), r.renderer.setRenderTarget(r.composer.renderTarget1);
    try {
      r.renderer.compileAsync(group, r.camera, r.scene).then(show, show);
    } catch {
      show();
    }
    r.renderer.setRenderTarget(previous), setTimeout(show, 1500);
  }
  resident(kind, name) {
    return this.force(kind), this.live.get(kind)?.npcs.find(npc => npc.name === name && !npc.disposed) ?? null;
  }
  people(kind) {
    return this.force(kind), this.live.get(kind)?.npcs.filter(npc => !npc.disposed) ?? [];
  }
  get current() {
    return this.cur?.lm.kind ?? null;
  }
  inT = 0;
  wo = new Vector3();
  guide(pos, dt) {
    let game = this.g;
    if (this.inT = pos && !game.locked && !game.camShot ? this.inT + dt : 0, this.inT < 5 || !pos) {
      updateWayout(game.r.camera, null);
      return;
    }
    let room = pos.inst.room,
      height = game.playerPos.y - cS,
      x = 0,
      z = 0,
      level = 0,
      label = `Way out`,
      best = 1 / 0;
    if (height > 1.6 && room.stairHeads.length) {
      for (let stair of room.stairHeads) {
        let score = Math.hypot(stair.x - pos.lx, stair.z - pos.lz) + Math.abs(stair.level - height) * 3;
        score < best && (best = score, x = stair.x, z = stair.z, level = stair.level);
      }
      if (label = `Stairs down`, Math.hypot(x - pos.lx, z - pos.lz) < 1.2) {
        updateWayout(game.r.camera, null);
        return;
      }
    } else {
      for (let door of room.doors) {
        if (door.level > 0.5 || door.kind === `locked` || door.kind === `action` || door.w < 0.75) continue;
        let ox = Math.sin(door.ry) * 1.6,
          oz = Math.cos(door.ry) * 1.6,
          inside = room.inside,
          outside = (px, pz) => px < inside.x0 || px > inside.x1 || pz < inside.z0 || pz > inside.z1;
        if (!outside(door.x + ox, door.z + oz) && !outside(door.x - ox, door.z - oz)) continue;
        let distance = Math.hypot(door.x - pos.lx, door.z - pos.lz);
        distance < best && (best = distance, x = door.x, z = door.z);
      }
      if (best === 1 / 0 || best < 1.4) {
        updateWayout(game.r.camera, null);
        return;
      }
    }
    let target = localOffset(pos.inst.lm, x, z);
    updateWayout(game.r.camera, this.wo.set(target.x, cS + level + 1.9, target.z), label);
  }
  setClock(hour) {
    this.g.q.has(`hour`) || this.g.weather.setClock(hour);
  }
  update(dt) {
    let game = this.g;
    this.t += dt;
    let player = game.playerPos;
    if ((this.scan -= dt) <= 0) {
      this.scan = 0.4;
      for (let entry of this.lms) {
        let distance = Math.hypot(entry.lm.x - player.x, entry.lm.z - player.z),
          live = this.live.has(entry.id);
        if (!live && distance < (entry.def.buildR ?? oS)) {
          let instance = this.build(entry.id, entry.lm, entry.def);
          this.live.set(entry.id, instance), distance > 15 && this.warm(instance);
        } else live && distance > (entry.def.buildR ? entry.def.buildR + 20 : sS) && this.drop(entry.id);
      }
    }
    this.extra.get(`daylight`)?.color.setScalar(1.25 * (1 - 0.88 * game.r.lamps));
    for (let instance of this.live.values()) for (let tick of instance.room.tick) tick(dt, this.t);
    let inside = game.ride ? null : this.where(player);
    this.cur = inside?.inst ?? null, this.guide(inside, dt);
    for (let instance of this.live.values()) {
      let shown = instance === this.cur || !lS.has(instance.lm.kind) ? 2 : +(instance.lm.kind === `oho` && Math.hypot(instance.lm.x - player.x, instance.lm.z - player.z) < 26);
      instance.shown !== shown && (instance.shown = shown, instance.npcs.forEach((npc, index) => {
        npc.rig.root.visible = shown === 2 || shown === 1 && index % 2 == 0;
      }));
    }
    let target = +!!inside;
    if (!!inside !== this.wasIn && (this.wasIn = !!inside, audio23.indoor(this.wasIn), this.ambT = 0), inside && (this.ambT -= dt) <= 0) {
      this.ambT = 10;
      let ambience = inside.inst.room.ambience;
      ambience && audio23.play(ambience.name);
    }
    Math.abs(this.k - target) > 0.001 && (this.k += Math.sign(target - this.k) * Math.min(Math.abs(target - this.k), dt * 2.2), game.r.indoor(this.k));
    let currentDef = this.cur?.def,
      daylight = Math.max(0, 1 - game.r.lamps);
    this.cur && (game.r.indoorSunCut = currentDef?.sunCut ?? 0.85);
    let nearest = null,
      nearestDistance = 28;
    if (!inside) for (let instance of this.live.values()) {
      let box = instance.room.inside,
        cos = Math.cos(instance.lm.ry),
        sin = Math.sin(instance.lm.ry),
        centerX = (box.x0 + box.x1) / 2,
        centerZ = (box.z0 + box.z1) / 2,
        distance = Math.hypot(instance.lm.x + centerX * cos + centerZ * sin - player.x, instance.lm.z - centerX * sin + centerZ * cos - player.z);
      distance < nearestDistance && (nearestDistance = distance, nearest = instance);
    }
    nearest && (this.outInst = nearest), this.outK += ((nearest ? game.r.lamps * Math.min(1, (28 - nearestDistance) / 8) : 0) - this.outK) * Math.min(1, dt * 2);
    let outerDef = (nearest ?? this.outInst)?.def,
      insideFill = this.k * (currentDef?.fill ?? 1) * (1 + (currentDef?.dayFill ?? 0) * daylight + (player.y > 3 ? currentDef?.upFill ?? 0 : 0)),
      outerFill = this.outK * 0.85 * (outerDef?.glow ?? outerDef?.fill ?? 1);
    if (insideFill * 5.2 >= outerFill ? (this.fill.decay = 0, this.fill.intensity = aS * insideFill / 5.2) : (this.fill.decay = 1.5, this.fill.intensity = aS * outerFill), this.fill.color.setHex((this.k > 0.5 ? currentDef : outerDef)?.tint ?? 16769200), this.outInst && this.k < 0.99) {
      let instance = this.outInst,
        box = instance.room.inside,
        cos = Math.cos(instance.lm.ry),
        sin = Math.sin(instance.lm.ry),
        centerX = (box.x0 + box.x1) / 2,
        centerZ = (box.z0 + box.z1) / 2 + 0.4;
      this.fill.position.set(instance.lm.x + centerX * cos + centerZ * sin, 2.15, instance.lm.z - centerX * sin + centerZ * cos);
    }
    if (inside) {
      let box = inside.inst.room.inside,
        cos = Math.cos(inside.inst.lm.ry),
        sin = Math.sin(inside.inst.lm.ry),
        lx = (box.x0 + box.x1) / 2 * 0.4 + inside.lx * 0.6,
        lz = (box.z0 + box.z1) / 2 * 0.4 + inside.lz * 0.6,
        k = this.k,
        x = inside.inst.lm.x + lx * cos + lz * sin,
        z = inside.inst.lm.z - lx * sin + lz * cos,
        height = inside.inst.def.fillH ?? 2.1;
      this.outInst && k < 0.99 ? this.fill.position.lerp(new N(x, player.y + height, z), k) : this.fill.position.set(x, player.y + height, z);
    }
    let gameCam = game.cam,
      cam = this.cam;
    if (inside && !cam.on && (cam.on = !0, cam.dist = gameCam.dist, cam.height = gameCam.height), cam.on) {
      if (game.ride) cam.on = !1; else {
        let dist = inside ? Math.min(cam.dist, inside.inst.def.camDist ?? 2.6) : cam.dist,
          height = inside ? Math.min(cam.height, 1.45) : cam.height;
        gameCam.dist += (dist - gameCam.dist) * Math.min(1, dt * 3), gameCam.height += (height - gameCam.height) * Math.min(1, dt * 3);
        let pitch = inside?.inst.def.camPitch;
        pitch && gameCam.pitch < pitch && (gameCam.pitch += (pitch - gameCam.pitch) * Math.min(1, dt * 2.5)), !inside && Math.abs(gameCam.dist - cam.dist) < 0.02 && (gameCam.dist = cam.dist, gameCam.height = cam.height, cam.on = !1);
      }
    }
  }
  };

var WHEEL_KEY = `nu.wpnkeys.v1`,
  wheelOpenCount = () => {
    try {
      return Number(localStorage.getItem(WHEEL_KEY)) || 0;
    } catch {
      return 0;
    }
  },
  makeElement = (tag, className = ``, html = ``) => {
    let el = document.createElement(tag);
    return className && (el.className = className), html && (el.innerHTML = html), el;
  },
  svgIcon = path => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
var WeaponWheel = class {
  root = makeElement(`div`, `nu`);
  slot = makeElement(`div`, `nu-wpn nu-glass`);
  arm = makeElement(`div`, `nu-arm nu-glass`);
  wheel = makeElement(`div`, `nu-wheel`);
  hub;
  items = [];
  hover = null;
  ring;
  cx = 0;
  cy = 0;
  open = !1;
  onPick = () => {};
  constructor(host) {
    let style = document.createElement(`style`);
    style.textContent = textContent6, document.head.append(style), this.slot.hidden = !0, this.arm.hidden = !0, this.wheel.hidden = !0, this.wheel.innerHTML = `<div class="ring"><div class="hub nu-glass"></div></div><div class="tip"></div>`, this.ring = this.wheel.querySelector(`.ring`), this.hub = this.wheel.querySelector(`.hub`), this.root.append(this.slot, this.arm, this.wheel), host.append(this.root), addEventListener(`mousemove`, event => {
      if (this.open) {
        if (event.stopImmediatePropagation(), document.pointerLockElement) {
          this.cx += event.movementX, this.cy += event.movementY;
          let length = Math.hypot(this.cx, this.cy);
          length > 160 && (this.cx *= 160 / length, this.cy *= 160 / length);
        } else this.cx = event.clientX - innerWidth / 2, this.cy = event.clientY - innerHeight / 2;
        this.aim();
      }
    }, !0), addEventListener(`nu:wheelpad`, event => {
      if (!this.open || !this.items.length) return;
      let {
        x: x,
        y: y,
        step: step
      } = event.detail;
      if (step) {
        let index = Math.max(0, this.items.findIndex(item => item.id === this.hover));
        this.setHover(this.items[(index + step + this.items.length) % this.items.length].id);
      } else Math.hypot(x, y) > 0.45 && (this.cx = x * 100, this.cy = y * 100, this.aim());
    }), addEventListener(`nu:device`, () => {
      this.lastSlot && this.setSlot(...this.lastSlot);
    }), addEventListener(`keydown`, event => {
      if (!this.open || !/^Arrow(Left|Right|Up|Down)$/.test(event.code) || !this.items.length) return;
      event.preventDefault(), event.stopImmediatePropagation();
      let step = event.code === `ArrowRight` || event.code === `ArrowDown` ? 1 : -1,
        index = this.items.findIndex(item => item.id === this.hover);
      this.setHover(this.items[(index + step + this.items.length) % this.items.length].id);
    }, !0);
  }
  visible(show) {
    this.root.style.display = show ? `` : `none`;
  }
  lastSlot = null;
  setSlot(id, count, ratio, pop = !1) {
    this.lastSlot = [id, count, ratio];
    let spec = WEAPON_SPECS[id],
      pad = device() !== `kbm`;
    this.slot.innerHTML = `<span class="ic">${svgIcon(WEAPON_ICONS[id])}</span><b>${spec.name}</b><small>${spec.kn}</small>${count === null ? `` : `<span class="n">${count}</span>`}${ratio === null ? `` : `<span class="bar${ratio < 0.3 ? ` low` : ``}" style="--v:${ratio}"><i></i></span>`}<span class="keys"><span>${pad ? hud20(BUTTON_LEFT) : `<kbd>Tab</kbd>`} Weapons</span>${id === `fists` ? `` : `<span>${pad ? hud20(15) : `<kbd>G</kbd>`} Drop</span>`}</span>`, this.slot.classList.toggle(`nokeys`, wheelOpenCount() >= 3), this.slot.hidden = !1, pop && (this.slot.classList.remove(`pop`), this.slot.offsetWidth, this.slot.classList.add(`pop`));
  }
  hideSlot(hidden) {
    this.slot.hidden = hidden;
  }
  onArmour = () => {};
  setArmour(value) {
    this.arm.hidden = !0, this.onArmour(value);
  }
  openWheel(items, current) {
    try {
      localStorage.setItem(WHEEL_KEY, String(wheelOpenCount() + 1));
    } catch {}
    this.cx = this.cy = 0, this.hover = null, this.ring.querySelectorAll(`.it`).forEach(node => node.remove()), this.items = [];
    let order = WEAPON_NAMES.filter(id => items.some(item => item.id === id));
    order.forEach((id, index) => {
      let angle = index / order.length * Math.PI * 2 - Math.PI / 2,
        count = items.find(item => item.id === id).n,
        button = makeElement(`button`, `it` + (id === current ? ` cur on` : ``), svgIcon(WEAPON_ICONS[id]) + (count === null ? `` : `<i>${count}</i>`));
      button.style.translate = `${Math.cos(angle) * 11.2}em ${Math.sin(angle) * 11.2}em`, button.addEventListener(`click`, () => {
        this.onPick(id);
      }), button.addEventListener(`mouseenter`, () => {
        document.pointerLockElement || this.setHover(id);
      }), this.ring.append(button), this.items.push({
        id: id,
        el: button,
        a: angle
      });
    }), this.setHover(current), this.wheel.querySelector(`.tip`).innerHTML = device() === `kbm` ? `Move the mouse or press <kbd>\u2190</kbd> <kbd>\u2192</kbd> to choose, release <kbd>Tab</kbd> to equip` : `Tilt a stick or press ${hud20(4)} ${hud20(5)} to choose, let go of ${hud20(BUTTON_LEFT)} to equip`, this.open = !0, this.wheel.hidden = !1;
  }
  closeWheel() {
    return this.open = !1, this.wheel.hidden = !0, this.hover;
  }
  aim() {
    if (Math.hypot(this.cx, this.cy) < 28 || !this.items.length) return;
    let angle = Math.atan2(this.cy, this.cx),
      best = this.items[0],
      bestDelta = 9;
    for (let item of this.items) {
      let delta = Math.abs(Math.atan2(Math.sin(angle - item.a), Math.cos(angle - item.a)));
      delta < bestDelta && (bestDelta = delta, best = item);
    }
    this.setHover(best.id);
  }
  setHover(id) {
    this.hover = id;
    for (let item of this.items) item.el.classList.toggle(`on`, item.id === id);
    let spec = WEAPON_SPECS[id],
      count = this.items.find(item => item.id === id)?.el.querySelector(`i`)?.textContent;
    this.hub.innerHTML = `<b>${spec.name}</b><small>${spec.kn}</small><p>${spec.blurb}</p>${count ? `<em>${spec.kind === `melee` ? count + ` hits left` : count + ` left`}</em>` : ``}`;
  }
  };
var DROP_LIMIT = 24,
  LOOSE_KINDS = new Set([`plasticChair`, `steelChair`, `plank`, `broom`, `umbrella`, `brick`, `stone`, `coconut`, `chappal`, `balloon`, `sutli`]),
  dropScratch = new Vector3();
var WeaponDrop = class {
  g;
  take;
  full;
  items = [];
  ringGeo = new RingGeometry(0.3, 0.42, 20).rotateX(-Math.PI / 2);
  ringMat = new MeshBasicMaterial({
    color: 16761405,
    transparent: !0,
    opacity: 0.55,
    depthWrite: !1,
    toneMapped: !1
  });
  t = 0;
  constructor(game, take, full) {
    this.g = game, this.take = take, this.full = full, this.place();
  }
  fitted = !1;
  fit() {
    this.fitted = !0;
    for (let item of [...this.items]) {
      if (item.back !== 150 || !boxAt(item.pos.x, item.pos.z, 0.3) && !propAt(item.pos.x, item.pos.z, 0.25)) continue;
      let found = !1;
      for (let radius = 0.5; radius <= 2 && !found; radius += 0.5) for (let step = 0; step < 8 && !found; step++) {
        let x = item.pos.x + Math.cos(step * 0.785) * radius,
          z = item.pos.z + Math.sin(step * 0.785) * radius,
          y = this.g.phys.groundY(x, 4, z);
        boxAt(x, z, 0.45) || propAt(x, z, 0.35) || !Number.isFinite(y) || y < -0.05 || y > 0.35 || (item.pos.set(x, y, z), item.glow.position.set(x, y + 0.03, z), this.setSolid(item, !1), this.setSolid(item, !0), found = !0);
      }
      found || this.remove(item);
    }
  }
  spot(x, z, base, radius) {
    let phys = this.g.phys;
    for (let attempt = 0; attempt < 14; attempt++) {
      let angle = (base + attempt) * 2.399 + 0.6,
        reach = radius * (0.7 + attempt * 0.37 % 0.6),
        cx = x + Math.cos(angle) * reach,
        cz = z + Math.sin(angle) * reach,
        gy = phys.groundY(cx, 4, cz);
      if (!Number.isFinite(gy) || gy < -0.05 || gy > 0.35) continue;
      let clear = !0;
      for (let ray = 0; ray < 4 && clear; ray++) {
        let dir = {
          x: Math.cos(ray * 1.571),
          y: 0,
          z: Math.sin(ray * 1.571)
        };
        phys.rayStatic({
          x: cx,
          y: gy + 0.5,
          z: cz
        }, dir, 0.5) < 0.45 && (clear = !1);
      }
      if (clear) return new Vector3(cx, gy, cz);
    }
    return null;
  }
  place() {
    for (let row of SS) {
      let at = map10[row.at];
      if (!at) continue;
      let point = this.spot(at.x, at.z, row.i ?? 0, row.r ?? 3);
      point && this.add(row.id, point, row.n, !0);
    }
    (mapData.ROADWORKS ?? []).slice(0, 8).forEach((work, index) => {
      let side = index % 2 ? 1 : -1,
        dx = Math.cos(work.ry) * (work.w / 2 + 1.6) * side,
        dz = -Math.sin(work.ry) * (work.w / 2 + 1.6) * side,
        point = this.spot(work.x + dx, work.z + dz, index, 2.4);
      if (!point) return;
      this.add(index % 3 == 0 ? `plank` : `brick`, point, index % 3 == 0 ? void 0 : 4, !0);
      let other = this.spot(work.x - dx, work.z - dz, index + 3, 2.4);
      other && this.add(`stone`, other, 5, !0);
    });
  }
  add(id, point, count, initial = !1) {
    let spec = WEAPON_SPECS[id],
      loose = this.items.filter(item => item.back === 1 / 0);
    !initial && loose.length >= DROP_LIMIT && this.remove(loose[0]);
    let group = new Group(),
      model = weaponModel(id),
      chair = id === `plasticChair` || id === `steelChair`,
      flat = !chair && (spec.kind === `melee` || spec.kind === `ranged` || id === `chappal`);
    flat && (model.rotation.x = Math.PI / 2), id === `chappal` ? model.scale.setScalar(1.2) : !flat && !chair && model.scale.setScalar(id === `sutli` || id === `balloon` ? 1.9 : 1.2), group.add(model), group.updateMatrixWorld(!0);
    let box = new Box3().setFromObject(model);
    model.position.y -= box.min.y, group.rotation.y = Math.random() * Math.PI * 2, group.traverse(node => {
      node.frustumCulled = !0;
    });
    let glow = new Mesh(this.ringGeo, this.ringMat);
    glow.renderOrder = 2, this.g.r.scene.add(group, glow);
    let item = {
      id: id,
      n: count ?? (spec.kind === `melee` ? spec.dur ?? 1 : spec.ammo ?? 1),
      pos: point.clone(),
      obj: group,
      glow: glow,
      back: initial ? 150 : 1 / 0,
      taken: !1,
      seed: Math.random() * 6,
      lock: initial ? 0 : 1.5
    };
    return glow.position.set(point.x, point.y + 0.03, point.z), chair && (item.col = this.solid(point)), this.items.push(item), this.pose(item, 0), item;
  }
  solid(point) {
    return this.g.phys.world.createCollider(rapier.ColliderDesc.cuboid(0.24, 0.42, 0.24).setTranslation(point.x, point.y + 0.42, point.z).setFriction(0).setCollisionGroups(interactionGroups(GROUPS.PROP, GROUPS.PLAYER | GROUPS.PED)));
  }
  setSolid(item, enabled) {
    item.col !== void 0 && (!enabled && item.col ? (this.g.phys.world.removeCollider(item.col, !1), item.col = null) : enabled && !item.col && (item.col = this.solid(item.pos)));
  }
  remove(item) {
    this.setSolid(item, !1), item.obj.removeFromParent(), item.glow.removeFromParent(), this.items.splice(this.items.indexOf(item), 1);
  }
  pose(item, time) {
    item.obj.position.set(item.pos.x, item.pos.y + 0.005, item.pos.z);
    let distance = (item.pos.x - this.g.playerPos.x) ** 2 + (item.pos.z - this.g.playerPos.z) ** 2;
    item.glow.visible = distance < 64 && !this.g.locked && !this.g.camShot, item.glow.visible && item.glow.scale.setScalar(1 + Math.sin(time * 3 + item.seed) * 0.08);
  }
  action() {
    let player = this.g.playerPos,
      best = null,
      bestDistance = 2.25;
    for (let item of this.items) {
      if (item.taken || item.lock > 0 || !LOOSE_KINDS.has(item.id) || Math.abs(player.y - item.pos.y) > 1.6) continue;
      let distance = (item.pos.x - player.x) ** 2 + (item.pos.z - player.z) ** 2;
      distance < bestDistance && (bestDistance = distance, best = item);
    }
    if (!best || this.g.ride) return null;
    let target = best,
      name = WEAPON_SPECS[target.id].name.toLowerCase(),
      full = this.full?.(target.id);
    return {
      x: target.pos.x,
      z: target.pos.z,
      r: 1.6,
      bias: 1,
      hint: full ? `${WEAPON_SPECS[target.id].name}: can't carry any more` : `[E] Pick up ${name}`,
      act: () => {
        this.take(target.id, target.n) ? (audio23.play(`pickup`, {
          pos: dropScratch.copy(target.pos),
          vol: 0.7
        }), target.back === 1 / 0 ? this.remove(target) : (target.taken = !0, target.obj.visible = target.glow.visible = !1, this.setSolid(target, !1))) : this.g.hud.toast(`You can't carry any more: ${name}`);
      }
    };
  }
  clear() {
    for (let item of [...this.items]) this.remove(item);
  }
  update(dt) {
    this.t += dt, !this.fitted && queryState.ready && this.fit();
    let player = this.g.playerPos,
      canTake = !this.g.ride && this.g.player.downT <= 0 && this.g.health > 0;
    for (let index = this.items.length - 1; index >= 0; index--) {
      let item = this.items[index];
      if (item.taken) {
        if ((item.back -= dt) <= 0) item.taken = !1, item.obj.visible = item.glow.visible = !0, this.setSolid(item, !0); else continue;
      }
      item.lock -= dt;
      let dx = item.pos.x - player.x,
        dz = item.pos.z - player.z,
        distance = dx * dx + dz * dz,
        visible = distance < 2025;
      item.obj.visible = visible, item.glow.visible = !1, visible && (this.pose(item, this.t), canTake && item.lock <= 0 && distance < 1.5625 && Math.abs(player.y - item.pos.y) < 1.6 && !LOOSE_KINDS.has(item.id) && this.take(item.id, item.n) && (audio23.play(`pickup`, {
        pos: dropScratch.copy(item.pos),
        vol: 0.7
      }), item.back === 1 / 0 ? this.remove(item) : (item.taken = !0, item.obj.visible = item.glow.visible = !1, this.setSolid(item, !1))));
    }
  }
  };
var HIT_SOUNDS = new Set([`batHit`, `stickHit`, `broomHit`, `woodHit`, `metalHit`, `plasticHit`, `chappal`, `coconut`, `brick`, `stone`, `cracker`, `balloon`, `spray`]),
  isCivilian = e => !!e.name && !e.hostile && !e.staff,
  playHitSound = (e, t, n = 1) => audio23.play(HIT_SOUNDS.has(e.sfx) ? e.sfx : e.fallback, {
    pos: t,
    vol: n
  }),
  identity = e => e,
  normalizeAngle = e => Math.atan2(Math.sin(e), Math.cos(e)),
  randomFrom = e => e[Math.random() * e.length | 0],
  glowTextureCache = null;
function glowTexture() {
  if (glowTextureCache) return glowTextureCache;
  let canvas = document.createElement(`canvas`);
  canvas.width = canvas.height = 64;
  let context = canvas.getContext(`2d`),
    gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  return gradient.addColorStop(0, `rgba(255,255,255,1)`), gradient.addColorStop(0.3, `rgba(255,200,120,0.7)`), gradient.addColorStop(1, `rgba(255,120,30,0)`), context.fillStyle = gradient, context.fillRect(0, 0, 64, 64), glowTextureCache = new CanvasTexture(canvas);
}
var combatVectorA = new Vector3(),
  combatVectorB = new Vector3(),
  combatVectorC = new Vector3();
var WeaponCombat = class {
  g;
  inv = new Map();
  cur = `fists`;
  armour = 0;
  infiniteChappal = !1;
  cheated = !1;
  pickups;
  hud;
  lock = null;
  holder = null;
  heldCracked = !1;
  pend = null;
  step = 0;
  comboT = 0;
  fightT = 0;
  blocking = !1;
  dodgeT = 0;
  side = 1;
  twoT = 0;
  twoOn = !1;
  dodgeDir = new Vector2();
  pose = null;
  projs = [];
  armed = new Map();
  blind = new Map();
  ringMesh;
  scroll = 0;
  wheelAcc = 0;
  wheelAt = 0;
  get guarding() {
    return this.blocking;
  }
  get swinging() {
    return this.pend?.kind === `melee`;
  }
  wheelCycles() {
    return !this.g.ride && (this.fightT > 0 || this.blocking) && this.owned().length > 1;
  }
  slotT = 0;
  slowed = !1;
  aiming = !1;
  aimAt = new Vector3();
  aimNpc = null;
  cross;
  crowdT = 0;
  ring = new Map();
  turn = new Map();
  watchers = new Map();
  calmT = 0;
  time = 0;
  arenaOn = null;
  constructor(game) {
    this.g = game, this.hud = new WeaponWheel(document.getElementById(`ui`)), this.hud.visible(!1), this.hud.onPick = id => {
      this.equip(id);
    }, this.hud.onArmour = armour => game.hud?.setArmour(armour), this.pickups = new WeaponDrop(game, (id, n) => this.give(id, n), id => {
      let spec = WEAPON_SPECS[id];
      return (this.inv.get(id) ?? 0) >= (spec.kind === `melee` ? spec.dur ?? 1 : spec.max ?? 99);
    }), this.ringMesh = new Mesh(new RingGeometry(0.62, 0.78, 28).rotateX(-Math.PI / 2), new MeshBasicMaterial({
      color: 16757294,
      transparent: !0,
      opacity: 0.9,
      depthTest: !1,
      depthWrite: !1,
      toneMapped: !1
    })), this.ringMesh.renderOrder = 10, this.ringMesh.visible = !1, game.r.scene.add(this.ringMesh);
    let hurt = game.hurt.bind(game);
    game.hurt = (amount, source) => {
      if (this.dodgeT > 0) return;
      let blocked = !1;
      if (this.blocking && source) {
        let player = game.player,
          angle = Math.atan2(source.x - player.position.x, source.z - player.position.z) - player.heading;
        Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle))) < 1.3 ? (blocked = !0, amount *= 0.15, audio23.play(`thud`, {
          vol: 0.45,
          pitch: 1.6
        }), game.cam.kick(0.12)) : this.endBlock();
      }
      if (this.armour > 0) {
        let absorbed = Math.min(this.armour, amount * 0.8);
        this.armour -= absorbed, amount -= absorbed, this.hud.setArmour(this.armour);
      }
      hurt(amount, source, blocked);
    }, addEventListener(`keydown`, event => {
      event.code === `Tab` && !event.repeat && this.canAct() && (this.hud.openWheel(this.owned().map(id => ({
        id,
        n: this.count(id)
      })), this.cur), game.timeScale === 1 && (game.timeScale = 0.3, this.slowed = !0));
    }), addEventListener(`keyup`, event => {
      if (event.code !== `Tab` || !this.hud.open) return;
      this.slowed && (this.slowed = !1, game.timeScale === 0.3 && (game.timeScale = 1));
      let picked = this.hud.closeWheel();
      picked && picked !== this.cur && this.equip(picked);
    }), addEventListener(`wheel`, event => {
      if (this.hud.open || !this.wheelCycles()) {
        this.wheelAcc = 0;
        return;
      }
      this.wheelAcc += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1);
      let now = performance.now();
      Math.abs(this.wheelAcc) >= 50 && now - this.wheelAt > 160 && (this.scroll += Math.sign(this.wheelAcc), this.wheelAcc = 0, this.wheelAt = now);
    }, {
      passive: !0
    }), this.cross = document.createElement(`div`), this.cross.className = `nu-cross`, this.cross.style.cssText = `position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border:2px solid rgb(255 255 255 / 0.9);border-radius:50%;box-shadow:0 0 0 1px rgb(0 0 0 / 0.35);pointer-events:none;display:none;transition:border-color 0.12s`;
    let dot = document.createElement(`i`);
    dot.style.cssText = `position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:#fff`, this.cross.append(dot), document.getElementById(`ui`).append(this.cross), game.tickers.add(dt => {
      this.tick(dt);
    }), this.refresh();
  }
  aimRay() {
    let g = this.g,
      camera = g.r.camera,
      origin = camera.position,
      direction = camera.getWorldDirection(combatVectorB),
      distance = Math.min(40, g.phys.rayStatic(origin, direction, 40)),
      target = null;
    for (let npc of g.npcs) {
      if (npc.down && !npc.onBike || npc.dog || npc.disposed) continue;
      let dx = npc.position.x - origin.x,
        dz = npc.position.z - origin.z,
        along = (dx * direction.x + dz * direction.z) / Math.max(1e-4, direction.x * direction.x + direction.z * direction.z);
      if (along < 0.5 || along > distance) continue;
      let offsetX = origin.x + direction.x * along - npc.position.x,
        offsetZ = origin.z + direction.z * along - npc.position.z,
        offsetY = origin.y + direction.y * along;
      offsetX * offsetX + offsetZ * offsetZ < 0.16 && offsetY > npc.position.y && offsetY < npc.position.y + 1.85 && (distance = along, target = npc);
    }
    this.aimNpc = target, this.aimAt.copy(origin).addScaledVector(direction, distance), target && this.aimAt.set(target.position.x, target.position.y + 1.2, target.position.z);
  }
  canAct() {
    let g = this.g;
    return !g.ride && !g.locked && !g.paused && !g.hud.bigMapOpen && g.health > 0 && g.player.downT <= 0;
  }
  has(id) {
    return id === `fists` || this.inv.has(id);
  }
  count(id) {
    return id === `fists` ? null : this.inv.get(id) ?? 0;
  }
  owned() {
    return WEAPON_NAMES.filter(id => this.has(id));
  }
  give(id, count, silent = !1) {
    if (id === `fists`) return !1;
    let spec = WEAPON_SPECS[id],
      current = this.inv.get(id) ?? 0;
    if (spec.kind === `melee`) {
      let full = spec.dur ?? 1;
      if (current >= full) return !1;
      this.inv.set(id, Math.min(full, Math.max(current, count ?? full)));
    } else {
      let max = spec.max ?? 99;
      if (current >= max) return !1;
      this.inv.set(id, Math.min(max, current + (count ?? spec.ammo ?? 1)));
    }
    return silent || this.g.hud.toast(`Picked up: ${spec.name}  ${spec.kn}`), this.cur === `fists` ? this.equip(id) : this.refresh(!0), !0;
  }
  giveAll() {
    for (let id of WEAPON_NAMES) if (id !== `fists`) {
      let spec = WEAPON_SPECS[id];
      this.inv.set(id, spec.kind === `melee` ? spec.dur ?? 1 : spec.max ?? spec.ammo ?? 1);
    }
    this.refresh(!0);
  }
  equip(id) {
    this.has(id) || (id = `fists`), this.cur = id, this.pend = null, this.step = 0, this.rehold(), this.refresh(!0);
  }
  rehold() {
    if (this.holder?.removeFromParent(), this.holder = null, this.cur === `fists`) return;
    let spec = WEAPON_SPECS[this.cur],
      count = this.inv.get(this.cur) ?? 0;
    this.heldCracked = spec.kind === `melee` && !!spec.dur && count <= Math.ceil(spec.dur * 0.35), this.holder = attachHeld(this.g.player.rig.root, this.cur, weaponModel(this.cur, this.heldCracked));
  }
  refresh(force = !1) {
    let id = this.cur,
      spec = WEAPON_SPECS[id],
      count = this.count(id);
    this.hud.setSlot(id, spec.kind === `melee` ? null : count, spec.kind === `melee` && spec.dur ? (count ?? 0) / spec.dur : null, force), this.hud.setArmour(this.armour), this.slotT = 6;
  }
  drop() {
    if (this.cur === `fists`) return;
    let id = this.cur,
      spec = WEAPON_SPECS[id],
      count = this.inv.get(id) ?? 0,
      player = this.g.player;
    combatVectorA.set(player.position.x + Math.sin(player.heading) * 1.4, player.position.y, player.position.z + Math.cos(player.heading) * 1.4), combatVectorA.y = this.g.phys.groundY(combatVectorA.x, player.position.y + 1, combatVectorA.z), (!Number.isFinite(combatVectorA.y) || Math.abs(combatVectorA.y - player.position.y) > 0.8) && (combatVectorA.y = player.position.y), this.pickups.add(id, combatVectorA, spec.kind === `melee` ? count : Math.min(count, spec.ammo ?? count)), spec.kind === `melee` || count <= (spec.ammo ?? count) ? this.inv.delete(id) : this.inv.set(id, count - (spec.ammo ?? 1)), audio23.play(`drop`, {
      pos: combatVectorA,
      vol: 0.6
    }), this.equip(this.has(id) ? id : `fists`);
  }
  use(amount = 1) {
    let id = this.cur,
      spec = WEAPON_SPECS[id];
    if (id === `fists` || id === `chappal` && this.infiniteChappal) return;
    let left = (this.inv.get(id) ?? 0) - amount;
    if (left > 0) this.inv.set(id, left), (spec.kind === `melee` && !!spec.dur && left <= Math.ceil(spec.dur * 0.35)) !== this.heldCracked && this.rehold(), this.refresh(); else {
      if (this.inv.delete(id), spec.kind === `melee`) {
        playHitSound(spec, this.g.player.position, 1), audio23.play(`crash`, {
          pos: this.g.player.position,
          vol: 0.55,
          pitch: 1.5
        });
        let position = this.g.player.position;
        Vehicle.fx?.puff(`dust`, position.x, position.y + 1.2, position.z, 0, 0.5, 0, 8), this.g.hud.toast(`The ${spec.name.toLowerCase()} broke!`);
      } else this.g.hud.toast(`Out of ${spec.name.toLowerCase()}s`);
      this.equip(`fists`);
    }
  }
  pickTarget(range, cone) {
    let player = this.g.player;
    Math.sin(player.heading), Math.cos(player.heading);
    let best = null,
      bestScore = 1 / 0;
    for (let npc of this.g.npcs) {
      if (npc.down && !npc.onBike || npc.dog || npc.disposed || isCivilian(npc) || Math.abs(npc.position.y - player.position.y) > 1) continue;
      let dx = npc.position.x - player.position.x,
        dz = npc.position.z - player.position.z,
        dist = Math.hypot(dx, dz);
      if (dist > range) continue;
      let angle = Math.abs(normalizeAngle(Math.atan2(dx, dz) - player.heading));
      if (angle > cone && dist > 1.2) continue;
      let score = dist + angle * 1.2 - (npc.hostile ? 2 : 0);
      score < bestScore && (bestScore = score, best = npc);
    }
    return best;
  }
  faceCamera() {
    let yaw = this.g.cam.yaw;
    this.g.player.heading = Math.atan2(-Math.sin(yaw), -Math.cos(yaw));
  }
  attack() {
    let player = this.g.player;
    if (!this.canAct() || this.hud.open || this.blocking) return !0;
    let spec = WEAPON_SPECS[this.cur];
    return this.fightT = 5, player.stance = `fight`, spec.kind === `melee` ? this.melee(spec) : spec.kind === `spray` ? this.spray(spec) : this.throwIt(spec), !0;
  }
  melee(spec) {
    let player = this.g.player,
      fists = this.cur === `fists`;
    this.step = this.comboT > 0 ? (this.step + 1) % 3 : 0, this.comboT = spec.time + 0.6;
    let heavy = this.step === 2,
      lock = this.lock,
      lockDistance = lock ? Math.hypot(lock.position.x - player.position.x, lock.position.z - player.position.z) : 99,
      target = lock && !lock.disposed && (!lock.down || lock.onBike) && lockDistance < 3 && Math.abs(normalizeAngle(Math.atan2(lock.position.x - player.position.x, lock.position.z - player.position.z) - player.heading)) < 1.9 ? lock : this.pickTarget(2.8, 1.3);
    if (!target && fists) {
      let down = this.downAt(1.8);
      if (down) {
        this.stomp(down);
        return;
      }
    }
    let speed = Math.hypot(player.vel.x, player.vel.z);
    fists && speed > 5.5 && target && (heavy = !0, this.step = 2);
    let clip = fists ? [`punch`, `punch2`, `kick`][this.step] : [`swing`, `swing2`, `swingheavy`][this.step],
      action = player.rig.action(clip),
      reachGap = target ? Math.max(0, Math.hypot(target.position.x - player.position.x, target.position.z - player.position.z) - spec.reach * 0.75) : 0,
      duration = Math.max(spec.wind * (heavy ? 1.25 : 1), reachGap / 7.5);
    if (player.busy = Math.max(duration + 0.1, Math.min(spec.time * (heavy ? 1.15 : 0.9), action || spec.time)), spec.two && (this.twoT = player.busy + 0.1), player.threat = target ? 1.5 : 0.8, audio23.play(`whoosh`, {
      vol: heavy ? 0.7 : 0.5,
      pitch: heavy ? 0.8 : 1
    }), playVoice(`effort`, heavy ? 1 : 0.3, 0.4), !target) {
      let drag = speed > 5.5 ? 0.85 : 0;
      player.vel.x = player.vel.x * drag + Math.sin(player.heading) * 2.5, player.vel.z = player.vel.z * drag + Math.cos(player.heading) * 2.5;
    }
    this.pend = {
      t: duration,
      kind: `melee`,
      def: spec,
      heavy,
      tgt: target,
      dash: fists && speed > 5.5
    };
  }
  downAt(range) {
    let player = this.g.player,
      best = null,
      bestDistance = range;
    for (let npc of this.g.npcs) {
      if (!npc.down || npc.onBike || npc.dog || npc.disposed || isCivilian(npc) || Math.abs(npc.position.y - player.position.y) > 1) continue;
      let dx = npc.position.x - player.position.x,
        dz = npc.position.z - player.position.z,
        distance = Math.hypot(dx, dz);
      distance < bestDistance && (distance < 0.9 || Math.abs(normalizeAngle(Math.atan2(dx, dz) - player.heading)) < 1.2) && (bestDistance = distance, best = npc);
    }
    return best;
  }
  stomp(npc) {
    let player = this.g.player;
    player.heading = Math.atan2(npc.position.x - player.position.x, npc.position.z - player.position.z);
    let action = player.rig.action(`kick`);
    player.busy = Math.min(0.6, action || 0.6), this.comboT = 0.7;
    let started = this.time;
    this.g.tickers.add(() => this.time - started < 0.28 ? !1 : (!npc.disposed && npc.down && Math.hypot(npc.position.x - player.position.x, npc.position.z - player.position.z) < 2 && (identity(npc).culprit = `player`, npc.takeHit(player.position, 0.12), npc.hostile || this.g.police.addHeat(0.5, `assault`), audio23.play(`kick`, {
      pos: npc.position,
      vol: 0.9
    }), this.g.cam.kick(0.15)), !0));
  }
  spray(spec) {
    let player = this.g.player;
    this.faceCamera(), player.busy = spec.time, player.threat = 1.5, this.pose = {
      name: `spray`,
      t: 0,
      len: spec.time
    }, this.pend = {
      t: spec.wind,
      kind: `spray`,
      def: spec,
      heavy: !1,
      tgt: null
    };
  }
  throwIt(spec) {
    let player = this.g.player,
      aim = this.aiming ? this.aimAt.clone() : void 0,
      target = aim ? this.aimNpc : this.pickTarget(spec.kind === `ranged` ? 30 : 18, 0.55);
    aim ? player.heading = Math.atan2(aim.x - player.position.x, aim.z - player.position.z) : target ? player.heading = Math.atan2(target.position.x - player.position.x, target.position.z - player.position.z) : this.faceCamera();
    let action = player.rig.action(`throw`);
    player.busy = Math.max(spec.wind + 0.08, Math.min(spec.time, (action || spec.time) * 0.9)), spec.kind === `ranged` && (this.pose = {
      name: `aim`,
      t: 0,
      len: spec.wind + 0.15
    }), this.pend = {
      t: spec.wind,
      kind: `throw`,
      def: spec,
      heavy: !1,
      tgt: target,
      at: aim
    };
  }
  resolve(event) {
    let game = this.g,
      player = game.player;
    if (event.kind === `throw`) {
      this.launch(event.def, event.tgt, event.at), this.use();
      return;
    }
    if (event.kind === `spray`) {
      this.sprayHit(event.def), this.use();
      return;
    }
    let spec = event.def,
      damage = event.heavy ? spec.heavy : spec.dmg,
      forwardX = Math.sin(player.heading),
      forwardZ = Math.cos(player.heading),
      hits = 0;
    for (let npc of game.npcs) {
      if (npc.down && !npc.onBike || npc.dog || npc.disposed || isCivilian(npc) || Math.abs(npc.position.y - player.position.y) > 1) continue;
      let dx = npc.position.x - player.position.x,
        dz = npc.position.z - player.position.z,
        distance = Math.hypot(dx, dz);
      distance > spec.reach + 0.3 || distance > 0.6 && Math.abs(normalizeAngle(Math.atan2(dx, dz) - player.heading)) > spec.arc || (identity(npc).culprit = `player`, npc.takeHit(player.position, event.dash ? Math.max(damage, 0.36) : damage), npc.walker.vel.x += forwardX * (event.heavy ? 4 : 1.4), npc.walker.vel.z += forwardZ * (event.heavy ? 4 : 1.4), npc.hostile || game.police.addHeat(0.5, `assault`), playHitSound(spec, npc.position, event.heavy ? 1 : 0.85), Vehicle.fx?.puff(spec.id === `fists` ? `spark` : `dust`, npc.position.x - forwardX * 0.2, npc.position.y + 1.2, npc.position.z - forwardZ * 0.2, 0, 0.6, 0, event.heavy ? 6 : 3), hits++);
    }
    hits && (game.hitStop = Math.max(game.hitStop ?? 0, event.heavy ? 0.075 : 0.04), game.cam.kick(event.heavy ? 0.34 : 0.2), input.rumble(event.heavy ? 0.5 : 0.25), this.use());
  }
  sprayHit(spec) {
    let game = this.g,
      player = game.player;
    audio23.play(`whoosh`, {
      vol: 0.8,
      pitch: 2.2,
      pos: player.position
    });
    for (let npc of game.npcs) {
      if (npc.down && !npc.onBike || npc.dog || npc.disposed) continue;
      let dx = npc.position.x - player.position.x,
        dz = npc.position.z - player.position.z;
      Math.hypot(dx, dz) > spec.reach || Math.abs(normalizeAngle(Math.atan2(dx, dz) - player.heading)) > spec.arc || (identity(npc).culprit = `player`, npc.takeHit(player.position, spec.dmg), npc.walker.busy = Math.max(npc.walker.busy, 3.5), this.blind.set(npc, 3.5), npc.hostile || game.police.addHeat(0.4, `assault`));
    }
  }
  handPos(out) {
    let hand = this.g.player.rig.root.getObjectByName(HAND_RIGHT);
    if (hand) return hand.getWorldPosition(out);
    let player = this.g.player;
    return out.set(player.position.x + Math.sin(player.heading) * 0.4, player.position.y + 1.3, player.position.z + Math.cos(player.heading) * 0.4);
  }
  launch(spec, target, aim) {
    let game = this.g,
      player = game.player,
      ranged = spec.kind === `ranged`,
      speed = spec.speed ?? 14,
      gravity = ranged ? 4 : 9.81,
      origin = this.handPos(combatVectorC).clone(),
      model = weaponModel(ranged ? `stone` : spec.id);
    model.scale.setScalar(ranged ? 1.3 : spec.id === `chappal` ? 1 : 1.5), model.position.copy(origin), game.r.scene.add(model);
    let velocity = new Vector3();
    if (aim) {
      let dx = aim.x - origin.x,
        dz = aim.z - origin.z,
        distance = Math.max(Math.hypot(dx, dz), 0.5),
        time = distance / speed;
      velocity.set(dx / distance * speed, (aim.y - origin.y + 0.5 * gravity * time * time) / time, dz / distance * speed);
    } else if (target && (!target.down || target.onBike)) {
      let dx = target.position.x - origin.x,
        dz = target.position.z - origin.z,
        distance = Math.max(Math.hypot(dx, dz), 0.5),
        time = distance / speed,
        height = target.position.y + 1.15 - origin.y;
      velocity.set(dx / distance * speed, (height + 0.5 * gravity * time * time) / time, dz / distance * speed);
    } else velocity.set(Math.sin(player.heading) * speed, ranged ? 0.9 : 2.4, Math.cos(player.heading) * speed);
    let spread = aim ? 0.12 : 0.5;
    velocity.x += (Math.random() - 0.5) * spread, velocity.y += (Math.random() - 0.5) * spread, velocity.z += (Math.random() - 0.5) * spread, this.projs.length >= 24 && this.projs.shift().m.removeFromParent(), this.projs.push({
      id: spec.id,
      m: model,
      v: velocity,
      spin: new Vector3((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18),
      grav: gravity,
      age: 0,
      dmg: spec.dmg,
      from: player.position.clone(),
      stage: `fly`,
      fuse: 0
    }), audio23.play(`whoosh`, {
      pos: origin,
      vol: 0.5,
      pitch: ranged ? 1.9 : 1.3
    });
  }
  updateProjs(dt) {
    let game = this.g;
    for (let index = this.projs.length - 1; index >= 0; index--) {
      let proj = this.projs[index];
      if (proj.age += dt, proj.stage === `fuse`) {
        proj.fuse -= dt, Math.random() < 0.6 && Vehicle.fx?.puff(`spark`, proj.m.position.x, proj.m.position.y + 0.14, proj.m.position.z, (Math.random() - 0.5) * 1.5, 1.8, (Math.random() - 0.5) * 1.5, 1), proj.fuse <= 0 && (this.explode(proj.m.position), proj.m.removeFromParent(), this.projs.splice(index, 1));
        continue;
      }
      proj.v.y -= proj.grav * dt;
      let step = proj.v.length() * dt;
      combatVectorB.copy(proj.v).normalize();
      let origin = proj.m.position,
        distance = game.phys.rayStatic(origin, combatVectorB, step + 0.05),
        hit = null,
        dx = proj.v.x * dt,
        dz = proj.v.z * dt,
        lengthSq = dx * dx + dz * dz || 1e-6;
      for (let npc of game.npcs) {
        if (npc.down && !npc.onBike || npc.dog || npc.disposed) continue;
        let ox = npc.position.x - origin.x,
          oz = npc.position.z - origin.z,
          t = Math.max(0, Math.min(1, (ox * dx + oz * dz) / lengthSq)),
          ex = ox - dx * t,
          ez = oz - dz * t,
          height = origin.y + proj.v.y * dt * t;
        if (ex * ex + ez * ez < 0.2 && height > npc.position.y - 0.1 && height < npc.position.y + 1.85) {
          hit = npc;
          break;
        }
      }
      if (hit) {
        this.landed(proj, hit, origin), this.projs.splice(index, 1);
        continue;
      }
      if (distance < step + 0.05) {
        origin.addScaledVector(combatVectorB, distance), this.landed(proj, null, origin), this.projs.splice(index, 1);
        continue;
      }
      origin.addScaledVector(proj.v, dt);
      let ground = game.phys.groundY(origin.x, origin.y + 0.5, origin.z);
      origin.y <= (Number.isFinite(ground) ? ground : 0) + 0.04 && proj.v.y < 0 ? (origin.y = (Number.isFinite(ground) ? ground : 0) + 0.04, this.landed(proj, null, origin), this.projs.splice(index, 1)) : (proj.m.rotation.x += proj.spin.x * dt, proj.m.rotation.y += proj.spin.y * dt, proj.m.rotation.z += proj.spin.z * dt, proj.age > 6 && (proj.m.removeFromParent(), this.projs.splice(index, 1)));
    }
  }
  landed(spec, npc, position) {
    let game = this.g,
      soundSpec = WEAPON_SPECS[spec.id === `stone` && spec.grav < 9 ? `kavane` : spec.id],
      fx = Vehicle.fx,
      playerPos = game.player.position;
    if (npc) {
      identity(npc).culprit = `player`;
      let damage = spec.id === `sutli` ? 0.05 : spec.dmg;
      npc.takeHit(playerPos, damage), npc.hostile || game.police.addHeat(0.35, `assault`), playHitSound(soundSpec, npc.position, 0.9), game.cam.kick(0.08), spec.id === `chappal` && showCaption(game, npc.position, randomFrom([`Chappal?!`, `Ayyo, amma!`, `Yen guru idhu?`, `Chappal esiyoru yaaru?`]), 2.2), spec.id === `balloon` && (npc.walker.busy = Math.max(npc.walker.busy, 2), npc.flee(playerPos, 5));
    }
    switch (spec.id) {
      case `sutli`:
        spec.m.removeFromParent(), game.r.scene.add(spec.m), spec.m.position.copy(position), spec.m.rotation.set(0, Math.random() * 6, 0), spec.stage = `fuse`, spec.fuse = npc ? 0.6 : 1.1, this.projs.push(spec), audio23.play(`whoosh`, {
          pos: position,
          vol: 0.3,
          pitch: 3
        });
        return;
      case `balloon`:
        fx?.puff(`splash`, position.x, position.y + 0.1, position.z, 0, 2, 0, 14), audio23.play(`splash`, {
          pos: position,
          vol: 0.7,
          pitch: 1.4
        });
        break;
      case `coconut`:
        fx?.puff(`splash`, position.x, position.y + 0.1, position.z, 0, 2.2, 0, 10), fx?.puff(`dust`, position.x, position.y + 0.1, position.z, 0, 1, 0, 4);
        break;
      case `brick`:
      case `stone`:
        fx?.puff(`dust`, position.x, position.y + 0.1, position.z, 0, 1, 0, 5), npc || playHitSound(soundSpec, position, 0.5);
        break;
      case `chappal`:
        npc || audio23.play(`thud`, {
          pos: position,
          vol: 0.3,
          pitch: 2
        }), this.infiniteChappal || this.pickups.add(`chappal`, combatVectorA.set(position.x, Math.max(position.y - 0.04, 0), position.z), 1);
    }
    spec.id === `brick` && Math.random() < 0.6 && this.pickups.add(`brick`, combatVectorA.set(position.x, Math.max(position.y - 0.04, 0), position.z), 1), spec.m.removeFromParent();
  }
  explode(position) {
    let game = this.g,
      fx = Vehicle.fx,
      spec = WEAPON_SPECS.sutli;
    playHitSound(spec, position, 1), audio23.play(`crash`, {
      pos: position,
      vol: 0.7,
      pitch: 1.8
    }), fx?.puff(`spark`, position.x, position.y + 0.2, position.z, 0, 3, 0, 28), fx?.puff(`smoke`, position.x, position.y + 0.2, position.z, 0, 1, 0, 6);
    let sprite = new Sprite(new SpriteMaterial({
      map: glowTexture(),
      color: 16753210,
      transparent: !0,
      opacity: 1,
      blending: 2,
      depthWrite: !1,
      toneMapped: !1
    }));
    sprite.position.set(position.x, position.y + 0.5, position.z), game.r.scene.add(sprite);
    let age = 0;
    game.tickers.add(dt => {
      if (age += dt, sprite.scale.setScalar(1.2 + Math.min(age, 0.3) * 14), sprite.material.opacity = Math.max(0, 1 - age * 2.6), age > 0.4) return sprite.removeFromParent(), sprite.material.dispose(), !0;
    }), game.crowd.scare(position, 18);
    for (let npc of game.npcs) {
      if (npc.down && !npc.onBike || npc.disposed) continue;
      let distance = Math.hypot(npc.position.x - position.x, npc.position.z - position.z);
      distance > 3.6 || (identity(npc).culprit = `player`, npc.takeHit(position, 0.12 + (1 - distance / 3.6) * 0.22), npc.hostile || game.police.addHeat(0.6, `explosion`));
    }
    let playerDistance = Math.hypot(game.playerPos.x - position.x, game.playerPos.z - position.z);
    playerDistance < 25 && game.cam.kick(Math.min(0.7, 3 / (playerDistance + 3))), playerDistance < 2.2 && game.hurt(0.1, position);
  }
  tick(dt) {
    let game = this.g,
      player = game.player;
    this.time += dt, this.hud.visible(!game.paused), this.pickups.update(dt), this.updateProjs(dt), this.armedTick(), this.crowdTick(dt), this.arenaOn && this.arenaTick(dt);
    let holder = this.holder;
    if (holder && (holder.visible = !game.ride && !(game.locked || document.documentElement.classList.contains(`nu-cine`))), game.ride || game.health <= 0) {
      this.ringMesh.visible = !1, this.hud.hideSlot(!!game.ride), this.endBlock(), this.g.cam.fight = null, this.unaim();
      return;
    }
    this.hud.hideSlot(!1), this.slotT -= dt;
    for (let [npc, duration] of this.blind) npc.disposed || duration <= 0 || npc.down ? this.blind.delete(npc) : (this.blind.set(npc, duration - dt), npc.walker.busy = Math.max(npc.walker.busy, 0.15), npc.walker.vel.x += (Math.random() - 0.5) * 6 * dt, npc.walker.vel.z += (Math.random() - 0.5) * 6 * dt);
    if (!this.canAct()) {
      this.endBlock(), this.pend = null, this.ringMesh.visible = !1, this.g.cam.fight = null, this.unaim();
      return;
    }
    if (this.scroll) {
      let items = this.owned(),
        index = Math.max(0, items.indexOf(this.cur));
      items.length > 1 && this.equip(items[(index + (this.scroll > 0 ? 1 : items.length - 1)) % items.length]), this.scroll = 0;
    }
    input.pressed(`KeyG`) && this.drop();
    let ranged = WEAPON_SPECS[this.cur].kind !== `melee` && WEAPON_SPECS[this.cur].kind !== `spray`;
    this.aiming = ranged && input.held(`KeyK`, `Mouse2`) && this.dodgeT <= 0, this.g.cam.aim = this.aiming, this.cross.style.display = this.aiming ? `block` : `none`, this.aiming && (this.aimRay(), this.cross.style.borderColor = this.aimNpc ? `#ff4b55` : `rgb(255 255 255 / 0.9)`, this.pend || this.faceCamera(), this.fightT = Math.max(this.fightT, 1));
    let blockHeld = !ranged && input.held(`KeyK`, `Mouse2`) && !this.pend && this.dodgeT <= 0;
    if (blockHeld && !this.blocking && (this.blocking = !0, player.loco = !1, player.rig.anim = `block`, this.fightT = 5), this.blocking) {
      if (blockHeld) {
        let moving = Math.hypot(player.vel.x, player.vel.z) > 0.3;
        if (player.rig.anim = moving ? `blockwalk` : `block`, !moving && this.lock) {
          let angle = normalizeAngle(Math.atan2(this.lock.position.x - player.position.x, this.lock.position.z - player.position.z) - player.heading);
          player.heading = normalizeAngle(player.heading + Math.max(-8 * dt, Math.min(8 * dt, angle)));
        }
      } else this.endBlock();
    }
    if (input.pressed(`KeyL`) && !this.blocking && this.dodgeT <= 0 && player.grounded && (player.busy <= 0.25 || this.comboT > 0)) {
      let move = player.move;
      move.lengthSq() > 0.04 ? this.dodgeDir.copy(move).normalize() : (this.side = -this.side, this.dodgeDir.set(Math.cos(player.heading) * this.side, -Math.sin(player.heading) * this.side)), this.dodgeT = 0.42, player.heading = Math.atan2(this.dodgeDir.x, this.dodgeDir.y), player.busy = 0.5, player.rig.action(`dodge`), this.pend = null, audio23.play(`whoosh`, {
        pos: player.position,
        vol: 0.4,
        pitch: 0.7
      });
    }
    this.dodgeT > 0 && (this.dodgeT -= dt, player.vel.x = this.dodgeDir.x * 8.2, player.vel.z = this.dodgeDir.y * 8.2), this.comboT -= dt, this.comboT <= 0 && (this.step = 0);
    let pending = this.pend;
    if (pending?.kind === `melee` && pending.tgt && !pending.tgt.disposed && (!pending.tgt.down || pending.tgt.onBike)) {
      let target = pending.tgt,
        dx = target.position.x - player.position.x,
        dz = target.position.z - player.position.z,
        distance = Math.hypot(dx, dz) || 1,
        gap = distance - pending.def.reach * 0.75,
        angle = normalizeAngle(Math.atan2(dx, dz) - player.heading),
        turn = 20 * dt;
      if (player.heading = normalizeAngle(player.heading + Math.max(-turn, Math.min(turn, angle))), gap > 0.05) {
        let speed = Math.min(gap / Math.max(pending.t, 0.05) * 1.4, 9);
        player.vel.x = dx / distance * speed, player.vel.z = dz / distance * speed;
      }
    }
    if (this.pend && (this.pend.t -= dt) <= 0) {
      let resolved = this.pend;
      this.pend = null, this.resolve(resolved);
    }
    if (this.fightT -= dt, this.fightT <= 0 && player.stance === `fight` && (player.stance = `idle`), this.pose) {
      this.pose.t += dt;
      let progress = this.pose.t / this.pose.len;
      progress >= 1 ? this.pose = null : applyPose(player.rig.root, this.pose.name, progress, Math.min(1, progress * 8, (1 - progress) * 6));
    }
    this.pend?.kind === `spray` && (this.handPos(combatVectorC), Vehicle.fx?.puff(`dust`, combatVectorC.x, combatVectorC.y, combatVectorC.z, Math.sin(player.heading) * 5 + (Math.random() - 0.5), 0.2, Math.cos(player.heading) * 5 + (Math.random() - 0.5), 1));
    let fighting = this.fightT > 0 || this.blocking,
      lock = this.lock,
      picked = fighting ? this.pickTarget(5, 1.8) : null,
      keep = fighting && lock && !lock.disposed && (!lock.down || lock.onBike) && lock.position.distanceTo(player.position) < 6;
    if (this.lock = keep && (!picked || picked === lock || picked.position.distanceTo(player.position) > lock.position.distanceTo(player.position) - 1.5) ? lock : picked, this.g.cam.fight = this.lock && this.lock.hostile ? this.lock.position : null, this.ringMesh.visible = !!this.lock, this.lock) {
      let point = this.lock.position;
      this.ringMesh.position.set(point.x, point.y + 0.06, point.z), this.ringMesh.rotation.y += dt * 1.5, this.ringMesh.material.opacity = 0.55 + 0.35 * Math.sin(this.time * 6);
    }
    this.twoT -= dt;
    let twoHanded = !!this.holder && !!WEAPON_SPECS[this.cur].two && (this.twoT > 0 || this.blocking),
      rig = player.rig;
    if (twoHanded) {
      let child = this.holder.children[0];
      child && (child.updateWorldMatrix(!0, !1), rig.setHands?.(child.localToWorld(combatVectorA.set(0, -0.12, 0)), null, 1), this.twoOn = !0);
    } else this.twoOn &&= (rig.setHands?.(null, null), !1);
    this.cur === `fists` && this.slotT <= 0 && this.hud.hideSlot(!0);
  }
  unaim() {
    this.aiming && (this.aiming = !1, this.g.cam.aim = !1, this.cross.style.display = `none`);
  }
  endBlock() {
    if (!this.blocking) return;
    this.blocking = !1;
    let rig = this.g.player.rig;
    (rig.anim === `block` || rig.anim === `blockwalk`) && (this.g.player.loco = !0, rig.anim = `idle`);
  }
  arm(npc, id) {
    this.armed.get(npc)?.holder.removeFromParent();
    let holder = attachHeld(npc.rig.root, id, weaponModel(id));
    holder && this.armed.set(npc, {
      id: id,
      holder: holder,
      strike: 0,
      hits: 0
    });
  }
  armedTick() {
    for (let [npc, state] of this.armed) {
      if (npc.disposed) {
        this.armed.delete(npc);
        continue;
      }
      if (npc.down && state.holder.parent) {
        state.holder.removeFromParent();
        let spec = WEAPON_SPECS[state.id];
        combatVectorA.copy(npc.position), combatVectorA.y = this.g.phys.groundY(combatVectorA.x, combatVectorA.y + 1, combatVectorA.z), Number.isFinite(combatVectorA.y) && this.pickups.add(state.id, combatVectorA, spec.kind === `melee` ? Math.ceil((spec.dur ?? 4) * 0.5) : void 0), this.armed.delete(npc);
        continue;
      }
      let strike = identity(npc).strike;
      if (npc.fighting && strike > state.strike + 0.01) {
        let spec = WEAPON_SPECS[state.id];
        npc.rig.action(Math.random() < 0.3 ? `swingheavy` : Math.random() < 0.5 ? `swing` : `swing2`), identity(npc).strikeDmg = spec.dmg * 0.45, audio23.play(`whoosh`, {
          pos: npc.position,
          vol: 0.5,
          pitch: 0.85
        });
      }
      state.strike = strike;
    }
  }
  crowdTick(dt) {
    let game = this.g;
    if (this.ring.size && !game.ride) {
      let center = game.player.position,
        entries = [...this.ring.entries()];
      for (let [npc, slot] of entries) {
        if (npc.disposed || npc.down) continue;
        (slot.shuffle -= dt) <= 0 && (slot.shuffle = 1.8 + Math.random() * 2.6, slot.ang += (Math.random() - 0.5) * 0.9, slot.r = 2.6 + Math.random() * 0.9);
        for (let [other, otherSlot] of entries) if (other !== npc) {
          let delta = Math.atan2(Math.sin(slot.ang - otherSlot.ang), Math.cos(slot.ang - otherSlot.ang));
          Math.abs(delta) < 0.85 && (slot.ang += Math.sign(delta || 1) * dt * 0.8);
        }
        let dx = center.x + Math.cos(slot.ang) * slot.r - npc.position.x,
          dz = center.z + Math.sin(slot.ang) * slot.r - npc.position.z,
          distance = Math.hypot(dx, dz);
        if (npc.walker.busy <= 0) {
          if (distance > 0.9) {
            let speed = Math.min(2.4, 0.9 + distance * 0.8);
            npc.walker.vel.x = dx / distance * speed, npc.walker.vel.z = dz / distance * speed;
          } else npc.walker.vel.x *= 0.8, npc.walker.vel.z *= 0.8;
        }
        npc.face(center.x, center.z);
      }
    }
    if (this.crowdT -= dt, this.crowdT > 0) return;
    this.crowdT = 0.25;
    let playerPos = game.playerPos,
      foes = [];
    for (let npc of game.npcs) !npc.disposed && !npc.dead && npc.hostile && !npc.dog && (identity(npc).foe === `player` || this.ring.has(npc)) && foes.push(npc);
    for (let npc of [...this.ring.keys()]) (npc.disposed || npc.dead || !npc.hostile) && (this.ring.delete(npc), this.turn.delete(npc));
    let fighting = foes.filter(npc => npc.fighting),
      maxFighters = foes.length <= 2 ? foes.length : 2;
    if (game.ride || game.health <= 0) for (let npc of [...this.ring.keys()]) this.promote(npc); else {
      for (let npc of fighting) Math.hypot(npc.position.x - playerPos.x, npc.position.z - playerPos.z) < 3 && this.turn.set(npc, (this.turn.get(npc) ?? 0) + 0.25);
      for (let [npc, slot] of this.ring) npc.health < slot.hp - 0.01 ? this.promote(npc) : slot.hp = npc.health;
      let active = foes.filter(npc => npc.fighting);
      if (active.length > maxFighters || this.ring.size > 0 && active.some(npc => (this.turn.get(npc) ?? 0) > 3.4)) {
        let candidate = active.filter(npc => identity(npc).strike <= 0 && npc.walker.busy <= 0).sort((a, b) => (this.turn.get(b) ?? 0) - (this.turn.get(a) ?? 0))[0];
        candidate && this.demote(candidate);
      }
      if (foes.filter(npc => npc.fighting).length < maxFighters && this.ring.size) {
        let oldest = [...this.ring.entries()].filter(([npc]) => !npc.down).sort((a, b) => a[1].since - b[1].since)[0];
        oldest && this.promote(oldest[0]);
      }
    }
    let active = foes.length > 0;
    this.calmT = active ? 0 : this.calmT + 0.25, this.watch(active, playerPos);
  }
  demote(npc) {
    npc.idle(`fight`), npc.walker.stance = `fight`, npc.hostile = !0;
    let center = this.g.player.position;
    this.ring.set(npc, {
      since: this.time,
      hp: npc.health,
      ang: Math.atan2(npc.position.z - center.z, npc.position.x - center.x),
      r: 2.8 + Math.random() * 0.6,
      shuffle: 1 + Math.random() * 2
    }), this.turn.delete(npc);
  }
  promote(npc) {
    this.ring.delete(npc), this.turn.set(npc, 0), npc.fight(`player`);
  }
  watch(active, center) {
    let game = this.g;
    if (!active) {
      if (this.calmT > 3) for (let [npc] of this.watchers) !npc.disposed && npc.mode !== `down` && npc.wander(), this.watchers.delete(npc);
      return;
    }
    if (this.watchers.size < 6) for (let npc of game.npcs) {
      if (this.watchers.size >= 6) break;
      if (npc.disposed || npc.hostile || npc.dog || !npc.ambient || this.watchers.has(npc) || npc.mode !== `idle` && npc.mode !== `wander` && npc.mode !== `go`) continue;
      let distance = Math.hypot(npc.position.x - center.x, npc.position.z - center.z);
      distance < 7 || distance > 26 || this.watchers.set(npc, {
        a: Math.random() * Math.PI * 2,
        film: this.watchers.size % 2 == 0,
        set: !1
      });
    }
    let index = 0;
    for (let [npc, slot] of this.watchers) {
      if (index++, npc.disposed || npc.dead || npc.mode === `down`) {
        this.watchers.delete(npc);
        continue;
      }
      if (npc.mode === `flee`) {
        slot.set = !1;
        continue;
      }
      let radius = 9.8 + index % 3 * 1.1,
        angle = slot.a + index * 0.9,
        x = center.x + Math.cos(angle) * radius,
        z = center.z + Math.sin(angle) * radius,
        distance = Math.hypot(npc.position.x - x, npc.position.z - z);
      distance > 1.8 && (!slot.set || npc.mode !== `go`) ? (npc.goTo(x, z, 2.4), slot.set = !0) : distance <= 1.8 && npc.mode === `go` || distance <= 1.8 && npc.mode === `idle` && (slot.set = !0, identity(npc).pose !== (slot.film ? `phone` : `folded`) && npc.idle(slot.film ? `phone` : `folded`), npc.face(center.x, center.z), Math.random() < 0.05 && showCaption(game, npc.position, randomFrom([`Fight fight!`, `Record maadu!`, `Yaaru guru ade?`, `Police ge phone maadi!`, `Super fight guru`]), 2.4));
    }
    for (let [npc, slot] of this.watchers) slot.film && npc.mode === `idle` && !npc.disposed && applyPose(npc.rig.root, `film`, 0, 1);
  }
  arena(x, z) {
    let game = this.g;
    game.player.teleport(combatVectorA.set(x, game.phys.groundY(x, 5, z), z), 0), game.cam.snap(), this.giveAll(), this.equip(`bat`), game.police.clear(), this.arenaOn = {
      x: x,
      z: z,
      t: 0,
      bystanders: []
    }, WEAPON_NAMES.filter(id => id !== `fists`).forEach((id, index) => {
      let angle = Math.PI * 0.5 + (index - 8) * 0.28,
        radius = 6.5,
        px = x + Math.cos(angle) * radius,
        pz = z - Math.sin(angle) * radius;
      this.pickups.add(id, combatVectorB.set(px, game.phys.groundY(px, 5, pz), pz), void 0, !0);
    }), this.spawnGoons();
  }
  spawnGoons() {
    let arena = this.arenaOn,
      game = this.g,
      weapons = [`lathi`, `bat`, null, `hockey`, null];
    if (weapons.forEach((weapon, index) => {
      let angle = index / weapons.length * Math.PI * 2 + 0.4,
        x = arena.x + Math.cos(angle) * 6.5,
        z = arena.z + Math.sin(angle) * 6.5,
        goon = new Pedestrian(game, index % 2 ? CAST.goon : CAST.goon2, combatVectorA.set(x, game.phys.groundY(x, 5, z), z), angle + Math.PI);
      goon.hostile = !0, weapon && this.arm(goon, weapon), goon.fight(`player`), this.arenaGoons.push(goon);
    }), arena.bystanders.length < 8) {
      let cast = [CAST.nikhil, CAST.mani, CAST.kavya, CAST.leela, CAST.colonel, CAST.gopal, CAST.kabir, CAST.chirag];
      cast.forEach((name, index) => {
        let angle = index / cast.length * Math.PI * 2,
          x = arena.x + Math.cos(angle) * 16,
          z = arena.z + Math.sin(angle) * 16,
          bystander = new Pedestrian(game, name, combatVectorA.set(x, game.phys.groundY(x, 5, z), z), angle + Math.PI, {
            ambient: !0
          });
        bystander.idle(`talk`), arena.bystanders.push(bystander);
      });
    }
  }
  arenaGoons = [];
  arenaTick(dt) {
    let arena = this.arenaOn;
    if (this.arenaGoons = this.arenaGoons.filter(npc => !npc.disposed), this.arenaGoons.length && this.arenaGoons.every(npc => npc.down)) {
      if (arena.t += dt, arena.t > 6) {
        for (let npc of this.arenaGoons) npc.dispose();
        this.arenaGoons = [], arena.t = 0, this.spawnGoons();
      }
    } else arena.t = 0;
  }
  };
function geometryKey(object, material) {
  let mesh = object,
    geometry = mesh.geometry,
    attributes = geometry?.attributes ?? {},
    morph = geometry?.morphAttributes ?? {};
  return [Array.isArray(material) ? material.map(entry => entry.uuid).join(`+`) : material.uuid, mesh.type, mesh.instanceColor != null, mesh.morphTexture != null, mesh._colorsTexture != null, Object.keys(attributes).join(`,`), attributes.color?.itemSize ?? 0, Object.entries(morph).map(([key, list]) => `${key}${list?.length ?? 0}`).join(`,`)].join(`|`);
}
function mergeByMaterial(objects) {
  let byKey = new Map();
  for (let object of objects) object.traverse(child => {
    let material = child.material;
    if (!material || !(child.isMesh || child.isPoints || child.isLine || child.isSprite)) return;
    let key = geometryKey(child, material);
    byKey.has(key) || byKey.set(key, child);
  });
  let list = [...byKey.values()],
    holder = new Object3D();
  return holder.traverse = callback => {
    for (let object of list) callback(object);
  }, {
    holder: holder,
    count: list.length
  };
}
async function captureChunks(game, camera, budget = 15e5) {
  let city = game.scene.getObjectByName(`city`);
  if (!city) return;
  camera.updateMatrixWorld();
  let frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)),
    batches = [],
    current = null,
    total = 0;
  for (let chunk of city.children) {
    if (!chunk.visible || !/^chunk /.test(chunk.name)) continue;
    let lazy = [],
      count = 0;
    chunk.traverseVisible(node => {
      if (node.isMesh && frustum.intersectsObject(node)) for (let attribute of Object.values(node.geometry.attributes)) attribute.make && (lazy.push(attribute), count += attribute.count);
    }), lazy.length && ((!current || total + count > budget) && (current = {
      groups: [],
      lazy: []
    }, batches.push(current), total = 0), current.groups.push(chunk), current.lazy.push(...lazy), total += count);
  }
  if (!batches.length) return;
  let sceneNodes = game.scene.children.filter(node => node !== city && node.visible && !node.isLight && !node.getObjectsByProperty(`isLight`, true).length),
    cityNodes = city.children.filter(node => node.visible),
    materialVisibility = new Map();
  for (let batch of batches) for (let chunk of batch.groups) chunk.traverse(node => {
    for (let material of [node.material ?? []].flat()) materialVisibility.has(material) || materialVisibility.set(material, material.visible);
  });
  try {
    for (let node of sceneNodes) node.visible = !1;
    for (let node of cityNodes) node.visible = !1;
    for (let material of materialVisibility.keys()) material.visible = !1;
    for (let batch of batches) {
      let started = performance.now();
      for (let attribute of batch.lazy) attribute.array, performance.now() - started > 40 && (await WS(), started = performance.now());
      for (let chunk of batch.groups) chunk.visible = !0;
      game.renderer.setRenderTarget(game.composer.renderTarget1), game.renderer.render(game.scene, camera), game.renderer.setRenderTarget(null);
      for (let chunk of batch.groups) chunk.visible = !1;
      await WS();
    }
  } finally {
    for (let node of sceneNodes) node.visible = !0;
    for (let node of cityNodes) node.visible = !0;
    for (let [material, visible] of materialVisibility) material.visible = visible;
  }
}
async function warmTextures(game, camera) {
  camera.updateMatrixWorld();
  let frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)),
    textures = new Set(),
    addTexture = texture => {
      texture?.isTexture && !texture.isRenderTargetTexture && textures.add(texture);
    };
  game.scene.traverseVisible(node => {
    let object = node;
    if (object.material && !(object.frustumCulled && object.geometry?.boundingSphere && !frustum.intersectsObject(object))) for (let material of Array.isArray(object.material) ? object.material : [object.material]) {
      for (let value of Object.values(material)) addTexture(value);
      for (let uniform of Object.values(material.uniforms ?? {})) addTexture(uniform?.value);
    }
  });
  let started = performance.now();
  for (let texture of textures) texture.version > 0 && game.renderer.initTexture(texture), performance.now() - started > 40 && (await WS(), started = performance.now());
}
let nextMessage = () => new Promise(resolve => {
    let channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close(), resolve();
    }, channel.port2.postMessage(0);
  }),
  WS = () => new Promise(resolve => {
    if (document.hidden) {
      nextMessage().then(resolve);
      return;
    }
    let handle = 0,
      onVisibility = () => {
        document.hidden && (cancelAnimationFrame(handle), document.removeEventListener(`visibilitychange`, onVisibility), nextMessage().then(resolve));
      };
    handle = requestAnimationFrame(() => {
      document.removeEventListener(`visibilitychange`, onVisibility), resolve();
    }), document.addEventListener(`visibilitychange`, onVisibility);
  }),
  streamQueue = [],
  streamCounters = {
    vehicles: 0,
    compile: 0,
    probe: 0,
    lamp: 0,
    upload: 0,
    programs: 0
  },
  pendingTask = null;
async function runDeferredTask() {
  let task = pendingTask;
  return pendingTask = null, task ? task() : null;
}
async function buildWarmup(game) {
  let started = performance.now(),
    render = game.r,
    camera = render.camera;
  warmVehicles(VEHICLE_TEMPLATES);
  let afterTemplates = performance.now(),
    group = new Object3D();
  group.name = `warmup`;
  let forward = camera.getWorldDirection(new Vector3()).setY(0).normalize(),
    right = new Vector3(-forward.z, 0, forward.x),
    center = camera.position.clone().addScaledVector(forward, 12).setY(0),
    vehicles = VEHICLE_TEMPLATES.map(prefab => {
      try {
        return assembleVehicle(prefab, 0);
      } catch {
        return null;
      }
    }).filter(entry => entry !== null);
  vehicles.forEach((vehicle, index) => {
    vehicle.root.position.copy(center).addScaledVector(right, (index - vehicles.length / 2) * 0.6), group.add(vehicle.root);
  });
  let people = character2.filter(isCharacter).map(name => {
    try {
      return createCharacter({
        model: name
      });
    } catch {
      return null;
    }
  }).filter(entry => entry !== null);
  try {
    people.push(createCharacter({
      model: character2[0],
      top: 9417946,
      bottom: 3491434
    }));
  } catch {}
  try {
    people.push(createCoatCharacter({
      coat: 10119738
    }));
  } catch {}
  people.forEach((person, index) => {
    person.root.position.copy(center).addScaledVector(forward, 2).addScaledVector(right, (index - people.length / 2) * 0.3), group.add(person.root);
  }), softenCharacterMaterials(people[0]?.root);
  let fadePeople = game.q.has(`nowarmfade`) ? [] : character2.filter(isCharacter).slice(1).map(name => {
    try {
      return createCharacter({
        model: name
      });
    } catch {
      return null;
    }
  }).filter(entry => entry !== null);
  fadePeople.forEach((person, index) => {
    softenCharacterMaterials(person.root), person.root.position.copy(center).addScaledVector(forward, 2.6).addScaledVector(right, (index - fadePeople.length / 2) * 0.3), group.add(person.root);
  });
  let warmBeacon = game.beacon(center.x, center.z),
    showProps = !game.q.has(`nowarm17`);
  (showProps ? [createProp(`phone`), idCard(0)] : []).forEach((item, index) => {
    softenCharacterMaterials(item), item.position.copy(center).addScaledVector(forward, 3).addScaledVector(right, index * 0.3), group.add(item);
  });
  let glassSwaps = [];
  for (let vehicle of showProps ? vehicles : []) {
    let glass = vehicle.parts?.glass;
    glass && !Array.isArray(glass.material) && glass.material.isMeshPhysicalMaterial && (glassSwaps.push({
      mesh: glass,
      was: glass.material
    }), glass.material = damageMaterial(glass.material, {
      value: new Vector4(0, 0, 0, 0.5)
    }), streamQueue.push(glass.material));
  }
  let libraryProps = PROP_NAMES.filter(name => hasAsset(name)).map(name => {
    try {
      return library8(name);
    } catch {
      return null;
    }
  }).filter(entry => entry !== null);
  libraryProps.forEach((prop, index) => {
    prop.position.copy(center).addScaledVector(forward, -4).addScaledVector(right, (index - libraryProps.length / 2) * 0.7), group.add(prop);
  });
  let testMeshes = createArtMaterials(),
    plane = new PlaneGeometry(0.1, 0.1),
    noNormalPlane = new PlaneGeometry(0.1, 0.1);
  noNormalPlane.deleteAttribute(`normal`), testMeshes.push(new Mesh(plane, new MeshBasicMaterial({
    map: new Texture(document.createElement(`canvas`))
  }))), testMeshes.push(new Mesh(plane, new MeshBasicMaterial({
    transparent: !0,
    side: 1,
    depthWrite: !1
  }))), testMeshes.push(new Mesh(noNormalPlane, new MeshBasicMaterial({
    map: new Texture(document.createElement(`canvas`)),
    transparent: !0,
    side: 1,
    depthWrite: !1
  }))), testMeshes.push(new Mesh(plane, new MeshStandardMaterial({
    vertexColors: !0,
    side: 2
  }))), testMeshes.push(new Mesh(plane, makeClothMaterial())), testMeshes.push(new Mesh(new ConeGeometry(0.1, 0.2, 8, 1, !0), fieldMaterial()));
  let pointsGeometry = new BufferGeometry();
  pointsGeometry.setAttribute(`position`, new BufferAttribute(new Float32Array(3), 3)), pointsGeometry.setAttribute(`color`, new BufferAttribute(new Float32Array(3), 3)), testMeshes.push(new Points(pointsGeometry, new PointsMaterial({
    map: new Texture(document.createElement(`canvas`)),
    transparent: !0,
    vertexColors: !0,
    size: 0.1
  }))), testMeshes.forEach(item => {
    item.position.copy(center).addScaledVector(forward, -6), group.add(item);
  }), render.scene.add(group), render.renderer.setRenderTarget(render.composer.renderTarget1), render.adoptScene?.();
  let revealedObjects = [],
    hiddenLights = [],
    hideInvisibleLights = (object, visible) => {
      let shown = visible && object.visible;
      if (object.isLight) !shown && object.visible && (object.visible = !1, hiddenLights.push(object));else for (let child of object.children) hideInvisibleLights(child, shown);
    };
  hideInvisibleLights(render.scene, !0);
  let hiddenLightSet = new Set(hiddenLights),
    revealHidden = object => {
      if (!object.isLight) {
        object.visible || (object.visible = !0, revealedObjects.push(object));
        for (let child of object.children) revealHidden(child);
      }
    };
  revealHidden(render.scene);
  let compilePromise = null;
  try {
    compilePromise = render.renderer.compileAsync(render.scene, camera);
  } catch {}
  for (let object of revealedObjects) object.visible = !1;
  for (let object of hiddenLightSet) object.visible = !0;
  try {
    await compilePromise;
  } catch {}
  console.info(`[warmup] hidden objects compiled: ${revealedObjects.length}, programs now ${render.renderer.info.programs?.length}`);
  let afterCompile = performance.now(),
    probeCamera = render.refl.cam?.children[0],
    noKinds = game.q.has(`nokinds`),
    compileProbe = async () => {
      if (!probeCamera) return;
      let probeTargets = [],
        wasVisible = group.visible;
      group.visible = !0, render.renderer.setRenderTarget(render.composer.renderTarget1);
      for (let child of render.scene.children) for (let object of child.name === `city` ? child.children : [child]) object.layers.isEnabled(6) && probeTargets.push(object);
      let merged = noKinds ? null : mergeByMaterial(probeTargets),
        probePromise = null;
      try {
        probePromise = merged ? render.renderer.compileAsync(merged.holder, probeCamera, render.scene) : Promise.all(probeTargets.map(object => render.renderer.compileAsync(object, probeCamera, render.scene)));
      } catch {}
      render.renderer.setRenderTarget(null), group.visible = wasVisible;
      try {
        await probePromise;
      } catch {}
      console.info(`[warmup] reflection probe: ${probeTargets.length} groups, ${merged?.count ?? `all`} kinds, programs now ${render.renderer.info.programs?.length}`);
    },
    noShadows = render.tier.shadows === !1;
  noShadows || (await compileProbe()), render.renderer.setRenderTarget(null);
  let beforeLamp = performance.now(),
    warmLamps = !game.q.has(`nowarm28`) && render.tier.lampLights,
    beforeUpload = performance.now(),
    shadowVariants = new Map();
  render.scene.traverseVisible(node => {
    let object = node,
      material = Array.isArray(object.material) ? object.material[0] : object.material;
    if (!object.isMesh || !object.castShadow || !material || node.name === `warmup`) return;
    let base = material,
      key = [!!base.map, !!base.alphaMap, base.alphaTest > 0, base.alphaHash, object.isSkinnedMesh, object.isInstancedMesh, !!object.instanceColor, object.isBatchedMesh, !!object.geometry.morphAttributes.position, !!object.customDepthMaterial, +!!base.displacementMap, base.side, base.shadowSide, base.map?.channel ?? 0].join();
    shadowVariants.has(key) || shadowVariants.set(key, object);
  }), game.q.has(`nearfirst`) && game.cityUpdate(0, camera.position), game.q.has(`noslice`) || (await captureChunks(render, camera), await warmTextures(render, camera));
  let culled = [...shadowVariants.values()].filter(object => object.frustumCulled);
  for (let object of culled) object.frustumCulled = !1;
  !game.q.has(`nowarm28`) && render.tier.msaa > 0 ? render.renderWithSmaa() : render.render();
  for (let object of culled) object.frustumCulled = !0;
  for (let swap of glassSwaps) swap.mesh.material = swap.was;
  let cleanupWarmup = () => {
    group.removeFromParent(), warmBeacon.removeFromParent();
    for (let vehicle of vehicles) vehicle.dispose?.();
  };
  noShadows || warmLamps ? (group.visible = !1, warmBeacon.visible = !1, pendingTask = async () => {
    let startedAt = performance.now();
    try {
      if (noShadows && (await compileProbe()), warmLamps) {
        group.visible = !0;
        let lampTask = render.prewarmLampOff();
        group.visible = !1, await lampTask;
      }
    } catch {}
    return cleanupWarmup(), {
      secs: +((performance.now() - startedAt) / 1e3).toFixed(1),
      probe: noShadows,
      lamp: warmLamps,
      programs: render.renderer.info.programs?.length ?? 0
    };
  }) : cleanupWarmup();
  let secondsBetween = (start, end) => +((end - start) / 1e3).toFixed(1);
  Object.assign(streamCounters, {
    vehicles: secondsBetween(started, afterTemplates),
    compile: secondsBetween(afterTemplates, afterCompile),
    probe: secondsBetween(afterCompile, beforeLamp),
    lamp: secondsBetween(beforeLamp, beforeUpload),
    upload: secondsBetween(beforeUpload, performance.now()),
    programs: render.renderer.info.programs?.length ?? 0
  }), console.info(`[warmup] ${libraryProps.length} props, vehicle templates ${Math.round(afterTemplates - started)} ms, shaders ${Math.round(beforeUpload - afterTemplates)} ms, upload ${Math.round(performance.now() - beforeUpload)} ms (${vehicles.length} vehicles, ${people.length} people)`);
}
let XS = 0.15,
  ZS = 0.15,
  QS = `nu.fp.taught`,
  $S = {
    sprint: SPRINT_SPEED * 0.72,
    fullSprint: SPRINT_SPEED * 0.85,
    fallChance: 0.25,
    fallChanceDark: 0.38,
    fallCool: 180,
    safeStart: 120,
    slabChance: 0.15,
    slabCool: 45,
    tripChance: 0.12,
    tripCool: 300,
    ignore: {
      mission: !1,
      wanted: !1,
      start: !1
    }
  };
function footpathTicker(game) {
  let tuning = $S,
    lastPatch = null,
    fallCount = 0,
    stumbleCount = 0,
    climbGrace = 0,
    lastClunkAt = -9,
    lastSlab = null,
    teeterState = null,
    hop = null,
    teeter = null,
    fallReadyAt = 0,
    slabReadyAt = 0,
    tripReadyAt = 0,
    taught = !1;
  try {
    taught = localStorage.getItem(QS) === `1`;
  } catch {}
  let state = {
      falls: 0,
      stumbles: 0,
      trips: 0,
      hops: 0,
      teeters: 0,
      skirts: 0,
      inHole: !1,
      last: ``,
      onAir: 0,
      played: 0,
      taught: taught
    },
    log = [],
    recordLog = message => {
      log.push(`${game.time.toFixed(1)} ${message}`), log.length > 30 && log.shift();
    },
    win = window;
  win.__fp = {
    FPB: footpathState,
    gapAt: slabAt,
    slabAt: patchAt,
    state: state,
    R: tuning,
    log: log,
    fall: item => fallInto(item),
    resetCool: () => {
      fallReadyAt = slabReadyAt = tripReadyAt = 0, lastSlab = null, teeterState = null;
    }
  };
  function isBusy() {
    let player = game.player;
    return !!(game.ride || game.locked || game.camShot || game.lockstep || game.paused || game.boarding || !player.active || player.climb || player.script || player.downT > 0 || player.swimming || player.depth > 0.05);
  }
  function isSuppressed() {
    let timerEnded = game.hud.timerEnd != null;
    return !tuning.ignore.mission && !!game.story?.current || !tuning.ignore.wanted && (game.police?.level ?? 0) > 0 || timerEnded || !tuning.ignore.start && state.played < tuning.safeStart;
  }
  function isPoorVisibility() {
    let weather = game.weather,
      hour = weather?.hour ?? 12;
    return hour < 6.3 || hour > 18.8 || (weather?.rain ?? 0) > 0.3;
  }
  function findGapRun(x, z, dx, dz, limit) {
    for (let a = 0; a <= limit; a += 0.08) {
      let slab = slabAt(x + dx * a, z + dz * a, -0.15);
      if (!slab) continue;
      let end = a;
      for (; end < a + 3 && slabAt(x + dx * end, z + dz * end, -0.15) === slab;) end += 0.05;
      return {
        g: slab,
        s0: a,
        s1: end
      };
    }
    return null;
  }
  function startHop(dx, dz, distance, speed) {
    let player = game.player,
      scale = Math.max(0.26, Math.min(0.42, distance / Math.max(speed, 2.6))),
      total = distance / scale;
    hop = {
      vx: dx * total,
      vz: dz * total,
      t: 0
    }, player.vel.set(hop.vx, 9 * scale, hop.vz), player.grounded = !1, player.rig.action(`hop`), Math.random() < 0.3 && playVoice(`effort`, 1, 4), state.hops++, state.last = `hop`;
  }
  function fallInto(slab) {
    let player = game.player,
      position = player.position,
      landingY = slab.bottom + 0.12,
      from = position.clone(),
      alongNormal = (position.x - slab.x) * slab.n[0] + (position.z - slab.z) * slab.n[1],
      alongTangent = (position.x - slab.x) * slab.t[0] + (position.z - slab.z) * slab.t[1],
      clampedTangent = Math.max(-slab.hz + 0.25, Math.min(slab.hz - 0.25, alongTangent)),
      clampedNormal = Math.max(-slab.hx + 0.3, Math.min(slab.hx - 0.3, alongNormal)) * 0.3,
      landing = new Vector3(slab.x + slab.n[0] * clampedNormal + slab.t[0] * clampedTangent, landingY, slab.z + slab.n[1] * clampedNormal + slab.t[1] * clampedTangent),
      wet = (game.weather?.rain ?? 0) > 0.15,
      elapsed = 0,
      phase = 0,
      vy = Math.min(0, player.vel.y);
    player.vel.set(0, 0, 0), hop = null, teeter = null, teeterState = null, state.inHole = !0, state.last = slab.kind, state.falls = ++fallCount, fallReadyAt = game.time + tuning.fallCool, playVoice(`fall`, 0.8), player.script = dt => {
      if (elapsed += dt, phase === 0) {
        vy -= 18 * dt;
        let height = Math.max(landingY, player.position.y + vy * dt),
          blend = Math.min(1, elapsed / 0.18);
        return player.pose(from.x + (landing.x - from.x) * blend, height, from.z + (landing.z - from.z) * blend), height <= landingY && (phase = 1, elapsed = 0, audio.play(wet ? `splash` : `thud`, {
          pos: landing,
          vol: wet ? 0.9 : 0.7
        }), wet && Vehicle.fx?.puff(`splash`, landing.x, landing.y + 0.3, landing.z, 0, 2.5, 0, 6), game.hurt(slab.kind === `manhole` ? 0.14 : 0.07), player.rig.action(`landhard`), game.cam.kick(0.25)), !1;
      }
      if (phase === 1) {
        if (player.pose(landing.x, landingY, landing.z), elapsed > 0.75) {
          phase = 2;
          let outPoint = new Vector3(slab.out[0], XS, slab.out[1]),
            edgePoint = new Vector3(slab.x + slab.n[0] * slab.hx, XS, slab.z + slab.n[1] * slab.hx);
          return player.climbOut(outPoint, edgePoint, XS), state.inHole = !1, climbGrace = 1.5, !0;
        }
        return !1;
      }
      return !0;
    };
  }
  function chooseFallOutcome() {
    return isSuppressed() || game.time < fallReadyAt || Math.hypot(game.player.vel.x, game.player.vel.z) < tuning.fullSprint ? `teeter` : Math.random() < (isPoorVisibility() ? tuning.fallChanceDark : tuning.fallChance) ? `fall` : `teeter`;
  }
  return dt => {
    if (climbGrace = Math.max(0, climbGrace - dt), !footpathState.planned || !game.player || isBusy()) {
      hop = null, teeter = null;
      return;
    }
    state.played += dt;
    let player = game.player,
      position = player.position;
    if (hop) {
      if (hop.t += dt, !player.grounded || hop.t < 0.08) {
        player.vel.x = hop.vx, player.vel.z = hop.vz, player.air = 0;
        return;
      }
      hop = null;
    }
    if (!player.grounded || position.y < 0.06999999999999999) return;
    let speed = Math.hypot(player.vel.x, player.vel.z),
      dirX = speed > 0.05 ? player.vel.x / speed : 0,
      dirZ = speed > 0.05 ? player.vel.z / speed : 0;
    if (!taught && slabAt(position.x, position.z, -4)) {
      taught = state.taught = !0;
      try {
        localStorage.setItem(QS, `1`);
      } catch {}
      game.hud.toast(`Footpaths here bite. Watch the open drains.`, 4200);
    }
    if (teeter) {
      teeter.t -= dt;
      let along = player.vel.x * teeter.dx + player.vel.z * teeter.dz;
      if (along > 0.9 && (player.vel.x -= teeter.dx * (along - 0.9), player.vel.z -= teeter.dz * (along - 0.9)), teeter.t <= 0) {
        let current = teeter,
          gap = findGapRun(position.x, position.z, current.dx, current.dz, 1.2);
        teeter = null, gap && startHop(current.dx, current.dz, gap.s1 + 0.05, speed);
      }
      return;
    }
    let slab = slabAt(position.x, position.z, 0.08);
    if (slab && teeterState === `fall` && slab === lastSlab && climbGrace <= 0) {
      fallInto(slab);
      return;
    }
    if (slab && teeterState !== `fall`) {
      if (state.onAir += dt, recordLog(`over ${slab.kind} sp=${speed.toFixed(1)}`), speed > 0.4) {
        let route = findGapRun(position.x, position.z, dirX, dirZ, 0);
        startHop(dirX, dirZ, (route ? route.s1 : 0.6) + 0.05, speed);
        return;
      }
      let gapNormal = (position.x - slab.x) * slab.n[0] + (position.z - slab.z) * slab.n[1],
        gapTangent = (position.x - slab.x) * slab.t[0] + (position.z - slab.z) * slab.t[1],
        useNormal = slab.hx - Math.abs(gapNormal) < slab.hz - Math.abs(gapTangent);
      startHop(useNormal ? slab.n[0] * Math.sign(gapNormal || 1) : slab.t[0] * Math.sign(gapTangent || 1), useNormal ? slab.n[1] * Math.sign(gapNormal || 1) : slab.t[1] * Math.sign(gapTangent || 1), (useNormal ? slab.hx - Math.abs(gapNormal) : slab.hz - Math.abs(gapTangent)) + ZS + 0.35, 2.6);
      return;
    }
    if (speed > 0.3) {
      let forwardX = Math.sin(player.heading),
        forwardZ = Math.cos(player.heading),
        scan = findGapRun(position.x, position.z, forwardX, forwardZ, 1 + speed * 0.55);
      if (!scan) lastSlab && !slabAt(position.x, position.z, -2.5) && (lastSlab = null, teeterState = null);else {
        let slabHit = scan.g,
          sideX = -forwardZ,
          sideZ = forwardX,
          offset = (position.x - slabHit.x) * sideX + (position.z - slabHit.z) * sideZ,
          extent = Math.abs(sideX * slabHit.n[0] + sideZ * slabHit.n[1]) * slabHit.hx + Math.abs(sideX * slabHit.t[0] + sideZ * slabHit.t[1]) * slabHit.hz,
          sign = Math.sign(sideX * slabHit.n[0] + sideZ * slabHit.n[1]) || 1,
          clearance = (offset * sign < -0.6 * extent ? -sign : sign) * (extent + ZS + 0.1) - offset,
          span = scan.s1 - scan.s0,
          fast = speed > tuning.sprint,
          narrow = span < 2 * ZS;
        if ((fast ? Math.abs(clearance) < 0.3 : slabHit.kind === `manhole` || span > 1.3 || narrow) && (scan.s0 > 0.15 || narrow)) {
          let steerWindow = Math.max(0.22, scan.s0 / speed - 0.1),
            steer = Math.max(-2.2, Math.min(2.2, 1.4 * clearance / steerWindow)),
            lateral = player.vel.x * sideX + player.vel.z * sideZ;
          player.vel.x += sideX * (steer - lateral), player.vel.z += sideZ * (steer - lateral), lastSlab !== slabHit && (lastSlab = slabHit, teeterState = null, state.skirts++, state.last = `skirt`, recordLog(`skirt ${slabHit.kind} s0=${scan.s0.toFixed(2)} need=${clearance.toFixed(2)} sp=${speed.toFixed(1)}`));
        } else if (fast) {
          if (lastSlab !== slabHit && (lastSlab = slabHit, teeterState = null), teeterState === null && scan.s0 < 0.3 + speed * 0.07 && (teeterState = chooseFallOutcome()), teeterState === `teeter`) {
            teeter = {
              t: 0.32,
              dx: forwardX,
              dz: forwardZ
            }, recordLog(`teeter ${slabHit.kind} sp=${speed.toFixed(1)}`), player.rig.action(`teeter`), playVoice(`land`, 1, 1.5), state.teeters++, state.last = `teeter`, teeterState = `done`, lastSlab = slabHit;
            return;
          }
        } else if (scan.s0 < 0.12 + speed * 0.05) {
          lastSlab = slabHit, teeterState = null, recordLog(`hop ${slabHit.kind} s0=${scan.s0.toFixed(2)} cross=${span.toFixed(2)} sp=${speed.toFixed(1)}`), startHop(forwardX, forwardZ, scan.s1 + 0.05, speed);
          return;
        }
      }
    }
    let patchHit = patchAt(position.x, position.z);
    patchHit && patchHit !== lastPatch ? (lastPatch = patchHit, game.time - lastClunkAt > 1.2 && Math.random() < 0.45 && (lastClunkAt = game.time, audio.play(`clunk`, {
      pos: position,
      vol: 0.12 + Math.min(0.15, speed * 0.02)
    })), speed > tuning.sprint && player.busy <= 0 && game.time >= slabReadyAt && Math.random() < tuning.slabChance && (state.stumbles = ++stumbleCount, slabReadyAt = game.time + tuning.slabCool, !isSuppressed() && game.time >= tripReadyAt && Math.random() < tuning.tripChance ? (tripReadyAt = game.time + tuning.tripCool, state.trips++, player.knockDown(new Vector3(player.vel.x, 0, player.vel.z), 1.5, 0.5), state.last = `trip-fall`) : (player.rig.action(`stumble`), player.vel.multiplyScalar(0.55), playVoice(`land`, 0.5), state.last = `stumble`))) : patchHit || (lastPatch = null);
  };
}
let STAMINA_TUNING = {
  sprintS: 13,
  refillS: 6,
  restS: 3.5,
  swimDrain: 0.45,
  swimRefillS: 10,
  delay: 0.5,
  recover: 0.3,
  jog: 5.05,
  missionDrain: 0.6,
  knees: 1.4,
  off: typeof location < `u` && /[?&]stamina=0/.test(location.search)
};
function staminaTicker(game) {
  let state = {
      v: 1,
      winded: !1,
      sprinting: !1,
      swimFast: !1,
      paused: !1,
      puff: 0,
      knees: 0,
      windedN: 0,
      drained: 0,
      cap: 1 / 0
    },
    refillClock = 9,
    idleTime = 0,
    kneelTimer = 0,
    kneeling = !1,
    kneelLock = !1,
    pantCooldown = 0,
    meterLinger = 0,
    lastWindedVoiceAt = -999,
    meterElement = null,
    win = window;
  win.__stamina = {
    state: state,
    ST: STAMINA_TUNING,
    set: value => {
      state.v = Math.max(0, Math.min(1, value)), state.winded = state.v <= 0;
    }
  };
  function ensureMeter() {
    if (meterElement?.isConnected) return meterElement;
    let container = document.querySelector(`.nu-vit`);
    return container ? (meterElement = document.createElement(`div`), meterElement.className = `nu-stam`, meterElement.setAttribute(`aria-hidden`, `true`), meterElement.innerHTML = `<b></b>`, container.appendChild(meterElement), meterElement) : null;
  }
  return dt => {
    let player = game.player,
      rig = player.rig;
    if (dt <= 0) return;
    let locked = !!(game.locked || game.camShot || game.lockstep),
      timed = game.hud.timerEnd != null,
      active = !game.ride && player.active,
      speed = Math.hypot(player.vel.x, player.vel.z),
      moving = player.move.length() > 0.3 && player.pace > 5;
    state.sprinting = active && moving && !state.winded && player.grounded && !player.swimming && player.depth < 0.25 && speed > 2.5 && player.downT <= 0 && !player.climb, state.swimFast = active && moving && !state.winded && player.swimming, state.paused = locked || timed || STAMINA_TUNING.off;
    let drainFactor = game.story?.current ? STAMINA_TUNING.missionDrain : 1;
    if ((state.sprinting || state.swimFast) && !state.paused) {
      let drain = dt / STAMINA_TUNING.sprintS * drainFactor * (state.swimFast ? STAMINA_TUNING.swimDrain : 1);
      state.v = Math.max(0, state.v - drain), state.drained += drain, refillClock = 0, state.v <= 0 && (state.winded = !0, state.windedN++);
    } else if ((refillClock += dt) > STAMINA_TUNING.delay || state.paused) {
      let resting = !active || speed < 0.3 && !player.swimming;
      state.v = Math.min(1, state.v + dt / (player.swimming ? STAMINA_TUNING.swimRefillS : resting ? STAMINA_TUNING.restS : STAMINA_TUNING.refillS));
    }
    state.winded && state.v >= STAMINA_TUNING.recover && (state.winded = !1), state.cap = state.winded && active ? player.swimming ? 5 : STAMINA_TUNING.jog : 1 / 0, player.paceCap = state.cap;
    let targetPuff = active ? state.winded ? 1 : state.v < 0.4 && refillClock < 6 ? (0.4 - state.v) / 0.4 * 0.75 : 0 : 0;
    state.puff += (targetPuff - state.puff) * Math.min(1, dt * (targetPuff > state.puff ? 2.5 : 0.45));
    let idle = active && speed < 0.3 && player.move.length() < 0.1 && player.grounded && !player.swimming && player.loco && player.downT <= 0 && player.busy <= 0 && player.stance === `idle` && !player.climb;
    idleTime = idle ? idleTime + dt : 0, idle || (kneelLock = !1), !kneeling && !kneelLock && idleTime > 0.3 && (state.winded || state.puff > 0.55) && (kneeling = !0, kneelTimer = 0), kneeling && (kneelTimer += dt, (!idle || kneelTimer > STAMINA_TUNING.knees && !state.winded && state.v > 0.5) && (kneeling = !1, kneelLock = idle)), state.knees += (+!!kneeling - state.knees) * Math.min(1, dt * (kneeling ? 3 : idle ? 2.5 : 9)), state.knees < 0.002 && (state.knees = 0), rig.heave = active ? state.puff : 0, rig.knees = active ? state.knees : 0, active && !locked && state.puff > 0.3 && (pantCooldown -= dt) <= 0 && (pantCooldown = 0.78 + (1 - state.puff) * 0.7, audio.play(audio.hasClip(`arjun-pant`) ? `arjun-pant` : `breath`, {
      vol: 0.18 + 0.32 * state.puff,
      pitch: 0.95 + Math.random() * 0.1
    }), state.winded && game.time - lastWindedVoiceAt > 90 && audio.hasClip(`arjun-winded`) && (lastWindedVoiceAt = game.time, audio.play(`arjun-winded`, {
      vol: 0.8
    })));
    let meter = ensureMeter();
    if (meter) {
      meterLinger = state.v < 0.999 || state.winded ? 1.2 : Math.max(0, meterLinger - dt);
      let visible = meterLinger > 0 && active;
      meter.classList.contains(`on`) !== visible && meter.classList.toggle(`on`, visible), meter.style.setProperty(`--v`, state.v.toFixed(3)), meter.classList.contains(`low`) !== state.winded && meter.classList.toggle(`low`, state.winded);
    }
  };
}
let BLOB_SHADOW_POOL = 160,
  blobMatrix = new Matrix4(),
  blobPosition = new Vector3(),
  blobNpcQuat = new Quaternion(),
  blobVehicleQuat = new Quaternion(),
  blobScale = new Vector3(),
  blobUp = new Vector3(0, 1, 0);
function createBlobTexture() {
  let canvas = document.createElement(`canvas`);
  canvas.width = canvas.height = 64;
  let context = canvas.getContext(`2d`),
    gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `rgba(0,0,0,0.85)`), gradient.addColorStop(0.45, `rgba(0,0,0,0.55)`), gradient.addColorStop(1, `rgba(0,0,0,0)`), context.fillStyle = gradient, context.fillRect(0, 0, 64, 64);
  let texture = new CanvasTexture(canvas);
  return texture.colorSpace = SRGBColorSpace, texture;
}
function createBlobShadows(game) {
  let material = new MeshBasicMaterial({
      map: createBlobTexture(),
      transparent: !0,
      depthWrite: !1,
      opacity: 0.5,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    }),
    geometry = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    shadows = new InstancedMesh(geometry, material, BLOB_SHADOW_POOL);
  return shadows.instanceMatrix.setUsage(DynamicDrawUsage), shadows.frustumCulled = !1, shadows.renderOrder = 2, shadows.name = `blob shadows`, shadows.count = 1, shadows.setMatrixAt(0, new Matrix4().makeTranslation(0, -500, 0)), game.r.scene.add(shadows), blobNpcQuat.setFromAxisAngle(blobUp, 0), () => {
    let cameraPos = game.r.camera.position,
      npcRadius = qualitySelection.spec.shadows === !1 ? 0 : qualitySelection.spec.npcShadow * vehicleLod.k,
      npcRadiusSq = npcRadius * npcRadius,
      maxDistSq = 3600,
      count = 0,
      place = (x, z, height, scale) => {
        count >= BLOB_SHADOW_POOL || (blobPosition.set(x, height + 0.03, z), blobScale.set(scale, 1, scale), shadows.setMatrixAt(count++, blobMatrix.compose(blobPosition, blobNpcQuat, blobScale)));
      };
    for (let npc of game.npcs) {
      if (npc.disposed || npc.vehicle || !npc.rig?.root.visible) continue;
      let position = npc.position,
        distSq = (position.x - cameraPos.x) ** 2 + (position.z - cameraPos.z) ** 2;
      if (distSq > maxDistSq || npcRadius > 0 && distSq < npcRadiusSq) continue;
      let ground = queryState.ready ? surfaceAt(position.x, position.z) : position.y;
      position.y - ground > 0.6 || place(position.x, position.z, Math.max(ground, position.y - 0.05), npc.dog ? 0.55 : npc.down ? 1.5 : 0.85);
    }
    let vehicleRadius = qualitySelection.spec.shadows === !1 ? 0 : npcRadius + 10,
      vehicleRadiusSq = vehicleRadius * vehicleRadius;
    for (let vehicle of game.vehicles) {
      if (count >= BLOB_SHADOW_POOL) break;
      let position = vehicle.position,
        distSq = (position.x - cameraPos.x) ** 2 + (position.z - cameraPos.z) ** 2;
      if (distSq > maxDistSq * 1.6 || vehicleRadius > 0 && distSq < vehicleRadiusSq || !vehicle.model.root.visible || vehicle.upsideDown) continue;
      let half = vehicle.model.half,
        ground = queryState.ready ? surfaceAt(position.x, position.z) : position.y;
      blobPosition.set(position.x, Math.max(ground, position.y - 0.3) + 0.03, position.z), blobScale.set(half.x * 2.5, 1, half.z * 2.3), blobVehicleQuat.setFromAxisAngle(blobUp, vehicle.heading), shadows.setMatrixAt(count++, blobMatrix.compose(blobPosition, blobVehicleQuat, blobScale));
    }
    shadows.count = count, count && (shadows.instanceMatrix.needsUpdate = !0), material.opacity = 0.5 * (1 - 0.55 * Math.min(1, game.r.lamps)) * (1 - 0.35 * game.r.overcast) * (1 - game.r.indoorAmount), shadows.visible = count > 0 && material.opacity > 0.03;
  };
}
let LAKE_FOAM_POOL = 20;
function createFoamTexture() {
  let canvas = document.createElement(`canvas`);
  canvas.width = canvas.height = 128;
  let context = canvas.getContext(`2d`),
    seed = 7,
    nextRandom = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 60; i++) {
    let angle = nextRandom() * Math.PI * 2,
      radius = Math.sqrt(nextRandom()) * 46,
      x = 64 + Math.cos(angle) * radius,
      y = 64 + Math.sin(angle) * radius,
      size = 6 + nextRandom() * 14 * (1 - radius / 60),
      gradient = context.createRadialGradient(x, y, 0, x, y, size);
    gradient.addColorStop(0, `rgba(238,236,222,0.9)`), gradient.addColorStop(0.7, `rgba(214,212,196,0.55)`), gradient.addColorStop(1, `rgba(205,203,186,0)`), context.fillStyle = gradient, context.beginPath(), context.arc(x, y, size, 0, Math.PI * 2), context.fill();
  }
  let texture = new CanvasTexture(canvas);
  return texture.colorSpace = SRGBColorSpace, texture;
}
function pointInPolygon(x, z, polygon) {
  let inside = !1;
  for (let i = 0, previous = polygon.length - 1; i < polygon.length; previous = i++) {
    let [xi, zi] = polygon[i],
      [xj, zj] = polygon[previous];
    zi > z != zj > z && x < (xj - xi) * (z - zi) / (zj - zi) + xi && (inside = !inside);
  }
  return inside;
}
function createLakeFoam(game, center) {
  let polygon = lake.poly;
  if (polygon.length < 3) return () => {};
  let minX = 1 / 0,
    maxX = -1 / 0,
    minZ = 1 / 0,
    maxZ = -1 / 0,
    meanX = 0,
    meanZ = 0;
  for (let [x, z] of polygon) minX = Math.min(minX, x), maxX = Math.max(maxX, x), minZ = Math.min(minZ, z), maxZ = Math.max(maxZ, z), meanX += x, meanZ += z;
  meanX /= polygon.length, meanZ /= polygon.length;
  let material = new MeshStandardMaterial({
      map: createFoamTexture(),
      roughness: 1,
      metalness: 0,
      color: 13223604,
      transparent: !0,
      depthWrite: !1,
      opacity: 0.7,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    }),
    foam = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), material, LAKE_FOAM_POOL);
  foam.name = `lake foam`, foam.renderOrder = 3, foam.frustumCulled = !1;
  let points = [],
    attempts = 0;
  for (; points.length < LAKE_FOAM_POOL && attempts++ < 4e3;) {
    let along = center && Math.random() < 0.6 ? 0.25 + Math.random() * 0.5 : Math.random(),
      x = center ? center.x + (meanX - center.x) * along * 1.6 + (Math.random() - 0.5) * (maxX - minX) * 0.35 : minX + Math.random() * (maxX - minX),
      z = center ? center.z + (meanZ - center.z) * along * 1.6 + (Math.random() - 0.5) * (maxZ - minZ) * 0.35 : minZ + Math.random() * (maxZ - minZ);
    pointInPolygon(x, z, polygon) && pointInPolygon(x + 3, z, polygon) && pointInPolygon(x - 3, z, polygon) && pointInPolygon(x, z + 3, polygon) && pointInPolygon(x, z - 3, polygon) && points.push({
      x: x,
      z: z,
      s: 2.4 + Math.random() * Math.random() * 8,
      a: Math.random() * 6.3,
      va: (Math.random() - 0.5) * 0.05,
      vx: (Math.random() - 0.5) * 0.12,
      vz: (Math.random() - 0.5) * 0.12
    });
  }
  foam.count = points.length, game.add(foam);
  let matrix = new Matrix4(),
    quaternion = new Quaternion(),
    position = new Vector3(),
    scale = new Vector3(),
    up = new Vector3(0, 1, 0),
    timer = 0,
    seen = !1;
  return (dt, focus) => {
    let inRange = focus.x > minX - 160 && focus.x < maxX + 160 && focus.z > minZ - 160 && focus.z < maxZ + 160;
    if (foam.visible = inRange || !seen, seen = !0, !(!inRange || (timer += dt) < 0.1)) {
      for (let i = 0; i < points.length; i++) {
        let point = points[i],
          nextX = point.x + point.vx * timer,
          nextZ = point.z + point.vz * timer;
        pointInPolygon(nextX, nextZ, polygon) ? (point.x = nextX, point.z = nextZ) : (point.vx = -point.vx, point.vz = -point.vz), point.a += point.va * timer, position.set(point.x, lake.waterY + 0.03, point.z), quaternion.setFromAxisAngle(up, point.a), scale.set(point.s, 1, point.s * 0.8), foam.setMatrixAt(i, matrix.compose(position, quaternion, scale));
      }
      foam.instanceMatrix.needsUpdate = !0, timer = 0;
    }
  };
}
let STUNT_RAMP_CONFIG = {
    L: 6,
    W: 2.8,
    T: 0.18,
    pitch: MathUtils.degToRad(17)
  },
  rampMaterialCache = null;
function buildStuntRamp(game, x, z, rotation) {
  let {
      L: length,
      W: width,
      T: thickness,
      pitch: pitch
    } = STUNT_RAMP_CONFIG,
    rise = length * Math.sin(pitch),
    quaternion = new Quaternion().setFromEuler(new Euler(-pitch, rotation, 0, `YXZ`)),
    center = new Vector3(0, rise / 2 + 0.02, 0).applyAxisAngle(new Vector3(0, 1, 0), 0).add(new Vector3(x, 0, z));
  game.phys.world.createCollider(rapier.ColliderDesc.cuboid(width / 2, thickness / 2, length / 2).setTranslation(center.x, center.y, center.z).setRotation({
    x: quaternion.x,
    y: quaternion.y,
    z: quaternion.z,
    w: quaternion.w
  }).setFriction(0.9).setCollisionGroups(interactionGroups(GROUPS.STATIC, 65535)));
  let group = new Group();
  group.position.set(x, 0, z), group.rotation.y = rotation;
  let parts = [],
    addPart = (geometry, color, px, py, pz, rotationX = 0) => {
      let oriented = (geometry.index ? geometry.toNonIndexed() : geometry).applyMatrix4(new Matrix4().compose(new Vector3(px, py, pz), new Quaternion().setFromEuler(new Euler(rotationX, 0, 0)), new Vector3(1, 1, 1)));
      oriented.deleteAttribute(`uv`);
      let shade = new Color(color),
        colors = new Float32Array(oriented.attributes.position.count * 3);
      for (let i = 0; i < colors.length; i += 3) shade.toArray(colors, i);
      oriented.setAttribute(`color`, new BufferAttribute(colors, 3)), parts.push(oriented);
    },
    plankColours = [9068600, 7622702, 10121284],
    plankWidth = width / 6;
  for (let index = 0; index < 6; index++) {
    let px = -width / 2 + (index + 0.5) * plankWidth,
      plankLength = length - index % 3 * 0.08;
    addPart(new BoxGeometry(plankWidth - 0.035, thickness, plankLength).applyMatrix4(new Matrix4().makeRotationX(-pitch)).applyMatrix4(new Matrix4().makeTranslation(px, rise / 2 + 0.02, 0)), plankColours[index * 7 % 3], 0, 0, 0);
  }
  for (let offset of [-0.42, 0, 0.42]) {
    let pz = offset * length * Math.cos(pitch),
      py = rise / 2 + 0.02 + offset * length * Math.sin(pitch) - thickness * 0.9;
    addPart(new BoxGeometry(width + 0.1, 0.08, 0.12), 5913634, 0, py, pz);
  }
  for (let side of [-width / 2 + 0.45, width / 2 - 0.45]) {
    let edgeZ = length / 2 * Math.cos(pitch) - 0.4,
      sideLength = rise - 0.08,
      sideColour = side < 0 ? 3103392 : 12073002;
    addPart(new CylinderGeometry(0.3, 0.3, sideLength, 14), sideColour, side, sideLength / 2, edgeZ);
    for (let band of [0.08, 0.5, 0.92]) addPart(new CylinderGeometry(0.315, 0.315, 0.04, 14), 3816512, side, sideLength * band, edgeZ);
    addPart(new CylinderGeometry(0.31, 0.31, 0.02, 14), 4869200, side, sideLength + 0.005, edgeZ);
    let colliderPos = new Vector3(side, 0, length / 2 * Math.cos(pitch) - 0.4).applyAxisAngle(new Vector3(0, 1, 0), rotation).add(new Vector3(x, 0, z));
    game.phys.world.createCollider(rapier.ColliderDesc.cylinder((rise - 0.08) / 2, 0.3).setTranslation(colliderPos.x, (rise - 0.08) / 2, colliderPos.z).setCollisionGroups(interactionGroups(GROUPS.STATIC, 65535)));
    for (let stripe = 0; stripe < 4; stripe++) addPart(new BoxGeometry(0.4, rise * 0.45 / 4 - 0.01, 0.2), stripe % 2 ? 1011e4 : 11030584, side + (stripe % 2 ? 0.02 : -0.02), (stripe + 0.5) * (rise * 0.45 / 4), 0);
  }
  let mesh = new Mesh(bufferGeometryUtils(parts, !1), rampMaterialCache ??= new MeshStandardMaterial({
    vertexColors: !0,
    roughness: 0.82,
    metalness: 0.05
  }));
  mesh.castShadow = mesh.receiveShadow = !0, group.add(mesh), group.name = `stunt ramp`, game.r.scene.add(group);
}
function polygonContains(points, x, z) {
  let inside = !1;
  for (let index = 0, previous = points.length - 1; index < points.length; previous = index++) {
    let [ax, az] = points[index],
      [bx, bz] = points[previous];
    az > z != bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax && (inside = !inside);
  }
  return inside;
}
function distanceToPolygon(points, x, z) {
  let nearest = 1 / 0;
  for (let index = 0, previous = points.length - 1; index < points.length; previous = index++) {
    let [ax, az] = points[previous],
      [bx, bz] = points[index],
      dx = bx - ax,
      dz = bz - az,
      t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    nearest = Math.min(nearest, Math.hypot(ax + dx * t - x, az + dz * t - z));
  }
  return nearest;
}
let GROUNDS_KEY = `nu.usj`,
  loadGrounds = () => {
    try {
      let stored = JSON.parse(localStorage.getItem(GROUNDS_KEY) ?? `[]`);
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  };
function scanJumpGrounds(game) {
  let placements = [],
    existing = window.__grounds ?? [],
    nearestExisting = (x, z) => {
      let nearest = 1 / 0;
      for (let ground of existing) {
        let sin = Math.sin(ground.ry), cos = Math.cos(ground.ry),
          along = Math.max(-ground.len / 2, Math.min(ground.len / 2, (x - ground.x) * sin + (z - ground.z) * cos));
        nearest = Math.min(nearest, Math.hypot(ground.x + sin * along - x, ground.z + cos * along - z));
      }
      return nearest;
    },
    lateralProbe = (x, z, dirX, dirZ, limit) => {
      let nearest = limit;
      for (let offset of [-1.3, 0, 1.3]) nearest = Math.min(nearest, game.phys.rayStatic({ x: x - dirZ * offset, y: 0.7, z: z + dirX * offset }, { x: dirX, y: 0, z: dirZ }, limit));
      return nearest;
    };
  for (let parkName of mapData.groundParks ?? []) {
    let polygon = mapData.parks[parkName];
    if (!polygon || polygon.length < 3) continue;
    let meanX = 0, meanZ = 0;
    for (let [px, pz] of polygon) meanX += px, meanZ += pz;
    meanX /= polygon.length, meanZ /= polygon.length;
    let candidates = [],
      halfLength = STUNT_RAMP_CONFIG.L / 2 * Math.cos(STUNT_RAMP_CONFIG.pitch);
    for (let radius of [24, 16]) {
      if (candidates.length) break;
      for (let gx = -24; gx <= 24; gx += 3) for (let gz = -24; gz <= 24; gz += 3) for (let angleStep = 0; angleStep < 24; angleStep++) {
        let yaw = angleStep / 24 * Math.PI * 2,
          dirX = Math.sin(yaw), dirZ = Math.cos(yaw),
          cx = meanX + gx, cz = meanZ + gz,
          valid = !0;
        for (let along = -22; along <= halfLength + radius && valid; along += 2) {
          let sx = cx + dirX * along, sz = cz + dirZ * along;
          (!polygonContains(polygon, sx, sz) || distanceToPolygon(polygon, sx, sz) < 1.5 || nearestExisting(sx, sz) < 6) && (valid = !1);
        }
        if (!valid || game.phys.rayStatic({ x: cx, y: 3, z: cz }, { x: 0, y: -1, z: 0 }, 4) < 2.5) continue;
        let back = lateralProbe(cx, cz, -dirX, -dirZ, 45),
          front = lateralProbe(cx, cz, dirX, dirZ, 35);
        if (back < 23 || front < halfLength + radius) continue;
        let flat = !0,
          baseY = game.phys.groundY(cx, 3, cz);
        for (let along = -22; along <= halfLength + radius && flat; along += 1) if (!(Math.abs(along) < halfLength + 0.5)) for (let offset of [-1.1, 0, 1.1]) {
          let px = cx + dirX * along - dirZ * offset,
            pz = cz + dirZ * along + dirX * offset;
          if (Math.abs(game.phys.groundY(px, 3, pz) - baseY) > 0.1) {
            flat = !1;
            break;
          }
        }
        if (!flat) continue;
        let halfWidthCheck = halfLength + 1,
          halfWidth = STUNT_RAMP_CONFIG.W / 2 + 1;
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([sx, sz]) => polygonContains(polygon, cx + dirZ * sx * halfWidth + dirX * sz * halfWidthCheck, cz - dirX * sx * halfWidth + dirZ * sz * halfWidthCheck)) && candidates.push({
          x: cx,
          z: cz,
          yaw: yaw,
          score: back + front - Math.hypot(gx, gz) * 0.2
        });
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    let chosen = [];
    for (let candidate of candidates) {
      chosen.push(candidate);
      break;
    }
    for (let candidate of chosen) {
      buildStuntRamp(game, candidate.x, candidate.z, candidate.yaw);
      let dirX = Math.sin(candidate.yaw), dirZ = Math.cos(candidate.yaw),
        halfLength = STUNT_RAMP_CONFIG.L / 2 * Math.cos(STUNT_RAMP_CONFIG.pitch);
      placements.push({
        i: placements.length,
        lx: candidate.x + dirX * halfLength,
        lz: candidate.z + dirZ * halfLength,
        dx: dirX,
        dz: dirZ
      });
    }
  }
  return placements;
}
let wheelQuat = new Quaternion(),
  wheelForward = new Vector3(),
  wheelRight = new Vector3(),
  trickTracker = {
    on: 0,
    t: 0,
    d: 0,
    x: 0,
    z: 0,
    g: null
  };
function updateTrickTracker(ride, dt) {
  let trick = ride.trickK,
    direction = trick > 0.6 ? 1 : trick < -0.6 ? -1 : 0,
    game = trickTracker.g;
  if (direction && direction === trickTracker.on) trickTracker.t += dt, trickTracker.d += Math.hypot(ride.position.x - trickTracker.x, ride.position.z - trickTracker.z), trickTracker.x = ride.position.x, trickTracker.z = ride.position.z; else {
    if (trickTracker.on && game && (trickTracker.on > 0 ? trickTracker.t > 2 && trickTracker.d > 15 : trickTracker.d > 6)) {
      let reward = Math.round(trickTracker.d * (trickTracker.on > 0 ? 0.8 : 3) / 5) * 5;
      game.addMoney(reward), hud2.add(trickTracker.on > 0 ? `wheelies` : `stoppies`), game.hud.toast(`${trickTracker.on > 0 ? `Wheelie` : `Stoppie`}! ${trickTracker.d.toFixed(0)} m · ${trickTracker.t.toFixed(1)} s · ₹${reward}`, 2200), audio23.play(`coin`, {
        vol: 0.6
      });
    }
    trickTracker.on = direction, trickTracker.t = 0, trickTracker.d = 0, trickTracker.x = ride.position.x, trickTracker.z = ride.position.z;
  }
}
function stuntTicker(game) {
  trickTracker.g = game;
  let initialized = !1,
    jumps = [],
    airborne = !1,
    startX = 0,
    startZ = 0,
    startY = 0,
    peakY = 0,
    slowMo = !1,
    spin = 0,
    previousHeading = 0,
    slowTime = 0,
    airTime = 0,
    candidate = null,
    camShot = null;
  return dt => {
    !initialized && game.time > 1 && (initialized = !0, jumps = scanJumpGrounds(game), Object.assign(window, {
      __jumps: jumps
    }));
    let ride = game.ride,
      reset = () => {
        slowMo &&= (game.timeScale = 1, !1), camShot && game.camShot === camShot && (game.camShot = null), camShot = null, airborne = !1;
      };
    if (!ride || game.locked || game.camShot && game.camShot !== camShot) {
      reset(), candidate = null;
      return;
    }
    let speed = Math.abs(ride.speed),
      offGround = ride.contacts === 0,
      scaledDt = dt / Math.max(game.timeScale, 0.05);
    if (updateTrickTracker(ride, dt), !airborne) {
      if (offGround && speed > 7) {
        airborne = !0, slowTime = 0, airTime = 0, startX = ride.position.x, startZ = ride.position.z, startY = ride.position.y, peakY = startY, spin = 0, previousHeading = ride.heading;
        let forward = ride.forward(wheelForward);
        if (candidate = speed > 10 ? jumps.find(entry => Math.hypot(entry.lx - startX, entry.lz - startZ) < 4.5 && forward.x * entry.dx + forward.z * entry.dz > 0.85) ?? null : null, candidate) {
          let sideZ = candidate.dz,
            sideX = -candidate.dx,
            side = Math.random() < 0.5 ? 1 : -1;
          camShot = {
            from: new Vector3(candidate.lx + candidate.dx * 9 + sideZ * side * 11, startY + 3.2, candidate.lz + candidate.dz * 9 + sideX * side * 11),
            to: ride.position.clone(),
            t: 0
          }, game.camShot = camShot;
        }
      }
      return;
    }
    if (offGround) {
      peakY = Math.max(peakY, ride.position.y), slowTime += scaledDt, airTime += dt, speed > 8 && ride.body.applyImpulse({
        x: 0,
        y: ride.model.mass * 9.81 * 0.3 * dt,
        z: 0
      }, !0);
      {
        let controls = ride.controls,
          rotation = ride.body.rotation();
        wheelQuat.set(rotation.x, rotation.y, rotation.z, rotation.w);
        let forwardVec = wheelForward.set(0, 0, 1).applyQuaternion(wheelQuat),
          rightVec = wheelRight.set(1, 0, 0).applyQuaternion(wheelQuat),
          mass = ride.model.mass,
          throttleTorque = (controls.throttle - controls.brake) * mass * 2.6 * dt,
          steerTorque = ride.model.spec.twoWheeler ? 0 : -controls.steer * mass * 1.1 * dt;
        (throttleTorque || steerTorque) && ride.body.applyTorqueImpulse({
          x: rightVec.x * throttleTorque + forwardVec.x * steerTorque,
          y: rightVec.y * throttleTorque + forwardVec.y * steerTorque,
          z: rightVec.z * throttleTorque + forwardVec.z * steerTorque
        }, !0);
      }
      let heading = ride.heading;
      spin += Math.abs(Math.atan2(Math.sin(heading - previousHeading), Math.cos(heading - previousHeading))), previousHeading = heading, camShot && (camShot.to.lerp(ride.position, Math.min(1, scaledDt * 10)), camShot.t += scaledDt);
      let scale = candidate ? 0.32 : 0.45;
      !slowMo && slowTime > (candidate ? 0.12 : 0.45) && speed > 11 && game.timeScale === 1 && (game.timeScale = scale, slowMo = !0), slowMo && slowTime > (candidate ? 2.8 : 1.6) && (game.timeScale = 1, slowMo = !1);
      return;
    }
    let dist = Math.hypot(ride.position.x - startX, ride.position.z - startZ),
      height = peakY - startY,
      jumpCandidate = candidate;
    if (candidate = null, reset(), (window.__stunts ??= []).push({
      airT: +airTime.toFixed(2),
      dist: +dist.toFixed(1),
      h: +height.toFixed(2),
      sp: +speed.toFixed(1)
    }), airTime < 0.55 || dist < 7) return;
    if (ride.upsideDown) {
      game.hud.toast(`Ayyo... nice air, shame about the landing.`);
      return;
    }
    let uniqueBonus = 0,
      jumpLabel = ``;
    if (jumpCandidate && dist > 11) {
      let forward = ride.forward(wheelForward),
        found = loadGrounds();
      if (forward.x * jumpCandidate.dx + forward.z * jumpCandidate.dz > 0.6) {
        if (!found.includes(jumpCandidate.i)) {
          found.push(jumpCandidate.i);
          try {
            localStorage.setItem(GROUNDS_KEY, JSON.stringify(found));
          } catch {}
          uniqueBonus = 500, hud2.add(`uniqueJumps`);
        }
        jumpLabel = `Unique stunt jump ${found.length}/${jumps.length}`;
      }
    }
    let spins = Math.floor(spin / (Math.PI * 1.6)),
      reward = Math.round((airTime * 70 + dist * 4 + Math.max(0, height) * 25 + spins * 150) / 10) * 10 + uniqueBonus;
    game.addMoney(reward);
    let newBest = Math.round(dist) > hud2.get(`stuntDist`);
    hud2.max(`stuntDist`, Math.round(dist)), hud2.add(`stunts`), setTimeout(() => reportDistance(game, dist, newBest), 1800), audio23.play(`cash`);
    {
      let clips = [1, 2, 3].filter(index => audio23.canPlay(`stunt-${index}`));
      if (clips.length && Math.random() < 0.7) {
        let pos = ride.position.clone();
        setTimeout(() => audio23.play(`stunt-${clips[Math.random() * clips.length | 0]}`, {
          pos: pos,
          vol: 0.9
        }), 450);
      }
    }
    game.hud.stuntCard(jumpLabel ? uniqueBonus ? `Unique stunt bonus!` : `Unique stunt jump` : spins ? `Dhool! ${spins > 1 ? spins + `x ` : ``}spin` : dist > 22 ? `Dhool! Long jump` : `Dhool!`, `${jumpLabel ? jumpLabel + ` · ` : ``}Air ${airTime.toFixed(1)} s · ${Math.round(dist)} m${height > 1.5 ? ` · ${height.toFixed(1)} m high` : ``}`, reward);
  };
}
const VEHICLE_MODEL_ALIAS = {
    auto: `auto`,
    scooter: `scooter`,
    delivery: `scooter`,
    motorbike: `motorbike`,
    policeBike: `bullet`,
    suv: `suv`,
    police: `suv`,
    bus: `bus`,
    schoolbus: `bus`,
    tanker: `truck`,
    minitruck: `truck`,
    garbage: `truck`,
    towtruck: `truck`,
    firetruck: `truck`,
    ambulance: `suv`
  },
  ALARM_VEHICLE_KINDS = new Set([`hatchback`, `sedan`, `suv`, `taxi`]),
  vehicleLocalScratch = new Vector3(),
  gameScratchVecA = new Vector3(),
  gameScratchVecB = new Vector3(),
  gameScratchQuat = new Quaternion(),
  gameScratchVecC = new Vector3(),
  gameScratchVecD = new Vector3(),
  gameScratchVecE = new Vector3();
class Game {
  r;
  q;
  static instance;
  phys = new PhysicsWorld();
  cam;
  weather;
  streaks;
  hud;
  player;
  ride = null;
  vehicles = new Set();
  npcs = new Set();
  crowd;
  life;
  flood;
  traffic;
  police;
  combat;
  goodies;
  cheats;
  acts;
  story;
  money = 0;
  health = 1;
  markers = [];
  route;
  tickers = new Set();
  camShot = null;
  locked = !1;
  destruction;
  mySiren = !1;
  phoneUp = !1;
  paused = !1;
  timeScale = 1;
  headSpot;
  lockstep = null;
  time = 0;
  engine = null;
  radio = null;
  hornAt = 0;
  sirenTap = -1;
  radioPicked = !1;
  radioTap = -1;
  last = performance.now();
  hurtCooldown = 0;
  lastDt = 0.016;
  pacer = null;
  pauseDrawn = 0;
  constructor(renderer, query) {
    this.r = renderer, this.q = query, Game.instance = this, this.hud = new Hud(document.getElementById(`ui`)), installQuality(renderer), initTextureLoaders(renderer.renderer);
  }
  async boot() {
    let ui = document.getElementById(`ui`),
      phases = {
        page: Math.round(performance.now())
      },
      lastTick = performance.now(),
      mark = name => {
        let now = performance.now();
        phases[name] = Math.round(now - lastTick), lastTick = now, recover5(name === `warmup` ? `loaded` : name);
      };
    addEventListener(`pagehide`, () => {
      if (phases.total) return;
      let keys = Object.keys(phases);
      analytics5(`load_abandoned`, {
        done: keys[keys.length - 1],
        secs: +(performance.now() / 1e3).toFixed(1),
        hidden: document.hidden
      });
    }, {
      once: !0
    }), addEventListener(`pagehide`, () => {
      if (!phases.total) return;
      let story = this.story,
        kit = story?.current ? story.kit : null,
        position = this.playerPos;
      analytics5(`session_left`, {
        ...analytics4(),
        mission: story?.current?.id ?? null,
        step: kit?.step ?? null,
        step_what: kit?.stepWhat || null,
        goal_m: kit?.goal ? Math.round(Math.hypot(kit.goal.x - position.x, kit.goal.z - position.z)) : null,
        ride: this.ride?.model.kind ?? null,
        stars: this.police.level,
        paused: this.paused,
        hidden: document.hidden,
        next: story?.save.next ?? null
      });
    }, {
      once: !0
    }), recover4() && menus25(`Putting you back where you were`);
    {
      let lost = recover3();
      quality2() ? menus28(`<b>Heads up: this laptop may be short on memory 🙏</b>Benglooru is a big city to fit in a browser, and on laptops with 4 GB of memory it usually runs out of room while the city is being built. We’re making it lighter. You can still try: close other tabs and apps first.<small>A laptop with 8 GB or more, or a desktop PC, runs it today.</small>`) : lost >= 2 ? menus28(`<b>We tried, but this laptop may not keep up yet 🙏</b>It’s not you, it’s us: Benglooru is a big city to fit in a browser. This is our first draft, made to see if people want it. We’re making it lighter, and building the full game for PC and phone. A newer laptop or a desktop PC should run it. <a href="https://benglooru.com/?pick" target="_blank" rel="noopener">Vote for the full version →</a>`) : lost === 1 ? menus28(`<b>Your laptop ran out of breath last time 😅</b>We’re starting on the lightest graphics this time, which should help.<small>Tip: close other tabs and apps first.</small>`) : quality4() ? menus28(`<b>On a Mac? It’s smoother in Chrome 🙂</b>Benglooru runs noticeably smoother in Chrome than in Safari on the same Mac.<small>Safari works too, with more stutter.</small>`) : (qualitySelection.tier === `lowest` || qualitySelection.tier === `low`) && menus28(`<b>Big city, small laptop 🙂</b>The first load takes about 2 minutes. Grab a filter coffee, it’s worth it.<small>Next time is faster.</small>`);
    }
    menus30(ui, 0.05, `Finding parking near 80 Feet Road...`), library10.on = !this.q.has(`nolate`);
    let models = Promise.all([library7(), cityExports().l(this.r)]);
    await Promise.all([this.phys.init(), models]), mark(`models`);
    let people = Promise.all([character3(character13), preloadVehicles()]);
    people.catch(() => {}), menus30(ui, 0.45, `Waiting for the water tanker...`), await nextFrame();
    let city = await cityExports().s(this.r);
    this.cityParked = city.parked;
    {
      let cityObject = this.r.scene.getObjectByName(`city`);
      cityObject && freezeStatic(cityObject, node => node.name === `skyline panorama`);
    }
    this.headSpot = new SpotLight(16773334, 0, 42, 0.46, 0.65, 2), this.headSpot.castShadow = !1, this.r.scene.add(this.headSpot, this.headSpot.target), this.streaks = new StreakField(this.r.scene), mark(`city`), this.phys.addGround(mapData), this.phys.addBoxes(city.colliders), setDressing(city.colliders, [...city.props, ...makeBlockers(cityExports().n.spots)]), walkGraph(), cityExports().p(this), Vehicle.fx = new Effects(this.r.scene), Vehicle.clock = () => this.time, PlayerCharacter.onFootfall = () => audio11(), PlayerCharacter.onShoulder = (character, shoulder) => {
      for (let npc of this.npcs) if (npc.walker === character) {
        npc.bumped(this.player.position, shoulder);
        return;
      }
    }, this.phys.onImpact = e => this.impact(e), this.cityUpdate = city.update, this.cityPremake = city.premake, this.hud.minimap.setWorld(city.minimap.roads, city.minimap.buildings, lake.poly);
    let marker = null;
    this.hud.minimap.onWaypointChange = point => {
      marker?.removeFromParent(), marker = point ? this.beacon(point.x, point.z, 3983040) : null;
    }, mark(`world`), menus30(ui, 0.7, `Auto driver says "one and a half". Haggling...`), await people, mark(`people`), await nextFrame(), this.weather = new Weather(this.r, this.q), this.weather.roofAt = (x, y, z) => this.phys.rayStatic({
      x: x,
      y: y + 0.2,
      z: z
    }, {
      x: 0,
      y: 1,
      z: 0
    }, 40) < 40, this.cam = new CameraRig(this.r.camera, this.phys);
    let arjun = createCharacter({
      ...CAST.arjun,
      top: -1
    });
    this.r.scene.add(arjun.root);
    let spawn = pLACES.spawn;
    this.player = new PlayerCharacter(this.phys, arjun, new Vector3(spawn.x, 0.15, spawn.z), GROUPS.PLAYER), this.player.onFall = e => {
      !this.locked && !this.camShot && !this.lockstep && (this.hurt(e), this.cam.kick(Math.min(0.6, e * 0.8)));
    }, this.cam.subject = this.player.rig.root, this.player.heading = (spawn.ry ?? 0) + Math.PI / 2, this.cam.yaw = this.player.heading + Math.PI, this.tickers.add(footpathTicker(this)), this.tickers.add(staminaTicker(this)), this.tickers.add(dt => {
      this.watchStuck(dt);
    }), this.tickers.add(() => {
      tickChallenge(this);
    }), this.tickers.add(this.slowTip()), this.tickers.add(this.liteNotice());
    {
      let updater = createBlobShadows(this);
      this.tickers.add(() => {
        updater();
      });
    }
    {
      let ticker = stuntTicker(this);
      this.tickers.add(dt => {
        ticker(dt);
      });
    }
    this.tickers.add(dt => {
      this.trafficEngines(dt);
    });
    {
      let updater = createLakeFoam(this.r.scene, pLACES.drainInlet);
      this.tickers.add(dt => {
        updater(dt, this.r.camera.position);
      });
    }
    addEventListener(`nu:unstuck`, () => this.unstick()), this.crowd = new CrowdManager(this), this.traffic = new TrafficRiders(this), this.life = new LifeWorld(this), this.police = new WantedArrest(this), this.story = new Vg(this), this.flood = new FloodWorld(this), this.combat = new WeaponCombat(this), this.cheats = new CheatConsole(this, this.combat), this.goodies = new damage(this), new InteriorManager(this), this.acts = new $x(this), this.destruction = damage4(this), mark(`systems`), await buildWarmup(this), installPrewarm(this.r.renderer, this.r.scene, this.r.camera, this.r.composer.renderTarget1), mark(`warmup`), phases.total = Math.round(performance.now()), window.__boot = phases, console.info(`[boot] ` + Object.entries(phases).map(([name, value]) => `${name} ${value}`).join(` · `) + ` ms`), menus30(ui, 1);
    let toSecs = value => +((value ?? 0) / 1e3).toFixed(1);
    analytics3(`loaded`, {
      secs: toSecs(phases.total),
      models_s: toSecs(phases.models),
      city_s: toSecs(phases.city),
      warmup_s: toSecs(phases.warmup),
      hidden: document.hidden,
      warm_compile_s: streamCounters.compile,
      warm_probe_s: streamCounters.probe,
      warm_lamp_s: streamCounters.lamp,
      warm_upload_s: streamCounters.upload,
      programs: streamCounters.programs,
      gpu: quality5(this.r.renderer.getContext())
    }), this.r.holdAuto(12e3), setTimeout(() => void runDeferredTask().then(e => {
      e && analytics3(`late_warm`, e);
    }).catch(() => {}), 1500), Object.assign(window, {
      __game: this,
      __area: mapData,
      __THREE: THREE,
      __tp: key => {
        let place = pLACES[key];
        this.ride && this.exitVehicle(), this.player.teleport(new Vector3(place.x, 0.15, place.z), place.ry ?? 0), this.cam.snap();
      },
      __state: () => ({
        pos: this.playerPos.toArray().map(value => +value.toFixed(1)),
        ride: this.ride?.model.kind ?? null,
        mission: this.story.current?.id ?? null,
        next: this.story.save.next,
        money: this.money,
        scene: this.police.level,
        npcs: this.npcs.size,
        vehicles: this.vehicles.size,
        fps: Math.round(1 / Math.max(this.lastDt, 0.001)),
        calls: this.r.renderer.info.render.calls,
        tris: this.r.renderer.info.render.triangles
      })
    }), this.q.has(`god`) && (this.hurt = () => {}), this.q.has(`audit`) && (await preload(() => import(`./audit-CAwuYqkI.js`).then(module => module.installAudit(this)), __vite__mapDeps([26, 3, 4, 5, 6, 27, 16, 11, 12, 10, 13, 14, 15, 9, 2, 1, 7, 17, 18, 19, 20, 21, 22, 23, 24, 25]), import.meta.url)), this.q.has(`perf`) && (await preload(() => import(`./perf-BdZwupmj.js`).then(module => module.installPerf(this, this.q.get(`perf`) !== `0`)), __vite__mapDeps([28, 17, 10, 13, 5, 3, 4, 6, 7, 18, 19, 2, 20, 21, 14, 9, 1, 11, 12, 15, 16, 22, 23, 24, 25]), import.meta.url)), this.q.has(`cine`) && (await preload(() => import(`./cine-XRwiqRT-.js`).then(module => module.installCine(this)), __vite__mapDeps([29, 30, 10, 5, 3, 4, 6, 31, 32, 17, 13, 7, 18, 19, 2, 20, 21, 14, 23, 9, 1, 11, 12, 15, 16, 22, 24, 25, 33]), import.meta.url));
  }
  cityUpdate = () => {};
  cityPremake = () => !1;
  openingAt = new Vector3(pLACES.busStop?.x ?? 0, 0, pLACES.busStop?.z ?? 0);
  parked = new Map();
  cityParked = [];
  parkTimer = 0;
  vehicleNear(x, z, radius) {
    for (let vehicle of this.vehicles) if ((Math.abs(vehicle.speed) > 0.5 || vehicle === this.ride) && (vehicle.position.x - x) ** 2 + (vehicle.position.z - z) ** 2 < radius * radius) return !0;
    return !1;
  }
  occupied(x, z, radius, skip) {
    for (let vehicle of this.vehicles) {
      if (skip.has(vehicle)) continue;
      let reach = radius + Math.hypot(vehicle.model.half.x, vehicle.model.half.z);
      if ((vehicle.position.x - x) ** 2 + (vehicle.position.z - z) ** 2 < reach * reach) return !0;
    }
    return !1;
  }
  streamParking(dt) {
    if ((this.parkTimer -= dt) > 0) return;
    this.parkTimer = 0.5;
    let playerPos = this.playerPos,
      spawned = 0,
      removed = 0,
      skip = new Set(this.parked.values()),
      low = qualitySelection.tier === `lowest`,
      range = low ? 70 : 110;
    parkingSpots.forEach((spot, index) => {
      if (index % 3 == 2) return;
      let distance = Math.hypot(spot.x - playerPos.x, spot.z - playerPos.z),
        vehicle = this.parked.get(index);
      if (!low || index % 3 != 1 || vehicle) {
        if (!vehicle && distance < range && (!(spawned >= 2) || (this.parkTimer = 0.1, 0)) && placeable(spot) && !this.vehicleNear(spot.x, spot.z, 6) && !this.occupied(spot.x, spot.z, spot.kind === `two` ? 1 : 2.3, skip)) {
          spawned++;
          let kinds = spot.kind === `two` ? [`scooter`, `scooter`, `motorbike`, `delivery`] : spot.kind === `auto` ? [`auto`] : [`hatchback`, `hatchback`, `sedan`, `suv`, `taxi`];
          this.parked.set(index, this.spawnVehicle(kinds[index % kinds.length], new Vector3(spot.x, 0, spot.z), spot.ry, index));
        } else if (vehicle && distance > 150) {
          if (removed >= 4) {
            this.parkTimer = 0.1;
            return;
          }
          removed++, vehicle.position.distanceTo(gameScratchVecA.set(spot.x, vehicle.position.y, spot.z)) < 3 && this.ride !== vehicle && this.vehicles.has(vehicle) && this.removeVehicle(vehicle), this.parked.delete(index);
        }
      }
    }), this.cityParked.forEach((entry, index) => {
      let key = -100 - index,
        distance = Math.hypot(entry.x - playerPos.x, entry.z - playerPos.z),
        vehicle = this.parked.get(key),
        large = entry.kind === `bus` || entry.kind === `schoolbus` || entry.kind === `firetruck`,
        small = entry.kind === `scooter` || entry.kind === `motorbike` || entry.kind === `delivery`;
      !vehicle && distance < 120 && spawned < 2 && isFree(entry.x, entry.z, large ? 1.25 : small ? 0.4 : 0.95, large ? 5.4 : small ? 0.9 : 2.2, entry.ry) && !this.vehicleNear(entry.x, entry.z, entry.kind === `bus` || entry.kind === `schoolbus` ? 9 : 2) && !this.occupied(entry.x, entry.z, entry.kind === `bus` || entry.kind === `schoolbus` ? 6.5 : 1, skip) ? (spawned++, this.parked.set(key, this.spawnVehicle(entry.kind, new Vector3(entry.x, entry.y, entry.z), entry.ry, entry.seed))) : vehicle && distance > 160 && (vehicle.position.distanceTo(gameScratchVecA.set(entry.x, vehicle.position.y, entry.z)) < 4 && this.ride !== vehicle && this.vehicles.has(vehicle) && this.removeVehicle(vehicle), this.parked.delete(key));
    });
    let stop = pLACES.mallBusStop;
    if (stop) for (let side of [1, 2]) {
      let heading = stop.ry ?? 0,
        along = side === 1 ? -9 : 7,
        across = 1.6 + 2.2,
        x = stop.x + Math.cos(heading) * along - Math.sin(heading) * across,
        z = stop.z - Math.sin(heading) * along - Math.cos(heading) * across,
        distance = Math.hypot(x - playerPos.x, z - playerPos.z),
        vehicle = this.parked.get(-side);
      !vehicle && distance < 120 && !this.occupied(x, z, 6, skip) ? this.parked.set(-side, this.spawnVehicle(`bus`, new Vector3(x, 0, z), Math.atan2(Math.cos(heading), -Math.sin(heading)), 500 + side)) : vehicle && distance > 160 && (vehicle.position.distanceTo(gameScratchVecA.set(x, vehicle.position.y, z)) < 4 && this.ride !== vehicle && this.vehicles.has(vehicle) && this.removeVehicle(vehicle), this.parked.delete(-side));
    }
  }
  async start() {
    let ui = document.getElementById(`ui`);
    character3(), library3(this.r.scene, this.r.renderer), this.hud.show(!1);
    let pacer = this.pacer = new FramePacer(),
      frame = recover2(dt => this.frame(dt), () => {
        input.endFrame(), this.r.render();
      }),
      bigMapToggled = !1;
    if (this.r.renderer.setAnimationLoop(dt => {
      pacer.tick(dt) && (this.hud.bigMapOpen && (bigMapToggled = !bigMapToggled) ? this.r.holdAuto(1500) : (this.r.paceMs = pacer.targetMs, pacer.halfOk = this.r.bottomed || !this.r.autoQuality && this.r.quality === `low`, pacer.workMs = this.r.gpuMs >= 0 ? Math.max(this.r.cpuMs, this.r.gpuMs) : -1, frame(dt)));
    }), walkPath(pLACES.pg?.x ?? 0, pLACES.pg?.z ?? 0, pLACES.mall?.x ?? 1, pLACES.mall?.z ?? 1), !this.q.has(`skip`) && !recover4()) {
      this.attract = !0;
      let title = await titleScreen(ui, this.story.hasProgress(), isSoftwareRenderer(this.r.renderer.getContext()));
      title.fresh && this.story.newGame(), (title.quick || this.q.has(`quick`) || jumpChallenge.jump) && (this.quickPlay = !0), this.attract = !1;
    }
    audio.unlock(), audio.music(`none`), audio.attach(this);
    let element = this.r.renderer.domElement;
    element.addEventListener(`click`, () => !this.paused && input.lockPointer(element));
    let unlockedAt = 0,
      originalExit = document.exitPointerLock?.bind(document);
    originalExit && (document.exitPointerLock = () => {
      unlockedAt = performance.now(), originalExit();
    });
    let checkPause = () => {
      this.paused || this.attract || performance.now() - unlockedAt < 400 || document.pointerLockElement || (!navigator.webdriver || this.q.has(`pausetest`)) && (hud8() || document.querySelector(`.nu-screen, .ph.is-in, .nu-cheatbox, .nu-choice:not(.picked), .nu-sheet, dialog[open]`) || this.pause());
    };
    document.addEventListener(`pointerlockchange`, checkPause), addEventListener(`blur`, checkPause), this.cam.snap(), this.hud.show(!0), this.story.begin(), recover7(this), recover8(this), window.__ready = !0, registerServiceWorker();
  }
  attract = !1;
  titleT = 0;
  quickPlay = !1;
  snapStreams() {
    art3.snap(), cityExports().n.refresh?.(), this.life?.snap(), window.__int?.snap();
    let game = this;
    game.parkTimer = 0;
  }
  spawnVehicle(kind, point, heading, seed = 0) {
    let model = assembleVehicle(kind, seed);
    this.r.scene.add(model.root), [point.x, point.z] = freeSpot(point.x, point.z, model.half.x, model.half.z, heading, 1.6, !0);
    let vehicle = new Vehicle(this.phys, model, point, heading);
    return vehicle.seed = seed, vehicle.placedT = this.time, this.vehicles.add(vehicle), vehicle;
  }
  removeVehicle(vehicle) {
    this.ride === vehicle && this.exitVehicle(), this.vehicles.delete(vehicle), vehicle.dispose();
  }
  boarding = null;
  board = new RideCore(this);
  ragdolls = new RagdollManager(this.phys);
  limpHook = PlayerCharacter.limp = {
    start: (rig, velocity) => this.ragdolls.start(rig, velocity, this.r.camera.position, 3),
    flying: rig => this.ragdolls.flying(rig),
    lie: rig => this.ragdolls.lie(rig),
    rollOver: rig => this.ragdolls.rollOver(rig),
    release: rig => this.ragdolls.release(rig),
    drop: rig => this.ragdolls.drop(rig)
  };
  springs = new SpringUpdater();
  *springRigs() {
    yield this.player.rig;
    for (let npc of this.npcs) npc.disposed || (yield npc.rig);
  }
  doorOf(vehicle, out = new Vector3()) {
    let exit = vehicle.model.exit;
    for (let side of [1, -1]) {
      out.set(exit.x * side, 0, exit.z).applyQuaternion(vehicle.quaternion).add(vehicle.position);
      let offset = gameScratchVecA.copy(out).sub(vehicle.position).setY(0),
        length = offset.length();
      if (this.phys.rayStatic(gameScratchVecB.copy(vehicle.position).setY(vehicle.position.y + 0.8), offset.normalize(), length + 0.3) >= length + 0.3) break;
    }
    return out.y = this.phys.groundY(out.x, vehicle.position.y + 1.5, out.z), out;
  }
  jackT = 0;
  beacon(x, z, colour = 16756782, visible = !0) {
    let group = new Group(),
      tint = new Color(colour),
      shared = {
        transparent: !0,
        depthWrite: !1,
        blending: 2,
        toneMapped: !1
      },
      disc = new ShaderMaterial({
        ...shared,
        uniforms: {
          c: {
            value: tint
          },
          t: {
            value: 0
          }
        },
        vertexShader: `varying vec2 u; void main(){ u = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 c; uniform float t; varying vec2 u; void main(){ float r = length(u) / 2.6; float ring = exp(-pow((r - 0.55) * 7.0, 2.0)); float pool = exp(-r * r * 3.5) * 0.5; float f = (ring * 0.9 + pool) * smoothstep(1.0, 0.8, r) * (0.9 + 0.1 * sin(t * 3.0)); gl_FragColor = vec4(c * f * 1.3, 1.0); }`
      }),
      pool = new Mesh(new PlaneGeometry(5.2, 5.2), disc);
    pool.rotation.x = -Math.PI / 2, pool.position.y = 0.12;
    let column = new ShaderMaterial({
        ...shared,
        side: 2,
        uniforms: {
          c: {
            value: tint
          },
          t: {
            value: 0
          }
        },
        vertexShader: `varying float y; varying vec3 n; varying vec3 v; varying float near; void main(){ y = position.y / ` + 16 .toFixed(1) + ` + 0.5; vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; near = 0.12 + 0.88 * smoothstep(3.5, 11.0, distance(cameraPosition.xz, o.xz)); vec4 mv = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform vec3 c; uniform float t; varying float y; varying vec3 n; varying vec3 v; varying float near; void main(){ float f = pow(abs(dot(normalize(n), normalize(v))), 2.8); float fade = pow(1.0 - y, 1.8) * smoothstep(0.0, 0.1, y); float a = f * fade * near * (0.36 + 0.04 * sin(t * 2.5 + y * 6.0)); gl_FragColor = vec4(c * a * 1.4, 1.0); }`
      }),
      beam = new Mesh(new CylinderGeometry(1.1, 1.35, 16, 32, 1, !0), column);
    beam.position.y = 8, beam.renderOrder = 5;
    let shaft = new ShaderMaterial({
        transparent: !0,
        depthWrite: !1,
        toneMapped: !1,
        side: 2,
        uniforms: {
          c: {
            value: tint
          },
          t: {
            value: 0
          }
        },
        vertexShader: `varying float y; varying float k; varying float f; void main(){ y = position.y / ` + 160 .toFixed(1) + ` + 0.5; vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; float d = distance(cameraPosition.xz, o.xz); float s = clamp(d / 45.0, 1.0, 7.0); k = smoothstep(25.0, 55.0, d); vec4 mv = modelViewMatrix * vec4(position.x * s, position.y, position.z * s, 1.0); f = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform vec3 c; uniform float t; varying float y; varying float k; varying float f; void main(){ float yy = clamp(y, 0.0, 1.0); float a = clamp(k * pow(clamp(f, 0.001, 1.0), 0.7) * smoothstep(0.0, 0.04, yy) * pow(1.0 - yy, 0.8) * (0.5 + 0.06 * sin(t * 3.0)), 0.0, 1.0); gl_FragColor = vec4(c * 1.15, a); }`
      }),
      pillar = new Mesh(new CylinderGeometry(0.45, 0.45, 160, 12, 1, !0), shaft);
    return pillar.position.y = 80, pillar.renderOrder = 6, pillar.frustumCulled = !1, pillar.name = `pillar`, pillar.visible = visible, group.add(pool, beam, pillar), group.name = `beacon`, group.position.set(x, 0, z), this.r.scene.add(group), this.tickers.add(dt => {
      column.uniforms.t.value += dt, disc.uniforms.t.value += dt, shaft.uniforms.t.value += dt;
      let gone = !group.parent;
      return gone && (pool.geometry.dispose(), beam.geometry.dispose(), pillar.geometry.dispose()), gone;
    }), group;
  }
  pulledOut(vehicle, rider) {
    if (this.ride !== vehicle) return;
    rider.face(vehicle.position.x, vehicle.position.z), rider.rig.action(`shove`), audio.play(`door`, {
      pos: vehicle.position
    }), audio.play(`punch`, {
      pos: vehicle.position,
      vol: 0.6
    });
    let push = this.doorOf(vehicle, new Vector3()).sub(vehicle.position).setY(0);
    push.lengthSq() < 1e-4 && push.set(Math.sin(vehicle.heading + Math.PI / 2), 0, Math.cos(vehicle.heading + Math.PI / 2)), this.exitVehicle(), this.player.knockDown(push.normalize(), 3.5, 0.8), this.hurt(0.04, rider.position), this.cam.kick(0.3);
  }
  ridden = new WeakSet();
  alarm(vehicle) {
    vehicle.model.indicate?.(2);
    let started = this.time,
      honks = 0;
    this.police.addHeat(0.6, `car theft`), this.tickers.add(() => {
      if (!this.vehicles.has(vehicle)) return !0;
      let elapsed = this.time - started;
      return elapsed >= honks * 1.3 && honks < 9 && (honks++, audio.play(`carAlarm`, {
        pos: vehicle.position
      })), elapsed > 11.7 && (vehicle.model.indicate?.(0), !0);
    });
  }
  tuneRadio(station) {
    this.radioPicked = !0, this.radio = station, audio.radio(station), showRadio(station), prefs2.v.radioAuto !== (station !== null) && prefs2.set({
      radioAuto: station !== null
    });
  }
  enterVehicle(vehicle) {
    if (vehicle.driver && vehicle.driver !== this.player && vehicle.driver instanceof Pedestrian && this.jackT <= 0 && !this.locked) {
      this.jack(vehicle);
      return;
    }
    !vehicle.driver && !this.ridden.has(vehicle) && ALARM_VEHICLE_KINDS.has(vehicle.model.kind) && !this.story?.current && !this.locked && Math.random() < 0.3 && this.alarm(vehicle), this.ridden.add(vehicle), trackOnce(`first_drive`, {
      vehicle: vehicle.model.kind
    }), this.boarding = null, this.hud.hint(null), vehicle.driver && vehicle.driver !== this.player && this.traffic.eject(vehicle), this.ride = vehicle, vehicle.driver = this.player;
    let rig = this.player.rig,
      world = rig.root.getWorldPosition(new Vector3());
    this.player.setActive(!1);
    let seat = vehicle.model.seats[0];
    vehicle.model.body.add(rig.root), vehicle.model.body.updateWorldMatrix(!0, !1), rig.root.position.copy(vehicle.model.body.worldToLocal(world)), rig.root.rotation.set(0, 0, 0), this.player.loco = !1, rig.anim = seat.pose, dispatchEvent(new CustomEvent(`nu:vehname`, {
      detail: vehicleNames[vehicle.model.kind]
    })), this.board.mount(vehicle);
    let kind = VEHICLE_MODEL_ALIAS[vehicle.model.kind] ?? `car`;
    audio.play(kind === `auto` ? `autoStart` : kind === `scooter` || kind === `motorbike` ? `scooterStart` : `carStart`), this.engine?.stop(), this.engine = audio.engine(kind), this.radioTap = -1, this.radioPicked || (this.radio = prefs2.v.radioAuto ? 0 : null), this.radio !== null && !vehicle.model.spec.twoWheeler && !(this.story.current && audio.scoring() && !this.radioPicked) && audio.radio(this.radio), vehicle.onBump = (bump, quiet) => {
      bump >= 0.05 && !quiet && hud2.add(`potholes`), this.cam.kick(Math.min(0.45, bump * 3)), audio.play(bump >= 0.05 || quiet && bump > 0.03 ? `pothole` : `clunk`, {
        pos: vehicle.position,
        vol: Math.min(0.8, 0.25 + bump * 4)
      });
    }, vehicle.onStall = flooded => {
      flooded ? (audio.play(`splash`, {
        pos: vehicle.position
      }), this.hud.toast(`Engine flooded! Get to shallower water and hold accelerate to restart.`)) : audio.play(kind === `auto` ? `autoStart` : kind === `scooter` || kind === `motorbike` ? `scooterStart` : `carStart`);
    };
    let extra = Math.max(0, vehicle.model.half.z - 2.4);
    this.cam.dist = Math.max(3.9, 2 + vehicle.model.half.z * 1.25) + extra * 0.9, this.cam.height = Math.max(0.8 + vehicle.model.half.y * 1.1, vehicle.model.half.y * 2 + 0.3) + extra * 0.25, this.cam.recentre();
  }
  exitVehicle() {
    let vehicle = this.ride;
    if (!vehicle) return;
    this.board.stop();
    let rig = this.player.rig,
      world = rig.root.getWorldPosition(new Vector3()),
      door = this.doorOf(vehicle);
    this.r.scene.add(rig.root), rig.root.position.copy(world), this.player.setActive(!0), this.player.teleport(door, vehicle.heading), this.player.glideFrom(world, 0.3), this.player.loco = !0, vehicle.driver = null, vehicle.onBump = null, vehicle.controls = {
      throttle: 0,
      brake: 0,
      steer: 0,
      handbrake: !0
    }, this.mySiren && (this.mySiren = !1, vehicle.model.siren?.(!1)), this.ride = null, this.engine?.stop(), this.engine = null, audio.radio(null), audio.play(`door`), this.cam.dist = 4.6, this.cam.height = 1.55, this.cam.recentre();
  }
  jack(vehicle) {
    let player = this.player,
      door = this.doorOf(vehicle, new Vector3());
    player.move.set(0, 0), player.heading = Math.atan2(vehicle.position.x - player.position.x, vehicle.position.z - player.position.z), player.rig.action(`shove`), this.hud.hint(null);
    let rider = this.traffic.eject(vehicle);
    if (rider && !rider.disposed) {
      let away = door.clone().sub(vehicle.position).setY(0).normalize(),
        landing = door.clone().addScaledVector(away, 0.9).setY(door.y + 0.1),
        facing = Math.atan2(-away.x, -away.z);
      rider.walker.teleport(landing, facing), rider.rig.root.position.copy(landing), rider.rig.root.rotation.set(0, facing, 0), rider.rig.root.updateMatrixWorld(!0), rider.takeHit(player.position, 0.08, away.multiplyScalar(7.8));
    }
    audio.play(`door`, {
      pos: vehicle.position
    }), this.jackT = 0.55;
    let start = this.time;
    this.tickers.add(() => this.time - start < 0.55 ? !1 : (this.jackT = 0, this.vehicles.has(vehicle) && !this.ride && player.downT <= 0 && this.enterVehicle(vehicle), !0));
  }
  wanted = null;
  nearestVehicle(range = 3.5) {
    let best = null,
      nearest = range;
    for (let vehicle of this.vehicles) {
      let distance = vehicle.position.distanceTo(this.player.position) - Math.max(vehicle.model.half.x, vehicle.model.half.z) * 0.6 - (vehicle === this.wanted ? 1.5 : 0);
      distance < nearest && !vehicle.upsideDown && (nearest = distance, best = vehicle);
    }
    return best;
  }
  get playerPos() {
    return this.ride ? this.ride.position : this.player.position;
  }
  get playerHeading() {
    return this.ride ? this.ride.heading : this.player.heading;
  }
  addMoney(amount) {
    this.money = Math.max(0, this.money + amount), this.hud.setMoney(this.money), amount > 0 && audio.play(`cash`);
  }
  hurtFrom = new Vector3(1e9, 0, 0);
  hurtMul = 1;
  frame(dt, skip = !1) {
    let now = performance.now(),
      target = dt ?? now,
      step = skip ? 0 : Math.min(Math.max(target - this.last, 0) / 1e3, 0.1);
    if (skip || (this.last = target, this.lastDt = step), this.attract) {
      this.attractCam(step), this.r.render(), input.endFrame();
      return;
    }
    if (input.pressed(`Escape`) && !this.paused && !hud8() && (this.hud.bigMapOpen ? this.hud.bigMap(!1) : this.pause()), input.pressed(`KeyM`) && this.hud.bigMap(!this.hud.bigMapOpen), input.pressed(`KeyV`) && !this.paused && !this.camShot && this.hud.toast(this.cam.cycle(!!this.ride)), input.pressed(`KeyB`) && !this.paused && makeClipPanel(e => this.hud.toast(e)), this.paused) {
      target - this.pauseDrawn > 95 && (this.pauseDrawn = target, this.r.holdAuto(1500), this.r.render()), input.endFrame();
      return;
    }
    if (this.lockstep && !(step = this.lockstep(step))) {
      skip || (this.r.render(), input.endFrame());
      return;
    }
    this.hitStop > 0 && (this.hitStop -= step, step *= 0.08), step *= this.timeScale, this.time += step, skip || analytics2(this.lastDt, this.r, this.pacer), this.hurtCooldown -= step, this.controlPlayer();
    let fixedDelta = this.phys.update(step, step => {
      for (let vehicle of this.vehicles) vehicle.fixed(step);
      this.ride || this.player.fixed(step);
      for (let npc of this.npcs) npc.fixed(step);
      this.traffic.fixed(step);
    });
    this.collisions();
    {
      let vehicle = this.ride;
      this.tipT = vehicle && !this.board.busy && !this.throwCheck && this.bikeTipped(vehicle) ? this.tipT + step : 0, vehicle && this.tipT > 0.12 && (this.tipT = 0, this.board.thrown(vehicle, Math.max(5, Math.abs(vehicle.speed))));
    }
    Vehicle.eye.copy(this.r.camera.position), PlayerCharacter.eye.copy(this.r.camera.position), Vehicle.mine = this.ride, Vehicle.wet = this.weather.rain, Vehicle.night = this.r.lamps > 0.2;
    for (let vehicle of this.vehicles) vehicle.update(step, fixedDelta);
    {
      let vehicle = this.ride,
        lit = !!vehicle && vehicle.headOn && this.vehicles.has(vehicle);
      if (this.headSpot.intensity += ((lit ? vehicle.model.spec.twoWheeler ? 220 : 380 : 0) - this.headSpot.intensity) * Math.min(1, step * 12), vehicle && this.headSpot.intensity > 1) {
        let ahead = vehicle.forward(gameScratchVecC),
          half = vehicle.model.half;
        this.headSpot.position.set(vehicle.position.x + ahead.x * (half.z + 0.1), vehicle.position.y + 0.75, vehicle.position.z + ahead.z * (half.z + 0.1)), this.headSpot.target.position.set(this.headSpot.position.x + ahead.x * 22, vehicle.position.y - 1.2, this.headSpot.position.z + ahead.z * 22), this.headSpot.target.updateMatrixWorld();
      }
    }
    this.streaks?.update(this.r.camera.position, this.weather.wet, this.r.lamps, this.vehicles), Vehicle.fx && (Vehicle.fx.update(step), Vehicle.fx.light.value = 1 - this.r.lamps * 0.6), this.ride ? this.player.rig.update(step, 0) : this.player.update(step, fixedDelta), this.flood.frame(step), this.board.update(step);
    for (let npc of this.npcs) npc.update(step, fixedDelta);
    this.ragdolls.update(step), this.springs.update(step, this.r.camera.position, this.springRigs()), this.streamParking(step), this.crowd.update(step), this.life.update(step), this.traffic.update(step), this.police.update(step);
    for (let ticker of this.tickers) try {
      ticker(step) && this.tickers.delete(ticker);
    } catch (error) {
      this.tickers.delete(ticker), recover6(`ticker`, error);
    }
    let move = input.mouse();
    this.combat.wheelCycles() && (move.wheel = 0), idleAim(this.cam, step, this.ride ? this.ride.heading : this.player.heading, move);
    let anchor = this.playerPos;
    if (this.camShot) {
      let shot = this.camShot;
      shot.t += step, this.cam.unfade();
      let camera = this.r.camera;
      camera.position.copy(shot.from), shot.move && camera.position.lerp(shot.move, Math.min(shot.t / 8, 1)), camera.lookAt(shot.to), this.ride && this.engine?.set(Math.min(Math.abs(this.ride.speed) / this.ride.model.spec.topSpeed, 1), 0);
    } else if (this.ride) {
      let speed = Math.abs(this.ride.speed);
      this.cam.lookBack = input.held(`KeyC`) && !this.locked, this.cam.update(step, this.board.camAt(this.ride.model.root.position), this.ride.heading, move, !0, speed, this.ride.body.linvel(), this.ride), this.ride.skid > 0.45 && this.time > this.skidT && (audio.play(`skid`, {
        pos: this.ride.position,
        vol: Math.min(1, this.ride.skid)
      }), this.skidT = this.time + 0.9), this.engine?.set(this.ride.stalled ? 0 : Math.min(speed / this.ride.model.spec.topSpeed, 1), this.ride.stalled ? 0 : this.ride.controls.throttle), this.hud.speed(Math.round(speed * 3.6));
    } else this.cam.lookBack = !1, this.cam.update(step, this.board.camAt(this.player.rig.root.position), this.player.heading, move, !1, 0, this.player.vel), this.hud.speed(null);
    this.camClip();
  }
  hurt(amount, from, silent = !1) {
    if (this.locked && this.story.kit?.inScene) return;
    let cooling = this.hurtCooldown > 0;
    if (!(cooling && (!from || from.distanceTo(this.hurtFrom) < 0.8))) {
      if (this.hurtCooldown = 0.25, from && this.hurtFrom.copy(from), amount *= this.hurtMul, this.health = Math.max(0, this.health - amount), this.hud.setHealth(this.health), cooling) this.health <= 0 && playVoice(`wasted`, 1);else {
        if (playVoice(this.health <= 0 ? `wasted` : `hurt`, this.health <= 0 ? 1 : 0.75), this.cam.kick(amount * 1.5), from && !silent) {
          let view = gameScratchVecD.copy(from).applyMatrix4(this.r.camera.matrixWorldInverse);
          view.x * view.x + view.z * view.z > 0.09 && this.hud.hitDir(Math.atan2(view.x, -view.z), 0.5 + amount * 4);
        }
        if (!this.ride && !silent && this.player.rig.action(`hit`), from && !this.ride) {
          let push = this.player.position.clone().sub(from).setY(0).normalize().multiplyScalar(silent ? 1 : 3);
          this.player.vel.add(push);
        }
      }
    }
  }
}
var textContent6 = `
.nu-wpn { position: absolute; right: var(--edge); bottom: calc(var(--edge) * 0.8); display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.1em 0.85em;
  min-width: 15.5em; padding: 0.7em 1.1em 0.7em 0.7em; border-radius: 1.4em; transition: opacity 0.4s var(--ease), translate 0.4s var(--ease); }
.nu-wpn[hidden] { display: grid; opacity: 0; translate: 0 0.6em; }
.nu-wpn .ic { grid-row: 1 / 3; width: 3.2em; height: 3.2em; display: grid; place-items: center; border-radius: 0.95em; background: rgb(255 255 255 / 0.1); box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.22); color: var(--gold); }
.nu-wpn .ic svg { width: 2.1em; height: 2.1em; stroke-width: 1.8; }
.nu-wpn b { align-self: end; font: var(--dw) calc(1.3em * var(--dk) + 0.2em)/1 var(--f-display); letter-spacing: 0.04em; text-transform: uppercase; text-shadow: var(--shadow); }
.nu-wpn small { align-self: start; font: 700 0.82em/1.1 var(--f-kn); color: var(--gold); }
.nu-wpn .n { grid-row: 1 / 3; grid-column: 3; font: var(--dw) 2em/1 var(--f-display); color: var(--gold); letter-spacing: 0.01em; text-shadow: var(--shadow); }
.nu-wpn .bar { grid-column: 2 / -1; height: 0.32em; border-radius: 1em; background: rgb(255 255 255 / 0.2); overflow: hidden; }
.nu-wpn .bar i { display: block; height: 100%; width: calc(var(--v, 1) * 100%); background: var(--leaf); border-radius: inherit; transition: width 0.2s linear; }
.nu-wpn .bar.low i { background: var(--red); }
.nu-wpn .keys { grid-column: 1 / -1; display: flex; gap: 1em; justify-content: flex-end; margin-top: 0.45em; padding-top: 0.5em; border-top: 1px solid rgb(255 255 255 / 0.12);
  font: 650 0.78em/1 var(--f-ui); color: var(--soft); }
.nu-wpn .keys span { display: inline-flex; align-items: center; gap: 0.45em; }
.nu-wpn.nokeys .keys { display: none; }
.nu-wpn.pop { animation: nu-wpn-pop 0.35s var(--ease); }
@keyframes nu-wpn-pop { from { scale: 1.08; } }
.nu-arm { position: absolute; right: var(--edge); bottom: calc(var(--edge) * 0.8 + 7.6em); display: flex; align-items: center; gap: 0.5em; padding: 0.3em 0.8em 0.3em 0.5em; font: 800 0.8em/1 var(--f-ui); letter-spacing: 0.08em; text-transform: uppercase; }
.nu-arm[hidden] { display: none; }
.nu-arm svg { color: var(--teal); }
.nu-arm i { width: 5em; height: 0.35em; border-radius: 1em; background: rgb(255 255 255 / 0.18); overflow: hidden; }
.nu-arm i b { display: block; height: 100%; width: calc(var(--v, 1) * 100%); background: var(--teal); }

.nu-wheel { position: absolute; inset: 0; display: grid; place-items: center; background: radial-gradient(closest-side, rgb(10 6 20 / 0.55), rgb(10 6 20 / 0.15) 70%, transparent); transition: opacity 0.18s var(--ease); }
.nu-wheel[hidden] { display: grid; opacity: 0; visibility: hidden; }
.nu-wheel .ring { position: relative; width: 26em; height: 26em; }
.nu-wheel .hub { position: absolute; inset: 7.2em; border-radius: 50%; display: grid; place-content: center; text-align: center; gap: 0.25em; padding: 1em; }
.nu-wheel .hub b { font: var(--dw) 1.7em/1 var(--f-display); letter-spacing: 0.03em; text-transform: uppercase; }
.nu-wheel .hub small { font: 700 1em/1.1 var(--f-kn); color: var(--gold); }
.nu-wheel .hub p { font: 500 0.78em/1.3 var(--f-ui); color: var(--soft); }
.nu-wheel .hub em { font: 700 0.8em/1 var(--f-ui); font-style: normal; color: var(--teal); }
.nu-wheel .it { position: absolute; left: 50%; top: 50%; width: 3.6em; height: 3.6em; margin: -1.8em 0 0 -1.8em; display: grid; place-items: center; border-radius: 50%;
  background: rgb(16 12 28 / 0.72); border: 1px solid rgb(255 255 255 / 0.2); color: #fff; transition: scale 0.12s var(--ease), background 0.12s, color 0.12s; pointer-events: auto; cursor: pointer; }
.nu-wheel .it svg { width: 1.9em; height: 1.9em; stroke-width: 1.7; }
.nu-wheel .it.on { scale: 1.32; background: var(--marigold); color: var(--night); border-color: #fff; box-shadow: 0 0 1.4em rgb(255 178 46 / 0.55); }
.nu-wheel .it.cur::after { content: ''; position: absolute; inset: -0.35em; border-radius: 50%; border: 2px solid var(--teal); }
.nu-wheel .it i { position: absolute; right: -0.3em; bottom: -0.2em; font: 800 0.62em/1 var(--f-ui); font-style: normal; padding: 0.25em 0.4em; border-radius: 1em; background: var(--night); color: var(--gold); }
.nu-wheel .tip { position: absolute; bottom: 12%; font: 600 0.85em/1 var(--f-ui); color: var(--soft); text-shadow: var(--shadow); }
`;
var SS = [{
    id: `bat`,
    at: `park`,
    i: 0
  }, {
    id: `bat`,
    at: `park`,
    i: 3
  }, {
    id: `hockey`,
    at: `park`,
    i: 5
  }, {
    id: `kavane`,
    at: `park`,
    i: 7
  }, {
    id: `stone`,
    at: `park`,
    i: 9,
    n: 5
  }, {
    id: `chappal`,
    at: `spawn`,
    i: 1,
    r: 4,
    n: 2
  }, {
    id: `chappal`,
    at: `pg`,
    i: 2,
    r: 2.6,
    n: 2
  }, {
    id: `bat`,
    at: `spawn`,
    i: 6,
    r: 6
  }, {
    id: `coconut`,
    at: `teaStall`,
    i: 0,
    r: 2.4,
    n: 3
  }, {
    id: `coconut`,
    at: `teaStall`,
    i: 4,
    r: 3,
    n: 3
  }, {
    id: `chappal`,
    at: `teaStall`,
    i: 2,
    r: 3
  }, {
    id: `umbrella`,
    at: `busStop`,
    i: 1,
    r: 2.4
  }, {
    id: `chappal`,
    at: `busStop`,
    i: 5,
    r: 3,
    n: 2
  }, {
    id: `sutli`,
    at: `foodStreet`,
    i: 0,
    r: 2.4,
    n: 4
  }, {
    id: `sutli`,
    at: `foodStreet`,
    i: 5,
    r: 3.4,
    n: 3
  }, {
    id: `broom`,
    at: `foodStreet`,
    i: 2,
    r: 3
  }, {
    id: `plasticChair`,
    at: `foodStreet`,
    i: 7,
    r: 3
  }, {
    id: `plasticChair`,
    at: `darshini`,
    i: 0,
    r: 2.4
  }, {
    id: `plasticChair`,
    at: `darshini`,
    i: 4,
    r: 3
  }, {
    id: `chappal`,
    at: `darshini`,
    i: 2,
    r: 2.2,
    n: 2
  }, {
    id: `steelChair`,
    at: `pub`,
    i: 1,
    r: 2.6
  }, {
    id: `balloon`,
    at: `pub`,
    i: 5,
    r: 3.4,
    n: 5
  }, {
    id: `lathi`,
    at: `brokerOffice`,
    i: 0,
    r: 2.6
  }, {
    id: `lathi`,
    at: `tankerDepot`,
    i: 2,
    r: 3
  }, {
    id: `plank`,
    at: `tankerDepot`,
    i: 6,
    r: 3.6
  }, {
    id: `lathi`,
    at: `autoStand`,
    i: 1,
    r: 3
  }, {
    id: `pepper`,
    at: `hospital`,
    i: 1,
    r: 3
  }, {
    id: `pepper`,
    at: `mall`,
    i: 3,
    r: 3
  }, {
    id: `stone`,
    at: `lakeBund`,
    i: 1,
    r: 3,
    n: 6
  }, {
    id: `brick`,
    at: `surveyPegs`,
    i: 3,
    r: 3,
    n: 4
  }, {
    id: `stone`,
    at: `sluiceGate`,
    i: 4,
    r: 3,
    n: 6
  }, {
    id: `balloon`,
    at: `lakeBund`,
    i: 6,
    r: 3.4,
    n: 4
  }];
export { segmentDistance, FLOOD_ZONES, EDGE_MARGIN, TRENCH_LIFT, GRID_CELL, RAIN_FILL_SLOW, RAIN_FILL_FAST, RAIN_FADE, STORM_TIME, RAIN_DELAY, RAIN_ROAM, rangeValue, smoothstep, scratchMatrixA, scratchQuaternion, scratchVecA, scratchVecB, scratchEuler, scratchVec2, cameraPos, scratchMatrixB, scratchVecC, UP, scratchVecD, clipPlane, clipA, clipB, EFFECT_LAYERS, FloodWorld, Fail, MissionAbort, placeOf, placeNear, blockPoint, atJunction, SKIP_HOLD, DEFAULT_FOV, activeStory, clearSubtitles, STRING_LITERAL, SAY_PATTERN, ESCAPES, unescape, extractSay, storyVecA, storyVecB, storyVehicles, StoryDirector, Ch, wh, Th, Eh, Dh, Oh, kh, Ah, jh, Mh, Nh, Ph, Fh, Ih, Vh, Hh, Uh, Wh, Gh, Kh, qh, Jh, Yh, Xh, Zh, Qh, $h, eg, tg, ng, rg, ig, q, ag, og, sg, cg, ug, lg, dg, fg, pg, mg, hg, gg, _g, vg, textContent4, textContent6, WHEEL_KEY, wheelOpenCount, makeElement, svgIcon, WeaponWheel, SS, DROP_LIMIT, LOOSE_KINDS, dropScratch, WeaponDrop, HIT_SOUNDS, isCivilian, playHitSound, identity, normalizeAngle, randomFrom, glowTexture, combatVectorA, combatVectorB, combatVectorC, WeaponCombat, geometryKey, mergeByMaterial, captureChunks, warmTextures, WS, streamQueue, streamCounters, pendingTask, runDeferredTask, buildWarmup, XS, ZS, QS, $S, footpathTicker, STAMINA_TUNING, staminaTicker, BLOB_SHADOW_POOL, blobMatrix, blobPosition, blobNpcQuat, blobVehicleQuat, blobScale, blobUp, createBlobTexture, createBlobShadows, LAKE_FOAM_POOL, createFoamTexture, pointInPolygon, createLakeFoam, STUNT_RAMP_CONFIG, rampMaterialCache, buildStuntRamp, polygonContains, distanceToPolygon, GROUNDS_KEY, loadGrounds, scanJumpGrounds, bg, xg, Sg, Cg, wg, Tg, Eg, Dg, Og, kg, Ag, jg, Mg, Ng, Pg, Fg, Ig, Lg, Rg, current2, current3, Vg, Hg, Ug, Wg, Gg, Kg, qg, Jg, Yg, Xg, Zg, Qg, $g, e_, t_, n_, isShift, vehicleRoles, roleLabels, perkTexts, JOBS_KEY, loadJobs, makeTimer, watchDrop, addBeacon, guideRoute, scatterSpots, rideAtRest, nearPlayer, runPatientsShift, runGoonShift, runFireShift, runFareShift, scoreGig, SHIFT_DEPOTS, JobsManager, PROPERTY_LISTINGS, PropertyShowroom, vehicleLabel, RACES, RACE_VEHICLES, RACES_KEY, loadRaces, raceCollisionGroups, formatRaceTime, buildRaceRoute, pointAtDistance, nearestOnRoute, RaceDirector, isOnScreen, MUSIC_SYNC, MusicSync, RIG_BONES, findRigBones, aimBone, solveTwoBone, rotateBone, aimBoneWithUp, attachToBone, MATERIALS, cachedMaterial, makeTamate, makeBarrel, makeStick, makeTrumpet, makeClarinet, makePhone, GARLAND_COLOURS, GARLAND_GOLD_A, GARLAND_GOLD_B, buildRibbon, makeNecklace, makeGarland, makeShades, makeCap, makeTurban, makeCannon, makeKnife, makeCake, edgeCache, findNode, nodeCache, nodeById, PathTrack, pathScratchA, pathScratchB, walkEdgeChain, buildRoadPath, scratchA, scratchB, scratchUpA, scratchC, scratchD, scratchE, scratchF, scratchG, scratchH, scratchI, scratchJ, scratchK, scratchL, scratchM, scratchN, scratchQuat, scratchUpB, vector7, fract, smooth01, easeSine, wave01, BEAT_NAMES, LOOP_BEATS, Procession, CONFETTI_MAX, Confetti, makeFireworkSprite, fireworkSpriteCache, Fireworks, FlexBanner, HORN_CLIPS, TrafficQueue, decorateProcessionCar, MovingLamp, PushCart, FONT_KANNADA, FONT_DISPLAY, starBurst, paintFace, paintSparkles, paintBannerText, birthdayBannerCache, makeBirthdayBanner, birthdaySealCache, makeBirthdaySeal, EventStage, eventRoadSpot, proximityChatter, PED_MODEL_ALIASES, applyPedAlias, clubPedestrian, PED_MODELS, LOITER_MODELS, stallPedestrian, crowdPedestrian, laneProcession, deferredQueue, PROCESSION_MUSIC, lampLevel, CRACKER_COLOURS, crackerPos, crackerDir, burstCracker, crackerLine, filmExtras, rallyBanner, birthdayScene, EVENT_WEIGHTS, pickEvent, eventTable, EventDirector, PHOTO_FRAMES, photoFrameCache, loadPhotoFrame, buildFrameMask, PhotoFrames, PHOTO_FILTERS, photoScratchA, photoScratchB, PhotoMode, PHONE_STORE_KEY, FAMILY_THREAD, phoneStore, phoneSaveTimer, commitPhoneStore, queuePhoneStoreSave, phoneThreadFor, appendPhoneMessage, pushPhoneFeed, PHONE_WALLPAPERS, currentWallpaper, setWallpaper, FOOD_STAMPS, PASSPORT_KEY, passportStamps, stampedSet, collectStamp, cardUnlocked, missionDone, BADGES, BADGES_KEY, earnedBadges, hasBadge, badgeTimer, wasDown, watchBadges, KANNADA_CARD_ARTS, cardArtFor, APP_DESTINATIONS, APP_ICONS, PHONE_APPS, appFor, appIcon, CONTACT_PORTRAITS, contactPortrait, phoneHeader, phoneInitial, phoneAvatar, phoneRow, phoneHome, phoneThreadList, phoneMessage, phoneTyping, phoneThread, phoneOotaGo, phoneFeedRow, phoneKaasuPay, phoneRouteSvg, phoneDaari, phoneCamera, phoneImage, phonePeek, phoneCollections, phonePassport, phoneBadges, phoneKannada, phoneKannadaCard, phoneBrief, phoneRadio, phoneSettings, dialBuffer, phoneDialer, phoneAppScreen, spawnCheatVehicle, cheatPreview, BASE_GRAVITY, CHEAT_TABLE, cheatNameFor, cheatBoxCss, cheatKeys, cheatMovementKeys, cheatShortcut, CheatConsole, PHONE_CONTACTS, PHONE_KEYS, CRACKED_SCREEN_SVG, Phone, Ix, Lx, Rx, zx, Bx, Vx, Hx, Ux, Wx, Gx, Kx, qx, Jx, Yx, Xx, Zx, Qx, $x, makeWayout, updateWayout, wayoutEl, makeClothMaterial, makeInteriorMatte, localOffset, InteriorManager, wheelQuat, wheelForward, wheelRight, trickTracker, updateTrickTracker, stuntTicker, VEHICLE_MODEL_ALIAS, ALARM_VEHICLE_KINDS, vehicleLocalScratch, gameScratchVecA, gameScratchVecB, gameScratchQuat, gameScratchVecC, gameScratchVecD, gameScratchVecE, Game };