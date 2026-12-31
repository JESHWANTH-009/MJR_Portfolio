/**
 * The hero map. Plain WebGL 2: a haze pass, lit sphere impostors with depth of field, and dust.
 * Cool colours are the portfolio; the warm bead is the visitor's question.
 */
export type Vec3 = [number, number, number];

export interface Anchor {
  id: string;
  position: Vec3;
  color: Vec3;
}

export interface LabelPosition {
  id: string;
  x: number;
  y: number;
  depth: number;
}

const DIST = 10;
const FOCAL = 1.9;
const WARM: Vec3 = [1, 0.62, 0.27];
const FLOATS = 8; // x y z radius r g b glow

const PROJECT = `
uniform mat3 uRot; uniform vec2 uShift; uniform float uAspect, uPx, uScale;
const float DIST = ${DIST.toFixed(1)}; const float F = ${FOCAL.toFixed(2)};
vec4 project(vec3 p, out float z) {
  vec3 v = uRot * p * uScale; z = max(DIST - v.z, 0.6);
  return vec4(vec2(v.x * F / uAspect, v.y * F) / z + uShift, z / 20.0 - 1.0, 1.0);
}
float blur(float z) { return abs(1.0 / 9.2 - 1.0 / z) * uPx * 0.42; }`;

const HAZE_VS = `#version 300 es
in vec2 a; out vec2 uv; void main(){ uv = a; gl_Position = vec4(a, 1.0, 1.0); }`;
const HAZE_FS = `#version 300 es
precision highp float; in vec2 uv; out vec4 o;
uniform float uAspect, uTime, uForm; uniform vec2 uShift;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int i=0;i<5;i++){ s += a*n(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= 0.5; } return s; }
void main(){
  vec2 p = (uv - uShift) * vec2(uAspect, 1.0);
  float t = uTime * 0.018;
  vec2 q = vec2(fbm(p*1.3 + t), fbm(p*1.3 - t + 7.0));
  float d = fbm(p*1.5 + q*1.7 + t);
  float fall = exp(-dot(p, p) * 1.05);
  vec3 base = vec3(0.022, 0.036, 0.105);
  vec3 c = mix(vec3(0.08,0.17,0.62), vec3(0.36,0.24,0.86), smoothstep(-0.5, 0.7, p.x + q.x - 0.5));
  c = mix(c, vec3(0.12,0.62,0.78), smoothstep(0.45, 0.8, q.y) * 0.75);
  float dens = smoothstep(0.32, 0.86, d);
  vec3 col = base + c * dens * fall * (0.35 + 0.75 * uForm);
  col += vec3(0.5,0.6,1.0) * pow(dens, 3.0) * fall * 0.35 * uForm;
  col += (h(gl_FragCoord.xy) - 0.5) / 160.0;
  col = mix(col, vec3(0.0314,0.0510,0.1412), smoothstep(-0.45, -1.0, uv.y));
  o = vec4(col, 1.0);
}`;

const DUST_VS = `#version 300 es
precision highp float;
in vec3 aPos; in vec4 aCol; in float aSeed; out vec4 vCol;
uniform float uTime, uForm;
${PROJECT}
void main(){
  vec3 scatter = vec3(sin(aSeed*91.7), cos(aSeed*47.3), sin(aSeed*23.1+2.0)) * 7.0;
  float f = clamp(uForm * 1.5 - aSeed * 0.5, 0.0, 1.0); f = f*f*(3.0-2.0*f);
  vec3 p = mix(scatter, aPos, f);
  p += 0.07 * vec3(sin(uTime*0.4 + aSeed*60.0), cos(uTime*0.33 + aSeed*80.0), sin(uTime*0.29 + aSeed*40.0));
  float z; gl_Position = project(p, z);
  float s = 0.013 * F / z * uPx * (0.6 + aSeed); float b = min(blur(z), 26.0);
  gl_PointSize = max(s + b, 1.5);
  vCol = vec4(aCol.rgb, aCol.a * clamp(s*s / ((s+b)*(s+b)) * 1.6, 0.012, 1.0));
}`;
const DUST_FS = `#version 300 es
precision highp float; in vec4 vCol; out vec4 o;
void main(){ float r = length(gl_PointCoord*2.0-1.0); float a = smoothstep(1.0, 0.55, r); o = vec4(vCol.rgb * vCol.a * a, 0.0); }`;

const BEAD_VS = `#version 300 es
precision highp float;
in vec4 aPos; in vec4 aCol; out vec4 vCol; out float vSoft; out float vFog;
${PROJECT}
void main(){
  float z; gl_Position = project(aPos.xyz, z);
  float r = aPos.w * uScale * F / z * uPx; float b = min(blur(z), 40.0);
  float halo = 1.0 + aCol.a * 1.6;
  gl_PointSize = 2.0 * (r + b * 0.5 + 1.0) * halo;
  vSoft = clamp((b + 1.5) / (r + b * 0.5 + 1.0), 0.02, 1.0);
  vCol = aCol; vFog = smoothstep(8.0, 14.5, z);
}`;
const BEAD_FS = `#version 300 es
precision highp float; in vec4 vCol; in float vSoft, vFog; out vec4 o;
vec3 studio(vec3 d, vec3 tint){
  vec3 c = mix(vec3(0.015,0.025,0.08), vec3(0.10,0.17,0.42), smoothstep(-0.6, 0.9, d.y));
  float key = smoothstep(0.16,0.0, abs(d.x+0.45)-0.24) * smoothstep(0.16,0.0, abs(d.y-0.62)-0.17) * step(0.0, d.z);
  float strip = smoothstep(0.09,0.0, abs(d.x-0.78)-0.05) * smoothstep(0.3,0.0, abs(d.y)-0.45);
  return c + vec3(1.0,0.98,0.95)*key*2.4 + mix(vec3(0.6,0.8,1.0), tint, 0.5)*strip*1.3;
}
void main(){
  float halo = 1.0 + vCol.a * 1.6;
  vec2 q = (gl_PointCoord*2.0-1.0) * halo; q.y = -q.y;
  float r = length(q);
  float cover = 1.0 - smoothstep(1.0 - vSoft, 1.0, r);
  vec3 n = vec3(q, sqrt(max(1.0 - min(r*r, 1.0), 0.0)));
  vec3 L = normalize(vec3(-0.5, 0.75, 0.6));
  float dif = max(dot(n, L) * 0.6 + 0.4, 0.0);
  float fres = 0.05 + 0.95 * pow(1.0 - n.z, 4.0);
  vec3 refl = reflect(vec3(0,0,-1), n);
  vec3 through = refract(vec3(0,0,-1), n, 0.72);
  float caustic = pow(max(dot(normalize(vec3(0.5,-0.75,0.4)), n), 0.0), 3.0);
  vec3 tint = vCol.rgb;
  vec3 col = tint * tint * (0.10 + 0.50 * dif) + tint * caustic * 0.85;
  col += studio(through, tint) * tint * 0.35;
  col += studio(refl, tint) * (0.16 + fres);
  col += tint * vCol.a * (0.35 + 0.5 * n.z);
  col = col / (1.0 + col * 0.28);
  col = mix(col, vec3(0.05,0.085,0.24), vFog * 0.75);
  float glow = vCol.a * 0.55 * pow(max(1.0 - r / halo, 0.0), 2.4) * (1.0 - cover);
  o = vec4(col * cover + tint * glow, cover);
}`;

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  const cache = new Map<string, WebGLUniformLocation | null>();
  return {
    p,
    u(name: string) {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(p, name));
      return cache.get(name)!;
    },
  };
}

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export class EmbeddingScene {
  private gl: WebGL2RenderingContext;
  private haze; private dust; private bead;
  private vaoHaze; private vaoDust; private vaoBead; private vaoLink;
  private beadBuf: WebGLBuffer; private linkBuf: WebGLBuffer;
  private beads: Float32Array; private sorted: Float32Array; private order: number[];
  private depth: Float32Array;
  private links = new Float32Array(3 * 70 * FLOATS);
  private dustCount: number;
  private hits: number[] = [];
  private glow: Float32Array;
  private query: Vec3 = [0, -3, 5];
  private target: Vec3 = [0, 0, 1];
  private queryLife = 0;
  private raf = 0; private start = 0; private time = 0; private last = 0;
  private pointer = [0, 0]; private eased = [0, 0];
  private rot = new Float32Array(9);
  private w = 1; private h = 1; private shift: [number, number] = [0, 0]; private scale = 1;
  private visible = true;

  constructor(
    private canvas: HTMLCanvasElement,
    private anchors: Anchor[],
    private still: boolean,
    private onLabels: (labels: LabelPosition[]) => void,
  ) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL 2 unavailable');
    this.gl = gl;
    this.haze = program(gl, HAZE_VS, HAZE_FS);
    this.dust = program(gl, DUST_VS, DUST_FS);
    this.bead = program(gl, BEAD_VS, BEAD_FS);
    const rnd = random(7);
    const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.0;
    const small = window.innerWidth < 768;

    // Dust: most of it gathers around anchors, some bridges two of them, some is ambient.
    this.dustCount = small ? 5000 : 13000;
    const dust = new Float32Array(this.dustCount * FLOATS);
    for (let i = 0; i < this.dustCount; i++) {
      const a = anchors[Math.floor(rnd() * anchors.length)];
      const b = anchors[Math.floor(rnd() * anchors.length)];
      const kind = rnd();
      const t = kind < 0.45 ? 0 : rnd();
      const spread = kind < 0.45 ? 0.75 : kind < 0.8 ? 0.16 : 3.6;
      const bend = Math.sin(t * Math.PI) * 0.7;
      const c = t < 0.5 ? a.color : b.color;
      dust.set(
        [
          lerp(a.position[0], b.position[0], t) * (1 + bend * 0.25) + gauss() * spread,
          lerp(a.position[1], b.position[1], t) + bend * 0.5 + gauss() * spread,
          lerp(a.position[2], b.position[2], t) + gauss() * spread,
          c[0], c[1], c[2], 0.3 + rnd() * 0.6, rnd(),
        ],
        i * FLOATS,
      );
    }

    // Beads: one per anchor, plus small satellites, plus the question.
    const satellites = small ? 110 : 260;
    const n = anchors.length + satellites + 1;
    this.beads = new Float32Array(n * FLOATS);
    this.sorted = new Float32Array(n * FLOATS);
    this.depth = new Float32Array(n);
    this.order = Array.from({ length: n }, (_, i) => i);
    this.glow = new Float32Array(anchors.length);
    anchors.forEach((a, i) => this.beads.set([...a.position, 0.27 + rnd() * 0.12, ...a.color, 0], i * FLOATS));
    for (let i = 0; i < satellites; i++) {
      const a = anchors[Math.floor(rnd() * anchors.length)];
      const s = i % 6 === 0 ? 3.2 : 0.95;
      this.beads.set(
        [a.position[0] + gauss() * s, a.position[1] + gauss() * s, a.position[2] + gauss() * s, 0.018 + Math.pow(rnd(), 3) * 0.13, ...a.color, 0],
        (anchors.length + i) * FLOATS,
      );
    }

    const quad = gl.createBuffer()!;
    this.vaoHaze = gl.createVertexArray()!;
    gl.bindVertexArray(this.vaoHaze);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.attrib(this.haze.p, 'a', 2, 8, 0);

    const layout = (buf: WebGLBuffer, prog: WebGLProgram, dustLike: boolean) => {
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      this.attrib(prog, 'aPos', dustLike ? 3 : 4, 32, 0);
      this.attrib(prog, 'aCol', 4, 32, dustLike ? 12 : 16);
      if (dustLike) this.attrib(prog, 'aSeed', 1, 32, 28);
      return vao;
    };
    const dustBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, dustBuf);
    gl.bufferData(gl.ARRAY_BUFFER, dust, gl.STATIC_DRAW);
    this.vaoDust = layout(dustBuf, this.dust.p, true);
    this.beadBuf = gl.createBuffer()!;
    this.vaoBead = layout(this.beadBuf, this.bead.p, false);
    this.linkBuf = gl.createBuffer()!;
    this.vaoLink = layout(this.linkBuf, this.dust.p, true);

    this.resize();
    if (still) this.draw(0, 1);
    else this.play();
  }

  private attrib(p: WebGLProgram, name: string, size: number, stride: number, offset: number) {
    const loc = this.gl.getAttribLocation(p, name);
    if (loc < 0) return;
    this.gl.enableVertexAttribArray(loc);
    this.gl.vertexAttribPointer(loc, size, this.gl.FLOAT, false, stride, offset);
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = w; this.h = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    const wide = w >= 1024;
    this.shift = wide ? [0.4, 0.06] : [0.08, 0.5];
    this.scale = wide ? Math.min(1, (w / h) / 1.6) : Math.min(0.72, Math.max(0.42, (w / h) * 0.95));
    if (this.still) this.draw(0, 1);
  }

  setPointer(x: number, y: number) { this.pointer = [x, y]; }

  setVisible(v: boolean) {
    this.visible = v;
    if (v && !this.still && !this.raf) this.play();
  }

  /** Send a question in and link it to the anchors it matched. */
  ask(ids: string[]) {
    this.hits = ids.map((id) => this.anchors.findIndex((a) => a.id === id)).filter((i) => i >= 0);
    if (this.hits.length) {
      const c: Vec3 = [0, 0, 0];
      this.hits.forEach((i) => this.anchors[i].position.forEach((v, k) => (c[k] += v / this.hits.length)));
      const single = this.hits.length === 1;
      this.target = [c[0] * 0.8 - (single ? 0.9 : 0.1), c[1] * 0.8 - (single ? 0.6 : 0.2), c[2] + 1.1];
      this.query = [-3.2, -2.8, 4];
      this.queryLife = 0.001;
    } else this.queryLife = 0;
    if (this.still) {
      this.query = this.target;
      this.glow.fill(0);
      this.hits.forEach((i) => (this.glow[i] = 1));
      this.queryLife = this.hits.length ? 1 : 0;
      this.draw(0, 1);
    }
  }

  private play = () => {
    this.last = performance.now();
    if (!this.start) this.start = this.last;
    const loop = (now: number) => {
      if (!this.visible || document.hidden) { this.raf = 0; return; }
      const dt = Math.min((now - this.last) / 1000, 0.05);
      this.last = now;
      this.time += dt;
      this.step(dt);
      this.draw(this.time, Math.min(this.time / 2.6, 1));
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  };

  resume = () => { if (!this.still && !this.raf && this.visible && !document.hidden) this.play(); };

  private step(dt: number) {
    const k = 1 - Math.exp(-dt * 2.6);
    this.eased[0] += (this.pointer[0] - this.eased[0]) * k;
    this.eased[1] += (this.pointer[1] - this.eased[1]) * k;
    if (this.queryLife > 0) {
      this.queryLife = Math.min(1, this.queryLife + dt * 0.75);
      for (let i = 0; i < 3; i++) this.query[i] += (this.target[i] - this.query[i]) * k;
    }
    for (let i = 0; i < this.glow.length; i++) {
      const on = this.hits.includes(i) && this.queryLife > 0.45 ? 1 : 0;
      this.glow[i] += (on - this.glow[i]) * k;
    }
  }

  private draw(t: number, form: number) {
    const { gl } = this;
    if (gl.isContextLost()) return;
    const ry = Math.sin(t * 0.09) * 0.38 + this.eased[0] * 0.22;
    const rx = 0.16 + Math.sin(t * 0.07) * 0.08 - this.eased[1] * 0.14;
    const [cy, sy, cx, sx] = [Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx)];
    // Column-major Rx * Ry
    this.rot.set([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
    const aspect = this.w / this.h;
    const ease = 1 - Math.pow(1 - form, 3);

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    const setup = (prog: ReturnType<typeof program>) => {
      gl.useProgram(prog.p);
      gl.uniformMatrix3fv(prog.u('uRot'), false, this.rot);
      gl.uniform2f(prog.u('uShift'), this.shift[0], this.shift[1]);
      gl.uniform1f(prog.u('uAspect'), aspect);
      gl.uniform1f(prog.u('uPx'), this.canvas.height / 2);
      gl.uniform1f(prog.u('uScale'), this.scale);
      gl.uniform1f(prog.u('uTime'), t);
      gl.uniform1f(prog.u('uForm'), ease);
    };
    setup(this.haze);
    gl.bindVertexArray(this.vaoHaze);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    setup(this.dust);
    gl.bindVertexArray(this.vaoDust);
    gl.drawArrays(gl.POINTS, 0, this.dustCount);

    // Links: warm grains travelling from the question to each match.
    if (this.queryLife > 0.35 && this.hits.length) {
      const fade = Math.min((this.queryLife - 0.35) * 2, 1);
      this.links.fill(0);
      this.hits.slice(0, 3).forEach((hit, h) => {
        const to = this.anchors[hit].position;
        for (let i = 0; i < 70; i++) {
          const u = ((i / 70 + t * 0.06) % 1) * fade;
          const lift = Math.sin(u * Math.PI) * 0.35;
          this.links.set(
            [lerp(this.query[0], to[0], u), lerp(this.query[1], to[1], u) + lift, lerp(this.query[2], to[2], u), ...WARM, 1, 0.75],
            (h * 70 + i) * FLOATS,
          );
        }
      });
      gl.bindVertexArray(this.vaoLink);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.linkBuf);
      gl.bufferData(gl.ARRAY_BUFFER, this.links, gl.DYNAMIC_DRAW);
      gl.uniform1f(this.dust.u('uForm'), 1.4);
      gl.drawArrays(gl.POINTS, 0, Math.min(this.hits.length, 3) * 70);
    }

    // Beads, back to front so soft edges blend correctly.
    const { beads, depth, order, sorted, rot } = this;
    const count = order.length;
    const q = (count - 1) * FLOATS;
    beads.set([...this.query, this.queryLife > 0 ? 0.2 : 0, ...WARM, this.queryLife > 0 ? 0.9 : 0], q);
    for (let i = 0; i < count; i++) {
      const o = i * FLOATS;
      depth[i] = rot[2] * beads[o] + rot[5] * beads[o + 1] + rot[8] * beads[o + 2];
    }
    order.sort((a, b) => depth[a] - depth[b]);
    let used = 0;
    for (const i of order) {
      const o = i * FLOATS;
      if (beads[o + 3] === 0) continue;
      const at = used++ * FLOATS;
      sorted.set(beads.subarray(o, o + FLOATS), at);
      if (i < count - 1) sorted[at + 3] *= ease;
      if (i < this.glow.length) {
        sorted[at + 3] *= 1 + this.glow[i] * 0.25;
        sorted[at + 7] = this.glow[i];
      }
    }
    setup(this.bead);
    gl.bindVertexArray(this.vaoBead);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.beadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sorted, gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.POINTS, 0, used);

    this.onLabels(
      this.anchors.map((a) => {
        const [x, y, z] = a.position;
        const v = [0, 1, 2].map((r) => (rot[r] * x + rot[r + 3] * y + rot[r + 6] * z) * this.scale);
        const d = DIST - v[2];
        return {
          id: a.id,
          x: (((v[0] * FOCAL) / aspect / d + this.shift[0]) * 0.5 + 0.5) * this.w,
          y: (0.5 - ((v[1] * FOCAL) / d + this.shift[1]) * 0.5) * this.h,
          depth: d,
        };
      }),
    );
  }

  dispose() {
    this.visible = false;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
}
