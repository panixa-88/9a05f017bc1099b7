



































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































  km = [{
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
  }],
  Am = 4,
  jm = 1.4,
  Mm = 1.5,
  Nm = 300,
  Pm = 60,
  Fm = 180,
  storm2 = 420,
  Lm = [480, 720],
  Rm = [1800, 2700],
  zm = e => e[0] + Math.random() * (e[1] - e[0]),
  Bm = (e, t, n) => {
    let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
    return r * r * (3 - 2 * r);
  },
  Vm = new me(),
  Hm = new k(),
  Um = new N(),
  Wm = new N(),
  Gm = new ve(),
  Km = new be(),
  vector4 = new N(),
  Jm = new me(),
  vector5 = new N(),
  Xm = new N(0, 1, 0),
  Zm = new N(),
  Qm = new g(),
  vector6 = new pe(),
  eh = new pe(),
  th = [`art`, `grass tufts`, `far-crowd`, `life`, `blob shadows`, `wet streaks`, `damage decals`, `skid marks`];
function nh(e, t, n) {
  let r = e.bx - e.ax,
    i = e.bz - e.az,
    a = r * r + i * i,
    o = a > 0 ? Math.min(1, Math.max(0, ((t - e.ax) * r + (n - e.az) * i) / a)) : 0;
  return Math.hypot(t - (e.ax + r * o), n - (e.az + i * o));
}
var rh = class {
    g;
    zones = [];
    get level() {
      return bangalore6.level;
    }
    kayaks = [];
    ride = null;
    storm = 0;
    forced = !1;
    fast = !1;
    roam = 0;
    nextAt = zm(Lm);
    told = 0;
    wrecks = [];
    fixed;
    mat;
    skip = [];
    mirror = {
      rt: null,
      cam: new ye(),
      tm: {
        value: new me()
      },
      tex: {
        value: null
      },
      on: !1,
      zone: null,
      tick: -1,
      last: -9,
      usedAt: 0,
      busy: !1
    };
    tickN = 0;
    warmed = !1;
    wallLight = {
      value: 0.5
    };
    night = {
      value: 0
    };
    constructor(e) {
      this.g = e;
      let t = e.q.get(`flood`);
      if (this.fixed = t === null ? null : Math.min(1, Math.max(0, Number(t) || 0)), this.mat = this.material(), !bangalore8) e.tickers.add(e => {
        this.rainOnly(e);
      });else {
        for (let e of km) {
          let t = this.zone(e);
          t && this.zones.push(t);
        }
        bangalore.surface = (e, t) => this.surface(e, t), e.tickers.add(e => {
          this.tick(e);
        });
      }
    }
    zone(e) {
      let t = map5.nodes,
        n = map5.edges,
        r = [],
        i = new Set(map13.structures?.filter(e => e.kind === `flyover`).flatMap(e => e.edges) ?? []),
        a = (e, i) => {
          let a = n[e],
            o = t[a.a],
            s = t[a.b];
          if (!o || !s) return;
          let c = a.width / 2 + i;
          r.push({
            ax: o.x,
            az: o.z,
            bx: s.x,
            bz: s.z,
            hw: c,
            x0: Math.min(o.x, s.x) - c,
            x1: Math.max(o.x, s.x) + c,
            z0: Math.min(o.z, s.z) - c,
            z1: Math.max(o.z, s.z) + c
          });
        },
        o = !1,
        s = 0,
        c = 0,
        l = 0,
        u = 0,
        d = 0;
      if (e.struct) {
        let t = map13.structures?.find(t => t.id === e.struct);
        if (!t) return null;
        for (let e of t.edges) a(e, 1);
        o = !0, s = -(t.depth ?? 5.5), c = s + jm;
      } else [l, u] = e.c, d = e.R, n.forEach((e, n) => {
        if (e.phantom || i.has(n)) return;
        let r = t[e.a],
          o = t[e.b];
        r && o && nh({
          ax: r.x,
          az: r.z,
          bx: o.x,
          bz: o.z
        }, l, u) < d && a(n, Am);
      });
      if (!r.length) return null;
      let f = 1 / 0,
        p = -1 / 0,
        m = 1 / 0,
        h = -1 / 0;
      for (let e of r) f = Math.min(f, e.x0), p = Math.max(p, e.x1), m = Math.min(m, e.z0), h = Math.max(h, e.z1);
      o ? (l = (f + p) / 2, u = (m + h) / 2, d = Math.hypot(p - f, h - m) / 2) : (f = Math.max(f, l - d), p = Math.min(p, l + d), m = Math.max(m, u - d), h = Math.min(h, u + d));
      let g = {
        id: e.id,
        label: e.label,
        trench: o,
        segs: r,
        cx: l,
        cz: u,
        R: d,
        maxD: e.maxD ?? c - s,
        base: s,
        top: c,
        lag: e.lag ?? 1,
        x0: f,
        x1: p,
        z0: m,
        z1: h,
        mesh: null,
        uLevel: {
          value: 0
        },
        level: 0,
        kayakAt: [],
        kayaksOut: !1
      };
      return o || (g.kayakAt = this.kayakSpots(g)), g;
    }
    inside(e, t, n) {
      let r = -1 / 0;
      for (let i of e.segs) t < i.x0 - 3 || t > i.x1 + 3 || n < i.z0 - 3 || n > i.z1 + 3 || (r = Math.max(r, i.hw - nh(i, t, n)));
      return r;
    }
    basin(e, t, n) {
      let r = this.inside(e, t, n);
      if (r <= 0) return 0;
      let i = Math.hypot(t - e.cx, n - e.cz) / e.R;
      return i >= 1 ? 0 : Bm(0, 4.5, r) * (1 - Bm(0.15, 1, i));
    }
    depthOf(e, t) {
      return e.maxD * Math.min(1, Math.max(0, (t - (1 - e.level)) / 0.85));
    }
    surface(e, t) {
      if (bangalore6.level <= 0.002) return -1 / 0;
      for (let n of this.zones) {
        if (n.level <= 0.002 || e < n.x0 || e > n.x1 || t < n.z0 || t > n.z1) continue;
        if (n.trench) {
          if (this.inside(n, e, t) > 0) return n.base + n.level * (n.top - n.base);
          continue;
        }
        let r = this.depthOf(n, this.basin(n, e, t));
        if (r > 0.001) return n.base + r;
      }
      return -1 / 0;
    }
    kayakSpots(e) {
      let t = [],
        n = e.R * 0.38,
        r = e.segs.filter(e => e.hw - Am >= 5);
      for (let i of r.length ? r : e.segs) {
        let r = i.bx - i.ax,
          a = i.bz - i.az,
          o = i.ax - e.cx,
          s = i.az - e.cz,
          c = r * r + a * a,
          l = 2 * (o * r + s * a),
          u = o * o + s * s - n * n,
          d = l * l - 4 * c * u;
        if (!(c <= 0 || d < 0)) for (let e of [(-l - Math.sqrt(d)) / (2 * c), (-l + Math.sqrt(d)) / (2 * c)]) {
          if (e < 0 || e > 1) continue;
          let n = Math.sqrt(c),
            o = -a / n,
            s = r / n,
            l = (i.hw - Am) * 0.55;
          t.push({
            x: i.ax + r * e + o * l,
            z: i.az + a * e + s * l,
            ry: Math.atan2(r, a)
          });
        }
      }
      let i = t.slice(0, 2),
        a = -1;
      for (let e = 0; e < t.length; e++) for (let n = e + 1; n < t.length; n++) {
        let r = Math.hypot(t[e].x - t[n].x, t[e].z - t[n].z);
        r > a && (a = r, i = [t[e], t[n]]);
      }
      return i;
    }
    material() {
      let e = new M({
        color: 16777215,
        roughness: 0.12,
        metalness: 0,
        transparent: !0,
        depthWrite: !1,
        normalMap: library(),
        envMapIntensity: 0.65
      });
      return e.onBeforeCompile = t => {
        Object.assign(t.uniforms, {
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
          time: library4,
          fRain: library2.rain
        }), e.userData.shader = t, t.vertexShader = t.vertexShader.replace(`#include <common>`, `#include <common>
attribute float bw, gy; attribute vec4 fl; uniform float uLevel, uMaxD, uBase, uTop, uTrench; varying float vFA, vDep; varying vec3 vWPos; varying vec4 vFl;`).replace(`#include <begin_vertex>`, `vec3 transformed = vec3(position);
float fD = uMaxD * clamp((bw - (1.0 - uLevel)) / 0.85, 0.0, 1.0); // (as Flood.depthOf)
transformed.y = uTrench > 0.5 ? uBase + uLevel * (uTop - uBase) : uBase + fD + 0.015;
vFA = uTrench > 0.5 ? 0.97 : smoothstep(0.0, 0.07, fD) * (0.86 + 0.11 * smoothstep(0.05, 0.4, fD)); // silt: opaque once it is more than ankle deep
vDep = uTrench > 0.5 ? transformed.y - gy : fD; // how deep the water is over the floor here (the shore line, the foam)
vFl = fl;`).replace(`#include <worldpos_vertex>`, `#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`), t.fragmentShader = t.fragmentShader.replace(`#include <common>`, `#include <common>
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
      }, e.customProgramCacheKey = () => `flood-water-10`, e;
    }
    build(e) {
      let t = Math.ceil((e.x1 - e.x0) / Mm) + 1,
        n = Math.ceil((e.z1 - e.z0) / Mm) + 1,
        r = new Float32Array(t * n);
      for (let i = 0; i < n; i++) for (let n = 0; n < t; n++) {
        let a = e.x0 + n * Mm,
          o = e.z0 + i * Mm;
        r[i * t + n] = e.trench ? +(this.inside(e, a, o) > -1.5) : this.basin(e, a, o);
      }
      let i = new Int32Array(t * n).fill(-1),
        a = [],
        o = [],
        s = [],
        c = [],
        l = [],
        u = (n, l) => {
          let u = l * t + n;
          if (i[u] < 0) {
            let t = e.x0 + n * Mm,
              d = e.z0 + l * Mm;
            i[u] = a.length / 3, a.push(t, 0, d), o.push(r[u]);
            let f = e.segs[0],
              p = 1 / 0;
            for (let n of e.segs) {
              let e = nh(n, t, d);
              e < p && (p = e, f = n);
            }
            let m = f.bx - f.ax,
              h = f.bz - f.az,
              g = Math.hypot(m, h) || 1,
              _ = m / g,
              v = h / g;
            c.push((t - f.ax) * _ + (d - f.az) * v, (t - f.ax) * -v + (d - f.az) * _, _, v), s.push(e.trench ? this.g.phys.groundY(t, e.top + 0.5, d) : 0);
          }
          return i[u];
        };
      for (let e = 0; e < n - 1; e++) for (let n = 0; n < t - 1; n++) {
        if (Math.max(r[e * t + n], r[e * t + n + 1], r[(e + 1) * t + n], r[(e + 1) * t + n + 1]) <= 0) continue;
        let i = u(n, e),
          a = u(n + 1, e),
          o = u(n, e + 1),
          s = u(n + 1, e + 1);
        l.push(i, o, a, a, o, s);
      }
      let d = new he();
      d.setAttribute(`position`, new E(a, 3)), d.setAttribute(`normal`, new E(new Float32Array(a.length).map((e, t) => +(t % 3 == 1)), 3)), d.setAttribute(`bw`, new E(o, 1)), d.setAttribute(`gy`, new E(s, 1)), d.setAttribute(`fl`, new E(c, 4)), d.setIndex(l), d.boundingBox = new b(new N(e.x0, Math.min(e.base, 0) - 0.5, e.z0), new N(e.x1, Math.max(e.top, e.maxD) + 0.5, e.z1)), d.boundingSphere = d.boundingBox.getBoundingSphere(new de());
      let f = this.mat.clone();
      f.onBeforeCompile = (t, n) => {
        this.mat.onBeforeCompile(t, n), t.uniforms.uLevel = e.uLevel, t.uniforms.uMaxD = {
          value: e.maxD
        }, t.uniforms.uBase = {
          value: e.base
        }, t.uniforms.uTop = {
          value: e.top
        }, t.uniforms.uTrench = {
          value: +!!e.trench
        }, t.uniforms.uHW = {
          value: e.segs[0].hw - 1
        };
        let r = this.mirror;
        t.uniforms.uRefl = {
          get value() {
            return r.on && r.zone === e ? 1 : 0;
          }
        };
      }, f.customProgramCacheKey = this.mat.customProgramCacheKey;
      let p = new A(d, f);
      p.name = `flood ` + e.id, p.renderOrder = 3.5, p.receiveShadow = !0, p.visible = !1, p.onBeforeRender = (e, t, n) => this.reflect(e, t, n), this.g.r.scene.add(p), e.mesh = p;
    }
    start(e = !1) {
      if (!bangalore8) return;
      let t = this.g.weather;
      this.storm = storm2, this.forced = !0, this.fast = e, t.targetRain = 1, t.storm = !0, t.cloud = Math.max(t.cloud, 0.9), audio23.play(`thunder`), this.g.hud.toast(`Cloudburst over Koramangala. The low roads will flood in minutes.`, 4200);
    }
    stop() {
      let e = this.g.weather;
      this.forced && e.targetRain === 1 && (e.targetRain = e.live?.rain ?? 0, e.storm = (e.live?.code ?? 0) >= 95), this.storm = 0, this.forced = !1, this.fast = !1;
    }
    rainOnly(e) {
      let t = this.g.weather.rain;
      bangalore6.level = this.fixed === null ? t > 0.7 ? Math.min(1, bangalore6.level + e / 90) : t < 0.4 ? Math.max(0, bangalore6.level - e / 240) : bangalore6.level : this.fixed;
    }
    tick(e) {
      let t = this.g,
        n = t.weather,
        r = !!t.story?.current;
      this.tickN++, !r && !t.locked && !this.storm && this.fixed === null && (this.roam += e, this.roam > this.nextAt && (this.roam = 0, this.nextAt = zm(Rm), this.start())), this.storm && (r || (this.storm -= e) <= 0) ? this.stop() : this.storm && (n.targetRain = 1);
      let i = bangalore6.level;
      this.fixed === null ? r ? i = Math.max(0, i - e / 20) : n.rain > 0.7 ? i = Math.min(1, i + e / (this.fast ? Pm : Nm)) : n.rain < 0.4 && (i = Math.max(0, i - e / Fm)) : i = this.fixed, bangalore6.level = i;
      let a = !1;
      for (let e of this.zones) e.level = Math.min(1, i * e.lag), e.level > 0.002 && !e.mesh && !a && (this.build(e), a = !0), e.mesh && (e.mesh.visible = e.level > 0.002, e.uLevel.value = e.level);
      let o = this.mirror;
      if (o.rt && i === 0 && t.time - o.usedAt > 60 && (o.rt.dispose(), o.rt = null, o.tex.value = null, o.on = !1), !this.warmed && t.time > 12 && this.zones[0]) {
        this.warmed = !0;
        let e = this.zones[0];
        e.mesh || this.build(e);
        let n = e.mesh,
          r = n.visible;
        n.visible = !0;
        let i = t.r.renderer.getRenderTarget();
        t.r.renderer.setRenderTarget(t.r.composer.renderTarget1);
        try {
          t.r.renderer.compileAsync(n, t.r.camera, t.r.scene).catch(() => {});
        } catch {}
        t.r.renderer.setRenderTarget(i), n.visible = r;
      }
      this.wallLight.value = 0.55 * (1 - 0.85 * Math.min(1, t.r.lamps)), this.night.value = Math.min(1, t.r.lamps), this.news(i), this.boats(e, i, r), this.underpassWrecks(i), this.drift(e, i), this.wash(e, i);
    }
    news(e) {
      let t = this.g.hud;
      e > 0.3 && this.told < 1 ? (this.told = 1, t.notify(`Gumpu`, `Koramangala Residents`, `Madiwala underpass is a swimming pool again 🙏 and someone is renting kayaks on 80 Feet Road`)) : e > 0.75 && this.told < 2 ? (this.told = 2, t.notify(`Daari`, `Roads under water`, `Silk Board, 80 Feet Road, Srinivagilu, Ejipura, Madiwala underpass. Expected delay: yes.`)) : e < 0.5 && this.told === 2 && this.g.weather.rain < 0.4 ? (this.told = 3, t.toast(`The water is going down. The drains, we are told, are "under process".`, 4200)) : e <= 0.001 && this.told && (this.told = 0);
    }
    boats(e, t, n) {
      let r = this.g;
      for (let e of this.zones) if (!(e.kayaksOut || e.level < 0.55)) {
        e.kayaksOut = !0, e.trench && (e.kayakAt = this.trenchSpots(e));
        for (let t of e.kayakAt) this.kayaks.push(new Dm(r.r.scene, t.x, t.z, t.ry + (Math.random() - 0.5) * 0.6));
      }
      if (this.ride) {
        let e = this.ride;
        (n || r.ride || r.player.downT > 0 || e.done || Math.hypot(r.player.position.x - e.k.x, r.player.position.z - e.k.z) > 3 || e.dry > 4) && this.leave();
      }
      let i = r.player.position;
      for (let t of this.kayaks) {
        if (t.inUse) continue;
        if (Math.abs(t.x - i.x) > 160 || Math.abs(t.z - i.z) > 160) {
          t.root.visible = !1;
          continue;
        }
        t.root.visible = !0;
        let n = r.phys.groundY(t.x, t.y + 1.5, t.z);
        t.idle(e, r.phys.waterLevel(t.x, t.z, n), n);
      }
      if (t <= 0.002 && this.kayaks.length && (this.kayaks = this.kayaks.filter(e => e.inUse || Math.hypot(e.x - i.x, e.z - i.z) < 40 ? !0 : (e.dispose(), !1)), !this.kayaks.length)) for (let e of this.zones) e.kayaksOut = !1;
    }
    trenchSpots(e) {
      let t = [];
      for (let n of e.segs) {
        let r = n.bx - n.ax,
          i = n.bz - n.az,
          a = Math.hypot(r, i);
        for (let o = 0; o <= a; o += 2) {
          let s = n.ax + r / a * o - i / a * 3,
            c = n.az + i / a * o + r / a * 3,
            l = this.g.phys.groundY(s, e.top + 0.5, c),
            u = e.top - l;
          u > 0.5 && u < 1 && !t.some(e => Math.hypot(e.x - s, e.z - c) < 40) && t.push({
            x: s,
            z: c,
            ry: Math.atan2(r, i)
          });
        }
      }
      return t.slice(0, 2);
    }
    near() {
      if (this.ride || !this.kayaks.length) return null;
      let e = this.g.player.position,
        t = null,
        n = 2.6;
      for (let r of this.kayaks) {
        if (r.inUse) continue;
        let i = Math.hypot(r.x - e.x, r.z - e.z);
        i < n && Math.abs(r.y - e.y) < 1.8 && (n = i, t = r);
      }
      return t;
    }
    board(e) {
      let t = this.g;
      t.money >= 50 ? (t.addMoney(-50), t.hud.notify(`KaasuPay`, `Paid ₹50`, `Doni Rides · one kayak, one flood. No refunds if the water goes down.`)) : t.hud.toast(`The kayak man waves you on: "Pay me next flood."`, 3e3), this.ride = new Om(e, t.player, t.phys, (e, n, r, i) => t.traffic.wake(e, n, r, i)), audio23.play(`splash`, {
        vol: 0.5
      });
    }
    leave() {
      this.ride && (this.ride.end(), this.ride = null, this.g.hud.hint(null));
    }
    control(e, t, n) {
      let r = this.ride;
      r.fwd = e.y, r.turn = e.x, r.hard = t, n ? this.leave() : this.g.hud.hint(r.dry > 1 ? `[F] Get out (aground)` : `[W/S] Paddle  [A/D] Turn  [Shift] Hard  [F] Get out`);
    }
    frame(e) {
      this.ride?.frame(e);
    }
    reflect(e, t, n) {
      let r = this.mirror,
        a = this.g;
      if (r.busy || n !== a.r.camera || r.tick === this.tickN || (r.tick = this.tickN, r.on = !1, quality3.tier !== `high`)) return;
      let o = n.position,
        s = null,
        c = 160;
      for (let e of this.zones) {
        if (e.level < 0.05 || !e.mesh?.visible) continue;
        let t = Math.max(e.x0 - o.x, 0, o.x - e.x1),
          n = Math.max(e.z0 - o.z, 0, o.z - e.z1),
          r = Math.hypot(t, n);
        r < c && (c = r, s = e);
      }
      if (!s) return;
      let l = s.trench ? s.base + s.level * (s.top - s.base) : s.base + this.depthOf(s, 1);
      if (o.y < l + 0.05) return;
      if (this.tickN - r.last < 2 && r.zone === s) {
        r.on = !0;
        return;
      }
      let u = e.getDrawingBufferSize(Km),
        d = Math.max(64, Math.floor(u.x * 0.5)),
        f = Math.max(64, Math.floor(u.y * 0.5));
      r.rt ? (r.rt.width !== d || r.rt.height !== f) && r.rt.setSize(d, f) : (r.rt = new ue(d, f, {
        type: ae,
        depthBuffer: !0
      }), r.rt.texture.generateMipmaps = !1, r.tex.value = r.rt.texture);
      let p = n,
        cam2 = r.cam;
      cam2.copy(p, !1), vector4.setFromMatrixPosition(p.matrixWorld), Jm.extractRotation(p.matrixWorld), vector5.set(0, 0, -1).applyMatrix4(Jm).add(vector4), cam2.position.set(vector4.x, 2 * l - vector4.y, vector4.z), cam2.up.set(0, 1, 0).applyMatrix4(Jm), cam2.up.y = -cam2.up.y, cam2.lookAt(vector5.x, 2 * l - vector5.y, vector5.z), cam2.updateMatrixWorld(), cam2.projectionMatrix.copy(p.projectionMatrix), r.tm.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam2.projectionMatrix).multiply(cam2.matrixWorldInverse), Qm.setFromNormalAndCoplanarPoint(Xm, Zm.set(0, l, 0)).applyMatrix4(cam2.matrixWorldInverse), vector6.set(Qm.normal.x, Qm.normal.y, Qm.normal.z, Qm.constant);
      let elements2 = cam2.projectionMatrix.elements;
      eh.set((Math.sign(vector6.x) + elements2[8]) / elements2[0], (Math.sign(vector6.y) + elements2[9]) / elements2[5], -1, (1 + elements2[10]) / elements2[14]), vector6.multiplyScalar(2 / vector6.dot(eh)), elements2[2] = vector6.x, elements2[6] = vector6.y, elements2[10] = vector6.z + 1 - 0.003, elements2[14] = vector6.w, r.busy = !0;
      let g = [];
      for (let e of this.zones) e.mesh?.visible && (e.mesh.visible = !1, g.push(e.mesh));
      this.litter?.visible && (this.litter.visible = !1, g.push(this.litter));
      for (let e = 0; e < th.length; e++) {
        let n = this.skip[e];
        (!n || !n.parent) && (n = this.skip[e] = t.getObjectByName(th[e]) ?? null), n?.visible && (n.visible = !1, g.push(n));
      }
      for (let e of a.npcs) e.rig.root.visible && (e.rig.root.visible = !1, g.push(e.rig.root));
      let _ = e.getRenderTarget(),
        autoUpdate2 = e.shadowMap.autoUpdate,
        enabled2 = e.xr.enabled;
      e.xr.enabled = !1, e.shadowMap.autoUpdate = !1;
      try {
        e.setRenderTarget(r.rt), e.state.buffers.depth.setMask(!0), e.clear(!0, !0, !1), e.render(t, cam2), r.on = !0, r.last = this.tickN, r.usedAt = a.time;
      } catch (e) {
        console.warn(`[flood] mirror`, e);
      } finally {
        e.xr.enabled = enabled2, e.shadowMap.autoUpdate = autoUpdate2, e.setRenderTarget(_);
        for (let e of g) e.visible = !0;
        r.busy = !1;
      }
      r.zone = s;
    }
    washT = 0;
    wash(e, t) {
      if (t <= 0.002 || this.ride) return;
      let n = this.g,
        r = n.ride;
      if (!((this.washT -= e) > 0)) {
        if (r) {
          let e = r.position,
            t = Math.abs(r.speed),
            i = e.y - r.model.half.y,
            a = this.surface(e.x, e.z);
          if (!(a - i > 0.06) || t < 1.2) return;
          this.washT = t > 6 ? 0.12 : 0.25, n.traffic.wake(e.x, e.z, a, r.model.half.x * (0.8 + Math.min(1, t / 10)));
          let o = r.forward(Um),
            s = r.model.half.x,
            c = r.model.half.z;
          for (let n of [-1, 1]) {
            let r = e.x + o.x * c * 0.7 + o.z * s * n,
              i = e.z + o.z * c * 0.7 - o.x * s * n;
            vehicle6.fx?.puff(`splash`, r, a + 0.05, i, o.z * n * 0.8 + o.x * t * 0.15, 0.9 + Math.min(2.2, t * 0.18), -o.x * n * 0.8 + o.z * t * 0.15, Math.min(6, 1 + t / 3 | 0));
          }
          Math.random() < (t > 5 ? 0.35 : 0.18) && audio23.play(`splash`, {
            vol: Math.min(0.55, 0.15 + t * 0.04),
            pitch: 0.7 + Math.random() * 0.3,
            pos: {
              x: e.x,
              z: e.z
            }
          });
        } else {
          let e = n.player,
            t = e.position,
            r = Math.hypot(e.vel.x, e.vel.z);
          if (e.swimming || e.depth < 0.18 || r < 0.6) return;
          this.washT = Math.max(0.28, 0.6 - r * 0.06), n.traffic.wake(t.x, t.z, t.y + e.depth, 0.35), audio23.play(`splash`, {
            vol: 0.12 + Math.min(0.15, e.depth * 0.2),
            pitch: 1.2 + Math.random() * 0.4,
            pos: {
              x: t.x,
              z: t.z
            }
          });
        }
      }
    }
    litter = null;
    bits = [];
    driftT = 0;
    makeLitter() {
      let e = this.g,
        t = [{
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
        n = [];
      for (let e of t) for (let t = 0; t < e.n; t++) n.push(e);
      let r = new re(1, 1),
        i = new M({
          roughness: 0.45,
          metalness: 0
        }),
        a = e => e.trench ? 110 : 75,
        o = this.zones.reduce((e, t) => e + a(t), 0),
        s = new Ee(r, i, o);
      s.name = `flood litter`, s.frustumCulled = !1, s.castShadow = !1;
      let c = new O(),
        l = 0;
      for (let t of this.zones) for (let r = 0, i = 0; r < a(t) && i < a(t) * 40; i++) {
        let i = t.x0 + Math.random() * (t.x1 - t.x0),
          a = t.z0 + Math.random() * (t.z1 - t.z0);
        if (t.trench ? this.inside(t, i, a) < 1.5 : this.basin(t, i, a) < 0.5) continue;
        let o = e.phys.groundY(i, t.trench ? t.top + 0.5 : 2, a);
        if (t.trench && o > t.top - 0.15) continue;
        let u = n[Math.random() * n.length | 0],
          d = 0.8 + Math.random() * 0.5,
          f = Math.random() * Math.PI * 2,
          p = 0.03 + Math.random() * 0.09;
        this.bits.push({
          x: i,
          z: a,
          g: o,
          vx: Math.sin(f) * p,
          vz: Math.cos(f) * p,
          ry: Math.random() * 6.3,
          sx: u.s[0] * d,
          sy: u.s[1] * d,
          sz: u.s[2] * d,
          spin: (Math.random() - 0.5) * 0.3,
          ph: Math.random() * 6.3
        }), s.setColorAt(l++, c.set(u.c[Math.random() * u.c.length | 0])), r++;
      }
      s.count = l, e.r.scene.add(s), this.litter = s;
    }
    drift(e, t) {
      if (t <= 0.002) {
        this.litter && (this.litter.visible = !1);
        return;
      }
      this.litter || this.makeLitter();
      let n = this.litter;
      if (n.visible = !0, this.driftT += e, this.driftT < 0.1) return;
      let r = this.driftT;
      this.driftT = 0;
      let i = this.g.r.camera.position,
        a = this.g.time,
        o = Vm,
        s = Hm,
        c = Um,
        l = Wm;
      for (let e = 0; e < this.bits.length; e++) {
        let t = this.bits[e];
        if (Math.abs(t.x - i.x) > 140 || Math.abs(t.z - i.z) > 140) {
          l.set(0, 0, 0), o.compose(c.set(t.x, -50, t.z), s.identity(), l), n.setMatrixAt(e, o);
          continue;
        }
        let u = t.x + t.vx * r,
          d = t.z + t.vz * r;
        this.surface(u, d) > t.g + 0.06 ? (t.x = u, t.z = d) : (t.vx = -t.vx, t.vz = -t.vz);
        let f = this.surface(t.x, t.z);
        t.ry += t.spin * r, f > t.g + 0.03 ? (s.setFromEuler(Gm.set(Math.sin(a * 1.3 + t.ph) * 0.12, t.ry, Math.cos(a * 1.1 + t.ph) * 0.12)), o.compose(c.set(t.x, f + 0.004 + Math.sin(a * 1.7 + t.ph) * 0.008, t.z), s, l.set(t.sx, t.sy, t.sz)), n.setMatrixAt(e, o)) : (l.set(0, 0, 0), o.compose(c.set(t.x, -50, t.z), s.identity(), l), n.setMatrixAt(e, o));
      }
      n.instanceMatrix.needsUpdate = !0, n.instanceColor && (n.instanceColor.needsUpdate = !1);
    }
    underpassWrecks(e) {
      let t = this.g,
        n = this.zones.find(e => e.trench);
      if (n) {
        if (e > 0.15 && !this.wrecks.length) {
          let e = t.playerPos,
            r = [`hatchback`, `auto`, `sedan`, `auto`, `taxi`],
            i = n.segs.reduce((e, t) => Math.hypot(t.bx - t.ax, t.bz - t.az) > Math.hypot(e.bx - e.ax, e.bz - e.az) ? t : e);
          for (let a = 0; a < 4; a++) {
            let o = 0.3 + a * 0.13,
              s = i.bx - i.ax,
              c = i.bz - i.az,
              l = Math.hypot(s, c) || 1,
              u = (a % 2 ? 1 : -1) * (2.5 + a % 3),
              d = i.ax + s * o + -c / l * u,
              f = i.az + c * o + s / l * u;
            if (Math.hypot(d - e.x, f - e.z) < 30 || [...t.vehicles].some(e => Math.hypot(e.position.x - d, e.position.z - f) < 6)) continue;
            let p = t.phys.groundY(d, 1, f);
            if (p > n.top - 0.9) continue;
            let m = t.spawnVehicle(r[a], new N(d, p, f), Math.atan2(s, c) + (Math.random() - 0.5) * 0.5, 9e3 + a);
            m.controls = {
              throttle: 0,
              brake: 0,
              steer: 0,
              handbrake: !0
            }, this.wrecks.push({
              v: m,
              t: 0
            });
          }
        } else if (e <= 0.002 && this.wrecks.length) {
          let e = t.playerPos;
          this.wrecks = this.wrecks.filter(n => t.vehicles.has(n.v) ? t.ride === n.v || Math.hypot(n.v.position.x - e.x, n.v.position.z - e.z) < 80 || (t.removeVehicle(n.v), !1) : !1);
        }
      }
    }
  },
  ih = class extends Error {
    name = `Fail`;
  },
  ah = class extends Error {
    name = `MissionAbort`;
  },
  K = e => typeof e == `string` ? map10[e] : e;
function oh(e, t = 0, n = 1.1) {
  let r = K(e),
    i = sh(r.x, r.z, n);
  for (let e = 0; e <= 36; e += 3) for (let r of e ? [t + e, t - e] : [t]) {
    let e = sh(i.x + i.t[0] * r, i.z + i.t[1] * r, n);
    if (!lh(e.x, e.z)) return {
      ...e,
      out: n
    };
  }
  return {
    ...sh(i.x + i.t[0] * t, i.z + i.t[1] * t, n),
    out: n
  };
}
function sh(e, t, n) {
  let r = map2(map13.blocks, e, t, -n),
    i = map14(r.ry - Math.PI / 2),
    a = Math.sin(i),
    o = Math.cos(i);
  return {
    x: r.x,
    z: r.z,
    ry: i,
    t: [a, o]
  };
}
var ch = null;
function lh(e, t) {
  if (!ch) {
    let e = new Map(),
      t = new Map();
    for (let n of map5.edges) for (let r of [n.a, n.b]) e.set(r, (e.get(r) ?? 0) + 1), t.set(r, Math.max(t.get(r) ?? 0, n.width));
    ch = map5.nodes.filter(t => (e.get(t.id) ?? 0) >= 3 || t.busy || t.signal).map(e => ({
      x: e.x,
      z: e.z,
      r: (t.get(e.id) ?? 8) / 2 + 8
    }));
  }
  return ch.some(n => Math.hypot(n.x - e, n.z - t) < n.r);
}
var uh = 0.7,
  dh = 50,
  fh = null,
  ph = e => e.hud.clearSubs(),
  mh = String.raw`"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\x60(?:[^\x60\\$]|\\.)*\x60`,
  hh = new RegExp(String.raw`(?:\.say\(|\[)\s*(${mh})\s*,\s*(${mh})\s*[,)\]]`, `g`),
  gh = {
    n: `
`,
    t: `	`,
    r: `\r`
  },
  _h = e => e.slice(1, -1).replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (e, t) => t[0] === `u` && t.length > 1 ? String.fromCodePoint(parseInt(t.replace(/[u{}]/g, ``), 16)) : t[0] === `x` && t.length === 3 ? String.fromCharCode(parseInt(t.slice(1), 16)) : t === `
` ? `` : gh[t] ?? t);
function vh(e) {
  let t = [];
  for (let n of e.matchAll(hh)) t.push([_h(n[1]), _h(n[2])]);
  return t;
}
var yh = new N(),
  bh = new N(),
  xh = new Map(),
  Sh = class {
    g;
    cleanup = [];
    failChecks = [];
    aborted = !1;
    tries = 0;
    starCap = 1 / 0;
    from = 0;
    onCheckpoint = null;
    skipping = !1;
    inCut = 0;
    get inScene() {
      return this.inCut > 0;
    }
    lastQ = 1;
    dark = !1;
    lifting = null;
    cutPending = !1;
    cutEnd = -99;
    live = null;
    driftOn = !1;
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
    directing = !1;
    talker = null;
    fetched = new Set();
    constructor(e) {
      this.g = e;
    }
    until(e, t = 1 / 0) {
      let n = new Promise((n, r) => {
        let i = 0;
        this.g.tickers.add(a => {
          if (this.aborted) return r(new ah()), !0;
          for (let e of this.failChecks) {
            let t = e();
            if (t) return r(new ih(t)), !0;
          }
          if (i += a, e()) return n(!0), !0;
          if (i >= t) return n(!1), !0;
        });
      });
      return n.catch(() => {}), n;
    }
    wait(e) {
      return this.skipping ? (this.check(), Promise.resolve(!1)) : (this.lift(), this.until(() => this.skipping, e));
    }
    fail(e) {
      throw new ih(e);
    }
    failIf(e) {
      return this.failChecks.push(e), () => {
        this.failChecks = this.failChecks.filter(t => t !== e);
      };
    }
    onEnd(e) {
      this.cleanup.push(e);
    }
    every(e) {
      let t = !0;
      this.g.tickers.add(n => {
        if (!t || this.aborted) return !0;
        e(n);
      }), this.onEnd(() => t = !1);
    }
    jolts(e, t, n = 2) {
      let r = 0,
        i = e.lastHit,
        a = 0,
        o = 0;
      this.every(s => {
        r = Math.max(0, r - s);
        let c = Math.abs(e.speed),
          l = e.lastHit !== i && a - c > 2.5;
        i = e.lastHit, a = c, o = e.contacts === 0 ? o + s : 0, this.g.ride === e && !this.g.locked && c > 2 && r <= 0 && (l || Math.abs(e.body.linvel().y) > 1.8 || o > 0.3) && (r = n, t());
      });
    }
    timer(e, t = `Too late, macha.`) {
      let n = Math.round(e * (1 + 0.2 * Math.min(3, this.tries))),
        r = !0;
      this.g.hud.timer(n), this.g.tickers.add(e => {
        if (!r || this.aborted) return !0;
        if (this.g.locked || (n -= e), this.g.hud.timer(Math.max(0, n)), n <= 0) return this.g.hud.timer(null), this.failChecks.push(() => t), !0;
      });
      let i = () => (r && (r = !1, this.g.hud.timer(null)), n);
      return this.onEnd(i), i;
    }
    bg(e) {
      e.catch(() => {});
    }
    checkpoint(e) {
      e <= this.from || (this.onCheckpoint?.(e), this.g.hud.toast(`Checkpoint`));
    }
    play(e) {
      return this.from < e;
    }
    async say(e, t, n) {
      if (this.check(), this.skipping || (this.prefetch(), this.direct(e), await this.ready(), this.skipping || fh && fh !== this)) return;
      this.check(), this.act(e);
      let r = ++this.cov.line,
        i = this.g.hud.say(e, t, n);
      return this.inCut && !n && t.length > 85 && this.react(e, r, t.length * 0.06), i;
    }
    async hold(e) {
      this.skipping || (await this.ready(), await this.wait(e));
    }
    async talk(e) {
      for (let [t, n] of e) await this.say(t, n);
    }
    async choice(e, t) {
      this.check(), this.skipping = !1, await this.ready(), this.check();
      let n = this.g,
        r = n.locked;
      n.locked = !0;
      try {
        return await n.hud.choice(e, t);
      } finally {
        r || (n.locked = !1);
      }
    }
    async ready() {
      if (this.dark ? await this.lift() : this.lifting && (await this.lifting), this.cutPending && !this.skipping) {
        this.cutPending = !1;
        let e = 0,
          t = 0;
        await new Promise(n => this.g.tickers.add(r => {
          if (t += r, e = r < 0.045 ? e + 1 : 0, e >= 3 || t > 1.2 || this.skipping || this.aborted) return n(), !0;
        }));
      }
    }
    lift() {
      return this.dark ? (this.dark = !1, this.lifting = this.g.hud.fade(!1, 380).then(() => {
        this.lifting = null;
      }), this.lifting) : this.lifting ?? Promise.resolve();
    }
    markCut() {
      this.cutPending = !0, this.g.snapStreams(), this.dark && this.lift();
    }
    step = 0;
    stepWhat = ``;
    goal = null;
    objective(e, t) {
      this.g.hud.setObjective(e, t), e && (this.step++, this.stepWhat = e.replace(/<[^>]+>/g, ``).toLowerCase().replace(/[^a-z ]/g, ``).trim().split(/\s+/).slice(0, 4).join(`-`).slice(0, 32), this.goal = null);
    }
    async call(e, t, n = `Gumpu`) {
      this.check(), this.sfx(`callBeep`), this.g.hud.notify(n, `Incoming call · ${e}`, `Answered on the earphones. Eyes on the road.`), await this.until(() => !1, 1.4);
      for (let [e, n] of t) await this.say(e, n), await this.until(() => !1, 0.25);
    }
    chatter(e, t = {}) {
      let n = !0,
        r = this.g,
        i = t.gap ?? 1.2,
        a = () => !r.locked && !this.inCut && !this.aborted && (!t.when || t.when());
      (async () => {
        if (t.delay && (await this.until(() => !n, t.delay)), t.phone && n) {
          if (await this.until(() => !n || a()), !n) return;
          this.sfx(`callBeep`), r.hud.notify(t.phone.app ?? `Gumpu`, `Incoming call · ${t.phone.who}`, `Answered on the earphones. Eyes on the road.`), await this.until(() => !n, 1.4);
        }
        for (let [t, o] of e) {
          if (await this.until(() => !n || a()), !n) return;
          await r.hud.say(t, o), await this.until(() => !n, i);
        }
      })().catch(() => {});
      let o = () => {
        n = !1;
      };
      return this.onEnd(o), o;
    }
    clear(e, t, n = 0.45) {
      let r = this.g.phys,
        i = this.g.ride,
        a = (e, t) => {
          for (let n of this.g.vehicles) {
            if (n === i) continue;
            let r = n.model.half,
              a = e - n.position.x,
              o = t - n.position.z,
              s = Math.cos(n.heading),
              c = Math.sin(n.heading);
            if (Math.abs(a * s - o * c) < r.x + 0.2 && Math.abs(a * c + o * s) < r.z + 0.2) return !0;
          }
          return !1;
        },
        o = (e, t) => {
          for (let [i, o] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n], [n * 0.7, n * 0.7], [-n * 0.7, -n * 0.7], [n * 0.7, -n * 0.7], [-n * 0.7, n * 0.7]]) if (r.groundY(e + i, 2.4, t + o) > 0.45 || occluders3(e + i, t + o) || query17(e + i, t + o, 0.05) || a(e + i, t + o)) return !1;
          return !0;
        };
      if (o(e, t)) return {
        x: e,
        z: t
      };
      for (let n = 0.5; n <= 10; n += 0.5) {
        let r = Math.max(8, Math.round(n * 6));
        for (let i = 0; i < r; i++) {
          let a = i / r * Math.PI * 2,
            s = e + Math.sin(a) * n,
            c = t + Math.cos(a) * n;
          if (o(s, c)) return {
            x: s,
            z: c
          };
        }
      }
      return {
        x: e,
        z: t
      };
    }
    inside(e, t, n, r = Math.PI) {
      let i = map13.landmarks.find(t => t.kind === e);
      if (!i) throw Error(`no landmark ${e}`);
      let a = Math.cos(i.ry),
        o = Math.sin(i.ry);
      return {
        x: i.x + t * a + n * o,
        z: i.z - t * o + n * a,
        ry: i.ry + r
      };
    }
    resident(e, t) {
      return window.__int?.resident(e, t) ?? null;
    }
    crowdOf(e) {
      return window.__int?.people(e) ?? [];
    }
    async reach(e, t, n = {}) {
      let r = K(e),
        i = n.radius ?? 4;
      this.prefetch();
      let a = {
        x: r.x,
        z: r.z,
        kind: n.kind ?? `objective`
      };
      this.objective(t, a.kind), this.goal = r, this.g.markers.push(a);
      let o = this.g.beacon(r.x, r.z),
        s = 99,
        c = 0,
        l = typeof n.on == `object` && n.on.position.distanceTo(new N(r.x, n.on.position.y, r.z)) < 3 ? n.on : null;
      l && (this.g.wanted = l);
      let u = null,
        d = this.g.tickers,
        f = e => {
          if (l) {
            a.x = l.position.x, a.z = l.position.z, o.position.set(a.x, 0, a.z);
            let e = this.g.ride;
            e && e !== l && e !== u && e.position.distanceTo(l.position) < 40 && !n.skip?.() && (u = e, c = 4, this.g.hud.toast(`Not this one, macha: ${l.model.spec.twoWheeler ? `get on` : `get in`} the one with the marker. [F] to get ${e.model.spec.twoWheeler ? `off` : `out`}.`, 4e3)), e || (u = null);
          }
          if ((s += e) > 1.5) {
            s = 0;
            let e = this.g.playerPos;
            this.g.route = Math.hypot(e.x - r.x, e.z - r.z) > 25 ? hud19(e.x, e.z, r.x, r.z, n.avoid) : void 0;
          }
          let t = this.g.playerPos;
          if (Math.hypot(t.x - r.x, t.z - r.z) < i && (c -= e) <= 0) {
            let e = n.on === `foot` && this.g.ride ? `Get off first: [F]` : n.on && n.on !== `foot` && !this.g.ride && !(typeof n.on == `object` && n.on.position.distanceTo(t) < 5) ? `You need your ride for this.` : typeof n.on == `object` && this.g.ride && this.g.ride !== n.on ? `Wrong vehicle, macha.` : n.slow && this.g.ride && Math.abs(this.g.ride.speed) > 3 ? `Slow down and stop here.` : null;
            e && (this.g.hud.toast(e), c = 4);
          }
          return this.aborted;
        };
      d.add(f);
      try {
        await this.until(() => {
          if (n.skip?.()) return !0;
          let e = this.g.playerPos;
          return !(Math.hypot(e.x - r.x, e.z - r.z) > i || n.on === `foot` && this.g.ride || n.on === `vehicle` && !this.g.ride || n.on && typeof n.on == `object` && this.g.ride !== n.on || n.slow && this.g.ride && Math.abs(this.g.ride.speed) > 3);
        });
      } finally {
        d.delete(f), l && this.g.wanted === l && (this.g.wanted = null), this.g.markers.splice(this.g.markers.indexOf(a), 1), this.g.route = void 0, o.removeFromParent();
      }
    }
    near(e, t = 4) {
      let n = e instanceof N ? e : K(e),
        r = this.g.playerPos;
      return Math.hypot(r.x - n.x, r.z - n.z) < t;
    }
    place(e, t) {
      let n = this.g,
        r = K(e);
      if (n.ride && n.ride !== t && n.exitVehicle(), t) {
        let e = this.clear(r.x, r.z, 1.3);
        t.teleport(new N(e.x, 0.3, e.z), r.ry ?? t.heading), n.ride !== t && n.enterVehicle(t);
      } else {
        let e = this.clear(r.x, r.z);
        n.player.teleport(new N(e.x, 0.15, e.z), r.ry ?? n.player.heading);
      }
      n.cam.yaw = n.playerHeading + Math.PI, n.cam.snap(), n.police?.clear(!0);
    }
    npc(e, t, n) {
      let r = K(t),
        i = this.clear(r.x, r.z),
        a = new npc16(this.g, typeof e == `string` ? cast6[e] : e, new N(i.x, 0.15, i.z), r.ry ?? 0);
      return a.name = n, this.onEnd(() => a.dispose()), n && this.failIf(() => a.runOver ? `You ran over ${n}.` : null), a;
    }
    critical(e, t) {
      return e.tough = this.tries > 0 ? 0.25 : 0.4, this.onEnd(() => {
        e.tough = 1;
      }), this.failIf(() => !this.g.vehicles.has(e) || e.health <= 0 ? `${t} was wrecked.` : null), e;
    }
    vehicle(e, t, n = !1, r = 1) {
      let i = K(t),
        a = e === `tanker` || e === `bus`,
        o = a ? 2 : 1.2,
        s = `${e}@${Math.round(i.x)},${Math.round(i.z)}`,
        c = n ? xh.get(s) : void 0;
      c && this.g.vehicles.has(c) && c !== this.g.ride && !c.driver && Math.hypot(c.position.x - i.x, c.position.z - i.z) < 60 && this.g.removeVehicle(c);
      let l = this.clear(i.x, i.z, o),
        u = e => [...this.g.vehicles].some(t => Math.hypot(t.position.x - e.x, t.position.z - e.z) < (a ? 5.5 : 3.2)),
        d = typeof t == `object` && `t` in t ? t : null,
        f = i.ry ?? 0;
      if (d && u(l)) kerb: for (let e = 3; e <= 36; e += 3) for (let t of [e, -e]) {
        let e = sh(i.x + d.t[0] * t, i.z + d.t[1] * t, d.out),
          n = this.clear(e.x, e.z, 0.8);
        if (query14(n.x, n.z) < 0.05 && Math.hypot(n.x - e.x, n.z - e.z) < 0.8 && !lh(n.x, n.z) && !u(n)) {
          l = n, f = e.ry;
          break kerb;
        }
      }
      if (u(l)) search: for (let e = 2; e <= 14; e += 1.5) for (let t = 0; t < 12; t++) {
        let n = t / 12 * Math.PI * 2,
          r = this.clear(l.x + Math.sin(n) * e, l.z + Math.cos(n) * e, o);
        if (!u(r)) {
          l = r;
          break search;
        }
      }
      let p = this.g.spawnVehicle(e, new N(l.x, 0, l.z), f, r);
      return this.own.add(p), n ? xh.set(s, p) : this.onEnd(() => this.g.vehicles.has(p) && this.g.removeVehicle(p)), p;
    }
    own = new Set();
    clearWay(e, t = 9) {
      let n = K(e),
        r = this.g,
        i = r.traffic.clearAround(n.x, n.z, t);
      for (let e of [...r.vehicles]) e !== r.ride && !this.own.has(e) && !e.driver && Math.hypot(e.position.x - n.x, e.position.z - n.z) < t && (r.removeVehicle(e), i++);
      return i;
    }
    ride(e, t, n = 1) {
      e.enterVehicle(t, n);
      let r = !1,
        i = () => {
          r || (r = !0, !e.disposed && e.vehicle && e.leaveVehicle());
        };
      return this.onEnd(i), i;
    }
    async come(e, t, n = []) {
      let r = this.g,
        i = () => Math.max(2.4, t.model.half.x + 1.5),
        a = () => Math.hypot(e.position.x - t.position.x, e.position.z - t.position.z),
        o = () => {
          let t = r.r.camera,
            n = yh.copy(e.position).sub(t.position),
            i = n.length();
          return i < 70 && n.dot(t.getWorldDirection(bh)) > i * 0.55;
        };
      if (a() <= i() || e.disposed) return;
      e.name && this.objective(`Wait for <b>${e.name}</b>`);
      let s = r.time,
        c = -9,
        l = 0,
        u = 1 / 0,
        d = r.time;
      await this.until(() => {
        if (e.disposed || a() <= i()) return !0;
        let f = t.forward(),
          p = f.z,
          m = -f.x,
          h = a() + n.slice(l).reduce((t, n, r, i) => t + Math.hypot(n.x - (r ? i[r - 1].x : e.position.x), n.z - (r ? i[r - 1].z : e.position.z)), 0);
        if (h < u - 0.4 && (u = h, d = r.time), r.time - s > (a() > 45 ? 1.5 : 14) && !o() || r.time - d > 8) {
          let n = t.model.half.x + 1.1;
          return e.walker.teleport(new N(t.position.x + p * n, Math.max(0, t.position.y) + 0.15, t.position.z + m * n), t.heading), !0;
        }
        if (l < n.length) {
          let t = n[l];
          if (Math.hypot(e.position.x - t.x, e.position.z - t.z) < 0.7 ? (l++, c = -9) : r.time - c > 0.8 && (c = r.time, e.goTo(t.x, t.z, 1.6, !0)), l < n.length) return !1;
        }
        if (r.time - c > 0.8) {
          c = r.time;
          let n = t.model.half.x + 0.9,
            i = e.position,
            o = (i.x - t.position.x) * p + (i.z - t.position.z) * m >= 0 ? 1 : -1;
          e.goTo(t.position.x + p * n * o, t.position.z + m * n * o, a() > 9 ? 4.6 : 1.6);
        }
        return !1;
      });
    }
    mark(e, t = `person`) {
      let n = {
        x: 0,
        z: 0,
        kind: t
      };
      this.g.markers.push(n);
      let r = !0;
      this.every(() => {
        if (!r) return;
        let t = e();
        n.x = t.x, n.z = t.z;
      });
      let i = () => {
        r = !1;
        let e = this.g.markers.indexOf(n);
        e >= 0 && this.g.markers.splice(e, 1);
      };
      return this.onEnd(i), i;
    }
    async cutscene(e, t = {}) {
      let n = this.g;
      n.locked = !0, this.inCut++, this.inCut === 1 && n.police.clear();
      let r = this.inCut === 1,
        i = r && t.dip !== !1,
        a = 0,
        o = !1,
        s = e => {
          if (this.aborted || !this.inCut) return !0;
          o = !0, input.held(`Space`) ? a += e : a = 0;
          let t = n.hud.skipClicked();
          this.skipping || n.hud.skipButton(Math.min(1, a / uh)), (a > uh || t) && !this.skipping && (this.skipping = !0, n.hud.endSay?.(), audio23.stopVoice(), n.hud.skipButton(null));
        };
      n.tickers.add(s), r && (fh = this, ph(n), this.prefetch(e.toString()), this.cov.who = ``, this.master = null);
      try {
        i && !this.skipping && (await n.hud.fade(!0, 220), this.check(), this.dark = !0), r && n.ride && Math.abs(n.ride.speed) < 4 && n.exitVehicle(), n.hud.letterbox(!0), r && (this.cutPending = !1), await e(), this.dark && (await this.lift());
      } finally {
        this.inCut--;
        let e = this.skipping;
        if (this.skipping = !1, n.tickers.delete(s), o && !this.inCut && n.hud.skipButton(null), r && this.act(``), r) {
          this.cutPending = !1, this.cutEnd = n.time;
          let t = i && !e && !this.aborted && !this.dark;
          this.lifting && (await this.lifting.catch(() => {})), t && (await n.hud.fade(!0, 200)), n.camShot = null, n.cam.yaw = this.backYaw(), n.cam.snap(), n.hud.letterbox(!1), fh === this && (fh = null), ph(n), n.locked = !1, (t || this.dark || i) && (this.dark = !1, this.lifting = null, n.hud.fade(!1, t ? 340 : 200));
        } else n.camShot = null;
      }
    }
    backYaw() {
      let e = this.g,
        t = e.playerPos,
        n = e.playerHeading + Math.PI;
      for (let r of [0, 1, -1, 2, -2, 4]) {
        let i = n + r * 0.7,
          a = Math.sin(i),
          o = Math.cos(i);
        if (![...e.npcs].some(e => {
          if (e.disposed || e.vehicle) return !1;
          let n = e.position.x - t.x,
            r = e.position.z - t.z,
            i = n * a + r * o;
          return i > 0.2 && i < 3.8 && Math.abs(n * o - r * a) < 0.75;
        })) return i;
      }
      return n;
    }
    shot(e, t, n, r = dh) {
      let i = {
        from: this.pushOut(e),
        to: t,
        move: n,
        t: 0
      };
      this.g.camShot = i;
      let a = this.g.r.camera;
      Math.abs(a.fov - r) > 0.01 && (a.fov = r, a.updateProjectionMatrix()), this.markCut(), this.live = n ? null : this.drift(i), this.directing || (this.master = {
        from: i.from.clone(),
        to: t.clone()
      }, this.cov.single = ``), this.cov.since = this.g.time;
    }
    track(e) {
      this.live && (this.live.track = e ? {
        n: e,
        p: e.position
      } : null);
    }
    drift(e) {
      let t = this.g.phys,
        n = e.from,
        r = e.to.clone().sub(n),
        i = r.length();
      if (i < 1) return null;
      r.multiplyScalar(1 / i);
      let a = Oe.clamp((i - 2.2) * 0.12, 0, 0.5);
      a > 0 && (a = Math.min(a, Math.max(0, t.rayStatic(n, r, a + 0.5) - 0.5)));
      let o = this.cov.flip++ % 2 ? 1 : -1,
        s = new N(-r.z * o, 0, r.x * o).normalize(),
        c = Math.min(0.2, Math.max(0, t.rayStatic(n, s, 0.7) - 0.5));
      return this.driftOn || (this.driftOn = !0, this.g.tickers.add(e => {
        if (this.aborted) return this.driftOn = !1, !0;
        let t = this.live,
          n = this.g.camShot;
        if (!t || n !== t.shot || !n) return;
        t.t += e;
        let r = Math.min(t.t / 8, 1),
          i = 1 - (1 - r) * (1 - r);
        if (n.from.copy(t.from0).addScaledVector(t.push, i).addScaledVector(t.side, i), n.from.y += 0.012 * Math.sin(t.t * 0.8), t.track) {
          let r = this.head(t.track);
          n.to.lerp(r.setY(r.y - 0.2), 1 - Math.exp(-e * 2.5));
        }
      })), {
        shot: e,
        from0: n.clone(),
        push: r.multiplyScalar(a),
        side: s.multiplyScalar(c),
        t: 0,
        track: null
      };
    }
    prefetch(e = this.g.story?.current?.run?.toString()) {
      if (!e || this.fetched.has(e)) return;
      this.fetched.add(e);
      let t = vh(e);
      t.length && audio23.prefetchVO(t);
    }
    person(e) {
      let t = this.g;
      if (!e) return null;
      if (e === `Arjun`) return t.ride || !t.player.rig.root.visible ? null : {
        n: null,
        p: t.player.position
      };
      let n = t.player.position;
      for (let r of t.npcs) if (r.name === e && !r.disposed && !r.vehicle && Math.hypot(r.position.x - n.x, r.position.z - n.z) < 9) return {
        n: r,
        p: r.position
      };
      return null;
    }
    head(e) {
      let t = (e.n ? e.n.rig : this.g.player.rig).root.getObjectByName(`Head`);
      return t ? t.getWorldPosition(new N()) : e.p.clone().setY(e.p.y + 1.6);
    }
    direct(e) {
      let t = this.g,
        n = this.cov.who;
      if (!this.inCut || this.skipping || !e || (this.cov.who = e, n && n !== e && (this.cov.prev = n), !this.live || t.camShot !== this.live.shot || !n || n === e || t.time - this.cov.since < 2)) return;
      let r = this.person(e),
        i = this.person(n) ?? (e === `Arjun` ? null : this.person(`Arjun`));
      if (r && i && r.p !== i.p) {
        if (this.cov.single && this.master && ++this.cov.n % 3 == 0) return this.cutTo(this.master.from.clone(), this.master.to.clone(), ``);
        this.single(r, i, e);
      }
    }
    single(e, t, n) {
      let r = this.head(e),
        i = this.head(t),
        a = i.clone().sub(r).setY(0);
      if (a.lengthSq() < 0.04) return !1;
      a.normalize();
      let o = Math.atan2(a.x, a.z),
        s = r.clone().setY(r.y - 0.2),
        c = new N(),
        l = [this.g.player.position, ...[...this.g.npcs].filter(e => !e.disposed && !e.vehicle).map(e => e.position)].filter(n => n !== e.p && n !== t.p && n.distanceToSquared(r) < 100),
        u = (e, t, n) => {
          let r = c.copy(t).sub(e),
            i = Oe.clamp(n.clone().sub(e).dot(r) / r.lengthSq(), 0, 1);
          return e.clone().addScaledVector(r, i).distanceTo(n);
        },
        d = null,
        f = 0,
        p = [],
        m = Math.max(r.y + 0.05, e.p.y + 1.45);
      search: for (let e of [42, -42, 56, -56, 70, -70, 28, -28]) for (let t of [3, 2.6, 3.5]) {
        let n = o + e * Math.PI / 180,
          a = new N(r.x + Math.sin(n) * t, m, r.z + Math.cos(n) * t);
        if (a.distanceTo(i) < 2 || u(a, s, i) < 0.5) {
          p.push(-1);
          continue;
        }
        if (l.some(e => {
          let t = e.clone().setY(e.y + 1.1);
          return a.distanceTo(t) < 1.3 || u(a, s, t) < 0.55 && t.distanceTo(a) < s.distanceTo(a);
        })) {
          p.push(-2);
          continue;
        }
        let c = this.clearness(a, [r]);
        if (p.push(+c.toFixed(2)), c > f + 0.02 && (f = c, d = a), c >= 0.97) break search;
      }
      if (window.__kitCov?.push({
        name: n,
        top: +f.toFixed(2),
        log: p
      }), !d || f < 0.88) return !1;
      this.cutTo(d, s, n), this.live && (this.live.track = e);
      let h = t.n ? t.n.pose : ``;
      return t.n && !t.n.disposed && (h === `idle` || h === `talk`) ? t.n.face(r.x, r.z) : t.n || this.turnPlayer(r), !0;
    }
    cutTo(e, t, n) {
      this.directing = !0;
      try {
        this.shot(e, t);
      } finally {
        this.directing = !1;
      }
      this.cov.single = n;
    }
    turnPlayer(e) {
      let t = this.g.player,
        n = t.position,
        r = Math.atan2(e.x - n.x, e.z - n.z);
      Math.abs(Math.atan2(Math.sin(r - t.heading), Math.cos(r - t.heading))) > 0.45 && t.teleport(n.clone(), r);
    }
    async react(e, t, n) {
      if (await this.until(() => this.skipping || this.cov.line !== t, n * 0.55).catch(() => {}), this.skipping || this.aborted || this.cov.line !== t || !this.live || this.g.camShot !== this.live.shot || this.g.time - this.cov.since < 2.4) return;
      let r = this.person(e);
      if (!r) return;
      let i = e !== `Arjun` && this.person(`Arjun`) ? `Arjun` : this.cov.prev && this.cov.prev !== e && this.person(this.cov.prev) ? this.cov.prev : ``,
        a = i ? this.person(i) : null;
      a && (this.cov.single === e ? !this.single(a, r, i) && this.master && this.cutTo(this.master.from.clone(), this.master.to.clone(), ``) : this.single(r, a, e));
    }
    cover(e) {
      let t = this.person(e),
        n = this.person(this.cov.who === e ? this.cov.prev : this.cov.who);
      t && n && t.p !== n.p && this.single(t, n, e) && (this.cov.prev = this.cov.who, this.cov.who = e);
    }
    act(e) {
      let t = this.g,
        n = this.talker;
      if (n && n.n && !n.n.disposed && n.n.pose === (n.was === `chair` ? `sittalk` : `talk`) && (n.n.pose = n.was), n && !n.n && !t.player.loco && (t.player.loco = !0), this.talker = null, !this.inCut || !e) return;
      if (e === `Arjun`) {
        if (t.ride || !t.player.rig.root.visible || !t.player.loco) return;
        t.player.loco = !1, t.player.rig.anim = `talk`, this.talker = {
          n: null,
          was: ``
        };
        return;
      }
      let r = this.person(e)?.n;
      if (!r) return;
      let i = r;
      i.mode === `idle` && i.pose === `idle` && (this.talker = {
        n: r,
        was: i.pose
      }, i.pose = `talk`);
    }
    pushOut(e, t = 0.8) {
      let n = [this.g.player.position, ...[...this.g.npcs].filter(e => !e.disposed && !e.vehicle).map(e => e.position)];
      for (let r of n) {
        if (e.y > r.y + 2.3 || e.y < r.y - 0.2) continue;
        let n = e.x - r.x,
          i = e.z - r.z,
          a = Math.hypot(n, i);
        if (a < t) {
          let o = a < 0.001 ? 0 : t / a;
          e.x = a < 0.001 ? r.x + t : r.x + n * o, e.z = a < 0.001 ? r.z : r.z + i * o;
        }
      }
      return e;
    }
    clearness(e, t) {
      let n = this.g.phys,
        r = (e, t, r, i) => Math.min(n.rayStatic(e, t, r), occluders(e, t, r, i));
      for (let t of this.g.vehicles) {
        let n = t.model.half,
          r = e.x - t.position.x,
          i = e.z - t.position.z,
          a = Math.cos(t.heading),
          o = Math.sin(t.heading);
        if (Math.abs(r * a - i * o) < n.x + 0.7 && Math.abs(r * o + i * a) < n.z + 0.7 && e.y < t.position.y + n.y * 2 + 0.6) return 0.1;
      }
      let i = 1;
      for (let n of t) for (let t of [0, -0.45]) {
        let a = new N(n.x, n.y + t, n.z).clone().sub(e),
          o = a.length();
        if (o < 0.6) {
          i = Math.min(i, 0.2);
          continue;
        }
        let s = r(e, a.normalize(), o - 0.15, n);
        i = Math.min(i, s / (o - 0.15));
      }
      for (let [t, n] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        let a = r(e, {
          x: t,
          y: 0,
          z: n
        }, 0.6);
        a < 0.6 && (i = Math.min(i, 0.6 * (a / 0.6) ** 0.5));
      }
      let a = new N();
      t.forEach(e => a.add(e)), a.multiplyScalar(1 / t.length);
      let o = a.clone().sub(e),
        s = o.length();
      if (s > 0.6) {
        let t = Math.atan2(o.x, o.z),
          n = Math.asin(Oe.clamp(o.y / s, -1, 1)),
          a = 0,
          c = 0;
        for (let i of [-0.43, -0.21, 0, 0.21, 0.43]) for (let o of [-0.25, 0, 0.25]) {
          let l = t + i,
            u = n + o,
            d = Math.cos(u),
            f = r(e, {
              x: Math.sin(l) * d,
              y: Math.sin(u),
              z: Math.cos(l) * d
            }, s);
          c++, f < s * 0.8 && a++;
        }
        i = Math.min(i, 1 - Math.max(0, a / c - 0.13) * 3);
        let l = 0,
          u = 0;
        for (let r = -4; r <= 4; r++) for (let i of [-0.2, 0, 0.2]) {
          let a = t + r * 0.15,
            o = n + i,
            c = Math.cos(o);
          u++, occluders(e, {
            x: Math.sin(a) * c,
            y: Math.sin(o),
            z: Math.cos(a) * c
          }, s + 0.5) < s + 0.5 && l++;
        }
        i = Math.min(i, 1 - l / u * 0.9);
      }
      let c = 0;
      for (let t = 0; t < 8; t++) {
        let n = t / 8 * Math.PI * 2;
        r(e, {
          x: Math.sin(n),
          y: 0,
          z: Math.cos(n)
        }, 2) < 2 && c++;
      }
      return c && (i = Math.min(i, 0.96 - 0.01 * c)), r(e, {
        x: 0,
        y: 1,
        z: 0
      }, 0.8) < 0.8 && (i = Math.min(i, 0.8)), n.groundY(e.x, e.y, e.z) > e.y - 0.8 && (i = Math.min(i, 0.5)), i >= 0.85 && (i = Math.min(i, this.meshClear(e, t))), i;
    }
    rc = new ee();
    meshClear(e, t) {
      let n = this.rc,
        r = this.g.r.scene,
        i = this.g.player.rig.root,
        a = e => {
          for (; e; e = e.parent) if (!e.visible || e === i) return !1;
          return !0;
        },
        o = (t, i) => {
          n.set(e, t), n.near = 0.2, n.far = i;
          let o = [];
          try {
            o = n.intersectObject(r, !0);
          } catch {
            return i;
          }
          let s = o.find(e => {
            let t = e.object,
              n = Array.isArray(t.material) ? t.material[0] : t.material;
            return !(!t.isMesh || t.isSkinnedMesh || !a(t) || n && (n.blending !== 1 || n.transparent && !n.depthWrite));
          });
          return s ? s.distance : i;
        },
        s = 1,
        c = new N();
      for (let n of t) {
        c.add(n);
        let t = n.clone().sub(e),
          r = t.length();
        if (r < 1.2) continue;
        let i = o(t.multiplyScalar(1 / r), r - 0.6);
        i < r - 0.6 && (s = Math.min(s, i / r * 0.6));
      }
      c.multiplyScalar(1 / t.length).sub(e);
      let l = c.length();
      if (s > 0.6 && l > 1.5) {
        let n = Math.atan2(c.x, c.z),
          r = Math.asin(Oe.clamp(c.y / l, -1, 1)),
          i = Math.cos(r),
          a = 0;
        for (let e of [-0.32, -0.16, 0, 0.16, 0.32]) o(new N(Math.sin(n + e) * i, Math.sin(r), Math.cos(n + e) * i), l * 0.6) < l * 0.6 && a++;
        if (a >= 2 && (s = Math.min(s, 0.85 - 0.08 * a)), t.length > 1) {
          let t = c.clone().setY(c.y - 0.45),
            n = t.length();
          t.multiplyScalar(1 / n), o(t, n * 0.98) < n * 0.98 ? s = Math.min(s, 0.7) : occluders(e, t, n + 1.6) < n + 1.6 && (s = Math.min(s, 0.75));
        }
      }
      return s;
    }
    best(e, t, n) {
      let r = e[0],
        i = -1;
      for (let t of e) {
        let e = this.clearness(t, n);
        if (e >= 0.97) {
          r = t, i = e;
          break;
        }
        e > i && (i = e, r = t);
      }
      this.shot(r, t);
    }
    two(e, t, n = 1) {
      this.over(e, t, n, 1.55, !1, !0);
    }
    over(e, t, n = 1, r = 1.55, i = !1, a = !1) {
      let o = performance.now(),
        s = t.clone().sub(e).setY(0).normalize(),
        c = new N(-s.z, 0, s.x),
        l = e.clone().setY(e.y + 1.6),
        u = t.clone().setY(t.y + r),
        d = l.clone().add(u).multiplyScalar(0.5),
        f = (e, t, n, r, i) => e.clone().addScaledVector(s, t).addScaledVector(c, r * n).setY(e.y + i),
        p = [f(e, -1.8, n, 0.75, 1.75), f(e, -1.8, -n, 0.75, 1.75), f(t, 1.8, n, 0.75, 1.75), f(t, 1.8, -n, 0.75, 1.75), d.clone().addScaledVector(c, 3.8 * n).setY(e.y + 1.7), d.clone().addScaledVector(c, -3.8 * n).setY(e.y + 1.7), f(e, -3.2, n, 1.6, 3.4), f(e, -3.2, -n, 1.6, 3.4)],
        m = a ? [4, 5, 6, 7, 0, 1, 2, 3] : i ? [6, 7, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6, 7],
        h = e => e < 2 ? u : e < 4 ? l : d,
        g = 0,
        _ = -1;
      for (let e of m) {
        let t = this.clearness(p[e], [l, u]);
        if (t >= 0.97) {
          g = e, _ = t;
          break;
        }
        t > _ && (_ = t, g = e);
      }
      let v = p[g],
        y = h(g);
      if (_ < 0.9) for (let [t, n] of [[3.2, 1.8], [4.6, 2.2], [6, 3], [4.6, 3.6]]) for (let r = 0; r < 12; r++) {
        let i = r / 12 * Math.PI * 2,
          a = d.clone().add(new N(Math.sin(i) * t, 0, Math.cos(i) * t)).setY(e.y + n),
          o = this.clearness(a, [l, u]);
        o > _ + 0.02 && (_ = o, v = a, y = d);
      }
      if (this.lastQ = _, _ < 0.5) {
        this.g.camShot = null, this.g.cam.yaw = Math.atan2(s.x, s.z) + Math.PI, this.g.cam.snap(), this.markCut();
        return;
      }
      this.shot(v, y.clone());
      let b = performance.now() - o;
      b > 40 && console.warn(`[kit] over() took ${b.toFixed(0)} ms (q ${_.toFixed(2)})`);
    }
    close(e, t = 2.7) {
      let n = e.position,
        r = n.clone().setY(n.y + 1.5),
        i = n.clone().setY(n.y + 1.3),
        a = [20, -20, 50, -50, 80, -80, 115, -115].map(e => {
          let r = this.g.player.position.clone().sub(n).setY(0).normalize(),
            i = Math.atan2(r.x, r.z) + e * Math.PI / 180;
          return new N(n.x + Math.sin(i) * t, n.y + 1.65, n.z + Math.cos(i) * t);
        });
      this.best(a, i, [r]);
    }
    face(e, t = 1.75) {
      if (e.vehicle || e.disposed || this.g.ride) return;
      let n = this.g.player,
        r = n.position,
        i = e.position,
        a = i.x - r.x,
        o = i.z - r.z,
        s = Math.hypot(a, o),
        c = (e, t) => [...this.g.vehicles].some(n => {
          let r = n.model.half,
            i = e - n.position.x,
            a = t - n.position.z,
            o = Math.cos(n.heading),
            s = Math.sin(n.heading);
          return Math.abs(i * o - a * s) < r.x + 1 && Math.abs(i * s + a * o) < r.z + 1;
        }),
        l = (() => {
          let e = this.clear(i.x, i.z);
          return Math.hypot(e.x - i.x, e.z - i.z) > 0.01;
        })(),
        u = (e, t) => !c(e, t),
        d = (e, t) => {
          let n = new N(r.x, r.y + 1.1, r.z),
            i = new N(e - r.x, 0, t - r.z),
            a = i.length();
          return a < 0.3 || (i.multiplyScalar(1 / a), occluders(n, i, a) >= a - 0.3);
        };
      if (s < 1.2 || s > 3 || l || !u(i.x, i.z) || !d(i.x, i.z)) {
        s < 0.05 && (a = Math.sin(n.heading), o = Math.cos(n.heading), s = 1);
        let c = Math.atan2(a, o),
          l = this.clear(r.x + a / s * t, r.z + o / s * t);
        for (let e of [0, 1, -1, 2, -2, 3]) {
          let n = c + e * Math.PI / 3,
            i = this.clear(r.x + Math.sin(n) * t, r.z + Math.cos(n) * t);
          if (Math.abs(Math.hypot(i.x - r.x, i.z - r.z) - t) < 0.6 && u(i.x, i.z) && d(i.x, i.z)) {
            l = i;
            break;
          }
        }
        e.walker.teleport(new N(l.x, Math.max(i.y, 0.15), l.z), Math.atan2(r.x - l.x, r.z - l.z)), a = l.x - r.x, o = l.z - r.z;
      }
      e.face(r.x, r.z), n.teleport(r.clone(), Math.atan2(a, o));
    }
    async establish(e, t = 2.6, n) {
      if (this.skipping) return;
      let r = e.clone().setY(e.y + 1.3),
        i = n ?? this.g.player.heading + Math.PI,
        a = null,
        o = -1;
      search: for (let [t, n] of [[13, 4.5], [10, 3.5], [17, 7]]) for (let s = 0; s < 8; s++) {
        let c = i + (s % 2 ? 1 : -1) * Math.ceil(s / 2) * (Math.PI / 4.5),
          l = new N(e.x + Math.sin(c) * t, e.y + n, e.z + Math.cos(c) * t),
          u = this.clearness(l, [r]);
        if (u > o + 0.02 && (o = u, a = l), u >= 0.97) break search;
      }
      !a || o < 0.7 || (this.shot(a, r, a.clone().lerp(r, 0.14), 48), await this.ready(), await this.wait(t));
    }
    wide(e, t, n, r = 2.2, i) {
      let a = n * Math.PI / 180,
        o = new N(e.x, r, e.z),
        s = new N(Math.sin(a), 0, Math.cos(a)),
        c = this.g.phys.rayStatic(o, s, t),
        l = o.clone().addScaledVector(s, Math.max(1.5, Math.min(t, c - 0.4))),
        u = e.clone().setY(e.y + 1.3);
      this.shot(l, u, i ? o.clone().addScaledVector(s, Math.max(1.5, Math.min(t, c - 0.4) * i)).setY(r * 0.9) : void 0);
    }
    hour(e) {
      this.g.q.has(`hour`) || (this.g.weather.fixedHour = e);
    }
    rain(e) {
      this.g.weather.targetRain = e;
    }
    music(e) {
      audio23.music(e);
    }
    sfx(e, t) {
      audio23.play(e, t ? {
        pos: t
      } : void 0);
    }
    check() {
      if (this.aborted) throw new ah();
    }
    end() {
      this.aborted = !0;
      for (let e of this.cleanup.reverse()) try {
        e();
      } catch {}
      this.cleanup = [], this.failChecks = [], this.g.hud.timer(null), this.objective(null);
    }
  };
function Ch(e = {}) {
  let t = e.landmark ? map13.landmarks.find(t => t.kind === e.landmark) : e.place ? map10[e.place] : void 0;
  return {
    x: t?.x ?? e.x ?? 0,
    z: t?.z ?? e.z ?? 0,
    ry: t?.ry ?? 0
  };
}
var wh = e => {
  let t = Ch(e.at);
  return new rig3(e.cam, new N(t.x, 0, t.z), e.dur, t.ry);
};
function Th(e, t) {
  return wh(e).pose(Math.min(Math.max(t, 0), e.dur), 0);
}
function Eh(e, t, n) {
  let r = e.g,
    i = wh(t);
  n && (i.target = n);
  let a = {
      pos: new N(),
      look: new N(),
      fov: 50,
      roll: 0,
      focus: null
    },
    o = 0,
    s = t.clear ?? !!n;
  i.pose(0, 0, a), s && jh(r, a), kh(e, a);
  let c = {
    from: a.pos.clone(),
    to: a.look.clone(),
    t: 0
  };
  r.camShot = c, e.markCut();
  let l = r.r.camera,
    u = () => {
      Math.abs(l.fov - a.fov) > 0.01 && (l.fov = a.fov, l.updateProjectionMatrix());
    };
  u();
  let d = !0,
    f = r.traffic,
    p = 0,
    m = new N(1e9, 0, 0),
    h = () => {
      let e = a.pos.y - Math.max(0, r.phys.groundY(a.pos.x, a.pos.y + 1, a.pos.z) || 0) < 5;
      e && a.pos.distanceTo(m) < 3 || (p && (f.unblock(p), p = 0, m.set(1e9, 0, 0)), e && (p = f.block(a.pos.x, a.pos.z, 2.6), m.copy(a.pos)));
    };
  h(), e.onEnd(() => {
    p &&= (f.unblock(p), 0);
  }), e.every(e => {
    !d || r.camShot !== c ? (d && p && (f.unblock(p), p = 0), d = !1) : (o += e, i.pose(Math.min(o, t.dur), e, a), h(), s && jh(r, a), c.from.copy(a.pos), c.to.copy(a.look), c.t = 0, u());
  });
  let g = e.wait(t.dur).then(() => void 0);
  return g.catch(() => {}), g;
}
var Dh = new Set(),
  Oh = !1;
function kh(e, t, n) {
  let r = e.g;
  for (let e of Dh) e.model.root.visible = !0;
  Dh.clear(), Oh || (Oh = !0, e.onEnd(() => {
    Oh = !1;
    for (let e of Dh) e.model.root.visible = !0;
    Dh.clear();
  }));
  let i = t.look.x - t.pos.x,
    a = t.look.z - t.pos.z,
    o = Math.hypot(i, a) || 1,
    s = t.pos.distanceTo(t.look),
    c = r.traffic,
    l = (e, n) => {
      let r = e.x - t.pos.x,
        s = e.z - t.pos.z,
        c = Math.hypot(r, s);
      return c < n && (c < 2.5 || (r * i + s * a) / (c * o) > 0.35);
    };
  for (let e of [...c.cars]) r.ride !== e.v && e.v !== n && l(e.v.position, Math.min(8, s * 0.6)) && c.remove(e);
  for (let e of r.vehicles) e !== r.ride && e !== n && e.model.root.visible && l(e.position, Math.min(6, s * 0.5)) && (e.model.root.visible = !1, Dh.add(e));
}
var Ah = new N();
function jh(e, t) {
  let n = Ah.copy(t.pos).sub(t.look),
    r = n.length();
  if (r < 0.5) return;
  n.multiplyScalar(1 / r);
  let i = e.phys.rayStatic(t.look, n, r);
  i > 0.05 && i < r && t.pos.copy(t.look).addScaledVector(n, Math.max(0.5, i - 0.6));
}
function Mh(e, t, n) {
  let r = e.player;
  if (Math.hypot(r.position.x - t, r.position.z - n) < 20) return;
  let i = e.phys.groundY(t, 3, n);
  r.teleport(new N(t, Number.isFinite(i) ? Math.max(i, 0) + 0.15 : 0.15, n)), e.traffic.warm = !0;
}
function Nh(e, t, n, r) {
  let i = e.traffic;
  for (let a of [...i.cars]) Math.hypot(a.v.position.x - t, a.v.position.z - n) < r && e.ride !== a.v && i.remove(a);
}
async function Ph(e, t, n = 3, r) {
  let i = e.g;
  for (let [a, o] of t.entries()) {
    i.camShot = {
      from: o.pos.clone(),
      to: o.look.clone(),
      t: 0
    }, i.r.camera.fov = o.fov, i.r.camera.updateProjectionMatrix(), i.snapStreams();
    let s = 0,
      c = performance.now();
    await e.until(() => ++s <= n ? !1 : !art3.nearPending(40) || performance.now() - c > 300), r?.(a + 1, t.length);
  }
}
function Fh(e, t = 2) {
  let n = e;
  for (let e = 0; e < t; e++) {
    let e = [n[0]];
    for (let t = 0; t < n.length - 1; t++) {
      let [r, i] = n[t],
        [a, o] = n[t + 1];
      e.push([r * 0.75 + a * 0.25, i * 0.75 + o * 0.25], [r * 0.25 + a * 0.75, i * 0.25 + o * 0.75]);
    }
    e.push(n[n.length - 1]), n = e;
  }
  return n;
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
    alive = !0;
    wheelbase;
    spin = 0;
    pitch = 0;
    gen = 0;
    constructor(e, t = 3, n = 6, r) {
      this.k = e;
      let i = e.g;
      this.model = vehicles3(`bus`, t), i.r.scene.add(this.model.root);
      let a = this.model,
        o = a.root,
        s = a.wheels.map(e => e.pivot.position.z);
      this.wheelbase = Math.max(3, Math.max(...s) - Math.min(...s));
      let c = this;
      this.shim = {
        model: a,
        driver: null,
        get position() {
          return o.position;
        },
        get quaternion() {
          return o.quaternion;
        },
        get heading() {
          return o.rotation.y;
        },
        get speed() {
          return c.v;
        },
        forward: e => e.set(Math.sin(o.rotation.y), 0, Math.cos(o.rotation.y))
      }, i.traffic.extra.push(this.shim);
      let l = new N(0, -50, 0);
      this.driver = new npc16(i, cast3(t * 31 + 5), l.clone(), 0), this.driver.name = `Bus driver`, this.driver.enterVehicle(this.shim, 0);
      let u = a.seats.length,
        d = Array.from({
          length: Math.max(0, u - 1)
        }, (e, t) => t + 1),
        f = [...d.filter(e => e % 2), ...d.filter(e => !(e % 2))];
      if (r) {
        let e = f.splice(Math.min(1, f.length - 1), 1)[0] ?? 1;
        r.enterVehicle(this.shim, e), this.riders.push(r);
      }
      for (let e = 0; e < Math.min(n, f.length); e++) {
        let n = new npc16(i, cast2(t * 97 + 13 + e), l.clone(), 0);
        n.enterVehicle(this.shim, f[e]), this.riders.push(n);
      }
      let p = a.half;
      this.body = i.phys.world.createRigidBody(vehicle4.RigidBodyDesc.kinematicPositionBased().setTranslation(0, -50, 0)), i.phys.world.createCollider(vehicle4.ColliderDesc.cuboid(p.x, p.y * 0.8, p.z).setTranslation(0, p.y, 0).setCollisionGroups(vehicle3(vehicle5.VEHICLE, vehicle5.VEHICLE | vehicle5.PED | vehicle5.PLAYER)), this.body), e.onEnd(() => this.dispose());
    }
    setPath(e, t = 0, n = 0) {
      this.path = e, this.cum = [0];
      for (let t = 1; t < e.length; t++) this.cum.push(this.cum[t - 1] + Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]));
      this.s = t, this.v = n, this.pose(0, !0);
    }
    get length() {
      return this.cum[this.cum.length - 1];
    }
    at(e, t = new be()) {
      let n = this.cum,
        r = this.path;
      e = Math.min(Math.max(e, 0), n[n.length - 1]);
      let i = 0;
      for (; i < n.length - 2 && n[i + 1] < e;) i++;
      let a = n[i + 1] - n[i] || 1,
        o = (e - n[i]) / a;
      return t.set(r[i][0] + (r[i + 1][0] - r[i][0]) * o, r[i][1] + (r[i + 1][1] - r[i][1]) * o);
    }
    pose(e, t = !1) {
      let n = this.model,
        r = this.at(this.s - this.wheelbase / 2, Lh),
        i = this.at(this.s + this.wheelbase / 2, Rh),
        a = Math.atan2(i.x - r.x, i.y - r.y);
      i.distanceTo(r) < 0.5 && (a = this.heading);
      let o = a - this.heading;
      o = Math.atan2(Math.sin(o), Math.cos(o));
      let s = this.heading;
      this.heading = t ? a : this.heading + o * Math.min(1, e * 8);
      let c = this.at(this.s, zh);
      n.root.position.set(c.x, 0, c.y), n.root.rotation.set(0, this.heading, 0), this.spin += this.v * e / (n.wheels[0]?.radius ?? 0.5);
      let l = e > 0 ? Math.atan2(Math.sin(this.heading - s), Math.cos(this.heading - s)) / e : 0,
        u = Oe.clamp(Math.atan(l * this.wheelbase / Math.max(this.v, 0.5)), -0.5, 0.5);
      for (let e of n.wheels) e.node.rotation.x = this.spin, e.front && (e.pivot.rotation.y = u);
      this.body.setNextKinematicTranslation({
        x: c.x,
        y: 0,
        z: c.y
      }), this.body.setNextKinematicRotation({
        x: 0,
        y: Math.sin(this.heading / 2),
        z: 0,
        w: Math.cos(this.heading / 2)
      });
    }
    drive(e = {}) {
      let t = this.k,
        n = t.g,
        r = e.cruise ?? 8,
        i = Math.min(e.stopAt ?? this.length, this.length),
        a = e.accel ?? 0.9,
        o = e.brake ?? 1.15,
        s = !1,
        c = 0,
        l = ++this.gen;
      return new Promise(e => {
        t.every(t => {
          if (s || !this.alive) return;
          if (l !== this.gen) {
            s = !0;
            return;
          }
          let u = i - this.s,
            d = Math.min(r, Math.sqrt(Math.max(0, 2 * o * u))),
            f = d,
            p = Bh.set(Math.sin(this.heading), 0, Math.cos(this.heading)),
            position4 = this.model.root.position,
            half4 = this.model.half;
          for (let e of n.vehicles) {
            let t = e.position.x - position4.x,
              n = e.position.z - position4.z,
              r = t * p.x + n * p.z,
              i = Math.abs(t * p.z - n * p.x);
            if (r < 0 || r > 30 || i > half4.x + e.model.half.x + 0.3) continue;
            let a = r - half4.z - e.model.half.z - 2.5;
            d = Math.min(d, Math.max(0, a) * 0.7);
          }
          c = d < 0.3 && f > 1 ? c + t : 0, c > 6 && (d = f);
          let g = d - this.v;
          this.v += Oe.clamp(g, -o * 2.2 * t, a * t), (u < 0.04 || u < 0.6 && this.v < 0.12) && (this.v = 0, this.s = i), this.s += this.v * t;
          let _ = -g / Math.max(t, 0.001);
          this.pitch += (Oe.clamp(_ * 0.004, -0.01, 0.014) - this.pitch) * Math.min(1, t * 4), this.model.body.rotation.x = this.pitch, this.pose(t), this.v === 0 && this.s >= i - 1e-6 && (s = !0, e());
        });
      });
    }
    jump(e) {
      this.gen++, this.s = Math.min(Math.max(e, 0), this.length), this.v = 0, this.pose(0, !0), this.model.body.rotation.x = 0;
    }
    door(e = 1.6) {
      let t = this.model,
        n = this.heading,
        r = Math.cos(n),
        i = Math.sin(n),
        a = t.half.x + 0.35,
        o = t.half.z - 2.1,
        s = t.root.position,
        c = e => new N(s.x + e * r + o * i, 0.15, s.z - e * i + o * r);
      return {
        step: c(a),
        kerb: c(a + e)
      };
    }
    alight(e) {
      let t = this.riders.indexOf(e);
      t >= 0 && this.riders.splice(t, 1), e.leaveVehicle(), e.walker.teleport(this.door().step, this.heading + Math.PI / 2);
    }
    dispose() {
      if (!this.alive) return;
      this.alive = !1;
      let e = this.k.g.traffic.extra,
        t = e.indexOf(this.shim);
      t >= 0 && e.splice(t, 1);
      for (let e of [this.driver, ...this.riders]) e.dispose();
      this.riders = [], this.model.root.removeFromParent();
      try {
        this.k.g.phys.world.removeRigidBody(this.body);
      } catch {}
    }
  },
  Lh = new be(),
  Rh = new be(),
  zh = new be(),
  Bh = new N();
function Vh(e, t, n = 340, r = 110) {
  let i = new Map(map5.nodes.map(e => [e.id, e])),
    a = new Map();
  for (let e of map5.edges) i.has(e.a) && i.has(e.b) && ((a.get(e.a) ?? a.set(e.a, []).get(e.a)).push({
    e,
    to: e.b,
    fwd: !0
  }), (a.get(e.b) ?? a.set(e.b, []).get(e.b)).push({
    e,
    to: e.a,
    fwd: !1
  }));
  let o = null;
  for (let t of map5.edges) {
    let n = i.get(t.a),
      r = i.get(t.b);
    if (!n || !r || t.rank > 2) continue;
    let a = r.x - n.x,
      s = r.z - n.z,
      c = a * a + s * s || 1,
      l = Oe.clamp(((e.x - n.x) * a + (e.z - n.z) * s) / c, 0, 1),
      u = Math.hypot(n.x + a * l - e.x, n.z + s * l - e.z) + t.rank * 4;
    (!o || u < o.d) && (o = {
      e: t,
      t: l,
      d: u
    });
  }
  if (!o) return null;
  let s = o.e,
    c = i.get(s.a),
    l = i.get(s.b),
    u = c.x + (l.x - c.x) * o.t,
    d = c.z + (l.z - c.z) * o.t,
    [f, p] = (l.z - c.z) * (e.x - u) - (l.x - c.x) * (e.z - d) > 0 ? [c, l] : [l, c],
    m = (e, t, n, r) => {
      let o = [],
        s = e,
        c = t,
        l = 0;
      for (let e = 0; e < 200 && l < n; e++) {
        let e = c.x - s.x,
          t = c.z - s.z,
          n = Math.hypot(e, t) || 1,
          u = null;
        for (let o of a.get(c.id) ?? []) {
          if (o.to === s.id) continue;
          let a = i.get(o.to),
            l = a.x - c.x,
            d = a.z - c.z,
            f = Math.hypot(l, d) || 1,
            p = (e * l + t * d) / (n * f),
            m = p - Math.max(0, o.e.rank - r) * 0.35;
          p > 0.5 && (!u || m > u.score) && (u = {
            to: o.to,
            score: m
          });
        }
        if (!u) break;
        let d = i.get(u.to);
        l += Math.hypot(d.x - c.x, d.z - c.z), o.push([d.x, d.z]), s = c, c = d;
      }
      return o;
    },
    h = m(p, f, n, s.rank).reverse(),
    g = m(f, p, r, s.rank),
    _ = [...h, [f.x, f.z], [u, d], [p.x, p.z], ...g],
    v = [0];
  for (let e = 1; e < _.length; e++) v.push(v[e - 1] + Math.hypot(_[e][0] - _[e - 1][0], _[e][1] - _[e - 1][1]));
  let y = v[h.length + 1],
    b = s.width / 2,
    x = Math.min(b - t - 0.5, Math.max(2.2, b / 2)),
    S = Math.max(x, b - t - 0.45),
    C = e => {
      let t = Oe.clamp(1 - Math.abs(e - y) / 45, 0, 1);
      return x + (S - x) * t * t * (3 - 2 * t);
    },
    w = _.map((e, t) => {
      let n = _[Math.max(0, t - 1)],
        r = _[Math.min(_.length - 1, t + 1)],
        i = r[0] - n[0],
        a = r[1] - n[1],
        o = Math.hypot(i, a) || 1,
        s = C(v[t]);
      return [e[0] + a / o * s, e[1] - i / o * s];
    }),
    T = Fh(w),
    ee = w[h.length + 1],
    E = 0,
    te = 1 / 0,
    D = 0;
  for (let e = 0; e < T.length - 1; e++) {
    let [t, n] = T[e],
      [r, i] = T[e + 1],
      a = r - t,
      o = i - n,
      s = Math.hypot(a, o) || 1e-6,
      c = Oe.clamp(((ee[0] - t) * a + (ee[1] - n) * o) / (s * s), 0, 1),
      l = Math.hypot(t + a * c - ee[0], n + o * c - ee[1]);
    l < te && (te = l, E = D + c * s), D += s;
  }
  return {
    path: T,
    stopS: E,
    road: s.name,
    width: s.width,
    rank: s.rank
  };
}
function Hh(e, t, n, r = 6) {
  let i = [0];
  for (let e = 1; e < t.length; e++) i.push(i[e - 1] + Math.hypot(t[e][0] - t[e - 1][0], t[e][1] - t[e - 1][1]));
  let a = i[i.length - 1],
    o = e => {
      e = Math.min(Math.max(e, 0), a);
      let n = 0;
      for (; n < i.length - 2 && i[n + 1] < e;) n++;
      let r = i[n + 1] - i[n] || 1,
        o = (e - i[n]) / r;
      return [t[n][0] + (t[n + 1][0] - t[n][0]) * o, t[n][1] + (t[n + 1][1] - t[n][1]) * o];
    },
    s = [],
    c = [],
    l = (e, t) => {
      let n = e[e.length - 1];
      n && t - n[1] <= 1.01 ? n[1] = t : e.push([t, t]);
    };
  for (let t = 0; t <= a; t += 1) {
    let [i, a] = o(t - r / 2),
      [u, d] = o(t + r / 2),
      [f, p] = o(t),
      m = Math.atan2(u - i, d - a),
      h = Math.cos(m),
      g = Math.sin(m),
      _ = !1,
      v = !1;
    for (let [t, r] of [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 0.5], [-1, 0.5], [1, -0.5], [-1, -0.5]]) {
      let i = f + t * n.x * h + r * n.z * g,
        a = p - t * n.x * g + r * n.z * h;
      e.phys.groundY(i, 3.2, a) > 0.4 ? _ = !0 : occluders3(i, a, 0) && (v = !0);
    }
    _ ? l(s, t) : v && l(c, t);
  }
  return {
    bad: s,
    soft: c,
    length: a
  };
}
var Uh = 1 / 60;
function Wh(e) {
  let t = e.g,
    n = Math.random,
    r = !0,
    a = 0;
  Math.random = npc22(6592), t.traffic.calm = !0, npc24.calm = !0;
  let o = t.r.autoQuality;
  t.r.autoQuality = !1, t.lockstep = e => e < 0 ? +(a >= Uh * 0.75) : (a = Math.min(a + e, Uh * 3), a < Uh * 0.75 ? 0 : (a -= Uh, Uh));
  let s = () => {
    r && (r = !1, Math.random = n, t.traffic.calm = !1, npc24.calm = !1, t.lockstep = null, t.r.autoQuality = o);
  };
  return e.onEnd(s), {
    cut(n) {
      if (!r || e.skipping) return;
      t.camShot && (t.r.camera.position.copy(t.camShot.from), t.r.camera.lookAt(t.camShot.to), t.r.camera.updateMatrixWorld());
      let o = t;
      o.parkTimer = 0, o.streamParking(0), Math.random = npc22(6592 + n * 7919), t.traffic.calmReset(), Math.random = npc22(10833 + n * 104729), t.crowd.calmReset(), Math.random = npc22(15229 + n * 1299709), a = 0;
      let position5 = t.r.camera.position,
        playerPos2 = t.playerPos,
        l = e => Math.round(e * 10) / 10;
      (window.__calmLog ??= []).push({
        seed: n,
        cars: t.traffic.cars.length,
        vehicles: t.vehicles.size,
        npcs: t.npcs.size,
        far: t.crowd.far.length,
        cam: [l(position5.x), l(position5.z)],
        player: [l(playerPos2.x), l(playerPos2.z)],
        lamps: l(t.r.lamps),
        tier: quality3.tier
      });
    },
    end: s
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
function Yh(e, t = 2.2) {
  Jh();
  let n = hud9(`div`, `op-card`, `<img src="./brand/namma-benglooru-en-dark-nobg.svg" alt="Namma Benglooru" decoding="async" draggable="false"><p>Chapter 1 · <b>Koramangala</b></p><i></i>`);
  document.body.append(n);
  let r = performance.now(),
    i = !1,
    a = setTimeout(() => {
      if (i) return;
      analytics3(`slow_title_card`);
      let e = hud9(`div`, `op-slow`, `<p>Still loading. Slow laptop? Close other tabs, or check that graphics acceleration is on.</p><button type="button">Reload</button>`),
        t = e.querySelector(`button`);
      t.addEventListener(`click`, () => location.reload()), n.append(e), document.exitPointerLock?.(), t.focus({
        preventScroll: !0
      });
    }, 2e4),
    o = () => {
      i || (i = !0, clearTimeout(a), n.classList.add(`out`), setTimeout(() => n.remove(), 950));
    };
  e.onEnd(() => {
    i = !0, clearTimeout(a), n.remove();
  });
  let s = n.querySelector(`i`);
  return {
    async held() {
      let n = t - (performance.now() - r) / 1e3;
      n > 0 && (await e.wait(n));
    },
    lift: o,
    progress(e) {
      s.classList.add(`fill`), s.style.setProperty(`--p`, String(Math.min(1, e)));
    }
  };
}
function Xh(e, t, n, r = 4.2) {
  if (e.skipping) return;
  Jh();
  let i = hud9(`div`, `op-cap`, `<small>${hud4(t)}</small><b>${hud4(n)}</b>`);
  Eo().append(i);
  let a = setTimeout(() => {
    i.classList.add(`out`), setTimeout(() => i.remove(), 700);
  }, r * 1e3);
  e.onEnd(() => {
    clearTimeout(a), i.remove();
  });
}
var Zh = (e, t, n, r = `in`, i = ``) => `<div class="ph-b ${r}">${r === `in` ? `<b style="color:${i}">${hud4(e)}</b>` : ``}<p>${hud4(captions(t))}</p><time>${n}</time></div>`,
  Qh = [[`Amma`, `Kanda, bus hattidya? Bag-alli mele zip-alli chapathi ide. Auto-davrige jaasti duddu kodbeda, gottaytha?`], [`Appa`, `Saroja, phone kodu... Arjun, kelu. Yaarindanu loan thagobeda. Press vishya naanu nodkothini.`], [`Amma`, `Ayyo, avru heege. Jopaana kanda. Reach aadmele call maadu!`]];
async function $h(e) {
  if (e.skipping) return;
  Jh();
  let t = Qh.reduce((e, [, t]) => e + t.length, 0),
    n = Math.round(t * 0.068),
    r = Array.from({
      length: 26
    }, (e, t) => `<i style="height:${Math.round(22 + 70 * Math.abs(Math.sin(t * 1.7) * Math.cos(t * 0.6)))}%"></i>`).join(``),
    i = hud9(`div`, `ph is-in op-phone`, `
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
  Eo().append(i);
  let a = i.querySelector(`.ph-chat`),
    o = e => {
      let t = hud9(`div`, ``, e).firstElementChild;
      return a.append(t), t;
    },
    s = !1,
    c = () => {
      s || (s = !0, i.classList.add(`is-out`), setTimeout(() => i.remove(), 460));
    };
  e.onEnd(c), e.sfx(`callBeep`), await e.wait(1.3);
  let l = o(`<div class="ph-b in ph-typing"><i></i><i></i><i></i></div>`);
  await e.wait(1.1), l.remove();
  let u = o(`<div class="ph-b in ph-vn"><b style="color:#ffb347">Amma</b><div class="vn"><span class="pl"></span><span class="wv">${r}</span><em>0:${String(n).padStart(2, `0`)}</em></div><time>06:32</time></div>`),
    d = [...u.querySelectorAll(`.wv i`)],
    f = e => d.forEach((t, n) => t.classList.toggle(`d`, n / d.length < e));
  await e.wait(0.7), u.classList.add(`on`);
  let p = 0,
    m = 0,
    h = 0,
    g = 1,
    _ = !0;
  e.every(e => {
    _ && (h += e, f((p + m * Math.min(h / g, 1)) / t));
  });
  for (let [t, n] of Qh) m = n.length, h = 0, g = n.length * 0.068, await e.say(t, n), p += n.length;
  _ = !1, f(1), u.classList.remove(`on`), await e.wait(0.6), o(Zh(`Arjun`, `Sari Amma. Reach aadmele call maadthini.`, `06:33`, `me`)), await e.wait(1.5), c();
}
var eg = (e, t, n) => {
    let r = rig2[e];
    return {
      cam: {
        ...r.camera,
        ...(n ?? {})
      },
      at: r.anchor,
      dur: t
    };
  },
  tg = (e, t) => {
    let n = e.cam;
    if (n.type === `path` || n.type === `follow`) {
      let r = n.keys[n.keys.length - 1].t || 1;
      return {
        ...e,
        dur: t,
        cam: {
          ...n,
          keys: n.keys.map(e => ({
            ...e,
            t: e.t / r * t
          })),
          fov: typeof n.fov == `number` || n.fov === void 0 ? n.fov : n.fov.map(e => ({
            ...e,
            t: e.t / r * t
          }))
        }
      };
    }
    return {
      ...e,
      dur: t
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
function rg(e, t, n, r) {
  if (e.g.q.has(`hour`)) return;
  let i = 0,
    a = t;
  e.g.weather.fixedHour = t, e.every(o => {
    a === null || e.g.weather.fixedHour !== a ? a = null : (i = Math.min(i + o, r), e.g.weather.fixedHour = a = t + (n - t) * (i / r), i >= r && (a = null));
  });
}
async function ig(e, t = !1) {
  let n = e.g,
    r = t || !n.story.save.opened,
    i = n.weather.fixedHour;
  t && e.onEnd(() => {
    n.weather.fixedHour = i;
  }), e.hour(6.5), e.music(`title`);
  let a = K(`busStop`);
  n.hud.show(!1), n.hud.fade(!0, 0);
  let o = e.skipping ? null : Yh(e);
  e.onEnd(() => void n.hud.fade(!1, 300)), n.player.rig.root.visible = !1, n.player.setActive(!1), r && audio23.prefetchVO(Qh);
  let s = new npc16(n, cast6.arjun, new N(a.x, -40, a.z), 0);
  s.name = `Arjun`;
  let c = new Ih(e, 3, r ? 7 : 5, s),
    l = Vh(a, c.model.half.x);
  if (!l) throw Error(`opening: no road at the bus stop`);
  c.setPath(l.path, 0);
  let u = c.length,
    d = l.stopS,
    p = Hh(n, l.path, c.model.half, 6),
    m = Vh(K(`babusBar`), c.model.half.x, 320, 120) ?? l,
    h = Hh(n, m.path, c.model.half, 6),
    g = m.path.reduce((e, t, n, r) => n ? e + Math.hypot(t[0] - r[n - 1][0], t[1] - r[n - 1][1]) : 0, 0),
    _ = (e, t) => !h.bad.some(([n, r]) => r >= e - 7 && n <= t + 7),
    v = 10;
  for (; v < g - 150 && !_(v, v + 140);) v += 5;
  let y = e => (e.bad.length ? `HIT ` + JSON.stringify(e.bad) : `clear`) + (e.soft.length ? `, foliage ` + JSON.stringify(e.soft) : ``);
  console.log(`[opening] arrival line on ${l.road} (rank ${l.rank}, ${l.width.toFixed(1)} m): ${u.toFixed(0)} m, stop at ${d.toFixed(0)}; colliders: ${y(p)}`), console.log(`[opening] beat-1 line on ${m.road}: ${g.toFixed(0)} m, beat 1 from ${v.toFixed(0)}; colliders: ${y(h)}`);
  let b = {
    line: l,
    chk: p,
    ride: m,
    chk1: h,
    s1: v,
    bus: c,
    full: r,
    shot: ``,
    st: 0
  };
  window.__opening = b, c.jump(d);
  let heading2 = c.heading,
    S = c.model.root.position.clone(),
    C = (e, t, n) => [S.x - e * Math.cos(heading2) + n * Math.sin(heading2), t, S.z + e * Math.sin(heading2) + n * Math.cos(heading2)],
    w = () => ({
      position: c.model.root.position,
      heading: c.heading
    }),
    T = {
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
    ee = {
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
    E = {
      clear: !0,
      dur: 5,
      cam: {
        type: `path`,
        fov: 44,
        keys: [{
          t: 0,
          pos: C(5, 4.5, 24),
          look: C(-1, 1.5, -20)
        }, {
          t: 5,
          pos: C(4.8, 4.1, 23),
          look: C(-1, 1.6, -8)
        }]
      }
    },
    te = {
      clear: !0,
      dur: 9,
      cam: {
        type: `path`,
        ease: `out`,
        fov: 44,
        keys: [{
          t: 0,
          pos: C(4.5, 2.3, 17),
          look: C(-1.5, 1.5, 1)
        }, {
          t: 9,
          pos: C(3.8, 2.1, 14.5),
          look: C(-2.5, 1.4, 2.5)
        }]
      }
    },
    D = {
      clear: !0,
      dur: 3.6,
      cam: {
        type: `path`,
        ease: `inout`,
        fov: 44,
        keys: [{
          t: 0,
          pos: C(-2.3, 3, -8),
          look: C(-3.2, 1.3, 3)
        }, {
          t: 3.6,
          pos: C(-2.3, 2.9, -7.4),
          look: C(-3.2, 1.35, 3.5)
        }]
      }
    },
    ne = {
      clear: !0,
      dur: 6.5,
      cam: {
        type: `path`,
        ease: `inout`,
        fov: 38,
        keys: [{
          t: 0,
          pos: C(10, 2.6, -3),
          look: C(-3, 1.2, 2.5)
        }, {
          t: 6.5,
          pos: C(9.4, 2.4, -1.2),
          look: C(-3, 1.25, 2.2)
        }]
      }
    },
    re = {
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
    ie = r ? [ng.junction(), ng.road80(), ng.chai(), ng.temple(), ng.darshini()] : [],
    O = r ? [ng.lake(), ng.tamra(), ng.skyline()] : [],
    k = r ? [{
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
    ae = null,
    oe = (e, t) => {
      b.shot = e, b.st = 0, t !== void 0 && ae?.cut(t);
    },
    se = (t, r, i) => {
      let a = Ch(t.at),
        o = Th(t, 0);
      Mh(n, t.at ? a.x : o.pos.x, t.at ? a.z : o.pos.z);
      let s = Eh(e, t);
      return oe(r, i), s;
    },
    ce = (e, t) => (c.jump(e), c.v = t?.cruise ?? 8, c.drive(t)),
    A = () => e.skipping;
  return await e.cutscene(async () => {
    ae = Wh(e), audio23.calm(1), e.every(e => {
      b.st += e;
    }), c.setPath(m.path, v + 40);
    let t = [...ie, ...O, ...k, re].map(e => Th(e, 0)),
      i = (e, t) => {
        let r = {
          pos: new N(...e),
          look: new N(...t),
          fov: 44,
          roll: 0,
          focus: null
        };
        return jh(n, r), r;
      };
    t.push(i(C(4.5, 2.3, 17), C(-1.5, 1.5, 1)), i(C(-2.3, 3, -8), C(-3.2, 1.3, 3)), i(C(5, 4.5, 24), C(-1, 1.5, -20)), i(C(10, 2.6, -3), C(-3, 1.2, 2.5)));
    let a = performance.now();
    A() || (await Ph(e, t, 3, (e, t) => o?.progress(e / t))), console.log(`[opening] prewarm ${t.length} shots in ${((performance.now() - a) / 1e3).toFixed(1)} s`), A() || analytics3(`opening_warm`, {
      secs: +((performance.now() - a) / 1e3).toFixed(1)
    }), await o?.held(), rg(e, 6.5, r ? 7 : 6.75, r ? 85 : 30), Mh(n, ...(() => {
      let e = c.at(v + 50);
      return [e.x, e.y];
    })()), c.jump(v), c.v = 8.5, c.drive({
      cruise: 8.5,
      stopAt: g
    });
    let p = Eh(e, T, w);
    if (oe(`B1`, 1), o?.lift(), n.hud.fade(!1, 1400), r && Xh(e, `Gubbi → Koramangala`, `First bus · 6:30 am`, 5), await e.wait(2.2), r) {
      let t = e.say(`Arjun`, `First bus from Gubbi. One bag on my lap, eleven hundred rupees, and one backlog.`);
      await p, oe(`B2`);
      let n = Eh(e, ee, w);
      await Promise.all([t, n]);
    } else n.hud.chapterCard(`Chapter 1`, `Koramangala`, `ಕೋರಮಂಗಲ`), await p;
    if (r && !A()) {
      c.jump(v);
      let t = $h(e),
        r = !1;
      t.then(() => r = !0);
      for (let n = 0; n < ie.length && !A(); n++) {
        let i = se(ie[n], [`junction`, `road80`, `chai`, `temple`, `darshini`][n], 10 + n);
        n === ie.length - 1 ? await Promise.race([t, e.wait(14)]) : await Promise.race([i, e.until(() => r && n >= 2)]);
      }
      await t, A() || (se(O[0], `lake`, 20), await e.say(`Arjun`, `Appa's press, Prakash Printers. Thirty years of wedding cards. One loan, one smiling moneylender, and the machine was gone. Four lakhs to get it back.`)), A() || (se(O[1], `tamra`, 21), await e.say(`Arjun`, `Me? Final year B.Com, one failed paper, zero placement. Nikhil says Koramangala has work for anyone with a phone and a scooter. I have a phone. The scooter part... swalpa adjust maadkothini.`)), A() || (se(O[2], `skyline`, 22), await e.wait(0.6), n.hud.chapterCard(`Chapter 1`, `Koramangala`, `ಕೋರಮಂಗಲ`), await e.wait(5.2)), A() || (se(k[0], `flyover`, 23), Xh(e, `Naale Baa Flyover`, `Since 2017. Opening soon.`, 5), await e.wait(0.8), await e.say(`Bus conductor`, `Koramangala! Flyover? Naale baa, saar.`), await e.wait(1.4));
    } else r || n.hud.notify(`Amma`, `Amma`, `Reach aadya? Modlu yenaadru thinnu. Auto-davrna nambbeda. Appa-ge call maadu, worry maadthidaare.`);
    c.setPath(l.path, Math.max(0, d - 58)), Mh(n, S.x, S.z);
    let h = !1;
    if (!A()) {
      ce(Math.max(0, d - 58), {
        cruise: 8.5,
        stopAt: d,
        brake: 1.3
      }).then(() => h = !0);
      let t = Eh(e, E);
      oe(`A1`, 30), await Promise.race([t, e.until(() => h)]), A() || (oe(`A2`), Eh(e, te)), await e.until(() => h || e.skipping), await e.wait(1.1), e.sfx(`door`, c.door().step);
    }
    A() && c.jump(d), c.alight(s);
    let _ = c.door(1.9),
      y = e.clear(_.kerb.x, _.kerb.z);
    if (!A()) {
      let t = s.goTo(y.x, y.z, 1.25);
      await Promise.race([t, e.wait(3.2)]), s.face(s.position.x - Math.sin(heading2) * 3, s.position.z - Math.cos(heading2) * 3), await e.wait(0.5);
    }
    let vector15 = A() ? new N(y.x, 0.15, y.z) : s.position.clone();
    if (s.dispose(), n.player.teleport(new N(vector15.x, Math.max(vector15.y, 0.15), vector15.z), heading2 + Math.PI * 0.8), n.player.setActive(!0), n.player.rig.root.visible = !0, A() && c.jump(Math.min(d + 35, u)), c.v = 0, c.drive({
      cruise: 9,
      accel: 0.8,
      stopAt: u
    }).then(() => c.dispose()), !A()) {
      let t = C(0.5, 0, -16);
      Nh(n, t[0], t[2], 13), oe(`A3`), Eh(e, D);
      let i = r ? Promise.resolve() : e.say(`Arjun`, `Koramangala. Sari. New city, new Arjun. Same backlog.`);
      await e.wait(3.4), A() || (c.jump(Math.min(d + 30, u)), c.v = 7, c.drive({
        cruise: 9,
        accel: 0.8,
        stopAt: u
      }).then(() => c.dispose()), oe(`A4`), Eh(e, ne)), await Promise.all([i, e.wait(4.8)]);
    }
    r && !A() && (Eh(e, re), oe(`PG`, 40), await e.say(`Arjun`, `Nikhil said the PG is "just close" to the bus stop. In Bangalore, "just close" means anything under one hour, maga.`)), A() || (await n.hud.fade(!0, 450));
  }, {
    dip: !1
  }), ae?.end(), audio23.calm(0), n.hud.fade(!1, 500), r && !t && (n.story.save.opened = !0, n.story.persist()), {
    bus: c
  };
}
function q(e, t, n = 0) {
  let r = K(e),
    i = (r.ry ?? 0) + n * Math.PI / 180;
  return {
    x: r.x + Math.sin(i) * t,
    z: r.z + Math.cos(i) * t,
    ry: (r.ry ?? 0) + Math.PI
  };
}
var ag = (e, t = 0) => new N(e.x, t, e.z);
function og(e, t, n, r) {
  let i = K(e),
    a = (i.ry ?? 0) + Math.PI,
    o = Math.cos(a),
    s = Math.sin(a);
  return new N(i.x + t * o + r * s, n, i.z - t * s + r * o);
}
function sg(e, t, n, r = 1, i = 2.7) {
  let a = e.clear(og(t, 0, 0, i).x, og(t, 0, 0, i).z),
    o = e.clear(og(t, 1.8 * r, 0, i).x, og(t, 1.8 * r, 0, i).z);
  e.g.player.teleport(new N(a.x, 0.15, a.z), e.g.player.heading), n.walker.teleport(new N(o.x, 0.15, o.z), 0), e.face(n), n.idle(`talk`), e.shot(og(t, 0.9 * r, 1.75, i + 5.6), og(t, 0.9 * r, 1.3, i), og(t, 0.9 * r, 1.65, i + 4.7));
}
function cg(e, t, n = 1) {
  e.enterVehicle(t, n), n >= t.model.seats.length && (e.rig.root.position.z -= 0.45);
  let r = !1;
  return () => {
    r || (r = !0, !e.disposed && e.vehicle && e.leaveVehicle());
  };
}
function lg(e, t, n) {
  let r = e.clear(n.x, n.z),
    i = [],
    a = {
      x: t.x,
      z: t.z
    };
  for (let e of [...map9(t, r).slice(0, -1).filter(e => !query15(e.x, e.z, 0.45)), r]) {
    for (let t = 0; t < 3; t++) {
      let t = npc11(a.x, a.z, e.x, e.z);
      if (!t) break;
      i.push(t), a = t;
    }
    i.push(e), a = e;
  }
  return i;
}
async function ug(e, t, n, r = 1, i = []) {
  return await e.come(t, n, i), cg(t, n, r);
}
function dg(e, t, n, r = 1) {
  let i = e.g,
    a = new N(),
    o = new N(),
    s = [],
    c = 1,
    l = 99,
    u = 0,
    d = 0,
    f = 0,
    p = !0,
    m = e => {
      let t = i.r.camera,
        n = e.clone().sub(t.position),
        r = n.length();
      return r < 70 && n.dot(t.getWorldDirection(o)) > r * 0.5;
    };
  e.every(e => {
    if (!p || !i.vehicles.has(t)) return;
    let h = n(),
      position6 = t.position,
      speed2 = t.speed,
      v = t.forward(),
      y = Math.hypot(h.x - position6.x, h.z - position6.z);
    for (((l += e) > 1.5 || s.length < 2) && (l = 0, s = hud3(position6.x, position6.z, h.x, h.z), c = 1); c < s.length - 1 && Math.hypot(s[c][0] - position6.x, s[c][1] - position6.z) < 8 + Math.max(0, speed2) * 0.45;) c++;
    a.set(position6.x + v.x * t.model.half.z, 1.2, position6.z + v.z * t.model.half.z);
    let b = y < 26 && i.phys.rayStatic(a, o.set(h.x - a.x, 0, h.z - a.z).normalize(), y) >= y - 2.5,
      x = b || s.length < 2 ? h.x : s[c][0],
      S = b || s.length < 2 ? h.z : s[c][1],
      C = x - position6.x,
      w = S - position6.z,
      T = Math.atan2(C * v.z - w * v.x, C * v.x + w * v.z),
      ee = Oe.clamp(T * 2.2, -1, 1),
      E = Math.min(t.model.spec.topSpeed * r, 24);
    Math.abs(T) > 0.6 && (E = Math.min(E, 8));
    let te = 5 + Math.max(speed2, 0) * 0.55,
      D = i.phys.rayStatic(a, o.set(v.x, 0, v.z), te);
    if (D < te && !b && (E = Math.min(E, 3 + D), ee += ee >= 0 ? 0.6 : -0.6), u = E > 3 && Math.abs(speed2) < 1 && d <= 0 ? u + e : 0, u > 1.5 && (d = 1.2, u = 0, f++), d > 0) d -= e, t.controls = {
      throttle: 0,
      brake: 1,
      steer: -Math.sign(ee || 1),
      handbrake: !1
    };else {
      let e = E - speed2;
      t.controls = {
        throttle: Oe.clamp(e * 0.35 + 0.2, 0, 1),
        brake: e < -3 && speed2 > 3 ? Math.min(1, -e * 0.2) : 0,
        steer: Oe.clamp(ee, -1, 1),
        handbrake: !1
      };
    }
    if ((t.upsideDown || f >= 3) && s.length > 1 && !m(position6)) {
      let e = s[Math.max(0, c - 1)],
        n = s[c];
      t.teleport(new N(e[0], Math.max(0, position6.y) + 0.5, e[1]), Math.atan2(n[0] - e[0], n[1] - e[1])), f = 0;
    }
  });
  let h = () => {
    p && (p = !1, i.vehicles.has(t) && (t.controls = {
      throttle: 0,
      brake: 1,
      steer: 0,
      handbrake: !0
    }));
  };
  return e.onEnd(h), h;
}
var fg = [0.94, 1, 1.1, 1.17, 0.97, 1.05],
  pg = [0.86, 1.12, 0.95, 1.2, 0.9, 1.05];
function mg(e, t, n, r, i) {
  let a = e.npc(t % 2 ? `goon` : `goon2`, n, r),
    o = fg[(t * 5 + 1) % fg.length];
  return a.rig.root.scale.x *= o, a.rig.root.scale.z *= o, a.voicePitch = pg[(t * 5 + 2) % pg.length], i && e.g.combat.arm(a, i), a;
}
function hg(e, t, n) {
  let r = 4,
    i = n.map(e => npc3.goon.indexOf(e)).filter(e => e >= 0);
  e.every(a => {
    if ((r -= a) > 0) return;
    r = 5 + Math.random() * 4;
    let o = t.filter(e => !e.down && !e.disposed && e.hostile);
    if (!o.length) return;
    let s = o[Math.random() * o.length | 0];
    i.length === n.length ? npc5(e.g, `goon`, s.position, {
      pick: i,
      pitch: s.voicePitch
    }) : npc21(e.g, s.position, n[Math.random() * n.length | 0], 2.4);
  });
}
var gg = (e, t) => t.forEach(t => {
    let n = e.mark(() => t.position, `enemy`);
    e.every(() => {
      (t.disposed || t.down && t.health <= 0 || !t.hostile) && n();
    });
  }),
  _g = (e, t) => e.until(() => t.every(e => e.down)),
  vg = [{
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
        let t = K(`busStop`),
          n = K(`pg`);
        e.place({
          x: t.x,
          z: t.z,
          ry: Math.atan2(n.x - t.x, n.z - t.z)
        });
      } else {
        await ig(e);
        let n = t.player.position,
          r = K(`pg`);
        e.place({
          x: n.x,
          z: n.z,
          ry: Math.atan2(r.x - n.x, r.z - n.z)
        });
      }
      let n = e.vehicle(`scooter`, oh(`busStop`, 7), !1, 4);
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
        e.shot(new N(n.x, 1.45, n.z), new N(i.x, 1.3, i.z)), await e.say(`Shobha Aunty`, `Nikhil friend aa nee? Engineering-aa?`), await e.say(`Arjun`, `B.Com, aunty. Final year. Almost final year.`), await e.say(`Shobha Aunty`, `Almost-aa. Hmm. Rules kelu: no guests after nine, room-alli non-veg cooking beda, water man jothe fighting beda. Rent nine thousand. Deposit ten months.`), e.cover(`Arjun`);
        let a = await e.choice(`Ten months deposit?`, [`"Aunty, ninety thousand? I have eleven hundred rupees and a bag."`, `"Your rasam is famous all over Koramangala, aunty. Even the OotaGo delivery guys talk about it."`, `"Okay aunty. I'll pay. Somehow."`]);
        a === 0 ? (await e.say(`Shobha Aunty`, `Eleven hundred-aa! Ayyo devre. Sari, sari. Two months ivaga, baaki job sikkidmele. Nanna regret maadsbeda, nodu.`), t.addMoney(500)) : a === 1 ? (await e.say(`Shobha Aunty`, `...Yaaru helidru? OotaGo hudugru-aa? Hmm. Avrige taste aadru ide. Sari. Three months. Mattu Sunday namjothe oota maadbeku.`), e.g.story.bond(`Shobha Aunty`, 1), t.addMoney(600)) : (await e.say(`Shobha Aunty`, `Olle hudga. Honest face. Ivaga eshtu ide adu kodu, baaki month end-ge. Nanna book-alli bardidini, nodu.`), t.addMoney(200));
        let o = e.npc(`nikhil`, e.inside(`pg`, 1, 4.7, Math.PI), `Nikhil`),
          s = e.inside(`pg`, -0.1, 1.7),
          c = o.goTo(s.x, s.z, 3);
        e.two(t.player.position, ag(s, 0), -1), await e.say(`Nikhil`, `ARJUN! Bandbitya maga! Aunty, he is a very good boy. Topper. Basically topper.`), await Promise.race([c, e.wait(1)]), o.face(t.player.position.x, t.player.position.z), await e.say(`Shobha Aunty`, `Avne helida, B.Com almost final year antha.`), await e.say(`Nikhil`, `...Topper in spirit, aunty.`), await e.say(`Nikhil`, `Room top floor-alli ide. Fan works if you hit it. Kelu maga, duddu beku alva? Take my old scooter. OotaGo-alli sign up maadu. Ee PG-alli everyone has done it at least once.`);
        let l = e.npc({
          ...cast2(77, !1),
          model: `ped_student_m`,
          height: 1.74
        }, e.inside(`pg`, 0.5, 0.1, -Math.PI / 2), `Rohan`);
        l.face(t.player.position.x, t.player.position.z), l.idle(`talk`), e.two(t.player.position, l.position), await e.say(`Rohan`, `Arrey, new banda! Welcome to PG, bhai. Main Rohan, Delhi se. Kannada gothilla, but "oota aytha" mujhe aata hai!`), await e.say(`Shobha Aunty`, `Adu "oota aaytha", Rohan. Three months aaytu, innu kalthilla.`), await e.hold(0.7);
      });
    },
    async after(e) {
      await e.hud.fade(!0, 800), e.story.baseHour();
      let t = K(`pg`);
      e.player.teleport(new N(t.x, 0.15, t.z), (t.ry ?? 0) + Math.PI), e.cam.yaw = e.player.heading + Math.PI, e.cam.snap(), await e.hud.fade(!1, 800);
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
      let n = e.vehicle(`delivery`, oh(e.play(1) ? `pgScooter` : `darshini`, e.play(1) ? 0 : 4), !0, 2);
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
      let r = Math.hypot(K(`darshini`).x - K(`canopyTowerC`).x, K(`darshini`).z - K(`canopyTowerC`).z),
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
        if (t.player.teleport(new N(s.x, 0.15, s.z), Math.atan2(o.x - s.x, o.z - s.z)), a.walker.teleport(new N(o.x, 0.15, o.z), Math.atan2(s.x - o.x, s.z - o.z)), a.face(s.x, s.z), a.idle(`talk`), !n.driver && Math.hypot(n.position.x - s.x, n.position.z - s.z) < 7) {
          let t = e.clear(og(`canopyTowerC`, -7, 0, 2).x, og(`canopyTowerC`, -7, 0, 2).z, 1.2);
          n.teleport(new N(t.x, 0.3, t.z), n.heading);
        }
        e.shot(og(`canopyTowerC`, 0.45, 1.7, 3.4), og(`canopyTowerC`, 0.45, 1.3, -0.85)), await e.say(`Security Uncle`, `Lift kelsa maadtilla. Under maintenance.`), await e.say(`Arjun`, `Yaavaginda?`), await e.say(`Security Uncle`, `Two thousand nineteen-inda.`), await t.hud.fade(!0, 600), await e.say(``, `Seven floors later...`, 1800), t.player.rig.root.visible = !1, e.onEnd(() => t.player.rig.root.visible = !0);
        let c = K(`canopyTowerC`),
          l = Math.cos(c.ry ?? 0),
          u = Math.sin(c.ry ?? 0),
          d = (e, t, n) => new N(c.x - e * l + n * u, t, c.z + e * u + n * l);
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
        t.hud.notify(`OotaGo`, `New order · ₹90`, `Biryani Junction → "Sampige Kere, near the old sluice gate. Ask for K."`), t.ride || e.vehicle(`delivery`, oh(`darshini`, 4), !1, 2), await e.say(`Arjun`, `Lake address. Flat number illa, landmark illa. Just "ask for K". Sakkath.`), e.music(`explore`);
        let a = Math.hypot(K(`darshini`).x - K(`lakeBund`).x, K(`darshini`).z - K(`lakeBund`).z),
          o = e.timer(Math.max(150, Math.round(a / 3.2 + 60)), `Order cancelled. The biryani is now your dinner.`);
        t.hud.toast(`It starts to rain. Rain bonus: +₹20 on every order.`), await e.reach(`lakeBund`, `Deliver to <b>Sampige Kere</b> bund`, {
          radius: 6
        }), t.ride && (await e.reach(`lakeBund`, `Walk up the bund to find <b>"K"</b>`, {
          on: `foot`,
          radius: 8
        })), o(), e.music(`romance`), await e.cutscene(async () => {
          let a = e.clear(n.x, n.z),
            o = e.clear(r.x, r.z);
          t.player.teleport(new N(o.x, 0.15, o.z), Math.atan2(a.x - o.x, a.z - o.z)), i.walker.teleport(new N(a.x, 0.15, a.z), Math.atan2(o.x - a.x, o.z - a.z)), i.face(o.x, o.z);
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
      let a = i.goVia(lg(e, i.position, K(`sluiceGate`)), 1.8);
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
        n() && i.walker.teleport(new N(t.x, 0.3, t.z), i.walker.heading);
      }
      await Promise.race([a, e.wait(1.2)]), i.idle(), await e.cutscene(async () => {
        e.face(i, 1.9);
        let n = K(`sluiceGate`);
        e.shot(ag(q(`sluiceGate`, 7, 40), 2.4), ag(n, 1)), await e.say(`Kavya`, `This gate controls the overflow into the drain. Yaaro weld maadbittidaare. The lake can't breathe.`);
        let r = K(`surveyPegs`);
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
      let r = e.critical(e.vehicle(`auto`, oh(`autoStand`, 6), !0, 1), `Ramanna's auto`);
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
        }), a(), i.goTo(K(`mall`).x, K(`mall`).z, 1.6), t.addMoney(s), t.hud.fare(null), t.hud.toast(`Fare · ₹${s}`), await e.say(`Chirag`, `Here, bro, keep it. Five-star ride. Four-star. The turns were not cinematic.`), e.checkpoint(1);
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
        let a = K(`brokerOffice`),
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
        let vector16 = new N(),
          u = new N(),
          d = e => {
            if (e.down) return 0;
            let n = t.player.position,
              r = n.clone().sub(e.position).setY(0),
              i = r.length(),
              a = new N(Math.sin(e.walker.heading), 0, Math.cos(e.walker.heading)),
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
              npc5(t, `goon`, e.position, {
                pick: [npc3.goon.indexOf(`Yaaru adu?`)],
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
        let t = map10.tankerDepot;
        e.clearWay({
          x: t.x - Math.sin(t.ry ?? 0) * 4,
          z: t.z - Math.cos(t.ry ?? 0) * 4
        }, 16);
        let i = oh(`tankerDepot`, 10, 1.7),
          a = K(`canopyTowerC`),
          o = hud3(i.x, i.z, a.x, a.z).find(([e, t]) => Math.hypot(e - i.x, t - i.z) > 8) ?? [a.x, a.z],
          s = Math.atan2(o[0] - i.x, o[1] - i.z),
          c = Math.cos(s - i.ry) >= 0 ? i.ry : i.ry + Math.PI;
        r.teleport(new N(i.x, 0.3, i.z), c), e.clearWay({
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
        r.teleport(new N(i.x, 0.3, i.z), i.ry), sg(e, `tankerDepot`, n), await e.say(`Mani`, `Thago. Fifteen hundred. Neeru yellinda barutte antha kelalilla andre Putta jaasti kodthaane.`), await e.say(`Arjun`, `Yellinda barutte?`), await e.say(`Mani`, `...Nodu? Kelbitte. Adakke ninge fifteen hundred maathra.`), await e.say(`Mani`, `Arjun. Illige jaasti barbeda. Hinge start aagodu.`);
        let a = q(`tankerDepot`, 6, 20);
        n.goTo(a.x, a.z, 1.3), e.shot(og(`tankerDepot`, -2.5, 6.5, 14), og(`tankerDepot`, 0, 1.4, -3), og(`tankerDepot`, -1.5, 7.2, 15.5)), t.player.teleport(t.player.position.clone(), K(`tankerDepot`).ry ?? 0), await e.hold(3);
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
        ...cast2(1e3 + r, !1),
        model: [`ped_club_m1`, `ped_office_m`, `ped_club_m2`][r]
      }, e.inside(`pub`, t, n, -Math.PI / 2)))), i.forEach(e => e.idle(`cheer`)));
      let a = n ? e.npc({
        ...cast2(2024, !1),
        model: `ped_club_m2`,
        top: 8004915
      }, e.inside(`pub`, -0.6, -0.2, -Math.PI / 2), `Rich kid`) : null;
      if (a?.idle(`talk`), n) {
        let n = map13.landmarks.find(e => e.kind === `pub`).d;
        await e.reach(e.inside(`pub`, 0, n / 2 + 1.3), `Go to <b>the pub</b>: Nikhil is inside, watching the match`, {
          radius: 3.5
        }), await e.cutscene(async () => {
          e.place(e.inside(`pub`, -0.2, 1.7, -Math.PI / 2)), e.over(t.player.position, r.position), await e.say(`Nikhil`, `Last over, maga! Six runs beku! If we win this, I'm quitting my job! I'm kidding! I'm not kidding!`), a && e.over(a.position, t.player.position, -1), await e.say(`Rich kid`, `Ten thousand says they choke. Like every year.`);
          let n = await e.choice(`Take the bet?`, [`"Done. Ee sala cup namde."`, `"I don't bet. I deliver."`]);
          await e.say(`TV commentator`, `Last ball... and THAT is a SIX! Stadium-alli full gala-ta!`, 2600), i.forEach(e => e.idle(`cheer`)), n === 0 && (await e.say(`Rich kid`, `...Fine. Here. Don't tell my dad.`), t.addMoney(2e3)), await e.say(`Nikhil`, `WE WON! Ee sala cup namdu! I love everyone! I love this pub! I love Bhoomi.ai! ...Arjun, room spin aagthide. Is the room spinning?`), await e.say(`Rohan`, `Ee sala cup... namde? Namdu? Whatever bhai, we WON! Sakkath! Did I say it right?`), await e.say(`Arjun`, `Curfew eleven-ge, maga. Shobha Aunty eleven-ge gate lock maadthaare. Hogona, bega.`);
        }), e.checkpoint(1);
      } else e.place(q(`pub`, 3, 0));
      e.music(`mission`);
      let o = e.critical(e.vehicle(`scooter`, oh(`pub`, 3), !1, 3), `The scooter`),
        s = map13.landmarks.find(e => e.kind === `pub`).d,
        c = n ? [e.inside(`pub`, 0, s / 2 - 2.6), e.inside(`pub`, 0, s / 2 - 0.4)] : [];
      c.length ? r.goVia([...c, o.position], 2.4) : r.goTo(o.position.x, o.position.z, 2.4), await e.reach(o.position, `Get on <b>the scooter</b> with Nikhil`, {
        on: o,
        radius: 3
      });
      let l = map13.landmarks.find(e => e.kind === `pub`),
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
      let m = hud3(K(`pub`).x, K(`pub`).z, K(`pg`).x, K(`pg`).z),
        h = m[Math.floor(m.length * 0.45)] ?? [K(`checkpoint`).x, K(`checkpoint`).z],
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
        o() && n.walker.teleport(new N(a.x, 0.3, a.z), n.walker.heading), n.idle(`phone`), e.sfx(`camera`), await e.wait(1.2), e.sfx(`camera`), await e.cutscene(async () => {
          e.face(n, 1.6), e.shot(ag(q(`surveyPegs`, 7, 20), 2), ag(q(`surveyPegs`, 4, 200), 1.2), ag(q(`surveyPegs`, 6.2, 25), 1.95)), await e.say(`Putta's boy`, `Oi! Camera! Madam photo hodithidaare!`), await e.say(`Putta's boy`, `Aa camera kodi, madam. Chennaagi. Illa andre... chennaagi alla.`), e.two(t.player.position, n.position), await e.say(`Kavya`, `Arjun...`), await e.say(`Arjun`, `Sluice gate-ge odi. Naanu nodkothini. App drivers mele practice aagide.`);
        }), n.goVia(lg(e, n.position, K(`sluiceGate`)), 4), e.music(`chase`), i.forEach(e => {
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
  }],
  textContent4 = `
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
async function Cg(e, t, n, r) {
  let i = e.g.hud.chapterCard(t, n, r);
  await Sg(250), e.g.hud.fade(!1, 1300), await Sg(3700), e.g.hud.fade(!0, 700), await i;
}
async function wg(e, t, n = !1) {
  xg();
  let r = hud9(`div`, n ? `cr-tag big` : `cr-tag`, e);
  Eo().append(r);
  let i = performance.now(),
    a = () => !!document.querySelector(`.nu-subs .nu-sub, .nu-cards > *`),
    o = a();
  for (; performance.now() - i < t * 1e3 && (o || !a());) await Sg(100);
  r.classList.add(`out`), setTimeout(() => r.remove(), 700);
}
function Tg(e) {
  xg();
  let t = hud9(`div`, `cr-roll`, `<div class="cr-scroll">${menus19()}</div><span class="cr-skip">Space to skip</span>`);
  Eo().append(t);
  let n = t.querySelector(`.cr-scroll`);
  return new Promise(r => {
    let i = !1,
      a,
      o = 0,
      s = performance.now(),
      c = () => {
        i || (i = !0, removeEventListener(`keydown`, u, !0), removeEventListener(`pointerdown`, d, !0), clearInterval(o), a?.cancel(), t.style.transition = `opacity .7s`, t.style.opacity = `0`, setTimeout(() => {
          t.remove(), r();
        }, 700));
      },
      l = () => performance.now() - s < 1200,
      u = e => {
        !e.repeat && !l() && [`Space`, `Enter`, `NumpadEnter`].includes(e.code) && (e.preventDefault(), c());
      },
      d = () => {
        l() || c();
      };
    addEventListener(`keydown`, u, !0), addEventListener(`pointerdown`, d, !0), o = window.setInterval(() => {
      if (!l()) for (let e of navigator.getGamepads?.() ?? []) e && [0, 1, 9].some(t => e.buttons[t]?.pressed) && c();
    }, 120), e.onEnd(c), requestAnimationFrame(() => {
      let e = n.scrollHeight,
        t = innerHeight,
        r = (e + t) / 62 * 1e3;
      a = n.animate([{
        transform: `translateY(${t}px)`
      }, {
        transform: `translateY(${-e - 40}px)`
      }], {
        duration: r,
        easing: `linear`,
        fill: `forwards`
      }), a.finished.then(c, () => {});
    });
  });
}
function Eg() {
  xg();
  let e = hud9(`div`, `cr-done`, `<div>
    <small>Chapter 1 complete</small>
    <h1>Thank you for playing</h1>
    <p>That was <b>Koramangala</b>. <b>Chapter 2, Indiranagar's 100 Feet Road</b>, is being built right now.</p>
    <p>Pick the area you want after that, and leave your email to hear the day Chapter 2 is out.</p>
    <div class="cr-acts">
      <button class="cr-vote">Vote and get told when Chapter 2 is out ↗<kbd>Enter</kbd></button>
      <button class="cr-stay">Keep exploring Koramangala<kbd>Esc</kbd></button>
    </div></div>`);
  Eo().append(e), analytics3(`chapter_end_screen`, {});
  let t = e.querySelector(`.cr-vote`),
    n = e.querySelector(`.cr-stay`);
  return new Promise(r => {
    let i = performance.now(),
      a = () => performance.now() - i < 900,
      o = !1,
      s = () => {
        o || (o = !0, removeEventListener(`keydown`, l, !0), clearInterval(u), e.style.transition = `opacity .6s`, e.style.opacity = `0`, setTimeout(() => {
          e.remove(), r();
        }, 600));
      },
      c = () => {
        a() || menus12(null, `game-chapter-end`) && (t.textContent = `Vote opened in a new tab ↗`, n.focus());
      },
      l = e => {
        e.repeat || a() || (e.code === `Enter` || e.code === `NumpadEnter` ? (e.preventDefault(), e.stopPropagation(), document.activeElement === n ? s() : c()) : (e.code === `Escape` || e.code === `Space`) && (e.preventDefault(), e.stopPropagation(), s()));
      };
    t.addEventListener(`click`, c), n.addEventListener(`click`, () => {
      a() || s();
    }), addEventListener(`keydown`, l, !0);
    let u = window.setInterval(() => {
      if (!a()) for (let e of navigator.getGamepads?.() ?? []) e && [1, 9].some(t => e.buttons[t]?.pressed) && s();
    }, 120);
    t.focus();
  });
}
async function Dg(e) {
  let t = e.g,
    n = e.inside(`xerox`, -0.9, 2.7, Math.PI),
    r = e.inside(`xerox`, 0.5, 2.7, Math.PI),
    i = K(`xeroxShop`);
  await t.hud.fade(!0, 700), e.hour(20.3), e.music(`romance`), e.place(n);
  let a = e.resident(`xerox`, `Leela`),
    o = e.npc(`kavya`, r, `Kavya`);
  a.face(t.player.position.x, t.player.position.z), o.face(t.player.position.x, t.player.position.z), o.idle(`phone`), await e.cutscene(async () => {
    t.hud.fade(!1, 900), e.over(t.player.position, a.position), await e.say(`Leela`, `Moru copy ide. Ondu nange, ondu Kavya-ge. Moorneyadu... bere yaarigu gottagbaardu.`), e.over(o.position, a.position), await e.say(`Kavya`, `Naale first page-alli bartide. Putta-ge ivattu nidde barolla, Leela aunty.`), await e.say(`Leela`, `Nidde barbeda. Kere-ge innu jana beku, kayuthide.`), e.over(t.player.position, o.position, -1), await e.say(`Arjun`, `Delivery boy aagi bandhe. Ivattu kere-ge deliver maadidhe.`), t.hud.notify(`Gumpu`, `Unknown number`, `Interesting photos, delivery boy. 100 Feet Road, Indiranagar. Come alone. Bring the scooter.`), await e.wait(1.6), e.close(t.player), await e.say(`Arjun`, `"Come alone"? Maga, naanu yaavaglu alone alla. Aadre Indiranagar... innu modalu.`);
  }), await t.hud.fade(!0, 700), o.dispose(), e.place({
    x: i.x,
    z: i.z,
    ry: (i.ry ?? 0) + Math.PI
  }), await Sg(300), await e.cutscene(async () => {
    t.hud.fade(!1, 900);
    let n = t.player.position,
      r = K(`lakeBund`),
      i = new N(r.x - n.x, 0, r.z - n.z).normalize();
    e.shot(n.clone().addScaledVector(i, -8).setY(10), n.clone().addScaledVector(i, 140).setY(3), n.clone().addScaledVector(i, -40).setY(85)), await e.wait(1.5), await e.say(`Arjun`, `Sampige Kere. Eradu saavira crore. Mooru copy, ondu scooter, ondu backlog. Namma ooru, maga. Modalu ide.`), await e.wait(2.5);
  }), await t.hud.fade(!0, 900), t.hud.show(!1), e.music(`title`), t.hud.clearSubs(), wg(`Sakkath, Arjun. Aunty has kept the rasam hot.`, 4.2), await Cg(e, `End of Chapter 1`, `Koramangala`, `ಮೊದಲ ಅಧ್ಯಾಯ ಮುಗಿಯಿತು`), await Tg(e), wg(`Indiranagar. Coming soon.`, 4.2), await Cg(e, `Next · Chapter 2`, `100 Feet Road`, `ಇಂದಿರಾನಗರ`), await Eg(), e.music(`none`), t.hud.show(!0), t.cam.snap(), await t.hud.fade(!1, 1200), wg(`Keep exploring Koramangala`, 6, !0), t.hud.toast(`Chapter 1 complete. The lake, the lanes and the side stories are yours.`, 6e3), setTimeout(() => {
    t.hud.notify(`Amma`, `Amma`, `Indiranagar next, is it? After that come to Malleshwaram. Filter coffee is on me.`), t.hud.toast(`Changed your mind about the next area? [Esc] Unlock the next area`, 7e3);
  }, 9e3);
}
function Og(e, t, n = 0) {
  let r = K(e),
    i = (r.ry ?? 0) + n * Math.PI / 180;
  return {
    x: r.x + Math.sin(i) * t,
    z: r.z + Math.cos(i) * t,
    ry: (r.ry ?? 0) + Math.PI
  };
}
function kg(e, t) {
  let n = K(t),
    r = e.clear(n.x, n.z, 0.6),
    i = new npc16(e.g, cast6.arjun, new N(r.x, 0.15, r.z), n.ry ?? 0, {
      dog: !0
    });
  return i.name = `Biscuit`, e.onEnd(() => i.dispose()), i;
}
var Ag = (e, t, n) => {
    let r = !1;
    return t.then(() => r = !0), e.until(() => r, n);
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
    async run(e) {
      let t = e.g;
      e.music(`explore`);
      let n = e.npc(`colonel`, Og(`park`, 3, 30), `Colonel Uncle`);
      n.idle(`talk`), n.face(t.player.position.x, t.player.position.z), await e.cutscene(async () => {
        e.face(n), await e.establish(n.position), e.over(t.player.position, n.position), await e.say(`Colonel Uncle`, `You! Young man! Delivery boy-aa? Good. Do you know how to follow orders?`), await e.say(`Arjun`, `Uncle, I just follow the blue dot on the map.`), await e.say(`Colonel Uncle`, `Same thing. My dog, Biscuit, has gone AWOL. Six hours. Last seen at oh-six-hundred hours at the food street, chasing a vada.`), e.over(n.position, t.player.position, -1);
        let r = await e.choice(`Colonel Uncle wants your help.`, [`"Uncle, did you file a missing report?"`, `"Uncle, is Biscuit... a real dog?"`, `"I will find him, sir."`]);
        r === 0 ? await e.say(`Colonel Uncle`, `I filed it with myself. Cases of this nature are solved faster that way.`) : r === 1 ? await e.say(`Colonel Uncle`, `He has a pension, boy. Of course he is real.`) : (await e.say(`Colonel Uncle`, `Spoken like a soldier. Shabhash! Dismissed!`), e.g.story.bond(`Colonel Uncle`, 1)), await e.say(`Colonel Uncle`, `He answers to "Biscuit", "Biscuitu", and the sound of a steel plate.`);
      }), await e.reach(`foodStreet`, `Look for <b>Biscuit</b> at the 5th Block food street`, {
        on: `foot`,
        radius: 12
      });
      let r = kg(e, Og(`foodStreet`, 4, 25));
      r.idle(), e.mark(() => r.position), e.objective(`Catch <b>Biscuit</b>`, `person`), await e.until(() => e.near(r.position, 7)), await e.cutscene(async () => {
        r.face(t.player.position.x, t.player.position.z), e.over(t.player.position, r.position, 1, 0.55), await e.say(`Arjun`, `Biscuit? Biscuitu? Baa illi, baa.`), await e.say(`Arjun`, `*rattles an imaginary steel plate*`), await e.wait(0.8), await e.say(``, `Biscuit looks at him. Biscuit looks at the vada. Biscuit chooses the vada.`, 2400);
      });
      let i = K(`teaStall`);
      e.music(`chase`), r.flee(t.player.position, 5);
      let a = r.goTo(i.x, i.z, 4.6);
      if (t.hud.toast(`He is fast for a dog with a pension.`), await e.reach(`teaStall`, `Chase <b>Biscuit</b> to the tea stall`, {
        on: `foot`,
        radius: 7
      }), await Ag(e, a, 12), Math.hypot(r.position.x - i.x, r.position.z - i.z) > 8) {
        let t = e.clear(i.x + 2, i.z - 1, 0.6);
        r.walker.teleport(new N(t.x, 0.15, t.z), r.walker.heading);
      }
      r.idle(), e.music(`explore`), await e.cutscene(async () => {
        e.over(t.player.position, r.position, 1, 0.55), await e.say(`Arjun`, `Sari. New plan. Tea stall. Illi yellara hatra biscuit packet irutte.`), await e.say(`Chai Anna`, `Hatthu rupaayi, thambi. Naayige biscuit-aa?`), await e.say(`Arjun`, `Biscuit for Biscuit. Houdu. This is exactly the plan.`), t.addMoney(-10), t.hud.toast(`Bought one packet of biscuits · −₹10`), r.face(t.player.position.x, t.player.position.z);
      }), r.follow(() => t.player.position, 2.2, 3.2), e.objective(`Walk <b>Biscuit</b> back to <b>Colonel Uncle</b> at the park`), await e.reach(`park`, `Walk <b>Biscuit</b> back to <b>Colonel Uncle</b> at the park`, {
        on: `foot`,
        radius: 9
      }), r.idle(), r.face(n.position.x, n.position.z), await e.cutscene(async () => {
        e.face(n, 1.9), e.over(t.player.position, n.position), await e.say(`Colonel Uncle`, `Biscuit! Report!`), await e.say(`Colonel Uncle`, `Hmm. He does that on Tuesdays. ...Today is Tuesday. I had forgotten.`), await e.say(`Arjun`, `Uncle?!`), await e.say(`Colonel Uncle`, `Still. You followed orders under fire. In my day this was worth a medal. Here, take a hundred and fifty rupees. Do not tell my wife it came from the biscuit fund.`);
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
    async run(e) {
      let t = e.g;
      e.hour(19.1), e.music(`tension`);
      let n = e.npc(`shobha`, Og(`pg`, -2.4, 25), `Shobha Aunty`);
      n.idle(`talk`), e.play(1) ? (t.hud.notify(`Gumpu`, `Nikhil`, `MACHA EMERGENCY. 4 friends coming for the match. Aunty is at the gate. Keep her busy. I will owe you a biryani.`), await e.say(`Arjun`, `Rule is no guests after nine. Ivaga eight-thirty. Technically they are early. For nine.`), await e.reach(`pg`, `Reach <b>Shobha Aunty's PG</b> gate`, {
        on: `foot`,
        radius: 6
      }), n.face(t.player.position.x, t.player.position.z), await e.cutscene(async () => {
        e.face(n), await e.establish(n.position), e.over(t.player.position, n.position), await e.say(`Shobha Aunty`, `Arjun. Yaake security guard thara nintidiya? Nikhil yelli? Avna phone off.`), e.over(n.position, t.player.position, -1);
        let r = await e.choice(`Keep her busy. How?`, [`"Aunty, teach me how you make your rasam. I want to cook for my mother."`, `"Aunty! I think someone is stealing your water motor!"`, `"Aunty, I want to pay my full rent in advance."`]);
        r === 0 ? (await e.say(`Shobha Aunty`, `Rasam-aa? Aah. First, hunase. Packet hunase alla, original-du. Nanna attheyavru helthidru...`), await e.say(`Shobha Aunty`, `...adakke tomato-nna bele-ginta modlu kudsbaardu. Yaavaglu. Gottaytha?`), await e.say(`Arjun`, `Gottaytu, aunty. (Yenu gottaagilla. But the rasam smells holy.)`), e.g.story.bond(`Shobha Aunty`, 1)) : r === 1 ? (await e.say(`Shobha Aunty`, `YENU! Nanna motor-aa?! Arjun, illi nillu. Yaaraadru bandre, kirchko.`), await e.say(`Shobha Aunty`, `...Motor-ge yenu aagilla. Yaake haage helde? Yen nadeethide illi?`), await e.say(`Arjun`, `Adu... nanna funny-aagi nodthu, aunty. Bhaya aaythu.`)) : (await e.say(`Shobha Aunty`, `Advance rent-aa?! Hmm. Yeno thumba thappaagide. Yaaru advance kodalla. Idara hinde Nikhil idaane. Twenty twenty-one-inda yella-dara hinde Nikhil-e.`), await e.say(`Arjun`, `Nikhil alla, aunty. Nanna conscience.`)), await e.say(`Shobha Aunty`, `Sari. Illi iddiya andmele: tea stall-ge hogi eradu filter coffee thagondbaa. Bega, thale novu barthide. Hogu!`);
      })) : e.place(Og(`pg`, 4, 0)), e.music(`explore`);
      let r = [];
      for (let t = 0; t < 4; t++) {
        let n = Og(`pg`, 14 + t * 1.2, 70 + t * 12),
          i = e.npc({
            ...cast2(300 + t, !1),
            model: [`ped_student_m`, `ped_techie`, `ped_club_m1`, `ped_club_m2`][t]
          }, n, `Nikhil's friend`);
        r.push(i), i.goTo(K(`pg`).x, K(`pg`).z, 2.3 + t % 2 * 0.4);
      }
      e.checkpoint(1);
      let i = K(`pgScooter`);
      [...t.vehicles].some(e => Math.hypot(e.position.x - i.x, e.position.z - i.z) < 30) || e.vehicle(`scooter`, `pgScooter`, !1, 5);
      let a = e.timer(240, `Aunty got tired of waiting and went inside. The match is cancelled.`);
      await e.reach(`teaStall`, `Ride to the tea stall and buy <b>two filter coffees</b>`, {
        on: `foot`,
        radius: 3.5
      }), t.hud.toast(`Two filter coffees · −₹30`), t.addMoney(-30), e.sfx(`pickup`), await e.say(`Chai Anna`, `Eradu-aa? Yaarige, thambi? Ondu ninge, ondu landlady-ge? Sakkare kammi antha helu.`), await e.reach(`pg`, `Take the coffee back to <b>Shobha Aunty</b>`, {
        on: `foot`,
        radius: 3
      }), a();
      for (let e of r) e.dispose();
      await e.cutscene(async () => {
        e.face(n), e.over(t.player.position, n.position), await e.say(`Shobha Aunty`, `Hm. Olle coffee. Nikhil bagilu horge aaru jodi chappli yaake ive?`), await e.say(`Arjun`, `Avnu... a very serious collector, aunty.`), e.close(n);
        let r = await e.choice(`Aunty is counting chappals.`, [`"Aunty, it is for the match. Just six. They are very quiet."`, `"Aunty, it is my fault. I invited them."`, `"What chappals, aunty? Where?"`]);
        r === 0 ? (await e.say(`Shobha Aunty`, `Match-aa! Yaava match? India-aa? Naanu bartini. Nikhil-ge helu, naanu chakli thartini. Mattu sofa mele naane koothkolodu.`), await e.say(`Shobha Aunty`, `Rule andre rule, aadre cricket andre cricket. Nine o'clock-ge yellaru hogbeku. Aa udda hudga bittu. Avnu koothkolli.`), t.addMoney(60), e.g.story.bond(`Shobha Aunty`, 1)) : r === 1 ? (await e.say(`Shobha Aunty`, `Neena? Eleven hundred rupees mattu ondu bag ide antha helida neena? Honest hudga. Sari. Next month sofa-ge five hundred extra. Mattu chappli nee clean maadu.`), t.addMoney(20)) : await e.say(`Shobha Aunty`, `Arjun. Nanna nodu. ...Aa chappli naanu yaavaglu marayalla. Hogu. Ivaga hogu. Nee kett liar, olle hudga.`), await e.say(`Nikhil`, `Psst. Maga. Biryani nandu. Also, Aunty-ge helu match TV-alli ide, nan room-alli alla.`);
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
    async run(e) {
      let t = e.g;
      e.music(`explore`);
      let n = e.npc(`ramanna`, Og(`autoStand`, 2.2, 20), `Auto Ramanna`);
      n.idle(`talk`);
      let r = e.critical(e.vehicle(`auto`, oh(`autoStand`, 6), !0, 1), `The auto`),
        i = e.npc({
          model: `ped_office_m`,
          height: 1.68,
          top: 11060452,
          bottom: 3816002
        }, Og(`autoStand`, 3.5, 60), `Weights Inspector`);
      i.idle(`talk`), e.play(1) ? (await e.cutscene(async () => {
        e.face(n), await e.establish(n.position), e.over(t.player.position, n.position), await e.say(`Auto Ramanna`, `Arjun! Ee manushya nanna meter fast odthide antha helthaare. Nanna meter fast odalla. Nanna meter... enthusiastic-aagi odutte.`), e.over(t.player.position, i.position, -1), await e.say(`Weights Inspector`, `Complaint bandide. Test ride beku: stand-inda Junction Square mall, normal driving, meter on. Meter-nna road distance jothe compare maadthini.`), await e.say(`Weights Inspector`, `I do not trust autos. I do not trust drivers. I do not trust the meter. Nanna notebook-nna maathra trust maadthini.`), await e.say(`Auto Ramanna`, `Arjun, nee odsu. Naanu odsidre, "meter-friendly" driving antha bardbidthaare.`);
      }), await e.reach(r.position, `Get in <b>the auto</b>`, {
        on: r,
        radius: 3
      })) : e.place(Og(`autoStand`, 7, -70), r), await e.come(i, r);
      let a = e.ride(i, r, 1);
      t.hud.rating(5);
      let o = 5,
        s = 0;
      e.every(e => {
        t.ride === r && (s += Math.abs(r.speed) * e * 0.05, t.hud.fare(Math.round(30 + s)));
      }), e.jolts(r, () => {
        o = Math.max(1, o - 0.5), t.hud.rating(o), t.hud.toast(`The inspector writes something in his notebook.`);
      }, 2.5), e.onEnd(() => {
        t.hud.fare(null), t.hud.rating(null);
      }), e.failIf(() => r.upsideDown ? `The meter is certified. The auto is now upside down.` : null);
      let c = [[`Weights Inspector`, `Swalpa nidhaana hogi. Meter keep up maadakke aagthilla. ...Athva neeve meter-ge keep up maadthilla?`], [`Weights Inspector`, `My last inspection was a tea stall. Avru scale "family" antha helidru. I wrote them up.`], [`Weights Inspector`, `Ee pothole nanna list-alli illa. Nanna list-ge add maadthini.`]],
        l = 0;
      e.every(() => {
        if (l < c.length && s > 3 + l * 8) {
          let [e, n] = c[l++];
          t.hud.say(e, n);
        }
      }), e.checkpoint(1);
      let u = e.timer(150, `The inspector got bored and walked. Ramanna will hear about this.`);
      await e.reach(`mall`, `Drive the inspector to <b>Junction Square mall</b>`, {
        radius: 8,
        slow: !0,
        on: r
      }), u(), t.hud.fare(null), a(), i.face(t.player.position.x, t.player.position.z), await e.cutscene(async () => {
        t.ride && t.exitVehicle(), e.face(i), e.over(t.player.position, i.position), await e.say(`Weights Inspector`, o >= 4 ? `Meter reading: correct. Road distance: correct. Smooth driving. Idu ishtu correct-aagirodu nodi... suspicious aagthide.` : `Meter reading: correct. Road distance: correct. Driving: shaky. "Bangalore" antha note maadthini.`), await e.say(`Weights Inspector`, `Meter limit-alli ide. Technically. Aadre verification certificate-ge five hundred rupees. Cash aadre olledu. Receipt-u... swalpa complicated.`);
        let n = await e.choice(`A certificate for ₹500, no receipt.`, [`"Sir, can I have a receipt?"`, `"Sir, will two hundred do? Fruit-juice money."`, `"Sir, Ramanna says: meter plus half for the inspector."`]);
        n === 0 ? (await e.say(`Weights Inspector`, `Receipt-aa? ...Hm. Receipt. Written. Stamp jothe. Aamele naanu file maadbeku. Aamele adu file-alli irutte.`), await e.say(`Weights Inspector`, `Certificate approved. Free of charge. Dayavittu nanna supervisor-ge neevu kelidri antha helbedi.`), e.g.story.bond(`Ramanna`, 2), t.addMoney(50)) : n === 1 ? (await e.say(`Weights Inspector`, `Fruit-juice-aa? Nanage mosambi ishta. Sari. Certificate. Mosambi vishya yellu helbedi.`), t.addMoney(-100), e.g.story.bond(`Ramanna`, -1)) : (await e.say(`Weights Inspector`, `Meter mele ondu-vare-aa?! Adu weekend-alli nanna rate. Hm. Yaaru mukhada mele helirlilla. Certificate approved, with respect.`), e.g.story.bond(`Ramanna`, 1)), await e.say(`Auto Ramanna`, `Hah! Enthusiastic meter. Certified enthusiasm. Baa Arjun, tea on the house. Tea yaavaglu on the house. Sakkare maathra extra.`);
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
    async run(e) {
      let t = e.g;
      e.music(`explore`);
      let n = e.npc(`gopal`, Og(`teaStall`, 2.2, 20), `Gopal Uncle`);
      n.idle(`talk`);
      let r = e.critical(e.vehicle(`delivery`, Og(`teaStall`, 4, -60), !0, 5), `The scooter`),
        i = e.play(1);
      i && (await e.cutscene(async () => {
        let r = (e, t, n) => {
            let r = K(`teaStall`),
              i = (r.ry ?? 0) + Math.PI;
            return new N(r.x + e * Math.cos(i) + n * Math.sin(i), t, r.z - e * Math.sin(i) + n * Math.cos(i));
          },
          i = e.clear(r(-0.5, 0, 3.2).x, r(-0.5, 0, 3.2).z),
          a = e.clear(r(1.3, 0, 3.2).x, r(1.3, 0, 3.2).z);
        t.player.teleport(new N(i.x, 0.15, i.z), Math.atan2(a.x - i.x, a.z - i.z)), n.walker.teleport(new N(a.x, 0.15, a.z), Math.atan2(i.x - a.x, i.z - a.z)), n.face(i.x, i.z), await e.establish(n.position), e.shot(r(0.4, 2.9, 6), r(0.4, 0.9, 3.2)), await e.say(`Gopal Uncle`, `Young man! Dina aa delivery scooter odsthiya. So you know. Ee ward-ina prathi bump, ninna spine-ge gottu.`), await e.say(`Gopal Uncle`, `I am a retired road engineer. Thirty years. Now full-time pothole historian. Nanna hatra ondu census ide. Four stations. Measure maadakke ondu instrument beku.`), await e.say(`Gopal Uncle`, `Neene instrument. Prathi ondralli ride maadu. Feel aagovashtu slow, brave aagovashtu quick. Ninna suspension nanna ruler.`), await e.say(`Arjun`, `Uncle, naanu delivery boy, ruler alla.`), await e.say(`Gopal Uncle`, `Bangalore-alli, eradu same job, maga.`);
      }));
      let a = K(`teaStall`),
        o = [...map12].filter(e => e.r > 0.35).sort((e, t) => Math.hypot(e.x - a.x, e.z - a.z) - Math.hypot(t.x - a.x, t.z - a.z)),
        s = [],
        c = {
          x: a.x,
          z: a.z
        };
      for (; s.length < 4 && o.length;) {
        o.sort((e, t) => Math.hypot(e.x - c.x, e.z - c.z) - Math.hypot(t.x - c.x, t.z - c.z));
        let e = o.find(e => Math.hypot(e.x - c.x, e.z - c.z) > 35 && s.every(t => Math.hypot(t.x - e.x, t.z - e.z) > 30));
        if (!e) break;
        s.push(e), c = e, o.splice(o.indexOf(e), 1);
      }
      let l = [[`Grade B`, `"Swallowed a chappal. Not mine."`], [`Grade A`, `"Rain-fed. Fish may be living here."`], [`Grade C`, `"Respectable. Medium-size. Good manners."`], [`Grade A+`, `"This is not a pothole. This is a gazetteer."`]];
      i ? await e.reach(r.position, `Get on <b>the scooter</b>`, {
        on: r,
        radius: 3
      }) : e.place(Og(`teaStall`, 6, -60), r), e.failIf(() => r.upsideDown ? `The census is over. The instrument fell off.` : null);
      let u = e.timer(220, `Gopal Uncle got tired of waiting and wrote another letter.`);
      e.checkpoint(1);
      let d = 0;
      for (let n of s) {
        d++, await e.reach({
          x: n.x,
          z: n.z
        }, `Ride over <b>pothole ${d} of ${s.length}</b>`, {
          radius: Math.max(3, n.r + 1.8),
          on: r,
          kind: `objective`
        }), e.sfx(`pickup`);
        let i = l[d - 1] ?? l[0];
        t.hud.toast(`Pothole ${d}: ${i[0]} · ${i[1]}`, 3500), t.hud.notify(`Gumpu`, `Gopal Uncle`, `Station ${d}: ${i[0]}. ${i[1].replace(/"/g, ``)} Continue.`);
      }
      u(), await e.reach(`teaStall`, `Park at the tea stall and walk to <b>Gopal Uncle</b>`, {
        radius: 6,
        on: `foot`
      }), await e.cutscene(async () => {
        e.face(n), e.over(t.player.position, n.position), await e.say(`Gopal Uncle`, `Excellent data. Thirty years hinde repair maadthidde. Ivaga archive maadthini.`), await e.say(`Arjun`, `Uncle, ward-ge helidra?`), await e.say(`Gopal Uncle`, `Thirty-one complaints. Ondu reply. Avru ondu pothole kalsidru. Free of charge. Nanna mane munde ide.`), await e.say(`Gopal Uncle`, `Thogo. Research-ge two hundred rupees. Petrol-ge kharchu maadbeda; pothole-ge innu bega thalputhiya.`);
      });
    }
  }],
  Mg = null,
  Ng = 0,
  Pg = 0;
function Fg(e = 1300) {
  let t = performance.now();
  t - Pg < 500 && Mg?.classList.contains(`on`) ? (clearTimeout(Ng), Ng = window.setTimeout(Ig, e)) : (Pg = t, Mg || (Mg = document.createElement(`div`), Mg.className = `nu-saving`, Mg.setAttribute(`role`, `status`), Mg.setAttribute(`aria-label`, `Saving`), Mg.innerHTML = `<i></i><span>Saving</span>`, (document.getElementById(`ui`) ?? document.body).append(Mg)), Mg.offsetWidth, Mg.classList.add(`on`), clearTimeout(Ng), Ng = window.setTimeout(Ig, e));
}
function Ig() {
  Mg?.classList.remove(`on`);
}
function Lg() {
  let e = () => ({
      v: 1,
      next: 0,
      money: 0,
      bonds: {},
      side: []
    }),
    t = menus16();
  return {
    save: t.save ? {
      ...e(),
      ...t.save
    } : e(),
    restored: t.restored
  };
}
var Rg = new N(),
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
  },
  Vg = class {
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
    constructor(e) {
      this.g = e;
      let t = e.q;
      t.has(`mission`) && (this.save.next = Number(t.get(`mission`))), e.money = this.save.money, e.hud.setMoney(e.money), e.tickers.add(t => {
        if (!this.inbox.length || this.current || e.locked || (this.inboxT -= t) > 0) return;
        let n = this.inbox.shift();
        e.hud.notify(n.app, n.title, n.body), this.inboxT = 14;
      }), Object.assign(window, {
        __story: this
      }), menus31();
    }
    runBonds = new Map();
    bond(e, t) {
      this.save.bonds[e] = (this.save.bonds[e] ?? 0) + t, this.current && this.runBonds.set(e, (this.runBonds.get(e) ?? 0) + t), this.g.hud.bond(e, t);
    }
    hasProgress() {
      return this.save.next > 0 || !!this.save.opened || !!this.save.cp || this.save.money > 0;
    }
    newGame() {
      let e = this.g.q;
      this.save = {
        v: 1,
        next: e.has(`mission`) ? Number(e.get(`mission`)) : 0,
        money: 0,
        bonds: {},
        side: []
      }, this.g.money = 0, this.g.hud.setMoney(0), this.persist(!0);
    }
    persist(e = !1) {
      if (this.quick) return !1;
      this.save.money = Math.max(0, this.g.money), this.save.v = 1;
      let t = menus27(this.save);
      return t && !e && Fg(), t;
    }
    canRest() {
      let e = this.g;
      return this.current || e.locked || e.ride ? (e.hud.toast(this.current ? `Not now. Finish what you are doing first.` : `Not now.`), !1) : !0;
    }
    restAtPG() {
      let e = map10.pg;
      this.save.pos = {
        x: e.x,
        z: e.z,
        ry: e.ry ?? 0
      }, this.save.cp = void 0, this.save.hour = this.pinned(), this.persist();
    }
    saveHere() {
      let e = this.g;
      if (this.quick) return `Quick Play keeps no story save. Start the story from Play on the title screen.`;
      let t = `Could not save: this browser is not keeping game data (a private window, or storage full or blocked). Progress lasts until you close the tab.`;
      if (this.current || e.locked) return this.persist() ? this.save.cp ? `Saved. Continue picks this mission up at its last checkpoint.` : `Saved. Continue starts this mission from the top.` : t;
      let n = window.__int?.current,
        r = n ? map10[n] : void 0;
      return this.save.pos = r ? {
        x: r.x,
        z: r.z,
        ry: r.ry ?? 0
      } : this.here(), this.save.cp = void 0, this.save.hour = this.pinned(), this.persist() ? r ? `Saved. Continue starts you at the door outside.` : `Saved. Continue starts you right here.` : t;
    }
    here() {
      let e = this.g.playerPos;
      return {
        x: +e.x.toFixed(2),
        z: +e.z.toFixed(2),
        ry: +this.g.player.heading.toFixed(3)
      };
    }
    pinned() {
      return this.g.q.has(`hour`) ? null : this.g.weather.fixedHour;
    }
    begin() {
      let e = this.g,
        t = e.q;
      if (e.quickPlay || t.has(`quick`) || gf.jump) {
        this.quickStart();
        return;
      }
      this.loaded.restored && (this.loaded.restored = !1, e.hud.toast(`Your save was damaged, so the backup copy was loaded.`, 5e3));
      let n = vg[this.save.next],
        r = this.save.cp;
      if (!t.has(`mission`) && r) {
        let n = [...vg, ...jg].find(e => e.id === r.id);
        if (n) {
          e.money = r.money, e.hud.setMoney(e.money), this.checkpoint = {
            n: r.n,
            money: r.money
          }, r.hour !== null && !t.has(`hour`) && (e.weather.fixedHour = r.hour), new Sh(e).place(r.pos), this.run(n, r.n);
          return;
        }
      }
      !t.has(`mission`) && this.save.pos && this.save.next > 0 && new Sh(e).place(this.save.pos), n && (this.save.next === 0 || n.auto) ? this.run(n) : this.offerNext();
    }
    async ending() {
      let e = this.g;
      if (this.save.ended) return;
      this.save.ended = !0, analytics3(`chapter_completed`), this.persist(), this.current = current3, this.clearOffer();
      let t = this.kit = new Sh(e);
      try {
        await Dg(t);
      } catch (e) {
        e instanceof ah || console.error(e);
      } finally {
        t.end(), this.current = null, this.resetScene(), e.hud.show(!0), this.save.pos = this.here(), this.save.hour = null, this.save.cp = void 0, this.persist();
      }
    }
    sideOpen() {
      return jg.filter(e => this.save.next >= (e.unlock ?? 0) && !this.save.side.includes(e.id));
    }
    offerNext() {
      this.clearOffer();
      let e = this.g,
        t = vg[this.save.next],
        n = [...(t ? [{
          m: t,
          side: !1
        }] : []), ...this.sideOpen().map(e => ({
          m: e,
          side: !0
        }))],
        r = e.playerPos;
      for (let {
        m: t,
        side: i
      } of n) {
        let n = K(t.start),
          a = {
            x: n.x,
            z: n.z,
            kind: i ? `story` : `objective`,
            label: i ? `Side: ${t.title}` : t.title,
            low: !0
          };
        e.markers.push(a), this.offers.push({
          m: t,
          side: i,
          blip: a,
          beacon: e.beacon(n.x, n.z, i ? 10189823 : 16756782, !i),
          armed: !i || Math.hypot(r.x - n.x, r.z - n.z) > 5
        });
      }
      let i = t ? t.hint.trim().replace(/\.$/, ``) : ``;
      e.hud.setObjective(t ? `Next: <b>${t.title}</b>. ${i.charAt(0).toUpperCase()}${i.slice(1)}. Follow the <b>gold marker</b>.` : `Chapter 1 complete. Keep exploring Koramangala: side stories are marked in purple. Next: Chapter 2, 100 Feet Road.`);
      let a = this.offers,
        o = a.find(e => !e.side),
        s = o?.beacon.getObjectByName(`pillar`),
        c = 99;
      e.tickers.add(t => {
        if (this.current || this.offers !== a) return !0;
        let n = e.playerPos;
        if (o) {
          let r = e.hud.minimap.target === o.blip;
          if (s && (s.visible = r), !r) this.offerRoute && (e.route === this.offerRoute && (e.route = void 0), this.offerRoute = void 0, c = 99);else if ((c += t) > 1.5) {
            c = 0;
            let t = Math.hypot(n.x - o.blip.x, n.z - o.blip.z) > 25;
            (!this.offerRoute || e.route === this.offerRoute || !e.route) && (this.offerRoute = t ? hud19(n.x, n.z, o.blip.x, o.blip.z) : void 0, e.route = this.offerRoute);
          }
        }
        for (let t of a) {
          let r = Math.hypot(n.x - t.blip.x, n.z - t.blip.z);
          if (!t.armed) r > 5 && (t.armed = !0);else if (r < 3.5 && (!e.ride || Math.abs(e.ride.speed) < 2) && !e.locked) return this.run(t.m), !0;
        }
      });
    }
    offerRoute;
    clearOffer() {
      for (let e of this.offers) {
        e.beacon.removeFromParent();
        let t = this.g.markers.indexOf(e.blip);
        t >= 0 && this.g.markers.splice(t, 1);
      }
      this.offers = [], this.offerRoute && this.g.route === this.offerRoute && (this.g.route = void 0), this.offerRoute = void 0;
    }
    replayable() {
      return vg.slice(0, this.save.next).map((e, t) => ({
        index: t,
        id: e.id,
        title: e.title
      }));
    }
    replay(e) {
      if (e === -1) return this.replayOpening();
      let t = vg[e];
      return !t || e >= this.save.next ? !1 : (this.kit && this.current && (this.kit.end(), this.current = null), this.resetScene(), this.g.police.clear(), this.run(t, 0, !0), !0);
    }
    replayOpening() {
      let e = this.g;
      if (this.current || e.ride || e.locked) return e.hud.toast(e.ride ? `Park and get off first.` : `Finish this mission first.`), !1;
      let t = e.player.position.clone(),
        n = e.player.heading,
        r = this.kit = new Sh(e);
      return this.current = current2, this.clearOffer(), ig(r, !0).catch(e => {
        e instanceof ah || console.error(e);
      }).finally(() => {
        r.end(), this.current = null, e.player.teleport(t, n), e.player.setActive(!0), e.player.rig.root.visible = !0, e.hud.show(!0), this.resetScene(), this.offerNext();
      }), !0;
    }
    quick = !1;
    async quickStart() {
      let e = this.g;
      this.quick = !0, e.q.has(`hour`) || (e.weather.fixedHour = 17.2);
      let t;
      for (let n = 0; n < 40 && !(t = e.r.scene.children.find(e => e.name === `stunt ramp`)); n++) await new Promise(e => setTimeout(e, 100));
      if (t) {
        let n = Math.sin(t.rotation.y),
          r = Math.cos(t.rotation.y),
          i = query14(t.position.x - n * 3, t.position.z - r * 3),
          a = 14;
        for (let e = 20; e >= 14; e -= 2) {
          let o = !0;
          for (let a = 3; a <= e && o; a++) query14(t.position.x - n * a, t.position.z - r * a) !== i && (o = !1);
          if (o) {
            a = e;
            break;
          }
        }
        let o = t.position.x - n * a,
          s = t.position.z - r * a;
        e.player.teleport(new N(o - r * 1.6, 0.3, s + n * 1.6), t.rotation.y);
        let c = e.spawnVehicle(`scooter`, new N(o, 0, s), t.rotation.y, 7);
        e.enterVehicle(c), e.cam.yaw = t.rotation.y + Math.PI, e.cam.snap();
      }
      gf.jump ? e.hud.toast(`Challenge: your friend jumped ${gf.jump} m off this ramp. Beat it! (The story starts from Play on the title screen.)`, 9e3) : e.hud.toast(`Quick Play: the ramp is straight ahead. Press P for delivery gigs, M for the map. The story starts from Play on the title screen.`, 9e3);
    }
    async run(e, t = 0, n = !1) {
      if (this.current) return;
      this.clearOffer(), this.g.hud.clearWaypoint(), this.current = e;
      let r = this.kit = new Sh(this.g);
      r.from = t, r.tries = this.fails.key.startsWith(`${e.id}#`) ? this.fails.n : 0, (e.id === `first-order` || r.tries >= 2) && (r.starCap = 1.4), this.runInfo = {
        from: t,
        replay: n
      };
      let i = jg.includes(e),
        a = {
          id: e.id,
          index: vg.indexOf(e),
          side: i,
          replay: n,
          checkpoint: t > 0
        },
        o = performance.now();
      analytics3(`mission_started`, a);
      let s = t ? this.checkpoint.money : this.g.money,
        c = this.g.time,
        l = this.g.health,
        u = 0,
        d = () => this.current !== e || (u += Math.max(0, p - this.g.health), p = this.g.health, !1),
        p = l;
      this.g.tickers.add(d), t || this.runBonds.clear(), t || (this.checkpoint = {
        n: 0,
        money: this.g.money
      }), r.onCheckpoint = t => {
        this.checkpoint = {
          n: t,
          money: this.g.money
        }, !n && (this.save.cp = {
          id: e.id,
          n: t,
          money: this.g.money,
          pos: this.here(),
          hour: this.pinned()
        }, this.persist());
      }, this.g.hud.setObjective(null);
      try {
        await Promise.all([e.title && (!e.lateCard || t) ? this.g.hud.missionStart(e.title, t ? `From the checkpoint` : e.subtitle) : null, character12(character2)]), await e.run(r, this), r.end(), this.calmUntil = this.g.time + 30, this.g.police.clear(), e.keepHour || this.baseHour(), audio23.music(`none`), audio23.sting(`passed`), e.reward && !n && this.g.addMoney(e.reward);
        let s = this.g.time - c,
          l = (this.save.best ??= {})[e.id];
        !t && !n && (!l || s < l) && (this.save.best[e.id] = s);
        let d = e => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, `0`)}`,
          p = [...this.runBonds].filter(([, e]) => e).map(([e, t]) => `${e} ${t > 0 ? `+` : ``}${t}`).join(` · `),
          m = [`Time ${d(s)}${l && !t ? s < l ? ` · new best` : ` · best ${d(l)}` : ``}`, u > 0.05 ? `Health lost ${Math.round(u * 100)}%` : `Not a scratch`, p].filter(Boolean).join(`   ·   `);
        if (await this.g.hud.missionPassed(e.title, n ? 0 : e.reward, m), analytics3(`mission_completed`, {
          ...a,
          secs: Math.round((performance.now() - o) / 1e3)
        }), n || hud2.add(`missions`), this.current = null, this.fails = {
          key: ``,
          n: 0
        }, !n) {
          i ? this.save.side.push(e.id) : this.save.next = vg.indexOf(e) + 1, this.save.cp = void 0, this.save.pos = this.here(), this.save.hour = this.pinned(), this.persist(), this.g.hud.toast(`Progress saved`);
          for (let [t, n, r] of e.texts ?? []) this.inbox.push({
            app: t,
            title: n,
            body: r
          });
          this.inboxT = 10, e.after && (await e.after(this.g)), e.finale && (await this.ending()), this.save.pos = this.here(), this.persist();
        }
        if (n || i ? this.offerNext() : this.begin(), !this.current) {
          let e = this.offers.find(e => !e.side),
            t = this.g.playerPos;
          if (e) {
            let n = Math.hypot(t.x - e.blip.x, t.z - e.blip.z),
              r = n > 25 ? hud3(t.x, t.z, e.blip.x, e.blip.z) : null;
            if (r && r.length > 1) {
              n = Math.hypot(r[0][0] - t.x, r[0][1] - t.z);
              for (let e = 1; e < r.length; e++) n += Math.hypot(r[e][0] - r[e - 1][0], r[e][1] - r[e - 1][1]);
            }
            this.g.hud.toast(`Next mission: ${e.m.title} · ${hud5(n)} away. Follow the gold marker.`, 5200);
          }
        }
      } catch (t) {
        if (r.end(), this.kit !== r || (this.current = null, this.resetScene(), t instanceof ah)) return;
        let n = t instanceof ih ? t.message.toLowerCase().replace(/[^a-z ]/g, ``).trim().split(/\s+/).slice(0, 4).join(`-`).slice(0, 32) : `error`;
        analytics3(`mission_failed`, {
          ...a,
          reason: `other`,
          cause: n,
          secs: Math.round((performance.now() - o) / 1e3)
        }), hud2.add(`failed`), t instanceof ih || console.error(t), this.g.police.clear(), this.g.money = Math.min(this.g.money, s), this.g.hud.setMoney(this.g.money), audio23.sting(`failed`), await this.g.hud.missionFailed(t instanceof ih ? t.message : `Something went wrong.`), await this.retryPrompt(e);
      }
    }
    baseHour() {
      let e = this.g.q;
      this.g.weather.fixedHour = e.has(`hour`) ? Number(e.get(`hour`)) : null;
    }
    resetScene() {
      let e = this.g;
      e.locked = !1, e.camShot = null, e.hud.letterbox(!1), e.hud.timer(null), e.hud.fare(null), e.hud.rating(null), this.baseHour(), e.weather.targetRain = 0, audio23.music(`none`);
    }
    async retryPrompt(e) {
      if (this.retrying) return;
      this.retrying = !0;
      let t = this.checkpoint.n,
        n = `${e.id}#${t}`;
      this.fails = this.fails.key === n ? {
        key: n,
        n: this.fails.n + 1
      } : {
        key: n,
        n: 1
      };
      let r = Math.max(0, ...[...e.run.toString().matchAll(/checkpoint\((\d+)\)/g)].map(e => Number(e[1]))),
        i = [...(this.fails.n >= 3 && t < r ? [`Skip this part`] : []), ...(t > 0 ? [`Retry from checkpoint`, `Restart mission`, `Quit mission`] : [`Retry mission`, `Quit mission`])],
        a = await this.g.hud.choice(`Try again?`, i);
      this.retrying = !1;
      let o = i[a];
      if (o === `Quit mission`) {
        this.g.police.clear(), this.save.cp = void 0, this.persist(), this.offerNext();
        return;
      }
      await this.g.hud.fade(!0, 500), this.g.police.clear(), this.g.health = Math.max(this.g.health, 1), this.g.hud.setHealth(this.g.health), o === `Retry from checkpoint` || o === `Skip this part` ? this.g.money = this.checkpoint.money : this.g.money = Math.max(this.g.money, this.checkpoint.money), this.g.hud.setMoney(this.g.money);
      let s = o === `Skip this part` ? t + 1 : o === `Retry from checkpoint` ? t : 0;
      o === `Skip this part` && (this.checkpoint = {
        n: s,
        money: this.g.money
      }, this.fails = {
        key: ``,
        n: 0
      }), s || this.toStart(e), setTimeout(() => this.g.hud.fade(!1, 500), 250), this.run(e, s, this.runInfo.replay);
    }
    toStart(e) {
      this.g.ride && this.g.exitVehicle();
      let t = K(e.start);
      this.g.player.teleport(new N(t.x, 0.15, t.z), (t.ry ?? 0) + Math.PI), this.g.cam.yaw = this.g.player.heading + Math.PI, this.g.cam.snap();
    }
    restartMission() {
      this.endSlowMo(!0);
      let e = this.current;
      if (!this.kit || !e || e === current2 || e === current3) return;
      this.kit.end(), this.current = null, this.resetScene(), this.g.police.clear(), this.toStart(e);
      let t = this.runInfo.replay;
      setTimeout(() => this.run(e, 0, t), 50);
    }
    busy = !1;
    async wasted(e) {
      if (!this.busy) {
        this.busy = !0, this.g.police.cancelArrest();
        try {
          await this.knockout(`Rain Tree Hospital`, `hospital`, 500, e === `lake` ? `A fisherman hauled you out of Sampige Kere. Rain Tree Hospital: ₹500, two injections and a lecture about lake water.` : `You wake up at Rain Tree Hospital. The bill: ₹500 and a lecture about helmets.`);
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
      let e = this.g;
      this.bustWord?.close();
      let t = this.bustWord = e.hud.knockWord(`Busted`, !0);
      audio23.play(`sting-wasted`, {
        vol: 0.75
      });
      let n = 0;
      e.tickers.add(r => this.bustWord !== t || (n += r, e.r.satMul = 1 - 0.75 * Math.min(n / 1.6, 1), !1));
    }
    bustCancel() {
      let e = this.bustWord;
      e && (this.bustWord = null, e.close(), this.g.r.satMul = 1);
    }
    async busted() {
      let e = this.bustWord;
      if (this.bustWord = null, this.busy) {
        e?.close(), this.g.r.satMul = 1;
        return;
      }
      if (!this.canBust()) {
        e?.close(), this.g.r.satMul = 1, this.g.police.clear();
        return;
      }
      this.busy = !0;
      let t = this.g.police.why;
      try {
        await this.knockout(`Challan!`, `policeOutpost`, 1e3, `Inspector Nanju writes you a challan for ₹1,000. "Thirty-two, Arjun. Thirty-two."`, e), this.g.police.clear();
      } finally {
        this.busy = !1;
      }
      (this.bustTips = (this.bustTips ?? 0) + 1) <= 2 && this.g.hud.beat(`How to lose the police`, `${t ? `Wanted for: ${t.toLowerCase()}. ` : ``}Keep moving and get out of their sight; leave the red circle on the map. Police caps and the Adjust Maadi garage take stars off. One star is only a fine.`, `info`);
    }
    vehicleSunk(e) {
      this.g.hud.toast(`Your ride is now part of the lake ecosystem.`), setTimeout(() => {
        this.g.vehicles.has(e) && this.g.ride !== e && this.g.removeVehicle(e);
      }, 1500);
    }
    slow = null;
    slowMo(e) {
      let t = this.g;
      this.endSlowMo(), t.locked = !0;
      let n = t.playerPos.clone();
      n.y += t.ride ? 0.9 : 1.1;
      let r = t.r.camera.position.clone(),
        i = r.clone().sub(n).setY(0);
      i.lengthSq() < 0.01 && i.set(-Math.sin(t.playerHeading), 0, -Math.cos(t.playerHeading)), i.normalize();
      let a = occluders2.some(e => e.y1 - e.y0 > 3 && Math.hypot(e.x - n.x, e.z - n.z) < e.r + 6),
        o = a ? 1 : 3.2,
        s = a ? 5 : 4.2,
        c = {
          from: r.clone(),
          to: n.clone(),
          t: 0
        },
        l = {
          shot: c,
          aborted: !1,
          done: !1
        };
      this.slow = l, t.camShot = c, audio23.play(`sting-wasted`, {
        vol: e ? 0.75 : 1
      });
      let u = 0;
      return new Promise(e => {
        let a = () => {
          l.done || (l.done = !0, e(!l.aborted));
        };
        setTimeout(() => {
          l.done || (this.endSlowMo(), a());
        }, 6e3), t.tickers.add(e => {
          if (this.slow !== l) return a(), !0;
          u += e / Math.max(t.timeScale, 0.05);
          let d = Math.min(u / 0.35, 1);
          t.timeScale = 1 - 0.72 * d, t.r.satMul = 1 - 0.88 * Math.min(u / 0.9, 1);
          let f = 1 - (1 - Math.min(u / 2.6, 1)) ** 3;
          c.from.copy(r).addScaledVector(i, s * f), c.from.y += o * f;
          let p = c.from.x - n.x,
            m = c.from.y - n.y,
            h = c.from.z - n.z,
            g = Math.hypot(p, m, h);
          if (g > 0.5) {
            let e = {
                x: p / g,
                y: m / g,
                z: h / g
              },
              r = Math.min(t.phys.sweepStatic(n, e, g), occluders(n, e, g));
            r < g && c.from.set(n.x + e.x * Math.max(0.6, r - 0.35), n.y + e.y * Math.max(0.6, r - 0.35), n.z + e.z * Math.max(0.6, r - 0.35));
          }
          let playerPos3 = t.playerPos;
          return c.to.lerp(Rg.set(playerPos3.x, playerPos3.y + (t.ride ? 0.9 : 1.1), playerPos3.z), Math.min(1, e / Math.max(t.timeScale, 0.05) * 3)), u >= 1.45 && a(), !1;
        });
      });
    }
    endSlowMo(e = !1) {
      let t = this.g,
        n = this.slow;
      t.timeScale = 1, t.r.satMul = 1, n && (this.slow = null, t.camShot === n.shot && (t.camShot = null), e && (n.aborted = !0, t.locked = !1));
    }
    async knockout(e, t, n, r, i = null) {
      let a = this.g,
        o = t === `policeOutpost`,
        s = i ?? a.hud.knockWord(o ? `Busted` : `Wasted`, o);
      if (!i && !(await this.slowMo(o))) {
        s.close();
        return;
      }
      let c = this.slow?.shot,
        l = this.current;
      l && analytics3(`mission_failed`, {
        id: l.id,
        index: vg.indexOf(l),
        side: jg.includes(l),
        reason: o ? `busted` : `wasted`,
        cause: o ? `busted` : `wasted`
      }), hud2.add(o ? `busted` : `hospital`), l && hud2.add(`failed`);
      let u = !1;
      try {
        this.kit && this.current && (this.kit.end(), this.current = null, this.resetScene()), a.locked = !0, c && (a.camShot = c);
        try {
          await a.hud.fade(!0, 900);
        } finally {
          this.endSlowMo();
        }
        a.ride && a.exitVehicle();
        let i = map10[t],
          o = window.__int?.spawnAt(t === `policeOutpost` ? `police` : t);
        a.player.teleport(new N(o?.x ?? i.x, 0.15, o?.z ?? i.z), o ? o.ry : (i.ry ?? 0) + Math.PI), a.player.loco = !0, a.cam.yaw = a.player.heading + Math.PI, a.cam.snap(), a.police.clear(!0);
        let d = Math.min(n, a.money);
        a.money -= d, a.hud.setMoney(a.money), a.hud.toast(r, 5e3);
        let f = t === `policeOutpost` ? `Challan` : `Hospital bill`;
        s.info(d > 0 ? `${f} ₹${d.toLocaleString(`en-IN`)}` : t === `policeOutpost` ? `Challan waived: empty pockets, stern warning` : `Bill waived: the doctor felt sorry for you`, `${t === `policeOutpost` ? `You wake at the police outpost` : `You wake at ${e}`}. Weapons kept.`, !!l), await new Promise(e => setTimeout(e, 1700)), s.close(), await a.hud.fade(!1, 900), u = !0;
      } finally {
        u || (s.close(), this.endSlowMo(), a.camShot === c && (a.camShot = null), a.player.loco = !0, a.hud.fade(!1, 300)), a.locked = !1;
      }
      this.persist(), l ? (this.g.health = 1, this.g.hud.setHealth(1), await this.retryPrompt(l)) : this.offerNext();
    }
  },
  Hg = 2388602,
  Ug = [[`Maroon`, 8004915], [`Sky blue`, 9417946], [`Mustard`, 13015604], [`Bottle green`, 3103290], [`Black`, 2236966], [`White`, 15526886], [`Navy`, 2569562], [`Coral pink`, 14251887], [`Grey melange`, 9080210], [`Match-day red`, 11541540], [`Teal`, 2388602], [`Lavender`, 10654918]],
  Wg = [`Branded look, local price, saar!`, `Two-hundred? Ayyo, one-ninety-nine, final.`, `Mall-alli five thousand. Illi one-ninety-nine. Same cloth, guru.`, `Size free-size. Everyone is free-size.`],
  Gg = class {
    g;
    save;
    persist;
    at;
    vendor = null;
    constructor(e, t, n) {
      this.g = e, this.save = t, this.persist = n;
      let r = map10.mallBusStop ?? map10.mall,
        i = r.ry ?? 0,
        a = rp(r.x + Math.cos(i) * 11, r.z - Math.sin(i) * 11, 1.6),
        o = rp(r.x + Math.cos(i) * 11, r.z - Math.sin(i) * 11, 2.7);
      this.at = {
        x: a.x,
        z: a.z
      };
      let s = (e, t) => new N(o.x + Math.cos(o.ry) * e + Math.sin(o.ry) * t, 0, o.z - Math.sin(o.ry) * e + Math.cos(o.ry) * t),
        c = [],
        l = (e, t, n, r, i, a) => {
          let l = new D(e, t, n);
          l.rotateY(o.ry);
          let u = s(r, a);
          l.translate(u.x, i, u.z), c.push(l);
        };
      l(1.5, 0.04, 0.7, 0, 0.92, 0);
      for (let e of [-0.7, 0.7]) for (let t of [-0.3, 0.3]) l(0.04, 0.77, 0.04, e, 0.535, t);
      for (let e of [-0.85, 0.85]) l(0.035, 1.9, 0.035, e, 1.1, -0.42);
      l(1.74, 0.03, 0.03, 0, 2.03, -0.42);
      let u = new A(bufferGeometryUtils(c), new M({
        color: 5922406,
        roughness: 0.6,
        metalness: 0.4
      }));
      u.name = `tee stall`, u.castShadow = !0, e.r.scene.add(u);
      {
        let t = s(0, -0.1),
          n = {
            x: 0,
            y: Math.sin(o.ry / 2),
            z: 0,
            w: Math.cos(o.ry / 2)
          };
        e.phys.world.createCollider(vehicle4.ColliderDesc.cuboid(0.85, 0.5, 0.5).setTranslation(t.x, 0.65, t.z).setRotation(n).setCollisionGroups(vehicle3(vehicle5.STATIC, 65535)));
      }
      let d = new Ee(new D(1, 1, 1), new M({
          roughness: 0.92
        }), 17),
        f = new me(),
        p = new k().setFromAxisAngle(new N(0, 1, 0), o.ry),
        m = new O(),
        h = 0;
      for (let e = 0; e < 5; e++) d.setMatrixAt(h, f.compose(s((e - 2) * 0.33, -0.42).setY(1.72), p, new N(0.3, 0.5, 0.02))), d.setColorAt(h++, m.setHex(Ug[e * 5 % Ug.length][1]));
      for (let e = 0; e < 4; e++) for (let t = 0; t < 3; t++) d.setMatrixAt(h, f.compose(s((e - 1.5) * 0.36, 0.05).setY(0.97 + t * 0.05), p, new N(0.3, 0.045, 0.24))), d.setColorAt(h++, m.setHex(Ug[(e * 3 + t * 7 + 2) % Ug.length][1]));
      d.count = h, d.name = `tee stacks`, e.r.scene.add(d);
      let g = vp(e, {
        pos: new N(o.x, 0, o.z),
        normal: new N(),
        ry: o.ry + Math.PI
      }, xp(`RAJU T-SHIRTS`, `branded look · local price · ₹199 only`, `#1d3a7a`, `#ffe36a`), 1.4, 0.45, 2.15);
      g.material.side = 2, e.markers.push({
        x: a.x,
        z: a.z,
        kind: `shop`,
        label: `Raju T-shirts (₹199)`
      }), t.outfit !== void 0 && e.player.rig.setGarments?.(t.outfit), e.tickers.add(() => {
        this.keepVendor(o);
      });
    }
    keepVendor(e) {
      let t = this.g,
        n = Math.hypot(t.playerPos.x - e.x, t.playerPos.z - e.z);
      if (n < 60 && !this.vendor) {
        let n = e.x - Math.sin(e.ry) * 0.9,
          r = e.z - Math.cos(e.ry) * 0.9;
        this.vendor = new npc16(t, {
          ...cast2(4242),
          model: `ped_mechanic`,
          top: 4157360,
          bottom: -1
        }, new N(n, 0.2, r), e.ry + Math.PI), this.vendor.name = `Raju`;
      } else n > 80 && this.vendor && (this.vendor.dispose(), this.vendor = null);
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
      let e = this.g,
        t = Math.floor(Date.now() / 864e5),
        n = this.save.outfit ?? Hg,
        r = (e, t) => Math.abs((e >> 16) - (t >> 16)) + Math.abs((e >> 8 & 255) - (t >> 8 & 255)) + Math.abs((e & 255) - (t & 255)) < 90,
        i = Ug.filter(([, e]) => !r(e, n)),
        a = [0, 1, 2].map(e => i[(t * 7 + e * 5 + (this.save.outfit ?? 0)) % i.length]);
      e.locked = !0;
      let o = 3;
      try {
        o = await e.hud.choice(`Raju T-shirts: which colour?`, [...a.map(([e]) => `${e} · ₹199`), `Keep my shirt`]);
      } finally {
        e.locked = !1;
      }
      if (o >= 3) return;
      if (e.money < 199) {
        e.hud.say(`Raju`, `Kaasu illa-aa? Ondu delivery maadkondu baa, maga. Shirt illi ne irutthe.`, 2800);
        return;
      }
      e.addMoney(-199), audio23.play(`coin`);
      let [s, c] = a[o];
      e.hud.fade(!0, 250), await new Promise(e => setTimeout(e, 300)), e.player.rig.setGarments?.(c), this.save.outfit = c, this.persist(), hud2.add(`shirts`), await e.hud.fade(!1, 350), e.hud.toast(`${s} T-shirt · −₹199 · looking sharp, maga`), await e.hud.say(`Raju`, Wg[Math.floor(Math.random() * Wg.length)], 2400);
    }
  },
  Kg = new Set([`scooter`, `delivery`, `motorbike`, `policeBike`]),
  qg = e => !!e && Kg.has(e.model.kind),
  Jg = () => rp(...map6(map11.darkStore), 1.4, `TenMinit dark store`),
  Yg = (e, t) => np(e, t) * 1.3;
function Xg(e, t, n) {
  let r = 0;
  e.every(i => {
    let a = e.g.ride,
      o = a ? Math.abs(a.speed) : 0;
    a && r - o > 4.5 ? t(r - o) : a && n && i > 0 && n((r - o) / i, i), r = o;
  });
}
function Zg(e, t, n) {
  let r = pp(e.g, 35, 85, !0),
    i = e.npc(cast2(t, n), {
      x: r.x,
      z: r.z,
      ry: 0
    });
  return i.idle(`wave`), e.mark(() => i.position, `pickup`), e.every(() => {
    i.mode === `idle` && i.face(e.g.playerPos.x, e.g.playerPos.z);
  }), Qg(e, i), i;
}
function Qg(e, t) {
  let n = !0;
  e.failIf(() => (t.vehicle && (n = !1), n && (t.disposed || t.health <= 0) ? `Your passenger got hurt. Ride cancelled.` : null));
}
function $g(e, t) {
  e.enterVehicle(t, 1), t.model.seats.length < 2 && (e.rig.root.position.z -= 0.45);
}
async function e_(e, t, n, r, i) {
  let a = e.g,
    o = a.locked,
    s = !0,
    c = () => {
      s && (s = !1, o || (a.locked = !1));
    };
  e.onEnd(c), a.locked = !0;
  try {
    let o = a.time;
    await e.until(() => Math.abs(t.speed) < 0.4 || a.time - o > 2.5);
    let s = t.forward(),
      l = s.z,
      u = -s.x,
      half5 = t.model.half,
      f = (n.position.x - t.position.x) * l + (n.position.z - t.position.z) * u >= 0 ? 1 : -1,
      p = t.position.x + l * f * (half5.x + 0.65) - s.x * half5.z * 0.15,
      m = t.position.z + u * f * (half5.x + 0.65) - s.z * half5.z * 0.15;
    if (Math.hypot(n.position.x - p, n.position.z - m) > 0.8) {
      n.goTo(p, m, pace2);
      let t = a.time;
      await e.until(() => Math.hypot(n.position.x - p, n.position.z - m) < 0.9 || a.time - t > 5);
    }
    n.face(t.position.x, t.position.z);
    let h = String(1e3 + Math.floor(Math.random() * 9e3)).split(``).join(` `);
    return await e.say(r, `OTP ${h}, ${r === `Passenger` ? `anna` : `guru`}.`, 1900), i(), c;
  } catch (e) {
    throw c(), e;
  }
}
function t_(e) {
  e.leaveVehicle();
  let t = e.position;
  e.goTo(t.x + (Math.random() - 0.5) * 12, t.z + (Math.random() - 0.5) * 12, pace2);
}
var n_ = {
    ootago: {
      app: `OotaGo`,
      brand: `OotaGo`,
      color: `#ff8a3d`,
      blurb: `Food delivery · any ride, scooter best`,
      async run(e) {
        let t = e.g,
          n = G(menus22),
          r = G(menus34),
          i = map10[n.place],
          a = fp(i, 90, 280),
          o = Yg(i, a),
          s = Math.round((40 + o * 0.18) / 5) * 5;
        t.hud.notify(`OotaGo`, `New order · ₹${s}`, `${n.name} → ${a.label}. ${r}.`), t.hud.beat(`New order`, `Pick up ${r} at ${n.name}. Follow the route on the map.`, `go`), await e.reach(n.place, `Pick up <b>${r}</b> at <b>${n.name}</b>`, {
          radius: 5,
          slow: !0
        }), e.sfx(`pickup`), t.hud.beat(`Order picked up`, `Deliver to ${a.label} before the timer runs out`, `good`), e.say(n.name, G(menus8), 2600);
        let c = 5;
        t.hud.rating(c), e.onEnd(() => t.hud.rating(null)), Xg(e, () => {
          c = Math.max(1, c - 0.5), t.hud.rating(c), t.hud.toast(`Careful! The chutney felt that.`);
        });
        let l = Math.round(35 + o / 6.5),
          u = e.timer(l, `Customer cancelled. The dosa went cold and so did their heart.`);
        await e.reach(a, `Deliver to <b>${a.label}</b>`, {
          radius: 5,
          slow: !0
        });
        let d = u();
        return d > l * 0.4 && (c = Math.min(5, c + 0.3)), e.sfx(`drop`), e.say(`Customer`, G(menus14), 2800), {
          base: s,
          rating: c,
          note: d > l * 0.4 ? `Speedy delivery` : void 0
        };
      }
    },
    tenminit: {
      app: `KaasuPay`,
      brand: `TenMinit`,
      color: `#7cdb5a`,
      blurb: `10-minute groceries · two-wheeler`,
      async run(e, t) {
        let n = e.g,
          r = Jg(),
          i = G(menus9);
        if (n.hud.notify(`KaasuPay`, `TenMinit · Order #` + (1e3 + Math.floor(Math.random() * 9e3)), `${i}. Promise: 10 minutes. Daari says 14. Good luck.`), n.hud.beat(`New order`, `Collect the bag at the TenMinit dark store`, `go`), await e.reach(r, `Collect the bag at the <b>TenMinit dark store</b>`, {
          radius: 6
        }), !qg(n.ride)) {
          let t = e.vehicle(`delivery`, {
            x: r.x + Math.sin(r.ry) * -3.2,
            z: r.z + Math.cos(r.ry) * -3.2,
            ry: r.ry + Math.PI / 2
          }, !0, vehicles5(`delivery`, `VEH-BAG-02`, 3));
          n.hud.toast(`Picker: "Take the company scooter. Charge is 12%. Pray."`), await e.reach({
            x: t.position.x,
            z: t.position.z
          }, `Get on the <b>TenMinit scooter</b>`, {
            on: t,
            radius: 3
          });
        }
        e.sfx(`pickup`);
        let a = fp(r, 80, 240),
          o = Yg(r, a),
          s = Math.round((35 + o * 0.16) / 5) * 5;
        n.hud.beat(`Bag collected`, `Deliver to ${a.label}. Ten minutes, they promised`, `good`);
        let c = 5,
          l = i.includes(`egg`);
        n.hud.rating(c), e.onEnd(() => n.hud.rating(null)), Xg(e, () => {
          c = Math.max(1, c - 0.7), n.hud.rating(c), n.hud.toast(l ? `The eggs are now scrambled.` : `Something in the bag went crunch.`), l = !1;
        });
        let u = Math.round(30 + o / 7),
          d = e.timer(u, `Ten-minute promise broken. Customer posted a reel about it on Reelu.`);
        await e.reach(a, `Deliver groceries to <b>${a.label}</b>`, {
          radius: 5,
          slow: !0
        });
        let f = d();
        return e.sfx(`drop`), e.say(`Customer`, f > u / 2 ? `Nine minutes! Is this a dream?` : `Ten minutes is a lifestyle, not a promise. Thanks anyway.`, 2600), t.learnChance(0.15), {
          base: s,
          rating: c,
          note: f > u / 2 ? `Promise kept` : void 0
        };
      }
    },
    savari: {
      app: `Nimma Savari`,
      brand: `Nimma Savari`,
      color: `#f7d23e`,
      blurb: `Auto rides · drive an auto`,
      async run(e) {
        let t = e.g,
          n = t.ride;
        (!n || n.model.kind !== `auto`) && e.fail(`You need an auto. Try the auto stand.`);
        let r = Zg(e, Math.random() * 1e4 | 0, !0);
        t.hud.notify(`Nimma Savari`, `Passenger waving ahead`, G(menus35.hail)), t.hud.beat(`Passenger waiting`, `Pull up next to the waving passenger and stop`, `go`), e.failIf(() => np(t.playerPos, r.position) > 180 ? `Passenger got another auto.` : null), await e.reach({
          x: r.position.x,
          z: r.position.z
        }, `Pick up the <b>waving passenger</b>: pull up next to them`, {
          radius: 8,
          on: n,
          slow: !0
        });
        let i = fp(r.position, 100, 300),
          a = await e_(e, n, r, `Passenger`, () => $g(r, n));
        await e.say(`Passenger`, G([`Illi hattira, anna. Naanu daari heltini. Meter haaki.`, `Swalpa munde, anna, map-alli ide. Meter haaki.`, `Anna, barthira? Daari map-alli ide. Meter haaki, please.`]), 2600);
        let o = await e.choice(`Meter or haggle?`, [`Meter haaki (fair fare)`, `Meter mele ondu-vare (meter + half)`, `Flat ₹200, no meter`]),
          s = 1,
          c = 5;
        if (o === 1) Math.random() < 0.55 ? (s = 1.5, c = 3.5, await e.say(`Passenger`, G(menus35.okHaggle))) : (await e.say(`Passenger`, G(menus35.noHaggle)), t_(r), r.wander(), e.fail(`Passenger walked off. Haggling is an art.`));else if (o === 2) {
          let t = 30 + Yg(r.position, i) * 0.15;
          t > 120 ? (s = 200 / t, c = 4, await e.say(`Passenger`, `Two hundred-aa? Sari, sari, bega hogi.`)) : (await e.say(`Passenger`, `Idakke two hundred-aa?! Nadkondu hogthini. Health-ge olledu.`), t_(r), r.wander(), e.fail(`Passenger chose to walk.`));
        } else await e.say(`Passenger`, G(menus35.okMeter));
        a(), t.hud.beat(`Passenger on board`, `Drop them at ${i.label}. The meter is running`, `good`), e.failIf(() => t.ride === n ? null : `You abandoned your passenger. One star, lifetime.`);
        let l = 30,
          u = 8,
          d = n.position.clone();
        return e.every(e => {
          l += n.position.distanceTo(d) * 0.15, d.copy(n.position), t.hud.fare(Math.round(l * s), s > 1 ? `Meter × ${s.toFixed(1)}` : `Meter on`), (u -= e) < 0 && (u = 14 + Math.random() * 10, t.hud.say(`Passenger`, G(menus35.ride), 2600));
        }), e.onEnd(() => t.hud.fare(null)), Xg(e, () => {
          c = Math.max(1, c - 0.6), t.hud.toast(`Passenger: "Ayyo, my coffee!"`);
        }), await e.reach(i, `Drop at <b>${i.label}</b>`, {
          radius: 6,
          on: n,
          slow: !0
        }), t_(r), e.say(`Passenger`, G(menus35.drop), 2400), await e.wait(0.3), {
          base: Math.round(l * s),
          rating: c,
          note: o === 0 ? `Honest meter` : void 0
        };
      }
    },
    zippy: {
      app: `KaasuPay`,
      brand: `Zippy`,
      color: `#3cc6c0`,
      blurb: `Bike taxi · scooter or motorbike`,
      async run(e, t) {
        let n = e.g,
          r = n.ride;
        qg(r) || e.fail(`Zippy needs a bike or scooter, guru.`);
        let i = Zg(e, Math.random() * 1e4 | 0, !1);
        n.hud.notify(`KaasuPay`, `Zippy · Ride request`, `Pillion waiting nearby. Comfort rating matters. Brake gently.`), n.hud.beat(`Rider waiting`, `Pull up next to the waving rider and stop`, `go`), e.failIf(() => np(n.playerPos, i.position) > 180 ? `Rider cancelled. Took an auto. Ouch.` : null), await e.reach({
          x: i.position.x,
          z: i.position.z
        }, `Pick up your <b>Zippy rider</b>: pull up next to them`, {
          radius: 7,
          on: r,
          slow: !0
        });
        let a = await e_(e, r, i, `Rider`, () => $g(i, r));
        await e.say(`Rider`, G(menus5.board), 2600), a(), e.failIf(() => n.ride === r ? null : `You left your rider on the bike. Bold.`);
        let o = fp(i.position, 110, 300),
          s = Math.round((45 + Yg(i.position, o) * 0.15) / 5) * 5;
        n.hud.beat(`Rider on board`, `Drop them at ${o.label}. Brake gently`, `good`);
        let c = 5,
          l = 0;
        n.hud.rating(c), e.onEnd(() => n.hud.rating(null));
        let u = () => {
          l <= 0 && (l = 3, n.hud.say(`Rider`, G(menus5.brake), 2200));
        };
        return Xg(e, () => {
          c = Math.max(0, c - 1.5), n.hud.rating(c), u();
        }, (e, t) => {
          l -= t, e > 9 && (c = Math.max(0, c - t * 2.2), n.hud.rating(c), u());
        }), await e.reach(o, `Drop your rider at <b>${o.label}</b>`, {
          radius: 6,
          on: r,
          slow: !0
        }), t_(i), e.say(`Rider`, c < 2 ? `One star. Nanna spine complaint file maadthide.` : G(menus5.drop), 2400), t.learnChance(0.2), {
          base: s,
          rating: c
        };
      }
    }
  },
  r_ = e => e >= 8 && e < 11 || e >= 17 && e < 21,
  i_ = {
    ambulance: `paramedic`,
    police: `vigilante`,
    policeBike: `vigilante`,
    firetruck: `firefighter`,
    taxi: `taxi`,
    delivery: `ootago`
  },
  a_ = {
    paramedic: `Paramedic`,
    vigilante: `Vigilante`,
    firefighter: `Firefighter`,
    taxi: `Hogi Cabs`,
    ootago: `OotaGo shift`
  },
  o_ = {
    paramedic: `Health now heals back to 75% on its own (it was 50%).`,
    vigilante: `Helmets you pick up also heal 25% health.`,
    firefighter: `Fire and blasts hurt you half as much.`,
    taxi: `Every fare tips ₹20 more.`,
    ootago: `Every order tips ₹15 more.`
  },
  s_ = `nu.jobs`,
  c_ = () => {
    try {
      let e = JSON.parse(localStorage.getItem(s_) ?? ``);
      if (e && e.best && Array.isArray(e.perks)) return e;
    } catch {}
    return {
      best: {},
      perks: []
    };
  };
function l_(e, t, n) {
  let r = e.g,
    i = t,
    a = !0;
  return e.every(e => {
    a && (r.locked || (i -= e), r.hud.timer(Math.max(0, i)));
  }), e.failIf(() => a && i <= 0 ? n : null), e.onEnd(() => r.hud.timer(null)), {
    add(e) {
      i = Math.max(1, i + e);
    },
    stop() {
      return a = !1, r.hud.timer(null), i;
    },
    get left() {
      return i;
    }
  };
}
function u_(e, t, n) {
  let r = 0;
  e.every(() => {
    let i = e.g.ride === t ? Math.abs(t.speed) : 0;
    r - i > 5 && n(r - i), r = i;
  });
}
function d_(e, t, n) {
  let r = e.g,
    i = {
      x: t.x,
      z: t.z,
      kind: n
    },
    a = r.beacon(t.x, t.z);
  r.markers.push(i);
  let o = !0,
    s = () => {
      if (!o) return;
      o = !1;
      let e = r.markers.indexOf(i);
      e >= 0 && r.markers.splice(e, 1), a.removeFromParent();
    };
  return e.onEnd(s), s;
}
function f_(e, t) {
  let n = e.g,
    r = 99;
  e.every(e => {
    if ((r += e) < 1.5) return;
    r = 0;
    let i = n.playerPos,
      a = null,
      o = 1 / 0;
    for (let e of t()) {
      let t = Math.hypot(e.x - i.x, e.z - i.z);
      t < o && (o = t, a = e);
    }
    n.route = a && o > 25 ? hud19(i.x, i.z, a.x, a.z) : void 0;
  }), e.onEnd(() => n.route = void 0);
}
function p_(e, t, n, r) {
  let i = [];
  for (let a = 0; a < t; a++) {
    let t = fp(e.playerPos, n, r);
    for (let a = 0; a < 12 && i.some(e => np(e, t) < 30); a++) t = fp(e.playerPos, n, r);
    i.push(t);
  }
  return i;
}
var m_ = (e, t) => e.ride === t && Math.abs(t.speed) < 2.2,
  h_ = (e, t, n) => Math.hypot(t.x - e.playerPos.x, t.z - e.playerPos.z) < n;
async function g_(e, t, n) {
  let r = e.g,
    i = map10.hospital,
    a = rp(i.x, i.z, 1.2, `Rain Tree Hospital`),
    o = Math.max(6.5, 8.5 - n * 0.12),
    s = p_(r, n, 50, 150 + 25 * n).map((t, n) => {
      let r = e.npc(cast2(Math.random() * 1e5 | 0, n % 2 == 0), {
        x: t.x,
        z: t.z,
        ry: t.ry
      });
      return r.idle(`down`), {
        n: r,
        off: e.mark(() => r.position, `pickup`)
      };
    }),
    c = l_(e, 18 + Math.min(...s.map(e => np(e.n.position, r.playerPos))) / o, n === 1 ? `The patient didn't make it. Faster next time.` : `Too slow. A patient didn't make it.`),
    l = 0,
    u = null,
    d = () => s.filter(e => !e.n.disposed);
  for (f_(e, () => [...(l < 3 ? d().map(e => e.n.position) : []), ...(l ? [a] : [])]), u_(e, t, e => {
    !l || e < 7 || (c.add(-3), r.hud.toast(`Careful! Your patients felt that. −3 s`));
  });;) {
    let n = d();
    if (!n.length && !l) break;
    e.objective(l >= 3 || !n.length ? `Take the patients to <b>Rain Tree Hospital</b> (${l} in the back)` : `Pick up the <b>injured</b>: ${n.length} to go · ${l}/3 in the back${l ? ` · or drop them at <b>Rain Tree Hospital</b>` : ``}`), l && !u && (u = d_(e, a, `dropoff`));
    let i = null;
    if (await e.until(() => m_(r, t) ? (l < 3 && (i = n.find(e => h_(r, e.n.position, 6.5)) ?? null), !!i || l > 0 && h_(r, a, 10)) : !1), i) {
      let e = i;
      e.off(), e.n.dispose(), l++, audio23.play(`door`, {
        pos: t.position,
        vol: 0.8
      });
      let n = d(),
        s = l >= 3 || !n.length ? np(r.playerPos, a) : Math.min(...n.map(e => np(e.n.position, r.playerPos)));
      c.add(5 + s / o), r.hud.beat(`Patient on board`, `+${Math.round(5 + s / o)} s on the clock · ${l < 3 && n.length ? `pick up the next one or ` : ``}take them to Rain Tree Hospital`, `good`);
    } else hud2.add(`patients`, l), r.hud.beat(`${l} patient${l > 1 ? `s` : ``} delivered`, `Nurses wave`, `good`), audio23.play(`drop`, {
      vol: 0.7
    }), l = 0, u?.(), u = null, d().length && c.add(4 + Math.min(...d().map(e => np(e.n.position, r.playerPos))) / o);
  }
  return c.stop(), 60 * n + 15 * n * n;
}
async function __(e, t, n) {
  let r = e.g,
    i = p_(r, Math.min(n, 6), 70, 170 + 20 * n).map((t, r) => {
      let i = e.npc(r % 2 ? `goon` : `goon2`, {
        x: t.x,
        z: t.z,
        ry: t.ry
      });
      return i.hostile = !0, i.tough = n >= 4, i.idle(Math.random() < 0.5 ? `phone` : `idle`), {
        n: i,
        off: e.mark(() => i.position, `enemy`),
        ran: !1
      };
    }),
    a = l_(e, 50 + 22 * i.length, `They got away. The chain is gone.`),
    o = () => i.filter(e => !e.n.disposed && !e.n.down);
  for (f_(e, () => o().map(e => e.n.position)), r.hud.notify(`Gumpu`, `Control room`, `${i.length} chain snatcher${i.length > 1 ? `s` : ``} reported. Bring ${i.length > 1 ? `them` : `him`} down.`), e.every(() => {
    for (let e of i) {
      if (e.n.disposed || e.n.down) {
        e.off();
        continue;
      }
      let t = np(e.n.position, r.playerPos);
      !e.ran && t < 30 ? (e.ran = !0, e.n.flee(r.playerPos, 60)) : e.ran && e.n.mode !== `flee` && t < 25 && (r.ride || n < 3 || Math.random() < 0.5 ? e.n.flee(r.playerPos, 40) : e.n.fight(`player`));
    }
  });;) {
    let t = o();
    if (!t.length) break;
    e.objective(`Bring down the <b>chain snatchers</b>: ${t.length} left`, `enemy`), await e.until(() => o().length < t.length || !o().length), o().length && r.hud.toast(`One down.`);
  }
  return a.stop(), 80 * n + 20 * n * n;
}
async function v_(e, t, n) {
  let r = e.g,
    i = r.destruction.dmg,
    a = Math.max(6, 8 - n * 0.12),
    o = p_(r, Math.min(n, 8), 60, 150 + 25 * n).map((t, a) => {
      if (n >= 2 && a % 3 == 2) {
        let n = new geo();
        for (let e = 0; e < 6; e++) n.body.blob(0.35 + Math.random() * 0.2, [1842204, 2767402, 3812386, 4472886][e % 4], {
          x: (Math.random() - 0.5) * 1.4,
          y: 0.2,
          z: (Math.random() - 0.5) * 1.2
        }, 0.3, 1, e);
        let i = n.toObject(`garbage fire`),
          a = r.phys.groundY(t.x, 2, t.z);
        i.position.set(t.x, a, t.z), r.r.scene.add(i), e.onEnd(() => i.removeFromParent());
        let o = new N(t.x, a + 0.5, t.z);
        return {
          at: o,
          car: null,
          heap: i,
          hp: 1,
          off: e.mark(() => o, `enemy`)
        };
      }
      let o = rp(t.x, t.z, -2.4),
        s = r.spawnVehicle(G([`hatchback`, `sedan`, `auto`, `hatchback`, `suv`]), new N(o.x, 0, o.z), o.ry + Math.PI / 2, Math.random() * 1e6 | 0);
      return e.onEnd(() => {
        r.vehicles.has(s) && r.ride !== s && s.position.distanceTo(r.playerPos) > 40 && r.removeVehicle(s);
      }), i.ignite(s, !0), {
        at: s.position,
        car: s,
        heap: null,
        hp: 1,
        off: e.mark(() => s.position, `enemy`)
      };
    }),
    s = () => o.filter(e => e.car ? i.burning(e.car) : e.hp > 0),
    c = l_(e, 22 + Math.min(...o.map(e => np(e.at, r.playerPos))) / a + 6 * o.length, `The fire spread. The building owners are not happy.`);
  f_(e, () => s().map(e => e.at)), r.hud.notify(`Gumpu`, `Fire control`, `${o.length} fire${o.length > 1 ? `s` : ``} reported. Hold J or left click to use the water cannon.`);
  let l = 0,
    u = 0;
  for (e.every(e => {
    for (let e of o) if (e.heap && e.hp > 0 && e.at.distanceTo(r.playerPos) < 140 && Math.random() < 0.8) {
      let t = 0.4 + 0.6 * e.hp;
      i.flames.emit(!0, e.at.x + (Math.random() - 0.5) * 0.9, e.at.y, e.at.z + (Math.random() - 0.5) * 0.8, 0, 2.2, 0, 0.5 * t, 0.6, 2), Math.random() < 0.4 && i.flames.emit(!1, e.at.x, e.at.y + 0.9, e.at.z, 0, 1.6, 0, 0.8, 2.6);
    }
    if (r.ride !== t || r.locked || !input.held(`Mouse0`, `KeyJ`)) return;
    let a = r.cam.yaw,
      c = -Math.sin(a),
      d = -Math.cos(a),
      f = t.forward(),
      half6 = t.model.half,
      m = t.position.x + f.x * half6.z * 0.45,
      h = t.position.y + half6.y * 2 + 0.25,
      g = t.position.z + f.z * half6.z * 0.45;
    for (l += e * 50; l >= 1; l--) vehicle6.fx?.puff(`jet`, m + c * 0.6, h, g + d * 0.6, c * 19 + t.body.linvel().x, 3.4, d * 19 + t.body.linvel().z, 1);
    (u -= e) <= 0 && (u = 0.22, audio23.play(`splash`, {
      pos: t.position,
      vol: 0.35
    }));
    for (let t of s()) {
      let r = t.at.x - m,
        a = t.at.z - g,
        o = r * c + a * d,
        s = Math.abs(r * d - a * c);
      if (o < 1.5 || o > 26 || s > 1.8 + o * 0.06) continue;
      let l = e / (1.6 + n * 0.08);
      Math.random() < e * 20 && vehicle6.fx?.puff(`smoke`, t.at.x, t.at.y + 0.8, t.at.z, 0, 1.8, 0, 1), t.car ? i.douse(t.car, l) && (t.hp = 0) : (t.hp -= l) <= 0 && (t.hp = 0);
    }
  });;) {
    let t = s();
    for (let e of o) t.includes(e) || e.off();
    if (!t.length) break;
    e.objective(`Put out the <b>fires</b>: ${t.length} to go · hold J or left click to spray`, `enemy`), await e.until(() => s().length < t.length);
    let n = s();
    if (n.length) {
      let e = Math.min(...n.map(e => np(e.at, r.playerPos)));
      c.add(6 + e / a), r.hud.toast(`Fire out · +${Math.round(6 + e / a)} s`), audio23.play(`drop`, {
        vol: 0.5
      });
    }
  }
  return c.stop(), hud2.add(`fires`, o.length), 70 * n + 18 * n * n;
}
async function y_(e, t, n, r) {
  let i = e.g,
    a = pp(i, 40, 110, !0),
    o = Math.random() < 0.5,
    s = e.npc(cast2(Math.random() * 1e5 | 0, o), {
      x: a.x,
      z: a.z,
      ry: 0
    });
  s.idle(`wave`), e.every(() => {
    s.mode === `idle` && s.face(i.playerPos.x, i.playerPos.z);
  });
  let c = e.mark(() => s.position, `pickup`);
  e.failIf(() => np(i.playerPos, s.position) > 220 ? `The fare took an auto.` : null), Qg(e, s), await e.reach({
    x: s.position.x,
    z: s.position.z
  }, `Pick up the <b>fare</b> waving on the footpath: pull up next to them`, {
    radius: 8,
    on: t,
    slow: !0
  }), c(), (await e_(e, t, s, o ? `Passenger` : `Fare`, () => s.enterVehicle(t, Math.min(1, t.model.seats.length - 1))))();
  let l = fp(s.position, 120, 300 + 10 * Math.min(n, 15)),
    u = np(s.position, l);
  i.hud.beat(`Fare on board`, `Drop them at ${l.label} before the clock runs out`, `good`), i.hud.say(o ? `Passenger` : `Fare`, G(menus35.ride), 2600);
  let d = l_(e, 14 + u * 1.3 / Math.max(7, 9 - n * 0.08), `The fare got out and walked. No pay.`),
    f = 0;
  u_(e, t, e => {
    e < 7 || (f++, i.hud.toast(`${o ? `Passenger` : `Fare`}: "Anna, gently!"`));
  }), await e.reach(l, `Drop the fare at <b>${l.label}</b>`, {
    radius: 7,
    on: t,
    slow: !0
  });
  let p = d.stop();
  s.leaveVehicle(), s.goTo(s.position.x + (Math.random() - 0.5) * 12, s.position.z + (Math.random() - 0.5) * 12, pace2), i.hud.say(o ? `Passenger` : `Fare`, G(menus35.drop), 2400);
  let m = Math.round((40 + u * 0.2) / 5) * 5,
    h = (p > 10 && !f ? 10 + Math.round(p) : 0) + (r ? 20 : 0);
  return h && i.hud.toast(`Tip ₹${h}`), m + h + (n % 5 == 0 ? 50 * n : 0);
}
async function b_(e, t, n, r) {
  let i = await n_.ootago.run(e, t),
    a = i.rating >= 4.5 ? 10 : 0;
  return Math.round(i.base * (1 + 0.1 * (n - 1))) + a + (r ? 15 : 0);
}
var x_ = [{
    kind: `ambulance`,
    place: `hospital`,
    seed: 71
  }, {
    kind: `police`,
    place: `policeOutpost`,
    seed: 72
  }],
  S_ = class {
    g;
    a;
    job = null;
    level = 0;
    save = c_();
    shown = ``;
    shownAt = 0;
    parked = new Map();
    parkT = 0;
    marks = [];
    constructor(e, t) {
      this.g = e, this.a = t, this.applyPerks();
      for (let t of x_) {
        let n = map10[t.place];
        if (n) {
          let r = {
            x: n.x,
            z: n.z,
            kind: `vehicle`,
            label: t.kind === `ambulance` ? `Paramedic` : `Vigilante`,
            low: !0
          };
          this.marks.push(r), e.markers.push(r);
        }
      }
      for (let t of e.cityParked) if (t.kind === `firetruck`) {
        let n = {
          x: t.x,
          z: t.z,
          kind: `vehicle`,
          label: `Firefighter`,
          low: !0
        };
        this.marks.push(n), e.markers.push(n);
      }
      Object.assign(window, {
        __jobs: this
      });
    }
    get name() {
      return this.job ? a_[this.job] : ``;
    }
    best(e) {
      return this.save.best[e] ?? 0;
    }
    persist() {
      try {
        localStorage.setItem(s_, JSON.stringify(this.save));
      } catch {}
    }
    applyPerks() {
      this.save.perks.includes(`paramedic`) && (damage3.to = 0.75), this.save.perks.includes(`vigilante`) && (damage3.helmet = 0.25), this.save.perks.includes(`firefighter`) && (damage3.blast = 0.5);
    }
    update(e) {
      let t = this.g,
        n = t.ride,
        r = n ? i_[n.model.kind] : void 0;
      if (this.depots(e), n?.model.kind === `auto` && !t.story.current && !t.locked) {
        let e = `Nimma Savari: ${this.a.savariOnline ? `online · T to go offline` : `offline · T to go online`}`;
        e === this.shown ? t.time - this.shownAt > 7 && t.hud.prompt(null, ``, `job`) : (this.shown = e, this.shownAt = t.time, t.hud.prompt(`T`, e.replace(` · T to`, ` ·`), `job`)), input.pressed(`KeyT`) && (this.a.savariOnline = !this.a.savariOnline, !this.a.savariOnline && this.a.gig === `savari` && this.a.endGig(), t.hud.beat(`Nimma Savari ${this.a.savariOnline ? `online` : `offline`}`, this.a.savariOnline ? `Drive around: passengers will wave you down` : ``, `info`));
        return;
      }
      let i = !!n && !!r && !t.story.current && !t.locked && (this.job ? !0 : !this.a.kit),
        a = i ? this.job ? `End ${a_[this.job]} (level ${this.level})` : `${a_[r]}${this.best(r) ? ` · best level ${this.best(r)}` : ``}` : ``;
      a === this.shown ? a && t.time - this.shownAt > 7 && t.hud.prompt(null, ``, `job`) : (this.shown = a, this.shownAt = t.time, t.hud.prompt(a ? `T` : null, a, `job`)), i && input.pressed(`KeyT`) && (this.job ? this.a.endGig() : this.start(r, n));
    }
    spots = [];
    depots(e) {
      if ((this.parkT -= e) > 0) return;
      this.parkT = 1;
      let t = this.g,
        n = t.playerPos;
      x_.forEach((e, r) => {
        let i = map10[e.place];
        if (!i) return;
        let a = this.spots[r] ??= rp(i.x, i.z, -2.4),
          o = this.parked.get(r),
          s = Math.hypot(a.x - n.x, a.z - n.z);
        o && (!t.vehicles.has(o) || o.position.distanceTo(new N(a.x, o.position.y, a.z)) > 4) ? this.parked.delete(r) : !o && s < 120 && s > 25 && ![...t.vehicles].some(e => Math.hypot(e.position.x - a.x, e.position.z - a.z) < 5) ? this.parked.set(r, t.spawnVehicle(e.kind, new N(a.x, 0, a.z), a.ry + Math.PI / 2, e.seed)) : o && s > 170 && t.ride !== o && (t.removeVehicle(o), this.parked.delete(r));
      });
    }
    async start(e, t) {
      let n = this.g,
        r = new Sh(n);
      this.a.kit = r, this.job = e, this.level = 1;
      let i = 0,
        a = ``;
      analytics3(`job_started`, {
        job: e
      }), n.hud.beat(`${a_[e]} · on duty`, `${e === `taxi` ? `Fares wave from the footpath: pull up and stop` : e === `ootago` ? `Orders keep coming` : `Level 1 of 12`} · T again to stop`, `go`), n.hud.notify(`Gumpu`, `${a_[e]} · on duty`, e === `taxi` || e === `ootago` ? `${e === `taxi` ? `Fares wave from the footpath` : `Orders keep coming`}; pay rises each level. T again to go off duty.` : `Level 1. Keep going for bigger pay; level 12 earns a perk. T again to stop.`), audio23.play(`pickup`, {
        vol: 0.6
      });
      try {
        r.failIf(() => !n.vehicles.has(t) || t.health <= 0 ? `The vehicle is wrecked.` : null);
        let a = 0,
          o = 0;
        for (r.every(e => {
          a = n.ride === t ? 0 : a + e, a > 0 && Math.ceil(10 - a) !== o && (o = Math.ceil(10 - a), o > 0 && n.hud.toast(`Back in the vehicle: ${o} s`));
        }), r.failIf(() => a > 10 ? `You left the vehicle.` : null);;) {
          (e === `paramedic` || e === `vigilante` || e === `firefighter`) && n.hud.beat(`${a_[e]} · level ${this.level}`, e === `paramedic` ? `Pick up the injured (marked on the map) and take them to the hospital` : e === `vigilante` ? `Bring down the chain snatchers marked on the map` : `Put out the fires: drive up, hold J or left click to spray`, `go`);
          let a = this.save.perks.includes(e),
            o = e === `paramedic` ? await g_(r, t, this.level) : e === `vigilante` ? await __(r, t, this.level) : e === `firefighter` ? await v_(r, t, this.level) : e === `ootago` ? await b_(r, this.a, this.level, a) : await y_(r, t, this.level, a);
          i += o, n.addMoney(o), hud2.add(`earned`, o), hud2.add(`jobs`), n.hud.notify(`Gumpu`, `${a_[e]} · level ${this.level} done · +₹${o}`, e === `taxi` ? `Fare ${this.level}${this.level % 5 == 0 ? ` · streak bonus` : ``}` : `Total this shift ₹${i}`), n.hud.beat(e === `taxi` ? `Fare complete` : e === `ootago` ? `Delivered` : `Level ${this.level} complete`, `${a_[e]} · this shift ₹${i.toLocaleString(`en-IN`)}`, `good`, o), audio23.play(`drop`, {
            vol: 0.7
          }), this.level > this.best(e) && (this.save.best[e] = this.level, this.persist()), this.level === 12 && !this.save.perks.includes(e) && (this.save.perks.push(e), this.persist(), this.applyPerks(), n.hud.notify(`Gumpu`, `${a_[e]} · level 12!`, o_[e]), audio23.play(`passed`, {
            vol: 0.8
          })), this.level++, r.objective(e === `ootago` ? `Waiting for the next order…` : e === `taxi` ? `Looking for the next fare…` : `Next call coming in… (level ${this.level})`), await r.wait(e === `paramedic` || e === `vigilante` || e === `firefighter` ? 4 : 3);
        }
      } catch (e) {
        e instanceof ih ? (a = e.message, audio23.play(`fail`, {
          vol: 0.5
        })) : e instanceof ah || console.error(e);
      } finally {
        r.end(), this.a.kit === r && (this.a.kit = null), this.job = null, analytics3(`job_ended`, {
          job: e,
          level: this.level,
          earned: i,
          failed: !!a
        }), n.hud.timer(null), this.a.restoreObjective(), n.hud.notify(`Gumpu`, `${a_[e]} · off duty`, `${a ? a + ` ` : ``}Reached level ${this.level}. This shift: ₹${i}.`), n.hud.beat(a ? `${a_[e]} failed` : `${a_[e]} · off duty`, a || `Reached level ${this.level} · ₹${i.toLocaleString(`en-IN`)} this shift`, a ? `bad` : `info`);
      }
    }
  },
  C_ = [{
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
  }],
  w_ = 3,
  T_ = class {
    g;
    sites = [];
    lastHour = -1;
    confirm = null;
    t = 0;
    constructor(e) {
      this.g = e;
      for (let t of C_) {
        let n = map10[t.place];
        if (!n) continue;
        let r = rp(n.x + t.dx, n.z + t.dz, 1.2, t.name),
          i = Math.cos(r.ry),
          a = -Math.sin(r.ry),
          o = rp(r.x, r.z, -2.4),
          s = Array.from({
            length: t.garage ?? 0
          }, (e, n) => ({
            x: o.x + i * (n * 6.5 - ((t.garage ?? 1) - 1) * 3.25),
            z: o.z + a * (n * 6.5 - ((t.garage ?? 1) - 1) * 3.25),
            ry: o.ry + Math.PI / 2,
            label: ``
          })),
          c = this.board(r, t),
          l = {
            x: r.x,
            z: r.z,
            kind: `sale`,
            label: t.name,
            low: !0
          };
        e.markers.push(l), this.sites.push({
          def: t,
          door: r,
          bays: s,
          board: c,
          mark: l,
          parked: s.map(() => null)
        });
      }
      this.refresh(), Object.assign(window, {
        __props: this
      });
    }
    get state() {
      let e = this.g.story.save;
      return e.props ??= {};
    }
    persist() {
      this.g.story.persist();
    }
    owns(e) {
      return !!this.state[e];
    }
    board(e, t) {
      let n = this.g,
        r = Math.cos(e.ry),
        i = -Math.sin(e.ry),
        a = rp(e.x + r * 1.6, e.z + i * 1.6, 0.35),
        o = new w(xp(`FOR SALE`, ``, `#1e7d3a`, `#ffffff`, 512, 300));
      o.colorSpace = colorSpace2;
      let s = new A(new _e(1.6, 0.94), new M({
          map: o,
          roughness: 0.7,
          side: 2
        })),
        c = new A(new D(0.07, 1.9, 0.07), new M({
          color: 3815994,
          roughness: 0.6
        })),
        l = n.phys.groundY(a.x, 2, a.z),
        u = a.ry + Math.PI;
      return c.position.set(a.x - Math.sin(u) * 0.06, l + 0.95, a.z - Math.cos(u) * 0.06), s.position.set(a.x, l + 1.6, a.z), s.rotation.y = u, c.castShadow = s.castShadow = !0, n.r.scene.add(c, s), s.userData.def = t, s;
    }
    paint(e) {
      let t = this.owns(e.def.id),
        n = e.def,
        r = t ? xp((n.kind, `ARJUN'S`), n.name, `#f4efe4`, `#1d1a2b`, 512, 300) : xp(`FOR SALE`, `${n.name} · ₹${n.price.toLocaleString(`en-IN`)}`, `#1e7d3a`, `#ffffff`, 512, 300),
        i = e.board.material;
      i.map?.dispose(), i.map = new w(r), i.map.colorSpace = colorSpace2, i.needsUpdate = !0, e.mark.kind = t ? `owned` : `sale`, e.mark.label = t ? `${n.name} (yours)` : `${n.name} · ₹${n.price.toLocaleString(`en-IN`)}`;
    }
    refresh() {
      for (let e of this.sites) this.paint(e);
    }
    action() {
      let e = this.g,
        t = e.playerPos;
      for (let n of this.sites) {
        let r = n.def,
          i = this.state[r.id];
        if (e.ride) {
          if (!i || !n.bays.length || Math.abs(e.ride.speed) > 2) continue;
          let r = n.bays.findIndex((e, n) => Math.hypot(e.x - t.x, e.z - t.z) < 7 && !i.slots[n]);
          if (r >= 0) return {
            x: n.bays[r].x,
            z: n.bays[r].z,
            r: 7,
            ride: !0,
            hint: `[E] Keep the ${E_(e.ride)} in the garage`,
            act: () => this.store(n, r)
          };
        } else if (!(Math.hypot(n.door.x - t.x, n.door.z - t.z) > 2.6)) {
          if (!i) return {
            x: n.door.x,
            z: n.door.z,
            r: 2.6,
            hint: `[E] Buy ${r.name} · ₹${r.price.toLocaleString(`en-IN`)} (${r.blurb})`,
            act: () => this.buy(n)
          };
          if (r.kind === `business` && i.pile >= 1) return {
            x: n.door.x,
            z: n.door.z,
            r: 2.6,
            hint: `[E] Collect the takings · ₹${Math.floor(i.pile)}`,
            act: () => this.collect(n)
          };
          if (r.kind === `home`) return {
            x: n.door.x,
            z: n.door.z,
            r: 2.6,
            hint: `[E] Rest and save here`,
            act: () => this.rest(n)
          };
        }
      }
      return null;
    }
    buy(e) {
      let t = this.g,
        n = e.def;
      t.money < n.price ? t.hud.say(n.seller, `₹${n.price.toLocaleString(`en-IN`)}, fixed. Come back with the money, then we talk.`, 3e3) : !this.confirm || this.confirm.id !== n.id || t.time > this.confirm.until ? (this.confirm = {
        id: n.id,
        until: t.time + 5
      }, t.hud.say(n.seller, n.line, 3600), t.hud.toast(`${n.name}: ₹${n.price.toLocaleString(`en-IN`)}. ${n.blurb} Press E again to buy.`, 4500)) : (this.confirm = null, t.hud.untoast(`${n.name}:`), t.addMoney(-n.price), this.state[n.id] = {
        pile: 0,
        slots: e.bays.map(() => null)
      }, hud2.add(`properties`), this.paint(e), this.persist(), audio23.play(`cash`, {
        vol: 0.8
      }), t.hud.notify(`KaasuPay`, `${n.name} · bought`, n.kind === `home` ? `A place of your own. Rest here to save; park in the bay out front to keep a vehicle.` : `Yours. It earns ₹${n.income} a game day; collect the takings at the door.`));
    }
    collect(e) {
      let t = this.g,
        n = this.state[e.def.id],
        r = Math.floor(n.pile);
      n.pile -= r, n.told = !1, t.addMoney(r), hud2.add(`earned`, r), audio23.play(`cash`, {
        vol: 0.8
      }), t.hud.toast(`${e.def.name}: ₹${r} collected.`), this.persist();
    }
    async rest(e) {
      let t = this.g;
      if (t.story.canRest()) {
        t.locked = !0;
        try {
          await t.hud.fade(!0, 700), t.health = 1, t.hud.setHealth(1);
          let n = t.story.save;
          n.pos = {
            x: e.door.x,
            z: e.door.z,
            ry: e.door.ry + Math.PI,
            label: ``
          }, n.cp = void 0, this.persist(), await new Promise(e => setTimeout(e, 500)), await t.hud.fade(!1, 700);
        } finally {
          t.locked = !1;
        }
        t.hud.toast(`Rested at ${e.def.name}. Health full. Progress saved.`);
      }
    }
    store(e, t) {
      let n = this.g,
        r = n.ride,
        i = this.state[e.def.id];
      i.slots[t] = {
        kind: r.model.kind,
        seed: r.seed
      }, e.parked[t] = r, n.exitVehicle(), r.controls = {
        throttle: 0,
        brake: 0,
        steer: 0,
        handbrake: !0
      }, this.persist(), n.hud.toast(`The ${E_(r)} will wait here for you.`);
    }
    update(e) {
      let t = this.g,
        n = t.weather.hour;
      if (this.lastHour >= 0) {
        let e = (n - this.lastHour + 24) % 24;
        if (e > 0 && e < 3) for (let n of this.sites) {
          let r = this.state[n.def.id],
            i = n.def.income;
          r && i && (r.pile = Math.min(i * w_, r.pile + i * e / 24), !r.told && r.pile >= i && (r.told = !0, t.hud.notify(`KaasuPay`, `${n.def.name} · ₹${Math.floor(r.pile)} waiting`, `A day of takings. Collect it at the door.`)));
        }
      }
      if (this.lastHour = n, (this.t -= e) > 0) return;
      this.t = 1;
      let r = t.playerPos;
      for (let e of this.sites) {
        let n = this.state[e.def.id];
        n && e.bays.forEach((i, a) => {
          let o = n.slots[a],
            s = e.parked[a],
            c = Math.hypot(i.x - r.x, i.z - r.z);
          s && (!t.vehicles.has(s) || Math.hypot(s.position.x - i.x, s.position.z - i.z) > 10) ? (e.parked[a] = null, t.vehicles.has(s) && (n.slots[a] = null, this.persist())) : o && !s && c < 130 && c > 20 && ![...t.vehicles].some(e => Math.hypot(e.position.x - i.x, e.position.z - i.z) < 4) ? e.parked[a] = t.spawnVehicle(o.kind, new N(i.x, 0, i.z), i.ry, o.seed) : s && c > 190 && t.ride !== s && (t.removeVehicle(s), e.parked[a] = null);
        });
      }
    }
  };
function E_(e) {
  return e.model.kind === `auto` ? `auto` : e.model.spec.twoWheeler ? `bike` : `car`;
}
var D_ = [{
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
  O_ = {
    car: [`sedan`, `hatchback`, `suv`],
    bike: [`motorbike`, `scooter`, `motorbike`]
  },
  k_ = `nu.races`,
  A_ = () => {
    try {
      return JSON.parse(localStorage.getItem(k_) ?? `{}`) ?? {};
    } catch {
      return {};
    }
  },
  vehicle32 = vehicle3(65535, vehicle5.STATIC | vehicle5.VEHICLE | vehicle5.PROP),
  M_ = e => `${Math.floor(e / 60)}:${(e % 60).toFixed(1).padStart(4, `0`)}`;
function N_(e) {
  let t = map10[e.start],
    n = [],
    r = {
      x: t.x,
      z: t.z
    };
  for (let t of e.via) {
    let e = map10[t],
      i = hud3(r.x, r.z, e.x, e.z).slice(1, -1);
    for (let e of i) {
      let t = n[n.length - 1];
      (!t || Math.hypot(t[0] - e[0], t[1] - e[1]) > 2) && n.push(e);
    }
    r = e;
  }
  let i = new Map();
  for (let e of map5.nodes) i.set(`${e.x.toFixed(1)},${e.z.toFixed(1)}`, e.id);
  let a = new Map();
  for (let e of map5.edges) a.set(`${e.a}-${e.b}`, e), a.set(`${e.b}-${e.a}`, e);
  let o = e => {
      let t = i.get(`${n[e][0].toFixed(1)},${n[e][1].toFixed(1)}`),
        r = i.get(`${n[e + 1][0].toFixed(1)},${n[e + 1][1].toFixed(1)}`),
        o = t !== void 0 && r !== void 0 ? a.get(`${t}-${r}`) : void 0;
      return o ? o.medianW ? o.medianW / 2 + (o.width - o.medianW) / 4 : o.median ? Math.min(o.width, 20) / 4 + 0.4 : !o.oneWay && o.width >= 8 ? Math.min(2.4, o.width / 4) : 0 : 0;
    },
    s = n.map(([e, t], r) => {
      let i = 0,
        a = 0,
        s = 0,
        c = 0;
      for (let e of [r - 1, r]) {
        if (e < 0 || e >= n.length - 1) continue;
        let t = n[e + 1][0] - n[e][0],
          r = n[e + 1][1] - n[e][1],
          l = Math.hypot(t, r) || 1;
        i += r / l, a += -t / l, s += o(e), c++;
      }
      let l = Math.hypot(i, a) || 1;
      return [e + i / l * (s / Math.max(1, c)), t + a / l * (s / Math.max(1, c))];
    });
  n.splice(0, n.length, ...s);
  let c = [0];
  for (let e = 1; e < n.length; e++) c.push(c[e - 1] + Math.hypot(n[e][0] - n[e - 1][0], n[e][1] - n[e - 1][1]));
  let l = c[c.length - 1],
    u = [],
    d = Math.min(35, l * 0.1);
  for (let e = d + 110; e < l - 40; e += 110) u.push({
    ...P_(n, c, e),
    s: e
  });
  u.push({
    x: n[n.length - 1][0],
    z: n[n.length - 1][1],
    s: l
  });
  let f = P_(n, c, d),
    p = P_(n, c, d + 6);
  return {
    pts: n,
    len: c,
    total: l,
    cps: u,
    start: d,
    grid: {
      x: f.x,
      z: f.z,
      ry: Math.atan2(p.x - f.x, p.z - f.z)
    }
  };
}
function P_(e, t, n) {
  let r = 1;
  for (; r < t.length - 1 && t[r] < n;) r++;
  let i = (n - t[r - 1]) / Math.max(1e-6, t[r] - t[r - 1]);
  return {
    x: e[r - 1][0] + (e[r][0] - e[r - 1][0]) * i,
    z: e[r - 1][1] + (e[r][1] - e[r - 1][1]) * i
  };
}
function F_(e, t, n, r, i) {
  let a = 1 / 0,
    o = i,
    s = 1;
  for (let i2 = 1; i2 < e.length; i2++) {
    if (i > 0 && (t[i2 - 1] > i + 160 || t[i2] < i - 160)) continue;
    let l = e[i2 - 1][0],
      u = e[i2 - 1][1],
      d = e[i2][0] - l,
      f = e[i2][1] - u,
      p = d * d + f * f || 1,
      m = Math.max(0, Math.min(1, ((n - l) * d + (r - u) * f) / p)),
      h = l + d * m,
      g = u + f * m,
      _ = Math.hypot(n - h, r - g);
    _ < a && (a = _, o = t[i2 - 1] + Math.sqrt(p) * m, s = i2);
  }
  return {
    s: o,
    d: a,
    i: s
  };
}
var I_ = class {
  g;
  a;
  marks = [];
  cur = null;
  last = null;
  constructor(e, t) {
    this.g = e, this.a = t;
    for (let t of D_) {
      if (!map10[t.start]) continue;
      let n = this.course(t),
        r = {
          x: n.grid.x,
          z: n.grid.z
        },
        i = {
          x: r.x,
          z: r.z,
          kind: `race`,
          label: `${t.name} (${t.bikes ? `bikes` : `cars`})`,
          low: !0
        };
      this.marks.push(i), e.markers.push(i);
    }
    Object.assign(window, {
      __races: this
    });
  }
  courses = new Map();
  course(e) {
    let t = this.courses.get(e.id);
    return t || this.courses.set(e.id, t = N_(e)), t;
  }
  action() {
    let e = this.g,
      t = e.ride;
    if (!t || this.a.kit || e.story.current || e.police.level) return null;
    for (let n of D_) {
      if (!map10[n.start]) continue;
      let r = this.course(n),
        i = {
          x: r.grid.x,
          z: r.grid.z
        };
      if (Math.hypot(i.x - e.playerPos.x, i.z - e.playerPos.z) > 12 || t.model.spec.twoWheeler !== n.bikes || t.model.kind === `auto`) continue;
      let a = A_()[n.id];
      return {
        x: i.x,
        z: i.z,
        r: 12,
        ride: !0,
        hint: `[E] Street race: ${n.name} · entry ₹${n.entry}${a ? ` · best ${M_(a)}` : ``}`,
        act: () => this.start(n, t)
      };
    }
    return null;
  }
  async start(e, t) {
    let n = this.g;
    if (n.money < e.entry) {
      n.hud.toast(`Entry is ₹${e.entry}. Come back with cash.`);
      return;
    }
    let r = this.course(e);
    if (r.pts.length < 3) return;
    n.addMoney(-e.entry);
    let i = new Sh(n);
    this.a.kit = i;
    let a = [],
      o = 0,
      s = ``,
      c = 0;
    try {
      let s = r.grid.x,
        l = r.grid.z,
        u = r.grid.ry,
        d = Math.sin(u),
        f = Math.cos(u),
        p = f,
        m = -d;
      n.locked = !0, await n.hud.fade(!0, 400);
      let h = t => ({
          x: s + p * (t % 2 ? 2.6 : -2.6) * (e.bikes ? 0.6 : 1) - d * Math.floor(t / 2) * 8,
          z: l + m * (t % 2 ? 2.6 : -2.6) * (e.bikes ? 0.6 : 1) - f * Math.floor(t / 2) * 8
        }),
        g = h(0);
      t.teleport(new N(g.x, t.position.y + 0.2, g.z), u), t.body.setLinvel({
        x: 0,
        y: 0,
        z: 0
      }, !0);
      let _ = O_[e.bikes ? `bike` : `car`];
      for (let e = 1; e <= 3; e++) {
        let t = h(e),
          o = n.spawnVehicle(_[e - 1], new N(t.x, 0, t.z), u, Math.random() * 1e6 | 0);
        i.npc(cast2(Math.random() * 1e5 | 0, !1), {
          x: t.x,
          z: t.z,
          ry: u
        }).enterVehicle(o, 0), o.controls = {
          throttle: 0,
          brake: 1,
          steer: 0,
          handbrake: !0
        }, o.model.spec.topSpeed *= 1.06, a.push({
          v: o,
          s: r.start - Math.floor(e / 2) * 8,
          stuck: 0,
          rev: 0,
          done: 0,
          skill: 0.9 + e * 0.025 + Math.random() * 0.03
        });
      }
      i.onEnd(() => {
        for (let e of a) if (n.vehicles.has(e.v)) {
          for (let t of [...n.npcs]) t.vehicle === e.v && t.dispose();
          n.removeVehicle(e.v);
        }
      }), n.cam.recentre(), await n.hud.fade(!1, 400);
      let v = document.createElement(`div`);
      v.style.cssText = `position:absolute;left:50%;top:34%;translate:-50% 0;font:900 7em/1 var(--f-display, Impact);color:#fff;text-shadow:0 0.06em 0.3em rgb(0 0 0 / 0.7);pointer-events:none;letter-spacing:0.02em`, Eo().append(v), i.onEnd(() => v.remove());
      for (let e of [`3`, `2`, `1`]) v.textContent = e, audio23.play(`ui`, {
        vol: 0.8
      }), await i.wait(0.9);
      v.textContent = `GO!`, audio23.play(`notify`, {
        vol: 0.9
      }), n.locked = !1, setTimeout(() => v.remove(), 700);
      let time2 = n.time;
      this.cur = {
        rivals: a,
        cp: () => c,
        total: r.total
      };
      let b = null,
        start2 = r.start,
        S = {
          x: 0,
          z: 0,
          kind: `objective`
        },
        C = {
          x: 0,
          z: 0,
          kind: `waypoint`,
          low: !0
        };
      n.markers.push(S, C), i.onEnd(() => {
        for (let e of [S, C]) {
          let t = n.markers.indexOf(e);
          t >= 0 && n.markers.splice(t, 1);
        }
        b?.removeFromParent(), n.route = void 0;
      });
      let w = () => {
        b?.removeFromParent();
        let e = r.cps[c],
          t = r.cps[c + 1];
        b = n.beacon(e.x, e.z, c === r.cps.length - 1 ? 16777215 : 16756782, !1), S.x = e.x, S.z = e.z, t ? (C.x = t.x, C.z = t.z) : (C.x = e.x, C.z = e.z), n.route = hud19(n.playerPos.x, n.playerPos.z, e.x, e.z);
      };
      w();
      let T = 0;
      for (start2 = r.start, i.failIf(() => !n.vehicles.has(t) || t.health <= 0 ? `Your ride is wrecked.` : null), i.every(e => {
        T = n.ride === t ? 0 : T + e;
      }), i.failIf(() => T > 8 ? `You left your ride.` : null), i.failIf(() => Math.hypot(r.cps[c].x - n.playerPos.x, r.cps[c].z - n.playerPos.z) > 260 ? `You went off the course.` : null), i.every(t => {
        start2 = F_(r.pts, r.len, n.playerPos.x, n.playerPos.z, start2).s;
        for (let e of a) this.drive(e, r, t, start2, time2);
        let o = a.filter(e => e.done || e.s > start2).length;
        i.objective(`<b>${e.name}</b> · ${[`1st`, `2nd`, `3rd`, `4th`][o]} of 4 · checkpoint ${c + 1}/${r.cps.length} · ${M_(n.time - time2)}`);
      }); c < r.cps.length; c++) {
        w();
        let a = r.cps[c];
        await i.until(() => n.ride === t && Math.hypot(a.x - t.position.x, a.z - t.position.z) < (e.bikes ? 9 : 11)), audio23.play(`coin`, {
          vol: 0.7
        });
      }
      let ee = n.time - time2;
      o = 1 + a.filter(e => e.done && e.done < n.time).length;
      let E = A_(),
        te = E[e.id];
      if (!te || ee < te) {
        E[e.id] = ee;
        try {
          localStorage.setItem(k_, JSON.stringify(E));
        } catch {}
      }
      let D = o === 1 ? e.prize : o === 2 ? Math.round(e.entry * 1.5) : 0;
      D && n.addMoney(D), hud2.add(`races`), o === 1 && hud2.add(`racesWon`), audio23.play(o === 1 ? `pass` : `drop`, {
        vol: 0.8
      }), n.hud.stuntCard(o === 1 ? `Race won!` : `${[``, ``, `2nd`, `3rd`, `4th`][o]} place`, `${e.name} · ${M_(ee)}${!te || ee < te ? ` · best time` : ``}`, D);
    } catch (e) {
      e instanceof ih ? (s = e.message, audio23.play(`fail`, {
        vol: 0.5
      }), n.hud.toast(`Race over. ${s}`, 3500)) : e instanceof ah || console.error(e), n.locked = !1;
    } finally {
      this.last = {
        why: s,
        place: o,
        time: 0
      }, this.cur = null, i.end(), this.a.kit === i && (this.a.kit = null), this.a.restoreObjective();
    }
  }
  drive(e, t, n, r, i) {
    let a = this.g,
      o = e.v;
    if (!a.vehicles.has(o)) return;
    if (e.done) {
      o.controls = {
        throttle: 0,
        brake: 0.6,
        steer: 0,
        handbrake: !1
      };
      return;
    }
    let s = o.position,
      c = F_(t.pts, t.len, s.x, s.z, e.s);
    if (e.s = Math.max(e.s, c.s), e.s >= t.total - 8) {
      e.done = a.time;
      return;
    }
    let l = o.speed,
      u = o.model.spec.topSpeed,
      d = 6 + Math.max(0, l) * 0.65,
      f = P_(t.pts, t.len, Math.min(t.total, e.s + d)),
      p = P_(t.pts, t.len, Math.min(t.total, e.s + 12)),
      m = P_(t.pts, t.len, Math.min(t.total, e.s + 30)),
      h = Math.atan2(p.x - s.x, p.z - s.z),
      g = Math.atan2(m.x - p.x, m.z - p.z),
      _ = Math.abs(Math.atan2(Math.sin(g - h), Math.cos(g - h))),
      v = o.forward(),
      y = f.x - s.x,
      b = f.z - s.z,
      x = Math.atan2(y * v.z - b * v.x, y * v.x + b * v.z),
      S = Math.max(-1, Math.min(1, x * 2.2)),
      C = e.s - r,
      w = C < -150 ? 1.35 : C < -60 ? 1.2 : C > 120 ? 0.88 : 1,
      T = Math.min(u * e.skill * w, 34) * (1 - Math.min(0.6, _ * 0.55));
    Math.abs(x) > 0.7 && (T = Math.min(T, 8));
    let ee = new N(s.x + v.x * o.model.half.z, 0.7, s.z + v.z * o.model.half.z),
      E = 4 + Math.max(l, 0) * 0.5,
      te = e => {
        let t = Math.cos(e),
          n = Math.sin(e);
        return npc23(a, ee, v.x * t + v.z * n, -v.x * n + v.z * t, E, o.body, vehicle32);
      },
      D = te(0);
    if (D < E) {
      let e = D,
        t = 0;
      for (let n of [0.22, -0.22, 0.45, -0.45, 0.7, -0.7]) {
        let r = te(n) - Math.abs(n - x) * 2;
        r > e + 0.5 && (e = r, t = n);
      }
      S += t * 2.4, T = Math.min(T, e >= E - 1 ? T : 5 + e * 0.9);
    }
    if (e.why = [T, x, D, _], e.stuck = T > 3 && Math.abs(l) < 1 && e.rev <= 0 && a.time - i > 3 ? e.stuck + n : 0, e.stuck > 1 && (e.rev = 1, e.stuck = 0), e.rev > 0) e.rev -= n, o.controls = {
      throttle: 0,
      brake: 1,
      steer: -Math.sign(S || 1),
      handbrake: !1
    };else {
      let e = T - l;
      o.controls = {
        throttle: Math.max(0, Math.min(1, e * 0.35 + 0.15)),
        brake: e < -2 && l > 2 ? Math.min(1, -e * 0.25) : 0,
        steer: Math.max(-1, Math.min(1, S)),
        handbrake: !1
      };
    }
    if ((o.upsideDown || c.d > 40) && !L_(a, s)) {
      let n = P_(t.pts, t.len, Math.max(0, e.s - 10)),
        r = P_(t.pts, t.len, e.s);
      o.teleport(new N(n.x, s.y + 0.5, n.z), Math.atan2(r.x - n.x, r.z - n.z));
    }
    if (e.bestS === void 0 || e.s > e.bestS + 5) e.bestS = e.s, e.bestT = a.time;else if (a.time - i > 6 && a.time - (e.bestT ?? a.time) > (L_(a, s) ? 8 : 5)) {
      let n = Math.min(t.total - 10, e.s + 12),
        r = P_(t.pts, t.len, n),
        i = P_(t.pts, t.len, Math.min(t.total, n + 4));
      o.teleport(new N(r.x, s.y + 0.5, r.z), Math.atan2(i.x - r.x, i.z - r.z)), o.body.setLinvel({
        x: 0,
        y: 0,
        z: 0
      }, !0), e.s = n, e.bestS = n, e.bestT = a.time, e.rev = 0, e.stuck = 0;
    }
  }
};
function L_(e, t) {
  let n = e.r.camera,
    r = t.clone().sub(n.position);
  return r.length() < 60 && r.normalize().dot(n.getWorldDirection(new N())) > 0.5;
}
var R_ = {
    "band-baraat": [125.02, 0.041],
    "band-nadaswaram": [120.01, 0.104],
    "band-tamte": [121.78, 0],
    "procession-ganesha": [135, 0.075],
    "procession-karaga": [110, 0.029],
    "procession-tamte": [130, 0.023],
    "rally-dhol": [110.06, 0.25],
    "rally-dollu": [110, 0],
    "rally-tamte": [144, 0.25]
  },
  z_ = class {
    bpm;
    t = Math.random() * 4;
    sync = 0;
    constructor(e) {
      this.bpm = e;
    }
    update(e) {
      if (this.t += e * this.bpm / 60, (this.sync -= e) > 0) return;
      this.sync = 0.4;
      let t = audio23.eventClock?.();
      if (!t) return;
      let n = R_[t.f.split(`/`).pop().replace(/\.(webm|mp3|ogg).*$/, ``)];
      if (!n) return;
      this.bpm = n[0];
      let r = (t.t - 0.05 - n[1]) * n[0] / 60 - this.t,
        i = r - Math.round(r / 4) * 4;
      this.t += Math.abs(i) > 0.5 ? i : i * 0.5;
    }
  },
  B_ = [`pelvis`, `spine_01`, `spine_02`, `spine_03`, `neck_01`, `Head`, `upperarm_l`, `lowerarm_l`, `hand_l`, `upperarm_r`, `lowerarm_r`, `hand_r`, `thigh_l`, `calf_l`, `foot_l`, `thigh_r`, `calf_r`, `foot_r`];
function V_(e) {
  let t = {};
  return e.root.traverse(e => {
    B_.includes(e.name) && !(e.name in t) && (t[e.name] = e);
  }), B_.every(e => t[e]) ? t : null;
}
var H_ = new k(),
  U_ = new k(),
  W_ = new k(),
  G_ = new N(),
  K_ = new N(),
  q_ = new N(),
  J_ = new N(),
  Y_ = new N(),
  X_ = new N(),
  Z_ = new N(),
  Q_ = new N(),
  $_ = new N(),
  ev = new N(),
  tv = new N(),
  nv = (e, t) => t.setFromMatrixPosition(e.matrixWorld),
  rv = (e, t) => (e.matrixWorld.decompose(ev, t, tv), t);
function iv(e, t, n) {
  H_.setFromUnitVectors(t.normalize(), n.normalize()), rv(e, U_), H_.multiply(U_), rv(e.parent, U_).invert(), e.quaternion.copy(H_.premultiply(U_)), e.updateWorldMatrix(!1, !0);
}
function av(e, t, n, r, i) {
  nv(e, G_), nv(t, K_), nv(n, q_);
  let a = K_.distanceTo(G_),
    o = q_.distanceTo(K_);
  J_.copy(r).sub(G_);
  let s = a + o,
    c = J_.length(),
    l = s * 0.96;
  c > l && (c = l + (s - l) * (1 - Math.exp(-(c - l) / (s - l)))), c = Math.min(Math.max(c, Math.abs(a - o) + 0.001), s - 1e-4), J_.normalize(), Y_.copy(i).addScaledVector(J_, -i.dot(J_)), Y_.lengthSq() < 1e-8 && Y_.set(0, -1, 0).addScaledVector(J_, -J_.y), Y_.normalize();
  let u = (a * a - o * o + c * c) / (2 * c),
    d = Math.sqrt(Math.max(0, a * a - u * u));
  X_.copy(G_).addScaledVector(J_, u).addScaledVector(Y_, d), iv(e, Z_.copy(K_).sub(G_), Q_.copy(X_).sub(G_)), nv(t, K_), nv(n, q_), $_.copy(G_).addScaledVector(J_, c), iv(t, Z_.copy(q_).sub(K_), Q_.copy($_).sub(K_));
}
function J(e, t, n) {
  Math.abs(n) < 1e-4 || (H_.setFromAxisAngle(t, n), rv(e, U_), H_.multiply(U_), rv(e.parent, U_).invert(), e.quaternion.copy(H_.premultiply(U_)), e.updateWorldMatrix(!1, !0));
}
var ov = new N(),
  sv = new N(),
  cv = new N(),
  lv = new me();
function uv(e, t, n, r = 1) {
  cv.copy(t).normalize(), sv.copy(n).addScaledVector(cv, -n.dot(cv)).normalize(), ov.crossVectors(sv, cv), H_.setFromRotationMatrix(lv.makeBasis(ov, sv, cv)), rv(e.parent, U_).invert(), W_.copy(U_.multiply(H_)), r < 1 ? e.quaternion.slerp(W_, r) : e.quaternion.copy(W_), e.updateWorldMatrix(!1, !0);
}
var dv = new me(),
  Y = new N(),
  fv = new N();
function pv(e, t, n, r) {
  e.position.copy(n), t.worldToLocal(e.position), rv(t, U_).invert(), e.quaternion.copy(U_.multiply(r)), t.getWorldScale(fv), e.scale.setScalar(1 / (fv.x || 1));
}
var mv = {
    skin: new M({
      color: 13613198,
      roughness: 0.85
    }),
    rim: new M({
      color: 4860950,
      roughness: 0.7
    }),
    dholSide: new M({
      color: 9313051,
      roughness: 0.55
    }),
    bassSide: new M({
      color: 15921906,
      roughness: 0.4
    }),
    brass: new M({
      color: 14264389,
      metalness: 0.9,
      roughness: 0.28
    }),
    silver: new M({
      color: 13159634,
      metalness: 0.9,
      roughness: 0.25
    }),
    black: new M({
      color: 1381914,
      roughness: 0.35,
      metalness: 0.2
    }),
    bamboo: new M({
      color: 13215339,
      roughness: 0.8
    }),
    screen: new xe({
      color: 13624575
    }),
    flower: new M({
      vertexColors: !0,
      roughness: 0.85,
      flatShading: !0
    }),
    lens: new M({
      color: 329224,
      roughness: 0.08,
      metalness: 0.6
    }),
    capRed: new M({
      color: 11735581,
      roughness: 0.6
    }),
    gold: new M({
      color: 14725184,
      metalness: 0.75,
      roughness: 0.35
    }),
    peta: new M({
      color: 13116474,
      roughness: 0.55
    }),
    paper: new M({
      color: 15261951,
      metalness: 0.65,
      roughness: 0.35
    }),
    cream: new M({
      color: 16774890,
      roughness: 0.6
    }),
    pink: new M({
      color: 16748472,
      roughness: 0.6
    }),
    blade: new M({
      color: 14212579,
      metalness: 1,
      roughness: 0.2
    })
  },
  hv = {},
  gv = (e, t) => hv[e] ??= t();
function _v() {
  let e = gv(`tamate`, () => new j(0.24, 0.24, 0.05, 22, 1)),
    t = new A(e, [mv.rim, mv.skin, mv.skin]);
  return t.castShadow = !0, t;
}
function vv(e, t, n) {
  let r = gv(`barrel${e}${t}`, () => new j(e, e, t, 18, 1)),
    i = new A(r, [n, mv.skin, mv.skin]);
  return i.castShadow = !0, i;
}
function yv(e = 0.36, t = 0.009, n = mv.bamboo) {
  let r = gv(`stick${e}${t}`, () => new j(t * 0.8, t, e, 6).translate(0, e / 2 - 0.05, 0));
  return new A(r, n);
}
function bv() {
  let e = gv(`trumpet`, () => bufferGeometryUtils([new j(0.009, 0.009, 0.42, 8).translate(0, 0.21, 0), new j(0.065, 0.012, 0.16, 14, 1, !0).translate(0, 0.46, 0), new D(0.035, 0.09, 0.05).translate(0, 0.16, -0.03), new j(0.009, 0.009, 0.24, 8).translate(0, 0.2, -0.055)])),
    t = new A(e, mv.brass);
  return t.castShadow = !0, t;
}
function xv() {
  let e = gv(`clarinet`, () => bufferGeometryUtils([new j(0.012, 0.009, 0.5, 8).translate(0, 0.25, 0), new j(0.04, 0.013, 0.08, 12, 1, !0).translate(0, 0.53, 0)]));
  return new A(e, mv.black);
}
function Sv() {
  let e = new we();
  e.add(new A(gv(`phone`, () => new D(0.155, 0.075, 0.009)), mv.black));
  let t = new A(gv(`phoneScr`, () => new _e(0.145, 0.066)), mv.screen);
  return t.position.z = 0.0052, e.add(t), e;
}
var Cv = [new O(16747024), new O(16753439), new O(16761390), new O(15886860)],
  wv = new O(11735594),
  Tv = new O(16184036);
function Ev(e, t, n, r = 0) {
  let i = [],
    a = new N(),
    o = new O();
  for (let i2 = 0; i2 < e; i2++) {
    n(i2 / (e - 1), a);
    let c = new re(t * (0.85 + i2 * 7 % 5 * 0.06), 0).toNonIndexed();
    c.translate(a.x, a.y, a.z), o.copy(r && i2 % 6 == 3 ? i2 % 12 == 3 ? wv : Tv : Cv[i2 * 3 % 4]);
    let l = new Float32Array(c.attributes.position.count * 3);
    for (let e = 0; e < l.length; e += 3) l[e] = o.r, l[e + 1] = o.g, l[e + 2] = o.b;
    c.setAttribute(`color`, new h(l, 3)), c.deleteAttribute(`uv`), i.push(c);
  }
  return bufferGeometryUtils(i);
}
function Dv(e = 1, t = 0) {
  let n = gv(`neck${e}${t}`, () => Ev(Math.round(34 * e), 0.034 * e, (t, n) => {
      let r = t * Math.PI * 2,
        i = Math.max(0, Math.cos(r)),
        a = 0.36 * e * i * i;
      n.set(Math.sin(r) * (0.13 + 0.05 * i), -0.02 - a, Math.cos(r) * 0.1 + 0.07 * i - 0.02);
    }, t)),
    r = new A(n, mv.flower);
  return r.castShadow = !0, r;
}
function Ov(e, t, n, r = 40, i = 0.04) {
  let a = new A(Ev(r, i, (r, i) => i.lerpVectors(e, t, r).setY(i.y - n * 4 * r * (1 - r)), 1), mv.flower);
  return a.castShadow = !0, a;
}
function kv() {
  let e = gv(`shades`, () => bufferGeometryUtils([new Se(0.026, 10, 6).scale(1.15, 0.8, 0.35).translate(0.034, 0, 0), new Se(0.026, 10, 6).scale(1.15, 0.8, 0.35).translate(-0.034, 0, 0), new D(0.03, 0.006, 0.006).translate(0, 0.012, 0), new D(0.006, 0.006, 0.09).translate(0.066, 0.008, -0.045), new D(0.006, 0.006, 0.09).translate(-0.066, 0.008, -0.045)]));
  return new A(e, mv.lens);
}
function Av() {
  let e = new we();
  return e.add(new A(gv(`cap`, () => new j(0.105, 0.1, 0.09, 16).translate(0, 0.045, 0)), mv.capRed)), e.add(new A(gv(`capBand`, () => new j(0.102, 0.102, 0.022, 16).translate(0, 0.02, 0)), mv.gold)), e.add(new A(gv(`capVisor`, () => new j(0.075, 0.075, 0.008, 12, 1, !1, -Math.PI / 2, Math.PI).scale(1, 1, 0.8).translate(0, 0.004, 0.06)), mv.black)), e;
}
function jv() {
  let e = new we();
  e.add(new A(gv(`peta`, () => new Se(0.115, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55).scale(1, 0.85, 1.05)), mv.peta)), e.add(new A(gv(`petaBand`, () => new T(0.108, 0.012, 6, 20).rotateX(Math.PI / 2).translate(0, 0.012, 0)), mv.gold));
  let t = new A(gv(`petaFan`, () => new _(0.07, 10, 0, Math.PI).rotateY(Math.PI / 2)), mv.gold);
  return t.position.set(0.085, 0.08, -0.01), t.rotation.z = -0.4, e.add(t), e;
}
function Mv() {
  let e = gv(`cannon`, () => new j(0.035, 0.03, 0.42, 10).translate(0, 0.12, 0));
  return new A(e, mv.paper);
}
function Nv() {
  let e = gv(`knife`, () => bufferGeometryUtils([new D(0.012, 0.13, 0.03).translate(0, 0.02, 0), new D(0.004, 0.5, 0.045).translate(0, 0.33, 0.006)]));
  return new A(e, mv.blade);
}
function Pv(e) {
  let t = new we(),
    n = new A(gv(`cake1`, () => new j(0.2, 0.2, 0.11, 24).translate(0, 0.055, 0)), [mv.cream, new M({
      map: e,
      roughness: 0.6
    }), mv.cream]),
    r = new A(gv(`cake2`, () => new j(0.11, 0.11, 0.08, 20).translate(0, 0.15, 0)), mv.pink);
  t.add(n, r);
  for (let e = 0; e < 14; e++) {
    let n = e / 14 * Math.PI * 2,
      r = new A(gv(`rosette`, () => new Se(0.018, 6, 4)), e % 2 ? mv.pink : mv.cream);
    r.position.set(Math.cos(n) * 0.19, 0.11, Math.sin(n) * 0.19), t.add(r);
  }
  return n.castShadow = r.castShadow = !0, t;
}
var Fv = null,
  Iv = e => map5.nodes.find(t => t.id === e),
  Lv = null,
  Rv = e => (Lv ??= new Map(map5.nodes.map(e => [e.id, e]))).get(e) ?? Iv(e),
  zv = class {
    width;
    x = [];
    z = [];
    s = [];
    len = 0;
    i = 0;
    constructor(e) {
      this.width = e;
    }
    push(e, t) {
      let n = this.x.length;
      if (n) {
        let r = Math.hypot(e - this.x[n - 1], t - this.z[n - 1]);
        if (r < 0.5) return;
        this.len += r;
      }
      this.x.push(e), this.z.push(t), this.s.push(this.len);
    }
    at(e, t) {
      e = Math.max(0, Math.min(this.len, e)), this.raw(e + 3, Bv), this.raw(e - 3, Vv);
      let n = Bv.x - Vv.x,
        r = Bv.z - Vv.z,
        i = Math.hypot(n, r) || 1;
      return n /= i, r /= i, this.raw(e, Bv), t.x = Bv.x, t.z = Bv.z, t.dx = n, t.dz = r, t;
    }
    raw(e, t) {
      let n = this.s,
        r = n.length;
      e = Math.max(0, Math.min(this.len, e));
      let i = Math.min(this.i, r - 2);
      for (; i > 0 && n[i] > e;) i--;
      for (; i < r - 2 && n[i + 1] < e;) i++;
      this.i = i;
      let a = n[i + 1] > n[i] ? (e - n[i]) / (n[i + 1] - n[i]) : 0;
      t.x = this.x[i] + (this.x[i + 1] - this.x[i]) * a, t.z = this.z[i] + (this.z[i + 1] - this.z[i]) * a;
    }
  },
  Bv = {
    x: 0,
    z: 0
  },
  Vv = {
    x: 0,
    z: 0
  };
function Hv(e, t, n, r, i) {
  Fv ??= (() => {
    let e = new Map();
    for (let t of map5.edges) t.phantom || ((e.get(t.a) ?? e.set(t.a, []).get(t.a)).push(t), (e.get(t.b) ?? e.set(t.b, []).get(t.b)).push(t));
    return e;
  })();
  let a = e,
    o = t,
    s = n;
  for (let e = 0; e < 12 && s > 0; e++) {
    let e = Rv(a),
      t = Rv(o.a === a ? o.b : o.a),
      n = (e.x - t.x) / (Math.hypot(e.x - t.x, e.z - t.z) || 1),
      c = (e.z - t.z) / (Math.hypot(e.x - t.x, e.z - t.z) || 1),
      l = null,
      u = 0.2;
    for (let t of Fv.get(a) ?? []) {
      if (t === o || t.rank > r) continue;
      let i = Rv(t.a === a ? t.b : t.a),
        s = Math.hypot(i.x - e.x, i.z - e.z) || 1,
        d = ((i.x - e.x) * n + (i.z - e.z) * c) / s;
      d > u && (u = d, l = t);
    }
    if (!l) break;
    let d = l.a === a ? l.b : l.a,
      f = Rv(d);
    i.push({
      x: f.x,
      z: f.z
    }), s -= Math.hypot(f.x - e.x, f.z - e.z), o = l, a = d;
  }
}
function Uv(e, t, n) {
  let r = e.edge,
    i = Rv(r.a),
    a = Rv(r.b),
    o = (a.x - i.x) * e.dx + (a.z - i.z) * e.dz > 0,
    s = o ? r.b : r.a,
    c = o ? r.a : r.b,
    l = [{
      x: Rv(c).x,
      z: Rv(c).z
    }];
  Hv(c, r, Math.max(0, n - Math.hypot(Rv(c).x - e.x, Rv(c).z - e.z)), Math.max(2, r.rank), l);
  let u = [{
    x: Rv(s).x,
    z: Rv(s).z
  }];
  Hv(s, r, Math.max(0, t - Math.hypot(Rv(s).x - e.x, Rv(s).z - e.z)), Math.max(2, r.rank), u);
  let d = new zv(r.width);
  for (let e = l.length - 1; e >= 0; e--) d.push(l[e].x, l[e].z);
  let f = d.len + Math.hypot(e.x - l[0].x, e.z - l[0].z);
  d.push(e.x, e.z);
  for (let e of u) d.push(e.x, e.z);
  return {
    path: d,
    s0: Math.max(0, Math.min(d.len, f))
  };
}
var X = new N(),
  Z = new N(),
  Q = new N(0, 1, 0),
  Wv = new N(),
  Gv = new N(),
  Kv = new N(),
  qv = new N(),
  $ = new N(),
  Jv = new N(),
  Yv = new N(),
  Xv = new N(),
  Zv = new N(),
  Qv = new N(),
  $v = new N(),
  ey = new N(),
  ty = new k(),
  ny = new N(0, 1, 0),
  vector7 = {
    x: 0,
    y: 0,
    z: 0
  },
  iy = e => e - Math.floor(e),
  ay = e => (e = Math.min(1, Math.max(0, e)), e * e * (3 - 2 * e)),
  oy = e => e < 0.5 ? Math.sin(e / 0.5 * Math.PI * 0.5) : Math.cos((e - 0.5) / 0.5 * Math.PI * 0.5),
  sy = e => 0.5 + 0.5 * Math.cos(iy(e) * Math.PI * 2),
  cy = [`teenmaar`, `point`, `shimmy`, `hanky`, `jump`, `flail`, `lungi`, `whistle`, `bhangra`],
  ly = new Set([`naagin`, `charmer`, `jump`]),
  uy = class {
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
    constructor(e, t, n, r, i) {
      this.st = e, this.path = t, this.o = i, this.s = n, this.beat = new z_(i.bpm), t.at(n, this.at);
      for (let e of r) this.join(e);
      this.moving = i.pace > 0 && Math.random() < 0.5, this.phaseT = 1 + Math.random() * 3;
    }
    join(e) {
      let t = this.path.at(this.s + e.u, this.tmp),
        n = t.dz,
        r = -t.dx,
        i = e.v + this.o.lane,
        a = e.pin ? e.pin.x : t.x + n * i,
        o = e.pin ? e.pin.z : t.z + r * i,
        s = e.faceTo ? Math.atan2(e.faceTo.x - a, e.faceTo.z - o) : Math.atan2(t.dx, t.dz) + (e.back ? Math.PI : 0),
        c = this.st.npc(e.spec, a, o, s),
        l = c.walker,
        u = l.collider.collisionGroups();
      l.setActive(!1), l.collider.setCollisionGroups(u);
      let d = Object.assign({}, e, {
        npc: c,
        bones: V_(c.rig),
        s: this.s + e.u,
        x: a,
        z: o,
        y: query3.ready ? query14(a, o) : 0,
        h: s,
        vx: 0,
        vz: 0,
        speed: 0,
        ph: (Math.random() - 0.5) * (e.role === `dance` ? 0.24 : 0.05),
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
        feet: [new k(), new k()],
        out: 0,
        gy: Math.random() * 0.25
      });
      d.style = this.pickStyle(d);
      let f = c.flee.bind(c),
        p = this.st.g;
      return c.flee = (e, t) => {
        (d.free || Math.hypot(e.x - p.playerPos.x, e.z - p.playerPos.z) < 12) && f(e, t);
      }, this.dress(d), this.hook(d), this.members.push(d), d.role === `rider` && (this.riderM ??= d), d.role === `lifter` && (this.lifterM ??= d), d;
    }
    dress(e) {
      let t = e.npc.rig,
        n = t.root,
        r = (t, r = n) => (this.st.add(t, r), e.held.push(t), t),
        i = e => t.hand?.(e) ?? n;
      switch (e.role) {
        case `tamate`:
          e.prop = r(_v()), r(yv(0.34), i(`r`)), r(yv(0.24, 0.006), i(`l`));
          break;
        case `dhol`:
          e.prop = r(vv(0.17, 0.5, mv.dholSide)), r(yv(0.3, 0.012), i(`r`)), r(yv(0.34, 0.005), i(`l`));
          break;
        case `bass`:
          e.prop = r(vv(0.3, 0.26, mv.bassSide)), r(yv(0.3, 0.01, mv.silver), i(`r`));
          break;
        case `trumpet`:
          e.prop = r(bv());
          break;
        case `clarinet`:
          e.prop = r(xv());
          break;
        case `film`:
          e.prop = r(Sv());
          break;
        case `cannon`:
          e.prop = r(Mv());
          break;
        case `anna`:
          e.prop2 = r(Nv(), i(`r`)), e.prop2.visible = !1;
      }
      let a = e.bones;
      if (!a) return;
      n.updateMatrixWorld(!0);
      let o = this.scale(e);
      n.getWorldDirection(X), Z.crossVectors(Q, X).normalize(), a.Head.getWorldPosition(Wv), a.spine_03.getWorldPosition(Gv), a.neck_01.getWorldPosition(Xv);
      let s = (t, n, r) => {
        this.st.add(n), e.held.push(n), n.position.copy(r), n.scale.setScalar(o), n.lookAt(Qv.copy(r).add(X)), t.attach(n);
      };
      if (e.garland) for (let t = 0; t < Math.min(3, e.garland); t++) s(a.spine_03, Dv(1 + t * 0.22, +(e.role === `anna`)), Qv.copy(Xv).addScaledVector(Q, -0.03 * o - t * 0.02).addScaledVector(X, 0.005 + t * 0.012));
      e.shades && s(a.Head, kv(), Y.copy(Wv).addScaledVector(Q, 0.085 * o).addScaledVector(X, 0.1 * o)), e.cap && s(a.Head, Av(), Y.copy(Wv).addScaledVector(Q, 0.15 * o).addScaledVector(X, 0.01 * o)), e.peta && s(a.Head, jv(), Y.copy(Wv).addScaledVector(Q, 0.14 * o).addScaledVector(X, 0 * o));
    }
    scale(e) {
      let t = e.npc.rig.root;
      return (t.userData.baseH || e.npc.rig.height) * t.scale.y / 1.74;
    }
    pickStyle(e) {
      let t = e.styles ?? cy,
        n = t[Math.random() * t.length | 0];
      return n === e.style && t.length > 1 && (n = t[(t.indexOf(n) + 1) % t.length]), n;
    }
    hook(e) {
      this.st.onEnd(this.layer(e));
    }
    layer(e) {
      let t = e.npc.rig,
        n = t.update.bind(t),
        r = this,
        i = 0,
        a = Math.random() * 2 | 0;
      t.update = function (t, o) {
        if (npc20 && !e.free) {
          let n = r.st.g.r.camera.position,
            o = (e.x - n.x) ** 2 + (e.z - n.z) ** 2;
          if (o > 144 && o < 2500 && ++a & 1) {
            i += t;
            return;
          }
          t += i, i = 0;
        }
        let s = e.bones;
        s && (s.foot_l.quaternion.copy(e.feet[0]), s.foot_r.quaternion.copy(e.feet[1])), e.free || r.pre(e, t), n(t, e.free ? o : e.speed), s && (e.feet[0].copy(s.foot_l.quaternion), e.feet[1].copy(s.foot_r.quaternion)), s && r.post(e, t);
      };
      let o = !1;
      return () => {
        if (!o) {
          o = !0, delete t.update, e.bones && (e.bones.foot_l.quaternion.copy(e.feet[0]), e.bones.foot_r.quaternion.copy(e.feet[1]));
          for (let t of e.held) t.removeFromParent();
        }
      };
    }
    playerDance(e, t, n = !1) {
      let r = this.st.g.player,
        i = r.rig,
        a = {
          spec: {
            model: ``
          },
          role: `dance`,
          u: 0,
          v: 0,
          styles: [e],
          npc: {
            rig: i,
            walker: r,
            mode: `idle`,
            health: 1,
            disposed: !1
          },
          bones: V_(i),
          s: 0,
          x: r.position.x,
          z: r.position.z,
          y: 0,
          h: 0,
          vx: 0,
          vz: 0,
          speed: 0,
          ph: 0,
          energy: 1.1,
          mirror: 1,
          style: e,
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
          feet: [new k(), new k()],
          out: 0,
          gy: 0,
          garland: +!!n
        };
      a.bones && (a.feet[0].copy(a.bones.foot_l.quaternion), a.feet[1].copy(a.bones.foot_r.quaternion)), n && this.dress(a);
      let o = n ? a.held.splice(0) : [],
        s = this.layer(a);
      return r.loco = !1, i.anim = `idle`, this.st.onEnd(s), this.st.onEnd(() => {
        for (let e of o) e.removeFromParent();
      }), new Promise(e => setTimeout(() => {
        s(), r.loco = !0, e();
      }, t * 1e3));
    }
    pre(e, t) {
      let n = e.npc.rig,
        r = e.speed > 0.22 && e.anim !== `ride`;
      if (n.anim = e.anim ?? (r ? `walk` : `idle`), n.anim === `walk`) {
        let r = Math.sin(e.h),
          i = Math.cos(e.h),
          a = e.vx * r + e.vz * i < -0.1,
          o = n.cur;
        if (a && o && o.getClip().name.includes(`walk`)) {
          let n = (character9.walk?.speed ?? 1.3) * this.scale(e);
          o.time -= 2 * t * Math.max(0.15, e.speed / n);
        }
      }
    }
    post(e, t) {
      let n = e.bones,
        r = e.npc.rig.root,
        i = this.st.g.r.camera.position,
        a = (e.x - i.x) ** 2 + (e.z - i.z) ** 2;
      if (a > 2500 && e.role !== `rider`) return;
      let o = a < (npc20 ? 196 : 576);
      e.actT += t / e.actDur, npc20 || r.updateMatrixWorld(!0), X.setFromMatrixColumn(r.matrixWorld, 2).normalize(), Z.setFromMatrixColumn(r.matrixWorld, 0).normalize();
      let s = this.scale(e),
        c = this.beat.t + e.ph,
        l = e.speed > 0.22;
      if (e.role === `rider` && e.lift > 0.3) {
        this.rider(e, n, s, c);
        return;
      }
      let u = 0,
        d = 0,
        f = e.role === `dance` || e.role === `rider` || e.role === `lifter` && !(this.riderM?.lift ?? 0) ? !o && ly.has(e.style) ? `teenmaar` : e.style : null;
      if (!l) {
        if (e.role === `tamate` || e.role === `dhol` || e.role === `bass`) u = -0.035 * s * sy(c);else if (e.role === `trumpet` || e.role === `clarinet` || e.role === `clap` || e.role === `cheer`) u = -0.025 * s * sy(c);else if (f === `naagin`) d = 0.42 * s, u = -d + 0.05 * s * Math.sin(c * Math.PI * 0.5);else if (f === `charmer`) d = 0.2 * s, u = -d - 0.03 * s * sy(c);else if (f === `jump`) {
          let t = iy(c / 2),
            n = e.energy;
          u = t < 0.18 ? -0.1 * s * ay(t / 0.18) : t < 0.62 ? -0.1 * s + (0.1 + 0.26 * n) * s * Math.sin((t - 0.18) / 0.44 * Math.PI) : -0.1 * s * (1 - ay((t - 0.62) / 0.38));
        } else f && (u = -(f === `flail` || f === `teenmaar` ? 0.075 : 0.05) * s * e.energy * sy(c) ** 2);
      }
      if (e.act === `cheerjump` && e.actT < 1 && (u += 0.22 * s * Math.sin(iy(e.actT * 3) * Math.PI)), Math.abs(u) > 1e-4) {
        o && (nv(n.foot_l, $v), nv(n.foot_r, ey));
        let e = r.children[0];
        if (e.position.y += u / (r.scale.y || 1), e.updateMatrixWorld(!0), o && u < 0.02 * s) {
          let e = +(f === `lungi` || f === `point` || f === `hanky`),
            t = iy(c),
            r = Math.floor(c) % 2;
          for (let i of [0, 1]) {
            let a = i ? ey : $v,
              o = e && r === i ? Math.sin(t * Math.PI) : 0;
            o && (a.addScaledVector(Q, (f === `lungi` ? 0.22 : 0.1) * s * o), f === `lungi` && a.addScaledVector(X, 0.22 * s * o)), Y.copy(X).multiplyScalar(1).addScaledVector(Z, i ? -0.25 : 0.25), av(i ? n.thigh_r : n.thigh_l, i ? n.calf_r : n.calf_l, i ? n.foot_r : n.foot_l, a, Y);
          }
        } else if (o && u > 0) for (let e of [0, 1]) {
          let t = (e ? ey : $v).addScaledVector(Q, u * 0.75);
          Y.copy(X), av(e ? n.thigh_r : n.thigh_l, e ? n.calf_r : n.calf_l, e ? n.foot_r : n.foot_l, t, Y);
        }
      }
      switch (nv(n.Head, Wv), nv(n.spine_03, Gv), nv(n.pelvis, Kv), e.role) {
        case `tamate`:
          this.tamate(e, n, s, c, o);
          break;
        case `dhol`:
        case `bass`:
          this.barrel(e, n, s, c);
          break;
        case `trumpet`:
        case `clarinet`:
          this.horn(e, n, s, c, l);
          break;
        case `dance`:
        case `rider`:
          this.dance(e, n, s, c, f, l, o);
          break;
        case `clap`:
          this.clap(e, n, s, c, l);
          break;
        case `cheer`:
          this.cheer(e, n, s, c, l);
          break;
        case `wave`:
        case `anna`:
          this.anna(e, n, s, c, l);
          break;
        case `film`:
          this.film(e, n, s, c);
          break;
        case `lifter`:
          this.lifter(e, n, s, c);
          break;
        case `cannon`:
          this.cannon(e, n, s, c);
          break;
        case `pole`:
        case `push`:
          this.hands(e, n);
      }
    }
    arm(e, t, n, r) {
      av(t === `l` ? e.upperarm_l : e.upperarm_r, t === `l` ? e.lowerarm_l : e.lowerarm_r, t === `l` ? e.hand_l : e.hand_r, n, r);
    }
    pt(e, t, n, r, i, a) {
      return a.copy(e).addScaledVector(Z, t * i).addScaledVector(Q, n * i).addScaledVector(X, r * i);
    }
    pole(e, t, n, r) {
      return r.copy(Z).multiplyScalar(e).addScaledVector(Q, -t).addScaledVector(X, -n);
    }
    tamate(e, t, n, r, i) {
      r > e.flo + 4 && (e.flo = r + 10 + Math.random() * 24);
      let a = ay((r - e.flo) / 0.6) * (1 - ay((r - e.flo - 3) / 0.8));
      this.pt(Gv, 0.12, -0.12, 0.3, n, Xv).lerp(this.pt(Wv, 0.05, 0.32, 0.25, n, Qv), a), Zv.copy(X).multiplyScalar(0.62).addScaledVector(Q, 0.58).addScaledVector(Z, -0.4).normalize(), Qv.copy(X).multiplyScalar(0.95).addScaledVector(Q, -0.25).normalize(), Zv.lerp(Qv, a).normalize(), ty.setFromUnitVectors(ny, Zv), Xv.addScaledVector(Zv, 0.01 * sy(r * 2)), e.prop && pv(e.prop, e.npc.rig.root, Xv, ty), Jv.copy(Q).addScaledVector(Zv, -Q.dot(Zv)).normalize(), Yv.crossVectors(Zv, Jv), this.pt(Xv, 0, 0, 0, n, qv).addScaledVector(Jv, -0.2).addScaledVector(Yv, 0.12 * Math.sign(Yv.dot(Z)) || 0.12).addScaledVector(Zv, -0.04), this.arm(t, `l`, qv, this.pole(0.6, 0.8, 0.2, Y)), i && uv(t.hand_l, Qv.copy(Zv).negate().addScaledVector(Q, 0.4), Jv);
      let o = a > 0.3 || iy(r / 16) > 15 / 16,
        s = r * (o ? 4 : 2),
        c = iy(s),
        l = o ? 0.45 : Math.floor(s) % 2 == 0 ? 1 : 0.6,
        u = oy(c) * l * e.energy;
      $.copy(Xv).addScaledVector(Yv, -0.06 * Math.sign(Yv.dot(Z)) || -0.06).addScaledVector(Zv, 0.2 + 0.2 * u).addScaledVector(Z, -0.1 - 0.06 * u).addScaledVector(Q, 0.04 * u), this.arm(t, `r`, $, this.pole(-0.7, 0.7, 0.3, Y)), Qv.copy(Xv).sub($).normalize().addScaledVector(Zv, 0.9 * u).normalize(), uv(t.hand_r, Qv, Y.copy(Q).multiplyScalar(-1).addScaledVector(X, -0.3)), J(t.spine_02, Z, 0.05 * sy(r) + 0.08 * a), J(t.Head, Z, 0.1 * sy(r) - 0.15 * a), J(t.spine_01, Q, 0.08 * Math.sin(r * Math.PI * 0.5) * e.mirror);
    }
    barrel(e, t, n, r) {
      let i = e.role === `bass`;
      this.pt(Kv, 0, i ? 0.32 : 0.16, i ? 0.36 : 0.3, n, Xv), ty.setFromUnitVectors(ny, Z), e.prop && pv(e.prop, e.npc.rig.root, Xv, ty);
      let a = i ? 0.14 : 0.26,
        o = oy(iy(i ? r / 2 : r)) * e.energy;
      if ($.copy(Xv).addScaledVector(Z, -a - 0.1 - 0.14 * o).addScaledVector(X, 0.04).addScaledVector(Q, 0.05 + 0.1 * o), this.arm(t, `r`, $, this.pole(-0.8, 0.6, 0.3, Y)), Qv.copy(Z).multiplyScalar(1).addScaledVector(Q, -0.2 + 0.7 * o).normalize(), uv(t.hand_r, Qv, Y.set(0, -1, 0).addScaledVector(X, -0.5)), i) qv.copy(Xv).addScaledVector(Z, a + 0.02).addScaledVector(Q, 0.2), this.arm(t, `l`, qv, this.pole(0.8, 0.6, 0.2, Y));else {
        let n = oy(iy(r * 2 + 0.5)) * 0.7 * e.energy;
        qv.copy(Xv).addScaledVector(Z, a + 0.12 + 0.12 * n).addScaledVector(X, 0.05).addScaledVector(Q, 0.04 + 0.08 * n), this.arm(t, `l`, qv, this.pole(0.8, 0.6, 0.3, Y)), Qv.copy(Z).multiplyScalar(-1).addScaledVector(Q, -0.2 + 0.7 * n).normalize(), uv(t.hand_l, Qv, Y.set(0, -1, 0).addScaledVector(X, -0.5));
      }
      J(t.spine_02, Z, 0.06 * sy(r)), J(t.spine_01, Q, 0.1 * Math.sin(r * Math.PI * 0.5) * e.mirror), J(t.Head, Z, 0.08 * sy(r));
    }
    horn(e, t, n, r, i) {
      let a = e.role === `trumpet`,
        o = iy((r + e.ph * 8) / 16),
        s = a ? ay((o - 0.5) / 0.08) * (1 - ay((o - 0.92) / 0.08)) : 0;
      J(t.spine_01, Q, (i ? 0.05 : 0.14) * Math.sin(r * Math.PI) * e.mirror), J(t.spine_02, Z, -0.18 * s + (a ? 0 : 0.12)), nv(t.Head, Wv), this.pt(Wv, 0, 0.065, 0.12, n, Xv), a ? Zv.copy(X).addScaledVector(Q, 0.12 + 0.55 * s).addScaledVector(Z, 0.08 * Math.sin(r * Math.PI) * e.mirror).normalize() : Zv.copy(X).multiplyScalar(0.55).addScaledVector(Q, -0.85).addScaledVector(Z, 0.1 * Math.sin(r * Math.PI * 0.5)).normalize(), ty.setFromUnitVectors(ny, Zv), e.prop && pv(e.prop, e.npc.rig.root, Xv, ty), $.copy(Xv).addScaledVector(Zv, a ? 0.17 : 0.2).addScaledVector(Q, a ? 0.03 : 0).addScaledVector(Z, -0.03), qv.copy(Xv).addScaledVector(Zv, a ? 0.3 : 0.36).addScaledVector(Q, a ? -0.03 : 0).addScaledVector(Z, 0.02), this.arm(t, `r`, $, this.pole(-0.7, 0.8, 0.2, Y)), this.arm(t, `l`, qv, this.pole(0.7, 0.8, 0.2, Y));
    }
    dance(e, t, n, r, i, a, o) {
      r > e.styleT && (e.styleT = Math.ceil(r / 8) * 8 + (Math.random() < 0.5 ? 8 : 16), e.style = this.pickStyle(e));
      let s = e.energy,
        c = e.mirror,
        l = c,
        u = -c,
        d = c > 0 ? `l` : `r`,
        f = c > 0 ? `r` : `l`,
        p = e => this.pole(e * 0.8, 0.2, 0.5, Y),
        m = e => this.pole(e * 0.6, 0.8, 0.2, Y),
        h = Math.sin(r * Math.PI),
        g = Math.sin(r * Math.PI * 2);
      switch (a && (i === `naagin` || i === `charmer` || i === `jump` || i === `lungi`) && (i = `teenmaar`), i) {
        case `teenmaar`:
          J(t.spine_01, Q, 0.25 * h * s), J(t.spine_02, X, 0.12 * h * s), J(t.Head, Z, 0.12 * sy(r)), nv(t.Head, Wv), this.arm(t, `l`, this.pt(Wv, 0.24 + 0.14 * h, 0.24 + 0.1 * g, 0.08, n, qv), p(1)), this.arm(t, `r`, this.pt(Wv, -0.24 + 0.14 * h, 0.24 - 0.1 * g, 0.08, n, $), p(-1));
          break;
        case `bhangra`:
          {
            let e = Math.sin(r * Math.PI * 2) * s;
            J(t.spine_03, X, 0.1 * e), J(t.Head, X, -0.08 * e), this.arm(t, `l`, this.pt(Gv, 0.45, 0.42 + 0.12 * e, 0.12, n, qv), p(1)), this.arm(t, `r`, this.pt(Gv, -0.45, 0.42 - 0.12 * e, 0.12, n, $), p(-1));
            break;
          }
        case `point`:
          {
            let e = sy(r) ** 2 * s;
            J(t.spine_02, Z, -0.06 * e), J(t.spine_01, Q, 0.12 * h * c), this.arm(t, d, this.pt(Wv, l * 0.18, 0.12 + 0.3 * e, 0.14, n, d === `l` ? qv : $), p(l)), this.arm(t, f, this.pt(Gv, u * 0.05, -0.24, 0.2, n, f === `l` ? qv : $), m(u));
            break;
          }
        case `naagin`:
          {
            let e = Math.sin(r * Math.PI * 0.5);
            J(t.spine_01, X, 0.22 * e), J(t.spine_02, X, -0.28 * e), J(t.spine_03, Q, 0.15 * e), J(t.Head, X, 0.2 * e), nv(t.Head, Wv), this.arm(t, `l`, this.pt(Wv, 0.035, 0.2, 0.14, n, qv), p(1)), this.arm(t, `r`, this.pt(Wv, -0.035, 0.2, 0.14, n, $), p(-1)), o && (Qv.copy(Q).addScaledVector(X, 0.6), uv(t.hand_l, Qv, Y.copy(X)), uv(t.hand_r, Qv, Y.copy(X)));
            break;
          }
        case `charmer`:
          J(t.spine_02, Z, 0.2), J(t.Head, X, 0.18 * h), nv(t.Head, Wv), this.arm(t, `l`, this.pt(Wv, 0.03, -0.1, 0.22, n, qv), m(1)), this.arm(t, `r`, this.pt(Wv, -0.03, -0.16, 0.26, n, $), m(-1));
          break;
        case `shimmy`:
          {
            let e = Math.sin(r * Math.PI * 4) * s;
            J(t.spine_03, X, 0.12 * e), J(t.spine_01, Q, 0.1 * h), this.arm(t, `l`, this.pt(Gv, 0.2, 0.02 + 0.08 * e, 0.3, n, qv), m(1)), this.arm(t, `r`, this.pt(Gv, -0.2, 0.02 - 0.08 * e, 0.3, n, $), m(-1));
            break;
          }
        case `hanky`:
          {
            let e = r * Math.PI * 2 * c;
            J(t.spine_01, X, 0.1 * h), J(t.spine_02, Q, 0.12 * h), nv(t.Head, Wv), this.arm(t, d, this.pt(Wv, l * 0.08 + 0.16 * Math.cos(e), 0.32, 0.06 + 0.16 * Math.sin(e), n, d === `l` ? qv : $), p(l)), this.arm(t, f, this.pt(Kv, u * 0.24, 0.06, 0.02, n, f === `l` ? qv : $), this.pole(u * 0.9, 0.1, 0.5, Y));
            break;
          }
        case `jump`:
          {
            let e = iy(r / 2),
              i = e > 0.18 && e < 0.62 ? Math.sin((e - 0.18) / 0.44 * Math.PI) : 0;
            this.arm(t, `l`, this.pt(Wv, 0.3, -0.25 + 0.6 * i, 0.12, n, qv), p(1)), this.arm(t, `r`, this.pt(Wv, -0.3, -0.25 + 0.6 * i, 0.12, n, $), p(-1));
            break;
          }
        case `flail`:
          {
            let i = Math.sin(r * Math.PI * 2 + e.ph * 9),
              a = Math.sin(r * Math.PI + 1.7 * c),
              o = Math.sin(r * Math.PI * 4);
            J(t.spine_01, Q, 0.3 * a * s), J(t.spine_02, Z, -0.12 * sy(r)), J(t.Head, X, 0.25 * o * s), J(t.Head, Z, 0.15 * sy(r * 2)), nv(t.Head, Wv), this.arm(t, `l`, this.pt(Wv, 0.35 + 0.15 * a, 0.05 + 0.35 * i, 0.1 + 0.15 * o, n, qv), p(1)), this.arm(t, `r`, this.pt(Wv, -0.35 + 0.15 * a, 0.05 - 0.35 * i, 0.1 - 0.15 * o, n, $), p(-1));
            break;
          }
        case `lungi`:
          J(t.spine_02, Z, -0.08), J(t.spine_01, Q, 0.15 * h * c), this.arm(t, d, this.pt(Kv, l * 0.16, -0.18, 0.16, n, d === `l` ? qv : $), m(l)), this.arm(t, f, this.pt(Gv, u * 0.3, 0.1 + 0.25 * sy(r), 0.25 * h, n, f === `l` ? qv : $), p(u));
          break;
        case `whistle`:
          J(t.Head, Z, -0.15), J(t.spine_02, Z, -0.08), nv(t.Head, Wv), this.arm(t, d, this.pt(Wv, l * 0.02, 0, 0.11, n, d === `l` ? qv : $), m(l)), this.arm(t, f, this.pt(Wv, u * 0.3 + 0.1 * h, 0.28, 0.05, n, f === `l` ? qv : $), p(u));
      }
    }
    clap(e, t, n, r, i) {
      if (e.act === `smear` && e.actT < 1 && e.actAt) {
        let r = ay(e.actT / 0.3) * (1 - ay((e.actT - 0.75) / 0.25));
        $.copy(this.pt(Gv, -0.15, 0.05, 0.3, n, Qv)).lerp(e.actAt, r).addScaledVector(Q, 0.03 * Math.sin(e.actT * 40) * r).addScaledVector(Z, 0.03 * Math.cos(e.actT * 33) * r), this.arm(t, `r`, $, this.pole(-0.8, 0.5, 0.2, Y)), this.arm(t, `l`, this.pt(Gv, 0.12, 0, 0.25, n, qv), this.pole(0.7, 0.8, 0.1, Y));
        return;
      }
      let a = iy(r),
        o = 0.02 + 0.14 * (1 - Math.cos(Math.min(1, a / 0.8) * Math.PI * 2)) * 0.5,
        s = i ? 0 : 0.1 * Math.sin(r * Math.PI * 0.25 + e.ph * 7);
      this.arm(t, `l`, this.pt(Gv, o, 0.04 + s, 0.32, n, qv), this.pole(0.7, 0.8, 0.1, Y)), this.arm(t, `r`, this.pt(Gv, -o, 0.04 + s, 0.32, n, $), this.pole(-0.7, 0.8, 0.1, Y)), J(t.Head, Z, 0.06 * sy(r));
    }
    cheer(e, t, n, r, i) {
      let a = sy(r + 0.5) ** 2,
        o = e.mirror,
        s = Math.floor(r / 8 + e.ph * 10) % 2 == 0;
      this.arm(t, o > 0 ? `l` : `r`, this.pt(Wv, o * 0.22, 0.1 + 0.25 * a, 0.1, n, o > 0 ? qv : $), this.pole(o * 0.8, 0.3, 0.4, Y)), (s || i) && this.arm(t, o > 0 ? `r` : `l`, this.pt(Wv, -o * 0.22, 0.1 + 0.25 * a, 0.1, n, o > 0 ? $ : qv), this.pole(-o * 0.8, 0.3, 0.4, Y)), J(t.Head, Z, -0.08 - 0.06 * a);
    }
    anna(e, t, n, r, i) {
      if (e.act === `cut` && e.actT < 1 && e.actAt) {
        let n = e.actT,
          r = ay(n / 0.35) * (1 - ay((n - 0.62) / 0.06)),
          i = e.actAt;
        $.copy(i).addScaledVector(Q, 0.12 + 0.55 * r).addScaledVector(Z, -0.05), this.arm(t, `r`, $, this.pole(-0.8, 0.5, 0.3, Y)), uv(t.hand_r, Qv.copy(Q).multiplyScalar(-1).addScaledVector(X, 0.4 - 0.9 * r), Y.copy(Z).multiplyScalar(-1)), qv.copy(i).addScaledVector(Z, 0.32).addScaledVector(Q, -0.08), this.arm(t, `l`, qv, this.pole(0.8, 0.6, 0.2, Y)), J(t.spine_02, Z, 0.2 + 0.1 * (1 - r));
        return;
      }
      if (e.role === `wave` && !i && Math.floor(r / 16 + e.ph * 3) % 3 == 2) {
        this.arm(t, `l`, this.pt(Gv, 0.02, 0.06, 0.24, n, qv), this.pole(0.8, 0.7, 0.1, Y)), this.arm(t, `r`, this.pt(Gv, -0.02, 0.06, 0.24, n, $), this.pole(-0.8, 0.7, 0.1, Y)), uv(t.hand_l, Qv.copy(X).multiplyScalar(-1).addScaledVector(Z, 0.2), Y.copy(Q)), uv(t.hand_r, Qv.copy(X).multiplyScalar(-1).addScaledVector(Z, -0.2), Y.copy(Q)), J(t.Head, Z, 0.12);
        return;
      }
      let a = Math.sin(r * Math.PI * 0.75);
      this.arm(t, `r`, this.pt(Wv, -0.3 + 0.06 * a, 0.18, 0.12, n, $), this.pole(-0.9, 0.4, 0.3, Y)), uv(t.hand_r, Qv.copy(Q).addScaledVector(Z, 0.25 * a), Y.copy(X).multiplyScalar(-1)), J(t.Head, Q, 0.25 * Math.sin(r * Math.PI * 0.125 + e.ph * 5));
    }
    film(e, t, n, r) {
      let i = Math.floor(r / 12 + e.ph * 6) % 3 != 1;
      this.pt(Wv, -0.03 + 0.015 * Math.sin(r * 0.4), 0, 0.33, n, Xv), ty.setFromRotationMatrix(dv.makeBasis(Qv.copy(Z).multiplyScalar(-1), Q, Y.copy(X).multiplyScalar(-1))), e.prop && pv(e.prop, e.npc.rig.root, Xv, ty), this.arm(t, `r`, $.copy(Xv).addScaledVector(Z, -0.07).addScaledVector(X, -0.02), this.pole(-0.5, 0.9, 0.1, Y)), i && this.arm(t, `l`, qv.copy(Xv).addScaledVector(Z, 0.07).addScaledVector(X, -0.02), this.pole(0.5, 0.9, 0.1, Y)), J(t.Head, Z, 0.1);
    }
    rider(e, t, n, r) {
      if (e.lift < 0.5) return;
      e.npc.rig.root.updateMatrixWorld(!0), nv(t.Head, Wv);
      let i = Math.sin(r * Math.PI);
      this.arm(t, `l`, this.pt(Wv, 0.26 + 0.12 * i, 0.28 + 0.08 * sy(r), 0.08, n, qv), this.pole(0.8, 0.2, 0.5, Y)), this.arm(t, `r`, this.pt(Wv, -0.26 + 0.12 * i, 0.28 + 0.08 * sy(r + 0.5), 0.08, n, $), this.pole(-0.8, 0.2, 0.5, Y));
    }
    lifter(e, t, n, r) {
      let i = this.riderM;
      !i?.bones || i.lift < 0.3 ? this.dance(e, t, n, r, e.style === `naagin` || e.style === `charmer` ? `teenmaar` : e.style, !1, !0) : (i.bones.calf_l.getWorldPosition(qv).lerp(i.bones.foot_l.getWorldPosition(Qv), 0.35), i.bones.calf_r.getWorldPosition($).lerp(i.bones.foot_r.getWorldPosition(Qv), 0.35), this.arm(t, `l`, qv, this.pole(0.7, 0.7, 0.1, Y)), this.arm(t, `r`, $, this.pole(-0.7, 0.7, 0.1, Y)), J(t.spine_02, Z, 0.06));
    }
    cannon(e, t, n, r) {
      let i = e.act === `fire` && e.actT < 1 ? Math.sin(Math.min(1, e.actT * 4) * Math.PI) * (1 - e.actT) : 0;
      this.pt(Gv, -0.05, 0.25 - 0.06 * i, 0.35, n, Xv), Zv.copy(Q).multiplyScalar(1).addScaledVector(X, 0.55 + 0.25 * i).normalize(), ty.setFromUnitVectors(ny, Zv), e.prop && pv(e.prop, e.npc.rig.root, Xv, ty), this.arm(t, `r`, $.copy(Xv).addScaledVector(Z, -0.02), this.pole(-0.8, 0.7, 0.1, Y)), this.arm(t, `l`, qv.copy(Xv).addScaledVector(Zv, 0.16).addScaledVector(Z, 0.03), this.pole(0.8, 0.7, 0.1, Y));
    }
    hands(e, t) {
      e.handL && this.arm(t, `l`, e.handL, this.pole(0.8, 0.7, 0.2, Y)), e.handR && this.arm(t, `r`, e.handR, this.pole(-0.8, 0.7, 0.2, Y));
    }
    muzzle(e, t, n) {
      return e.prop ? (e.prop.updateWorldMatrix(!0, !1), t.set(0, 0.33, 0).applyMatrix4(e.prop.matrixWorld), n.set(0, 1, 0).applyQuaternion(e.prop.getWorldQuaternion(ty)), t) : t.set(e.x, 2, e.z);
    }
    act(e, t, n, r = null) {
      e.act = t, e.actT = 0, e.actDur = n, e.actAt = r;
    }
    release(e) {
      if (e.free) return;
      e.free = !0, e.anim = null, e.lift = 0;
      let t = e.npc.walker;
      t.setActive(!0), t.teleport(new N(e.x, e.y, e.z), e.h), e.prop && (e.prop.visible = !1);
    }
    breakUp(e) {
      if (!this.broken) {
        this.broken = !0;
        for (let t of this.members) this.release(t), t.npc.flee(e, 8);
      }
    }
    place(e, t, n) {
      let r = this.path.at(this.s + e, n),
        i = t + this.o.lane;
      return n.x = r.x + r.dz * i, n.z = r.z - r.dx * i, n;
    }
    tick(e) {
      if (this.t += e, this.beat.update(e), this.broken) return;
      for (let e of this.members) if (!e.free && (e.npc.disposed || e.npc.mode === `down` || e.npc.mode === `flee` || e.npc.mode === `fight` || e.npc.health < 1)) {
        this.breakUp(this.st.g.playerPos.clone());
        return;
      }
      let t = this.o;
      t.pace > 0 && (this.phaseT -= e) <= 0 && (this.moving = !this.moving && this.s < this.path.len - 12, this.phaseT = this.moving ? t.move[0] + Math.random() * (t.move[1] - t.move[0]) : t.stop[0] + Math.random() * (t.stop[1] - t.stop[0]), (this.moving ? this.onMove : this.onStop)?.());
      let n = this.moving ? t.pace : 0;
      this.speed += (n - this.speed) * Math.min(1, e * 1.2), this.s = Math.min(this.path.len - 6, this.s + this.speed * e), this.path.at(this.s, this.at);
      let r = Math.atan2(this.at.dx, this.at.dz),
        i = this.speed < 0.15;
      for (let t of this.members) {
        if (t.free) continue;
        let n = this.place(t.u, t.v, this.tmp),
          a = t.pin ? t.pin.x : n.x,
          o = t.pin ? t.pin.z : n.z;
        if (t.role === `dance` && i) {
          let e = this.t * 0.35 * t.mirror + t.ph * 20,
            n = 0.35 * t.energy;
          a += Math.cos(e) * n, o += Math.sin(e) * n;
        }
        if (t.role === `rider` && t.lift > 0) {
          let e = this.lifterM;
          e && (a = e.x - Math.sin(e.h) * 0.08, o = e.z - Math.cos(e.h) * 0.08);
        }
        let s = Math.min(1, e / (t.role === `rider` && t.lift > 0 ? t.lift > 0.5 ? 0.04 : 0.25 : 0.45)),
          c = t.x + (a - t.x) * s,
          l = t.z + (o - t.z) * s;
        t.vx = (c - t.x) / Math.max(e, 1e-4), t.vz = (l - t.z) / Math.max(e, 1e-4), t.x = c, t.z = l, t.speed += (Math.hypot(t.vx, t.vz) - t.speed) * Math.min(1, e * 6);
        let u = r + (t.back ? Math.PI : 0);
        if (i && t.role === `dance` && ((t.spinT -= e) < 0 && (t.spinT = 10 + Math.random() * 25, t.yaw += Math.PI * 2 * t.mirror), u += Math.sin(this.t * 0.2 + t.ph * 30) * 0.9), t.faceTo) u = Math.atan2(t.faceTo.x - t.x, t.faceTo.z - t.z) + (t.role === `dance` && i ? Math.sin(this.t * 0.2 + t.ph * 30) * 0.9 : 0);else if (t.role === `film` || i && t.role === `clap`) {
          let e = this.at;
          u = Math.atan2(e.x - t.x, e.z - t.z);
        }
        if (t.role === `rider` && t.lift > 0) {
          let e = this.lifterM;
          e && (u = e.h);
        }
        let d = Math.atan2(Math.sin(u - t.h), Math.cos(u - t.h));
        if (t.yaw !== 0) {
          let n = Math.sign(t.yaw) * Math.min(Math.abs(t.yaw), e * 7);
          t.yaw -= n, t.h += n, d = 0;
        }
        t.h += Math.max(-e * 3, Math.min(e * 3, d));
        let f = t.y;
        if (t.role === `rider`) {
          let e = this.lifterM;
          if (e) {
            let n = e.y + 1.43 * this.scale(e);
            f = e.y + (n - e.y) * ay(t.lift);
          }
        }
        if ((t.gy -= e) < 0 && query3.ready) {
          t.gy = 0.25;
          let e = query14(t.x, t.z);
          Number.isFinite(e) && Math.abs(e - t.y) < 1 && (t.y += (e - t.y) * 0.6);
        }
        let walker2 = t.npc.walker;
        walker2.cur.set(t.x, t.y, t.z), walker2.prev.copy(walker2.cur), walker2.vel.set(t.vx, 0, t.vz), vector7.x = t.x, vector7.y = t.y + 0.93, vector7.z = t.z, t.npc.walker.body.setNextKinematicTranslation(vector7), walker2.vel.lengthSq() < 0.003 && walker2.vel.set(0.06, 0, 0);
        let root3 = t.npc.rig.root;
        root3.position.set(t.x, f, t.z), root3.rotation.y = t.h, t.npc.walker.heading = t.h;
      }
    }
    head() {
      let e = null;
      for (let t of this.members) !t.pin && (!e || t.u > e.u) && (e = t);
      return e;
    }
    tail() {
      let e = null;
      for (let t of this.members) !t.pin && (!e || t.u < e.u) && (e = t);
      return e;
    }
  },
  dy = 700,
  fy = class {
    mesh;
    p = new Float32Array(dy * 3);
    v = new Float32Array(dy * 3);
    r = new Float32Array(dy * 3);
    w = new Float32Array(dy * 3);
    ground = new Float32Array(dy);
    live = new Uint8Array(dy);
    next = 0;
    any = !1;
    e = new ve();
    m = new me();
    q = new k();
    one = new N(1, 1, 1);
    pos = new N();
    col = new O();
    constructor(e) {
      let t = new M({
        metalness: 0.55,
        roughness: 0.35,
        side: 2,
        emissive: 2236962
      });
      this.mesh = new Ee(gv(`confetti`, () => new _e(0.03, 0.075)), t, dy), this.mesh.instanceMatrix.setUsage(y), this.mesh.frustumCulled = !1, this.mesh.count = 0;
      for (let e = 0; e < dy; e++) this.mesh.setMatrixAt(e, this.m.makeScale(0, 0, 0)), this.mesh.setColorAt(e, this.col.set(16777215));
      e.add(this.mesh);
    }
    burst(e, t, n, r, i, a, o) {
      for (let s = 0; s < n; s++) {
        let n = this.next;
        this.next = (this.next + 1) % dy, this.mesh.count = Math.max(this.mesh.count, n + 1);
        let s = r * (0.5 + Math.random() * 0.7);
        this.p[n * 3] = e.x, this.p[n * 3 + 1] = e.y, this.p[n * 3 + 2] = e.z, this.v[n * 3] = (t.x + (Math.random() - 0.5) * i * 2) * s, this.v[n * 3 + 1] = (t.y + (Math.random() - 0.5) * i) * s, this.v[n * 3 + 2] = (t.z + (Math.random() - 0.5) * i * 2) * s;
        for (let e = 0; e < 3; e++) this.r[n * 3 + e] = Math.random() * 6.3, this.w[n * 3 + e] = (Math.random() - 0.5) * 18;
        this.ground[n] = a + 0.005 + Math.random() * 0.01, this.live[n] = 1, this.mesh.setColorAt(n, this.col.set(o[Math.random() * o.length | 0]).multiplyScalar(0.8 + Math.random() * 0.4));
      }
      this.mesh.instanceColor && (this.mesh.instanceColor.needsUpdate = !0), this.any = !0;
    }
    update(e, t) {
      if (!this.any) return;
      let n = !1;
      for (let r = 0; r < this.mesh.count; r++) {
        if (!this.live[r]) continue;
        let i = this.p,
          a = this.v,
          o = this.r,
          s = this.w,
          c = r * 3,
          l = Math.min(1, e * 2.6);
        a[c] -= a[c] * l, a[c + 2] -= a[c + 2] * l, a[c + 1] += (-0.6 - a[c + 1]) * Math.min(1, e * (a[c + 1] > 0 ? 1.6 : 3)) - (a[c + 1] > 0 ? 9.8 * e * 0.5 : 0), i[c] += (a[c] + Math.sin(t * 3 + r) * 0.25) * e, i[c + 1] += a[c + 1] * e, i[c + 2] += (a[c + 2] + Math.cos(t * 2.6 + r * 1.3) * 0.25) * e;
        for (let t = 0; t < 3; t++) o[c + t] += s[c + t] * e;
        i[c + 1] <= this.ground[r] ? (i[c + 1] = this.ground[r], o[c] = Math.PI / 2, o[c + 2] = 0, this.live[r] = 0) : n = !0, this.e.set(o[c], o[c + 1], o[c + 2]), this.mesh.setMatrixAt(r, this.m.compose(this.pos.set(i[c], i[c + 1], i[c + 2]), this.q.setFromEuler(this.e), this.one));
      }
      this.mesh.instanceMatrix.needsUpdate = !0, this.any = n;
    }
  },
  py = null;
function my() {
  if (py) return py;
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return n.addColorStop(0, `rgba(255,255,255,1)`), n.addColorStop(0.25, `rgba(255,220,150,0.8)`), n.addColorStop(1, `rgba(255,140,40,0)`), t.fillStyle = n, t.fillRect(0, 0, 64, 64), py = new w(e), py;
}
var hy = class {
    st;
    paper;
    flashes = [];
    pool = [];
    floor;
    chain = null;
    sndT = 0;
    flash = 0;
    constructor(e, t) {
      this.st = e, this.paper = t;
      for (let t = 0; t < 6; t++) {
        let t = new Ae(new le({
          map: my(),
          blending: 2,
          depthWrite: !1,
          transparent: !0,
          color: new O(5, 3.6, 2)
        }));
        t.visible = !1, e.add(t), this.flashes.push(t), this.pool.push({
          s: t,
          t: 1,
          size: 1
        });
      }
      this.floor = new A(gv(`crackFloor`, () => new _(3, 20).rotateX(-Math.PI / 2)), new xe({
        map: my(),
        blending: 2,
        depthWrite: !1,
        transparent: !0,
        color: new O(1.4, 0.9, 0.45)
      })), this.floor.visible = !1, e.add(this.floor);
    }
    saravedi(e, t) {
      this.chain && this.chain.line.removeFromParent();
      let n = new A(gv(`chain`, () => new D(0.035, 0.03, 1)), mv.capRed);
      n.position.lerpVectors(e, t, 0.5).setY(e.y + 0.015), n.scale.z = e.distanceTo(t), n.lookAt(t.x, e.y + 0.015, t.z), this.st.add(n), this.chain = {
        a: e.clone(),
        b: t.clone(),
        t: 0,
        dur: e.distanceTo(t) * 1.2 + 1.5,
        next: 0,
        done: !1,
        line: n
      };
    }
    flashAt(e, t = 0.35) {
      let n = this.pool.reduce((e, t) => t.t > e.t ? t : e);
      n.t = 0.04, n.size = t, n.s.position.copy(e), n.s.visible = !0;
    }
    pop(e, t = !1) {
      let n = this.pool.reduce((e, t) => t.t > e.t ? t : e);
      n.t = 0, n.size = t ? 3.2 : 0.9 + Math.random() * 0.8, n.s.position.set(e.x, e.y + (t ? 0.5 : 0.15), e.z), n.s.visible = !0;
      let r = vehicle6.fx;
      r && (r.puff(`spark`, e.x, e.y + 0.1, e.z, (Math.random() - 0.5) * 3, 2 + Math.random() * 2, (Math.random() - 0.5) * 3, t ? 12 : 3), r.puff(`smoke`, e.x, e.y + 0.2, e.z, (Math.random() - 0.5) * 0.4, 0.6, (Math.random() - 0.5) * 0.4, t ? 6 : 1)), Y.set(0, 1, 0), this.paper.burst(e, Y, t ? 30 : 4, t ? 5 : 2.5, 1.2, e.y, [13114910, 14694954, 10359828, 15913120]), this.flash = Math.max(this.flash, t ? 1 : 0.55), this.floor.position.set(e.x, e.y + 0.03, e.z), this.floor.visible = !0, (t || this.sndT <= 0) && (audio23.play(`firecracker`, {
        pos: e,
        vol: t ? 1 : 0.55,
        pitch: t ? 0.8 : 0.9 + Math.random() * 0.3
      }), this.sndT = 0.22);
    }
    update(e) {
      this.sndT -= e;
      let t = this.chain;
      if (t && !t.done && (t.t += e, (t.next -= e) <= 0)) {
        t.next = 0.05 + Math.random() * 0.12;
        let e = Math.min(1, t.t / t.dur),
          n = fv.lerpVectors(t.a, t.b, e);
        n.x += (Math.random() - 0.5) * 0.3, n.z += (Math.random() - 0.5) * 0.3, this.pop(n, e >= 1), e >= 1 ? (t.done = !0, t.line.removeFromParent()) : (t.line.scale.z = Math.max(0.01, t.a.distanceTo(t.b) * (1 - e)), t.line.position.lerpVectors(n, t.b, 0.5).setY(t.a.y + 0.015));
      }
      for (let t of this.pool) {
        if (!t.s.visible) continue;
        t.t += e;
        let n = t.t / 0.12;
        n >= 1 ? t.s.visible = !1 : (t.s.scale.setScalar(t.size * (0.6 + n)), t.s.material.opacity = 1 - n);
      }
      this.flash = Math.max(0, this.flash - e * 6);
      let n = this.st.g.r.lamps ?? 0.5;
      this.floor.visible = this.flash > 0.01, this.floor.material.opacity = this.flash * (0.35 + 0.65 * n);
    }
  },
  gy = class {
    w;
    h;
    low;
    group = new we();
    flex;
    back;
    mat;
    constructor(e, t, n = 3.3, r = 1.65, i = 1.75) {
      this.w = n, this.h = r, this.low = i, this.mat = new M({
        map: t,
        roughness: 0.75,
        emissive: 16777215,
        emissiveMap: t,
        emissiveIntensity: 0.05
      });
      let a = gv(`flexPlane`, () => new _e(1, 1, 8, 2));
      this.flex = new A(a, this.mat), this.back = new A(a, new M({
        map: t,
        color: 6710886,
        roughness: 0.9
      })), this.back.rotation.y = Math.PI;
      for (let e of [this.flex, this.back]) e.scale.set(n, r, 1), e.position.y = i + r / 2, e.castShadow = !0, this.group.add(e);
      for (let e of [-1, 1]) {
        let t = new A(gv(`bannerPole`, () => new j(0.022, 0.03, 3.1, 6)), mv.bamboo);
        t.position.set(e * n / 2, 2.05, 0.01), t.castShadow = !0, this.group.add(t);
      }
      let o = i + r;
      this.group.add(Ov(new N(-n / 2, o, 0.04), new N(n / 2, o, 0.04), 0.28, 46, 0.045)), this.group.add(Ov(new N(-n / 2, o - 0.05, 0.05), new N(-n / 2 + 0.05, i + 0.2, 0.05), 0, 18, 0.04)), this.group.add(Ov(new N(n / 2, o - 0.05, 0.05), new N(n / 2 - 0.05, i + 0.2, 0.05), 0, 18, 0.04)), e.add(this.group);
    }
    update(e, t, n, r) {
      let i = e.x - t.x,
        a = e.z - t.z,
        o = Math.hypot(i, a) || 1,
        s = i / o,
        c = -(a / o),
        l = s,
        u = (e.y + t.y) / 2;
      this.group.position.set((e.x + t.x) / 2 + c * 0.34, u + 0.03 * Math.sin(n * 3.1), (e.z + t.z) / 2 + l * 0.34), this.group.rotation.set(0, Math.atan2(c, l), 0.025 * Math.sin(n * 1.3));
      let d = Math.min(1.15, Math.max(0.85, o / this.w));
      this.group.scale.set(d, 1, 1), this.mat.emissiveIntensity = 0.05 + 0.3 * r, this.group.updateMatrixWorld(!0);
      let f = (e.npc.rig.root.userData.baseH || e.npc.rig.height) * e.npc.rig.root.scale.y / 1.74,
        p = (t.npc.rig.root.userData.baseH || t.npc.rig.height) * t.npc.rig.root.scale.y / 1.74;
      e.handR = this.group.localToWorld((e.handR ?? new N()).set(this.w / 2, 1.42 * f, 0)), e.handL = this.group.localToWorld((e.handL ?? new N()).set(this.w / 2, 1 * f, 0)), t.handL = this.group.localToWorld((t.handL ?? new N()).set(-this.w / 2, 1.42 * p, 0)), t.handR = this.group.localToWorld((t.handR ?? new N()).set(-this.w / 2, 1 * p, 0));
    }
  },
  _y = {
    auto: `horn-bike`,
    scooter: `horn-bike`,
    motorbike: `horn-bike`,
    hatchback: `horn-car`,
    sedan: `horn-car`,
    taxi: `horn-car`,
    suv: `horn-suv`,
    bus: `horn-bus`
  },
  vy = class {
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
    constructor(e, t, n, r) {
      this.st = e, this.tr = t, this.lane = r;
      let i = t.tail(),
        a = t.s + (i?.u ?? 0) - 6,
        o = e.g.playerPos,
        s = 0;
      n.forEach((n, i) => {
        s += n === `scooter` || n === `motorbike` ? 3.2 : n === `auto` ? 4.2 : 5.6;
        let c = a - s;
        if (c < 3) return;
        let l = t.path.at(c, this.tmp),
          u = l.x + l.dz * r,
          d = l.z - l.dx * r;
        if (Math.hypot(u - o.x, d - o.z) < 6) return;
        for (let t of e.g.vehicles) if (Math.hypot(t.position.x - u, t.position.z - d) < 3) return;
        let f = e.vehicle(n, u, d, Math.atan2(l.dx, l.dz));
        e.npc(cast4.has(n) ? cast3(900 + i * 13) : cast2(900 + i * 13), u, d).enterVehicle(f, 0), f.controls = {
          throttle: 0,
          brake: 1,
          steer: 0,
          handbrake: !0
        }, this.cars.push({
          v: f,
          s: c,
          honk: 1 + Math.random() * 3,
          gap: s
        });
      });
    }
    update(e) {
      let t = this.tr,
        n = t.tail(),
        r = t.s + (n?.u ?? 0) - 6,
        i = this.st.g,
        a = i.playerPos;
      for (let n of this.cars) {
        let o = n.v;
        if (!i.vehicles.has(o) || i.ride === o || !o.driver) continue;
        n.s += Math.max(0, o.speed) * e;
        let s = r - n.gap - n.s,
          c = Math.max(0, Math.min(2.2, s * 0.5)),
          l = t.path.at(n.s + 5, this.tmp),
          u = l.x + l.dz * this.lane,
          d = l.z - l.dx * this.lane,
          f = o.forward(Y),
          position7 = o.position,
          m = u - position7.x,
          h = d - position7.z,
          g = m * f.z - h * f.x,
          _ = Math.max(m * m + h * h, 1),
          v = Math.atan(2 * o.model.half.z * 1.2 * g / _) / 0.6,
          y = c - o.speed,
          b = c < 0.3 && o.speed < 1;
        o.controls = {
          throttle: b ? 0 : Math.max(0, Math.min(1, y * 0.35 + 0.1)),
          brake: b ? 0 : y < -0.5 ? Math.min(1, -y * 0.5) : 0,
          steer: Math.max(-1, Math.min(1, v)),
          handbrake: b
        };
        let x = Math.hypot(position7.x - a.x, position7.z - a.z);
        this.quiet.has(o) || (c < 0.4 && x < 90 && (n.honk -= e) < 0 && (n.honk = 1.5 + Math.random() * 4, audio23.play(_y[o.model.kind] ?? `horn-car`, {
          pos: position7,
          vol: 0.8,
          pitch: 0.95 + Math.random() * 0.1
        }), Math.random() < 0.35 && audio23.play(_y[o.model.kind] ?? `horn-car`, {
          pos: position7,
          vol: 0.7
        })), x < 18 && (this.shoutT -= e) < 0 && (this.shoutT = 14 + Math.random() * 10, this.onShout?.(o)));
      }
    }
  };
function yy(e, t, n) {
  let r = t.model.root,
    i = t.model.half,
    a = i.y * 2,
    o = i.y * 1.05,
    s = (e, t, n) => new N(e, t, n),
    c = new we();
  c.add(Ov(s(-i.x * 0.92, o, i.z * 0.98), s(i.x * 0.92, o, i.z * 0.98), 0.16, 34, 0.045)), c.add(Ov(s(-i.x * 0.8, o + 0.08, i.z * 0.97), s(i.x * 0.8, o + 0.08, i.z * 0.97), 0.3, 34, 0.04));
  for (let e of [-1, 1]) c.add(Ov(s(e * i.x * 1.01, o + 0.05, i.z * 0.9), s(e * i.x * 1.01, o + 0.05, -i.z * 0.9), 0.32, 60, 0.04));
  let l = i.x * 1.9,
    u = l * 0.5,
    d = new A(gv(`roofFlex${l.toFixed(2)}`, () => new _e(l, u)), new M({
      map: n,
      roughness: 0.7,
      side: 2
    }));
  d.position.set(0, a + 0.12 + u / 2, i.z * 0.05), c.add(d);
  for (let e of [-1, 1]) {
    let t = new A(gv(`roofPole`, () => new j(0.018, 0.018, 1, 5)), mv.bamboo);
    t.scale.y = u + 0.16, t.position.set(e * l / 2, a + (u + 0.16) / 2, i.z * 0.05 - 0.01), c.add(t);
  }
  let f = new Ee(gv(`balloon`, () => new Se(0.13, 10, 8).scale(1, 1.15, 1)), new M({
      metalness: 0.6,
      roughness: 0.25
    }), 10),
    p = new me(),
    m = new O(),
    h = [16732058, 16765770, 14212324, 4892927, 16726843];
  for (let e = 0; e < 10; e++) {
    let t = e < 5 ? -1 : 1,
      n = e % 5,
      r = n * 1.3;
    p.makeTranslation(t * i.x * 0.95 + Math.cos(r) * 0.14, o + 0.55 + n % 3 * 0.17, i.z * 0.9 + Math.sin(r) * 0.14), f.setMatrixAt(e, p), f.setColorAt(e, m.setHex(h[e % h.length]));
  }
  return c.add(f), c.traverse(e => {
    e.isMesh && (e.castShadow = !0);
  }), e.add(c, r), t.lights = !0, c;
}
var by = class {
    st;
    lamp;
    t = 0;
    constructor(e, t = 7) {
      this.st = e, this.lamp = {
        x: 0,
        y: 0,
        z: 0,
        c: new O(1, 0.82, 0.58),
        r: t
      }, this.join(), e.onEnd(() => this.leave());
    }
    list() {
      return this.st.g.r.lampList;
    }
    join() {
      let e = this.list();
      e && !e.includes(this.lamp) && e.push(this.lamp);
    }
    leave() {
      let e = this.list(),
        t = e ? e.indexOf(this.lamp) : -1;
      t >= 0 && e.splice(t, 1);
    }
    update(e, t, n, r) {
      this.lamp.x = t, this.lamp.y = n, this.lamp.z = r, (this.t -= e) < 0 && (this.t = 1, this.join());
    }
  },
  xy = class {
    group = new we();
    bulbs;
    cols = [new O(3, 0.5, 0.4), new O(0.4, 2.6, 0.6), new O(0.5, 0.8, 3.2), new O(3, 2.2, 0.4)];
    c = new O();
    constructor(e, t) {
      let n = t(`push_cart`);
      n && (n.rotation.y = -Math.PI / 2, this.group.add(n));
      let r = 0.45,
        i = 0.85,
        a = 2.6;
      for (let [e, t] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        let n = new A(gv(`floatPole`, () => new j(0.03, 0.03, 1.75, 6)), mv.bamboo);
        n.position.set(e * r, 1.725, t * i), this.group.add(n);
      }
      let o = new A(gv(`floatRoof`, () => new oe(1.25, 0.6, 4, 1, !0).rotateY(Math.PI / 4)), new M({
        color: 12589100,
        roughness: 0.6,
        side: 2
      }));
      o.position.y = 2.85, o.scale.set(0.68, 1, 1.08), this.group.add(o);
      let s = (e, t, n) => new N(e, t, n);
      for (let [e, t] of [[s(-0.45, 2.5500000000000003, -0.85), s(r, 2.5500000000000003, -0.85)], [s(-0.45, 2.5500000000000003, i), s(r, 2.5500000000000003, i)], [s(-0.45, 2.5500000000000003, -0.85), s(-0.45, 2.5500000000000003, i)], [s(r, 2.5500000000000003, -0.85), s(r, 2.5500000000000003, i)]]) this.group.add(Ov(e, t, 0.3, 30, 0.04));
      let c = new A(Ev(60, 0.06, (e, t) => {
        let n = e * Math.PI * 14,
          r = 0.42 * (1 - e * 0.8);
        t.set(Math.cos(n) * r, 1 + e * 0.45, Math.sin(n) * r);
      }, 1), mv.flower);
      this.group.add(c);
      let l = t(`brass_pot_a`);
      l && (l.position.y = 1.42, l.scale.setScalar(0.8), this.group.add(l)), this.bulbs = new Ee(gv(`bulb`, () => new Se(0.025, 6, 4)), new xe({
        color: 16777215
      }), 64);
      let u = new me();
      for (let e = 0; e < 64; e++) {
        let t = e / 16 | 0,
          n = e % 16 / 15,
          o = [s(-0.45, a, -0.85), s(r, a, -0.85), s(r, a, i), s(-0.45, a, i)],
          c = new N().lerpVectors(o[t], o[(t + 1) % 4], n).addScaledVector(new N(0, 1, 0), -0.12 * Math.sin(n * Math.PI));
        this.bulbs.setMatrixAt(e, u.makeTranslation(c.x, c.y, c.z)), this.bulbs.setColorAt(e, this.cols[e % 4]);
      }
      this.group.add(this.bulbs), this.group.traverse(e => {
        e.isMesh && e !== this.bulbs && (e.castShadow = !0);
      }), e.add(this.group);
    }
    update(e, t, n, r, i) {
      this.group.position.set(e, t, n), this.group.rotation.y = r;
      let a = (Math.floor(i * 2) % 12 + 12) % 12 || 0;
      for (let e = 0; e < 64; e++) this.bulbs.setColorAt(e, this.c.copy(this.cols[(e + a) % 4]).multiplyScalar((e + a) % 3 == 0 ? 0.25 : 1));
      this.bulbs.instanceColor && (this.bulbs.instanceColor.needsUpdate = !0);
    }
    handle(e, t) {
      return this.group.localToWorld(t.set(Math.sign(e) * 0.38, 0.9 - (1 - Math.abs(e)) * 0.04, -1.5 + (1 - Math.abs(e)) * 0.5));
    }
  },
  Sy = `"Noto Sans Kannada", "Kannada Sangam MN", "Kannada MN", "Tunga", sans-serif`,
  Cy = `"Big Shoulders Display", Impact, "Arial Black", sans-serif`;
function wy(e, t, n, r) {
  e.beginPath();
  for (let i = 0; i < 8; i++) {
    let a = i / 8 * Math.PI * 2,
      o = i % 2 ? r * 0.22 : r;
    e.lineTo(t + Math.cos(a) * o, n + Math.sin(a) * o);
  }
  e.closePath(), e.fill();
}
function Ty(e, t, n, r, i) {
  e.fillStyle = i.skin, e.beginPath(), e.ellipse(t - r * 0.78, n + r * 0.05, r * 0.14, r * 0.22, 0, 0, Math.PI * 2), e.fill(), e.beginPath(), e.ellipse(t + r * 0.78, n + r * 0.05, r * 0.14, r * 0.22, 0, 0, Math.PI * 2), e.fill();
  let a = e.createRadialGradient(t - r * 0.3, n - r * 0.35, r * 0.1, t, n, r * 1.05);
  if (a.addColorStop(0, `#d79a6a`), a.addColorStop(0.55, i.skin), a.addColorStop(1, `#6b3a1e`), e.fillStyle = a, e.beginPath(), e.ellipse(t, n, r * 0.78, r, 0, 0, Math.PI * 2), e.fill(), e.fillStyle = `#121014`, e.beginPath(), e.moveTo(t - r * 0.8, n - r * 0.05), e.bezierCurveTo(t - r * 0.95, n - r * (1.1 + (i.hair ?? 0.25)), t + r * 0.3, n - r * (1.45 + (i.hair ?? 0.25)), t + r * 0.82, n - r * 0.55), e.lineTo(t + r * 0.8, n - r * 0.05), e.bezierCurveTo(t + r * 0.7, n - r * 0.55, t + r * 0.2, n - r * 0.62, t - r * 0.1, n - r * 0.7), e.bezierCurveTo(t - r * 0.5, n - r * 0.6, t - r * 0.72, n - r * 0.4, t - r * 0.8, n - r * 0.05), e.fill(), i.beard && (e.fillStyle = `rgba(20,16,20,0.75)`, e.beginPath(), e.ellipse(t, n + r * 0.55, r * 0.62, r * 0.45, 0, 0, Math.PI), e.fill()), i.shades) {
    let i = e.createLinearGradient(0, n - r * 0.3, 0, n + r * 0.05);
    i.addColorStop(0, `#2a2f3a`), i.addColorStop(1, `#050608`), e.fillStyle = i, e.strokeStyle = `#c9a23a`, e.lineWidth = Math.max(1, r * 0.04);
    for (let i of [-1, 1]) e.beginPath(), e.ellipse(t + i * r * 0.33, n - r * 0.14, r * 0.3, r * 0.2, i * 0.12, 0, Math.PI * 2), e.fill(), e.stroke();
    e.beginPath(), e.moveTo(t - r * 0.06, n - r * 0.2), e.lineTo(t + r * 0.06, n - r * 0.2), e.stroke(), e.fillStyle = `rgba(255,255,255,0.85)`;
    for (let i of [-1, 1]) e.beginPath(), e.ellipse(t + i * r * 0.33 - r * 0.12, n - r * 0.22, r * 0.07, r * 0.035, -0.5, 0, Math.PI * 2), e.fill();
  } else {
    e.fillStyle = `#fff`;
    for (let i of [-1, 1]) e.beginPath(), e.ellipse(t + i * r * 0.3, n - r * 0.15, r * 0.13, r * 0.08, 0, 0, Math.PI * 2), e.fill();
    e.fillStyle = `#1a1010`;
    for (let i of [-1, 1]) e.beginPath(), e.arc(t + i * r * 0.3, n - r * 0.15, r * 0.06, 0, Math.PI * 2), e.fill();
    e.strokeStyle = `#1a1010`, e.lineWidth = Math.max(1, r * 0.05);
    for (let i of [-1, 1]) e.beginPath(), e.moveTo(t + i * r * 0.15, n - r * 0.32), e.lineTo(t + i * r * 0.45, n - r * 0.34), e.stroke();
  }
  e.strokeStyle = `rgba(90,40,20,0.6)`, e.lineWidth = Math.max(1, r * 0.04), e.beginPath(), e.moveTo(t, n - r * 0.05), e.quadraticCurveTo(t + r * 0.1, n + r * 0.18, t - r * 0.04, n + r * 0.2), e.stroke(), e.fillStyle = `#5a1616`, e.beginPath(), e.moveTo(t - r * 0.32, n + r * 0.4), e.quadraticCurveTo(t, n + r * 0.78, t + r * 0.32, n + r * 0.4), e.closePath(), e.fill(), e.fillStyle = `#fbf8f0`, e.beginPath(), e.moveTo(t - r * 0.28, n + r * 0.42), e.quadraticCurveTo(t, n + r * 0.56, t + r * 0.28, n + r * 0.42), e.closePath(), e.fill(), i.tache !== !1 && (e.fillStyle = `#0e0c10`, e.beginPath(), e.moveTo(t - r * 0.42, n + r * 0.4), e.quadraticCurveTo(t - r * 0.2, n + r * 0.2, t, n + r * 0.3), e.quadraticCurveTo(t + r * 0.2, n + r * 0.2, t + r * 0.42, n + r * 0.4), e.quadraticCurveTo(t, n + r * 0.36, t - r * 0.42, n + r * 0.4), e.fill());
}
function Ey(e, t, n) {
  for (let [r, i] of t) {
    let t = e.createRadialGradient(r - n * 0.3, i - n * 0.3, n * 0.1, r, i, n);
    t.addColorStop(0, `#ffd34a`), t.addColorStop(0.6, `#ff9a12`), t.addColorStop(1, `#c55a06`), e.fillStyle = t, e.beginPath(), e.arc(r, i, n, 0, Math.PI * 2), e.fill();
  }
}
function Dy(e, t, n, r, i, a, o) {
  e.font = `${a}`, e.textAlign = `center`, e.textBaseline = `middle`, e.fillStyle = `#4a0a12`;
  for (let i = o; i > 0; i--) e.fillText(t, n + i * 0.6, r + i);
  e.lineWidth = i * 0.12, e.strokeStyle = `#3a0610`, e.lineJoin = `round`, e.strokeText(t, n, r);
  let s = e.createLinearGradient(0, r - i * 0.5, 0, r + i * 0.5);
  s.addColorStop(0, `#fff6c0`), s.addColorStop(0.45, `#ffd04a`), s.addColorStop(0.55, `#e09a18`), s.addColorStop(1, `#ffe27a`), e.fillStyle = s, e.fillText(t, n, r);
}
var Oy = null;
function ky() {
  if (Oy) return Oy;
  let e = 1024,
    t = document.createElement(`canvas`);
  t.width = e, t.height = 512;
  let n = t.getContext(`2d`),
    r = n.createRadialGradient(270, 230, 30, 380, 260, 700);
  r.addColorStop(0, `#ffe9a8`), r.addColorStop(0.12, `#ff7ac0`), r.addColorStop(0.45, `#a0148c`), r.addColorStop(1, `#2a0a5c`), n.fillStyle = r, n.fillRect(0, 0, e, 512), n.save(), n.translate(270, 230);
  for (let e = 0; e < 28; e++) n.rotate(Math.PI * 2 / 28), n.fillStyle = e % 2 ? `rgba(255,220,120,0.16)` : `rgba(255,255,255,0.05)`, n.beginPath(), n.moveTo(0, 0), n.lineTo(900, -55), n.lineTo(900, 55), n.fill();
  n.restore(), n.fillStyle = `rgba(255,255,255,0.9)`;
  for (let t = 0; t < 40; t++) wy(n, t * 397 % e, t * 211 % 420, 3 + t % 5 * 2);
  let i = n.createLinearGradient(75, 0, 455, 0);
  i.addColorStop(0, `#cfd3da`), i.addColorStop(0.4, `#ffffff`), i.addColorStop(1, `#bfc4cc`), n.fillStyle = i, n.beginPath(), n.moveTo(65, 470), n.quadraticCurveTo(75, 330, 205, 315), n.lineTo(325, 315), n.quadraticCurveTo(455, 330, 465, 470), n.closePath(), n.fill(), n.fillStyle = `#9a5a33`, n.beginPath(), n.moveTo(220, 290), n.lineTo(310, 290), n.lineTo(295, 355), n.lineTo(265, 380), n.lineTo(235, 355), n.closePath(), n.fill(), n.strokeStyle = `#e8c04a`, n.lineWidth = 6, n.beginPath(), n.moveTo(225, 320), n.quadraticCurveTo(265, 395, 305, 320), n.stroke(), Ty(n, 265, 210, 105, {
    skin: `#a5653c`,
    shades: !0,
    hair: 0.3
  });
  let a = [];
  for (let e = 0; e <= 26; e++) {
    let t = e / 26,
      n = Math.PI * (0.05 + 0.9 * t);
    a.push([265 - Math.cos(n) * 120, 312 + Math.sin(n) * 120]);
  }
  Ey(n, a, 15);
  let o = [];
  for (let e = 0; e <= 20; e++) {
    let t = e / 20,
      n = Math.PI * (0.12 + 0.76 * t);
    o.push([265 - Math.cos(n) * 92, 318 + Math.sin(n) * 88]);
  }
  Ey(n, o, 12), n.textAlign = `center`, n.textBaseline = `middle`, n.font = `700 42px ${Sy}`, n.lineWidth = 7, n.strokeStyle = `#3a0636`, n.lineJoin = `round`, n.strokeText(`ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು`, 745, 52), n.fillStyle = `#ffe14a`, n.fillText(`ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು`, 745, 52), n.save(), n.translate(745, 128), n.transform(1, 0, -0.18, 1, 0, 0), n.font = `900 76px ${Cy}`, n.lineWidth = 10, n.strokeStyle = `#b0102a`, n.strokeText(`HAPPY BIRTHDAY`, 0, 0), n.fillStyle = `#ffffff`, n.fillText(`HAPPY BIRTHDAY`, 0, 0), n.restore(), Dy(n, `SEENU ANNA`, 745, 228, 118, `900 118px ${Cy}`, 9), n.fillStyle = `#d0102c`, n.beginPath(), n.moveTo(560, 300), n.lineTo(930, 300), n.lineTo(912, 322), n.lineTo(930, 344), n.lineTo(560, 344), n.lineTo(578, 322), n.closePath(), n.fill(), n.font = `800 30px ${Cy}`, n.fillStyle = `#fff`, n.fillText(`5th BLOCK-ina BOSS  ·  NAMMA PRIDE`, 745, 323), n.font = `600 22px ${Sy}`, n.fillStyle = `#ffe9b0`, n.fillText(`ನೂರು ವರ್ಷ ಸುಖವಾಗಿ ಬಾಳಿ`, 745, 372), n.fillStyle = `rgba(20,4,40,0.88)`, n.fillRect(0, 404, e, 108), n.font = `700 16px ${Sy}`, n.fillStyle = `#ffd34a`, n.textAlign = `left`, n.fillText(`ಶುಭ ಹಾರೈಕೆ`, 18, 428), n.font = `800 17px ${Cy}`, n.fillStyle = `#fff`, n.fillText(`5th BLOCK BOYS`, 18, 452);
  let s = [`MACHA`, `KITTY`, `BABU`, `CHINNI`, `PAPPU`, `MANJU`, `GUNDU`, `DEVU`],
    c = [`#9a5a33`, `#b87348`, `#7d4527`, `#a8683f`];
  return n.textAlign = `center`, s.forEach((e, t) => {
    let r = 205 + t * 102;
    n.fillStyle = `#ffd34a`, n.beginPath(), n.arc(r, 446, 31, 0, Math.PI * 2), n.fill(), n.save(), n.beginPath(), n.arc(r, 446, 28, 0, Math.PI * 2), n.clip(), n.fillStyle = t % 2 ? `#3a1a6a` : `#6a1a5a`, n.fillRect(r - 30, 416, 60, 60), Ty(n, r, 450, 20, {
      skin: c[t % 4],
      shades: t % 3 == 0,
      hair: 0.1 + t % 3 * 0.1,
      tache: t % 4 != 2,
      beard: t % 4 == 1
    }), n.restore(), n.font = `800 14px ${Cy}`, n.fillStyle = `#fff`, n.fillText(e, r, 492);
  }), n.font = `600 11px sans-serif`, n.fillStyle = `rgba(255,255,255,0.6)`, n.textAlign = `right`, n.fillText(`Design: Sakkath Flex Works`, 1014, 505), Oy = new w(t), Oy.colorSpace = colorSpace2, Oy.anisotropy = 4, Oy;
}
var Ay = null;
function jy() {
  if (Ay) return Ay;
  let e = document.createElement(`canvas`);
  e.width = e.height = 256;
  let t = e.getContext(`2d`);
  t.fillStyle = `#fff7ec`, t.fillRect(0, 0, 256, 256), t.strokeStyle = `#ff8fb8`, t.lineWidth = 8, t.beginPath(), t.arc(128, 128, 112, 0, Math.PI * 2), t.stroke(), t.fillStyle = `#e0306a`, t.textAlign = `center`, t.textBaseline = `middle`, t.font = `italic 700 30px Georgia, serif`, t.fillText(`Happy Birthday`, 128, 96), t.font = `italic 800 36px Georgia, serif`, t.fillText(`Seenu Anna`, 128, 146), t.fillStyle = `#37a845`;
  for (let e = 0; e < 6; e++) {
    let n = e / 6 * Math.PI * 2;
    t.beginPath(), t.arc(128 + Math.cos(n) * 92, 128 + Math.sin(n) * 92, 6, 0, Math.PI * 2), t.fill();
  }
  return Ay = new w(e), Ay.colorSpace = colorSpace2, Ay;
}
var My = class {
  g;
  at;
  life;
  t = 0;
  hold = !1;
  undo = [];
  constructor(e, t, n) {
    this.g = e, this.at = t, this.life = n;
  }
  npc(e, t, n, r = 0) {
    let i = new npc16(this.g, e, new N(t, 0.2, n), r);
    return this.undo.push(() => i.dispose()), i;
  }
  prop(e, t, n, r = 0, i = 0.15) {
    try {
      let a = library8(e);
      return a.position.set(t, i, n), a.rotation.y = r, this.add(a);
    } catch {
      return null;
    }
  }
  add(e, t = this.g.r.scene) {
    return t.add(e), this.undo.push(() => e.removeFromParent()), e;
  }
  vehicle(e, t, n, r) {
    let i = this.g.spawnVehicle(e, new N(t, 0, n), r, 3);
    return this.undo.push(() => {
      this.g.vehicles.has(i) && this.g.ride !== i && this.g.removeVehicle(i);
    }), i;
  }
  onEnd(e) {
    this.undo.push(e);
  }
  end() {
    for (let e of this.undo.reverse()) try {
      e();
    } catch {}
    this.undo = [];
  }
  near(e) {
    return np(this.g.playerPos, this.at) < e;
  }
};
function Ny(e, t, n, r, i, a = 30) {
  let o = pp(e, t, n),
    s = gp(o.x, o.z, e => e.rank >= r && e.rank <= i && Math.hypot(hp(e.a).x - hp(e.b).x, hp(e.a).z - hp(e.b).z) > a);
  if (!s || s.d > 40) return null;
  let c = hp(s.e.a),
    l = Math.hypot(hp(s.e.b).x - c.x, hp(s.e.b).z - c.z),
    u = Math.max(12, Math.min(l - 12, s.t));
  return {
    x: c.x + s.dx * u,
    z: c.z + s.dz * u,
    dx: s.dx,
    dz: s.dz,
    edge: s.e,
    len: l,
    t: u
  };
}
function Py(e, t, n, r) {
  let i = 2;
  return a => {
    if (e.near(t) && (i -= a) <= 0) {
      i = n;
      let [t, a] = r();
      e.g.hud.say(t, a, 2600);
    }
  };
}
var Fy = {
    ped_student_m: `ped_club_m2`,
    ped_techie: `ped_club_m1`,
    ped_delivery: `ped_club_m1`,
    ped_student_f: `ped_club_f1`,
    ped_office_f: `ped_club_f1`
  },
  Iy = e => ({
    ...e,
    model: Fy[e.model] ?? e.model
  }),
  Ly = e => Iy(cast2(e)),
  Ry = [`ped_student_m`, `ped_techie`, `ped_labourer`, `ped_mechanic`, `ped_office_m`, `ped_auto`, `ped_jogger`, `ped_vendor`],
  zy = [`ped_labourer`, `ped_vendor`, `ped_labourer`, `ped_mechanic`],
  By = e => ({
    model: zy[e % zy.length],
    height: 1.6 + e * 3 % 5 * 0.03
  }),
  Vy = (e, t = 0) => Iy({
    model: Ry[(e * 5 + t * 3) % Ry.length],
    height: 1.62 + (e * 7 + t) % 5 * 0.035
  });
function Hy(e, t, n, r, i = 240, a = 45) {
  let o = Math.random() < 0.5 ? 1 : -1,
    s = Uv({
      x: t.x,
      z: t.z,
      dx: t.dx * o,
      dz: t.dz * o,
      edge: t.edge
    }, i, a);
  if (s.path.len - s.s0 < i * 0.6) {
    let e = Uv({
      x: t.x,
      z: t.z,
      dx: -t.dx * o,
      dz: -t.dz * o,
      edge: t.edge
    }, i, a);
    e.path.len - e.s0 > s.path.len - s.s0 && (s = e, o = -o);
  }
  let {
      path: c,
      s0: l
    } = s,
    u = Math.min(3, c.width / 4);
  return new uy(e, c, l, n(u), {
    ...r,
    lane: u
  });
}
function Uy() {
  let e = [];
  return {
    later(t, n) {
      e.push({
        t,
        f: n
      });
    },
    tick(t) {
      for (let n = e.length - 1; n >= 0; n--) if ((e[n].t -= t) <= 0) {
        let t = e[n].f;
        e.splice(n, 1), t();
      }
    }
  };
}
var Wy = `procession-tamte|rally-tamte|rally-dhol`,
  Gy = e => Math.min(1, Math.max(0, e.r.lamps ?? 0)),
  Ky = [16765770, 15263984, 16736168, 4579450, 4892927, 16747039],
  vector8 = new N(),
  vector9 = new N();
function Yy(e, t, n) {
  t.free || (e.act(t, `fire`, 0.7), e.muzzle(t, vector8, vector9), n.burst(vector8, vector9, 170, 8.5, 0.32, t.y, Ky), audio23.play(`firecracker`, {
    pos: vector8,
    vol: 0.45,
    pitch: 1.7
  }), vehicle6.fx?.puff(`smoke`, vector8.x, vector8.y, vector8.z, vector9.x, vector9.y, vector9.z, 3));
}
function Xy(e, t, n) {
  let r = e.place(n, -2.3, {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    }),
    i = e.place(n + 0.4, 2.3, {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    }),
    a = e.members[0]?.y ?? 0;
  t.saravedi(new N(r.x, a, r.z), new N(i.x, a, i.z));
}
function Zy(e, t, n, r = 14, i = 13) {
  let a = [],
    o = {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    };
  for (let e = 0; e < n; e++) {
    let n = e % 2 ? 1 : -1,
      s = t.path.at(t.s + r + e * i, o),
      c = n * (t.path.width / 2 + 1.2),
      l = rp(s.x + s.dz * c, s.z - s.dx * c, 0.9);
    np(l, s) > t.path.width / 2 + 5 || query15(l.x, l.z, 0.3) || a.push({
      spec: Ly(400 + e * 31 + Math.floor(Math.random() * 50)),
      role: e % 3 == 2 ? `clap` : `film`,
      u: 0,
      v: 0,
      pin: {
        x: l.x,
        z: l.z
      }
    });
  }
  return a;
}
var Qy = (() => {
  let e = null;
  return () => {
    if (e) return e;
    let t = document.createElement(`canvas`);
    t.width = 256, t.height = 160;
    let n = t.getContext(`2d`);
    return n.fillStyle = `#6b2fa3`, n.fillRect(0, 0, 256, 80), n.fillStyle = `#16a6a0`, n.fillRect(0, 80, 256, 80), n.fillStyle = `#fff`, n.font = `900 40px "Big Shoulders Display", Impact, sans-serif`, n.textAlign = `center`, n.fillText(`MUNNADE`, 128, 95), n.beginPath(), n.moveTo(128, 18), n.lineTo(150, 50), n.lineTo(106, 50), n.fill(), e = new w(t), e.colorSpace = colorSpace2, e;
  };
})();
function $y(e, t) {
  let n = e.g,
    r = Ny(n, 35, 80, 2, 3, 26) ?? Ny(n, 35, 80, 1, 3, 26);
  if (!r) return null;
  e.life = 140;
  let i = null,
    a = null,
    o = new N(),
    s = {
      x: 0,
      z: 0,
      dx: 0,
      dz: 0
    },
    c = Hy(e, r, () => [], {
      pace: 0,
      move: [1, 1],
      stop: [1, 1],
      bpm: 138
    }, 60, 20),
    l = c.path.at(c.s, s),
    u = l.dz,
    d = -l.dx,
    f = c.path.width / 2 - 1.15,
    p = Math.atan2(l.dx, l.dz),
    m = l.x + u * f,
    h = l.z + d * f;
  e.at = {
    x: m,
    z: h
  }, i = e.vehicle(G([`suv`, `sedan`]), m, h, p), i.controls = {
    throttle: 0,
    brake: 1,
    steer: 0,
    handbrake: !0
  }, i.lights = !0;
  let g = Math.sin(p),
    _ = Math.cos(p),
    v = i.model.half.z - 0.62,
    y = m + g * v,
    b = h + _ * v;
  i.model.root.updateMatrixWorld(!0);
  let x = new ee(new N(y, 5, b), new N(0, -1, 0), 0, 6).intersectObject(i.model.root, !0)[0],
    S = x ? x.point.y : i.position.y + i.model.half.y * 1.2,
    C = Pv(jy());
  C.scale.setScalar(1.3), C.position.set(y, S, b), e.add(C), i.model.root.attach(C), o.set(y, S + 0.16, b);
  let w = {
      x: y + g * 1.05,
      z: b + _ * 1.05
    },
    T = {
      x: y,
      z: b
    },
    E = (e, t, n) => {
      let r = -1.3 + 2.6 * e / Math.max(1, t - 1);
      return {
        x: w.x + (g * Math.cos(r) + u * Math.sin(r)) * n,
        z: w.z + (_ * Math.cos(r) + d * Math.sin(r)) * n
      };
    };
  a = c.join({
    spec: {
      model: `ped_office_m`,
      height: 1.72
    },
    role: `anna`,
    u: 0,
    v: 0,
    garland: 3,
    shades: !0,
    pin: w,
    faceTo: T
  });
  let te = c.join({
      spec: Vy(6, 9),
      role: `clap`,
      u: 0,
      v: 0,
      garland: 1,
      pin: {
        x: w.x + u * 0.75 + g * 0.15,
        z: w.z + d * 0.75 + _ * 0.15
      },
      faceTo: T
    }),
    D = [`film`, `cheer`, `film`, `clap`, `film`, `cheer`, `film`];
  D.forEach((e, t) => c.join({
    spec: Vy(t, 13),
    role: e,
    u: 0,
    v: 0,
    garland: +(t === 3),
    pin: E(t, D.length, 1.6 + t % 2 * 0.55),
    faceTo: T
  }));
  let ne = (e, t) => ({
      x: w.x + (g * Math.cos(e) + u * Math.sin(e)) * t,
      z: w.z + (_ * Math.cos(e) + d * Math.sin(e)) * t
    }),
    re = [c.join({
      spec: Vy(3, 8),
      role: `cannon`,
      u: 0,
      v: 0,
      pin: ne(-0.75, 3.1),
      faceTo: T
    }), c.join({
      spec: Vy(4, 8),
      role: `cannon`,
      u: 0,
      v: 0,
      pin: ne(0.75, 3.1),
      faceTo: T
    })];
  for (let e = 0; e < 6; e++) {
    let t = -2.6 + e * 1.05,
      n = -3.8 - e % 2 * 0.9;
    c.join({
      spec: By(e),
      role: `tamate`,
      u: 0,
      v: 0,
      pin: {
        x: w.x + g * t + u * n,
        z: w.z + _ * t + d * n
      },
      faceTo: w
    });
  }
  [[`teenmaar`, `flail`], [`lungi`, `point`], [`shimmy`, `jump`]].forEach((e, t) => c.join({
    spec: Vy(t, 3),
    role: `dance`,
    styles: e,
    u: 0,
    v: 0,
    pin: {
      x: w.x + g * (1.2 + t * 1.1) + u * -2.4,
      z: w.z + _ * (1.2 + t * 1.1) + d * -2.4
    },
    faceTo: w
  }));
  for (let t of Zy(e, c, 3, -14, 14)) c.join(t);
  let ie = new A(new Se(0.05, 8, 6), new M({
    color: 16774378,
    roughness: 0.5
  }));
  ie.scale.set(1, 0.7, 0.35), ie.visible = !1;
  let O = new fy(e),
    k = new hy(e, O),
    ae = c.members.filter(e => e.role === `film`),
    oe = Uy(),
    se = new N(),
    ce = 0,
    le = 0,
    j = t => e.near(t),
    ue = () => {
      for (let e of c.members) e.role !== `tamate` && e.role !== `anna` && e.role !== `cannon` && c.act(e, `cheerjump`, 1.8);
      re.forEach((e, t) => oe.later(0.1 + t * 0.25, () => Yy(c, e, O)));
      for (let e of ae) Math.random() < 0.6 && oe.later(Math.random() * 0.6, () => e.prop && k.flashAt(e.prop.getWorldPosition(vector8), 0.3));
      let e = c.place(4, -3.5, s),
        t = a.y;
      k.saravedi(new N(e.x, t, e.z), new N(e.x + g * 5, t, e.z + _ * 5)), j(45) && n.hud.say(`Seenu anna's boys`, menus33.birthdayCake[0], 2800);
    };
  oe.later(12, () => j(45) && n.hud.toast(menus33.birthdayCount[0], 1800)), oe.later(14.4, () => j(45) && n.hud.toast(menus33.birthdayCount[1], 1800)), oe.later(14.5, () => {
    a?.prop2 && (a.prop2.visible = !0);
  }), oe.later(15.2, () => a && c.act(a, `cut`, 2.6, o)), oe.later(16.85, ue), oe.later(18.6, () => {
    a?.prop2 && (a.prop2.visible = !1), c.act(te, `smear`, 1.7, se);
  }), oe.later(19.2, () => {
    if (a?.bones) {
      a.bones.Head.add(ie), ie.position.set(0, 0.1, 0.1);
      let e = 1 / (a.bones.Head.getWorldScale(vector8).x || 1);
      ie.scale.set(e, 0.7 * e, 0.35 * e), ie.visible = !0;
    }
  }), oe.later(20.5, () => j(30) && n.hud.say(`Seenu anna's boys`, menus33.birthdayCake[1], 2600)), oe.later(45, ue), e.onEnd(() => {
    audio23.eventMusic(null), ie.removeFromParent();
  });
  let de = new by(e, 5);
  de.update(0, w.x, S - 0.9, w.z);
  let fe = !1;
  return {
    tick(t) {
      if (c.tick(t), de.update(t, w.x, S - 0.9, w.z), O.update(t, e.t), k.update(t), oe.tick(t), c.broken) audio23.eventMusic(null);else {
        if (a?.bones && (a.bones.Head.getWorldPosition(se), se.addScaledVector(vector8.set(g, 0, _), -0.12).y += 0.06), e.t > 6 && e.t < 40 && j(70) && (ce -= t) < 0) {
          ce = 0.035;
          for (let e of [-0.06, 0.06]) vehicle6.fx?.puff(`spark`, o.x + u * e, o.y + 0.22, o.z + d * e, (Math.random() - 0.5) * 1.2, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 1.2, 1);
        }
        audio23.eventMusic(Wy, c.members.find(e => e.role === `tamate`).npc.position), j(25) && e.t > 25 && (le -= t) < 0 && (le = 14, n.hud.say(`Seenu anna's boys`, G(menus33.birthdayCake.slice(2)), 2400));
      }
    },
    action() {
      return fe || c.broken || !a || n.ride ? null : {
        x: a.x,
        z: a.z,
        r: 3.5,
        hint: `[E] Wish Seenu anna`,
        act: async () => {
          fe = !0, await n.hud.say(`You`, `Happy birthday, anna!`, 1600), await n.hud.say(`Seenu anna`, G(menus33.birthdayWish), 3200), n.hud.toast(`A piece of midnight cake. Frosting on your sleeve.`, 2600), t.learnChance(0.4);
        }
      };
    }
  };
}
var eb = {
  birthday: (e, t) => e >= 18.5 || e < 1 ? 2.5 : t && e >= 12 ? 1.6 : e >= 10 ? 0.25 : 0
};
function tb(e) {
  let t = e.weather.hour,
    n = bangalore7(bangalore2(e.q)),
    r = Object.keys(nb),
    i = r.map(e => eb[e]?.(t, n) ?? 1),
    a = Math.random() * i.reduce((e, t) => e + t, 0);
  for (let e = 0; e < r.length; e++) if ((a -= i[e]) <= 0) return r[e];
  return r[0];
}
var nb = {
    baraat(e, t) {
      let n = Ny(e.g, 50, 100, 1, 2);
      if (!n) return null;
      e.at = n;
      let r = Hy(e, n, () => {
          let e = [];
          return [`trumpet`, `clarinet`, `trumpet`, `bass`, `dhol`, `trumpet`].forEach((t, n) => e.push({
            spec: Vy(n, 4),
            role: t,
            u: 6.6 + (n % 2 ? 1.3 : 0) + (n >> 2) * 1.2,
            v: -1.3 + n % 3 * 1.3,
            cap: !0
          })), [[`ped_saree`, [`hanky`, `shimmy`]], [`ped_office_m`, [`bhangra`, `point`]], [`ped_salwar`, [`bhangra`, `hanky`]], [`ped_student_m`, [`teenmaar`, `flail`, `whistle`]], [`ped_aunty`, [`shimmy`, `hanky`]], [`ped_techie`, [`bhangra`, `lungi`]]].forEach(([t, n], r) => e.push({
            spec: {
              model: t,
              height: 1.5 + r % 3 * 0.1
            },
            role: `dance`,
            styles: n,
            u: 2.2 + r % 3 * 1.2,
            v: -1.4 + (r >> 1) * 1
          })), e.push({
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
          }), e.push({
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
          }), e;
        }, {
          pace: 0.8,
          move: [5, 8],
          stop: [8, 12],
          bpm: 125
        }),
        i = new fy(e),
        a = new hy(e, i),
        o = new vy(e, r, [`hatchback`, `auto`, `sedan`], r.o.lane),
        s = new by(e),
        c = Uy();
      r.onStop = () => {
        Math.random() < 0.3 && c.later(1.5, () => Xy(r, a, 10.5));
      };
      let l = !1,
        u = 0;
      e.g.hud.toast(`A wedding baraat is dancing down the road. Band, baja, full road block.`, 4e3);
      let d = Py(e, 30, 9, () => [`Band uncle`, G(menus33.baraat)]);
      e.onEnd(() => audio23.eventMusic(null));
      let f = r.members[0];
      return {
        tick(t) {
          r.tick(t), e.at = r.at, s.update(t, r.at.x, r.members[0]?.y ?? 0, r.at.z), i.update(t, e.t), a.update(t), o.update(t), c.tick(t), d(t), r.broken ? audio23.eventMusic(null) : (audio23.eventMusic(`band`, f.npc.position), e.near(60) && (u -= t) < 0 && (u = 0.7 + Math.random(), audio23.play(Math.random() < 0.5 ? `whistle` : `bell`, {
            pos: f.npc.position,
            vol: 0.5
          })));
        },
        action() {
          let n = r.members.find(e => e.role === `dance`);
          return l || r.broken ? null : {
            x: n.x,
            z: n.z,
            r: 4.5,
            hint: `[E] Dance with the baraat`,
            act: async () => {
              l = !0, e.g.locked = !0;
              try {
                await r.playerDance(`bhangra`, 4);
              } finally {
                e.g.locked = !1;
              }
              await e.g.hud.say(`Bride's uncle`, `Sakkath steps! Thogo, nooru rupaayi. Nanna hendthi-ge helbeda.`, 3e3), e.g.addMoney(100), t.learnChance(0.5);
            }
          };
        }
      };
    },
    procession(e) {
      let t = Ny(e.g, 50, 100, 1, 2);
      if (!t) return null;
      e.at = t;
      let n = Hy(e, t, () => {
          let e = [];
          for (let t = 0; t < 6; t++) e.push({
            spec: By(t + 1),
            role: `tamate`,
            u: 8 + (t >> 1) * 0 + t % 2 * 1.2,
            v: -1.4 + (t >> 1) * 1.4,
            back: !0
          });
          return [[`teenmaar`, `jump`], [`flail`, `teenmaar`], [`hanky`, `whistle`], [`jump`, `point`], [`teenmaar`, `shimmy`]].forEach((t, n) => e.push({
            spec: Vy(n, 6),
            role: `dance`,
            styles: t,
            u: 3.6 + n % 2 * 1.3,
            v: -1.5 + n * 0.75
          })), e.push({
            spec: Vy(1, 7),
            role: `push`,
            u: -2.85,
            v: 0.38
          }, {
            spec: Vy(2, 7),
            role: `push`,
            u: -2.85,
            v: -0.38
          }), [`ped_saree`, `ped_aunty`, `ped_elder`, `ped_student_f`, `ped_salwar`].forEach((t, n) => e.push({
            spec: {
              model: t,
              height: 1.5 + n % 3 * 0.08
            },
            role: `clap`,
            u: -4.2 - (n >> 1) * 1.1,
            v: -1.2 + n % 3 * 1.2
          })), e;
        }, {
          pace: 0.7,
          move: [6, 9],
          stop: [10, 14],
          bpm: 130
        }),
        r = new xy(e, e => {
          try {
            return library8(e);
          } catch {
            return null;
          }
        }),
        i = n.members.filter(e => e.role === `push`),
        a = new fy(e),
        o = new hy(e, a),
        s = new vy(e, n, [`auto`, `hatchback`, `scooter`, `sedan`], n.o.lane),
        c = new by(e),
        l = Uy(),
        u = {
          x: 0,
          z: 0,
          dx: 0,
          dz: 1
        };
      return n.onStop = () => {
        Math.random() < 0.35 && l.later(2, () => Xy(n, o, 11));
      }, e.g.hud.toast(`A festival procession is heading to the lake. Tamte drums, full road block, zero chance of reaching on time.`, 4500), e.onEnd(() => audio23.eventMusic(null)), {
        tick(t) {
          n.tick(t), e.at = n.at, c.update(t, n.at.x, n.members[0]?.y ?? 0, n.at.z), a.update(t, e.t), o.update(t), s.update(t), l.tick(t), n.place(-0.9, 0, u), r.update(u.x, n.members[0].y, u.z, Math.atan2(u.dx, u.dz), n.beat.t), i.forEach((e, t) => {
            e.handL = r.handle(t ? -1 : 1, e.handL ?? new N()).addScaledVector(vector8.set(0, 1, 0), -0.02), e.handR = r.handle(t ? -0.6 : 0.6, e.handR ?? new N());
          }), n.broken ? audio23.eventMusic(null) : audio23.eventMusic(`procession`, n.members[0].npc.position);
        }
      };
    },
    birthday(e, t) {
      let n = e.g,
        r = n.weather.hour;
      if (r >= 23.25 || r < 1) return $y(e, t);
      let i = Ny(n, 45, 90, 1, 2, 30) ?? Ny(n, 45, 90, 1, 3, 30);
      if (!i) return null;
      e.at = i, e.life = 150;
      let a = Hy(e, i, () => {
        let e = [];
        for (let t = 0; t < 8; t++) e.push({
          spec: By(t),
          role: `tamate`,
          u: 7.8 + (t >> 2) * 1.25,
          v: -1.7 + (t & 3) * 1.12 + (t >> 2) * 0.35,
          back: !0
        });
        return [[`teenmaar`, `flail`, `jump`], [`point`, `lungi`, `whistle`], [`naagin`, `teenmaar`], [`charmer`, `shimmy`, `teenmaar`], [`hanky`, `lungi`, `point`], [`flail`, `jump`, `teenmaar`], [`shimmy`, `bhangra`, `whistle`]].forEach((t, n) => e.push({
          spec: Vy(n, 3),
          role: `dance`,
          styles: t,
          u: 2.4 + n % 3 * 1.35,
          v: -1.9 + n * 0.62,
          garland: +(n === 1)
        })), e.push({
          spec: Vy(2, 5),
          role: `lifter`,
          styles: [`teenmaar`, `point`],
          u: 4.3,
          v: 0.4
        }, {
          spec: {
            ...Vy(5, 5),
            height: 1.6
          },
          role: `rider`,
          styles: [`teenmaar`, `flail`],
          u: 3.6,
          v: -0.5
        }), e.push({
          spec: Vy(3, 8),
          role: `cannon`,
          u: 1.2,
          v: 2
        }), e.push({
          spec: {
            model: `ped_office_m`,
            height: 1.72
          },
          role: `wave`,
          u: 0,
          v: 0,
          garland: 3,
          shades: !0
        }), e.push({
          spec: Vy(4, 9),
          role: `cheer`,
          u: -0.7,
          v: 1.15,
          garland: 1
        }, {
          spec: Vy(6, 9),
          role: `clap`,
          u: -0.7,
          v: -1.15,
          garland: 1,
          shades: !0
        }), e.push({
          spec: Vy(7, 9),
          role: `film`,
          u: 1.3,
          v: -1.5,
          back: !0
        }), e.push({
          spec: Vy(0, 10),
          role: `pole`,
          u: -2.7,
          v: 1.65
        }, {
          spec: Vy(1, 10),
          role: `pole`,
          u: -2.7,
          v: -1.65
        }), e.push({
          spec: Vy(8, 11),
          role: `clap`,
          u: -4.5,
          v: 0.6
        }, {
          spec: Ly(77),
          role: `film`,
          u: -4.7,
          v: -0.9
        }), e;
      }, {
        pace: 0.85,
        move: [5, 8],
        stop: [9, 14],
        bpm: 138
      });
      for (let t of Zy(e, a, 4)) a.join(t);
      let o = a.members.find(e => e.role === `wave`),
        s = a.members.find(e => e.role === `film` && e.back);
      s && (s.faceTo = o);
      let [c, l] = a.members.filter(e => e.role === `pole`).sort((e, t) => t.v - e.v),
        u = new gy(e, ky()),
        d = new fy(e),
        f = new hy(e, d),
        p = new vy(e, a, [`suv`, `hatchback`, `auto`, `scooter`, `sedan`], a.o.lane),
        m = p.cars[0]?.v.model.kind === `suv` ? p.cars[0].v : null;
      m && (yy(e, m, ky()), p.quiet.add(m)), p.onShout = e => {
        let t = e.driver;
        e !== m && t instanceof npc16 && (npc26.test(t.charSpec.model) ? n.hud.say(`Stuck driver`, G(menus33.birthdayHonk), 2600) : npc5(n, `driver`, e.position, {
          model: t.charSpec.model
        }));
      };
      let h = new by(e),
        g = a.members.find(e => e.role === `rider`),
        _ = a.members.find(e => e.role === `cannon`),
        v = Uy(),
        y = -1,
        b = () => {
          g && y < 0 && !g.free && (y = 0);
        };
      a.onStop = () => {
        let e = Math.random();
        (e < 0.45 || Math.random() < 0.3) && v.later(2.2 + Math.random(), () => _ && Yy(a, _, d)), (e >= 0.45 && e < 0.8 || Math.random() < 0.25) && v.later(1.5, () => Xy(a, f, 10.8)), (e >= 0.8 || Math.random() < 0.3) && v.later(0.8, b);
      }, v.later(3, () => _ && Yy(a, _, d)), n.hud.toast(`Tamate drums ahead: somebody's Anna is having a birthday. Full road block, full volume.`, 4500);
      let x = Py(e, 28, 7, () => [G([`Anna's boys`, `Seenu anna fan`, `Tamate troupe`]), G(menus33.birthday)]),
        S = 10;
      e.onEnd(() => audio23.eventMusic(null));
      let C = !1;
      return {
        tick(t) {
          a.tick(t), e.at = a.at, h.update(t, a.at.x, a.members[0]?.y ?? 0, a.at.z), u.update(c, l, e.t, Gy(n)), d.update(t, e.t), f.update(t), p.update(t), v.tick(t), a.broken ? audio23.eventMusic(null) : (g && y >= 0 && (y += t, g.anim = y > 0.5 && y < 8.4 ? `ride` : null, g.lift = y < 0.5 ? 0.01 : y < 1.6 ? (y - 0.5) / 1.1 : y < 7.4 ? 1 : y < 8.4 ? 1 - (y - 7.4) : 0, y > 8.6 && (y = -1, g.lift = 0)), audio23.eventMusic(Wy, a.members[0].npc.position), n.locked || x(t), e.near(25) && (S -= t) < 0 && (S = 16 + Math.random() * 10, n.hud.say(`Onlooker`, G(menus33.birthdayCrowd), 2400)));
        },
        action() {
          if (C || a.broken || n.ride) return null;
          let e = a.place(3.2, 0, {
            x: 0,
            z: 0,
            dx: 0,
            dz: 0
          });
          return {
            x: e.x,
            z: e.z,
            r: 5,
            hint: `[E] Dance with Anna's boys`,
            act: async () => {
              C = !0, n.locked = !0;
              try {
                await a.playerDance(G([`teenmaar`, `lungi`, `point`]), 5.5, !0);
              } finally {
                n.locked = !1;
              }
              await n.hud.say(`Anna's boys`, menus33.birthdayJoin[0], 2600), await n.hud.say(`Anna's boys`, menus33.birthdayJoin[1], 2600), t.learnChance(0.5);
            }
          };
        }
      };
    },
    cricket(e, t) {
      let n = Ny(e.g, 35, 90, 3, 3, 26);
      if (!n) return null;
      e.at = n;
      let r = e.g,
        i = new N(n.dx, 0, n.dz),
        a = new N(n.x, 0, n.z),
        o = new N(n.dz, 0, -n.dx),
        s = a.clone().addScaledVector(i, -8),
        c = a.clone().addScaledVector(i, 8),
        l = e => ({
          model: [`ped_student_m`, `ped_student_f`, `ped_jogger`, `ped_techie`, `ped_student_m`][e],
          height: 1.45 + e * 0.05
        }),
        u = e.npc(l(0), s.x, s.z, Math.atan2(n.dx, n.dz)),
        d = e.npc(l(1), c.x, c.z, Math.atan2(-n.dx, -n.dz)),
        f = [2, 3, 4].map(t => {
          let n = a.clone().addScaledVector(o, (t - 3) * 4.5).addScaledVector(i, t * 2);
          return Object.assign(e.npc(l(t), n.x, n.z), {
            home: n
          });
        });
      e.prop(`crate_a`, s.x - n.dx * 1.2, s.z - n.dz * 1.2, Math.atan2(n.dx, n.dz), 0);
      let p = e.add(new A(new Se(0.075, 10, 8), new M({
        color: 14217306,
        roughness: 0.6
      })));
      p.castShadow = !0, p.position.copy(c).setY(1);
      let m = null,
        h = `wait`,
        g = 2,
        _ = !1,
        v = !1,
        y = (e, t, n, r, i = !1) => {
          m = {
            a: e.clone().setY(Math.max(e.y, 0.9)),
            b: t.clone(),
            dur: n,
            t: 0,
            h: r,
            hits: i
          };
        },
        b = Py(e, 25, 11, () => [`Gully captain`, G(menus33.cricket)]);
      e.g.hud.toast(`Gully cricket in the lane ahead. Mind the ball.`, 3500);
      let x = e => {
          if (m) {
            let t = m;
            t.t += e;
            let n = Math.min(1, t.t / t.dur);
            if (p.position.lerpVectors(t.a, t.b, n).setY(Oe.lerp(t.a.y, t.b.y, n) + Math.sin(n * Math.PI) * t.h), t.hits && !v) {
              let e = r.ride;
              e && p.position.distanceTo(e.position) < Math.max(e.model.half.x, e.model.half.z) + 0.4 ? (v = !0, audio23.play(`thud`, {
                pos: e.position
              }), r.cam.shake = Math.max(r.cam.shake, 0.25), r.hud.say(`Gully kids`, G(menus33.ballHit), 2600)) : !e && p.position.distanceTo(r.player.position.clone().setY(1.2)) < 0.6 && (v = !0, r.hurt(0.03, p.position), r.hud.say(`Gully kids`, `Ayyo! Sorry anna, ball kodi please!`, 2600));
            }
            n >= 1 && (m = null);
          }
          if (!_ && !((g -= e) > 0)) {
            if (h === `wait`) h = `bowl`, g = 0.8, d.rig.action(`shove`), y(c.clone().setY(1.8), s.clone().setY(0.5), 0.8, 0.4);else if (h === `bowl`) {
              h = `hit`, g = 1.3, u.rig.action(`punch`), v = !1;
              let e = r.playerPos,
                t = np(e, s) < 28 && Math.random() < 0.4 ? e.clone() : s.clone().addScaledVector(i, 10 + Math.random() * 14).addScaledVector(o, (Math.random() - 0.5) * 16);
              y(s.clone().setY(0.9), t.setY(0.08), 1.3, 3 + Math.random() * 3, !0);
            } else if (h === `hit`) {
              h = `fetch`, g = 4;
              let e = f.reduce((e, t) => t.position.distanceTo(p.position) < e.position.distanceTo(p.position) ? t : e);
              e.goTo(p.position.x, p.position.z, 4.2).then(() => {
                p.position.copy(c).setY(1), e.goTo(e.home.x, e.home.z, 3);
              });
            } else h = `wait`, g = 1.5, p.position.copy(c).setY(1);
          }
        },
        S = async () => {
          _ = e.hold = !0, r.locked = !0;
          try {
            await r.hud.say(`Gully captain`, `Anna batting! Aaru ball. One tip one hand. Kitaki out.`, 2800), u.goTo(s.x + o.x * 3, s.z + o.z * 3), r.player.teleport(s.clone().setY(0.15), Math.atan2(n.dx, n.dz)), r.cam.yaw = r.player.heading + Math.PI, r.cam.snap();
            let e = 0,
              a = !1;
            for (let t = 1; t <= 6 && !a; t++) {
              r.hud.prompt(`Space`, `Swing as it arrives (ball ${t} of 6)`, `activities`), await new Promise(e => setTimeout(e, 1200));
              let n = 0.7 + Math.random() * 0.35,
                l = performance.now();
              d.rig.action(`shove`), y(c.clone().setY(1.8), s.clone().setY(0.5), n, 0.35);
              let u = await new Promise(e => {
                let t = i => {
                    (i.code === `Space` || i.code === `KeyE`) && (removeEventListener(`keydown`, t, !0), clearTimeout(r), e((performance.now() - l) / 1e3 - n));
                  },
                  r = setTimeout(() => {
                    removeEventListener(`keydown`, t, !0), e(9);
                  }, (n + 0.5) * 1e3);
                addEventListener(`keydown`, t, !0);
              });
              r.player.rig.action(`punch`);
              let f = Math.abs(u),
                p = f < 0.07 ? 6 : f < 0.13 ? 4 : f < 0.2 ? 2 : +(f < 0.3);
              p ? (e += p, y(s.clone().setY(0.9), s.clone().addScaledVector(i, 18 + p * 4).addScaledVector(o, (Math.random() - 0.5) * 20).setY(0.08), 1.2, p === 6 ? 8 : 3), audio23.play(`punch`, {
                pos: s,
                vol: 0.7
              }), r.hud.toast(p === 6 ? `SIX! Over the compound wall!` : p === 4 ? `FOUR! Past the parked scooters.` : `${p} run${p > 1 ? `s` : ``}.`)) : Math.random() < 0.45 ? (a = !0, r.hud.toast(`Bowled! The crate is down. So is your pride.`), audio23.play(`thud`, {
                pos: s
              })) : r.hud.toast(`Swing and a miss.`), await new Promise(e => setTimeout(e, 1300));
            }
            r.hud.prompt(null, ``, `activities`), r.hud.toast(`${e} run${e === 1 ? `` : `s`}`), await r.hud.say(`Gully captain`, e >= 20 ? `Sakkath batting! Gully legend! Prathi Sunday banni, anna.` : e >= 8 ? `Paravagilla, anna. Not bad!` : `Ayyo anna... Uncle-u nimginta chennaagi aadthaare. Uncle-ge seventy.`, 3200), e && r.addMoney(e * 5), t.learnChance(0.4), u.goTo(s.x, s.z);
          } finally {
            r.locked = !1, _ = e.hold = !1, r.hud.prompt(null, ``, `activities`);
          }
          h = `wait`, g = 2;
        },
        C = !1;
      return {
        tick(e) {
          x(e), _ || b(e);
        },
        action: () => C || r.ride ? null : {
          x: s.x,
          z: s.z,
          r: 4,
          hint: `[E] Join gully cricket (bat)`,
          act: () => (C = !0, S())
        }
      };
    },
    rally(e, t) {
      let n = Ny(e.g, 45, 90, 1, 2);
      if (!n) return null;
      e.at = n;
      let r = [`ped_office_m`, `ped_labourer`, `ped_aunty`, `ped_student_m`, `ped_elder`, `ped_mechanic`, `ped_vendor`],
        i = Hy(e, n, () => [{
          spec: By(0),
          role: `dhol`,
          u: 6.5,
          v: -0.8,
          back: !0
        }, {
          spec: By(1),
          role: `dhol`,
          u: 6.7,
          v: 0.8,
          back: !0
        }, ...r.map((e, t) => ({
          spec: {
            model: e
          },
          role: t % 2 == 0 ? `walk` : `cheer`,
          u: 3 - (t >> 1) * 1.6,
          v: (t & 1 ? 1 : -1) * 0.8
        }))], {
          pace: 0.95,
          move: [12, 20],
          stop: [3, 5],
          bpm: 110
        }),
        a = new M({
          map: Qy(),
          side: 2,
          roughness: 0.9
        }),
        o = new M({
          color: 9071173
        }),
        s = i.members.filter(e => e.role === `walk`).map(t => {
          let n = e.add(new A(new j(0.02, 0.02, 2.4), o), t.npc.rig.root);
          return n.position.set(0.28, 1.9, 0.15), e.add(new A(new _e(0.9, 0.56), a), n).position.set(0.46, 0.85, 0), n;
        }),
        c = new vy(e, i, [`auto`, `hatchback`, `scooter`], i.o.lane),
        l = new by(e),
        u = !1;
      e.g.hud.toast(`A Munnade Party rally is coming down the road. Slogans at full volume.`, 4e3);
      let d = Py(e, 30, 7, () => [`Munnade Party`, G(menus33.rally)]);
      return e.onEnd(() => audio23.eventMusic(null)), {
        tick(t) {
          i.tick(t), e.at = i.at, l.update(t, i.at.x, i.members[0]?.y ?? 0, i.at.z), c.update(t), d(t), i.broken ? audio23.eventMusic(null) : (audio23.eventMusic(`rally`, i.members[0].npc.position), s.forEach((t, n) => t.rotation.z = Math.sin(e.t * 3 + n) * 0.12));
        },
        action() {
          let n = i.members[2];
          return u || i.broken ? null : {
            x: n.x,
            z: n.z,
            r: 4.5,
            hint: `[E] Take a leaflet`,
            act: async () => {
              u = !0, await e.g.hud.say(`Leaflet`, G(menus33.leaflets), 3600), t.learnChance(0.3);
            }
          };
        }
      };
    },
    downpour(e) {
      let t = e.g.weather,
        n = t.targetRain;
      return t.rain > 0.3 ? null : (e.at = e.g.playerPos.clone(), t.targetRain = 0.95, e.onEnd(() => t.targetRain = n), audio23.play(`thunder`), e.g.hud.toast(`Sudden downpour. Classic Bengaluru: four o'clock, whatever the time.`, 4e3), e.g.hud.notify(`OotaGo`, `Rain surge!`, `+25% on every order while it rains. Partners, drive safe. Customers, tip well.`), {
        tick() {
          e.at = e.g.playerPos.clone();
        }
      });
    },
    jam(e, t) {
      let n = e.g.playerPos,
        r = map5.nodes.filter(e => e.signal && Math.hypot(e.x - n.x, e.z - n.z) > 50 && Math.hypot(e.x - n.x, e.z - n.z) < 150);
      if (!r.length) return null;
      let i = G(r),
        a = map5.edges.find(e => (e.b === i.id || !e.oneWay && e.a === i.id) && e.rank <= 2 && !e.phantom);
      if (!a) return null;
      let o = hp(a.b === i.id ? a.a : a.b),
        s = Math.hypot(i.x - o.x, i.z - o.z);
      if (s < 25) return null;
      let c = (i.x - o.x) / s,
        l = (i.z - o.z) / s,
        u = a.width / 4,
        d = i.x - c * 14 + l * u,
        f = i.z - l * 14 - c * u;
      e.at = {
        x: d,
        z: f
      };
      let p = e.vehicle(`bus`, d, f, Math.atan2(c, l));
      p.controls = {
        throttle: 0,
        brake: 1,
        steer: 0,
        handbrake: !0
      };
      let m = e.npc({
        model: `ped_mechanic`
      }, d + l * 2.4, f - c * 2.4, Math.atan2(-l, c));
      m.idle(`phone`), e.g.hud.toast(`Jam at the ${a.name || `junction`} signal: a city bus broke down. Everyone is honking. Nobody is moving.`, 4500);
      let h = !1;
      return {
        tick() {
          p.controls = {
            throttle: 0,
            brake: 1,
            steer: 0,
            handbrake: !0
          };
        },
        action: () => h ? null : {
          x: m.position.x,
          z: m.position.z,
          r: 3.5,
          hint: `[E] Ask the driver what happened`,
          act: async () => {
            h = !0, m.idle(`talk`), await e.g.hud.say(`Bus driver`, `Clutch plate hoytu, anna. Mechanic hatthu nimishadalli barthaane. Bengaluru hatthu nimisha.`, 3200), await e.g.hud.say(`Bus driver`, `Swalpa adjust maadi. Bakery hinde iro lane-alli hogi.`, 2600), t.learn(4);
          }
        }
      };
    },
    argue(e, t) {
      let n = pp(e.g, 25, 60),
        r = rp(n.x, n.z, -1.3);
      e.at = r;
      let i = e.vehicle(`auto`, r.x, r.z, r.ry + Math.PI / 2);
      i.controls = {
        throttle: 0,
        brake: 1,
        steer: 0,
        handbrake: !0
      };
      let a = Math.sin(r.ry) * 2.6,
        o = Math.cos(r.ry) * 2.6,
        s = Math.sin(r.ry + Math.PI / 2) * 0.8,
        c = Math.cos(r.ry + Math.PI / 2) * 0.8,
        l = e.npc({
          model: `ped_auto`
        }, r.x + a + s, r.z + o + c),
        u = e.npc(Iy(cast2(Math.floor(Math.random() * 999), !1)), r.x + a - s, r.z + o - c);
      l.idle(`talk`), u.idle(`talk`), l.face(u.position.x, u.position.z), u.face(l.position.x, l.position.z);
      let d = 0,
        f = 0,
        p = !1,
        m = Math.random() < 0.5;
      return {
        tick(t) {
          p || !e.near(16) || (f -= t) > 0 || (f = 3.4, e.g.hud.say(d % 2 ? m ? `Newcomer` : `Customer` : `Auto driver`, G(d++ % 2 ? m ? menus33.argueNewcomer : menus33.argueCustomer : m ? menus33.argueDriverNew : menus33.argueDriver), 3e3));
        },
        action: () => p ? null : {
          x: l.position.x,
          z: l.position.z,
          r: 3.5,
          hint: `[E] Settle the argument`,
          act: async () => {
            p = !0, e.g.locked = !0;
            let n = 2;
            try {
              n = await e.g.hud.choice(`Auto driver vs customer`, [`"Swalpa adjust maadi, both of you."`, `Pay the extra ₹20 yourself`, `Walk away. Not your fight.`]);
            } finally {
              e.g.locked = !1;
            }
            n === 0 ? (await e.g.hud.say(`Auto driver`, `Sari, sari. Meter-e. Nimgoskara, guru.`, 2600), t.learn(4)) : n === 1 && (e.g.addMoney(-20), await e.g.hud.say(`Auto driver`, `Sakkath manushya neevu! Banni, next time free ride. (He will not remember.)`, 3e3)), u.wander(), l.idle(`phone`);
          }
        }
      };
    },
    crash(e, t) {
      let n = pp(e.g, 30, 70),
        r = rp(n.x, n.z, -1.6);
      e.at = r;
      let i = e.vehicle(`delivery`, r.x, r.z, r.ry + 2.2),
        a = new k().setFromEuler(new ve(0, r.ry + 2.2, 1.35, `YXZ`));
      i.body.setRotation({
        x: a.x,
        y: a.y,
        z: a.z,
        w: a.w
      }, !0);
      let o = e.npc({
        model: `ped_delivery`
      }, r.x + Math.sin(r.ry) * -1.8, r.z + Math.cos(r.ry) * -1.8);
      o.idle(`down`);
      for (let [t, n] of [[`cardboard_box`, 1.2], [`crate_b`, 2.4], [`trash_bag`, 3]]) e.prop(t, r.x + Math.sin(r.ry + n) * n * 1.4, r.z + Math.cos(r.ry + n) * n * 1.4, n, 0);
      e.g.hud.toast(`A TenMinit rider came off his scooter up ahead.`, 3500);
      let s = !1;
      return {
        action: () => s ? null : {
          x: o.position.x,
          z: o.position.z,
          r: 3,
          hint: `[E] Help the TenMinit rider`,
          act: async () => {
            s = !0, o.idle(), await e.g.hud.say(`TenMinit rider`, G(menus33.crash), 2800), await e.g.hud.say(`TenMinit rider`, `Dhanyavaadagalu, anna. Nillisida first manushya neeve. Naayi kooda nodkondu hoytu.`, 3200), e.g.hud.notify(`KaasuPay`, `TenMinit · ₹50 cashback`, `Thanks for helping a partner. Good karma, now with cashback.`), e.g.addMoney(50), t.learn(15), o.idle(`phone`);
          }
        }
      };
    }
  },
  rb = class {
    g;
    a;
    scene = null;
    live = null;
    wait = 45;
    constructor(e, t) {
      this.g = e, this.a = t;
      let n = e.q.get(`event`);
      n === `none` ? this.wait = 1 / 0 : n && (this.wait = 4, this.forced = n);
    }
    forced = null;
    start(e = tb(this.g)) {
      this.stop();
      let t = new My(this.g, this.g.playerPos.clone(), 120),
        n = null;
      try {
        n = nb[e]?.(t, this.a) ?? null;
      } catch (t) {
        console.error(`event ${e} failed to start`, t);
      }
      return n ? (this.scene = t, this.live = n, !0) : (t.end(), !1);
    }
    stop() {
      this.scene?.end(), this.scene = this.live = null;
    }
    update(e, t) {
      let n = this.scene;
      if (n) {
        n.t += e;
        try {
          this.live.tick?.(e);
        } catch (e) {
          console.error(`event tick failed, stopping it`, e), this.stop(), this.wait = 120;
          return;
        }
        !n.hold && (n.t > n.life || !n.near(200)) && (this.stop(), this.wait = 90 + Math.random() * 90);
      } else !t || (this.wait -= e) > 0 || (this.wait = 20, this.start(this.forced ?? void 0) && (this.forced = null));
    }
    action() {
      try {
        return this.live?.action?.() ?? null;
      } catch (e) {
        return console.error(`event action failed, stopping it`, e), this.stop(), null;
      }
    }
  },
  ib = [{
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
  ab = new Map();
function ob(e) {
  let t = ab.get(e);
  return t || (t = new Promise(t => {
    let n = menus26(e, `photo-mode frame`);
    if (!n) return t(null);
    let r = new Image();
    r.onload = () => t({
      img: r,
      mask: sb(r)
    }), r.onerror = () => t(null), r.src = n;
  }), ab.set(e, t), t);
}
function sb(e) {
  let t = Math.max(1, Math.round(320 * e.naturalHeight / e.naturalWidth)),
    n = document.createElement(`canvas`);
  n.width = 320, n.height = t;
  let r = n.getContext(`2d`, {
    willReadFrequently: !0
  });
  r.drawImage(e, 0, 0, 320, t);
  let i = r.getImageData(0, 0, 320, t).data,
    a = new Uint8Array(320 * t),
    o = [(t >> 1) * 320 + 160],
    s = r.createImageData(320, t),
    c = 0;
  for (; o.length;) {
    let e = o.pop();
    if (a[e] || i[e * 4 + 3] > 200) continue;
    a[e] = 1, c++, s.data[e * 4] = s.data[e * 4 + 1] = s.data[e * 4 + 2] = s.data[e * 4 + 3] = 255;
    let n = e % 320;
    n > 0 && o.push(e - 1), n < 319 && o.push(e + 1), e >= 320 && o.push(e - 320), e < 320 * (t - 1) && o.push(e + 320);
  }
  return c < 320 * t * 0.02 ? (r.fillStyle = `#fff`, r.fillRect(0, 0, 320, t), n) : (r.putImageData(s, 0, 0), n);
}
var cb = class {
    host;
    i = 0;
    box = null;
    cur = null;
    constructor(e) {
      this.host = e;
    }
    get name() {
      return ib[this.i].name;
    }
    get active() {
      return this.i > 0 && !!this.cur;
    }
    async cycle() {
      this.i = (this.i + 1) % ib.length, this.box?.remove(), this.box = null, this.cur = null;
      let e = ib[this.i].id;
      if (!e) return;
      let t = this.i,
        n = await ob(e);
      if (t !== this.i || !n) return;
      this.cur = n;
      let r = n.img.naturalWidth,
        i = n.img.naturalHeight,
        a = document.createElement(`div`);
      a.className = `nu-pf`, a.style.aspectRatio = `${r} / ${i}`, a.style.width = `min(94vw, calc(88vh * ${r / i}))`;
      let o = document.createElement(`img`);
      o.src = n.img.src, o.alt = ``, o.draggable = !1, a.append(o), this.host.prepend(a), this.box = a;
    }
    remove() {
      this.box?.remove(), this.box = null, this.cur = null;
    }
    compose(e) {
      let t = this.cur,
        n = this.box;
      if (!t || !n) return null;
      let r = n.getBoundingClientRect(),
        i = e.width / innerWidth,
        a = e.height / innerHeight,
        o = Math.max(1, Math.round(r.width * i)),
        s = Math.max(1, Math.round(r.height * a)),
        c = document.createElement(`canvas`);
      c.width = o, c.height = s;
      let l = c.getContext(`2d`);
      return l.drawImage(e, r.left * i, r.top * a, r.width * i, r.height * a, 0, 0, o, s), l.globalCompositeOperation = `destination-in`, l.imageSmoothingQuality = `high`, l.drawImage(t.mask, 0, 0, o, s), l.globalCompositeOperation = `source-over`, l.drawImage(t.img, 0, 0, o, s), c;
    }
  },
  lb = [[`None`, `none`], [`Golden hour`, `sepia(0.35) saturate(1.45) hue-rotate(-12deg) brightness(1.06) contrast(1.05)`], [`Film`, `contrast(1.12) saturate(0.82) sepia(0.18) brightness(1.02)`], [`B/W`, `grayscale(1) contrast(1.25) brightness(1.04)`], [`Monsoon`, `saturate(0.85) hue-rotate(12deg) brightness(0.96) contrast(1.1) sepia(0.08)`], [`Sodium night`, `sepia(0.55) saturate(1.7) hue-rotate(-22deg) contrast(1.12) brightness(1.02)`]],
  ub = new N(),
  db = new N(),
  fb = class {
    g;
    score;
    on = !1;
    ui = null;
    filter = 0;
    portrait = !1;
    frames = null;
    yaw = 0;
    pitch = 0;
    pos = new N();
    saved = {
      pos: new N(),
      quat: new k()
    };
    exitIn = 0;
    mx = 0;
    my = 0;
    key = e => this.onKey(e);
    move = e => {
      (document.pointerLockElement || e.buttons & 1) && (this.mx += e.movementX, this.my += e.movementY);
    };
    constructor(e, t) {
      this.g = e, this.score = t;
    }
    open() {
      let e = this.g;
      if (this.on || e.paused || e.locked) return;
      this.on = !0, e.paused = !0, e.hud.show(!1);
      let t = e.r.camera;
      this.saved.pos.copy(t.position), this.saved.quat.copy(t.quaternion), this.pos.copy(t.position);
      let n = new ve().setFromQuaternion(t.quaternion, `YXZ`);
      this.yaw = n.y, this.pitch = n.x, this.ui = hud9(`div`, `nu-photo`, `<div class="vig"></div><div class="bar nu-glass">${hud13(`[WASD] Move`)} ${hud13(`[Q]/[E] Down/Up`)} ${hud13(`[1-6] Filter`)} ${hud13(`[F] Frame`)} ${hud13(`[R] 4:5`)} ${hud13(`[H] Hide Arjun`)} <em></em> ${hud13(`[Enter] Save photo`)} ${hud13(`[O] Exit`)}</div>`), Eo().append(this.ui), this.frames = new cb(this.ui), this.setFilter(this.filter), addEventListener(`keydown`, this.key, !0), addEventListener(`mousemove`, this.move), audio23.play(`camera`, {
        vol: 0.4
      });
      let r = () => {
        this.on && (this.tick(), requestAnimationFrame(r));
      };
      requestAnimationFrame(r);
    }
    close() {
      this.g.player.rig.root.visible = !0, removeEventListener(`keydown`, this.key, !0), removeEventListener(`mousemove`, this.move), this.ui?.remove(), this.ui = null, this.frames = null, this.g.r.renderer.domElement.style.filter = ``, this.g.r.camera.position.copy(this.saved.pos), this.g.r.camera.quaternion.copy(this.saved.quat), this.exitIn = 2;
    }
    setFilter(e) {
      this.filter = e, this.g.r.renderer.domElement.style.filter = lb[e][1] === `none` ? `` : lb[e][1], this.ui?.classList.toggle(`film`, e === 2);
      let t = this.ui?.querySelector(`em`);
      t && (t.textContent = lb[e][0] + (this.frames?.active ? ` · ` + this.frames.name : ``) + (this.portrait ? ` · 4:5` : ``));
    }
    onKey(e) {
      if (e.repeat) return;
      let t = Number(e.key);
      if (t >= 1 && t <= lb.length) this.setFilter(t - 1);else if (e.code === `KeyF`) this.frames?.cycle().then(() => this.setFilter(this.filter));else if (e.code === `KeyR`) this.portrait = !this.portrait, this.ui?.classList.toggle(`p45`, this.portrait), this.setFilter(this.filter);else if (e.code === `KeyH`) {
        let e = this.g.player.rig.root;
        e.visible = !e.visible;
      } else if (e.code === `Enter`) this.save();else if (e.code === `KeyO` || e.code === `Escape`) this.close();else return;
      e.preventDefault(), e.stopImmediatePropagation();
    }
    tick() {
      if (this.exitIn > 0) {
        --this.exitIn === 0 && (this.on = !1, this.g.paused = !1, this.g.hud.show(!0), input.mouse());
        return;
      }
      if (!this.ui) return;
      let e = this.g.r.camera,
        t = 1 / 60;
      this.yaw -= this.mx * 0.0025, this.pitch = Math.max(-1.4, Math.min(1.4, this.pitch - this.my * 0.0025)), this.mx = this.my = 0, e.quaternion.setFromEuler(new ve(this.pitch, this.yaw, 0, `YXZ`)), e.getWorldDirection(ub), db.set(-ub.z, 0, ub.x).normalize();
      let n = input.axis(),
        r = input.held(`ShiftLeft`) ? 12 : 4;
      this.pos.addScaledVector(ub, n.y * r * t).addScaledVector(db, n.x * r * t), this.pos.y += (+!!input.held(`KeyE`, `Space`) - !!input.held(`KeyQ`, `KeyC`)) * r * t;
      let i = this.g.playerPos,
        a = this.pos.clone().sub(i);
      a.length() > 40 && this.pos.copy(i).add(a.setLength(40)), this.pos.y = Math.max(0.4, this.pos.y), e.position.copy(this.pos);
    }
    save() {
      let e = this.g,
        t = e.r.renderer.domElement;
      e.r.render();
      let n = t.width,
        r = t.height,
        i = document.createElement(`canvas`);
      i.width = n, i.height = r;
      let a = i.getContext(`2d`);
      if (a.filter = lb[this.filter][1], a.drawImage(t, 0, 0), a.filter = `none`, this.filter === 2) {
        let e = a.createRadialGradient(n / 2, r / 2, r * 0.35, n / 2, r / 2, r * 0.85);
        e.addColorStop(0, `rgba(0,0,0,0)`), e.addColorStop(1, `rgba(0,0,0,0.55)`), a.fillStyle = e, a.fillRect(0, 0, n, r);
        for (let e = 0; e < n * r / 60; e++) a.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`, a.fillRect(Math.random() * n, Math.random() * r, 1.5, 1.5);
      }
      let o = this.frames?.compose(i) ?? null;
      if (!o) {
        let e = r / 720,
          t = (this.portrait ? Math.max(0, (n - r * 0.8) / 2) : 0) + 28 * e,
          i = a.createLinearGradient(0, r - 190 * e, 0, r);
        i.addColorStop(0, `rgba(18,15,29,0)`), i.addColorStop(1, `rgba(18,15,29,0.75)`), a.fillStyle = i, a.fillRect(0, r - 190 * e, n, 190 * e), a.fillStyle = `#ffb22e`, a.save(), a.translate(t, r - 112 * e), a.transform(1, 0, -0.32, 1, 0, 0), a.fillRect(0, 0, 230 * e, 16 * e), a.restore(), a.fillStyle = `#fff`, a.textBaseline = `alphabetic`, a.font = `900 ${64 * e}px "Big Shoulders Display", Impact, sans-serif`, a.fillText(`NAMMA BENGLOORU`, t, r - 104 * e), a.font = `800 ${22 * e}px "Baloo Tamma 2", sans-serif`, a.fillStyle = `#ffc23d`, a.fillText(`ಕೋರಮಂಗಲ · Koramangala`, t, r - 70 * e), a.fillStyle = `rgba(255,255,255,0.8)`, a.font = `600 ${16 * e}px "Inter Tight", sans-serif`, a.fillText(this.score(), t, r - 42 * e), this.portrait ? a.fillText(`Play free · benglooru.com`, t, r - 18 * e) : (a.textAlign = `right`, a.fillText(`Play free · benglooru.com`, n - t, r - 42 * e));
      }
      hud2.add(`photos`);
      let s = o ?? i;
      if (this.portrait) {
        let e = Math.round(s.height * 0.8),
          t = document.createElement(`canvas`);
        t.width = Math.min(e, s.width), t.height = s.height, t.getContext(`2d`).drawImage(s, (s.width - t.width) / 2, 0, t.width, t.height, 0, 0, t.width, t.height), s = t;
      }
      let c = s.toDataURL(`image/png`);
      window.__lastPhoto = c;
      let l = document.createElement(`a`);
      l.href = c, l.download = `namma-benglooru-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, `-`)}.png`, l.click(), Do(), audio23.play(`camera`);
      let u = hud9(`div`, `saved nu-glass`, `<img alt="Saved photo" src="${c}"><small>Saved to your downloads</small>`);
      this.ui?.append(u), s.toBlob(e => {
        if (!e) return;
        let t = new File([e], `namma-benglooru-photo.png`, {
          type: `image/png`
        });
        if (!navigator.canShare?.({
          files: [t]
        })) return;
        let n = document.createElement(`button`);
        n.type = `button`, n.textContent = `Share`, n.className = `nu-btn`, n.addEventListener(`click`, () => {
          navigator.share({
            files: [t],
            text: `Benglooru, a playable Koramangala. Play free: https://benglooru.com/`
          }).catch(() => {});
        }), u.append(n);
      }, `image/png`), setTimeout(() => u.remove(), 6e3);
    }
  },
  pb = `nu.phone.v1`,
  mb = {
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
  hb = (() => {
    let e = prefs.get(pb, null);
    return e && e.v === 1 && Array.isArray(e.threads) ? e : {
      v: 1,
      threads: [structuredClone(mb)],
      feed: [],
      battery: 82,
      challans: 0
    };
  })(),
  gb = 0,
  _b = () => {
    gb = 0, prefs.set(pb, hb);
  },
  vb = () => {
    gb ||= window.setTimeout(_b, 1500);
  };
function yb(e, t) {
  return /^incoming call/i.test(t) ? null : e === `Amma` || /family/i.test(t) ? {
    id: `family`,
    title: mb.title,
    sub: mb.sub
  } : e === `Gumpu` ? /ramanna/i.test(t) ? {
    id: `autostand`,
    title: `Auto Stand`,
    sub: `Ramanna anna`
  } : /nikhil|chirag|kavya/i.test(t) ? {
    id: `gumpu`,
    title: `Hostel-Leftovers`,
    sub: `Nikhil, Chirag, Kavya, you`
  } : {
    id: `dm-` + t.toLowerCase().replace(/[^a-z0-9]+/g, `-`),
    title: t.replace(/\s*\(.*$|\s*📷/g, ``).trim() || t,
    sub: `Gumpu`
  } : null;
}
function bb(e, t, n, r, i) {
  let a = yb(e, t);
  if (!a) return null;
  let o = hb.threads.find(e => e.id === a.id);
  o || (o = {
    ...a,
    msgs: [],
    unread: 0
  }, hb.threads.unshift(o));
  let s = e === `Amma` ? `Amma` : t.replace(/\s*\(.*$|\s*📷/g, ``).trim(),
    c = n,
    l = /^(Amma|Appa|Nikhil|Chirag|Kavya):\s*(.*)$/s.exec(n);
  l && (s = l[1], c = l[2]);
  let u = /^forwarded many times\.?\s*/i.test(c);
  u && (c = c.replace(/^forwarded many times\.?\s*/i, ``)), /^\[[^\]]+\]\s*/.test(c) && o.id === `gumpu` && (c = c.replace(/^\[[^\]]+\]\s*/, ``));
  let d = o.msgs[o.msgs.length - 1];
  if (d && d.from === s && d.text === c) return null;
  let f = {
    from: s,
    text: c,
    fwd: u || void 0,
    t: r
  };
  return o.msgs.push(f), o.msgs.length > 40 && o.msgs.shift(), hb.threads = [o, ...hb.threads.filter(e => e !== o)], i !== o.id && o.unread++, vb(), {
    thread: o,
    msg: f
  };
}
function xb(e, t, n, r) {
  hb.feed.unshift({
    app: e,
    title: t,
    body: n,
    t: r
  }), hb.feed.length > 30 && hb.feed.pop(), /e-challan/i.test(t) && hb.challans++, vb();
}
var Sb = [{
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
  Cb = () => Math.max(0, Math.min(Sb.length - 1, prefs.get(`nu.phone.wall`, 0))),
  wb = e => prefs.set(`nu.phone.wall`, e),
  Tb = [{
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
  }].sort((e, t) => e.art.localeCompare(t.art)),
  Eb = `nu.passport.v1`,
  Db = prefs.get(Eb, []),
  Ob = () => new Set(Db);
function kb(e) {
  let t = Tb.find(t => t.re.test(e));
  t && !Db.includes(t.art) && (Db.push(t.art), prefs.set(Eb, Db), Mo(t.art, t.name, `${Db.length} of ${Tb.length} stamped`));
}
var Ab = (e, t) => e.act.save.cards.includes(menus3.findIndex(e => e[0] === t)),
  jb = (e, t) => {
    let n = vg.filter(e => e.unlock === void 0).findIndex(e => e.title === t);
    return n >= 0 && e.g.story.save.next > n;
  },
  Mb = [{
    art: `UI-BADGE-01`,
    name: `First Order`,
    kn: `ಮೊದಲ ಆರ್ಡರ್`,
    how: `Finish a delivery gig`,
    test: e => e.act.save.gigs >= 1
  }, {
    art: `UI-BADGE-02`,
    name: `5-Star Rider`,
    kn: `ಐದು ನಕ್ಷತ್ರ ರೈಡರ್`,
    how: `Five gigs in a row on time`,
    test: e => e.act.save.best >= 5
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
    test: e => jb(e, `Meter Mele`)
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
    test: e => e.act.save.stamps.length >= 3
  }, {
    art: `UI-BADGE-07`,
    name: `Kannada Kalitha`,
    kn: `ಕನ್ನಡ ಕಲಿತ`,
    how: `Learn 10 Swalpa Kannada cards`,
    test: e => e.act.save.cards.length >= 10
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
    test: e => jb(e, `The Lake Doesn't Lie`)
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
    test: e => Ab(e, `Swalpa adjust maadi`)
  }, {
    art: `UI-BADGE-13`,
    name: `Haggle King`,
    kn: `ಬೆಲೆ ಕಮ್ಮಿರು`,
    how: `Learn both haggling phrases`,
    test: e => Ab(e, `Thumba jaasti`) && Ab(e, `Kammi maadi`)
  }, {
    art: `UI-BADGE-14`,
    name: `Dog Lover`,
    kn: `ನಾಯಿ ಸ್ನೇಹಿತ`,
    how: `Pet 5 street dogs`,
    test: e => e.act.save.dogs >= 5
  }, {
    art: `UI-BADGE-15`,
    name: `Mural Hunter`,
    kn: `ಗೋಡೆ ಚಿತ್ರ ಬೇಟೆ`,
    how: `Photograph 5 Namma Walls`,
    test: e => e.act.save.walls.length >= 5
  }, {
    art: `UI-BADGE-16`,
    name: `Wasted x10`,
    kn: `ಸಂಪೂರ್ಣ ಸುಸ್ತು`,
    how: `Get knocked down ten times`,
    test: () => hud2.get(`downed`) >= 10
  }],
  Nb = `nu.badges.v1`,
  Pb = prefs.get(Nb, {}),
  Fb = e => e in Pb,
  Ib = 0,
  Lb = !1;
function Rb(e, t, n) {
  let r = e.ride;
  r && (e.weather.rain > 0.3 && hud2.add(`rainRide`, n), r.model.spec.twoWheeler && hud2.add(`bikeM`, Math.abs(r.speed) * n));
  let i = e.weather.hour;
  (i >= 23 || i < 4) && hud2.add(`nightOut`, n);
  let a = e.player.downT > 0;
  if (a && !Lb && hud2.add(`downed`), Lb = a, (Ib += n) < 2) return;
  Ib = 0;
  let o = Date.now();
  for (let n of Mb) n.art in Pb || !n.test({
    g: e,
    act: t
  }) || (Pb[n.art] = o, prefs.set(Nb, Pb), Fo(n.art, n.name, n.kn, n.how));
}
var zb = [`Swalpa adjust maadi`, `Oota aayta?`, `Guru`, `Maga`, `Sakkath aagide`, `Bega banni`, `Kannada gottilla`, `Banni, kootkolli`, `En samachara?`, `Bisi bisi`, `Hogi`, `Illi nillisi`, `Meter haaki`, `Chillara illa`, `Super aagide`, `Thumba thanks`, `Yaake?`, `Elli?`, `Eshtu?`, `Kammi maadi`, `Ondu coffee`, `Hogi barthini`, `Nodona`, `Ayyo`].map((e, t) => {
    let n = menus3.findIndex(t => t[0] === e);
    return {
      art: `UI-KAN-${String(t + 1).padStart(2, `0`)}`,
      idx: n,
      ro: e,
      kn: menus3[n]?.[1] ?? ``,
      en: menus3[n]?.[2] ?? ``
    };
  }).filter(e => e.idx >= 0),
  Bb = e => zb.find(t => t.idx === e)?.art ?? null,
  Vb = {
    chat: `messages`,
    passport: `collect`,
    badges: `collect`,
    kan: `collect`,
    kancard: `kan`
  },
  Hb = {
    camera: `M4 8h3l1.5-2h7L17 8h3v11H4z M12 11.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z`,
    star: `M12 4l2.4 5 5.4.7-4 3.8 1 5.4L12 16.2 7.2 18.9l1-5.4-4-3.8L9.6 9z`,
    clip: `M8 4h8v3H8z M6 6h12v14H6z M9 11h6 M9 14.5h6`,
    radio: `M4 9h16v10H4z M7 9l9-5 M7.5 14h3 M14 13.5a1.5 1.5 0 1 0 0 .01`,
    sliders: `M5 8h14 M5 16h14 M9 5v6 M15 13v6`,
    back: `M15 5l-7 7 7 7`,
    route: `M6 18a2 2 0 1 0 0 .01 M18 6a2 2 0 1 0 0 .01 M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6`
  },
  Ub = [{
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
    d: Hb.camera,
    art: `UI-APP-11`
  }, {
    id: `collect`,
    name: `Collections`,
    color: `#ffc23d`,
    d: Hb.star
  }, {
    id: `brief`,
    name: `Brief`,
    color: `#7fd0ff`,
    d: Hb.clip
  }, {
    id: `radio`,
    name: `Radio`,
    color: `#ff6b5e`,
    d: Hb.radio,
    art: `UI-APP-12`
  }, {
    id: `settings`,
    name: `Settings`,
    color: `#b8b3c8`,
    d: Hb.sliders,
    art: `UI-APP-15`
  }, {
    id: `dialer`,
    name: `Phone`,
    color: `#5ad17a`,
    d: `M7 4h3l1.5 4-2 1.5a10 10 0 0 0 5 5L16 12.5l4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2z`
  }],
  Wb = e => Ub.find(t => t.id === e),
  Gb = e => {
    let t = e.art ? art3.url(e.art) : null;
    return t ? (art3.used(e.art, `phone app icon`), `<i class="ph-ico ph-art"><img src="${t}" alt="" draggable="false"></i>`) : `<i class="ph-ico" style="--c:${e.color}">${hud17(e.d)}</i>`;
  },
  Kb = [[/amma|family/i, `UI-POR-15`], [/ramanna|auto stand/i, `UI-POR-08`], [/nikhil|hostel/i, `UI-POR-03`], [/chirag/i, `UI-POR-14`], [/kavya/i, `UI-POR-02`], [/\bmani\b/i, `UI-POR-04`], [/leela/i, `UI-POR-05`], [/shobha/i, `UI-POR-06`], [/colonel/i, `UI-POR-07`], [/putta/i, `UI-POR-09`], [/raghav/i, `UI-POR-10`], [/aditya|bhoopathi/i, `UI-POR-11`], [/nanju|inspector/i, `UI-POR-12`], [/chintu/i, `UI-POR-13`], [/ootago|support/i, `UI-POR-16`], [/arjun/i, `UI-POR-01`]],
  qb = e => {
    let t = Kb.find(([t]) => t.test(e))?.[1],
      n = t ? art3.url(t) : null;
    return t && n && art3.used(t, `phone contact portrait`), n;
  };
audio14.map(e => e.name);
var Jb = (e, t = ``) => `<header class="ph-head"><button type="button" class="ph-back" data-back aria-label="Back">${hud17(Hb.back)}</button><div class="ph-ht"><h2>${hud4(e)}</h2>${t ? `<small>${t}</small>` : ``}</div></header>`,
  Yb = e => hud4(e.trim()[0]?.toUpperCase() ?? `?`),
  Xb = (e, t = hud10(e)) => {
    let n = qb(e);
    return n ? `<i class="ph-av ph-pic" style="--c:${t}"><img src="${n}" alt="" draggable="false"></i>` : `<i class="ph-av" style="--c:${t}">${Yb(e)}</i>`;
  },
  Zb = (e, t, n, r, i = ``, a = !1) => `<button type="button" class="ph-row" ${e} ${a ? `data-off` : ``}>${t}<div><b>${hud4(n)}</b><small>${hud4(r)}</small></div>${i}</button>`;
function Qb(e) {
  let t = e.g.weather,
    n = t.live,
    r = t.rain > 0.3 ? `Rain` : n?.label ?? (t.hour < 6 || t.hour >= 19 ? `Clear night` : `Fair`),
    i = hb.threads.reduce((e, t) => e + t.unread, 0),
    a = Sb[Cb()].id,
    o = a ? menus26(a, `phone wallpaper`) : null;
  return `<div class="ph-home${o ? ` has-wall` : ``}"${o ? ` style="--wall:url('${o}')"` : ``}>
  <section class="ph-clock"><b class="ph-bigtime" data-clock>${e.clock}</b><span>Koramangala · ${hud4(r)}${n ? ` · ${Math.round(n.temp)}°` : ``}</span></section>
  <nav class="ph-grid" aria-label="Apps">${Ub.map((e, t) => `<button type="button" class="ph-app" data-go="${e.id}" ${t === 0 ? `data-default` : ``}>${Gb(e)}<span>${e.name}</span>${e.id === `messages` && i ? `<em>${i}</em>` : ``}</button>`).join(``)}</nav>
  <p class="ph-hintline">${hud13(`[P] Close`)}</p>
</div>`;
}
function $b() {
  let e = hb.threads.filter(e => e.msgs.length);
  return `${Jb(`Messages`)}<div class="ph-list">${e.map((e, t) => {
    let n = e.msgs[e.msgs.length - 1];
    return Zb(`data-thread="${e.id}" ${t === 0 ? `data-default` : ``}`, Xb(e.title, e.id === `family` ? `#ff8fbd` : void 0), e.title, `${n.me ? `You: ` : e.id === `family` || e.id === `gumpu` ? n.from + `: ` : ``}${n.text}`, `<span class="ph-meta"><time>${n.t}</time>${e.unread ? `<em>${e.unread}</em>` : ``}</span>`);
  }).join(``)}</div>`;
}
function ex(e, t) {
  let n = !e.me && t ? `<b style="color:${hud10(e.from)}">${hud4(e.from)}</b>` : ``;
  return `<div class="ph-b ${e.me ? `me` : `in`}${e.from === `Appa` ? ` appa` : ``}">${n}${e.fwd ? `<span class="ph-fwd">↪ Forwarded many times</span>` : ``}<p>${hud4(e.text)}</p><time>${e.t}</time></div>`;
}
var tx = e => `<div class="ph-b in ph-typing" data-typing aria-label="${hud4(e)} is typing"><i></i><i></i><i></i></div>`;
function nx(e) {
  let t = hb.threads.find(t => t.id === e);
  if (!t) return $b();
  let n = t.id === `family` || t.id === `gumpu`;
  return `${Jb(t.title, hud4(t.sub))}<div class="ph-chat" tabindex="0" data-scroll>${t.msgs.map(e => ex(e, n)).join(``)}</div>
<div class="ph-composer" aria-hidden="true"><span>Message</span><i>${hud17(`M5 12l14-7-5 14-3-6z`)}</i></div>`;
}
function rx(e) {
  let t = e.act.gigRows(),
    n = hb.feed.filter(e => e.app === `OotaGo`).slice(0, 3),
    r = e.act.save;
  return `${Jb(`OotaGo`, `Delivery Partner`)}
<div class="ph-card ph-stat"><div><b class="nu-num">${e.act.streak}</b><small>Streak</small></div><div><b class="nu-num">${r.gigs}</b><small>Gigs done</small></div><div><b class="nu-num">${hud6(r.earned)}</b><small>Earned</small></div></div>
<div class="ph-list">${t.map((e, t) => Zb(`data-gig="${t}" ${t === 0 ? `data-default` : ``}`, `<i class="ph-key" style="--c:${e.color}">${e.key}</i>`, e.title, e.sub, ``, e.off)).join(``)}</div>
${n.length ? `<h3 class="ph-h3">Recent</h3>${n.map(ix).join(``)}` : ``}`;
}
var ix = e => `<div class="ph-feed"><time>${e.t}</time><b>${hud4(e.title)}</b><p>${hud4(e.body)}</p></div>`;
function ax(e) {
  let t = e.act.save,
    n = hb.feed.filter(e => e.app === `KaasuPay` || e.app === `OotaGo` && /\+₹|earned/i.test(e.title + e.body)).slice(0, 4);
  return `${Jb(`KaasuPay`)}
<div class="ph-card ph-bal"><small>Wallet balance</small><b class="nu-num"><span>₹</span>${Math.round(e.g.money).toLocaleString(`en-IN`)}</b><i class="ph-tri"></i></div>
<div class="ph-card ph-stat"><div><b class="nu-num">${hud6(t.earned)}</b><small>From gigs</small></div><div><b class="nu-num">${hb.challans}</b><small>Challans paid</small></div></div>
<h3 class="ph-h3">Activity</h3>${n.length ? n.map(ix).join(``) : `<p class="ph-empty">Nothing yet. Deliver something, or jump a signal.</p>`}`;
}
function ox(e) {
  let t = e.route;
  if (!t || t.length < 2) return ``;
  let n = Math.max(1, Math.floor(t.length / 70)),
    r = t.filter((e, r) => r % n === 0 || r === t.length - 1),
    i = e.playerPos,
    a = [...r, [i.x, i.z]],
    o = 1 / 0,
    s = -1 / 0,
    c = 1 / 0,
    l = -1 / 0;
  for (let [e, t] of a) o = Math.min(o, e), s = Math.max(s, e), c = Math.min(c, t), l = Math.max(l, t);
  let u = Math.max(s - o, 20),
    d = Math.max(l - c, 20),
    f = Math.min(176 / u, 84 / d),
    p = (200 - u * f) / 2,
    m = (100 - d * f) / 2,
    h = e => (p + (e - o) * f).toFixed(1),
    g = e => (m + (e - c) * f).toFixed(1),
    _ = r.map(([e, t], n) => `${n ? `L` : `M`}${h(e)} ${g(t)}`).join(``),
    v = r[r.length - 1];
  return `<svg class="ph-route" viewBox="0 0 200 100" aria-hidden="true"><path d="${_}" class="ln"/><circle cx="${h(i.x)}" cy="${g(i.z)}" r="3.4" class="me"/><circle cx="${h(v[0])}" cy="${g(v[1])}" r="4" class="to"/></svg>`;
}
function sx(e) {
  let t = e.g,
    n = t.playerPos,
    r = t.markers.filter(e => e.kind === `objective` || e.kind === `waypoint`).map(e => ({
      m: e,
      d: Math.hypot(e.x - n.x, e.z - n.z)
    })).sort((e, t) => e.d - t.d)[0],
    i = document.querySelector(`.nu-obj:not([hidden]) p`)?.textContent?.trim(),
    a = (e, t, n) => Zb(`data-act="mark:${e}:${hud4(t)}"`, `<i class="ph-key" style="--c:#3cc6c0">${hud17(hud12.pin)}</i>`, t, n);
  return `${Jb(`Daari Maps`)}
<div class="ph-card ph-routecard">${ox(t) || `<div class="ph-noroute">${hud17(Hb.route)}<span>No route set</span></div>`}
<p>${r ? `<b>${hud4(r.m.label ?? `Destination`)}</b> · ${hud5(r.d)} · about ${Math.max(1, Math.round(r.d / (t.ride ? 7 : 1.6) / 60))} min` : `Click the big map to set a waypoint.`}</p></div>
${i ? `<p class="ph-obj"><i></i>${hud4(i)}</p>` : ``}
<div class="ph-list">${Zb(`data-act="map" data-default`, `<i class="ph-key" style="--c:#3cc6c0">${hud17(hud12.target)}</i>`, `Open the big map`, `Full Koramangala, waypoints, legend`)}
${a(`autoStand`, `Auto stand`, `Ramanna anna and the others`)}${a(`darshini`, `Hotel Sampige Darshini`, `Filter coffee, stamp 1`)}${a(`lakeBund`, `Lake bund`, `Quiet, mostly`)}</div>`;
}
function cx() {
  return `${Jb(`Camera`)}
<div class="ph-card ph-finder"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span>${hud17(Hb.camera)}</span></div>
<div class="ph-list">${Zb(`data-act="photo" data-default`, Gb(Wb(`camera`)), `Photo mode`, `Free camera, filters, saves to Collections`)}</div>
<p class="ph-empty">${hud13(`[Q] Photograph a mural or signboard when you are near one.`)}</p>`;
}
var lx = (e, t = ``) => e ? `<img${t ? ` class="${t}"` : ``} src="${e}" alt="" draggable="false" loading="lazy" decoding="async">` : ``,
  ux = (e, t, n, r, i, a = ``) => `<button type="button" class="ph-peek2" data-go="${e}" ${a}><div><b>${hud4(t)}</b><small>${n} of ${r}</small></div><span class="ph-thumbs">${i}</span><i>${hud17(`M9 5l7 7-7 7`)}</i></button>`;
function dx(e) {
  let t = e.act.save,
    n = Ob(),
    r = Tb.filter(e => n.has(e.art)),
    i = Mb.filter(e => Fb(e.art)),
    a = zb.filter(e => t.cards.includes(e.idx)),
    o = (e, t) => e.slice(0, 4).map(e => `<i>${lx(menus29(e, `phone Collections preview`))}</i>`).join(``) || `<em>0 / ${t}</em>`,
    s = [[`${t.walls.length}/${menus11.length}`, `Namma Walls`], [`${t.signs.length}/${menus6.length}`, `Signboard Hunt`], [`${t.stamps.length}/${menus21.filter(e => e.stamp).length}`, `Darshini visits`], [`${t.cards.length}/${menus3.length}`, `Swalpa Kannada`], [`${t.gigs}`, `Gigs · best streak ${t.best}`], [`₹${t.earned.toLocaleString(`en-IN`)}`, `Earned from gigs`]],
    c = t.last === null ? null : menus3[t.last];
  return `${Jb(`Collections`)}
<div class="ph-peeks">${ux(`passport`, `Darshini passport`, r.length, Tb.length, o(r.map(e => e.art), Tb.length), `data-default`)}
${ux(`badges`, `Badges`, i.length, Mb.length, o(i.map(e => e.art), Mb.length))}
${ux(`kan`, `Swalpa Kannada cards`, a.length, zb.length, o(a.map(e => e.art), zb.length))}</div>
<h3 class="ph-h3">Progress</h3><div class="ph-grid2">${s.map(([e, t]) => `<div><b class="nu-num">${hud4(e)}</b><small>${hud4(t)}</small></div>`).join(``)}</div>
${c ? `<h3 class="ph-h3">Last phrase</h3><div class="ph-card"><b>${hud4(c[0])}</b> <span class="nu-kn" lang="kn">${hud4(c[1])}</span><br><small>${hud4(c[2])}</small></div>` : ``}`;
}
function fx() {
  let e = Ob();
  return `${Jb(`Passport`, `Darshini dishes`)}
<div class="ph-stamps">${Tb.map((t, n) => `<div class="ph-stamp${e.has(t.art) ? `` : ` off`}" tabindex="0" ${n === 0 ? `data-default` : ``} aria-label="${hud4(t.name)}${e.has(t.art) ? `, stamped` : `, not yet`}">${lx(menus29(t.art, `phone passport`))}<b>${hud4(t.name)}</b></div>`).join(``)}</div>
<p class="ph-empty">${e.size} of ${Tb.length} stamped. Order a dish at a darshini, tea stall or food stall and it gets stamped.</p>`;
}
function px() {
  return `${Jb(`Badges`, `${Mb.filter(e => Fb(e.art)).length} of ${Mb.length}`)}
<div class="ph-badges">${Mb.map((e, t) => `<div class="ph-badge${Fb(e.art) ? `` : ` off`}" tabindex="0" ${t === 0 ? `data-default` : ``}>${lx(menus29(e.art, `phone badges`))}<b>${hud4(e.name)}</b><small>${hud4(e.how)}</small></div>`).join(``)}</div>`;
}
function mx(e) {
  return `${Jb(`Swalpa Kannada`, `${zb.filter(t => e.includes(t.idx)).length} of ${zb.length} cards`)}
<div class="ph-kans">${zb.map((t, n) => e.includes(t.idx) ? `<button type="button" class="ph-kan" data-go="kancard" data-arg="${t.idx}" ${n === 0 ? `data-default` : ``}>${lx(menus29(t.art, `phone Kannada cards`))}<span>${hud4(t.ro)}</span></button>` : `<div class="ph-kan off" tabindex="0" ${n === 0 ? `data-default` : ``} aria-label="Locked card"><i>${hud17(`M7 11V8a5 5 0 0 1 10 0v3 M6 11h12v9H6z`)}</i><span>Ask around town</span></div>`).join(``)}</div>`;
}
function hx(e) {
  let t = zb.find(t => t.idx === Number(e));
  return t ? `${Jb(`Swalpa Kannada`)}
<figure class="ph-kcard" tabindex="0" data-default>${lx(menus26(t.art, `phone Kannada card`))}<figcaption><b>${hud4(t.ro)}</b><span class="nu-kn" lang="kn">${hud4(t.kn)}</span><small>${hud4(t.en)}</small></figcaption></figure>` : mx([]);
}
function gx(e) {
  let t = e.g.story.save.next,
    n = document.querySelector(`.nu-obj:not([hidden]) p`)?.textContent?.trim(),
    r = vg.filter(e => e.unlock === void 0).map((e, t) => ({
      m: e,
      i: t
    }));
  return `${Jb(`Brief`, `Chapter 1`)}
${n ? `<p class="ph-obj" data-default tabindex="0"><i></i>${hud4(n)}</p>` : ``}
<div class="ph-list">${r.map(({
    m: e,
    i: n
  }) => `<div class="ph-mis ${n < t ? `done` : n === t ? `now` : ``}"><i>${n < t ? hud17(`M5 12.5l4.5 4.5L19 7.5`) : n + 1}</i><div><b>${hud4(e.title)}</b><small>${hud4(e.hint)}</small></div></div>`).join(``)}</div>
<p class="ph-empty">To replay a mission: Esc, then Brief.</p>`;
}
function _x(e) {
  let t = e.g,
    n = !!t.ride && !t.ride.model.spec.twoWheeler,
    r = t.radio,
    i = audio15(),
    a = audio22.count(),
    o = (e, t) => {
      let n = menus29(audio14[e].art, `phone radio app`);
      return n ? `<i class="ph-logo${t ? ` on` : ``}"><img src="${n}" alt="" draggable="false" decoding="async">${t ? `<b class="ph-eq on"><u></u><u></u><u></u></b>` : ``}</i>` : `<i class="ph-eq${t ? ` on` : ``}"><u></u><u></u><u></u></i>`;
    },
    s = r !== null && r < i ? audio14[r] : null,
    c = s ? audio23.nowPlaying().title : ``,
    l = hud17(`M12 5v14 M5 12h14`);
  return `${Jb(`Radio`, n ? `In car` : ``)}
${s ? `<div class="ph-card ph-onair">${lx(menus29(s.art, `phone radio now playing`))}<div><small>Now playing</small><b>${hud4(s.name)}</b><span class="nu-kn" lang="kn">${hud4(s.kn)}</span>${c ? `<span class="ph-dim">${hud4(c)}</span>` : ``}</div></div>` : ``}
<div class="ph-list">${audio14.slice(0, i).map((e, t) => Zb(`data-act="radio:${t}" ${t === 0 ? `data-default` : ``}`, o(t, r === t), e.name, r === t ? `Playing` : t === audio13 ? `${a} song${a === 1 ? `` : `s`} from this device` : e.kn, ``, !n)).join(``)}
${Zb(`data-act="radio:off"`, `<i class="ph-key" style="--c:#8a8696">${hud17(`M6 6l12 12 M18 6L6 18`)}</i>`, `Off`, r === null ? `Radio is off` : ``, ``, !n)}</div>
<h3 class="ph-h3">My Radio</h3><div class="ph-list">
${Zb(`data-act="radio:pick"`, `<i class="ph-key" style="--c:#6b8f71">${l}</i>`, a ? `Add more music` : `Add my music`, `Pick audio files from this device. They stay on it.`)}
${a ? Zb(`data-act="radio:forget"`, `<i class="ph-key" style="--c:#a05a5a">${hud17(`M6 7h12 M9 7V5h6v2 M8 7l1 12h6l1-12`)}</i>`, `Forget my files`, `Remove them from this browser`) : ``}</div>
${n ? `` : `<p class="ph-empty">Get into a car or an auto to tune in. Bikes cannot hear it over the engine.</p>`}`;
}
function vx() {
  return `${Jb(`Settings`)}<div class="ph-list">
${Zb(`data-act="settings" data-default`, Gb(Wb(`settings`)), `Settings`, `Graphics, controls, audio, accessibility`)}
${Zb(`data-act="controls"`, `<i class="ph-key" style="--c:#b8b3c8">${hud17(`M4 8h16v9H4z M7 11h2 M11 11h2 M15 11h2 M8 14h8`)}</i>`, `Controls`, `Keys and pad buttons`)}</div>
<h3 class="ph-h3">Wallpaper</h3><div class="ph-walls" role="radiogroup" aria-label="Wallpaper">${Sb.map((e, t) => `<button type="button" class="ph-wall${t === Cb() ? ` on` : ``}" data-act="wall:${t}" role="radio" aria-checked="${t === Cb()}" aria-label="${hud4(e.name)}">${e.id ? lx(menus29(e.id, `phone wallpaper picker`)) : `<i></i>`}<span>${hud4(e.name)}</span></button>`).join(``)}</div>
<div class="ph-card"><small>Phone</small><p>Namma Net 4G · battery ${Math.round(hb.battery)}%</p><p class="ph-dim">${hud13(`[P] opens and closes it. Rebind it in Settings, Controls.`)}</p></div>`;
}
var yx = {
  s: ``
};
function bx() {
  return `${Jb(`Phone`)}<div class="ph-dial"><output class="ph-dial-num">${hud4(yx.s) || `&nbsp;`}</output>
<div class="ph-keypad">${[`1`, `2 ABC`, `3 DEF`, `4 GHI`, `5 JKL`, `6 MNO`, `7 PQRS`, `8 TUV`, `9 WXYZ`, `*`, `0`, `#`].map(e => {
    let [t, n] = e.split(` `);
    return `<button type="button" class="ph-key-d" data-act="dial:${t === `*` ? `star` : t === `#` ? `hash` : t}"><b>${t}</b><small>${n ?? `&nbsp;`}</small></button>`;
  }).join(``)}</div>
<div class="ph-dial-row"><button type="button" class="ph-key-d del" data-act="dial:del">⌫</button><button type="button" class="ph-key-d call" data-act="dial:call" data-default>Call</button></div>
<p class="ph-dim">Some numbers in this city do strange things. Try spelling a word on the keypad.</p></div>`;
}
function xx(e, t, n) {
  switch (e) {
    case `dialer`:
      return bx();
    case `messages`:
      return $b();
    case `chat`:
      return nx(t);
    case `daari`:
      return sx(n);
    case `ootago`:
      return rx(n);
    case `kaasu`:
      return ax(n);
    case `camera`:
      return cx();
    case `collect`:
      return dx(n);
    case `passport`:
      return fx();
    case `badges`:
      return px();
    case `kan`:
      return mx(n.act.save.cards);
    case `kancard`:
      return hx(t);
    case `brief`:
      return gx(n);
    case `radio`:
      return _x(n);
    case `settings`:
      return vx();
    default:
      return Qb(n);
  }
}
var Sx = (e, t, n) => {
    let r = e.playerHeading,
      i = e.playerPos,
      a = i.x + Math.sin(r) * n,
      o = i.z + Math.cos(r) * n,
      s = e.phys.groundY(a, i.y + 3, o);
    return e.spawnVehicle(t, new N(a, Number.isFinite(s) ? s + 0.3 : i.y, o), r);
  },
  Cx = !1,
  wx = -9.81,
  Tx = [{
    name: `MACHA`,
    msg: `Macha! Full health and a helmet`,
    run: (e, t) => {
      e.health = 1, e.hud.setHealth(1), t.armour = 1, t.hud.setArmour(1);
    }
  }, {
    name: `KASU`,
    msg: `Kasu! ₹50,000 in your pocket`,
    run: e => e.addMoney(5e4)
  }, {
    name: `POLICEBEDA`,
    msg: `Police beda! Scene cleared`,
    run: e => e.police.clear()
  }, {
    name: `SILKBOARD`,
    msg: `Silk Board! Maximum jam`,
    run: e => {
      e.traffic.day = e.traffic.night = 85, e.crowd.day = e.crowd.night = 60;
    }
  }, {
    name: `SWALPAADJUST`,
    msg: `Swalpa adjust! Calm, empty roads`,
    run: e => {
      e.traffic.day = e.traffic.night = 3, e.crowd.day = e.crowd.night = 6;
    }
  }, {
    name: `MALEBANTHU`,
    msg: `Male banthu! Rain toggled`,
    run: e => {
      let t = e.weather;
      t.targetRain = t.targetRain > 0.5 ? 0 : 1, t.storm = t.targetRain > 0.5, t.cloud = Math.max(t.cloud, 0.8);
    }
  }, ...(bangalore8 ? [{
    name: `PRAVAHA`,
    msg: `Pravaha! Cloudburst: the low roads flood in a minute`,
    run: e => e.flood.start(!0)
  }] : []), {
    name: `BISILU`,
    msg: `Bisilu! Clear sun`,
    run: e => {
      let t = e.weather;
      t.targetRain = 0, t.storm = !1, t.cloud = 0;
    }
  }, {
    name: `RATRI`,
    msg: `Ratri! Midnight`,
    run: e => {
      e.weather.setClock(0);
    }
  }, {
    name: `BELAGGE`,
    msg: `Belagge! Six in the morning`,
    run: e => {
      e.weather.setClock(6);
    }
  }, {
    name: `TANKER`,
    msg: `Tanker! Water has arrived`,
    run: e => {
      Sx(e, `tanker`, 9);
    }
  }, {
    name: `AUTOWALA`,
    msg: `Autowala! One and a half`,
    run: e => {
      Sx(e, `auto`, 5);
    }
  }, {
    name: `BULLET`,
    msg: `Bullet! Thump thump`,
    run: e => {
      Sx(e, `motorbike`, 4);
    }
  }, {
    name: `GURU`,
    msg: `Guru! Every weapon, full`,
    run: (e, t) => t.giveAll()
  }, {
    name: `CHAPPALMAN`,
    msg: `Chappalman! Infinite chappals`,
    run: (e, t) => {
      t.infiniteChappal = !0, t.give(`chappal`, 10, !0), t.equip(`chappal`);
    }
  }, {
    name: `HAARUHAARU`,
    msg: `Haaru haaru! Moon gravity`,
    run: e => {
      let t = e.phys.world,
        n = !(t.gravity.y > wx * 0.6);
      return t.gravity = {
        x: 0,
        y: n ? wx * 0.28 : wx,
        z: 0
      }, n;
    }
  }, {
    name: `DOSA`,
    msg: `Dosa! Everyone has one`,
    run: () => (Cx = !Cx, Cx)
  }, {
    name: `HASU`,
    msg: `Hasu! Cows have right of way`,
    run: e => {
      e.life?.roam.cowParade(6);
    }
  }, {
    name: `UNCLEBUS`,
    msg: `Uncle bus! Full of opinions`,
    run: e => {
      let t = Sx(e, `bus`, 12),
        n = Math.min(8, t.model.seats.length - 1);
      preload(async () => {
        let {
          Npc: e
        } = await import(`./npc-BgSNxKzM.js`);
        return {
          Npc: e
        };
      }, __vite__mapDeps([8, 9, 10, 5, 2, 1, 3, 4, 6, 7, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]), import.meta.url).then(({
        Npc: r
      }) => {
        for (let i = 1; i <= n; i++) new r(e, {
          model: i % 3 ? `ped_elder` : `ped_office_m`,
          height: 1.62 + i % 4 * 0.04
        }, t.position.clone(), 0).enterVehicle(t, i);
      });
    }
  }],
  Ex = e => Tx.find(t => hud11(t.name) === e)?.name ?? null,
  textContent5 = `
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
  Ox = [],
  kx = new Set([`U`, `W`, `A`, `S`, `D`, `E`, `F`]),
  Ax = e => Ox.some(t => !kx.has(t.k) && Math.abs(t.t - e) < 450),
  jx = class {
    g;
    c;
    dosaT = 0;
    constructor(e, t) {
      this.g = e, this.c = t;
      for (let e of hud14) Tx.some(t => t.name === e.name) || console.warn(`cheat-list: no such code`, e.name);
      let n = ``,
        r = 0,
        i = {
          map: !1,
          phone: !1,
          photo: !1
        };
      addEventListener(`keydown`, t => {
        if (t.repeat || !/^Key[A-Z]$/.test(t.code) || this.box || (e.paused || e.locked) && !e.acts?.photo.on || t.ctrlKey || t.metaKey || t.altKey) return;
        let a = t.target;
        if (a && (a.tagName === `INPUT` || a.tagName === `TEXTAREA` || a.isContentEditable)) return;
        let o = performance.now(),
          s = t.code.slice(3);
        for (Ox.push({
          k: s,
          t: o
        }); Ox.length && o - Ox[0].t > 2e3;) Ox.shift();
        o - r > 1500 && (n = ``, i = {
          map: e.hud.bigMapOpen,
          phone: !!e.acts?.phone.isOpen,
          photo: !!e.acts?.photo.on
        }), r = o, n = (n + s).slice(-16);
        let c = Tx.find(e => e.name.length >= 4 && n.endsWith(e.name));
        c && (n = ``, setTimeout(() => {
          !i.map && e.hud.bigMapOpen && e.hud.bigMap(!1), !i.phone && e.acts?.phone.isOpen && e.acts.phone.close(), !i.photo && e.acts?.photo.on && e.acts.photo.close(), this.fire(c, `typed`);
        }, 60));
      }, !0), e.tickers.add(t => {
        input.pressed(`Backquote`, `IntlBackslash`) && !this.box && !e.paused && !e.locked && !document.querySelector(`.nu-screen, .ph.is-in`) && this.openBox(), this.dosaTick(t), this.tips(t);
      });
    }
    box = null;
    openBox() {
      if (this.box) return;
      if (!document.getElementById(`nu-cheatbox-css`)) {
        let e = document.createElement(`style`);
        e.id = `nu-cheatbox-css`, e.textContent = textContent5, document.head.append(e);
      }
      let e = hud9(`div`, `nu-cheatbox`, `<label><b>Cheat</b><input type="text" maxlength="16" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Cheat code"></label><small>Type the code · <kbd>Esc</kbd> to close · every code in <kbd>Esc</kbd> › Cheats</small>`),
        t = e.querySelector(`input`),
        n = () => {
          this.box === e && (this.box = null, e.remove(), this.g.hud.prompt(null, ``, `cheat`), this.tipOn = 0);
        },
        r = () => Tx.find(e => e.name === t.value.toUpperCase().replace(/[^A-Z]/g, ``));
      t.addEventListener(`keydown`, t => {
        if (t.stopPropagation(), t.code === `Escape` || t.code === `Backquote` || t.code === `IntlBackslash`) t.preventDefault(), n();else if (t.code === `Enter` || t.code === `NumpadEnter`) {
          t.preventDefault();
          let i = r();
          if (i) {
            n(), this.fire(i, `box`);
            return;
          }
          e.classList.remove(`bad`), e.offsetWidth, e.classList.add(`bad`);
        }
      }), t.addEventListener(`input`, () => {
        e.classList.remove(`bad`);
        let t = r();
        t && (n(), this.fire(t, `box`));
      }), t.addEventListener(`blur`, () => setTimeout(n, 0));
      for (let t of [`pointerdown`, `mousedown`, `click`, `wheel`]) e.addEventListener(t, e => e.stopPropagation());
      document.getElementById(`ui`).append(e), this.box = e, t.focus({
        preventScroll: !0
      });
    }
    run(e) {
      let t = Tx.find(t => t.name === e.toUpperCase());
      return t && this.fire(t), !!t;
    }
    fire(e, t = `menu`) {
      let n = this.g;
      analytics3(`cheat_used`, {
        code: e.name,
        how: t
      }), e.run(n, this.c), this.c.cheated = !0;
      let r = n.story?.save;
      r && (r.cheated = !0, n.story.persist()), n.hud.beat(`Cheat activated`, e.msg, `info`), this.used.add(e.name), npc12();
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
    tips(e) {
      let t = this.g;
      this.played += e, this.tipOn > 0 && (this.tipOn -= e) <= 0 && t.hud.prompt(null, ``, `cheat`), this.chase = t.police.level >= 2 ? this.chase + e : 0;
      let n = t.playerPos,
        r = Math.hypot(n.x - this.lastPos.x, n.z - this.lastPos.z);
      if (this.lastPos = {
        x: n.x,
        z: n.z
      }, this.walk = t.ride ? 0 : this.walk + (r < 5 ? r : 0), this.broke = t.money < 40 ? this.broke + e : 0, this.played < 480 || (t.story?.save?.next ?? 0) < 2 || (this.tipT -= e) > 0 || t.locked || t.paused || !prefs2.v.hints || this.tipOn > 0 || document.documentElement.classList.contains(`nu-cine`)) return;
      let i = t.police.level >= 2 && this.chase > 8 ? [`POLICEBEDA`, `Police on you? Cheat: press [~] and type POLICEBEDA. The stars are gone`] : t.health < 0.3 ? [`MACHA`, `Low on health? Cheat: press [~] and type MACHA for full health`] : this.walk > 250 ? [`AUTOWALA`, `Long walk? Cheat: press [~] and type AUTOWALA and an auto appears`] : this.broke > 60 ? [`KASU`, `Broke? Cheat: press [~] and type KASU for ₹50,000`] : null;
      !i || this.used.has(i[0]) || (this.tipShown[i[0]] ?? 0) >= 2 || (this.tipShown[i[0]] = (this.tipShown[i[0]] ?? 0) + 1, t.hud.prompt(``, i[1], `cheat`), this.tipOn = 9, this.tipT = 120, i[0] === `AUTOWALA` && (this.walk = 0));
    }
    dosaTick(e) {
      if (!((this.dosaT -= e) > 0)) {
        this.dosaT = 1;
        for (let e of this.g.npcs) {
          if (e.disposed || e.dog) continue;
          let t = e.rig.root.getObjectByName(`hand_r`),
            n = e.rig.root.getObjectByName(`dosa_held`);
          if (Cx && t && !n) {
            let n = new we(),
              r = npc17();
            n.name = `dosa_held`, r.position.set(-0.03, 0.09, 0), r.rotation.set(Math.PI / 2, 0, 0), n.add(r);
            let i = t.getWorldScale(new N()),
              a = e.rig.root.getWorldScale(new N());
            n.scale.set(a.x / i.x, a.y / i.y, a.z / i.z), t.add(n);
          } else !Cx && n && n.removeFromParent();
        }
      }
    }
  },
  Mx = [`OotaGo`, `Gumpu`, `KaasuPay`, `Daari`, `Nimma Savari`, `Amma`],
  Nx = [`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`],
  Px = `<svg class="ph-crack" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M100 60 L82 46 L74 48 L58 30 L46 31 L30 14"/><path d="M74 48 L70 60 M58 30 L64 20 L62 8 M82 46 L96 34"/></svg>`,
  Fx = class {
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
    constructor(e, t, n) {
      this.g = e, this.act = t, this.layer = n, hud7.notify = (e, t, n) => this.notify(e, t, n), hud7.close = () => this.close();
    }
    get isOpen() {
      return this.busy || this.lock;
    }
    clock() {
      let e = this.g.weather.hour;
      return `${String(Math.floor(e) % 24).padStart(2, `0`)}:${String(Math.floor(e % 1 * 60)).padStart(2, `0`)}`;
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
      let e = this.g;
      if (this.isOpen) return;
      this.closing &&= (clearTimeout(this.closing), this.root?.remove(), null), this.hidePeek(!0);
      let t = !!e.ride && Math.abs(e.ride.speed) > 1.5,
        n = this.build();
      if (this.root = n, this.layer().append(n), t) {
        this.openLock();
        return;
      }
      this.busy = !0, n.classList.add(`nu-phone`), this.mission = e.story.current, e.ride ? (e.locked = !0, this.ownLock = !0) : (e.phoneUp = !0, e.player.stance === `idle` && (this.prevStance = `idle`, e.player.stance = `text`)), document.exitPointerLock?.(), addEventListener(`keydown`, this.onKey, !0), addEventListener(`mousedown`, this.onMouse, !0), addEventListener(`click`, this.onMouse, !0), audio23.play(`ui`, {
        vol: 0.35
      });
      let r = this.last && performance.now() - this.last.at < 14e3 ? this.last.note : null;
      r?.thread ? (this.go(`messages`), this.go(`chat`, r.thread)) : r && r.screen !== `home` ? this.go(r.screen) : this.go(`home`), this.last = null;
    }
    openLock() {
      this.lock = !0, this.root.classList.add(`is-lock`), this.view.innerHTML = `<div class="ph-lockscr"><b class="nu-num">${this.clock()}</b><h2>Driving? Later.</h2><p>Namma Net says: eyes on the road. Stop first, then ${hud13(`[P]`)} again.</p></div>`, this.lockT = 2.2, input.rumble(0.25, 0.1, 120);
    }
    close() {
      if (!this.isOpen || !this.root) return;
      let e = this.g,
        t = this.root;
      removeEventListener(`keydown`, this.onKey, !0), removeEventListener(`mousedown`, this.onMouse, !0), removeEventListener(`click`, this.onMouse, !0), t.classList.remove(`nu-phone`), t.classList.add(`is-out`), this.ownLock &&= (e.locked = !1, !1), e.phoneUp = !1, this.prevStance && e.player.stance === `text` && (e.player.stance = `idle`), this.prevStance = null, this.busy = this.lock = !1, this.screen = `home`, this.closing = window.setTimeout(() => {
        t.remove(), this.closing = null;
      }, 460), audio23.play(`uiBack`, {
        vol: 0.3
      });
    }
    build() {
      let e = hud9(`div`, `ph is-in`, `
<div class="ph-body"><div class="ph-screen">
  <i class="ph-hole"></i>
  <div class="ph-status">${this.statusHTML()}</div>
  <div class="ph-view"></div>
  <div class="ph-nav"><button type="button" data-home aria-label="Home"><i></i></button></div>
  ${Px}<div class="ph-glare"></div>
</div></div>`);
      e.setAttribute(`role`, `dialog`), e.setAttribute(`aria-label`, `Phone`), this.view = e.querySelector(`.ph-view`);
      for (let t of [`pointerdown`, `mousedown`, `click`]) e.addEventListener(t, e => e.stopPropagation());
      return e.addEventListener(`wheel`, e => e.stopPropagation(), {
        passive: !0
      }), e.addEventListener(`click`, e => this.onClick(e)), e;
    }
    statusHTML() {
      let e = this.inside() === null ? 4 : 1,
        t = hb.battery,
        n = this.inside() === `pg`,
        r = hb.threads.filter(e => e.unread).slice(0, 3);
      return `<span><b data-time>${this.clock()}</b><span class="ph-net">Namma Net 4G</span></span>
<span><span class="ph-ni">${r.map(e => `<i style="--c:${e.id === `family` ? `#ff8fbd` : `#2fbf71`}"></i>`).join(``)}</span><span class="ph-sig">${[1, 2, 3, 4].map(t => `<i class="${t > e ? `off` : ``}"></i>`).join(``)}</span>
<span class="ph-bat ${t < 15 ? `low` : ``} ${n ? `chg` : ``}"><b style="--b:${(t / 100).toFixed(2)}"><i></i></b><em>${Math.round(t)}</em></span></span>`;
    }
    refreshStatus() {
      let e = this.root?.querySelector(`.ph-status`);
      if (!e) return;
      let t = this.statusHTML();
      e.getAttribute(`data-h`) !== t && (e.setAttribute(`data-h`, t), e.innerHTML = t, this.root.querySelectorAll(`[data-clock]`).forEach(e => {
        e.textContent = this.clock();
      }));
    }
    go(e, t = ``, n = !1) {
      if (this.screen = e, this.arg = t, e === `chat`) {
        let e = hb.threads.find(e => e.id === t);
        e && e.unread && (e.unread = 0, vb());
      }
      let r = xx(e, t, this.ctx());
      this.view.innerHTML = e === `home` ? r : `<div class="ph-scr${n ? ` back` : ``}">${r}</div>`, e === `home` && n && this.view.firstElementChild?.style.setProperty(`animation-name`, `ph-scr-b`);
      let i = this.view.querySelector(`[data-scroll]`);
      i && (i.scrollTop = i.scrollHeight), this.refreshStatus(), (this.view.querySelector(`[data-default]`) ?? this.focusables()[0])?.focus({
        preventScroll: !0
      });
    }
    back() {
      if (this.screen === `home`) return this.close();
      let e = this.screen,
        t = this.arg;
      this.go(Vb[e] ?? `home`, ``, !0);
      let n = `[data-go="${e}"], [data-thread="${t}"]`;
      this.view.querySelector(t ? `[data-thread="${t}"]` : n)?.focus({
        preventScroll: !0
      });
    }
    focusables() {
      return [...(this.root?.querySelectorAll(`.ph-view button:not([data-off]), .ph-view [tabindex="0"], .ph-nav button`) ?? [])].filter(e => e.getClientRects().length);
    }
    move(e) {
      let t = this.focusables(),
        n = document.activeElement;
      if (!t.length) return;
      if (!n || !t.includes(n)) {
        t[0].focus();
        return;
      }
      let r = e === `ArrowRight` ? 1 : e === `ArrowLeft` ? -1 : 0,
        i = e === `ArrowDown` ? 1 : e === `ArrowUp` ? -1 : 0,
        a = n.getBoundingClientRect(),
        o = a.left + a.width / 2,
        s = a.top + a.height / 2,
        c = null,
        l = 1 / 0;
      for (let e of t) {
        if (e === n) continue;
        let t = e.getBoundingClientRect(),
          a = t.left + t.width / 2 - o,
          u = t.top + t.height / 2 - s,
          d = a * r + u * i;
        if (d <= 2) continue;
        let f = d + Math.abs(r ? u : a) * 2.5;
        f < l && (l = f, c = e);
      }
      if (!c && i) {
        for (let e = n; e && e !== this.root; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY)) {
          e.scrollBy({
            top: i * 70
          });
          break;
        }
      } else c?.focus({
        preventScroll: !1
      }), c?.scrollIntoView({
        block: `nearest`
      });
    }
    onClick(e) {
      let t = e.target.closest(`[data-back],[data-go],[data-thread],[data-gig],[data-act],[data-home],.ph-toast`);
      if (!t) return;
      if (t.matches(`[data-back]`)) return this.back();
      if (t.matches(`[data-home]`)) return this.screen === `home` ? this.close() : this.go(`home`, ``, !0);
      if (t.dataset.go) return this.go(t.dataset.go, t.dataset.arg ?? ``);
      if (t.dataset.thread) return this.go(`chat`, t.dataset.thread);
      if (t.matches(`.ph-toast`)) return this.openToast();
      if (t.dataset.gig !== void 0) {
        if (t.hasAttribute(`data-off`)) return input.rumble(0.2, 0.05, 60);
        let e = this.act.gigRows()[Number(t.dataset.gig)];
        e && !e.off && (this.close(), e.run());
        return;
      }
      let [n, r, i] = (t.dataset.act ?? ``).split(`:`);
      if (t.hasAttribute(`data-off`)) return;
      let a = this.g;
      if (n === `photo`) this.close(), setTimeout(() => this.act.photo.open(), 60);else if (n === `map`) this.close(), dispatchEvent(new CustomEvent(`nu:openmap`));else if (n === `mark`) this.close(), this.act.markPlace(r, i);else if (n === `radio` && (r === `pick` || r === `forget`)) r === `pick` ? audio22.pick().then(e => {
        e && a.hud.toast(`My Radio: ${e} song${e === 1 ? `` : `s`} added`), this.go(`radio`);
      }) : audio22.forget().then(() => {
        let e = a;
        e.radio === audio13 && (e.radio = null, audio23.radio(null)), this.go(`radio`);
      });else if (n === `radio`) {
        let e = r === `off` ? null : Number(r);
        a.tuneRadio(e), this.go(`radio`);
      } else if (n === `dial`) {
        if (r === `del`) yx.s = yx.s.slice(0, -1);else if (r === `call`) {
          let e = yx.s,
            t = Ex(e);
          if (yx.s = ``, t) {
            this.close(), a.cheats.run(t);
            return;
          }
          e && a.hud.toast(`${e}: the number you have dialled does not exist. Please check the number.`, 3200);
        } else yx.s.length < 14 && (yx.s += r === `star` ? `*` : r === `hash` ? `#` : r);
        let e = this.view.querySelector(`.ph-dial-num`);
        e ? e.textContent = yx.s || `\xA0` : this.go(`dialer`);
      } else if (n === `wall`) wb(Number(r)), this.go(`settings`), this.view.querySelector(`[data-act="wall:${r}"]`)?.focus({
        preventScroll: !0
      });else if (n === `settings` || n === `controls`) {
        this.close();
        let e = a.locked;
        a.locked = !0, (n === `settings` ? menus23() : menus18({
          title: `Controls`,
          kicker: `Keyboard and pad`,
          wide: !0,
          build: menus24
        })).done.then(() => {
          a.locked = e;
        });
      }
    }
    onKey = e => {
      if (e.metaKey || e.ctrlKey || e.altKey || !this.busy) return;
      let t = e.code,
        n = this.g;
      if (e.isTrusted && !n.ride && [`forward`, `left`, `back`, `right`, `sprint`, `walk`].some(e => input2(e) === t) || (e.preventDefault(), e.stopImmediatePropagation(), e.repeat && !Nx.includes(t))) return;
      if (t === input2(`phone`)) return this.close();
      if (t === `Escape` || t === `Backspace`) return this.back();
      if (Nx.includes(t)) {
        let e = this.view.querySelector(`[data-scroll]`);
        e && (t === `ArrowUp` || t === `ArrowDown`) ? e.scrollBy({
          top: t === `ArrowUp` ? -60 : 60
        }) : this.move(t);
        return;
      }
      if (t === `Enter` || t === `NumpadEnter`) {
        let e = document.activeElement;
        e && this.root?.contains(e) && e.click();
        return;
      }
      let r = /^Digit([1-9])$/.exec(t);
      r && this.screen === `ootago` && this.view.querySelectorAll(`[data-gig]`)[Number(r[1]) - 1]?.click();
    };
    onMouse = e => {
      e.button === 0 && this.busy && !this.root?.contains(e.target) && (e.target.closest?.(`.nu-set, .nu-screen, .nu-confirm, .nu-bigmap`) || e.stopImmediatePropagation());
    };
    notify(e, t, n) {
      let r = this.clock(),
        i = this.busy && this.screen === `chat` ? this.arg : null,
        a = bb(e, t, n, r, i);
      !a && !/^incoming call/i.test(t) && xb(e, t, n, r);
      let o = {
        app: e,
        title: t,
        body: n,
        thread: a?.thread.id ?? null,
        screen: a ? `messages` : e === `OotaGo` ? `ootago` : e === `KaasuPay` ? `kaasu` : e === `Daari` ? `daari` : `home`
      };
      this.last = {
        note: o,
        at: performance.now()
      }, audio23.play(`notify`, {
        vol: this.busy ? 0.3 : 0.5
      }), input.rumble(0.3, 0.2, 150), this.busy ? i && a && i === a.thread.id ? this.arrive(a.msg, a.thread) : ((this.screen === `home` || this.screen === `messages`) && this.go(this.screen), this.pop(o)) : this.lock || this.queuePeek(o);
    }
    arrive(e, t) {
      let n = this.view.querySelector(`.ph-chat`);
      if (!n) return;
      let r = hud9(`div`, ``, tx(e.from)).firstElementChild;
      n.append(r), n.scrollTop = n.scrollHeight, window.setTimeout(() => {
        if (!r.isConnected) return;
        let i = hud9(`div`, ``, ex(e, t.id === `family` || t.id === `gumpu`)).firstElementChild;
        r.replaceWith(i), n.scrollTop = n.scrollHeight;
      }, 1100);
    }
    pop(e) {
      this.toastEl?.remove();
      let t = hud9(`button`, `ph-toast`, `${Mx.includes(e.app) ? hud15(e.app) : ``}<div><b>${hud4(e.title)}</b><small>${hud4(e.body)}</small></div>`);
      t.type = `button`, this.root?.querySelector(`.ph-screen`)?.append(t), this.toastEl = t, window.setTimeout(() => {
        t.classList.add(`is-out`), window.setTimeout(() => t.remove(), 320);
      }, 3600);
    }
    openToast() {
      let e = this.last?.note;
      this.toastEl?.remove(), e?.thread ? (this.go(`messages`), this.go(`chat`, e.thread)) : e && this.go(e.screen);
    }
    queuePeek(e) {
      this.peekQ.push(e), this.peekQ.length > 3 && this.peekQ.shift(), this.peek?.classList.contains(`is-on`) || this.nextPeek();
    }
    nextPeek() {
      let e = this.peekQ.shift();
      if (!e) return this.hidePeek();
      this.peek?.remove();
      let t = this.g,
        n = hud9(`div`, `ph-peek` + (t.ride ? ` drive` : document.querySelector(`.nu-wpn:not([hidden])`) ? ` armed` : ``), `
<div class="ph-peekbody"><div class="ph-peekscr"><i class="ph-hole"></i>
  <div class="ph-status"><span><b>${this.clock()}</b><span class="ph-net">Namma Net 4G</span></span><span><span class="ph-sig"><i></i><i></i><i></i><i></i></span></span></div>
  <div class="ph-note">${Mx.includes(e.app) ? hud15(e.app) : ``}<div><header><span>${hud4(e.app)}</span><time>now</time></header><b>${hud4(e.title)}</b><p>${hud4(e.body)}</p></div></div>
</div></div><span class="ph-peekhint">${hud13(`[P] to open`)}</span>`);
      this.layer().append(n), this.peek = n, requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add(`is-on`))), this.peekT = 4.8 + Math.min(2.5, e.body.length / 60);
    }
    hidePeek(e = !1) {
      let t = this.peek;
      this.peekQ.length = 0, this.peekT = 0, t && (this.peek = null, t.classList.remove(`is-on`), window.setTimeout(() => t.remove(), e ? 0 : 600));
    }
    update(e) {
      let t = this.g,
        n = hb,
        r = this.inside() === `pg`;
      if (n.battery = Math.max(5, Math.min(100, n.battery + e * (r ? 0.35 : -0.011))), n.battery < 15 && !this.t.warned && (this.t.warned = !0, t.hud.toast(`Phone battery low. Plug it in at the PG.`)), n.battery > 25 && (this.t.warned = !1), Rb(t, this.act, e), (this.t.save += e) > 20 && (this.t.save = 0, vb()), (this.t.sec -= e) <= 0 && (this.t.sec = 1, this.root && this.refreshStatus()), this.peek && (t.hud.bigMapOpen ? this.hidePeek() : this.peek.classList.toggle(`lift`, !!document.querySelector(`.nu.talking`)), this.peek && (this.peekT -= e) <= 0)) {
        this.peek.classList.remove(`is-on`);
        let e = this.peek;
        window.setTimeout(() => {
          e.remove(), this.peek === e && (this.peek = null, this.nextPeek());
        }, 600), this.peekT = 99;
      }
      this.lock && (this.lockT -= e) <= 0 && this.close(), this.busy && !this.ownLock && (t.locked || t.story.current !== this.mission || t.player.downT > 0 || t.hud.bigMapOpen) && this.close(), this.busy && this.ownLock && (t.player.downT > 0 || !t.ride) && this.close();
    }
  },
  Ix = new Set([`matchFan`, `pub`, `patio`]),
  Lx = [19, 20.5],
  Rx = [20.83, audio5.result],
  zx = e => Math.max(0, Math.min(1, e)),
  Bx = e => e * (0.78 + 0.22 * e),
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
    constructor(e) {
      this.g = e, this.day = audio18(e.q);
      let t = bangalore2(e.q),
        n = t.y * 400 + t.m * 32 + t.d >>> 0;
      this.r = Array.from({
        length: 6
      }, () => (n = Math.imul(n ^ n >>> 15, 739982445) >>> 0, n = Math.imul(n ^ n >>> 12, 695872825) >>> 0, ((n ^ n >>> 15) >>> 0) / 4294967296));
      for (let e of map13.landmarks) {
        if (![`babusBar`, `karadi`, `samaja`, `covalent`].includes(e.kind)) continue;
        let t = e.kind === `babusBar` ? 18.4 : 0,
          n = e.kind === `babusBar` ? 6 : 10,
          r = Math.cos(e.ry),
          i = Math.sin(e.ry);
        this.venues.push(new N(e.x + t * r + n * i, 1.5, e.z - t * i + n * r));
      }
      map10.pub && this.venues.push(new N(map10.pub.x, 1.5, map10.pub.z)), this.nextBig = e.time + 30 + Math.random() * 40, this.nextLine = e.time + 15 + Math.random() * 20, city4[`BLR-FLEX-01`] = () => this.day.on, this.resultDone = e.weather.hour >= audio5.result + 0.02, e.tickers.add(e => {
        this.tick(e);
      }), Object.assign(window, {
        __match: {
          live: audio7,
          day: this.day,
          big: e => this.big(e),
          result: e => this.result(e ?? (this.day.win ? `win` : `loss`)),
          line: () => this.line(!0),
          fans: () => this.fans(60).length,
          venue: () => this.venue()
        }
      });
    }
    venue() {
      let e = this.g.playerPos,
        t = null,
        n = 1 / 0;
      for (let r of this.venues) {
        let i = Math.hypot(r.x - e.x, r.z - e.z);
        i < n && (n = i, t = r);
      }
      return {
        p: t,
        d: n
      };
    }
    fans(e) {
      let t = this.g,
        n = t.playerPos,
        r = [];
      for (let i of t.life.occs) {
        let t = i.npc;
        !Ix.has(i.spot.site) || i.state !== `dwell` || t.disposed || t.down || t.hostile || t.fighting || Math.hypot(t.position.x - n.x, t.position.z - n.z) < e && r.push({
          n: t,
          o: i
        });
      }
      for (let i of t.npcs) i.ambient || i.life || i.dog || i.disposed || i.down || i.hostile || (i.charSpec.tint ?? 0) < 16777216 || Math.hypot(i.position.x - n.x, i.position.z - n.z) < e && r.push({
        n: i,
        o: null
      });
      return r;
    }
    tick(e) {
      let t = this.g,
        n = t.weather.hour,
        r = audio6(this.day, n),
        i = audio7;
      i.on = r > 0.25, i.now = t.time, audio16.match = r > 0.2;
      for (let e = this.reactions.length - 1; e >= 0; e--) if (t.time >= this.reactions[e].at) {
        let t = this.reactions.splice(e, 1)[0];
        try {
          t.fn();
        } catch {}
      }
      if (!i.on) {
        this.drums && this.stopDrums();
        return;
      }
      if (this.score(n), !this.resultDone && n >= audio5.result && this.result(this.day.win ? `win` : `loss`), t.locked) return;
      let a = this.venue();
      if ((n >= Lx[0] && n < Lx[1] || n >= Rx[0] && n < Rx[1]) && !i.result && t.time >= this.nextBig) {
        this.nextBig = t.time + 50 + Math.random() * 60;
        let e = Math.random(),
          r = n >= Rx[0];
        a.d < 120 && this.big(e < 0.42 ? `six` : e < 0.7 ? `four` : e < 0.92 ? `wicket` : r ? `six` : `wicket`);
      }
      a.d < 45 && t.time >= this.nextLine && (this.nextLine = t.time + 28 + Math.random() * 30, this.line(!1)), this.celebrateUntil > t.time ? this.celebrate(e) : this.drums && this.stopDrums();
    }
    score(e) {
      let t = audio7,
        n = this.r,
        r = 148 + Math.floor(n[0] * 48);
      if (t.target = r + 1, t.chase = e >= Rx[0], t.chase) {
        let i = zx((e - Rx[0]) / (Rx[1] - Rx[0])),
          a = this.day.win,
          o = a ? t.target + Math.floor(n[2] * 5) : r - 3 - Math.floor(n[2] * 16);
        t.balls = Math.min(120, Math.round(120 * i * (a ? 0.93 + 0.05 * n[3] : 1))), t.runs = Math.round(o * Bx(i)), t.wkts = Math.min(a ? 7 : 9, Math.floor(i * (a ? 3 + n[4] * 4 : 6 + n[4] * 4)));
      } else {
        let i = zx((e - Lx[0]) / (Lx[1] - Lx[0]));
        t.balls = Math.round(120 * i), t.runs = Math.round(r * Bx(i)), t.wkts = Math.min(9, Math.floor(i * (4 + n[1] * 5)));
      }
      e >= audio5.result && (t.result = this.day.win ? `win` : `loss`);
    }
    big(e) {
      let t = this.g,
        n = audio7,
        r = t.weather.hour >= Rx[0] || n.result !== ``;
      n.moment = e, n.at = t.time;
      let i = e === `win` || (e === `six` || e === `four`) === r,
        a = this.venue();
      a.p && a.d < 140 && audio17(i ? `roar` : `groan`, a.p), a.p && a.d < 140 && e === `six` && i && this.reactions.push({
        at: t.time + 1.1,
        fn: () => {
          a.p && audio17(`roar`, a.p);
        }
      });
      for (let {
        n,
        o: r
      } of this.fans(50)) {
        if (n.seatY > 0.05) continue;
        let a = r ? r.act.anim : n.pose,
          o = () => n.disposed || r !== null && t.life.occs.indexOf(r) < 0,
          s = Math.random(),
          c = i ? e === `win` && s < 0.3 ? `dance` : s < 0.78 ? `cheer` : s < 0.9 ? `yes` : `` : s < 0.55 ? `no` : ``;
        if (!c || Math.random() < 0.18) continue;
        let l = t.time + 0.1 + Math.random() * Math.random() * 1.1,
          u = i ? e === `win` ? 4 + Math.random() * 6 : 2.2 + Math.random() * 1.8 : 1.4 + Math.random() * 1.2;
        this.reactions.push({
          at: l,
          fn: () => {
            o() || n.idle(c);
          }
        }), this.reactions.push({
          at: l + u,
          fn: () => {
            o() || n.idle(a);
          }
        });
      }
      let o = e === `loss` ? [3] : e === `win` ? [0, 1, 4] : i && e === `six` ? [5, 1] : i ? [1, 2] : [];
      o.length && this.reactions.push({
        at: t.time + 1.4 + Math.random() * 0.8,
        fn: () => this.speak(o, !0)
      });
    }
    result(e) {
      let t = this.g;
      this.resultDone = !0, audio7.result = e, this.big(e), e === `win` && (this.celebrateUntil = t.time + 35, this.hornAt = t.time + 2.5);
    }
    celebrate(e) {
      let t = this.g,
        n = this.venue();
      if (!this.drums && n.p && n.d < 110 && !audio23.eventClock() && (audio23.eventMusic(`rally-dhol`, n.p), this.drums = !0), t.time < this.hornAt) return;
      this.hornAt = t.time + 1.6 + Math.random() * 3.2;
      let r = t.playerPos,
        i = t.traffic.cars.filter(e => e.two && !e.driver.disposed && e.v.position.distanceTo(r) < 70);
      if (i.length) {
        let e = i[Math.random() * i.length | 0];
        t.traffic.honkBy(e.driver), Math.random() < 0.5 && this.reactions.push({
          at: t.time + 0.35,
          fn: () => t.traffic.honkBy(e.driver)
        });
      } else if (n.p) {
        let e = Math.random() * 6.28,
          t = 25 + Math.random() * 30;
        audio23.horn(`bike`, {
          x: n.p.x + Math.cos(e) * t,
          z: n.p.z + Math.sin(e) * t
        });
      }
    }
    stopDrums() {
      this.drums = !1;
      let e = audio23.eventClock();
      e && /rally-dhol/.test(e.f) && audio23.eventMusic(null);
    }
    line(e) {
      let t = audio7,
        n = this.g.weather.hour,
        r = t.result === `loss` ? [3] : t.result === `win` ? [0, 1, 4] : n < 22 ? [0, 1, 2, 4] : [0, 1, 4];
      return this.speak(r, e);
    }
    speak(e, t) {
      let n = this.g,
        r = this.fans(26).filter(({
          n: e
        }) => e.position.distanceTo(n.playerPos) > 2.5).sort(() => Math.random() - 0.5);
      for (let {
        n: i
      } of r) {
        let r = npc26.test(i.charSpec.model),
          a = npc10(n, `fan`, e, r);
        if (a.length && npc27(n, `fan`, a[Math.random() * a.length | 0], i.position, {
          model: i.charSpec.model,
          ignoreGap: t
        })) return !0;
      }
      return !1;
    }
  },
  Hx = e => npc26.test(e.charSpec.model);
function Ux(e) {
  let t = e.charSpec.model,
    n = Hx(e),
    r = /aunty|saree|elder|labourer|vendor|mechanic|auto/.test(t),
    i = e => cast5.has(e) === n && (n ? r ? e === `Neighbour` || e === `Commuter` : e !== `Neighbour` : !r || e === `Local`),
    a = menus4.filter(([e]) => i(e));
  return a.length ? a : menus4.filter(([e]) => cast5.has(e) === n);
}
var Wx = 0.25,
  Gx = new Set();
function Kx(e) {
  let t = Ux(e),
    n = t.filter(([, e]) => !Gx.has(e));
  if (!n.length) {
    for (let [, e] of t) Gx.delete(e);
    n = t;
  }
  let r = G(n);
  return Gx.add(r[1]), r;
}
var qx = `nammauru.activities.v1`,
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
  Yx = 1500,
  Xx = 500,
  Zx = 180,
  Qx = 6,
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
    constructor(e) {
      this.g = e;
      let t = Jx();
      try {
        t = {
          ...t,
          ...JSON.parse(localStorage.getItem(qx) ?? `{}`)
        };
      } catch {}
      this.save = t, Eo(), this.phone = new Fx(e, this, Eo), this.events = new rb(e, this), this.jobs = new S_(e, this), this.props = new T_(e), this.providers.push(() => this.props.action()), this.races = new I_(e, this), this.providers.push(() => this.races.action()), this.photo = new fb(e, () => this.score()), new Vx(e), this.build(), this.clothes = new Gg(e, this.save, () => this.persist());
      let n = e.combat?.pickups;
      n && this.providers.push(() => n.action());
      let r = map10.pgScooter;
      this.homeSpot = {
        x: r.x - Math.sin(r.ry ?? 0) * 4.5,
        z: r.z - Math.cos(r.ry ?? 0) * 4.5,
        ry: r.ry ?? 0
      }, e.tickers.add(e => {
        this.update(e);
      }), Object.assign(window, {
        __act: this
      });
    }
    build() {
      let e = this.g;
      for (let t of menus21) {
        if (t.place) {
          let e = map10[t.place];
          this.shops.push({
            ...t,
            x: e.x,
            z: e.z
          });
          continue;
        }
        let n = rp(t.at[0], t.at[1], 1.1),
          r = rp(t.at[0], t.at[1], 2.6);
        this.shops.push({
          ...t,
          x: n.x,
          z: n.z
        });
        try {
          let t = library8(`coffee_cart`);
          t.position.set(r.x, 0.15, r.z), t.rotation.y = r.ry + Math.PI, e.r.scene.add(t);
        } catch {}
        let i = vp(e, {
          pos: new N(r.x, 0, r.z),
          normal: new N(),
          ry: r.ry + Math.PI
        }, xp(t.name.toUpperCase(), `filter coffee · since morning`, `#7a1f1f`, `#ffe9b0`), 1.8, 0.56, 2.5);
        i.material.side = 2;
      }
      for (let t of this.shops) e.markers.push({
        x: t.x,
        z: t.z,
        kind: `shop`,
        label: t.name
      });
    }
    wallAt = 1;
    buildWalls() {
      let e = this.g,
        t = _p(e, menus11.length, 11, 5.4, 55);
      t.length < menus11.length / 2 ? this.wallAt = e.time + 2 : (this.wallAt = 1 / 0, t.forEach((t, n) => this.snaps.push({
        kind: `wall`,
        id: menus11[n].id,
        title: menus11[n].title,
        wall: t,
        mesh: vp(e, t, bp(menus11[n]), 5, 3, 3.1)
      })), _p(e, menus6.length, 23, 2.8, 35, t).forEach((t, n) => {
        let [r, i, a, o] = menus6[n];
        this.snaps.push({
          kind: `sign`,
          id: n,
          title: r,
          wall: t,
          mesh: vp(e, t, xp(r, i, a, o), 2.6, 0.82, 3.9)
        });
      }));
    }
    broken = new Set();
    part(e, t) {
      try {
        t();
      } catch (t) {
        this.broken.has(e) || (this.broken.add(e), recover6(`ticker`, t));
      }
    }
    update(e) {
      let t = this.g;
      if (this.part(`phone`, () => this.phone.update(e)), this.photo.on) return;
      if (t.time > this.wallAt && this.part(`walls`, () => this.buildWalls()), t.story.current && this.part(`missionFirst`, () => {
        this.kit && this.endGig(), this.events.scene && this.events.stop();
      }), this.part(`events`, () => this.events.update(e, !t.story.current && !t.locked && !this.kit?.aborted)), this.part(`home`, () => this.homeVehicle(e)), this.part(`fines`, () => this.fines(e)), this.part(`savari`, () => this.autoSavari(e)), this.part(`jobs`, () => this.jobs.update(e)), this.part(`props`, () => this.props.update(e)), this.sitting) return this.sit(e);
      if (input.pressed(`KeyP`) && (!t.locked || this.phone.lock)) return this.phone.toggle();
      if (this.phone.busy || this.busy) return;
      if (input.pressed(`KeyO`) && !t.locked) return this.photo.open();
      if (t.locked) return;
      let n = this.nearest();
      (this.t.hint -= e) <= 0 && (this.t.hint = 0.25, this.snapHint = this.snapTarget(!0));
      let r = [n?.hint, this.snapHint ? `[Q] Photograph ${this.snapHint.kind === `wall` ? `mural` : `signboard`}` : ``].filter(Boolean);
      this.prompt(r.length ? r.join(`   `) : null), input.pressed(`KeyE`) && n && this.run(n.act), input.pressed(`KeyQ`) && this.snap();
    }
    prompt(e) {
      this.g.hud.prompt(e ? `` : null, e ?? ``, `activities`);
    }
    async run(e) {
      this.busy = !0, this.prompt(null);
      try {
        await e();
      } catch (e) {
        console.error(e);
      } finally {
        this.busy = !1;
      }
    }
    actions(e) {
      let t = this.g,
        n = [];
      for (let e of this.shops) n.push({
        x: e.x,
        z: e.z,
        r: 3.2,
        hint: `[E] ${e.kind === `snack` ? `Order a snack` : e.kind === `chai` ? `By-two chai · ₹10` : `Filter coffee · ₹${e.menu[0][1]}`}`,
        act: () => this.buy(e)
      });
      for (let e of menus) {
        let t = map10[e.place],
          r = t.ry ?? 0;
        n.push({
          x: t.x + Math.cos(r) * 2.5,
          z: t.z - Math.sin(r) * 2.5,
          r: 2.2,
          hint: `[E] ${e.label}`,
          act: () => this.sitDown(e.prop)
        });
      }
      let r = map10.pg;
      n.push({
        x: r.x,
        z: r.z,
        r: 2.5,
        hint: `[E] Rest at the PG`,
        act: () => this.rest()
      });
      let i = this.homeSpot;
      this.save.home || n.push({
        x: i.x,
        z: i.z,
        r: 3,
        hint: `[E] Buy a second-hand scooter · ₹${Yx.toLocaleString(`en-IN`)}`,
        act: () => this.buyHome()
      }), qg(t.ride) && t.ride !== this.homeV && n.push({
        x: i.x,
        z: i.z,
        r: 5,
        ride: !0,
        hint: `[E] Park here as your home vehicle`,
        act: () => this.parkHome()
      });
      for (let r of t.npcs) {
        if (!r.ambient || r.down || r.fighting || r.mode === `flee`) continue;
        let t = r.position;
        if (e && (t.x - e.x) ** 2 + (t.z - e.z) ** 2 > 9) continue;
        if (r.dog) {
          n.push({
            x: t.x,
            z: t.z,
            r: 2,
            hint: `[E] Pet the dog`,
            act: () => this.pet(r)
          });
          continue;
        }
        let i = this.mood.get(r);
        i === void 0 && this.mood.set(r, i = Math.random() < Wx), i && !this.talked.has(r) && n.push({
          x: t.x,
          z: t.z,
          r: 2.2,
          hint: `[E] Talk`,
          act: () => this.talk(r)
        });
      }
      let a = this.events.action();
      a && n.push(a);
      let o = this.clothes?.action();
      o && n.push(o);
      for (let e of this.providers) {
        let t = e();
        t && n.push(t);
      }
      return n.concat(this.extra);
    }
    nearest() {
      let e = this.g,
        t = e.playerPos,
        n = !e.ride || Math.abs(e.ride.speed) < 2;
      if (!n) return null;
      let r = null,
        i = 1 / 0;
      for (let a of this.actions(t)) {
        if (!!e.ride != !!a.ride || !n) continue;
        let o = Math.hypot(a.x - t.x, a.z - t.z);
        o < a.r && o - (a.bias ?? 0) < i && (i = o - (a.bias ?? 0), r = a);
      }
      return r;
    }
    faceTo(e, t) {
      let n = this.g.player.position;
      this.g.player.heading = Math.atan2(e - n.x, t - n.z);
    }
    async pose(e, t) {
      let n = this.g,
        r = n.player;
      n.locked = !0, r.loco = !1, r.rig.anim = e, await new Promise(e => setTimeout(e, t * 1e3)), r.loco = !0, n.locked = !1;
    }
    buyAt(e) {
      let t = this.shops.find(t => t.id === e);
      return t && this.run(() => this.buy(t));
    }
    async buy(e) {
      let t = this.g,
        n = e.menu[0];
      if (e.menu.length > 1) {
        t.locked = !0;
        let r = 3;
        try {
          r = await t.hud.choice(`${e.name} — what will you have?`, [...e.menu.slice(0, 3).map(([e, t]) => `${e} · ₹${t}`), `Nothing, just looking`]);
        } finally {
          t.locked = !1;
        }
        if (r >= Math.min(3, e.menu.length)) return;
        n = e.menu[r];
      }
      t.money < n[1] ? t.hud.say(e.name, `KaasuPay fail aaytha? Ayyo. Ondu OotaGo order maadkondu baa, naanu kaaythini.`, 2800) : (t.addMoney(-n[1]), hud2.add(e.kind === `snack` ? `snacks` : e.kind === `chai` ? `chai` : `coffee`), audio23.play(`coin`), t.health = Math.min(1, t.health + (e.kind === `snack` ? 0.25 : 0.15)), t.hud.setHealth(t.health), t.hud.toast(`${n[0]} · −₹${n[1]} · feeling better`), kb(n[0]), await t.hud.say(e.name, G(e.lines), 2600), e.stamp && !this.save.stamps.includes(e.id) && this.collect(`stamps`, e.id, `Darshini stamp`, e.name, `Filter coffee at every darshini.`), e.kind === `chai` && this.learn(21));
    }
    async sitDown(e) {
      let t = this.g,
        n = t.player,
        r = null;
      try {
        r = library8(e), r.position.copy(n.position).addScaledVector(new N(Math.sin(n.heading), 0, Math.cos(n.heading)), -0.1), r.rotation.y = n.heading + (e === `chair_plastic` || e.startsWith(`stool`) ? Math.PI : 0), t.r.scene.add(r);
      } catch {}
      t.locked = !0, n.loco = !1, this.sitting = {
        obj: r,
        t: 0,
        thought: 6
      };
    }
    sit(e) {
      let t = this.g,
        n = t.player,
        r = this.sitting;
      n.rig.anim = `sit`, n.rig.root.position.y = n.position.y + (r.obj ? 0.45 : 0.15), r.t += e, t.health = Math.min(1, t.health + e * 0.02), t.hud.setHealth(t.health), this.prompt(`[E] Get up`), (r.thought -= e) <= 0 && (r.thought = 14, t.hud.toast(G(menus7), 3600));
      let i = input.axis();
      r.t > 0.4 && (input.pressed(`KeyE`, `Space`) || i.x || i.y) && (r.obj?.removeFromParent(), this.sitting = null, n.loco = !0, t.locked = !1, this.prompt(null));
    }
    async pet(e) {
      let t = this.g,
        n = e.position;
      e.idle(), e.face(t.player.position.x, t.player.position.z), this.faceTo(n.x, n.z), audio23.play(`bark`, {
        pos: n,
        vol: 0.4,
        pitch: 1.3
      });
      let r = menus2[Math.abs(Math.floor(n.x * 7 + n.z * 13)) % menus2.length];
      t.hud.toast(`${r} ${G(menus10)}.`, 3e3), this.save.dogs++, hud2.add(`dogs`), t.health = Math.min(1, t.health + 0.05), t.hud.setHealth(t.health), this.save.dogs === 10 && (t.hud.toast(`Ten street dogs petted. The whole street knows you now.`, 4e3), t.addMoney(50)), this.persist(), await this.pose(`idle`, 1.5), e.linger = 1.5;
    }
    async talk(e) {
      let t = this.g,
        n = e.position;
      e.idle(`talk`), e.face(t.player.position.x, t.player.position.z), this.faceTo(n.x, n.z), t.player.rig.anim = `talk`;
      let [r, i] = Kx(e);
      this.talked.add(e), await t.hud.say(r, i, 3e3), this.learnChance(0.4, r), e.linger = 1, e.idle();
    }
    async rest() {
      let e = this.g;
      e.locked = !0;
      try {
        await e.hud.fade(!0, 700), e.health = 1, e.hud.setHealth(1), this.persist(), await new Promise(e => setTimeout(e, 500)), await e.hud.fade(!1, 700);
      } finally {
        e.locked = !1;
      }
      e.hud.say(`Shobha Aunty`, G([`Rest aaytha? Good. Eleven-ge lights off, Arjun. Eleven.`, `Rent fifth-ge kodbeku. Sixth alla. Fifth.`, `Scooter olage tharbeda. Nee yochane maadthirodu nanage kaanisthide.`]), 3e3), e.hud.toast(`Rested. Health full. Progress saved.`);
    }
    buyHome() {
      let e = this.g;
      e.money < Yx ? e.hud.say(`Shobha Aunty`, `Nanna nephew scooter. Fixed price, bargaining illa. Duddu thagondu baa, kathe alla.`, 3e3) : (e.addMoney(-1500), this.save.home = `scooter`, this.persist(), this.homeV = null, this.t.home = 0, e.hud.say(`Shobha Aunty`, `Olle scooter. Horn kelsa maadutte, brake "adjust". Yaavaglu illene kaaythirutte.`, 3200));
    }
    parkHome() {
      let e = this.g.ride;
      this.save.home = e.model.kind, this.homeV = e, this.persist(), this.g.hud.toast(`Home vehicle set. It will wait for you outside the PG.`);
    }
    homeVehicle(e) {
      let t = this.g,
        n = this.homeSpot;
      if (!this.save.home || (this.t.home -= e) > 0) return;
      this.t.home = 1;
      let r = !this.homeV || !t.vehicles.has(this.homeV),
        i = t.playerPos,
        a = Math.hypot(i.x - n.x, i.z - n.z);
      r && a < 120 && a > 6 && !t.story.current && (this.homeV = t.spawnVehicle(this.save.home, new N(n.x, 0, n.z), n.ry, 42)), this.homeMark || (this.homeMark = {
        x: n.x,
        z: n.z,
        kind: `vehicle`,
        label: `Home vehicle`
      }, t.markers.push(this.homeMark)), this.homeV && t.vehicles.has(this.homeV) && (this.homeMark.x = this.homeV.position.x, this.homeMark.z = this.homeV.position.z);
    }
    fines(e) {
      let t = this.g,
        n = t.ride;
      if ((this.t.fine -= e) > 0) return;
      if (this.t.fine = 0.25, !n || t.story.current) {
        this.t.wrong = Math.max(0, this.t.wrong - 0.25), this.sigIn.clear();
        return;
      }
      let r = gp(n.position.x, n.position.z);
      if (this.signals(n, r), Math.abs(n.speed) < 5) {
        this.t.wrong = Math.max(0, this.t.wrong - 0.25);
        return;
      }
      let i = Math.sign(n.speed),
        a = Math.sin(n.heading) * i,
        o = Math.cos(n.heading) * i;
      r && (r.e.oneWay && r.d < r.e.width / 2 + 1 && a * r.dx + o * r.dz < -0.5 ? (this.t.wrong += 0.25) > Qx && (this.t.wrong = -20, this.challan(`Wrong-side driving`, r.e.name)) : this.t.wrong = this.t.wrong < 0 ? this.t.wrong + 0.25 : Math.max(0, this.t.wrong - 0.25));
    }
    sigIn = new Map();
    signals(e, t) {
      let n = this.g,
        r = e.position,
        i = Math.abs(e.speed) > 1.5,
        a = Math.sign(e.speed) || 1,
        o = Math.sin(e.heading) * a,
        s = Math.cos(e.heading) * a,
        c = e => i ? n.traffic.lightFor(e, Math.atan2(o, s)) : null;
      if (t && r.y > -1.2 && r.y < 2.5) for (let e of [hp(t.e.a), hp(t.e.b)]) {
        if (!e.signal || Math.hypot(e.x - r.x, e.z - r.z) > 6) continue;
        let n = this.sigIn.get(e.id);
        n ? i ? n.light === null && (n.light = c(e.id), n.fx = o, n.fz = s) : n.light = null : this.sigIn.set(e.id, {
          light: c(e.id),
          fx: o,
          fz: s,
          x: e.x,
          z: e.z,
          name: t.e.name
        });
      }
      for (let [e, t] of this.sigIn) {
        if (Math.hypot(t.x - r.x, t.z - r.z) <= 7) continue;
        this.sigIn.delete(e);
        let i = o * t.fz - s * t.fx > 0.5;
        t.light !== `red` || i || (this.fined.get(e) ?? -99) > n.time - 20 || (this.fined.set(e, n.time), this.challan(`Signal jump`, t.name));
      }
    }
    lastChallan = -1 / 0;
    challans = 0;
    challan(e, t) {
      let n = this.g;
      if (n.time - this.lastChallan < Zx) return;
      this.lastChallan = n.time;
      let r = Math.min(Xx, Math.max(0, n.money));
      r && (n.addMoney(-r), hud2.add(`fines`, r)), hud2.add(`challans`), this.challans++ === 0 ? n.hud.notify(`KaasuPay`, `e-Challan · ₹${Xx}`, `${e}${t ? ` on ${t}` : ``}. ${r ? `Auto-debited.` : `Wallet empty, so it is pending. Forever.`} Have a nice day.`) : n.hud.toast(`📸 e-Challan ₹${Xx} · ${e}${r ? `` : ` (pending)`}`, 3e3), this.persist();
    }
    async startGig(e) {
      let t = this.g;
      if (this.kit || t.story.current) return;
      let n = this.kit = new Sh(t);
      this.gig = e;
      let r = null;
      try {
        r = await n_[e].run(n, this);
      } catch (n) {
        n instanceof ih ? (this.streak = 0, t.hud.notify(n_[e].app, `${n_[e].brand} · gig lost`, n.message), t.hud.beat(e === `savari` || e === `zippy` ? `Ride lost` : `Order lost`, n.message, `bad`), audio23.play(`fail`, {
          vol: 0.5
        })) : n instanceof ah || console.error(n);
      } finally {
        n.end(), this.kit === n && (this.kit = null, this.gig = null), this.t.gigCool = 6, this.restoreObjective();
      }
      r && this.payout(e, r);
    }
    endGig() {
      this.kit?.end();
    }
    payout(e, t) {
      let n = this.g,
        r = n_[e],
        i = t.rating >= 4.5 ? Math.round(t.base * 0.2 / 5) * 5 + 5 : t.rating >= 3.5 ? 5 : 0,
        a = n.weather.rain > 0.3 ? Math.round(t.base * 0.25) : 0,
        o = (e === `savari` || e === `zippy`) && r_(n.weather.hour) ? Math.round(t.base * 0.2) : 0;
      this.streak++;
      let s = this.streak % 3 == 0 ? 25 * this.streak : 0,
        c = t.base + i + a + o + s;
      n.addMoney(c);
      let l = [`₹${t.base} fare`, i && `₹${i} tip`, a && `₹${a} rain bonus`, o && `₹${o} rush hour`, s && `₹${s} streak ×${this.streak}`, `${t.rating.toFixed(1)} rating`, t.note].filter(Boolean);
      n.hud.notify(r.app, `${r.brand} · +₹${c}`, l.join(` · `)), n.hud.beat(e === `savari` || e === `zippy` ? `Ride complete` : `Delivered`, `${t.rating.toFixed(1)} rating${i ? ` · ₹${i} tip` : ``}${s ? ` · streak ×${this.streak}` : ``}`, `good`, c), this.save.gigs++, hud2.add(`gigs`), this.save.earned += c, hud2.add(`earned`, c), this.save.best = Math.max(this.save.best, this.streak), this.persist();
    }
    autoSavari(e) {
      let t = this.g,
        n = t.ride;
      !n || n.model.kind !== `auto` || this.kit || t.story.current || !this.savariOnline ? this.t.gigCool = Math.max(this.t.gigCool, 4) : (this.t.gigCool -= e) <= 0 && Math.abs(n.speed) > 2 && this.startGig(`savari`);
    }
    restoreObjective() {
      let e = this.g.story;
      if (e.current) return;
      let t = vg[e.save.next];
      this.g.hud.setObjective(t ? `Next: <b>${t.title}</b> — ${t.hint}` : `Chapter 1 complete. Koramangala is yours to explore.`);
    }
    gigRows() {
      let e = this.g,
        t = e.ride?.model.kind === `auto`,
        n = qg(e.ride),
        r = !e.story.current,
        i = (e, t, n, i = !1) => ({
          key: e,
          title: n_[t].brand,
          sub: n,
          color: n_[t].color,
          off: i || !r || !!this.kit,
          run: () => this.startGig(t)
        }),
        a = [i(`1`, `ootago`, `${n_.ootago.blurb}${this.streak ? ` · streak ${this.streak}` : ``}`), i(`2`, `tenminit`, n_.tenminit.blurb), {
          ...i(`3`, `savari`, t ? this.savariOnline ? `Online: passengers wave you down. Tap to go offline` : `Offline. Tap to go online` : `Get an auto first · auto stand marked on map`),
          off: !r || !!this.kit && this.gig !== `savari`,
          run: () => {
            t ? (this.savariOnline = !this.savariOnline, this.savariOnline || this.endGig(), e.hud.beat(`Nimma Savari ${this.savariOnline ? `online` : `offline`}`, this.savariOnline ? `Drive around: passengers will wave you down` : ``, `info`)) : this.markFor(`autoStand`, `Auto stand`);
          }
        }, i(`4`, `zippy`, n ? n_.zippy.blurb : `Get on a bike or scooter first`, !n)];
      return this.kit && a.push({
        key: `5`,
        title: this.jobs.job ? `End ${this.jobs.name}` : `Cancel current gig`,
        sub: this.jobs.job ? `Level ${this.jobs.level} · T in the vehicle too` : `${n_[this.gig].brand} · streak resets`,
        color: `#ff4b55`,
        off: !1,
        run: () => {
          this.streak = 0, this.endGig();
        }
      }), r || a.forEach(e => e.sub = `Busy with a mission. Gigs after.`), a;
    }
    markPlace(e, t) {
      this.markFor(e, t);
    }
    markFor(e, t) {
      let n = map10[e];
      this.g.hud.setWaypoint(n.x, n.z, t);
    }
    snapTarget(e = !1) {
      let t = this.g.r.camera,
        n = t.position,
        r = null,
        i = 1 / 0;
      for (let a of this.snaps) {
        if (e && (a.kind === `wall` ? this.save.walls.includes(a.id) : this.save.signs.includes(a.id))) continue;
        let o = a.mesh.position,
          s = n.distanceTo(o);
        if (s > (a.kind === `wall` ? 34 : 24) || !npc25(this.g, o.x, o.z, 0) || new N().subVectors(n, o).setY(0).normalize().dot(a.wall.normal) < 0.3) continue;
        let c = o.clone().project(t);
        if (Math.abs(c.x) > 0.7 || Math.abs(c.y) > 0.8 || c.z > 1) continue;
        let l = new N().subVectors(o, n).normalize();
        if (this.g.phys.rayStatic(n, l, s) < s - 0.8) continue;
        let u = Math.hypot(c.x, c.y) + s / 60;
        u < i && (i = u, r = a);
      }
      return r;
    }
    snap() {
      let e = this.snapTarget();
      if (Do(), hud2.add(`photos`), audio23.play(`camera`), !e) this.g.hud.toast(`Nice photo. No mural or odd signboard in frame, though.`);else if (e.kind === `wall`) {
        if (this.save.walls.includes(e.id)) return this.g.hud.toast(`"${e.title}" is already in your gallery.`);
        this.collect(`walls`, e.id, `Namma Walls`, e.title, `Mural photographed. Reelu-ready.`);
      } else {
        if (this.save.signs.includes(e.id)) return this.g.hud.toast(`Already got this signboard.`);
        this.collect(`signs`, e.id, `Signboard Hunt`, e.title, menus6[e.id][1]);
      }
    }
    collect(e, t, n, r, i, a = ``) {
      let o = this.save[e];
      o.push(t);
      let s = {
        walls: menus11.length,
        signs: menus6.length,
        stamps: menus21.filter(e => e.stamp).length,
        cards: menus3.length
      }[e];
      Oo(`${n} · ${o.length}/${s}`, r, i, a, 3800, e === `cards` ? Bb(t) : null), audio23.play(`pickup`);
      let c = {
        walls: 250,
        signs: 150,
        stamps: 200,
        cards: 100
      }[e];
      if (o.length === s || e !== `stamps` && o.length % 5 == 0) {
        let e = o.length === s ? c * 3 : c;
        setTimeout(() => {
          this.g.addMoney(e), this.g.hud.toast(`${n} milestone · +₹${e}${o.length === s ? ` · full set, sakkath!` : ``}`, 4e3);
        }, 1500);
      }
      this.persist();
    }
    learn(e, t = ``) {
      if (this.save.cards.includes(e)) return !1;
      let [n, r, i] = menus3[e];
      return this.save.last = e, this.collect(`cards`, e, `Swalpa Kannada`, n, `${i}${t ? ` · learned from a ${t.toLowerCase()}` : ``}`, r), !0;
    }
    learnChance(e, t = ``) {
      let n = menus3.map((e, t) => t).filter(e => !this.save.cards.includes(e));
      n.length && Math.random() < e && this.learn(G(n), t);
    }
    score() {
      let e = this.save,
        t = e.walls.length + e.signs.length + e.stamps.length + e.cards.length,
        n = menus11.length + menus6.length + 3 + menus3.length;
      return `Local score ${Math.round(t / n * 100)}% · ${e.walls.length} walls · ${e.cards.length} Kannada cards · ${e.gigs} gigs`;
    }
    persist() {
      if (!menus17()) {
        try {
          localStorage.setItem(qx, JSON.stringify(this.save));
        } catch {}
        this.g.story.persist();
      }
    }
  },
  vector10 = new N(),
  tS = null,
  nS = !1;
function rS() {
  tS = document.createElement(`div`), tS.className = `nu-wayout`, tS.innerHTML = `<i></i><span></span>`;
  let e = document.createElement(`style`);
  e.textContent = `.nu-wayout{position:fixed;left:0;top:0;z-index:5;pointer-events:none;display:flex;align-items:center;gap:6px;
    font:600 13px/1 'Inter Tight',system-ui,sans-serif;color:#eafff4;text-shadow:0 1px 3px #000c;opacity:0;transition:opacity .4s;will-change:transform}
  .nu-wayout.on{opacity:.92}
  .nu-wayout i{width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-bottom:14px solid #3fdc8a;filter:drop-shadow(0 1px 2px #000a)}
  .nu-wayout span{background:#0b2a1ccc;border:1px solid #3fdc8a88;border-radius:4px;padding:4px 7px;white-space:nowrap}`, document.head.append(e), document.getElementById(`ui`)?.append(tS) ?? document.body.append(tS);
}
function iS(e, t, n = `Way out`) {
  if (!t) {
    nS && tS && (tS.classList.remove(`on`), nS = !1);
    return;
  }
  tS || rS();
  let r = tS;
  nS ||= (r.classList.add(`on`), !0);
  let i = r.lastElementChild;
  i.textContent !== n && (i.textContent = n);
  let a = innerWidth,
    o = innerHeight;
  vector10.copy(t).project(e);
  let s = vector10.z > 1,
    c = vector10.x,
    l = vector10.y;
  s && (c = -c, l = -l);
  let u = 0.1,
    d = Math.hypot(c / 0.72, (l - u) / 0.5),
    f = !s && d < 1;
  if (!f) {
    let e = 1 / Math.max(d, 0.001);
    c *= e, l = u + (l - u) * e;
  }
  let p = (c * 0.5 + 0.5) * a,
    m = (-l * 0.5 + 0.5) * o,
    h = f ? Math.PI : Math.atan2(c, l);
  r.style.transform = `translate(${(p - 40).toFixed(0)}px, ${(m - 12).toFixed(0)}px)`, r.firstElementChild.style.transform = `rotate(${h.toFixed(2)}rad)`;
}
var aS = 12,
  oS = 42,
  sS = 80,
  cS = 0.15,
  lS = new Set([`oho`, `karadi`, `samaja`]),
  vehicle33 = vehicle3(vehicle5.STATIC, 65535),
  dS = null;
function fS() {
  if (dS) return dS;
  let e = new M({
    vertexColors: !0,
    roughness: 0.92,
    metalness: 0,
    side: 2
  });
  return e.onBeforeCompile = e => {
    e.uniforms.uClCam = library17.cam, e.uniforms.uClHead = library17.head, e.vertexShader = e.vertexShader.replace(`#include <common>`, `#include <common>
varying vec3 vClW;`).replace(`#include <begin_vertex>`, `#include <begin_vertex>
vClW = (modelMatrix * vec4(transformed, 1.0)).xyz;`), e.fragmentShader = e.fragmentShader.replace(`#include <common>`, `#include <common>
uniform vec3 uClCam, uClHead;
varying vec3 vClW;`).replace(`#include <clipping_planes_fragment>`, `#include <clipping_planes_fragment>
        vec3 cab = uClHead - uClCam, crel = vClW - uClCam;
        float cL = max(length(cab), 0.01), cal = dot(crel, cab) / cL, cperp = length(crel - cab * (cal / cL));
        float cf = (1.0 - smoothstep(0.3, 0.6, cperp)) * smoothstep(0.0, 0.2, cal) * (1.0 - smoothstep(cL - 0.4, cL, cal));
        cf = max(cf, 1.0 - smoothstep(0.7, 1.2, length(crel)));
        if (cf > fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;`);
  }, e.customProgramCacheKey = () => `interior-cloth`, dS = e;
}
function pS(e) {
  let n = new M({
    vertexColors: !0,
    roughness: 0.88,
    metalness: 0,
    envMap: e,
    envMapIntensity: 0.12
  });
  return n.onBeforeCompile = e => {
    e.fragmentShader = e.fragmentShader.replace(`#include <lights_physical_fragment>`, t.lights_physical_fragment.replace(`nuLook.wet.x > 0.001`, `false`));
  }, n.customProgramCacheKey = () => `interior-matte`, n;
}
function mS(e, t, n) {
  let r = Math.cos(e.ry),
    i = Math.sin(e.ry);
  return {
    x: e.x + t * r + n * i,
    z: e.z - t * i + n * r
  };
}
var hS = class {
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
    fill = new te(16769200, 0, 11, 1.5);
    wasIn = !1;
    outK = 0;
    outInst = null;
    constructor(e) {
      this.g = e, this.lms = map13.landmarks.flatMap(e => city11[e.kind] ? [{
        id: e.kind,
        lm: e,
        def: city11[e.kind]
      }] : []), e.tickers.add(e => {
        this.update(e);
      }), e.r.scene.add(this.fill), Object.assign(window, {
        __int: this
      });
    }
    mats() {
      let e = library16(this.g.r.renderer),
        t = this.extra;
      if (!t.size) {
        let n = e.env;
        t.set(`steel`, new M({
          vertexColors: !0,
          metalness: 0.9,
          roughness: 0.3,
          envMap: n,
          envMapIntensity: 1.2
        })), t.set(`tube`, new xe({
          vertexColors: !0,
          toneMapped: !1,
          color: new O(2.4, 2.4, 2.5)
        })), t.set(`fanBlade`, new M({
          color: 6965808,
          roughness: 0.7
        })), t.set(`fanHub`, new M({
          color: 13617592,
          roughness: 0.6,
          metalness: 0.2
        })), t.set(`daylight`, new xe({
          vertexColors: !0,
          toneMapped: !1
        })), t.set(`neon`, new xe({
          vertexColors: !0,
          toneMapped: !1,
          color: new O(2.2, 2.2, 2.2)
        })), t.set(`cloth`, fS()), t.set(`matte`, pS(n));
      }
      let n = {
        ...e
      };
      for (let [e, r] of t) n[e] = r;
      return n;
    }
    build(e, t, n) {
      let r = performance.now(),
        i = this.g,
        a = new city2(t, e.length * 31 + 7),
        o = [];
      a.near = (e, n, r, a = 0) => {
        let s = mS(t, e, n),
          c = r * r,
          l = cS + a,
          u = e => Math.abs(e.y - l) < 2.3 && (e.x - s.x) ** 2 + (e.z - s.z) ** 2 < c;
        if (!i.ride && u(i.playerPos)) return !0;
        for (let e of i.npcs) if (!o.includes(e) && !e.dog && u(e.position)) return !0;
        return !1;
      };
      let s = this.mats();
      city2.mats = s;
      let c = batch.splitDetail;
      batch.splitDetail = !1;
      try {
        n.build(a, i);
      } finally {
        batch.splitDetail = c;
      }
      let l = {
        ...s
      };
      a.decor && (l.decor = new M({
        map: a.decor.tex,
        emissiveMap: a.decor.tex,
        emissive: 16777215,
        emissiveIntensity: 0.55,
        roughness: 0.8
      }), a.dispose.push(() => {
        a.decor.tex.dispose(), l.decor.dispose();
      }));
      let u = a.b.toObject(`interior ` + e, l, !1, library5);
      for (let e of u.children) e.castShadow = !1, e.receiveShadow = !1;
      for (let e of a.live) u.add(e);
      for (let e of a.instances()) u.add(e);
      u.position.set(t.x, cS, t.z), u.rotation.y = t.ry, i.r.scene.add(u);
      let d = a.cols.map(e => this.collider(t, e)),
        f = [],
        p = a.npcs.map(e => {
          let n = mS(t, e.x, e.z),
            r = typeof e.spec == `function` ? e.spec() : e.spec,
            a = new npc16(i, r, new N(n.x, cS + (e.y ?? 0), n.z), t.ry + e.ry, {
              ambient: !1
            });
          return e.name && (a.name = e.name, a.staff = !e.cast), a.idle(e.anim ?? `idle`), (e.anim === `chair` || e.anim === `sittalk` || e.anim === `sitread` || e.anim === `sittext`) && a.sit(0.45), e.path?.length && f.push({
            n: a,
            pts: e.path.map(([e, n]) => mS(t, e, n)),
            k: 0,
            wait: 1 + Math.random() * 4,
            going: !1,
            anim: e.anim ?? `idle`
          }), a;
        });
      o = p, f.length && a.tick.push(e => {
        for (let t of f) {
          if (t.going || (t.wait -= e) > 0 || t.n.disposed) continue;
          t.going = !0, t.k = (t.k + 1) % t.pts.length;
          let n = t.pts[t.k];
          t.n.goTo(n.x, n.z, 1.05 + Math.random() * 0.25).then(() => {
            t.going = !1, t.wait = 2.5 + Math.random() * 6, t.n.disposed || t.n.idle(t.anim);
          });
        }
      });
      let m = a.actions.map(e => {
          let n = mS(t, e.x, e.z);
          if (e.level === void 0) return {
            x: n.x,
            z: n.z,
            r: e.r,
            hint: e.hint,
            act: e.act
          };
          let r = cS + e.level;
          return {
            get x() {
              return Math.abs(i.playerPos.y - r) < 1.4 ? n.x : 1e9;
            },
            z: n.z,
            r: e.r,
            hint: e.hint,
            act: e.act
          };
        }),
        h = window.__act;
      return h && h.extra.push(...m), console.log(`[interior] ${e}: ${Math.round(a.b.tris_count() / 1e3)}k tris, ${u.children.length} meshes, ${d.length} colliders, ${p.length} people, ${Math.round(performance.now() - r)} ms`), {
        lm: t,
        def: n,
        room: a,
        group: u,
        cols: d,
        npcs: p,
        actions: m,
        t: 0
      };
    }
    collider(e, t) {
      let n = mS(e, t.x, t.z),
        r = t.h / 2,
        i = (t.y0 ?? 0) + cS,
        a = e.ry + (t.ry ?? 0),
        o = new k().setFromAxisAngle(new N(0, 1, 0), a).multiply(new k().setFromAxisAngle(new N(1, 0, 0), t.rx ?? 0));
      return this.g.phys.world.createCollider(vehicle4.ColliderDesc.cuboid(t.w / 2, r, t.d / 2).setTranslation(n.x, i + r, n.z).setRotation({
        x: o.x,
        y: o.y,
        z: o.z,
        w: o.w
      }).setFriction(0.6).setCollisionGroups(vehicle33));
    }
    drop(e) {
      let t = this.live.get(e);
      if (!t) return;
      let n = this.g;
      for (let e of t.cols) n.phys.world.removeCollider(e, !1);
      for (let e of t.npcs) e.dispose();
      let r = window.__act;
      r && (r.extra = r.extra.filter(e => !t.actions.includes(e))), n.r.scene.remove(t.group), t.group.traverse(e => {
        let t = e;
        t.isMesh && t.geometry.userData.own !== !1 && t.geometry.dispose();
      });
      for (let e of t.room.dispose) e();
      this.outInst === t && (this.outInst = null), this.live.delete(e), console.log(`[interior] ${e} dropped`);
    }
    tp(e, t, n, r = Math.PI) {
      let i = this.lms.find(t => t.id === e);
      if (!i) return;
      let a = mS(i.lm, t, n);
      this.g.ride && this.g.exitVehicle(), this.g.player.teleport(new N(a.x, cS, a.z), i.lm.ry + r), this.g.cam.yaw = i.lm.ry + r + Math.PI, this.g.cam.snap();
    }
    spawnAt(e) {
      let t = this.lms.find(t => t.id === e),
        n = t?.def.spawn;
      if (!t || !n) return null;
      this.force(e);
      let r = mS(t.lm, n.x, n.z);
      return {
        x: r.x,
        z: r.z,
        ry: t.lm.ry + n.face
      };
    }
    where(e) {
      for (let t of this.live.values()) {
        let n = Math.cos(t.lm.ry),
          r = Math.sin(t.lm.ry),
          i = e.x - t.lm.x,
          a = e.z - t.lm.z,
          o = i * n - a * r,
          s = i * r + a * n,
          c = t.room.inside;
        if (o > c.x0 && o < c.x1 && s > c.z0 && s < c.z1 && (c.y1 === void 0 || e.y - cS < c.y1)) return {
          inst: t,
          lx: o,
          lz: s
        };
      }
      return null;
    }
    entry(e, t, n) {
      let r = 1 / 0;
      for (let i of this.live.values()) {
        let a = Math.cos(i.lm.ry),
          o = Math.sin(i.lm.ry),
          s = i.room.inside,
          c = (e.x - i.lm.x) * a - (e.z - i.lm.z) * o,
          l = (e.x - i.lm.x) * o + (e.z - i.lm.z) * a;
        if (c > s.x0 && c < s.x1 && l > s.z0 && l < s.z1) continue;
        let u = t.x * a - t.z * o,
          d = t.x * o + t.z * a,
          f = 0,
          p = n,
          m = !1;
        for (let [e, t, n, r] of [[c, u, s.x0, s.x1], [l, d, s.z0, s.z1]]) {
          if (Math.abs(t) < 1e-6) {
            (e < n || e > r) && (m = !0);
            continue;
          }
          let i = (n - e) / t,
            a = (r - e) / t;
          f = Math.max(f, Math.min(i, a)), p = Math.min(p, Math.max(i, a));
        }
        m || f >= p || e.y + t.y * f - cS > (s.y1 ?? 3.5) || (r = Math.min(r, f));
      }
      return r;
    }
    snap() {
      this.scan = 0;
    }
    force(e) {
      let t = this.lms.find(t => t.id === e);
      t && !this.live.has(e) && this.live.set(e, this.build(e, t.lm, t.def));
    }
    has(e) {
      return this.live.has(e);
    }
    warm(e) {
      let t = e.group,
        n = () => {
          t.visible = !0;
        };
      t.visible = !1;
      let r = this.g.r,
        i = r.renderer.getRenderTarget();
      r.adoptScene?.(), r.renderer.setRenderTarget(r.composer.renderTarget1);
      try {
        r.renderer.compileAsync(t, r.camera, r.scene).then(n, n);
      } catch {
        n();
      }
      r.renderer.setRenderTarget(i), setTimeout(n, 1500);
    }
    resident(e, t) {
      return this.force(e), this.live.get(e)?.npcs.find(e => e.name === t && !e.disposed) ?? null;
    }
    people(e) {
      return this.force(e), this.live.get(e)?.npcs.filter(e => !e.disposed) ?? [];
    }
    get current() {
      return this.cur?.lm.kind ?? null;
    }
    inT = 0;
    wo = new N();
    guide(e, t) {
      let n = this.g;
      if (this.inT = e && !n.locked && !n.camShot ? this.inT + t : 0, this.inT < 5 || !e) {
        iS(n.r.camera, null);
        return;
      }
      let r = e.inst.room,
        i = n.playerPos.y - cS,
        a = 0,
        o = 0,
        s = 0,
        c = `Way out`,
        l = 1 / 0;
      if (i > 1.6 && r.stairHeads.length) {
        for (let t of r.stairHeads) {
          let n = Math.hypot(t.x - e.lx, t.z - e.lz) + Math.abs(t.level - i) * 3;
          n < l && (l = n, a = t.x, o = t.z, s = t.level);
        }
        if (c = `Stairs down`, Math.hypot(a - e.lx, o - e.lz) < 1.2) {
          iS(n.r.camera, null);
          return;
        }
      } else {
        for (let t of r.doors) {
          if (t.level > 0.5 || t.kind === `locked` || t.kind === `action` || t.w < 0.75) continue;
          let n = Math.sin(t.ry) * 1.6,
            i = Math.cos(t.ry) * 1.6,
            s = r.inside,
            c = (e, t) => e < s.x0 || e > s.x1 || t < s.z0 || t > s.z1;
          if (!c(t.x + n, t.z + i) && !c(t.x - n, t.z - i)) continue;
          let u = Math.hypot(t.x - e.lx, t.z - e.lz);
          u < l && (l = u, a = t.x, o = t.z);
        }
        if (l === 1 / 0 || l < 1.4) {
          iS(n.r.camera, null);
          return;
        }
      }
      let u = mS(e.inst.lm, a, o);
      iS(n.r.camera, this.wo.set(u.x, cS + s + 1.9, u.z), c);
    }
    setClock(e) {
      this.g.q.has(`hour`) || this.g.weather.setClock(e);
    }
    update(e) {
      let t = this.g;
      this.t += e;
      let n = t.playerPos;
      if ((this.scan -= e) <= 0) {
        this.scan = 0.4;
        for (let e of this.lms) {
          let t = Math.hypot(e.lm.x - n.x, e.lm.z - n.z),
            r = this.live.has(e.id);
          if (!r && t < (e.def.buildR ?? oS)) {
            let n = this.build(e.id, e.lm, e.def);
            this.live.set(e.id, n), t > 15 && this.warm(n);
          } else r && t > (e.def.buildR ? e.def.buildR + 20 : sS) && this.drop(e.id);
        }
      }
      this.extra.get(`daylight`)?.color.setScalar(1.25 * (1 - 0.88 * t.r.lamps));
      for (let t of this.live.values()) for (let n of t.room.tick) n(e, this.t);
      let r = t.ride ? null : this.where(n);
      this.cur = r?.inst ?? null, this.guide(r, e);
      for (let e of this.live.values()) {
        let t = e === this.cur || !lS.has(e.lm.kind) ? 2 : +(e.lm.kind === `oho` && Math.hypot(e.lm.x - n.x, e.lm.z - n.z) < 26);
        e.shown !== t && (e.shown = t, e.npcs.forEach((e, n) => {
          e.rig.root.visible = t === 2 || t === 1 && n % 2 == 0;
        }));
      }
      let i = +!!r;
      if (!!r !== this.wasIn && (this.wasIn = !!r, audio23.indoor(this.wasIn), this.ambT = 0), r && (this.ambT -= e) <= 0) {
        this.ambT = 10;
        let e = r.inst.room.ambience;
        e && audio23.play(e.name);
      }
      Math.abs(this.k - i) > 0.001 && (this.k += Math.sign(i - this.k) * Math.min(Math.abs(i - this.k), e * 2.2), t.r.indoor(this.k));
      let a = this.cur?.def,
        o = Math.max(0, 1 - t.r.lamps);
      this.cur && (t.r.indoorSunCut = a?.sunCut ?? 0.85);
      let s = null,
        c = 28;
      if (!r) for (let e of this.live.values()) {
        let t = e.room.inside,
          r = Math.cos(e.lm.ry),
          i = Math.sin(e.lm.ry),
          a = (t.x0 + t.x1) / 2,
          o = (t.z0 + t.z1) / 2,
          l = Math.hypot(e.lm.x + a * r + o * i - n.x, e.lm.z - a * i + o * r - n.z);
        l < c && (c = l, s = e);
      }
      s && (this.outInst = s), this.outK += ((s ? t.r.lamps * Math.min(1, (28 - c) / 8) : 0) - this.outK) * Math.min(1, e * 2);
      let l = (s ?? this.outInst)?.def,
        u = this.k * (a?.fill ?? 1) * (1 + (a?.dayFill ?? 0) * o + (n.y > 3 ? a?.upFill ?? 0 : 0)),
        d = this.outK * 0.85 * (l?.glow ?? l?.fill ?? 1);
      if (u * 5.2 >= d ? (this.fill.decay = 0, this.fill.intensity = aS * u / 5.2) : (this.fill.decay = 1.5, this.fill.intensity = aS * d), this.fill.color.setHex((this.k > 0.5 ? a : l)?.tint ?? 16769200), this.outInst && this.k < 0.99) {
        let e = this.outInst,
          t = e.room.inside,
          n = Math.cos(e.lm.ry),
          r = Math.sin(e.lm.ry),
          i = (t.x0 + t.x1) / 2,
          a = (t.z0 + t.z1) / 2 + 0.4;
        this.fill.position.set(e.lm.x + i * n + a * r, 2.15, e.lm.z - i * r + a * n);
      }
      if (r) {
        let e = r.inst.room.inside,
          t = Math.cos(r.inst.lm.ry),
          i = Math.sin(r.inst.lm.ry),
          a = (e.x0 + e.x1) / 2 * 0.4 + r.lx * 0.6,
          o = (e.z0 + e.z1) / 2 * 0.4 + r.lz * 0.6,
          s = this.k,
          c = r.inst.lm.x + a * t + o * i,
          l = r.inst.lm.z - a * i + o * t,
          u = r.inst.def.fillH ?? 2.1;
        this.outInst && s < 0.99 ? this.fill.position.lerp(new N(c, n.y + u, l), s) : this.fill.position.set(c, n.y + u, l);
      }
      let f = t.cam,
        p = this.cam;
      if (r && !p.on && (p.on = !0, p.dist = f.dist, p.height = f.height), p.on) {
        if (t.ride) p.on = !1;else {
          let t = r ? Math.min(p.dist, r.inst.def.camDist ?? 2.6) : p.dist,
            n = r ? Math.min(p.height, 1.45) : p.height;
          f.dist += (t - f.dist) * Math.min(1, e * 3), f.height += (n - f.height) * Math.min(1, e * 3);
          let i = r?.inst.def.camPitch;
          i && f.pitch < i && (f.pitch += (i - f.pitch) * Math.min(1, e * 2.5)), !r && Math.abs(f.dist - p.dist) < 0.02 && (f.dist = p.dist, f.height = p.height, p.on = !1);
        }
      }
    }
  },
  textContent6 = `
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
`,
  _S = `nu.wpnkeys.v1`,
  vS = () => {
    try {
      return Number(localStorage.getItem(_S)) || 0;
    } catch {
      return 0;
    }
  },
  yS = (e, t = ``, n = ``) => {
    let r = document.createElement(e);
    return t && (r.className = t), n && (r.innerHTML = n), r;
  },
  bS = e => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}"/></svg>`,
  xS = class {
    root = yS(`div`, `nu`);
    slot = yS(`div`, `nu-wpn nu-glass`);
    arm = yS(`div`, `nu-arm nu-glass`);
    wheel = yS(`div`, `nu-wheel`);
    hub;
    items = [];
    hover = null;
    ring;
    cx = 0;
    cy = 0;
    open = !1;
    onPick = () => {};
    constructor(e) {
      let t = document.createElement(`style`);
      t.textContent = textContent6, document.head.append(t), this.slot.hidden = !0, this.arm.hidden = !0, this.wheel.hidden = !0, this.wheel.innerHTML = `<div class="ring"><div class="hub nu-glass"></div></div><div class="tip"></div>`, this.ring = this.wheel.querySelector(`.ring`), this.hub = this.wheel.querySelector(`.hub`), this.root.append(this.slot, this.arm, this.wheel), e.append(this.root), addEventListener(`mousemove`, e => {
        if (this.open) {
          if (e.stopImmediatePropagation(), document.pointerLockElement) {
            this.cx += e.movementX, this.cy += e.movementY;
            let t = Math.hypot(this.cx, this.cy);
            t > 160 && (this.cx *= 160 / t, this.cy *= 160 / t);
          } else this.cx = e.clientX - innerWidth / 2, this.cy = e.clientY - innerHeight / 2;
          this.aim();
        }
      }, !0), addEventListener(`nu:wheelpad`, e => {
        if (!this.open || !this.items.length) return;
        let {
          x: t,
          y: n,
          step: r
        } = e.detail;
        if (r) {
          let e = Math.max(0, this.items.findIndex(e => e.id === this.hover));
          this.setHover(this.items[(e + r + this.items.length) % this.items.length].id);
        } else Math.hypot(t, n) > 0.45 && (this.cx = t * 100, this.cy = n * 100, this.aim());
      }), addEventListener(`nu:device`, () => {
        this.lastSlot && this.setSlot(...this.lastSlot);
      }), addEventListener(`keydown`, e => {
        if (!this.open || !/^Arrow(Left|Right|Up|Down)$/.test(e.code) || !this.items.length) return;
        e.preventDefault(), e.stopImmediatePropagation();
        let t = e.code === `ArrowRight` || e.code === `ArrowDown` ? 1 : -1,
          n = this.items.findIndex(e => e.id === this.hover);
        this.setHover(this.items[(n + t + this.items.length) % this.items.length].id);
      }, !0);
    }
    visible(e) {
      this.root.style.display = e ? `` : `none`;
    }
    lastSlot = null;
    setSlot(e, t, n, r = !1) {
      this.lastSlot = [e, t, n];
      let i = npc8[e],
        a = input4() !== `kbm`;
      this.slot.innerHTML = `<span class="ic">${bS(npc4[e])}</span><b>${i.name}</b><small>${i.kn}</small>${t === null ? `` : `<span class="n">${t}</span>`}${n === null ? `` : `<span class="bar${n < 0.3 ? ` low` : ``}" style="--v:${n}"><i></i></span>`}<span class="keys"><span>${a ? hud20(input3) : `<kbd>Tab</kbd>`} Weapons</span>${e === `fists` ? `` : `<span>${a ? hud20(15) : `<kbd>G</kbd>`} Drop</span>`}</span>`, this.slot.classList.toggle(`nokeys`, vS() >= 3), this.slot.hidden = !1, r && (this.slot.classList.remove(`pop`), this.slot.offsetWidth, this.slot.classList.add(`pop`));
    }
    hideSlot(e) {
      this.slot.hidden = e;
    }
    onArmour = () => {};
    setArmour(e) {
      this.arm.hidden = !0, this.onArmour(e);
    }
    openWheel(e, t) {
      try {
        localStorage.setItem(_S, String(vS() + 1));
      } catch {}
      this.cx = this.cy = 0, this.hover = null, this.ring.querySelectorAll(`.it`).forEach(e => e.remove()), this.items = [];
      let n = npc18.filter(t => e.some(e => e.id === t));
      n.forEach((r, i) => {
        let a = i / n.length * Math.PI * 2 - Math.PI / 2,
          o = e.find(e => e.id === r).n,
          s = yS(`button`, `it` + (r === t ? ` cur on` : ``), bS(npc4[r]) + (o === null ? `` : `<i>${o}</i>`));
        s.style.translate = `${Math.cos(a) * 11.2}em ${Math.sin(a) * 11.2}em`, s.addEventListener(`click`, () => {
          this.onPick(r);
        }), s.addEventListener(`mouseenter`, () => {
          document.pointerLockElement || this.setHover(r);
        }), this.ring.append(s), this.items.push({
          id: r,
          el: s,
          a
        });
      }), this.setHover(t), this.wheel.querySelector(`.tip`).innerHTML = input4() === `kbm` ? `Move the mouse or press <kbd>←</kbd> <kbd>→</kbd> to choose, release <kbd>Tab</kbd> to equip` : `Tilt a stick or press ${hud20(4)} ${hud20(5)} to choose, let go of ${hud20(input3)} to equip`, this.open = !0, this.wheel.hidden = !1;
    }
    closeWheel() {
      return this.open = !1, this.wheel.hidden = !0, this.hover;
    }
    aim() {
      if (Math.hypot(this.cx, this.cy) < 28 || !this.items.length) return;
      let e = Math.atan2(this.cy, this.cx),
        t = this.items[0],
        n = 9;
      for (let r of this.items) {
        let i = Math.abs(Math.atan2(Math.sin(e - r.a), Math.cos(e - r.a)));
        i < n && (n = i, t = r);
      }
      this.setHover(t.id);
    }
    setHover(e) {
      this.hover = e;
      for (let t of this.items) t.el.classList.toggle(`on`, t.id === e);
      let t = npc8[e],
        n = this.items.find(t => t.id === e)?.el.querySelector(`i`)?.textContent;
      this.hub.innerHTML = `<b>${t.name}</b><small>${t.kn}</small><p>${t.blurb}</p>${n ? `<em>${t.kind === `melee` ? n + ` hits left` : n + ` left`}</em>` : ``}`;
    }
  },
  SS = [{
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
  }],
  CS = 24,
  wS = new Set([`plasticChair`, `steelChair`, `plank`, `broom`, `umbrella`, `brick`, `stone`, `coconut`, `chappal`, `balloon`, `sutli`]),
  TS = new N(),
  ES = class {
    g;
    take;
    full;
    items = [];
    ringGeo = new Ce(0.3, 0.42, 20).rotateX(-Math.PI / 2);
    ringMat = new xe({
      color: 16761405,
      transparent: !0,
      opacity: 0.55,
      depthWrite: !1,
      toneMapped: !1
    });
    t = 0;
    constructor(e, t, n) {
      this.g = e, this.take = t, this.full = n, this.place();
    }
    fitted = !1;
    fit() {
      this.fitted = !0;
      for (let e of [...this.items]) {
        if (e.back !== 150 || !query15(e.pos.x, e.pos.z, 0.3) && !query17(e.pos.x, e.pos.z, 0.25)) continue;
        let t = !1;
        for (let n = 0.5; n <= 2 && !t; n += 0.5) for (let r = 0; r < 8 && !t; r++) {
          let i = e.pos.x + Math.cos(r * 0.785) * n,
            a = e.pos.z + Math.sin(r * 0.785) * n,
            o = this.g.phys.groundY(i, 4, a);
          query15(i, a, 0.45) || query17(i, a, 0.35) || !Number.isFinite(o) || o < -0.05 || o > 0.35 || (e.pos.set(i, o, a), e.glow.position.set(i, o + 0.03, a), this.setSolid(e, !1), this.setSolid(e, !0), t = !0);
        }
        t || this.remove(e);
      }
    }
    spot(e, t, n, r) {
      let i = this.g.phys;
      for (let a = 0; a < 14; a++) {
        let o = (n + a) * 2.399 + 0.6,
          s = r * (0.7 + a * 0.37 % 0.6),
          c = e + Math.cos(o) * s,
          l = t + Math.sin(o) * s,
          u = i.groundY(c, 4, l);
        if (!Number.isFinite(u) || u < -0.05 || u > 0.35) continue;
        let d = !0;
        for (let e = 0; e < 4 && d; e++) {
          let t = {
            x: Math.cos(e * 1.571),
            y: 0,
            z: Math.sin(e * 1.571)
          };
          i.rayStatic({
            x: c,
            y: u + 0.5,
            z: l
          }, t, 0.5) < 0.45 && (d = !1);
        }
        if (d) return new N(c, u, l);
      }
      return null;
    }
    place() {
      for (let e of SS) {
        let t = map10[e.at];
        if (!t) continue;
        let n = this.spot(t.x, t.z, e.i ?? 0, e.r ?? 3);
        n && this.add(e.id, n, e.n, !0);
      }
      (map13.ROADWORKS ?? []).slice(0, 8).forEach((e, t) => {
        let n = t % 2 ? 1 : -1,
          r = Math.cos(e.ry) * (e.w / 2 + 1.6) * n,
          i = -Math.sin(e.ry) * (e.w / 2 + 1.6) * n,
          a = this.spot(e.x + r, e.z + i, t, 2.4);
        if (!a) return;
        this.add(t % 3 == 0 ? `plank` : `brick`, a, t % 3 == 0 ? void 0 : 4, !0);
        let o = this.spot(e.x - r, e.z - i, t + 3, 2.4);
        o && this.add(`stone`, o, 5, !0);
      });
    }
    add(e, t, n, r = !1) {
      let i = npc8[e],
        a = this.items.filter(e => e.back === 1 / 0);
      !r && a.length >= CS && this.remove(a[0]);
      let o = new we(),
        s = npc7(e),
        c = e === `plasticChair` || e === `steelChair`,
        l = !c && (i.kind === `melee` || i.kind === `ranged` || e === `chappal`);
      l && (s.rotation.x = Math.PI / 2), e === `chappal` ? s.scale.setScalar(1.2) : !l && !c && s.scale.setScalar(e === `sutli` || e === `balloon` ? 1.9 : 1.2), o.add(s), o.updateMatrixWorld(!0);
      let u = new b().setFromObject(s);
      s.position.y -= u.min.y, o.rotation.y = Math.random() * Math.PI * 2, o.traverse(e => {
        e.frustumCulled = !0;
      });
      let d = new A(this.ringGeo, this.ringMat);
      d.renderOrder = 2, this.g.r.scene.add(o, d);
      let f = {
        id: e,
        n: n ?? (i.kind === `melee` ? i.dur ?? 1 : i.ammo ?? 1),
        pos: t.clone(),
        obj: o,
        glow: d,
        back: r ? 150 : 1 / 0,
        taken: !1,
        seed: Math.random() * 6,
        lock: r ? 0 : 1.5
      };
      return d.position.set(t.x, t.y + 0.03, t.z), c && (f.col = this.solid(t)), this.items.push(f), this.pose(f, 0), f;
    }
    solid(e) {
      return this.g.phys.world.createCollider(vehicle4.ColliderDesc.cuboid(0.24, 0.42, 0.24).setTranslation(e.x, e.y + 0.42, e.z).setFriction(0).setCollisionGroups(vehicle3(vehicle5.PROP, vehicle5.PLAYER | vehicle5.PED)));
    }
    setSolid(e, t) {
      e.col !== void 0 && (!t && e.col ? (this.g.phys.world.removeCollider(e.col, !1), e.col = null) : t && !e.col && (e.col = this.solid(e.pos)));
    }
    remove(e) {
      this.setSolid(e, !1), e.obj.removeFromParent(), e.glow.removeFromParent(), this.items.splice(this.items.indexOf(e), 1);
    }
    pose(e, t) {
      e.obj.position.set(e.pos.x, e.pos.y + 0.005, e.pos.z);
      let n = (e.pos.x - this.g.playerPos.x) ** 2 + (e.pos.z - this.g.playerPos.z) ** 2;
      e.glow.visible = n < 64 && !this.g.locked && !this.g.camShot, e.glow.visible && e.glow.scale.setScalar(1 + Math.sin(t * 3 + e.seed) * 0.08);
    }
    action() {
      let e = this.g.playerPos,
        t = null,
        n = 2.25;
      for (let r of this.items) {
        if (r.taken || r.lock > 0 || !wS.has(r.id) || Math.abs(e.y - r.pos.y) > 1.6) continue;
        let i = (r.pos.x - e.x) ** 2 + (r.pos.z - e.z) ** 2;
        i < n && (n = i, t = r);
      }
      if (!t || this.g.ride) return null;
      let r = t,
        i = npc8[r.id].name.toLowerCase(),
        a = this.full?.(r.id);
      return {
        x: r.pos.x,
        z: r.pos.z,
        r: 1.6,
        bias: 1,
        hint: a ? `${npc8[r.id].name}: can't carry any more` : `[E] Pick up ${i}`,
        act: () => {
          this.take(r.id, r.n) ? (audio23.play(`pickup`, {
            pos: TS.copy(r.pos),
            vol: 0.7
          }), r.back === 1 / 0 ? this.remove(r) : (r.taken = !0, r.obj.visible = r.glow.visible = !1, this.setSolid(r, !1))) : this.g.hud.toast(`You can't carry any more: ${i}`);
        }
      };
    }
    clear() {
      for (let e of [...this.items]) this.remove(e);
    }
    update(e) {
      this.t += e, !this.fitted && query3.ready && this.fit();
      let t = this.g.playerPos,
        n = !this.g.ride && this.g.player.downT <= 0 && this.g.health > 0;
      for (let r = this.items.length - 1; r >= 0; r--) {
        let i = this.items[r];
        if (i.taken) {
          if ((i.back -= e) <= 0) i.taken = !1, i.obj.visible = i.glow.visible = !0, this.setSolid(i, !0);else continue;
        }
        i.lock -= e;
        let a = i.pos.x - t.x,
          o = i.pos.z - t.z,
          s = a * a + o * o,
          c = s < 2025;
        i.obj.visible = c, i.glow.visible = !1, c && (this.pose(i, this.t), n && i.lock <= 0 && s < 1.5625 && Math.abs(t.y - i.pos.y) < 1.6 && !wS.has(i.id) && this.take(i.id, i.n) && (audio23.play(`pickup`, {
          pos: TS.copy(i.pos),
          vol: 0.7
        }), i.back === 1 / 0 ? this.remove(i) : (i.taken = !0, i.obj.visible = i.glow.visible = !1, this.setSolid(i, !1))));
      }
    }
  },
  DS = new Set([`batHit`, `stickHit`, `broomHit`, `woodHit`, `metalHit`, `plasticHit`, `chappal`, `coconut`, `brick`, `stone`, `cracker`, `balloon`, `spray`]),
  OS = e => !!e.name && !e.hostile && !e.staff,
  kS = (e, t, n = 1) => audio23.play(DS.has(e.sfx) ? e.sfx : e.fallback, {
    pos: t,
    vol: n
  }),
  AS = e => e,
  jS = e => Math.atan2(Math.sin(e), Math.cos(e)),
  MS = e => e[Math.random() * e.length | 0],
  NS = null;
function PS() {
  if (NS) return NS;
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return n.addColorStop(0, `rgba(255,255,255,1)`), n.addColorStop(0.3, `rgba(255,200,120,0.7)`), n.addColorStop(1, `rgba(255,120,30,0)`), t.fillStyle = n, t.fillRect(0, 0, 64, 64), NS = new w(e);
}
var vector11 = new N(),
  IS = new N(),
  vector12 = new N(),
  RS = class {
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
    dodgeDir = new be();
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
    aimAt = new N();
    aimNpc = null;
    cross;
    crowdT = 0;
    ring = new Map();
    turn = new Map();
    watchers = new Map();
    calmT = 0;
    time = 0;
    arenaOn = null;
    constructor(e) {
      this.g = e, this.hud = new xS(document.getElementById(`ui`)), this.hud.visible(!1), this.hud.onPick = e => {
        this.equip(e);
      }, this.hud.onArmour = t => e.hud?.setArmour(t), this.pickups = new ES(e, (e, t) => this.give(e, t), e => {
        let t = npc8[e];
        return (this.inv.get(e) ?? 0) >= (t.kind === `melee` ? t.dur ?? 1 : t.max ?? 99);
      }), this.ringMesh = new A(new Ce(0.62, 0.78, 28).rotateX(-Math.PI / 2), new xe({
        color: 16757294,
        transparent: !0,
        opacity: 0.9,
        depthTest: !1,
        depthWrite: !1,
        toneMapped: !1
      })), this.ringMesh.renderOrder = 10, this.ringMesh.visible = !1, e.r.scene.add(this.ringMesh);
      let t = e.hurt.bind(e);
      e.hurt = (n, r) => {
        if (this.dodgeT > 0) return;
        let i = !1;
        if (this.blocking && r) {
          let t = e.player,
            a = Math.atan2(r.x - t.position.x, r.z - t.position.z) - t.heading;
          Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 1.3 ? (i = !0, n *= 0.15, audio23.play(`thud`, {
            vol: 0.45,
            pitch: 1.6
          }), e.cam.kick(0.12)) : this.endBlock();
        }
        if (this.armour > 0) {
          let e = Math.min(this.armour, n * 0.8);
          this.armour -= e, n -= e, this.hud.setArmour(this.armour);
        }
        t(n, r, i);
      }, addEventListener(`keydown`, t => {
        t.code === `Tab` && !t.repeat && this.canAct() && (this.hud.openWheel(this.owned().map(e => ({
          id: e,
          n: this.count(e)
        })), this.cur), e.timeScale === 1 && (e.timeScale = 0.3, this.slowed = !0));
      }), addEventListener(`keyup`, t => {
        if (t.code !== `Tab` || !this.hud.open) return;
        this.slowed && (this.slowed = !1, e.timeScale === 0.3 && (e.timeScale = 1));
        let n = this.hud.closeWheel();
        n && n !== this.cur && this.equip(n);
      }), addEventListener(`wheel`, e => {
        if (this.hud.open || !this.wheelCycles()) {
          this.wheelAcc = 0;
          return;
        }
        this.wheelAcc += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
        let t = performance.now();
        Math.abs(this.wheelAcc) >= 50 && t - this.wheelAt > 160 && (this.scroll += Math.sign(this.wheelAcc), this.wheelAcc = 0, this.wheelAt = t);
      }, {
        passive: !0
      }), this.cross = document.createElement(`div`), this.cross.className = `nu-cross`, this.cross.style.cssText = `position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border:2px solid rgb(255 255 255 / 0.9);border-radius:50%;box-shadow:0 0 0 1px rgb(0 0 0 / 0.35);pointer-events:none;display:none;transition:border-color 0.12s`;
      let n = document.createElement(`i`);
      n.style.cssText = `position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:#fff`, this.cross.append(n), document.getElementById(`ui`).append(this.cross), e.tickers.add(e => {
        this.tick(e);
      }), this.refresh();
    }
    aimRay() {
      let e = this.g,
        t = e.r.camera,
        n = t.position,
        r = t.getWorldDirection(IS),
        i = Math.min(40, e.phys.rayStatic(n, r, 40)),
        a = null;
      for (let t of e.npcs) {
        if (t.down && !t.onBike || t.dog || t.disposed) continue;
        let e = t.position.x - n.x,
          o = t.position.z - n.z,
          s = (e * r.x + o * r.z) / Math.max(1e-4, r.x * r.x + r.z * r.z);
        if (s < 0.5 || s > i) continue;
        let c = n.x + r.x * s - t.position.x,
          l = n.z + r.z * s - t.position.z,
          u = n.y + r.y * s;
        c * c + l * l < 0.16 && u > t.position.y && u < t.position.y + 1.85 && (i = s, a = t);
      }
      this.aimNpc = a, this.aimAt.copy(n).addScaledVector(r, i), a && this.aimAt.set(a.position.x, a.position.y + 1.2, a.position.z);
    }
    canAct() {
      let e = this.g;
      return !e.ride && !e.locked && !e.paused && !e.hud.bigMapOpen && e.health > 0 && e.player.downT <= 0;
    }
    has(e) {
      return e === `fists` || this.inv.has(e);
    }
    count(e) {
      return e === `fists` ? null : this.inv.get(e) ?? 0;
    }
    owned() {
      return npc18.filter(e => this.has(e));
    }
    give(e, t, n = !1) {
      if (e === `fists`) return !1;
      let r = npc8[e],
        i = this.inv.get(e) ?? 0;
      if (r.kind === `melee`) {
        let n = r.dur ?? 1;
        if (i >= n) return !1;
        this.inv.set(e, Math.min(n, Math.max(i, t ?? n)));
      } else {
        let n = r.max ?? 99;
        if (i >= n) return !1;
        this.inv.set(e, Math.min(n, i + (t ?? r.ammo ?? 1)));
      }
      return n || this.g.hud.toast(`Picked up: ${r.name}  ${r.kn}`), this.cur === `fists` ? this.equip(e) : this.refresh(!0), !0;
    }
    giveAll() {
      for (let e of npc18) if (e !== `fists`) {
        let t = npc8[e];
        this.inv.set(e, t.kind === `melee` ? t.dur ?? 1 : t.max ?? t.ammo ?? 1);
      }
      this.refresh(!0);
    }
    equip(e) {
      this.has(e) || (e = `fists`), this.cur = e, this.pend = null, this.step = 0, this.rehold(), this.refresh(!0);
    }
    rehold() {
      if (this.holder?.removeFromParent(), this.holder = null, this.cur === `fists`) return;
      let e = npc8[this.cur],
        t = this.inv.get(this.cur) ?? 0;
      this.heldCracked = e.kind === `melee` && !!e.dur && t <= Math.ceil(e.dur * 0.35), this.holder = npc2(this.g.player.rig.root, this.cur, npc7(this.cur, this.heldCracked));
    }
    refresh(e = !1) {
      let t = this.cur,
        n = npc8[t],
        r = this.count(t);
      this.hud.setSlot(t, n.kind === `melee` ? null : r, n.kind === `melee` && n.dur ? (r ?? 0) / n.dur : null, e), this.hud.setArmour(this.armour), this.slotT = 6;
    }
    drop() {
      if (this.cur === `fists`) return;
      let e = this.cur,
        t = npc8[e],
        n = this.inv.get(e) ?? 0,
        r = this.g.player;
      vector11.set(r.position.x + Math.sin(r.heading) * 1.4, r.position.y, r.position.z + Math.cos(r.heading) * 1.4), vector11.y = this.g.phys.groundY(vector11.x, r.position.y + 1, vector11.z), (!Number.isFinite(vector11.y) || Math.abs(vector11.y - r.position.y) > 0.8) && (vector11.y = r.position.y), this.pickups.add(e, vector11, t.kind === `melee` ? n : Math.min(n, t.ammo ?? n)), t.kind === `melee` || n <= (t.ammo ?? n) ? this.inv.delete(e) : this.inv.set(e, n - (t.ammo ?? 1)), audio23.play(`drop`, {
        pos: vector11,
        vol: 0.6
      }), this.equip(this.has(e) ? e : `fists`);
    }
    use(e = 1) {
      let t = this.cur,
        n = npc8[t];
      if (t === `fists` || t === `chappal` && this.infiniteChappal) return;
      let r = (this.inv.get(t) ?? 0) - e;
      if (r > 0) this.inv.set(t, r), (n.kind === `melee` && !!n.dur && r <= Math.ceil(n.dur * 0.35)) !== this.heldCracked && this.rehold(), this.refresh();else {
        if (this.inv.delete(t), n.kind === `melee`) {
          kS(n, this.g.player.position, 1), audio23.play(`crash`, {
            pos: this.g.player.position,
            vol: 0.55,
            pitch: 1.5
          });
          let e = this.g.player.position;
          vehicle6.fx?.puff(`dust`, e.x, e.y + 1.2, e.z, 0, 0.5, 0, 8), this.g.hud.toast(`The ${n.name.toLowerCase()} broke!`);
        } else this.g.hud.toast(`Out of ${n.name.toLowerCase()}s`);
        this.equip(`fists`);
      }
    }
    pickTarget(e, t) {
      let n = this.g.player;
      Math.sin(n.heading), Math.cos(n.heading);
      let r = null,
        i = 1 / 0;
      for (let a of this.g.npcs) {
        if (a.down && !a.onBike || a.dog || a.disposed || OS(a) || Math.abs(a.position.y - n.position.y) > 1) continue;
        let o = a.position.x - n.position.x,
          s = a.position.z - n.position.z,
          c = Math.hypot(o, s);
        if (c > e) continue;
        let l = Math.abs(jS(Math.atan2(o, s) - n.heading));
        if (l > t && c > 1.2) continue;
        let u = c + l * 1.2 - (a.hostile ? 2 : 0);
        u < i && (i = u, r = a);
      }
      return r;
    }
    faceCamera() {
      let e = this.g.cam.yaw;
      this.g.player.heading = Math.atan2(-Math.sin(e), -Math.cos(e));
    }
    attack() {
      let e = this.g.player;
      if (!this.canAct() || this.hud.open || this.blocking) return !0;
      let t = npc8[this.cur];
      return this.fightT = 5, e.stance = `fight`, t.kind === `melee` ? this.melee(t) : t.kind === `spray` ? this.spray(t) : this.throwIt(t), !0;
    }
    melee(e) {
      let t = this.g.player,
        n = this.cur === `fists`;
      this.step = this.comboT > 0 ? (this.step + 1) % 3 : 0, this.comboT = e.time + 0.6;
      let r = this.step === 2,
        i = this.lock,
        a = i ? Math.hypot(i.position.x - t.position.x, i.position.z - t.position.z) : 99,
        o = i && !i.disposed && (!i.down || i.onBike) && a < 3 && Math.abs(jS(Math.atan2(i.position.x - t.position.x, i.position.z - t.position.z) - t.heading)) < 1.9 ? i : this.pickTarget(2.8, 1.3);
      if (!o && n) {
        let e = this.downAt(1.8);
        if (e) {
          this.stomp(e);
          return;
        }
      }
      let s = Math.hypot(t.vel.x, t.vel.z);
      n && s > 5.5 && o && (r = !0, this.step = 2);
      let c = n ? [`punch`, `punch2`, `kick`][this.step] : [`swing`, `swing2`, `swingheavy`][this.step],
        l = t.rig.action(c),
        u = o ? Math.max(0, Math.hypot(o.position.x - t.position.x, o.position.z - t.position.z) - e.reach * 0.75) : 0,
        d = Math.max(e.wind * (r ? 1.25 : 1), u / 7.5);
      if (t.busy = Math.max(d + 0.1, Math.min(e.time * (r ? 1.15 : 0.9), l || e.time)), e.two && (this.twoT = t.busy + 0.1), t.threat = o ? 1.5 : 0.8, audio23.play(`whoosh`, {
        vol: r ? 0.7 : 0.5,
        pitch: r ? 0.8 : 1
      }), player2(`effort`, r ? 1 : 0.3, 0.4), !o) {
        let e = s > 5.5 ? 0.85 : 0;
        t.vel.x = t.vel.x * e + Math.sin(t.heading) * 2.5, t.vel.z = t.vel.z * e + Math.cos(t.heading) * 2.5;
      }
      this.pend = {
        t: d,
        kind: `melee`,
        def: e,
        heavy: r,
        tgt: o,
        dash: n && s > 5.5
      };
    }
    downAt(e) {
      let t = this.g.player,
        n = null,
        r = e;
      for (let e of this.g.npcs) {
        if (!e.down || e.onBike || e.dog || e.disposed || OS(e) || Math.abs(e.position.y - t.position.y) > 1) continue;
        let i = e.position.x - t.position.x,
          a = e.position.z - t.position.z,
          o = Math.hypot(i, a);
        o < r && (o < 0.9 || Math.abs(jS(Math.atan2(i, a) - t.heading)) < 1.2) && (r = o, n = e);
      }
      return n;
    }
    stomp(e) {
      let t = this.g.player;
      t.heading = Math.atan2(e.position.x - t.position.x, e.position.z - t.position.z);
      let n = t.rig.action(`kick`);
      t.busy = Math.min(0.6, n || 0.6), this.comboT = 0.7;
      let r = this.time;
      this.g.tickers.add(() => this.time - r < 0.28 ? !1 : (!e.disposed && e.down && Math.hypot(e.position.x - t.position.x, e.position.z - t.position.z) < 2 && (AS(e).culprit = `player`, e.takeHit(t.position, 0.12), e.hostile || this.g.police.addHeat(0.5, `assault`), audio23.play(`kick`, {
        pos: e.position,
        vol: 0.9
      }), this.g.cam.kick(0.15)), !0));
    }
    spray(e) {
      let t = this.g.player;
      this.faceCamera(), t.busy = e.time, t.threat = 1.5, this.pose = {
        name: `spray`,
        t: 0,
        len: e.time
      }, this.pend = {
        t: e.wind,
        kind: `spray`,
        def: e,
        heavy: !1,
        tgt: null
      };
    }
    throwIt(e) {
      let t = this.g.player,
        n = this.aiming ? this.aimAt.clone() : void 0,
        r = n ? this.aimNpc : this.pickTarget(e.kind === `ranged` ? 30 : 18, 0.55);
      n ? t.heading = Math.atan2(n.x - t.position.x, n.z - t.position.z) : r ? t.heading = Math.atan2(r.position.x - t.position.x, r.position.z - t.position.z) : this.faceCamera();
      let i = t.rig.action(`throw`);
      t.busy = Math.max(e.wind + 0.08, Math.min(e.time, (i || e.time) * 0.9)), e.kind === `ranged` && (this.pose = {
        name: `aim`,
        t: 0,
        len: e.wind + 0.15
      }), this.pend = {
        t: e.wind,
        kind: `throw`,
        def: e,
        heavy: !1,
        tgt: r,
        at: n
      };
    }
    resolve(e) {
      let t = this.g,
        n = t.player;
      if (e.kind === `throw`) {
        this.launch(e.def, e.tgt, e.at), this.use();
        return;
      }
      if (e.kind === `spray`) {
        this.sprayHit(e.def), this.use();
        return;
      }
      let r = e.def,
        i = e.heavy ? r.heavy : r.dmg,
        a = Math.sin(n.heading),
        o = Math.cos(n.heading),
        s = 0;
      for (let c of t.npcs) {
        if (c.down && !c.onBike || c.dog || c.disposed || OS(c) || Math.abs(c.position.y - n.position.y) > 1) continue;
        let l = c.position.x - n.position.x,
          u = c.position.z - n.position.z,
          d = Math.hypot(l, u);
        d > r.reach + 0.3 || d > 0.6 && Math.abs(jS(Math.atan2(l, u) - n.heading)) > r.arc || (AS(c).culprit = `player`, c.takeHit(n.position, e.dash ? Math.max(i, 0.36) : i), c.walker.vel.x += a * (e.heavy ? 4 : 1.4), c.walker.vel.z += o * (e.heavy ? 4 : 1.4), c.hostile || t.police.addHeat(0.5, `assault`), kS(r, c.position, e.heavy ? 1 : 0.85), vehicle6.fx?.puff(r.id === `fists` ? `spark` : `dust`, c.position.x - a * 0.2, c.position.y + 1.2, c.position.z - o * 0.2, 0, 0.6, 0, e.heavy ? 6 : 3), s++);
      }
      s && (t.hitStop = Math.max(t.hitStop ?? 0, e.heavy ? 0.075 : 0.04), t.cam.kick(e.heavy ? 0.34 : 0.2), input.rumble(e.heavy ? 0.5 : 0.25), this.use());
    }
    sprayHit(e) {
      let t = this.g,
        n = t.player;
      audio23.play(`whoosh`, {
        vol: 0.8,
        pitch: 2.2,
        pos: n.position
      });
      for (let r of t.npcs) {
        if (r.down && !r.onBike || r.dog || r.disposed) continue;
        let i = r.position.x - n.position.x,
          a = r.position.z - n.position.z;
        Math.hypot(i, a) > e.reach || Math.abs(jS(Math.atan2(i, a) - n.heading)) > e.arc || (AS(r).culprit = `player`, r.takeHit(n.position, e.dmg), r.walker.busy = Math.max(r.walker.busy, 3.5), this.blind.set(r, 3.5), r.hostile || t.police.addHeat(0.4, `assault`));
      }
    }
    handPos(e) {
      let t = this.g.player.rig.root.getObjectByName(character11);
      if (t) return t.getWorldPosition(e);
      let n = this.g.player;
      return e.set(n.position.x + Math.sin(n.heading) * 0.4, n.position.y + 1.3, n.position.z + Math.cos(n.heading) * 0.4);
    }
    launch(e, t, n) {
      let r = this.g,
        i = r.player,
        a = e.kind === `ranged`,
        o = e.speed ?? 14,
        s = a ? 4 : 9.81,
        c = this.handPos(vector12).clone(),
        l = npc7(a ? `stone` : e.id);
      l.scale.setScalar(a ? 1.3 : e.id === `chappal` ? 1 : 1.5), l.position.copy(c), r.r.scene.add(l);
      let u = new N();
      if (n) {
        let e = n.x - c.x,
          t = n.z - c.z,
          r = Math.max(Math.hypot(e, t), 0.5),
          i = r / o;
        u.set(e / r * o, (n.y - c.y + 0.5 * s * i * i) / i, t / r * o);
      } else if (t && (!t.down || t.onBike)) {
        let e = t.position.x - c.x,
          n = t.position.z - c.z,
          r = Math.max(Math.hypot(e, n), 0.5),
          i = r / o,
          a = t.position.y + 1.15 - c.y;
        u.set(e / r * o, (a + 0.5 * s * i * i) / i, n / r * o);
      } else u.set(Math.sin(i.heading) * o, a ? 0.9 : 2.4, Math.cos(i.heading) * o);
      let d = n ? 0.12 : 0.5;
      u.x += (Math.random() - 0.5) * d, u.y += (Math.random() - 0.5) * d, u.z += (Math.random() - 0.5) * d, this.projs.length >= 24 && this.projs.shift().m.removeFromParent(), this.projs.push({
        id: e.id,
        m: l,
        v: u,
        spin: new N((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18),
        grav: s,
        age: 0,
        dmg: e.dmg,
        from: i.position.clone(),
        stage: `fly`,
        fuse: 0
      }), audio23.play(`whoosh`, {
        pos: c,
        vol: 0.5,
        pitch: a ? 1.9 : 1.3
      });
    }
    updateProjs(e) {
      let t = this.g;
      for (let n = this.projs.length - 1; n >= 0; n--) {
        let r = this.projs[n];
        if (r.age += e, r.stage === `fuse`) {
          r.fuse -= e, Math.random() < 0.6 && vehicle6.fx?.puff(`spark`, r.m.position.x, r.m.position.y + 0.14, r.m.position.z, (Math.random() - 0.5) * 1.5, 1.8, (Math.random() - 0.5) * 1.5, 1), r.fuse <= 0 && (this.explode(r.m.position), r.m.removeFromParent(), this.projs.splice(n, 1));
          continue;
        }
        r.v.y -= r.grav * e;
        let i = r.v.length() * e;
        IS.copy(r.v).normalize();
        let a = r.m.position,
          o = t.phys.rayStatic(a, IS, i + 0.05),
          s = null,
          c = r.v.x * e,
          l = r.v.z * e,
          u = c * c + l * l || 1e-6;
        for (let n of t.npcs) {
          if (n.down && !n.onBike || n.dog || n.disposed) continue;
          let t = n.position.x - a.x,
            i = n.position.z - a.z,
            o = Math.max(0, Math.min(1, (t * c + i * l) / u)),
            d = t - c * o,
            f = i - l * o,
            p = a.y + r.v.y * e * o;
          if (d * d + f * f < 0.2 && p > n.position.y - 0.1 && p < n.position.y + 1.85) {
            s = n;
            break;
          }
        }
        if (s) {
          this.landed(r, s, a), this.projs.splice(n, 1);
          continue;
        }
        if (o < i + 0.05) {
          a.addScaledVector(IS, o), this.landed(r, null, a), this.projs.splice(n, 1);
          continue;
        }
        a.addScaledVector(r.v, e);
        let d = t.phys.groundY(a.x, a.y + 0.5, a.z);
        a.y <= (Number.isFinite(d) ? d : 0) + 0.04 && r.v.y < 0 ? (a.y = (Number.isFinite(d) ? d : 0) + 0.04, this.landed(r, null, a), this.projs.splice(n, 1)) : (r.m.rotation.x += r.spin.x * e, r.m.rotation.y += r.spin.y * e, r.m.rotation.z += r.spin.z * e, r.age > 6 && (r.m.removeFromParent(), this.projs.splice(n, 1)));
      }
    }
    landed(e, t, n) {
      let r = this.g,
        i = npc8[e.id === `stone` && e.grav < 9 ? `kavane` : e.id],
        a = vehicle6.fx,
        o = r.player.position;
      if (t) {
        AS(t).culprit = `player`;
        let n = e.id === `sutli` ? 0.05 : e.dmg;
        t.takeHit(o, n), t.hostile || r.police.addHeat(0.35, `assault`), kS(i, t.position, 0.9), r.cam.kick(0.08), e.id === `chappal` && npc21(r, t.position, MS([`Chappal?!`, `Ayyo, amma!`, `Yen guru idhu?`, `Chappal esiyoru yaaru?`]), 2.2), e.id === `balloon` && (t.walker.busy = Math.max(t.walker.busy, 2), t.flee(o, 5));
      }
      switch (e.id) {
        case `sutli`:
          e.m.removeFromParent(), r.r.scene.add(e.m), e.m.position.copy(n), e.m.rotation.set(0, Math.random() * 6, 0), e.stage = `fuse`, e.fuse = t ? 0.6 : 1.1, this.projs.push(e), audio23.play(`whoosh`, {
            pos: n,
            vol: 0.3,
            pitch: 3
          });
          return;
        case `balloon`:
          a?.puff(`splash`, n.x, n.y + 0.1, n.z, 0, 2, 0, 14), audio23.play(`splash`, {
            pos: n,
            vol: 0.7,
            pitch: 1.4
          });
          break;
        case `coconut`:
          a?.puff(`splash`, n.x, n.y + 0.1, n.z, 0, 2.2, 0, 10), a?.puff(`dust`, n.x, n.y + 0.1, n.z, 0, 1, 0, 4);
          break;
        case `brick`:
        case `stone`:
          a?.puff(`dust`, n.x, n.y + 0.1, n.z, 0, 1, 0, 5), t || kS(i, n, 0.5);
          break;
        case `chappal`:
          t || audio23.play(`thud`, {
            pos: n,
            vol: 0.3,
            pitch: 2
          }), this.infiniteChappal || this.pickups.add(`chappal`, vector11.set(n.x, Math.max(n.y - 0.04, 0), n.z), 1);
      }
      e.id === `brick` && Math.random() < 0.6 && this.pickups.add(`brick`, vector11.set(n.x, Math.max(n.y - 0.04, 0), n.z), 1), e.m.removeFromParent();
    }
    explode(e) {
      let t = this.g,
        n = vehicle6.fx,
        r = npc8.sutli;
      kS(r, e, 1), audio23.play(`crash`, {
        pos: e,
        vol: 0.7,
        pitch: 1.8
      }), n?.puff(`spark`, e.x, e.y + 0.2, e.z, 0, 3, 0, 28), n?.puff(`smoke`, e.x, e.y + 0.2, e.z, 0, 1, 0, 6);
      let i = new Ae(new le({
        map: PS(),
        color: 16753210,
        transparent: !0,
        opacity: 1,
        blending: 2,
        depthWrite: !1,
        toneMapped: !1
      }));
      i.position.set(e.x, e.y + 0.5, e.z), t.r.scene.add(i);
      let a = 0;
      t.tickers.add(e => {
        if (a += e, i.scale.setScalar(1.2 + Math.min(a, 0.3) * 14), i.material.opacity = Math.max(0, 1 - a * 2.6), a > 0.4) return i.removeFromParent(), i.material.dispose(), !0;
      }), t.crowd.scare(e, 18);
      for (let n of t.npcs) {
        if (n.down && !n.onBike || n.disposed) continue;
        let r = Math.hypot(n.position.x - e.x, n.position.z - e.z);
        r > 3.6 || (AS(n).culprit = `player`, n.takeHit(e, 0.12 + (1 - r / 3.6) * 0.22), n.hostile || t.police.addHeat(0.6, `explosion`));
      }
      let o = Math.hypot(t.playerPos.x - e.x, t.playerPos.z - e.z);
      o < 25 && t.cam.kick(Math.min(0.7, 3 / (o + 3))), o < 2.2 && t.hurt(0.1, e);
    }
    tick(e) {
      let t = this.g,
        n = t.player;
      this.time += e, this.hud.visible(!t.paused), this.pickups.update(e), this.updateProjs(e), this.armedTick(), this.crowdTick(e), this.arenaOn && this.arenaTick(e);
      let r = this.holder;
      if (r && (r.visible = !t.ride && !(t.locked || document.documentElement.classList.contains(`nu-cine`))), t.ride || t.health <= 0) {
        this.ringMesh.visible = !1, this.hud.hideSlot(!!t.ride), this.endBlock(), this.g.cam.fight = null, this.unaim();
        return;
      }
      this.hud.hideSlot(!1), this.slotT -= e;
      for (let [t, n] of this.blind) t.disposed || n <= 0 || t.down ? this.blind.delete(t) : (this.blind.set(t, n - e), t.walker.busy = Math.max(t.walker.busy, 0.15), t.walker.vel.x += (Math.random() - 0.5) * 6 * e, t.walker.vel.z += (Math.random() - 0.5) * 6 * e);
      if (!this.canAct()) {
        this.endBlock(), this.pend = null, this.ringMesh.visible = !1, this.g.cam.fight = null, this.unaim();
        return;
      }
      if (this.scroll) {
        let e = this.owned(),
          t = Math.max(0, e.indexOf(this.cur));
        e.length > 1 && this.equip(e[(t + (this.scroll > 0 ? 1 : e.length - 1)) % e.length]), this.scroll = 0;
      }
      input.pressed(`KeyG`) && this.drop();
      let i = npc8[this.cur].kind !== `melee` && npc8[this.cur].kind !== `spray`;
      this.aiming = i && input.held(`KeyK`, `Mouse2`) && this.dodgeT <= 0, this.g.cam.aim = this.aiming, this.cross.style.display = this.aiming ? `block` : `none`, this.aiming && (this.aimRay(), this.cross.style.borderColor = this.aimNpc ? `#ff4b55` : `rgb(255 255 255 / 0.9)`, this.pend || this.faceCamera(), this.fightT = Math.max(this.fightT, 1));
      let a = !i && input.held(`KeyK`, `Mouse2`) && !this.pend && this.dodgeT <= 0;
      if (a && !this.blocking && (this.blocking = !0, n.loco = !1, n.rig.anim = `block`, this.fightT = 5), this.blocking) {
        if (a) {
          let t = Math.hypot(n.vel.x, n.vel.z) > 0.3;
          if (n.rig.anim = t ? `blockwalk` : `block`, !t && this.lock) {
            let t = jS(Math.atan2(this.lock.position.x - n.position.x, this.lock.position.z - n.position.z) - n.heading);
            n.heading = jS(n.heading + Math.max(-8 * e, Math.min(8 * e, t)));
          }
        } else this.endBlock();
      }
      if (input.pressed(`KeyL`) && !this.blocking && this.dodgeT <= 0 && n.grounded && (n.busy <= 0.25 || this.comboT > 0)) {
        let e = n.move;
        e.lengthSq() > 0.04 ? this.dodgeDir.copy(e).normalize() : (this.side = -this.side, this.dodgeDir.set(Math.cos(n.heading) * this.side, -Math.sin(n.heading) * this.side)), this.dodgeT = 0.42, n.heading = Math.atan2(this.dodgeDir.x, this.dodgeDir.y), n.busy = 0.5, n.rig.action(`dodge`), this.pend = null, audio23.play(`whoosh`, {
          pos: n.position,
          vol: 0.4,
          pitch: 0.7
        });
      }
      this.dodgeT > 0 && (this.dodgeT -= e, n.vel.x = this.dodgeDir.x * 8.2, n.vel.z = this.dodgeDir.y * 8.2), this.comboT -= e, this.comboT <= 0 && (this.step = 0);
      let o = this.pend;
      if (o?.kind === `melee` && o.tgt && !o.tgt.disposed && (!o.tgt.down || o.tgt.onBike)) {
        let t = o.tgt,
          r = t.position.x - n.position.x,
          i = t.position.z - n.position.z,
          a = Math.hypot(r, i) || 1,
          s = a - o.def.reach * 0.75,
          c = jS(Math.atan2(r, i) - n.heading),
          l = 20 * e;
        if (n.heading = jS(n.heading + Math.max(-l, Math.min(l, c))), s > 0.05) {
          let e = Math.min(s / Math.max(o.t, 0.05) * 1.4, 9);
          n.vel.x = r / a * e, n.vel.z = i / a * e;
        }
      }
      if (this.pend && (this.pend.t -= e) <= 0) {
        let e = this.pend;
        this.pend = null, this.resolve(e);
      }
      if (this.fightT -= e, this.fightT <= 0 && n.stance === `fight` && (n.stance = `idle`), this.pose) {
        this.pose.t += e;
        let t = this.pose.t / this.pose.len;
        t >= 1 ? this.pose = null : npc6(n.rig.root, this.pose.name, t, Math.min(1, t * 8, (1 - t) * 6));
      }
      this.pend?.kind === `spray` && (this.handPos(vector12), vehicle6.fx?.puff(`dust`, vector12.x, vector12.y, vector12.z, Math.sin(n.heading) * 5 + (Math.random() - 0.5), 0.2, Math.cos(n.heading) * 5 + (Math.random() - 0.5), 1));
      let s = this.fightT > 0 || this.blocking,
        c = this.lock,
        l = s ? this.pickTarget(5, 1.8) : null,
        u = s && c && !c.disposed && (!c.down || c.onBike) && c.position.distanceTo(n.position) < 6;
      if (this.lock = u && (!l || l === c || l.position.distanceTo(n.position) > c.position.distanceTo(n.position) - 1.5) ? c : l, this.g.cam.fight = this.lock && this.lock.hostile ? this.lock.position : null, this.ringMesh.visible = !!this.lock, this.lock) {
        let t = this.lock.position;
        this.ringMesh.position.set(t.x, t.y + 0.06, t.z), this.ringMesh.rotation.y += e * 1.5, this.ringMesh.material.opacity = 0.55 + 0.35 * Math.sin(this.time * 6);
      }
      this.twoT -= e;
      let d = !!this.holder && !!npc8[this.cur].two && (this.twoT > 0 || this.blocking),
        f = n.rig;
      if (d) {
        let e = this.holder.children[0];
        e && (e.updateWorldMatrix(!0, !1), f.setHands?.(e.localToWorld(vector11.set(0, -0.12, 0)), null, 1), this.twoOn = !0);
      } else this.twoOn &&= (f.setHands?.(null, null), !1);
      this.cur === `fists` && this.slotT <= 0 && this.hud.hideSlot(!0);
    }
    unaim() {
      this.aiming && (this.aiming = !1, this.g.cam.aim = !1, this.cross.style.display = `none`);
    }
    endBlock() {
      if (!this.blocking) return;
      this.blocking = !1;
      let e = this.g.player.rig;
      (e.anim === `block` || e.anim === `blockwalk`) && (this.g.player.loco = !0, e.anim = `idle`);
    }
    arm(e, t) {
      this.armed.get(e)?.holder.removeFromParent();
      let n = npc2(e.rig.root, t, npc7(t));
      n && this.armed.set(e, {
        id: t,
        holder: n,
        strike: 0,
        hits: 0
      });
    }
    armedTick() {
      for (let [e, t] of this.armed) {
        if (e.disposed) {
          this.armed.delete(e);
          continue;
        }
        if (e.down && t.holder.parent) {
          t.holder.removeFromParent();
          let n = npc8[t.id];
          vector11.copy(e.position), vector11.y = this.g.phys.groundY(vector11.x, vector11.y + 1, vector11.z), Number.isFinite(vector11.y) && this.pickups.add(t.id, vector11, n.kind === `melee` ? Math.ceil((n.dur ?? 4) * 0.5) : void 0), this.armed.delete(e);
          continue;
        }
        let n = AS(e).strike;
        if (e.fighting && n > t.strike + 0.01) {
          let n = npc8[t.id];
          e.rig.action(Math.random() < 0.3 ? `swingheavy` : Math.random() < 0.5 ? `swing` : `swing2`), AS(e).strikeDmg = n.dmg * 0.45, audio23.play(`whoosh`, {
            pos: e.position,
            vol: 0.5,
            pitch: 0.85
          });
        }
        t.strike = n;
      }
    }
    crowdTick(e) {
      let t = this.g;
      if (this.ring.size && !t.ride) {
        let n = t.player.position,
          r = [...this.ring.entries()];
        for (let [t, i] of r) {
          if (t.disposed || t.down) continue;
          (i.shuffle -= e) <= 0 && (i.shuffle = 1.8 + Math.random() * 2.6, i.ang += (Math.random() - 0.5) * 0.9, i.r = 2.6 + Math.random() * 0.9);
          for (let [n, a] of r) if (n !== t) {
            let t = Math.atan2(Math.sin(i.ang - a.ang), Math.cos(i.ang - a.ang));
            Math.abs(t) < 0.85 && (i.ang += Math.sign(t || 1) * e * 0.8);
          }
          let a = n.x + Math.cos(i.ang) * i.r - t.position.x,
            o = n.z + Math.sin(i.ang) * i.r - t.position.z,
            s = Math.hypot(a, o);
          if (t.walker.busy <= 0) {
            if (s > 0.9) {
              let e = Math.min(2.4, 0.9 + s * 0.8);
              t.walker.vel.x = a / s * e, t.walker.vel.z = o / s * e;
            } else t.walker.vel.x *= 0.8, t.walker.vel.z *= 0.8;
          }
          t.face(n.x, n.z);
        }
      }
      if (this.crowdT -= e, this.crowdT > 0) return;
      this.crowdT = 0.25;
      let n = t.playerPos,
        r = [];
      for (let e of t.npcs) !e.disposed && !e.dead && e.hostile && !e.dog && (AS(e).foe === `player` || this.ring.has(e)) && r.push(e);
      for (let e of [...this.ring.keys()]) (e.disposed || e.dead || !e.hostile) && (this.ring.delete(e), this.turn.delete(e));
      let i = r.filter(e => e.fighting),
        a = r.length <= 2 ? r.length : 2;
      if (t.ride || t.health <= 0) for (let e of [...this.ring.keys()]) this.promote(e);else {
        for (let e of i) Math.hypot(e.position.x - n.x, e.position.z - n.z) < 3 && this.turn.set(e, (this.turn.get(e) ?? 0) + 0.25);
        for (let [e, t] of this.ring) e.health < t.hp - 0.01 ? this.promote(e) : t.hp = e.health;
        let e = r.filter(e => e.fighting);
        if (e.length > a || this.ring.size > 0 && e.some(e => (this.turn.get(e) ?? 0) > 3.4)) {
          let t = e.filter(e => AS(e).strike <= 0 && e.walker.busy <= 0).sort((e, t) => (this.turn.get(t) ?? 0) - (this.turn.get(e) ?? 0))[0];
          t && this.demote(t);
        }
        if (r.filter(e => e.fighting).length < a && this.ring.size) {
          let e = [...this.ring.entries()].filter(([e]) => !e.down).sort((e, t) => e[1].since - t[1].since)[0];
          e && this.promote(e[0]);
        }
      }
      let o = r.length > 0;
      this.calmT = o ? 0 : this.calmT + 0.25, this.watch(o, n);
    }
    demote(e) {
      e.idle(`fight`), e.walker.stance = `fight`, e.hostile = !0;
      let t = this.g.player.position;
      this.ring.set(e, {
        since: this.time,
        hp: e.health,
        ang: Math.atan2(e.position.z - t.z, e.position.x - t.x),
        r: 2.8 + Math.random() * 0.6,
        shuffle: 1 + Math.random() * 2
      }), this.turn.delete(e);
    }
    promote(e) {
      this.ring.delete(e), this.turn.set(e, 0), e.fight(`player`);
    }
    watch(e, t) {
      let n = this.g;
      if (!e) {
        if (this.calmT > 3) for (let [e] of this.watchers) !e.disposed && e.mode !== `down` && e.wander(), this.watchers.delete(e);
        return;
      }
      if (this.watchers.size < 6) for (let e of n.npcs) {
        if (this.watchers.size >= 6) break;
        if (e.disposed || e.hostile || e.dog || !e.ambient || this.watchers.has(e) || e.mode !== `idle` && e.mode !== `wander` && e.mode !== `go`) continue;
        let n = Math.hypot(e.position.x - t.x, e.position.z - t.z);
        n < 7 || n > 26 || this.watchers.set(e, {
          a: Math.random() * Math.PI * 2,
          film: this.watchers.size % 2 == 0,
          set: !1
        });
      }
      let r = 0;
      for (let [e, i] of this.watchers) {
        if (r++, e.disposed || e.dead || e.mode === `down`) {
          this.watchers.delete(e);
          continue;
        }
        if (e.mode === `flee`) {
          i.set = !1;
          continue;
        }
        let a = 9.8 + r % 3 * 1.1,
          o = i.a + r * 0.9,
          s = t.x + Math.cos(o) * a,
          c = t.z + Math.sin(o) * a,
          l = Math.hypot(e.position.x - s, e.position.z - c);
        l > 1.8 && (!i.set || e.mode !== `go`) ? (e.goTo(s, c, 2.4), i.set = !0) : l <= 1.8 && e.mode === `go` || l <= 1.8 && e.mode === `idle` && (i.set = !0, AS(e).pose !== (i.film ? `phone` : `folded`) && e.idle(i.film ? `phone` : `folded`), e.face(t.x, t.z), Math.random() < 0.05 && npc21(n, e.position, MS([`Fight fight!`, `Record maadu!`, `Yaaru guru ade?`, `Police ge phone maadi!`, `Super fight guru`]), 2.4));
      }
      for (let [e, t] of this.watchers) t.film && e.mode === `idle` && !e.disposed && npc6(e.rig.root, `film`, 0, 1);
    }
    arena(e, t) {
      let n = this.g;
      n.player.teleport(vector11.set(e, n.phys.groundY(e, 5, t), t), 0), n.cam.snap(), this.giveAll(), this.equip(`bat`), n.police.clear(), this.arenaOn = {
        x: e,
        z: t,
        t: 0,
        bystanders: []
      }, npc18.filter(e => e !== `fists`).forEach((r, i) => {
        let a = Math.PI * 0.5 + (i - 8) * 0.28,
          o = 6.5,
          s = e + Math.cos(a) * o,
          c = t - Math.sin(a) * o;
        this.pickups.add(r, IS.set(s, n.phys.groundY(s, 5, c), c), void 0, !0);
      }), this.spawnGoons();
    }
    spawnGoons() {
      let e = this.arenaOn,
        t = this.g,
        n = [`lathi`, `bat`, null, `hockey`, null];
      if (n.forEach((r, i) => {
        let a = i / n.length * Math.PI * 2 + 0.4,
          o = e.x + Math.cos(a) * 6.5,
          s = e.z + Math.sin(a) * 6.5,
          c = new npc16(t, i % 2 ? cast6.goon : cast6.goon2, vector11.set(o, t.phys.groundY(o, 5, s), s), a + Math.PI);
        c.hostile = !0, r && this.arm(c, r), c.fight(`player`), this.arenaGoons.push(c);
      }), e.bystanders.length < 8) {
        let n = [cast6.nikhil, cast6.mani, cast6.kavya, cast6.leela, cast6.colonel, cast6.gopal, cast6.kabir, cast6.chirag];
        n.forEach((r, i) => {
          let a = i / n.length * Math.PI * 2,
            o = e.x + Math.cos(a) * 16,
            s = e.z + Math.sin(a) * 16,
            c = new npc16(t, r, vector11.set(o, t.phys.groundY(o, 5, s), s), a + Math.PI, {
              ambient: !0
            });
          c.idle(`talk`), e.bystanders.push(c);
        });
      }
    }
    arenaGoons = [];
    arenaTick(e) {
      let t = this.arenaOn;
      if (this.arenaGoons = this.arenaGoons.filter(e => !e.disposed), this.arenaGoons.length && this.arenaGoons.every(e => e.down)) {
        if (t.t += e, t.t > 6) {
          for (let e of this.arenaGoons) e.dispose();
          this.arenaGoons = [], t.t = 0, this.spawnGoons();
        }
      } else t.t = 0;
    }
  };
function zS(e, t) {
  let n = e,
    r = n.geometry,
    i = r?.attributes ?? {},
    a = r?.morphAttributes ?? {};
  return [Array.isArray(t) ? t.map(e => e.uuid).join(`+`) : t.uuid, e.type, n.instanceColor != null, n.morphTexture != null, n._colorsTexture != null, Object.keys(i).join(`,`), i.color?.itemSize ?? 0, Object.entries(a).map(([e, t]) => `${e}${t?.length ?? 0}`).join(`,`)].join(`|`);
}
function BS(e) {
  let t = new Map();
  for (let n of e) n.traverse(e => {
    let n = e.material;
    if (!n || !(e.isMesh || e.isPoints || e.isLine || e.isSprite)) return;
    let r = zS(e, n);
    t.has(r) || t.set(r, e);
  });
  let n = [...t.values()],
    r = new ke();
  return r.traverse = e => {
    for (let t of n) e(t);
  }, {
    holder: r,
    count: n.length
  };
}
async function VS(e, t, n = 15e5) {
  let r = e.scene.getObjectByName(`city`);
  if (!r) return;
  t.updateMatrixWorld();
  let i = new S().setFromProjectionMatrix(new me().multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse)),
    a = [],
    o = null,
    s = 0;
  for (let e of r.children) {
    if (!e.visible || !/^chunk /.test(e.name)) continue;
    let t = [],
      r = 0;
    e.traverseVisible(e => {
      let n = e;
      if (n.isMesh && i.intersectsObject(n)) for (let e of Object.values(n.geometry.attributes)) e.make && (t.push(e), r += e.count);
    }), t.length && ((!o || s + r > n) && (o = {
      groups: [],
      lazy: []
    }, a.push(o), s = 0), o.groups.push(e), o.lazy.push(...t), s += r);
  }
  if (!a.length) return;
  let c = e.scene.children.filter(e => e !== r && e.visible && !e.isLight && !e.getObjectsByProperty(`isLight`, !0).length),
    l = r.children.filter(e => e.visible),
    u = new Map();
  for (let e of a) for (let t of e.groups) t.traverse(e => {
    for (let t of [e.material ?? []].flat()) u.has(t) || u.set(t, t.visible);
  });
  try {
    for (let e of c) e.visible = !1;
    for (let e of l) e.visible = !1;
    for (let e of u.keys()) e.visible = !1;
    for (let n of a) {
      let r = performance.now();
      for (let e of n.lazy) e.array, performance.now() - r > 40 && (await WS(), r = performance.now());
      for (let e of n.groups) e.visible = !0;
      e.renderer.setRenderTarget(e.composer.renderTarget1), e.renderer.render(e.scene, t), e.renderer.setRenderTarget(null);
      for (let e of n.groups) e.visible = !1;
      await WS();
    }
  } finally {
    for (let e of c) e.visible = !0;
    for (let e of l) e.visible = !0;
    for (let [e, t] of u) e.visible = t;
  }
}
async function HS(e, t) {
  t.updateMatrixWorld();
  let n = new S().setFromProjectionMatrix(new me().multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse)),
    r = new Set(),
    i = e => {
      e?.isTexture && !e.isRenderTargetTexture && r.add(e);
    };
  e.scene.traverseVisible(e => {
    let t = e;
    if (t.material && !(t.frustumCulled && t.geometry?.boundingSphere && !n.intersectsObject(t))) for (let e of Array.isArray(t.material) ? t.material : [t.material]) {
      for (let t of Object.values(e)) i(t);
      for (let t of Object.values(e.uniforms ?? {})) i(t?.value);
    }
  });
  let a = performance.now();
  for (let t of r) t.version > 0 && e.renderer.initTexture(t), performance.now() - a > 40 && (await WS(), a = performance.now());
}
var US = () => new Promise(e => {
    let t = new MessageChannel();
    t.port1.onmessage = () => {
      t.port1.close(), e();
    }, t.port2.postMessage(0);
  }),
  WS = () => new Promise(e => {
    if (document.hidden) {
      US().then(e);
      return;
    }
    let t = 0,
      n = () => {
        document.hidden && (cancelAnimationFrame(t), document.removeEventListener(`visibilitychange`, n), US().then(e));
      };
    t = requestAnimationFrame(() => {
      document.removeEventListener(`visibilitychange`, n), e();
    }), document.addEventListener(`visibilitychange`, n);
  }),
  GS = [],
  KS = {
    vehicles: 0,
    compile: 0,
    probe: 0,
    lamp: 0,
    upload: 0,
    programs: 0
  },
  qS = null;
async function JS() {
  let e = qS;
  return qS = null, e ? e() : null;
}
async function YS(e) {
  let t = performance.now(),
    n = e.r,
    r = n.camera;
  vehicles2(vehicles7);
  let i = performance.now(),
    a = new we();
  a.name = `warmup`;
  let o = r.getWorldDirection(new N()).setY(0).normalize(),
    s = new N(-o.z, 0, o.x),
    c = r.position.clone().addScaledVector(o, 12).setY(0),
    l = vehicles7.map(e => {
      try {
        return vehicles3(e, 0);
      } catch {
        return null;
      }
    }).filter(e => e !== null);
  l.forEach((e, t) => {
    e.root.position.copy(c).addScaledVector(s, (t - l.length / 2) * 0.6), a.add(e.root);
  });
  let u = character2.filter(character10).map(e => {
    try {
      return character8({
        model: e
      });
    } catch {
      return null;
    }
  }).filter(e => e !== null);
  try {
    u.push(character8({
      model: character2[0],
      top: 9417946,
      bottom: 3491434
    }));
  } catch {}
  try {
    u.push(character14({
      coat: 10119738
    }));
  } catch {}
  u.forEach((e, t) => {
    e.root.position.copy(c).addScaledVector(o, 2).addScaledVector(s, (t - u.length / 2) * 0.3), a.add(e.root);
  }), npc14(u[0]?.root);
  let d = e.q.has(`nowarmfade`) ? [] : character2.filter(character10).slice(1).map(e => {
    try {
      return character8({
        model: e
      });
    } catch {
      return null;
    }
  }).filter(e => e !== null);
  d.forEach((e, t) => {
    npc14(e.root), e.root.position.copy(c).addScaledVector(o, 2.6).addScaledVector(s, (t - d.length / 2) * 0.3), a.add(e.root);
  });
  let f = e.beacon(c.x, c.z),
    p = !e.q.has(`nowarm17`);
  (p ? [character4(`phone`), npc9(0)] : []).forEach((e, t) => {
    npc14(e), e.position.copy(c).addScaledVector(o, 3).addScaledVector(s, t * 0.3), a.add(e);
  });
  let m = [];
  for (let e of p ? l : []) {
    let t = e.parts?.glass;
    t && !Array.isArray(t.material) && t.material.isMeshPhysicalMaterial && (m.push({
      mesh: t,
      was: t.material
    }), t.material = damage2(t.material, {
      value: new pe(0, 0, 0, 0.5)
    }), GS.push(t.material));
  }
  let g = library15.filter(e => library12(e)).map(e => {
    try {
      return library8(e);
    } catch {
      return null;
    }
  }).filter(e => e !== null);
  g.forEach((e, t) => {
    e.position.copy(c).addScaledVector(o, -4).addScaledVector(s, (t - g.length / 2) * 0.7), a.add(e);
  });
  let _ = art2(),
    v = new _e(0.1, 0.1),
    y = new _e(0.1, 0.1);
  y.deleteAttribute(`normal`), _.push(new A(v, new xe({
    map: new ge(document.createElement(`canvas`))
  }))), _.push(new A(v, new xe({
    transparent: !0,
    side: 1,
    depthWrite: !1
  }))), _.push(new A(y, new xe({
    map: new ge(document.createElement(`canvas`)),
    transparent: !0,
    side: 1,
    depthWrite: !1
  }))), _.push(new A(v, new M({
    vertexColors: !0,
    side: 2
  }))), _.push(new A(v, fS())), _.push(new A(new oe(0.1, 0.2, 8, 1, !0), police2()));
  let b = new he();
  b.setAttribute(`position`, new h(new Float32Array(3), 3)), b.setAttribute(`color`, new h(new Float32Array(3), 3)), _.push(new x(b, new C({
    map: new ge(document.createElement(`canvas`)),
    transparent: !0,
    vertexColors: !0,
    size: 0.1
  }))), _.forEach(e => {
    e.position.copy(c).addScaledVector(o, -6), a.add(e);
  }), n.scene.add(a), n.renderer.setRenderTarget(n.composer.renderTarget1), n.adoptScene?.();
  let S = [],
    w = [],
    T = (e, t) => {
      let n = t && e.visible;
      if (e.isLight) !n && e.visible && (e.visible = !1, w.push(e));else for (let t of e.children) T(t, n);
    };
  T(n.scene, !0);
  let ee = new Set(w),
    E = e => {
      if (!e.isLight) {
        e.visible || (e.visible = !0, S.push(e));
        for (let t of e.children) E(t);
      }
    };
  E(n.scene);
  let te = null;
  try {
    te = n.renderer.compileAsync(n.scene, r);
  } catch {}
  for (let e of S) e.visible = !1;
  for (let e of ee) e.visible = !0;
  try {
    await te;
  } catch {}
  console.info(`[warmup] hidden objects compiled: ${S.length}, programs now ${n.renderer.info.programs?.length}`);
  let D = performance.now(),
    ne = n.refl.cam?.children[0],
    re = e.q.has(`nokinds`),
    ie = async () => {
      if (!ne) return;
      let e = [],
        t = a.visible;
      a.visible = !0, n.renderer.setRenderTarget(n.composer.renderTarget1);
      for (let t of n.scene.children) for (let n of t.name === `city` ? t.children : [t]) n.layers.isEnabled(6) && e.push(n);
      let r = re ? null : BS(e),
        i = null;
      try {
        i = r ? n.renderer.compileAsync(r.holder, ne, n.scene) : Promise.all(e.map(e => n.renderer.compileAsync(e, ne, n.scene)));
      } catch {}
      n.renderer.setRenderTarget(null), a.visible = t;
      try {
        await i;
      } catch {}
      console.info(`[warmup] reflection probe: ${e.length} groups, ${r?.count ?? `all`} kinds, programs now ${n.renderer.info.programs?.length}`);
    },
    O = n.tier.shadows === !1;
  O || (await ie()), n.renderer.setRenderTarget(null);
  let k = performance.now(),
    ae = !e.q.has(`nowarm28`) && n.tier.lampLights,
    se = performance.now(),
    ce = new Map();
  n.scene.traverseVisible(e => {
    let t = e,
      n = Array.isArray(t.material) ? t.material[0] : t.material;
    if (!t.isMesh || !t.castShadow || !n || e.name === `warmup`) return;
    let r = n,
      i = [!!r.map, !!r.alphaMap, r.alphaTest > 0, r.alphaHash, t.isSkinnedMesh, t.isInstancedMesh, !!t.instanceColor, t.isBatchedMesh, !!t.geometry.morphAttributes.position, !!t.customDepthMaterial, +!!r.displacementMap, r.side, r.shadowSide, r.map?.channel ?? 0].join();
    ce.has(i) || ce.set(i, t);
  }), e.q.has(`nearfirst`) && e.cityUpdate(0, r.position), e.q.has(`noslice`) || (await VS(n, r), await HS(n, r));
  let le = [...ce.values()].filter(e => e.frustumCulled);
  for (let e of le) e.frustumCulled = !1;
  !e.q.has(`nowarm28`) && n.tier.msaa > 0 ? n.renderWithSmaa() : n.render();
  for (let e of le) e.frustumCulled = !0;
  for (let e of m) e.mesh.material = e.was;
  let j = () => {
    a.removeFromParent(), f.removeFromParent();
    for (let e of l) e.dispose?.();
  };
  O || ae ? (a.visible = !1, f.visible = !1, qS = async () => {
    let e = performance.now();
    try {
      if (O && (await ie()), ae) {
        a.visible = !0;
        let e = n.prewarmLampOff();
        a.visible = !1, await e;
      }
    } catch {}
    return j(), {
      secs: +((performance.now() - e) / 1e3).toFixed(1),
      probe: O,
      lamp: ae,
      programs: n.renderer.info.programs?.length ?? 0
    };
  }) : j();
  let ue = (e, t) => +((t - e) / 1e3).toFixed(1);
  Object.assign(KS, {
    vehicles: ue(t, i),
    compile: ue(i, D),
    probe: ue(D, k),
    lamp: ue(k, se),
    upload: ue(se, performance.now()),
    programs: n.renderer.info.programs?.length ?? 0
  }), console.info(`[warmup] ${g.length} props, vehicle templates ${Math.round(i - t)} ms, shaders ${Math.round(se - i)} ms, upload ${Math.round(performance.now() - se)} ms (${l.length} vehicles, ${u.length} people)`);
}
var XS = 0.15,
  ZS = 0.15,
  QS = `nu.fp.taught`,
  $S = {
    sprint: player4 * 0.72,
    fullSprint: player4 * 0.85,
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
function eC(e) {
  let t = $S,
    n = null,
    r = 0,
    i = 0,
    a = 0,
    o = -9,
    s = null,
    c = null,
    l = null,
    u = null,
    d = 0,
    f = 0,
    p = 0,
    m = !1;
  try {
    m = localStorage.getItem(QS) === `1`;
  } catch {}
  let h = {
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
      taught: m
    },
    g = [],
    _ = t => {
      g.push(`${e.time.toFixed(1)} ${t}`), g.length > 30 && g.shift();
    },
    v = window;
  v.__fp = {
    FPB: footpath2,
    gapAt: footpath,
    slabAt: footpath3,
    state: h,
    R: t,
    log: g,
    fall: e => w(e),
    resetCool: () => {
      d = f = p = 0, s = null, c = null;
    }
  };
  function y() {
    let t = e.player;
    return !!(e.ride || e.locked || e.camShot || e.lockstep || e.paused || e.boarding || !t.active || t.climb || t.script || t.downT > 0 || t.swimming || t.depth > 0.05);
  }
  function b() {
    let n = e.hud.timerEnd != null;
    return !t.ignore.mission && !!e.story?.current || !t.ignore.wanted && (e.police?.level ?? 0) > 0 || n || !t.ignore.start && h.played < t.safeStart;
  }
  function x() {
    let t = e.weather,
      n = t?.hour ?? 12;
    return n < 6.3 || n > 18.8 || (t?.rain ?? 0) > 0.3;
  }
  function S(e, t, n, r, i) {
    for (let a = 0; a <= i; a += 0.08) {
      let i = footpath(e + n * a, t + r * a, -0.15);
      if (!i) continue;
      let o = a;
      for (; o < a + 3 && footpath(e + n * o, t + r * o, -0.15) === i;) o += 0.05;
      return {
        g: i,
        s0: a,
        s1: o
      };
    }
    return null;
  }
  function C(t, n, r, i) {
    let a = e.player,
      o = Math.max(0.26, Math.min(0.42, r / Math.max(i, 2.6))),
      s = r / o;
    l = {
      vx: t * s,
      vz: n * s,
      t: 0
    }, a.vel.set(l.vx, 9 * o, l.vz), a.grounded = !1, a.rig.action(`hop`), Math.random() < 0.3 && player2(`effort`, 1, 4), h.hops++, h.last = `hop`;
  }
  function w(n) {
    let i = e.player,
      o = i.position,
      s = n.bottom + 0.12,
      f = o.clone(),
      p = (o.x - n.x) * n.n[0] + (o.z - n.z) * n.n[1],
      m = (o.x - n.x) * n.t[0] + (o.z - n.z) * n.t[1],
      g = Math.max(-n.hz + 0.25, Math.min(n.hz - 0.25, m)),
      _ = Math.max(-n.hx + 0.3, Math.min(n.hx - 0.3, p)) * 0.3,
      vector17 = new N(n.x + n.n[0] * _ + n.t[0] * g, s, n.z + n.n[1] * _ + n.t[1] * g),
      y = (e.weather?.rain ?? 0) > 0.15,
      b = 0,
      x = 0,
      S = Math.min(0, i.vel.y);
    i.vel.set(0, 0, 0), l = null, u = null, c = null, h.inHole = !0, h.last = n.kind, h.falls = ++r, d = e.time + t.fallCool, player2(`fall`, 0.8), i.script = t => {
      if (b += t, x === 0) {
        S -= 18 * t;
        let r = Math.max(s, i.position.y + S * t),
          a = Math.min(1, b / 0.18);
        return i.pose(f.x + (vector17.x - f.x) * a, r, f.z + (vector17.z - f.z) * a), r <= s && (x = 1, b = 0, audio23.play(y ? `splash` : `thud`, {
          pos: vector17,
          vol: y ? 0.9 : 0.7
        }), y && vehicle6.fx?.puff(`splash`, vector17.x, vector17.y + 0.3, vector17.z, 0, 2.5, 0, 6), e.hurt(n.kind === `manhole` ? 0.14 : 0.07), i.rig.action(`landhard`), e.cam.kick(0.25)), !1;
      }
      if (x === 1) {
        if (i.pose(vector17.x, s, vector17.z), b > 0.75) {
          x = 2;
          let e = new N(n.out[0], XS, n.out[1]),
            t = new N(n.x + n.n[0] * n.hx, XS, n.z + n.n[1] * n.hx);
          return i.climbOut(e, t, XS), h.inHole = !1, a = 1.5, !0;
        }
        return !1;
      }
      return !0;
    };
  }
  function T() {
    return b() || e.time < d || Math.hypot(e.player.vel.x, e.player.vel.z) < t.fullSprint ? `teeter` : Math.random() < (x() ? t.fallChanceDark : t.fallChance) ? `fall` : `teeter`;
  }
  return r => {
    if (a = Math.max(0, a - r), !footpath2.planned || !e.player || y()) {
      l = null, u = null;
      return;
    }
    h.played += r;
    let player5 = e.player,
      position8 = player5.position;
    if (l) {
      if (l.t += r, !player5.grounded || l.t < 0.08) {
        player5.vel.x = l.vx, player5.vel.z = l.vz, player5.air = 0;
        return;
      }
      l = null;
    }
    if (!player5.grounded || position8.y < 0.06999999999999999) return;
    let v = Math.hypot(player5.vel.x, player5.vel.z),
      x = v > 0.05 ? player5.vel.x / v : 0,
      ee = v > 0.05 ? player5.vel.z / v : 0;
    if (!m && footpath(position8.x, position8.z, -4)) {
      m = h.taught = !0;
      try {
        localStorage.setItem(QS, `1`);
      } catch {}
      e.hud.toast(`Footpaths here bite. Watch the open drains.`, 4200);
    }
    if (u) {
      u.t -= r;
      let e = player5.vel.x * u.dx + player5.vel.z * u.dz;
      if (e > 0.9 && (player5.vel.x -= u.dx * (e - 0.9), player5.vel.z -= u.dz * (e - 0.9)), u.t <= 0) {
        let e = u,
          t = S(position8.x, position8.z, e.dx, e.dz, 1.2);
        u = null, t && C(e.dx, e.dz, t.s1 + 0.05, v);
      }
      return;
    }
    let footpath4 = footpath(position8.x, position8.z, 0.08);
    if (footpath4 && c === `fall` && footpath4 === s && a <= 0) {
      w(footpath4);
      return;
    }
    if (footpath4 && c !== `fall`) {
      if (h.onAir += r, _(`over ${footpath4.kind} sp=${v.toFixed(1)}`), v > 0.4) {
        let e = S(position8.x, position8.z, x, ee, 0);
        C(x, ee, (e ? e.s1 : 0.6) + 0.05, v);
        return;
      }
      let e = (position8.x - footpath4.x) * footpath4.n[0] + (position8.z - footpath4.z) * footpath4.n[1],
        t = (position8.x - footpath4.x) * footpath4.t[0] + (position8.z - footpath4.z) * footpath4.t[1],
        n = footpath4.hx - Math.abs(e) < footpath4.hz - Math.abs(t);
      C(n ? footpath4.n[0] * Math.sign(e || 1) : footpath4.t[0] * Math.sign(t || 1), n ? footpath4.n[1] * Math.sign(e || 1) : footpath4.t[1] * Math.sign(t || 1), (n ? footpath4.hx - Math.abs(e) : footpath4.hz - Math.abs(t)) + ZS + 0.35, 2.6);
      return;
    }
    if (v > 0.3) {
      let e = Math.sin(player5.heading),
        n = Math.cos(player5.heading),
        r = S(position8.x, position8.z, e, n, 1 + v * 0.55);
      if (!r) s && !footpath(position8.x, position8.z, -2.5) && (s = null, c = null);else {
        let i = r.g,
          a = -n,
          o = e,
          l = (position8.x - i.x) * a + (position8.z - i.z) * o,
          f = Math.abs(a * i.n[0] + o * i.n[1]) * i.hx + Math.abs(a * i.t[0] + o * i.t[1]) * i.hz,
          p = Math.sign(a * i.n[0] + o * i.n[1]) || 1,
          m = (l * p < -0.6 * f ? -p : p) * (f + ZS + 0.1) - l,
          y = r.s1 - r.s0,
          b = v > t.sprint,
          x = y < 2 * ZS;
        if ((b ? Math.abs(m) < 0.3 : i.kind === `manhole` || y > 1.3 || x) && (r.s0 > 0.15 || x)) {
          let e = Math.max(0.22, r.s0 / v - 0.1),
            t = Math.max(-2.2, Math.min(2.2, 1.4 * m / e)),
            n = player5.vel.x * a + player5.vel.z * o;
          player5.vel.x += a * (t - n), player5.vel.z += o * (t - n), s !== i && (s = i, c = null, h.skirts++, h.last = `skirt`, _(`skirt ${i.kind} s0=${r.s0.toFixed(2)} need=${m.toFixed(2)} sp=${v.toFixed(1)}`));
        } else if (b) {
          if (s !== i && (s = i, c = null), c === null && r.s0 < 0.3 + v * 0.07 && (c = T()), c === `teeter`) {
            u = {
              t: 0.32,
              dx: e,
              dz: n
            }, _(`teeter ${i.kind} sp=${v.toFixed(1)}`), player5.rig.action(`teeter`), player2(`land`, 1, 1.5), h.teeters++, h.last = `teeter`, c = `done`, s = i;
            return;
          }
        } else if (r.s0 < 0.12 + v * 0.05) {
          s = i, c = null, _(`hop ${i.kind} s0=${r.s0.toFixed(2)} cross=${y.toFixed(2)} sp=${v.toFixed(1)}`), C(e, n, r.s1 + 0.05, v);
          return;
        }
      }
    }
    let footpath32 = footpath3(position8.x, position8.z);
    footpath32 && footpath32 !== n ? (n = footpath32, e.time - o > 1.2 && Math.random() < 0.45 && (o = e.time, audio23.play(`clunk`, {
      pos: position8,
      vol: 0.12 + Math.min(0.15, v * 0.02)
    })), v > t.sprint && player5.busy <= 0 && e.time >= f && Math.random() < t.slabChance && (h.stumbles = ++i, f = e.time + t.slabCool, !b() && e.time >= p && Math.random() < t.tripChance ? (p = e.time + t.tripCool, h.trips++, player5.knockDown(new N(player5.vel.x, 0, player5.vel.z), 1.5, 0.5), h.last = `trip-fall`) : (player5.rig.action(`stumble`), player5.vel.multiplyScalar(0.55), player2(`land`, 0.5), h.last = `stumble`))) : footpath32 || (n = null);
  };
}
var tC = {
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
function nC(e) {
  let t = {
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
    n = 9,
    r = 0,
    i = 0,
    a = !1,
    o = !1,
    s = 0,
    c = 0,
    l = -999,
    u = null,
    d = window;
  d.__stamina = {
    state: t,
    ST: tC,
    set: e => {
      t.v = Math.max(0, Math.min(1, e)), t.winded = t.v <= 0;
    }
  };
  function f() {
    if (u?.isConnected) return u;
    let e = document.querySelector(`.nu-vit`);
    return e ? (u = document.createElement(`div`), u.className = `nu-stam`, u.setAttribute(`aria-hidden`, `true`), u.innerHTML = `<b></b>`, e.appendChild(u), u) : null;
  }
  return u => {
    let player6 = e.player,
      rig6 = player6.rig;
    if (u <= 0) return;
    let m = !!(e.locked || e.camShot || e.lockstep),
      h = e.hud.timerEnd != null,
      g = !e.ride && player6.active,
      _ = Math.hypot(player6.vel.x, player6.vel.z),
      v = player6.move.length() > 0.3 && player6.pace > 5;
    t.sprinting = g && v && !t.winded && player6.grounded && !player6.swimming && player6.depth < 0.25 && _ > 2.5 && player6.downT <= 0 && !player6.climb, t.swimFast = g && v && !t.winded && player6.swimming, t.paused = m || h || tC.off;
    let y = e.story?.current ? tC.missionDrain : 1;
    if ((t.sprinting || t.swimFast) && !t.paused) {
      let e = u / tC.sprintS * y * (t.swimFast ? tC.swimDrain : 1);
      t.v = Math.max(0, t.v - e), t.drained += e, n = 0, t.v <= 0 && (t.winded = !0, t.windedN++);
    } else if ((n += u) > tC.delay || t.paused) {
      let e = !g || _ < 0.3 && !player6.swimming;
      t.v = Math.min(1, t.v + u / (player6.swimming ? tC.swimRefillS : e ? tC.restS : tC.refillS));
    }
    t.winded && t.v >= tC.recover && (t.winded = !1), t.cap = t.winded && g ? player6.swimming ? 5 : tC.jog : 1 / 0, player6.paceCap = t.cap;
    let b = g ? t.winded ? 1 : t.v < 0.4 && n < 6 ? (0.4 - t.v) / 0.4 * 0.75 : 0 : 0;
    t.puff += (b - t.puff) * Math.min(1, u * (b > t.puff ? 2.5 : 0.45));
    let x = g && _ < 0.3 && player6.move.length() < 0.1 && player6.grounded && !player6.swimming && player6.loco && player6.downT <= 0 && player6.busy <= 0 && player6.stance === `idle` && !player6.climb;
    r = x ? r + u : 0, x || (o = !1), !a && !o && r > 0.3 && (t.winded || t.puff > 0.55) && (a = !0, i = 0), a && (i += u, (!x || i > tC.knees && !t.winded && t.v > 0.5) && (a = !1, o = x)), t.knees += (+!!a - t.knees) * Math.min(1, u * (a ? 3 : x ? 2.5 : 9)), t.knees < 0.002 && (t.knees = 0), rig6.heave = g ? t.puff : 0, rig6.knees = g ? t.knees : 0, g && !m && t.puff > 0.3 && (s -= u) <= 0 && (s = 0.78 + (1 - t.puff) * 0.7, audio23.play(audio23.hasClip(`arjun-pant`) ? `arjun-pant` : `breath`, {
      vol: 0.18 + 0.32 * t.puff,
      pitch: 0.95 + Math.random() * 0.1
    }), t.winded && e.time - l > 90 && audio23.hasClip(`arjun-winded`) && (l = e.time, audio23.play(`arjun-winded`, {
      vol: 0.8
    })));
    let element = f();
    if (element) {
      c = t.v < 0.999 || t.winded ? 1.2 : Math.max(0, c - u);
      let e = c > 0 && g;
      element.classList.contains(`on`) !== e && element.classList.toggle(`on`, e), element.style.setProperty(`--v`, t.v.toFixed(3)), element.classList.contains(`low`) !== t.winded && element.classList.toggle(`low`, t.winded);
    }
  };
}
var rC = 160,
  iC = new k(),
  aC = new me(),
  oC = new N(),
  sC = new k(),
  cC = new N(),
  lC = new N(0, 1, 0);
function uC() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  n.addColorStop(0, `rgba(0,0,0,0.85)`), n.addColorStop(0.45, `rgba(0,0,0,0.55)`), n.addColorStop(1, `rgba(0,0,0,0)`), t.fillStyle = n, t.fillRect(0, 0, 64, 64);
  let r = new w(e);
  return r.colorSpace = colorSpace2, r;
}
function dC(e) {
  let t = new xe({
      map: uC(),
      transparent: !0,
      depthWrite: !1,
      opacity: 0.5,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    }),
    n = new _e(1, 1).rotateX(-Math.PI / 2),
    r = new Ee(n, t, rC);
  return r.instanceMatrix.setUsage(y), r.frustumCulled = !1, r.renderOrder = 2, r.name = `blob shadows`, r.count = 1, r.setMatrixAt(0, new me().makeTranslation(0, -500, 0)), e.r.scene.add(r), sC.setFromAxisAngle(lC, 0), () => {
    let n = e.r.camera.position,
      a = quality3.spec.shadows === !1 ? 0 : quality3.spec.npcShadow * vehicle7.k,
      o = a * a,
      s = 3600,
      c = 0,
      l = (e, t, n, i) => {
        c >= rC || (oC.set(e, t + 0.03, n), cC.set(i, 1, i), r.setMatrixAt(c++, aC.compose(oC, sC, cC)));
      };
    for (let t of e.npcs) {
      if (t.disposed || t.vehicle || !t.rig?.root.visible) continue;
      let e = t.position,
        r = (e.x - n.x) ** 2 + (e.z - n.z) ** 2;
      if (r > s || a > 0 && r < o) continue;
      let i = query3.ready ? query14(e.x, e.z) : e.y;
      e.y - i > 0.6 || l(e.x, Math.max(i, e.y - 0.05), e.z, t.dog ? 0.55 : t.down ? 1.5 : 0.85);
    }
    let u = quality3.spec.shadows === !1 ? 0 : a + 10,
      d = u * u;
    for (let t of e.vehicles) {
      if (c >= rC) break;
      let e = t.position,
        i = (e.x - n.x) ** 2 + (e.z - n.z) ** 2;
      if (i > s * 1.6 || u > 0 && i < d || !t.model.root.visible || t.upsideDown) continue;
      let a = t.model.half,
        o = query3.ready ? query14(e.x, e.z) : e.y;
      oC.set(e.x, Math.max(o, e.y - 0.3) + 0.03, e.z), cC.set(a.x * 2.5, 1, a.z * 2.3), iC.setFromAxisAngle(lC, t.heading), r.setMatrixAt(c++, aC.compose(oC, iC, cC));
    }
    r.count = c, c && (r.instanceMatrix.needsUpdate = !0), t.opacity = 0.5 * (1 - 0.55 * Math.min(1, e.r.lamps)) * (1 - 0.35 * e.r.overcast) * (1 - e.r.indoorAmount), r.visible = c > 0 && t.opacity > 0.03;
  };
}
var fC = 20;
function pC() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = 7,
    r = () => (n = n * 16807 % 2147483647) / 2147483647;
  for (let e = 0; e < 60; e++) {
    let e = r() * Math.PI * 2,
      n = Math.sqrt(r()) * 46,
      i = 64 + Math.cos(e) * n,
      a = 64 + Math.sin(e) * n,
      o = 6 + r() * 14 * (1 - n / 60),
      s = t.createRadialGradient(i, a, 0, i, a, o);
    s.addColorStop(0, `rgba(238,236,222,0.9)`), s.addColorStop(0.7, `rgba(214,212,196,0.55)`), s.addColorStop(1, `rgba(205,203,186,0)`), t.fillStyle = s, t.beginPath(), t.arc(i, a, o, 0, Math.PI * 2), t.fill();
  }
  let i = new w(e);
  return i.colorSpace = colorSpace2, i;
}
function mC(e, t, n) {
  let r = !1;
  for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
    let [o, s] = n[i],
      [c, l] = n[a];
    s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
  }
  return r;
}
function hC(e, t) {
  let n = map7.poly;
  if (n.length < 3) return () => {};
  let r = 1 / 0,
    i = -1 / 0,
    a = 1 / 0,
    o = -1 / 0,
    s = 0,
    c = 0;
  for (let [e, t] of n) r = Math.min(r, e), i = Math.max(i, e), a = Math.min(a, t), o = Math.max(o, t), s += e, c += t;
  s /= n.length, c /= n.length;
  let l = new M({
      map: pC(),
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
    u = new Ee(new _e(1, 1).rotateX(-Math.PI / 2), l, fC);
  u.name = `lake foam`, u.renderOrder = 3, u.frustumCulled = !1;
  let d = [],
    f = 0;
  for (; d.length < fC && f++ < 4e3;) {
    let e = t && Math.random() < 0.6 ? 0.25 + Math.random() * 0.5 : Math.random(),
      l = t ? t.x + (s - t.x) * e * 1.6 + (Math.random() - 0.5) * (i - r) * 0.35 : r + Math.random() * (i - r),
      u = t ? t.z + (c - t.z) * e * 1.6 + (Math.random() - 0.5) * (o - a) * 0.35 : a + Math.random() * (o - a);
    mC(l, u, n) && mC(l + 3, u, n) && mC(l - 3, u, n) && mC(l, u + 3, n) && mC(l, u - 3, n) && d.push({
      x: l,
      z: u,
      s: 2.4 + Math.random() * Math.random() * 8,
      a: Math.random() * 6.3,
      va: (Math.random() - 0.5) * 0.05,
      vx: (Math.random() - 0.5) * 0.12,
      vz: (Math.random() - 0.5) * 0.12
    });
  }
  u.count = d.length, e.add(u);
  let p = new me(),
    m = new k(),
    h = new N(),
    g = new N(),
    _ = new N(0, 1, 0),
    v = 0,
    y = !1;
  return (e, t) => {
    let s = t.x > r - 160 && t.x < i + 160 && t.z > a - 160 && t.z < o + 160;
    if (u.visible = s || !y, y = !0, !(!s || (v += e) < 0.1)) {
      for (let e = 0; e < d.length; e++) {
        let t = d[e],
          r = t.x + t.vx * v,
          i = t.z + t.vz * v;
        mC(r, i, n) ? (t.x = r, t.z = i) : (t.vx = -t.vx, t.vz = -t.vz), t.a += t.va * v, h.set(t.x, map7.waterY + 0.03, t.z), m.setFromAxisAngle(_, t.a), g.set(t.s, 1, t.s * 0.8), u.setMatrixAt(e, p.compose(h, m, g));
      }
      u.instanceMatrix.needsUpdate = !0, v = 0;
    }
  };
}
var gC = {
    L: 6,
    W: 2.8,
    T: 0.18,
    pitch: Oe.degToRad(17)
  },
  _C = null;
function vC(e, t, n, r) {
  let {
      L: i,
      W: a,
      T: o,
      pitch: s
    } = gC,
    c = i * Math.sin(s),
    l = new k().setFromEuler(new ve(-s, r, 0, `YXZ`)),
    u = new N(0, c / 2 + 0.02, 0).applyAxisAngle(new N(0, 1, 0), 0).add(new N(t, 0, n));
  e.phys.world.createCollider(vehicle4.ColliderDesc.cuboid(a / 2, o / 2, i / 2).setTranslation(u.x, u.y, u.z).setRotation({
    x: l.x,
    y: l.y,
    z: l.z,
    w: l.w
  }).setFriction(0.9).setCollisionGroups(vehicle3(vehicle5.STATIC, 65535)));
  let d = new we();
  d.position.set(t, 0, n), d.rotation.y = r;
  let f = [],
    p = (e, t, n, r, i, a = 0) => {
      let o = (e.index ? e.toNonIndexed() : e).applyMatrix4(new me().compose(new N(n, r, i), new k().setFromEuler(new ve(a, 0, 0)), new N(1, 1, 1)));
      o.deleteAttribute(`uv`);
      let s = new O(t),
        c = new Float32Array(o.attributes.position.count * 3);
      for (let e = 0; e < c.length; e += 3) s.toArray(c, e);
      o.setAttribute(`color`, new h(c, 3)), f.push(o);
    },
    m = [9068600, 7622702, 10121284],
    g = a / 6;
  for (let e = 0; e < 6; e++) {
    let t = -a / 2 + (e + 0.5) * g,
      n = i - e % 3 * 0.08;
    p(new D(g - 0.035, o, n).applyMatrix4(new me().makeRotationX(-s)).applyMatrix4(new me().makeTranslation(t, c / 2 + 0.02, 0)), m[e * 7 % 3], 0, 0, 0);
  }
  for (let e of [-0.42, 0, 0.42]) {
    let t = e * i * Math.cos(s),
      n = c / 2 + 0.02 + e * i * Math.sin(s) - o * 0.9;
    p(new D(a + 0.1, 0.08, 0.12), 5913634, 0, n, t);
  }
  for (let o of [-a / 2 + 0.45, a / 2 - 0.45]) {
    let a = i / 2 * Math.cos(s) - 0.4,
      l = c - 0.08,
      u = o < 0 ? 3103392 : 12073002;
    p(new j(0.3, 0.3, l, 14), u, o, l / 2, a);
    for (let e of [0.08, 0.5, 0.92]) p(new j(0.315, 0.315, 0.04, 14), 3816512, o, l * e, a);
    p(new j(0.31, 0.31, 0.02, 14), 4869200, o, l + 0.005, a);
    let d = new N(o, 0, i / 2 * Math.cos(s) - 0.4).applyAxisAngle(new N(0, 1, 0), r).add(new N(t, 0, n));
    e.phys.world.createCollider(vehicle4.ColliderDesc.cylinder((c - 0.08) / 2, 0.3).setTranslation(d.x, (c - 0.08) / 2, d.z).setCollisionGroups(vehicle3(vehicle5.STATIC, 65535)));
    for (let e = 0; e < 4; e++) p(new D(0.4, c * 0.45 / 4 - 0.01, 0.2), e % 2 ? 1011e4 : 11030584, o + (e % 2 ? 0.02 : -0.02), (e + 0.5) * (c * 0.45 / 4), 0);
  }
  let _ = new A(bufferGeometryUtils(f, !1), _C ??= new M({
    vertexColors: !0,
    roughness: 0.82,
    metalness: 0.05
  }));
  _.castShadow = _.receiveShadow = !0, d.add(_), d.name = `stunt ramp`, e.r.scene.add(d);
}
function yC(e, t, n) {
  let r = !1;
  for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
    let [o, s] = e[i],
      [c, l] = e[a];
    s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
  }
  return r;
}
function bC(e, t, n) {
  let r = 1 / 0;
  for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
    let [o, s] = e[a],
      [c, l] = e[i],
      u = c - o,
      d = l - s,
      f = Math.max(0, Math.min(1, ((t - o) * u + (n - s) * d) / (u * u + d * d || 1)));
    r = Math.min(r, Math.hypot(o + u * f - t, s + d * f - n));
  }
  return r;
}
var xC = `nu.usj`,
  SC = () => {
    try {
      let e = JSON.parse(localStorage.getItem(xC) ?? `[]`);
      return Array.isArray(e) ? e : [];
    } catch {
      return [];
    }
  };
function CC(e) {
  let t = [],
    n = window.__grounds ?? [],
    r = (e, t) => {
      let r = 1 / 0;
      for (let i of n) {
        let n = Math.sin(i.ry),
          a = Math.cos(i.ry),
          o = Math.max(-i.len / 2, Math.min(i.len / 2, (e - i.x) * n + (t - i.z) * a));
        r = Math.min(r, Math.hypot(i.x + n * o - e, i.z + a * o - t));
      }
      return r;
    },
    i = (t, n, r, i, a) => {
      let o = a;
      for (let s of [-1.3, 0, 1.3]) o = Math.min(o, e.phys.rayStatic({
        x: t - i * s,
        y: 0.7,
        z: n + r * s
      }, {
        x: r,
        y: 0,
        z: i
      }, a));
      return o;
    };
  for (let n of map13.groundParks ?? []) {
    let a = map13.parks[n];
    if (!a || a.length < 3) continue;
    let o = 0,
      s = 0;
    for (let [e, t] of a) o += e, s += t;
    o /= a.length, s /= a.length;
    let c = [],
      l = gC.L / 2 * Math.cos(gC.pitch);
    for (let t of [24, 16]) {
      if (c.length) break;
      for (let n = -24; n <= 24; n += 3) for (let j2 = -24; j2 <= 24; j2 += 3) for (let k2 = 0; k2 < 24; k2++) {
        let f = k2 / 24 * Math.PI * 2,
          p = Math.sin(f),
          m = Math.cos(f),
          h = o + n,
          g = s + j2,
          _ = !0;
        for (let k3 = -22; k3 <= l + t && _; k3 += 2) {
          let t = h + p * k3,
            n = g + m * k3;
          (!yC(a, t, n) || bC(a, t, n) < 1.5 || r(t, n) < 6) && (_ = !1);
        }
        if (!_ || e.phys.rayStatic({
          x: h,
          y: 3,
          z: g
        }, {
          x: 0,
          y: -1,
          z: 0
        }, 4) < 2.5) continue;
        let v = i(h, g, -p, -m, 45),
          y = i(h, g, p, m, 35);
        if (v < 23 || y < l + t) continue;
        let b = !0,
          x = e.phys.groundY(h, 3, g);
        for (let k3 = -22; k3 <= l + t && b; k3 += 1) if (!(Math.abs(k3) < l + 0.5)) for (let t of [-1.1, 0, 1.1]) {
          let r = h + p * k3 - m * t,
            i = g + m * k3 + p * t;
          if (Math.abs(e.phys.groundY(r, 3, i) - x) > 0.1) {
            b = !1;
            break;
          }
        }
        if (!b) continue;
        let S = l + 1,
          C = gC.W / 2 + 1;
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([e, t]) => yC(a, h + m * e * C + p * t * S, g - p * e * C + m * t * S)) && c.push({
          x: h,
          z: g,
          yaw: f,
          s: v + y - Math.hypot(n, j2) * 0.2
        });
      }
    }
    c.sort((e, t) => t.s - e.s);
    let u = [];
    for (let e of c) {
      u.push(e);
      break;
    }
    for (let n of u) {
      vC(e, n.x, n.z, n.yaw);
      let r = Math.sin(n.yaw),
        i = Math.cos(n.yaw),
        a = gC.L / 2 * Math.cos(gC.pitch);
      t.push({
        i: t.length,
        lx: n.x + r * a,
        lz: n.z + i * a,
        dx: r,
        dz: i
      });
    }
  }
  return t;
}
var wC = new k(),
  TC = new N(),
  EC = new N(),
  DC = {
    on: 0,
    t: 0,
    d: 0,
    x: 0,
    z: 0,
    g: null
  };
function OC(e, t) {
  let n = e.trickK,
    r = n > 0.6 ? 1 : n < -0.6 ? -1 : 0,
    i = DC.g;
  if (r && r === DC.on) DC.t += t, DC.d += Math.hypot(e.position.x - DC.x, e.position.z - DC.z), DC.x = e.position.x, DC.z = e.position.z;else {
    if (DC.on && i && (DC.on > 0 ? DC.t > 2 && DC.d > 15 : DC.d > 6)) {
      let e = Math.round(DC.d * (DC.on > 0 ? 0.8 : 3) / 5) * 5;
      i.addMoney(e), hud2.add(DC.on > 0 ? `wheelies` : `stoppies`), i.hud.toast(`${DC.on > 0 ? `Wheelie` : `Stoppie`}! ${DC.d.toFixed(0)} m · ${DC.t.toFixed(1)} s · ₹${e}`, 2200), audio23.play(`coin`, {
        vol: 0.6
      });
    }
    DC.on = r, DC.t = 0, DC.d = 0, DC.x = e.position.x, DC.z = e.position.z;
  }
}
function kC(e) {
  DC.g = e;
  let t = !1,
    n = [],
    r = !1,
    i = 0,
    a = 0,
    o = 0,
    s = 0,
    c = !1,
    l = 0,
    u = 0,
    d = 0,
    f = 0,
    p = null,
    m = null;
  return h => {
    !t && e.time > 1 && (t = !0, n = CC(e), Object.assign(window, {
      __jumps: n
    }));
    let ride2 = e.ride,
      _ = () => {
        c &&= (e.timeScale = 1, !1), m && e.camShot === m && (e.camShot = null), m = null, r = !1;
      };
    if (!ride2 || e.locked || e.camShot && e.camShot !== m) {
      _(), p = null;
      return;
    }
    let v = Math.abs(ride2.speed),
      y = ride2.contacts === 0,
      b = h / Math.max(e.timeScale, 0.05);
    if (OC(ride2, h), !r) {
      if (y && v > 7) {
        r = !0, d = 0, f = 0, i = ride2.position.x, a = ride2.position.z, o = ride2.position.y, s = o, l = 0, u = ride2.heading;
        let t = ride2.forward(TC);
        if (p = v > 10 ? n.find(e => Math.hypot(e.lx - i, e.lz - a) < 4.5 && t.x * e.dx + t.z * e.dz > 0.85) ?? null : null, p) {
          let t = p.dz,
            n = -p.dx,
            r = Math.random() < 0.5 ? 1 : -1;
          m = {
            from: new N(p.lx + p.dx * 9 + t * r * 11, o + 3.2, p.lz + p.dz * 9 + n * r * 11),
            to: ride2.position.clone(),
            t: 0
          }, e.camShot = m;
        }
      }
      return;
    }
    if (y) {
      s = Math.max(s, ride2.position.y), d += b, f += h, v > 8 && ride2.body.applyImpulse({
        x: 0,
        y: ride2.model.mass * 9.81 * 0.3 * h,
        z: 0
      }, !0);
      {
        let e = ride2.controls,
          t = ride2.body.rotation();
        wC.set(t.x, t.y, t.z, t.w);
        let n = TC.set(0, 0, 1).applyQuaternion(wC),
          r = EC.set(1, 0, 0).applyQuaternion(wC),
          i = ride2.model.mass,
          a = (e.throttle - e.brake) * i * 2.6 * h,
          o = ride2.model.spec.twoWheeler ? 0 : -e.steer * i * 1.1 * h;
        (a || o) && ride2.body.applyTorqueImpulse({
          x: r.x * a + n.x * o,
          y: r.y * a + n.y * o,
          z: r.z * a + n.z * o
        }, !0);
      }
      let t = ride2.heading;
      l += Math.abs(Math.atan2(Math.sin(t - u), Math.cos(t - u))), u = t, m && (m.to.lerp(ride2.position, Math.min(1, b * 10)), m.t += b);
      let n = p ? 0.32 : 0.45;
      !c && d > (p ? 0.12 : 0.45) && v > 11 && e.timeScale === 1 && (e.timeScale = n, c = !0), c && d > (p ? 2.8 : 1.6) && (e.timeScale = 1, c = !1);
      return;
    }
    let x = Math.hypot(ride2.position.x - i, ride2.position.z - a),
      S = s - o,
      C = p;
    if (p = null, _(), (window.__stunts ??= []).push({
      airT: +f.toFixed(2),
      dist: +x.toFixed(1),
      h: +S.toFixed(2),
      sp: +v.toFixed(1)
    }), f < 0.55 || x < 7) return;
    if (ride2.upsideDown) {
      e.hud.toast(`Ayyo... nice air, shame about the landing.`);
      return;
    }
    let w = 0,
      T = ``;
    if (C && x > 11) {
      let e = ride2.forward(TC),
        t = SC();
      if (e.x * C.dx + e.z * C.dz > 0.6) {
        if (!t.includes(C.i)) {
          t.push(C.i);
          try {
            localStorage.setItem(xC, JSON.stringify(t));
          } catch {}
          w = 500, hud2.add(`uniqueJumps`);
        }
        T = `Unique stunt jump ${t.length}/${n.length}`;
      }
    }
    let ee = Math.floor(l / (Math.PI * 1.6)),
      E = Math.round((f * 70 + x * 4 + Math.max(0, S) * 25 + ee * 150) / 10) * 10 + w;
    e.addMoney(E);
    let te = Math.round(x) > hud2.get(`stuntDist`);
    hud2.max(`stuntDist`, Math.round(x)), hud2.add(`stunts`), setTimeout(() => xf(e, x, te), 1800), audio23.play(`cash`);
    {
      let e = [1, 2, 3].filter(e => audio23.canPlay(`stunt-${e}`));
      if (e.length && Math.random() < 0.7) {
        let t = ride2.position.clone();
        setTimeout(() => audio23.play(`stunt-${e[Math.random() * e.length | 0]}`, {
          pos: t,
          vol: 0.9
        }), 450);
      }
    }
    e.hud.stuntCard(T ? w ? `Unique stunt bonus!` : `Unique stunt jump` : ee ? `Dhool! ${ee > 1 ? ee + `x ` : ``}spin` : x > 22 ? `Dhool! Long jump` : `Dhool!`, `${T ? T + ` · ` : ``}Air ${f.toFixed(1)} s · ${Math.round(x)} m${S > 1.5 ? ` · ${S.toFixed(1)} m high` : ``}`, E);
  };
}
var AC = {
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
  jC = new Set([`hatchback`, `sedan`, `suv`, `taxi`]),
  vector13 = new N(),
  NC = new N(),
  PC = new N(),
  FC = new k(),
  IC = new N(),
  LC = new N(),
  RC = new N(),
  game = class e {
    r;
    q;
    static I;
    phys = new vehicle11();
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
    constructor(t, n) {
      this.r = t, this.q = n, e.I = this, this.hud = new hud16(document.getElementById(`ui`)), menus15(t), gltf2(t.renderer);
    }
    async boot() {
      let e = document.getElementById(`ui`),
        t = {
          page: Math.round(performance.now())
        },
        s = performance.now(),
        c = e => {
          let n = performance.now();
          t[e] = Math.round(n - s), s = n, recover5(e === `warmup` ? `loaded` : e);
        };
      addEventListener(`pagehide`, () => {
        if (t.total) return;
        let e = Object.keys(t);
        analytics5(`load_abandoned`, {
          done: e[e.length - 1],
          secs: +(performance.now() / 1e3).toFixed(1),
          hidden: document.hidden
        });
      }, {
        once: !0
      }), addEventListener(`pagehide`, () => {
        if (!t.total) return;
        let e = this.story,
          n = e?.current ? e.kit : null,
          r = this.playerPos;
        analytics5(`session_left`, {
          ...analytics4(),
          mission: e?.current?.id ?? null,
          step: n?.step ?? null,
          step_what: n?.stepWhat || null,
          goal_m: n?.goal ? Math.round(Math.hypot(n.goal.x - r.x, n.goal.z - r.z)) : null,
          ride: this.ride?.model.kind ?? null,
          stars: this.police.level,
          paused: this.paused,
          hidden: document.hidden,
          next: e?.save.next ?? null
        });
      }, {
        once: !0
      }), recover4() && menus25(`Putting you back where you were`);
      {
        let e = recover3();
        quality2() ? menus28(`<b>Heads up: this laptop may be short on memory 🙏</b>Benglooru is a big city to fit in a browser, and on laptops with 4 GB of memory it usually runs out of room while the city is being built. We’re making it lighter. You can still try: close other tabs and apps first.<small>A laptop with 8 GB or more, or a desktop PC, runs it today.</small>`) : e >= 2 ? menus28(`<b>We tried, but this laptop may not keep up yet 🙏</b>It’s not you, it’s us: Benglooru is a big city to fit in a browser. This is our first draft, made to see if people want it. We’re making it lighter, and building the full game for PC and phone. A newer laptop or a desktop PC should run it. <a href="https://benglooru.com/?pick" target="_blank" rel="noopener">Vote for the full version →</a>`) : e === 1 ? menus28(`<b>Your laptop ran out of breath last time 😅</b>We’re starting on the lightest graphics this time, which should help.<small>Tip: close other tabs and apps first.</small>`) : quality4() ? menus28(`<b>On a Mac? It’s smoother in Chrome 🙂</b>Benglooru runs noticeably smoother in Chrome than in Safari on the same Mac.<small>Safari works too, with more stutter.</small>`) : (quality3.tier === `lowest` || quality3.tier === `low`) && menus28(`<b>Big city, small laptop 🙂</b>The first load takes about 2 minutes. Grab a filter coffee, it’s worth it.<small>Next time is faster.</small>`);
      }
      menus30(e, 0.05, `Finding parking near 80 Feet Road...`), library10.on = !this.q.has(`nolate`);
      let u = Promise.all([library7(), city5(this.r)]);
      await Promise.all([this.phys.init(), u]), c(`models`);
      let d = Promise.all([character3(character13), vehicles6()]);
      d.catch(() => {}), menus30(e, 0.45, `Waiting for the water tanker...`), await VC();
      let h = await city9(this.r);
      this.cityParked = h.parked;
      {
        let e = this.r.scene.getObjectByName(`city`);
        e && Uo(e, e => e.name === `skyline panorama`);
      }
      this.headSpot = new se(16773334, 0, 42, 0.46, 0.65, 2), this.headSpot.castShadow = !1, this.r.scene.add(this.headSpot, this.headSpot.target), this.streaks = new Jo(this.r.scene), c(`city`), this.phys.addGround(map13), this.phys.addBoxes(h.colliders), query16(h.colliders, [...h.props, ...query5(city6.spots)]), npc15(), city7(this), vehicle6.fx = new camera2(this.r.scene), vehicle6.clock = () => this.time, player3.onFootfall = () => audio11(), player3.onShoulder = (e, t) => {
        for (let n of this.npcs) if (n.walker === e) {
          n.bumped(this.player.position, t);
          return;
        }
      }, this.phys.onImpact = e => this.impact(e), this.cityUpdate = h.update, this.cityPremake = h.premake, this.hud.minimap.setWorld(h.minimap.roads, h.minimap.buildings, map7.poly);
      let g = null;
      this.hud.minimap.onWaypointChange = e => {
        g?.removeFromParent(), g = e ? this.beacon(e.x, e.z, 3983040) : null;
      }, c(`world`), menus30(e, 0.7, `Auto driver says "one and a half". Haggling...`), await d, c(`people`), await VC(), this.weather = new weather2(this.r, this.q), this.weather.roofAt = (e, t, n) => this.phys.rayStatic({
        x: e,
        y: t + 0.2,
        z: n
      }, {
        x: 0,
        y: 1,
        z: 0
      }, 40) < 40, this.cam = new camera3(this.r.camera, this.phys);
      let character82 = character8({
        ...cast6.arjun,
        top: -1
      });
      this.r.scene.add(character82.root);
      let spawn2 = map10.spawn;
      this.player = new player3(this.phys, character82, new N(spawn2.x, 0.15, spawn2.z), vehicle5.PLAYER), this.player.onFall = e => {
        !this.locked && !this.camShot && !this.lockstep && (this.hurt(e), this.cam.kick(Math.min(0.6, e * 0.8)));
      }, this.cam.subject = this.player.rig.root, this.player.heading = (spawn2.ry ?? 0) + Math.PI / 2, this.cam.yaw = this.player.heading + Math.PI, this.tickers.add(eC(this)), this.tickers.add(nC(this)), this.tickers.add(e => {
        this.watchStuck(e);
      }), this.tickers.add(() => {
        Sf(this);
      }), this.tickers.add(this.slowTip()), this.tickers.add(this.liteNotice());
      {
        let e = dC(this);
        this.tickers.add(() => {
          e();
        });
      }
      {
        let e = kC(this);
        this.tickers.add(t => {
          e(t);
        });
      }
      this.tickers.add(e => {
        this.trafficEngines(e);
      });
      {
        let e = hC(this.r.scene, map10.drainInlet);
        this.tickers.add(t => {
          e(t, this.r.camera.position);
        });
      }
      addEventListener(`nu:unstuck`, () => this.unstick()), this.crowd = new npc24(this), this.traffic = new police3(this), this.life = new cm(this), this.police = new police4(this), this.story = new Vg(this), this.flood = new rh(this), this.combat = new RS(this), this.cheats = new jx(this, this.combat), this.goodies = new damage(this), new hS(this), this.acts = new $x(this), this.destruction = damage4(this), c(`systems`), await YS(this), es(this.r.renderer, this.r.scene, this.r.camera, this.r.composer.renderTarget1), c(`warmup`), t.total = Math.round(performance.now()), window.__boot = t, console.info(`[boot] ` + Object.entries(t).map(([e, t]) => `${e} ${t}`).join(` · `) + ` ms`), menus30(e, 1);
      let y = e => +((e ?? 0) / 1e3).toFixed(1);
      analytics3(`loaded`, {
        secs: y(t.total),
        models_s: y(t.models),
        city_s: y(t.city),
        warmup_s: y(t.warmup),
        hidden: document.hidden,
        warm_compile_s: KS.compile,
        warm_probe_s: KS.probe,
        warm_lamp_s: KS.lamp,
        warm_upload_s: KS.upload,
        programs: KS.programs,
        gpu: quality5(this.r.renderer.getContext())
      }), this.r.holdAuto(12e3), setTimeout(() => void JS().then(e => {
        e && analytics3(`late_warm`, e);
      }).catch(() => {}), 1500), Object.assign(window, {
        __game: this,
        __area: map13,
        __THREE: n,
        __tp: e => {
          let t = map10[e];
          this.ride && this.exitVehicle(), this.player.teleport(new N(t.x, 0.15, t.z), t.ry ?? 0), this.cam.snap();
        },
        __state: () => ({
          pos: this.playerPos.toArray().map(e => +e.toFixed(1)),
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
      }), this.q.has(`god`) && (this.hurt = () => {}), this.q.has(`audit`) && (await preload(() => import(`./audit-CAwuYqkI.js`).then(e => e.installAudit(this)), __vite__mapDeps([26, 3, 4, 5, 6, 27, 16, 11, 12, 10, 13, 14, 15, 9, 2, 1, 7, 17, 18, 19, 20, 21, 22, 23, 24, 25]), import.meta.url)), this.q.has(`perf`) && (await preload(() => import(`./perf-BdZwupmj.js`).then(e => e.installPerf(this, this.q.get(`perf`) !== `0`)), __vite__mapDeps([28, 17, 10, 13, 5, 3, 4, 6, 7, 18, 19, 2, 20, 21, 14, 9, 1, 11, 12, 15, 16, 22, 23, 24, 25]), import.meta.url)), this.q.has(`cine`) && (await preload(() => import(`./cine-XRwiqRT-.js`).then(e => e.installCine(this)), __vite__mapDeps([29, 30, 10, 5, 3, 4, 6, 31, 32, 17, 13, 7, 18, 19, 2, 20, 21, 14, 23, 9, 1, 11, 12, 15, 16, 22, 24, 25, 33]), import.meta.url));
    }
    cityUpdate = () => {};
    cityPremake = () => !1;
    openingAt = new N(map10.busStop?.x ?? 0, 0, map10.busStop?.z ?? 0);
    parked = new Map();
    cityParked = [];
    parkTimer = 0;
    vehicleNear(e, t, n) {
      for (let r of this.vehicles) if ((Math.abs(r.speed) > 0.5 || r === this.ride) && (r.position.x - e) ** 2 + (r.position.z - t) ** 2 < n * n) return !0;
      return !1;
    }
    occupied(e, t, n, r) {
      for (let i of this.vehicles) {
        if (r.has(i)) continue;
        let a = n + Math.hypot(i.model.half.x, i.model.half.z);
        if ((i.position.x - e) ** 2 + (i.position.z - t) ** 2 < a * a) return !0;
      }
      return !1;
    }
    streamParking(e) {
      if ((this.parkTimer -= e) > 0) return;
      this.parkTimer = 0.5;
      let t = this.playerPos,
        n = 0,
        r = 0,
        a = new Set(this.parked.values()),
        o = quality3.tier === `lowest`,
        s = o ? 70 : 110;
      map3.forEach((e, i) => {
        if (i % 3 == 2) return;
        let c = Math.hypot(e.x - t.x, e.z - t.z),
          l = this.parked.get(i);
        if (!o || i % 3 != 1 || l) {
          if (!l && c < s && (!(n >= 2) || (this.parkTimer = 0.1, 0)) && query2(e) && !this.vehicleNear(e.x, e.z, 6) && !this.occupied(e.x, e.z, e.kind === `two` ? 1 : 2.3, a)) {
            n++;
            let t = e.kind === `two` ? [`scooter`, `scooter`, `motorbike`, `delivery`] : e.kind === `auto` ? [`auto`] : [`hatchback`, `hatchback`, `sedan`, `suv`, `taxi`];
            this.parked.set(i, this.spawnVehicle(t[i % t.length], new N(e.x, 0, e.z), e.ry, i));
          } else if (l && c > 150) {
            if (r >= 4) {
              this.parkTimer = 0.1;
              return;
            }
            r++, l.position.distanceTo(NC.set(e.x, l.position.y, e.z)) < 3 && this.ride !== l && this.vehicles.has(l) && this.removeVehicle(l), this.parked.delete(i);
          }
        }
      }), this.cityParked.forEach((e, r) => {
        let i = -100 - r,
          o = Math.hypot(e.x - t.x, e.z - t.z),
          s = this.parked.get(i),
          c = e.kind === `bus` || e.kind === `schoolbus` || e.kind === `firetruck`,
          l = e.kind === `scooter` || e.kind === `motorbike` || e.kind === `delivery`;
        !s && o < 120 && n < 2 && query8(e.x, e.z, c ? 1.25 : l ? 0.4 : 0.95, c ? 5.4 : l ? 0.9 : 2.2, e.ry) && !this.vehicleNear(e.x, e.z, e.kind === `bus` || e.kind === `schoolbus` ? 9 : 2) && !this.occupied(e.x, e.z, e.kind === `bus` || e.kind === `schoolbus` ? 6.5 : 1, a) ? (n++, this.parked.set(i, this.spawnVehicle(e.kind, new N(e.x, e.y, e.z), e.ry, e.seed))) : s && o > 160 && (s.position.distanceTo(NC.set(e.x, s.position.y, e.z)) < 4 && this.ride !== s && this.vehicles.has(s) && this.removeVehicle(s), this.parked.delete(i));
      });
      let c = map10.mallBusStop;
      if (c) for (let e of [1, 2]) {
        let n = c.ry ?? 0,
          r = e === 1 ? -9 : 7,
          i = 1.6 + 2.2,
          o = c.x + Math.cos(n) * r - Math.sin(n) * i,
          s = c.z - Math.sin(n) * r - Math.cos(n) * i,
          l = Math.hypot(o - t.x, s - t.z),
          u = this.parked.get(-e);
        !u && l < 120 && !this.occupied(o, s, 6, a) ? this.parked.set(-e, this.spawnVehicle(`bus`, new N(o, 0, s), Math.atan2(Math.cos(n), -Math.sin(n)), 500 + e)) : u && l > 160 && (u.position.distanceTo(NC.set(o, u.position.y, s)) < 4 && this.ride !== u && this.vehicles.has(u) && this.removeVehicle(u), this.parked.delete(-e));
      }
    }
    async start() {
      let e = document.getElementById(`ui`);
      character3(), library3(this.r.scene, this.r.renderer), this.hud.show(!1);
      let t = this.pacer = new Ba(),
        n = recover2(e => this.frame(e), () => {
          input.endFrame(), this.r.render();
        }),
        r = !1;
      if (this.r.renderer.setAnimationLoop(e => {
        t.tick(e) && (this.hud.bigMapOpen && (r = !r) ? this.r.holdAuto(1500) : (this.r.paceMs = t.targetMs, t.halfOk = this.r.bottomed || !this.r.autoQuality && this.r.quality === `low`, t.workMs = this.r.gpuMs >= 0 ? Math.max(this.r.cpuMs, this.r.gpuMs) : -1, n(e)));
      }), npc19(map10.pg?.x ?? 0, map10.pg?.z ?? 0, map10.mall?.x ?? 1, map10.mall?.z ?? 1), !this.q.has(`skip`) && !recover4()) {
        this.attract = !0;
        let t = await menus13(e, this.story.hasProgress(), quality7(this.r.renderer.getContext()));
        t.fresh && this.story.newGame(), (t.quick || this.q.has(`quick`) || gf.jump) && (this.quickPlay = !0), this.attract = !1;
      }
      audio23.unlock(), audio23.music(`none`), audio23.attach(this);
      let i = this.r.renderer.domElement;
      i.addEventListener(`click`, () => !this.paused && input.lockPointer(i));
      let a = 0,
        o = document.exitPointerLock?.bind(document);
      o && (document.exitPointerLock = () => {
        a = performance.now(), o();
      });
      let s = () => {
        this.paused || this.attract || performance.now() - a < 400 || document.pointerLockElement || (!navigator.webdriver || this.q.has(`pausetest`)) && (hud8() || document.querySelector(`.nu-screen, .ph.is-in, .nu-cheatbox, .nu-choice:not(.picked), .nu-sheet, dialog[open]`) || this.pause());
      };
      document.addEventListener(`pointerlockchange`, s), addEventListener(`blur`, s), this.cam.snap(), this.hud.show(!0), this.story.begin(), recover7(this), recover8(this), window.__ready = !0, wf();
    }
    attract = !1;
    titleT = 0;
    quickPlay = !1;
    snapStreams() {
      art3.snap(), city6.refresh?.(), this.life?.snap(), window.__int?.snap();
      let e = this;
      e.parkTimer = 0;
    }
    spawnVehicle(e, t, n, r = 0) {
      let i = vehicles3(e, r);
      this.r.scene.add(i.root), [t.x, t.z] = query(t.x, t.z, i.half.x, i.half.z, n, 1.6, !0);
      let a = new vehicle6(this.phys, i, t, n);
      return a.seed = r, a.placedT = this.time, this.vehicles.add(a), a;
    }
    removeVehicle(e) {
      this.ride === e && this.exitVehicle(), this.vehicles.delete(e), e.dispose();
    }
    boarding = null;
    board = new Qa(this);
    ragdolls = new vehicle9(this.phys);
    limpHook = player3.limp = {
      start: (e, t) => this.ragdolls.start(e, t, this.r.camera.position, 3),
      flying: e => this.ragdolls.flying(e),
      lie: e => this.ragdolls.lie(e),
      rollOver: e => this.ragdolls.rollOver(e),
      release: e => this.ragdolls.release(e),
      drop: e => this.ragdolls.drop(e)
    };
    springs = new bo();
    *springRigs() {
      yield this.player.rig;
      for (let e of this.npcs) e.disposed || (yield e.rig);
    }
    doorOf(e, t = new N()) {
      let n = e.model.exit;
      for (let r of [1, -1]) {
        t.set(n.x * r, 0, n.z).applyQuaternion(e.quaternion).add(e.position);
        let i = NC.copy(t).sub(e.position).setY(0),
          a = i.length();
        if (this.phys.rayStatic(PC.copy(e.position).setY(e.position.y + 0.8), i.normalize(), a + 0.3) >= a + 0.3) break;
      }
      return t.y = this.phys.groundY(t.x, e.position.y + 1.5, t.z), t;
    }
    jackT = 0;
    jack(e) {
      let t = this.player,
        n = this.doorOf(e, new N());
      t.move.set(0, 0), t.heading = Math.atan2(e.position.x - t.position.x, e.position.z - t.position.z), t.rig.action(`shove`), this.hud.hint(null);
      let r = this.traffic.eject(e);
      if (r && !r.disposed) {
        let i = n.clone().sub(e.position).setY(0).normalize(),
          a = n.clone().addScaledVector(i, 0.9).setY(n.y + 0.1),
          o = Math.atan2(-i.x, -i.z);
        r.walker.teleport(a, o), r.rig.root.position.copy(a), r.rig.root.rotation.set(0, o, 0), r.rig.root.updateMatrixWorld(!0), r.takeHit(t.position, 0.08, i.multiplyScalar(7.8));
      }
      audio23.play(`door`, {
        pos: e.position
      }), this.jackT = 0.55;
      let i = this.time;
      this.tickers.add(() => this.time - i < 0.55 ? !1 : (this.jackT = 0, this.vehicles.has(e) && !this.ride && t.downT <= 0 && this.enterVehicle(e), !0));
    }
    pulledOut(e, t) {
      if (this.ride !== e) return;
      t.face(e.position.x, e.position.z), t.rig.action(`shove`), audio23.play(`door`, {
        pos: e.position
      }), audio23.play(`punch`, {
        pos: e.position,
        vol: 0.6
      });
      let n = this.doorOf(e, new N()).sub(e.position).setY(0);
      n.lengthSq() < 1e-4 && n.set(Math.sin(e.heading + Math.PI / 2), 0, Math.cos(e.heading + Math.PI / 2)), this.exitVehicle(), this.player.knockDown(n.normalize(), 3.5, 0.8), this.hurt(0.04, t.position), this.cam.kick(0.3);
    }
    ridden = new WeakSet();
    alarm(e) {
      e.model.indicate?.(2);
      let t = this.time,
        n = 0;
      this.police.addHeat(0.6, `car theft`), this.tickers.add(() => {
        if (!this.vehicles.has(e)) return !0;
        let r = this.time - t;
        return r >= n * 1.3 && n < 9 && (n++, audio23.play(`carAlarm`, {
          pos: e.position
        })), r > 11.7 && (e.model.indicate?.(0), !0);
      });
    }
    tuneRadio(e) {
      this.radioPicked = !0, this.radio = e, audio23.radio(e), jo(e), prefs2.v.radioAuto !== (e !== null) && prefs2.set({
        radioAuto: e !== null
      });
    }
    enterVehicle(e) {
      if (e.driver && e.driver !== this.player && e.driver instanceof npc16 && this.jackT <= 0 && !this.locked) {
        this.jack(e);
        return;
      }
      !e.driver && !this.ridden.has(e) && jC.has(e.model.kind) && !this.story?.current && !this.locked && Math.random() < 0.3 && this.alarm(e), this.ridden.add(e), analytics(`first_drive`, {
        vehicle: e.model.kind
      }), this.boarding = null, this.hud.hint(null), e.driver && e.driver !== this.player && this.traffic.eject(e), this.ride = e, e.driver = this.player;
      let t = this.player.rig,
        n = t.root.getWorldPosition(new N());
      this.player.setActive(!1);
      let r = e.model.seats[0];
      e.model.body.add(t.root), e.model.body.updateWorldMatrix(!0, !1), t.root.position.copy(e.model.body.worldToLocal(n)), t.root.rotation.set(0, 0, 0), this.player.loco = !1, t.anim = r.pose, dispatchEvent(new CustomEvent(`nu:vehname`, {
        detail: vehicles4[e.model.kind]
      })), this.board.mount(e);
      let i = AC[e.model.kind] ?? `car`;
      audio23.play(i === `auto` ? `autoStart` : i === `scooter` || i === `motorbike` ? `scooterStart` : `carStart`), this.engine?.stop(), this.engine = audio23.engine(i), this.radioTap = -1, this.radioPicked || (this.radio = prefs2.v.radioAuto ? 0 : null), this.radio !== null && !e.model.spec.twoWheeler && !(this.story.current && audio23.scoring() && !this.radioPicked) && audio23.radio(this.radio), e.onBump = (t, n) => {
        t >= 0.05 && !n && hud2.add(`potholes`), this.cam.kick(Math.min(0.45, t * 3)), audio23.play(t >= 0.05 || n && t > 0.03 ? `pothole` : `clunk`, {
          pos: e.position,
          vol: Math.min(0.8, 0.25 + t * 4)
        });
      }, e.onStall = t => {
        t ? (audio23.play(`splash`, {
          pos: e.position
        }), this.hud.toast(`Engine flooded! Get to shallower water and hold accelerate to restart.`)) : audio23.play(i === `auto` ? `autoStart` : i === `scooter` || i === `motorbike` ? `scooterStart` : `carStart`);
      };
      let a = Math.max(0, e.model.half.z - 2.4);
      this.cam.dist = Math.max(3.9, 2 + e.model.half.z * 1.25) + a * 0.9, this.cam.height = Math.max(0.8 + e.model.half.y * 1.1, e.model.half.y * 2 + 0.3) + a * 0.25, this.cam.recentre();
    }
    exitVehicle() {
      let e = this.ride;
      if (!e) return;
      this.board.stop();
      let t = this.player.rig,
        n = t.root.getWorldPosition(new N()),
        r = this.doorOf(e);
      this.r.scene.add(t.root), t.root.position.copy(n), this.player.setActive(!0), this.player.teleport(r, e.heading), this.player.glideFrom(n, 0.3), this.player.loco = !0, e.driver = null, e.onBump = null, e.controls = {
        throttle: 0,
        brake: 0,
        steer: 0,
        handbrake: !0
      }, this.mySiren && (this.mySiren = !1, e.model.siren?.(!1)), this.ride = null, this.engine?.stop(), this.engine = null, audio23.radio(null), audio23.play(`door`), this.cam.dist = 4.6, this.cam.height = 1.55, this.cam.recentre();
    }
    beacon(e, t, n = 16756782, r = !0) {
      let i = new we(),
        a = new O(n),
        o = {
          transparent: !0,
          depthWrite: !1,
          blending: 2,
          toneMapped: !1
        },
        s = new De({
          ...o,
          uniforms: {
            c: {
              value: a
            },
            t: {
              value: 0
            }
          },
          vertexShader: `varying vec2 u; void main(){ u = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
          fragmentShader: `uniform vec3 c; uniform float t; varying vec2 u; void main(){ float r = length(u) / 2.6; float ring = exp(-pow((r - 0.55) * 7.0, 2.0)); float pool = exp(-r * r * 3.5) * 0.5; float f = (ring * 0.9 + pool) * smoothstep(1.0, 0.8, r) * (0.9 + 0.1 * sin(t * 3.0)); gl_FragColor = vec4(c * f * 1.3, 1.0); }`
        }),
        c = new A(new _e(5.2, 5.2), s);
      c.rotation.x = -Math.PI / 2, c.position.y = 0.12;
      let l = new De({
          ...o,
          side: 2,
          uniforms: {
            c: {
              value: a
            },
            t: {
              value: 0
            }
          },
          vertexShader: `varying float y; varying vec3 n; varying vec3 v; varying float near; void main(){ y = position.y / ` + 16 .toFixed(1) + ` + 0.5; vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; near = 0.12 + 0.88 * smoothstep(3.5, 11.0, distance(cameraPosition.xz, o.xz)); vec4 mv = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
          fragmentShader: `uniform vec3 c; uniform float t; varying float y; varying vec3 n; varying vec3 v; varying float near; void main(){ float f = pow(abs(dot(normalize(n), normalize(v))), 2.8); float fade = pow(1.0 - y, 1.8) * smoothstep(0.0, 0.1, y); float a = f * fade * near * (0.36 + 0.04 * sin(t * 2.5 + y * 6.0)); gl_FragColor = vec4(c * a * 1.4, 1.0); }`
        }),
        u = new A(new j(1.1, 1.35, 16, 32, 1, !0), l);
      u.position.y = 8, u.renderOrder = 5;
      let d = new De({
          transparent: !0,
          depthWrite: !1,
          toneMapped: !1,
          side: 2,
          uniforms: {
            c: {
              value: a
            },
            t: {
              value: 0
            }
          },
          vertexShader: `varying float y; varying float k; varying float f; void main(){ y = position.y / ` + 160 .toFixed(1) + ` + 0.5; vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; float d = distance(cameraPosition.xz, o.xz); float s = clamp(d / 45.0, 1.0, 7.0); k = smoothstep(25.0, 55.0, d); vec4 mv = modelViewMatrix * vec4(position.x * s, position.y, position.z * s, 1.0); f = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`,
          fragmentShader: `uniform vec3 c; uniform float t; varying float y; varying float k; varying float f; void main(){ float yy = clamp(y, 0.0, 1.0); float a = clamp(k * pow(clamp(f, 0.001, 1.0), 0.7) * smoothstep(0.0, 0.04, yy) * pow(1.0 - yy, 0.8) * (0.5 + 0.06 * sin(t * 3.0)), 0.0, 1.0); gl_FragColor = vec4(c * 1.15, a); }`
        }),
        f = new A(new j(0.45, 0.45, 160, 12, 1, !0), d);
      return f.position.y = 80, f.renderOrder = 6, f.frustumCulled = !1, f.name = `pillar`, f.visible = r, i.add(c, u, f), i.name = `beacon`, i.position.set(e, 0, t), this.r.scene.add(i), this.tickers.add(e => {
        l.uniforms.t.value += e, s.uniforms.t.value += e, d.uniforms.t.value += e;
        let t = !i.parent;
        return t && (c.geometry.dispose(), u.geometry.dispose(), f.geometry.dispose()), t;
      }), i;
    }
    wanted = null;
    nearestVehicle(e = 3.5) {
      let t = null,
        n = e;
      for (let e of this.vehicles) {
        let r = e.position.distanceTo(this.player.position) - Math.max(e.model.half.x, e.model.half.z) * 0.6 - (e === this.wanted ? 1.5 : 0);
        r < n && !e.upsideDown && (n = r, t = e);
      }
      return t;
    }
    get playerPos() {
      return this.ride ? this.ride.position : this.player.position;
    }
    get playerHeading() {
      return this.ride ? this.ride.heading : this.player.heading;
    }
    addMoney(e) {
      this.money = Math.max(0, this.money + e), this.hud.setMoney(this.money), e > 0 && audio23.play(`cash`);
    }
    hurtFrom = new N(1e9, 0, 0);
    hurtMul = 1;
    hurt(e, t, n = !1) {
      if (this.locked && this.story.kit?.inScene) return;
      let r = this.hurtCooldown > 0;
      if (!(r && (!t || t.distanceTo(this.hurtFrom) < 0.8))) {
        if (this.hurtCooldown = 0.25, t && this.hurtFrom.copy(t), e *= this.hurtMul, this.health = Math.max(0, this.health - e), this.hud.setHealth(this.health), r) this.health <= 0 && player2(`wasted`, 1);else {
          if (player2(this.health <= 0 ? `wasted` : `hurt`, this.health <= 0 ? 1 : 0.75), this.cam.kick(e * 1.5), t && !n) {
            let n = LC.copy(t).applyMatrix4(this.r.camera.matrixWorldInverse);
            n.x * n.x + n.z * n.z > 0.09 && this.hud.hitDir(Math.atan2(n.x, -n.z), 0.5 + e * 4);
          }
          if (!this.ride && !n && this.player.rig.action(`hit`), t && !this.ride) {
            let e = this.player.position.clone().sub(t).setY(0).normalize().multiplyScalar(n ? 1 : 3);
            this.player.vel.add(e);
          }
        }
      }
    }
    frame(e, t = !1) {
      let n = performance.now(),
        r = e ?? n,
        i = t ? 0 : Math.min(Math.max(r - this.last, 0) / 1e3, 0.1);
      if (t || (this.last = r, this.lastDt = i), this.attract) {
        this.attractCam(i), this.r.render(), input.endFrame();
        return;
      }
      if (input.pressed(`Escape`) && !this.paused && !hud8() && (this.hud.bigMapOpen ? this.hud.bigMap(!1) : this.pause()), input.pressed(`KeyM`) && this.hud.bigMap(!this.hud.bigMapOpen), input.pressed(`KeyV`) && !this.paused && !this.camShot && this.hud.toast(this.cam.cycle(!!this.ride)), input.pressed(`KeyB`) && !this.paused && pf(e => this.hud.toast(e)), this.paused) {
        r - this.pauseDrawn > 95 && (this.pauseDrawn = r, this.r.holdAuto(1500), this.r.render()), input.endFrame();
        return;
      }
      if (this.lockstep && !(i = this.lockstep(i))) {
        t || (this.r.render(), input.endFrame());
        return;
      }
      this.hitStop > 0 && (this.hitStop -= i, i *= 0.08), i *= this.timeScale, this.time += i, t || analytics2(this.lastDt, this.r, this.pacer), this.hurtCooldown -= i, this.controlPlayer();
      let a = this.phys.update(i, e => {
        for (let t of this.vehicles) t.fixed(e);
        this.ride || this.player.fixed(e);
        for (let t of this.npcs) t.fixed(e);
        this.traffic.fixed(e);
      });
      this.collisions();
      {
        let e = this.ride;
        this.tipT = e && !this.board.busy && !this.throwCheck && this.bikeTipped(e) ? this.tipT + i : 0, e && this.tipT > 0.12 && (this.tipT = 0, this.board.thrown(e, Math.max(5, Math.abs(e.speed))));
      }
      vehicle6.eye.copy(this.r.camera.position), player3.eye.copy(this.r.camera.position), vehicle6.mine = this.ride, vehicle6.wet = this.weather.rain, vehicle6.night = this.r.lamps > 0.2;
      for (let e of this.vehicles) e.update(i, a);
      {
        let e = this.ride,
          t = !!e && e.headOn && this.vehicles.has(e);
        if (this.headSpot.intensity += ((t ? e.model.spec.twoWheeler ? 220 : 380 : 0) - this.headSpot.intensity) * Math.min(1, i * 12), e && this.headSpot.intensity > 1) {
          let t = e.forward(IC),
            n = e.model.half;
          this.headSpot.position.set(e.position.x + t.x * (n.z + 0.1), e.position.y + 0.75, e.position.z + t.z * (n.z + 0.1)), this.headSpot.target.position.set(this.headSpot.position.x + t.x * 22, e.position.y - 1.2, this.headSpot.position.z + t.z * 22), this.headSpot.target.updateMatrixWorld();
        }
      }
      this.streaks?.update(this.r.camera.position, this.weather.wet, this.r.lamps, this.vehicles), vehicle6.fx && (vehicle6.fx.update(i), vehicle6.fx.light.value = 1 - this.r.lamps * 0.6), this.ride ? this.player.rig.update(i, 0) : this.player.update(i, a), this.flood.frame(i), this.board.update(i);
      for (let e of this.npcs) e.update(i, a);
      this.ragdolls.update(i), this.springs.update(i, this.r.camera.position, this.springRigs()), this.streamParking(i), this.crowd.update(i), this.life.update(i), this.traffic.update(i), this.police.update(i);
      for (let e of this.tickers) try {
        e(i) && this.tickers.delete(e);
      } catch (t) {
        this.tickers.delete(e), recover6(`ticker`, t);
      }
      let o = input.mouse();
      this.combat.wheelCycles() && (o.wheel = 0), Co(this.cam, i, this.ride ? this.ride.heading : this.player.heading, o);
      let s = this.playerPos;
      if (this.camShot) {
        let e = this.camShot;
        e.t += i, this.cam.unfade();
        let t = this.r.camera;
        t.position.copy(e.from), e.move && t.position.lerp(e.move, Math.min(e.t / 8, 1)), t.lookAt(e.to), this.ride && this.engine?.set(Math.min(Math.abs(this.ride.speed) / this.ride.model.spec.topSpeed, 1), 0);
      } else if (this.ride) {
        let e = Math.abs(this.ride.speed);
        this.cam.lookBack = input.held(`KeyC`) && !this.locked, this.cam.update(i, this.board.camAt(this.ride.model.root.position), this.ride.heading, o, !0, e, this.ride.body.linvel(), this.ride), this.ride.skid > 0.45 && this.time > this.skidT && (audio23.play(`skid`, {
          pos: this.ride.position,
          vol: Math.min(1, this.ride.skid)
        }), this.skidT = this.time + 0.9), this.engine?.set(this.ride.stalled ? 0 : Math.min(e / this.ride.model.spec.topSpeed, 1), this.ride.stalled ? 0 : this.ride.controls.throttle), this.hud.speed(Math.round(e * 3.6));
      } else this.cam.lookBack = !1, this.cam.update(i, this.board.camAt(this.player.rig.root.position), this.player.heading, o, !1, 0, this.player.vel), this.hud.speed(null);
      this.camClip();
















































































































































































































































































































































































































































































