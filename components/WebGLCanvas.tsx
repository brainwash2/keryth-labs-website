'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', onChange);
  return () => mediaQuery.removeEventListener('change', onChange);
}

function getMotionPreferenceSnapshot() {
  return !window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerMotionPreferenceSnapshot() {
  return false;
}

export function WebGLCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const motionAllowed = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreferenceSnapshot
  );
  const motionAllowed = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreferenceSnapshot,
    getServerMotionPreferenceSnapshot
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionAllowed) return;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: true,
        premultipliedAlpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      gl = null;
    }

    if (!gl) return;

    // Detect software WebGL (e.g. SwiftShader) to cap particle count & FPS safely
    let isSoftwareGl = false;
    try {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
        isSoftwareGl = /swiftshader|llvmpipe|software|mesa/i.test(renderer);
      }
    } catch {
      isSoftwareGl = false;
    }

    let rafId = 0;
    let disposed = false;
    const buffers: WebGLBuffer[] = [];
    const shaders: WebGLShader[] = [];
    const programs: WebGLProgram[] = [];
    const textures: WebGLTexture[] = [];
    const framebuffers: WebGLFramebuffer[] = [];
    let resizeHandler: (() => void) | null = null;
    let pointerMoveHandler: ((event: PointerEvent) => void) | null = null;
    let pointerLeaveHandler: (() => void) | null = null;
    let visibilityChangeHandler: (() => void) | null = null;
    const buffers: WebGLBuffer[] = [];
    const shaders: WebGLShader[] = [];
    const programs: WebGLProgram[] = [];
    const textures: WebGLTexture[] = [];
    const framebuffers: WebGLFramebuffer[] = [];
    let resizeHandler: (() => void) | null = null;
    let pointerMoveHandler: ((event: PointerEvent) => void) | null = null;
    let pointerLeaveHandler: (() => void) | null = null;
    let visibilityChangeHandler: (() => void) | null = null;

    const cleanup = () => {
      if (disposed) return;
      disposed = true;

      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }

      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      if (pointerMoveHandler) window.removeEventListener('pointermove', pointerMoveHandler);
      if (pointerLeaveHandler) document.removeEventListener('pointerleave', pointerLeaveHandler);
      if (visibilityChangeHandler) document.removeEventListener('visibilitychange', visibilityChangeHandler);

      if (gl) {
        // Unbind first so deleted objects are not left as active WebGL state.
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(null);

        for (const buffer of buffers) gl.deleteBuffer(buffer);
        for (const framebuffer of framebuffers) gl.deleteFramebuffer(framebuffer);
        for (const texture of textures) gl.deleteTexture(texture);
        for (const program of programs) gl.deleteProgram(program);
        for (const shader of shaders) gl.deleteShader(shader);
      }

      canvas.classList.remove('on');
    };

    const cleanup = () => {
      if (disposed) return;
      disposed = true;

      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }

      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      if (pointerMoveHandler) window.removeEventListener('pointermove', pointerMoveHandler);
      if (pointerLeaveHandler) document.removeEventListener('pointerleave', pointerLeaveHandler);
      if (visibilityChangeHandler) document.removeEventListener('visibilitychange', visibilityChangeHandler);

      if (gl) {
        // Unbind first so deleted objects are not left as active WebGL state.
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(null);

        for (const buffer of buffers) gl.deleteBuffer(buffer);
        for (const framebuffer of framebuffers) gl.deleteFramebuffer(framebuffer);
        for (const texture of textures) gl.deleteTexture(texture);
        for (const program of programs) gl.deleteProgram(program);
        for (const shader of shaders) gl.deleteShader(shader);
      }

      canvas.classList.remove('on');
    };

    try {
      const small = Math.min(window.innerWidth, window.innerHeight) < 700;
      // Keep the particle field expressive while scaling the frame budget for smaller screens and software GPUs.
      const N = isSoftwareGl ? 2800 : small ? 6500 : 14000;
      const minimumFrameInterval = isSoftwareGl ? 48 : small ? 1000 / 30 : 1000 / 48;

      const S = new Float32Array(N * 3);
      const T = new Float32Array(N * 3);
      const G = new Float32Array(N * 3);
      const RND = new Float32Array(N);
      const GA = Math.PI * (3 - Math.sqrt(5));

      const gauss = () => {
        let u = 0;
        let v = 0;
        while (!u) u = Math.random();
        while (!v) v = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2831853 * v);
      };

      for (let i = 0; i < N; i++) {
        const y = 1 - (2 * (i + 0.5)) / N;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const th = i * GA;
        S[i * 3] = Math.cos(th) * r;
        S[i * 3 + 1] = y;
        S[i * 3 + 2] = Math.sin(th) * r;

        const u = Math.random() * 6.2831853;
        const v = Math.random() * 6.2831853;
        const R = 1.05;
        const rr = 0.36 + gauss() * 0.02;
        T[i * 3] = (R + rr * Math.cos(v)) * Math.cos(u);
        T[i * 3 + 1] = rr * Math.sin(v);
        T[i * 3 + 2] = (R + rr * Math.cos(v)) * Math.sin(u);

        const arm = i % 3;
        const t = Math.pow(Math.random(), 0.8);
        const rad = 0.08 + t * 1.75;
        const spread = (1 - t * 0.55) * 0.32;
        const a = arm * 2.0944 + rad * 2.3 + gauss() * spread;
        G[i * 3] = Math.cos(a) * rad + gauss() * 0.03;
        G[i * 3 + 1] = gauss() * 0.05 * (1.2 - t);
        G[i * 3 + 2] = Math.sin(a) * rad + gauss() * 0.03;

        RND[i] = Math.random();
      }

      const VS = `precision highp float;
        attribute vec3 aS, aT, aG, aOff;
        attribute float aR;
        uniform mat3 uRot;
        uniform vec3 uT;
        uniform float uF, uAspect, uTime, uPx, uScale, uM, uDim;
        varying float vL;
        float stag(float k, float r) { return smoothstep(0., 1., clamp(k * 1.5 - r * .5, 0., 1.)); }
        void main() {
          float s1 = stag(clamp(uM, 0., 1.), aR);
          float s2 = stag(clamp(uM - 1., 0., 1.), aR);
          vec3 d = aS;
          float n = sin(d.x * 3.1 + uTime * .5) * sin(d.y * 2.7 - uTime * .4) + .6 * sin(d.z * 4.3 + d.x * 1.7 + uTime * .3);
          vec3 p = mix(mix(aS * (1. + .11 * n), aT, s1), aG, s2) * uScale;
          vec3 v = uRot * p + uT + aOff;
          float z = -v.z;
          gl_Position = vec4(v.x * uF / uAspect, v.y * uF, 0., z);
          float og = clamp(length(aOff) * 4., 0., 1.);
          gl_PointSize = max(1.45 * uPx * (6. / z), 1.1 * uPx) * (1. + og * .7);
          vec3 nn = normalize(uRot * mix(d, normalize(p + vec3(0., .0001, 0.)), max(s1, s2)));
          float diff = max(dot(nn, normalize(vec3(-.4, .6, .7))), 0.);
          float front = smoothstep(-.5, .5, nn.z);
          float base = (.22 + .78 * diff) * (.3 + .7 * front);
          float gr = length(aG.xz);
          base = mix(base, .35 + .65 * (1. - clamp(gr / 1.9, 0., 1.)), s2);
          vL = (base * (.45 + .55 * aR) * 1.25 + og * .55) * uDim;
        }`;

      const FS = `precision mediump float;
        varying float vL;
        void main() {
          vec2 q = gl_PointCoord - .5;
          float d = length(q);
          if (d > .5) discard;
          float a = vL * smoothstep(.5, .06, d);
          gl_FragColor = vec4(vec3(.86, .64, .49) * a, a);
        }`;

      const compileShader = (type: number, src: string) => {
        const shader = gl!.createShader(type);
        if (!shader) throw new Error('Shader creation failed');
        shaders.push(shader);
        shaders.push(shader);
        gl!.shaderSource(shader, src);
        gl!.compileShader(shader);
        if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
          throw new Error(gl!.getShaderInfoLog(shader) || 'Shader compile error');
        }
        return shader;
      };

      const prog = gl.createProgram();
      if (!prog) throw new Error('Program creation failed');
      programs.push(prog);
      gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(prog) || 'Program link error');
      }
      gl.useProgram(prog);

      const bindAttr = (name: string, data: Float32Array, size: number, usage?: number) => {
        const b = gl!.createBuffer();
        if (!b) throw new Error(`Buffer creation failed for ${name}`);
        buffers.push(b);
        if (!b) throw new Error(`Buffer creation failed for ${name}`);
        buffers.push(b);
        gl!.bindBuffer(gl!.ARRAY_BUFFER, b);
        gl!.bufferData(gl!.ARRAY_BUFFER, data, usage || gl!.STATIC_DRAW);
        const loc = gl!.getAttribLocation(prog, name);
        gl!.enableVertexAttribArray(loc);
        gl!.vertexAttribPointer(loc, size, gl!.FLOAT, false, 0, 0);
        return b;
      };

      bindAttr('aS', S, 3);
      bindAttr('aT', T, 3);
      bindAttr('aG', G, 3);
      bindAttr('aR', RND, 1);

      const OFF = new Float32Array(N * 3);
      const VEL = new Float32Array(N * 3);
      const offBuf = bindAttr('aOff', OFF, 3, gl.DYNAMIC_DRAW);

      const U: Record<string, WebGLUniformLocation | null> = {};
      for (const n of ['uRot', 'uT', 'uF', 'uAspect', 'uTime', 'uPx', 'uScale', 'uM', 'uDim']) {
        U[n] = gl.getUniformLocation(prog, n);
      }

      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      // Liquid glass metaball drops pass
      const QFS = `precision highp float;
        uniform sampler2D uTex;
        uniform vec2 uRes;
        uniform vec3 uB[5];
        uniform float uK, uAmt, uDisp, uEdge, uTime, uPx;
        float smin(float a, float b, float k) {
          float h = clamp(.5 + .5 * (b - a) / k, 0., 1.);
          return mix(b, a, h) - k * h * (1. - h);
        }
        float sdf(vec2 p) {
          float d = 1e4;
          for (int i = 0; i < 5; i++) {
            vec3 b = uB[i];
            if (b.z > .5) d = smin(d, length(p - b.xy) - b.z, uK);
          }
          return d;
        }
        void main() {
          vec2 p = gl_FragCoord.xy;
          vec4 bg = texture2D(uTex, p / uRes);
          float d = sdf(p);
          if (d > uEdge * 1.6) { gl_FragColor = bg; return; }
          float sh = d > 0. ? (1. - smoothstep(0., uEdge * 1.4, sdf(p + vec2(0., uEdge * .4)))) * .6 : 0.;
          vec2 e = vec2(uPx, 0.);
          vec2 g = vec2(sdf(p + e) - sdf(p - e), sdf(p + e.yx) - sdf(p - e.yx));
          vec2 n = g / max(length(g), 1e-4);
          float t = clamp(-d / uEdge, 0., 1.);
          float h = sqrt(1. - (1. - t) * (1. - t));
          float bend = (1. - h) * (1. - h);
          vec2 off = -n * bend * uDisp;
          vec3 col = vec3(
            texture2D(uTex, (p + off) / uRes).r,
            texture2D(uTex, (p + off * 1.16) / uRes).g,
            texture2D(uTex, (p + off * 1.32) / uRes).b
          );
          col = col * 1.12 + vec3(0.045, 0.026, 0.016);
          vec3 N = normalize(vec3(n * (1. - h), h + .02));
          float fres = pow(1. - max(N.z, 0.), 2.4);
          float env = smoothstep(-.1, .8, dot(N, normalize(vec3(-.5, .8, .4))));
          float spec = pow(max(dot(N, normalize(vec3(-.45, .75, .55))), 0.), 28.);
          float soft = pow(max(dot(N, normalize(vec3(.35, -.6, .65))), 0.), 6.);
          vec3 irid = vec3(1.0, 0.76, 0.58) * (.72 + .28 * cos(6.28318 * (fres * .9 + uTime * .05)));
          float caus = (1. - h) * (1. - h) * max(dot(n, vec2(.62, -.78)), 0.);
          col += env * fres * .78 + irid * (fres * .20 + caus * .28) + vec3(soft * .22 + spec + caus * .30);
          col *= 1. - .4 * (1. - h) * max(-n.y, 0.) * (1. - fres * .5);
          float line = 1. - smoothstep(0., 1.4 * uPx, abs(d));
          col += vec3(.5) * line * (.3 + .7 * max(dot(n, vec2(-.55, .83)), 0.));
          float cov = smoothstep(uPx, -uPx, d) * uAmt;
          vec3 o = mix(bg.rgb * (1. - sh * uAmt), col, cov);
          gl_FragColor = vec4(o, clamp(max(bg.a * (1. - sh * uAmt), max(o.r, max(o.g, o.b))), 0., 1.));
        }`;

      let qprog: WebGLProgram | null = null;
      let tex: WebGLTexture | null = null;
      let fb: WebGLFramebuffer | null = null;
      let fbOK = false;
      const qU: Record<string, WebGLUniformLocation | null> = {};

      try {
        qprog = gl.createProgram();
        if (!qprog) throw new Error('Metaball program creation failed');
        programs.push(qprog);
        gl.attachShader(
          qprog,
          compileShader(gl.VERTEX_SHADER, 'attribute vec2 aP;void main(){gl_Position=vec4(aP,0.,1.);}')
        );
        gl.attachShader(qprog, compileShader(gl.FRAGMENT_SHADER, QFS));
        gl.bindAttribLocation(qprog, 7, 'aP');
        gl.linkProgram(qprog);
        if (gl.getProgramParameter(qprog, gl.LINK_STATUS)) {
          for (const n of ['uTex', 'uRes', 'uB', 'uK', 'uAmt', 'uDisp', 'uEdge', 'uTime', 'uPx']) {
            qU[n] = gl.getUniformLocation(qprog, n);
          }
          const qb = gl.createBuffer();
          if (!qb) throw new Error('Metaball quad buffer creation failed');
          buffers.push(qb);
          if (!qb) throw new Error('Metaball quad buffer creation failed');
          buffers.push(qb);
          gl.bindBuffer(gl.ARRAY_BUFFER, qb);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          gl.enableVertexAttribArray(7);
          gl.vertexAttribPointer(7, 2, gl.FLOAT, false, 0, 0);
          tex = gl.createTexture();
          if (tex) textures.push(tex);
          if (tex) textures.push(tex);
          fb = gl.createFramebuffer();
          if (fb) framebuffers.push(fb);
          if (fb) framebuffers.push(fb);
        } else {
          qprog = null;
        }
      } catch {
        qprog = null;
      }

      const F = 1 / Math.tan((16 * Math.PI) / 180);
      const CZ = 6;
      let W = 1;
      let H = 1;
      let DPR = 1;
      let aspect = 1;
      let scale = 1;
      let baseX = 0;
      let baseY = 0;
      const Tv = [0, 0, -CZ];

      const allocFB = () => {
        if (!qprog || !gl || !tex || !fb) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        fbOK = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      };

      const layout = () => {
        W = window.innerWidth;
        H = window.innerHeight;
        aspect = W / Math.max(1, H);
        DPR = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);
        canvas.width = Math.round(W * DPR);
        canvas.height = Math.round(H * DPR);
        gl!.viewport(0, 0, canvas.width, canvas.height);
        const hh = CZ / F;
        const hw = hh * aspect;
        if (aspect < 1) {
          baseX = 0;
          baseY = hh * 0.78;
          scale = Math.min(hh * 0.18, hw * 0.58);
        } else {
          baseX = hw * 0.36;
          baseY = hh * 0.12;
          scale = Math.min(hh * 0.62, hw * 0.34);
        }
        allocFB();
      };

      resizeHandler = layout;
      resizeHandler = layout;
      window.addEventListener('resize', layout);
      layout();

      let target = 0;
      let m = 0;
      let dim = 1;
      const pickShape = () => {
        const c = window.innerHeight * 0.5;
        const sections = document.querySelectorAll<HTMLElement>('[data-shape]');
        let s = 0;
        sections.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top <= c && r.bottom > c) {
            s = Number(el.dataset.shape || 0);
          }
        });
        target = s;
      };

      let mx = -1e4;
      let my = -1e4;
      let pmx = -1e4;
      let pmy = -1e4;
      let mvx = 0;
      let mvy = 0;
      let on = false;
      let lastPointerMoveAt = 0;
      let lastPointerMoveAt = 0;
      let tx = 0;
      let ty = 0;

      const onPointerMove = (e: PointerEvent) => {
        mx = e.clientX;
        my = e.clientY;
        on = true;
        lastPointerMoveAt = performance.now();
        lastPointerMoveAt = performance.now();
        tx = mx / W - 0.5;
        ty = my / H - 0.5;
      };
      const onPointerLeave = () => {
        on = false;
      };

      pointerMoveHandler = onPointerMove;
      pointerLeaveHandler = onPointerLeave;
      pointerMoveHandler = onPointerMove;
      pointerLeaveHandler = onPointerLeave;
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);

      const DB = new Float32Array(15);
      const ORB = [
        [0.56, 0.42, 0.23, 0.31, 0, 1.7, 0.36],
        [0.8, 0.6, 0.19, 0.14, 2.1, 0.4, 0.27],
        [0.46, 0.76, 0.31, 0.21, 4, 3.1, 0.2],
        [0.92, 0.4, 0.13, 0.26, 1.2, 5.2, 0.15],
      ];
      let dpx = 0;
      let dpy = 0;
      let dvx = 0;
      let dvy = 0;
      let dInit = false;
      let gSz = 1;
      let gRs = 1;
      const introStart = performance.now();

      const backOut = (x: number) => {
        const c = 1.70158;
        const y = x - 1;
        return 1 + (c + 1) * y * y * y + c * y * y;
      };

      const updateDrops = (now: number, heroK: number) => {
        if (!qprog || !fbOK) return 0;
        const intro = Math.min((now - introStart) / 1100, 1);
        let vis = 1 - Math.min(Math.max((heroK - 0.05) / 0.5, 0), 1);
        vis = vis * vis * (3 - 2 * vis);
        const amt = Math.min(intro * 2.5, 1) * vis;
        if (amt <= 0.002) return 0;

        const cx = W * 0.5 + (((Tv[0] * F) / CZ / aspect) * W) * 0.5;
        const cy = H * 0.5 - ((Tv[1] * F) / CZ) * H * 0.5;
        const Rs = ((scale * F) / CZ) * H * 0.5 * (aspect < 1 ? 1.3 : 1);
        const sz = backOut(intro) * (0.45 + 0.55 * vis);
        gSz = sz;
        gRs = Rs;

        for (let i = 0; i < 4; i++) {
          const o = ORB[i];
          const x = cx + Rs * o[0] * Math.cos(time * o[2] + o[4]);
          const y = cy + Rs * o[1] * Math.sin(time * o[3] + o[5]);
          DB[i * 3] = x * DPR;
          DB[i * 3 + 1] = (H - y) * DPR;
          DB[i * 3 + 2] = Rs * o[6] * sz * DPR;
        }

        const hx = DB[0] / DPR;
        const hy = H - DB[1] / DPR;
        let ttx = hx;
        let tty = hy;
        if (on && mx > -1e3) {
          const dx = mx - cx;
          const dy = my - cy;
          if (dx * dx + dy * dy < Rs * Rs * 4.4) {
            ttx = mx;
            tty = my;
          }
        }
        if (!dInit) {
          dpx = hx;
          dpy = hy;
          dInit = true;
        }
        dvx = (dvx + (ttx - dpx) * 0.07) * 0.8;
        dvy = (dvy + (tty - dpy) * 0.07) * 0.8;
        dpx += dvx;
        dpy += dvy;
        DB[12] = dpx * DPR;
        DB[13] = (H - dpy) * DPR;
        DB[14] = Rs * 0.19 * sz * DPR;
        return amt;
      };

      let time = 0;
      let last = performance.now();
      let lastDraw = 0;
      let rx = 0.3;
      let ry = 0;
      let dirty = false;
      let frameN = 0;
      const R = new Float32Array(9);
      const RXS = [0.28, 0.72, 0.62];

      const stag = (k: number, r: number) => {
        const x = Math.min(Math.max(k * 1.5 - r * 0.5, 0), 1);
        return x * x * (3 - 2 * x);
      };

      const frame = (now: number) => {
        rafId = 0;
        if (disposed || document.hidden) return;
        if (now - lastDraw < minimumFrameInterval) {
          rafId = requestAnimationFrame(frame);
          return;
        }
        lastDraw = now;

        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        time += dt;
        if ((frameN++ & 7) === 0) pickShape();
        m += (target - m) * 0.045;

        const heroK = Math.min(window.scrollY / (window.innerHeight * 0.9), 1);
        const phone = window.innerWidth < 760;
        const dimT = (phone ? 0.72 : 1) * (1 - heroK) + (phone ? 0.06 : 0.28) * heroK;
        dim += (dimT - dim) * 0.08;

        const shapeRx = m < 1 ? RXS[0] + (RXS[1] - RXS[0]) * m : RXS[1] + (RXS[2] - RXS[1]) * (m - 1);
        ry += (time * 0.1 + tx * 0.5 - ry) * 0.05;
        rx += (shapeRx + ty * 0.22 - rx) * 0.05;

        const cx = Math.cos(rx);
        const sx = Math.sin(rx);
        const cy = Math.cos(ry);
        const sy = Math.sin(ry);
        const m00 = cy;
        const m01 = sy * sx;
        const m02 = sy * cx;
        const m10 = 0;
        const m11 = cx;
        const m12 = -sx;
        const m20 = -sy;
        const m21 = cy * sx;
        const m22 = cy * cx;
        R.set([m00, m10, m20, m01, m11, m21, m02, m12, m22]);

        Tv[0] = baseX;
        Tv[1] = baseY * (1 - heroK * 0.6);

        if (on && pmx > -1e3) {
          mvx = mvx * 0.6 + (mx - pmx) * 0.4;
          mvy = mvy * 0.6 + (my - pmy) * 0.4;
        } else {
          mvx *= 0.8;
          mvy *= 0.8;
        }
        pmx = mx;
        pmy = my;

        const RAD = Math.max(70, Math.min(W, H) * 0.13);
        const RR = RAD * RAD;
        const hw = W * 0.5;
        const hh = H * 0.5;
        const k1 = Math.min(Math.max(m, 0), 1);
        const k2 = Math.min(Math.max(m - 1, 0), 1);
        let energy = 0;
        const pointerMoving = on && now - lastPointerMoveAt < 160;
        const pointerMoving = on && now - lastPointerMoveAt < 160;

        // Skip the N-particle CPU update while the pointer is idle and all offsets have settled.
        if (!isSoftwareGl && (pointerMoving || dirty)) {
          for (let i = 0; i < N; i++) {
            const i3 = i * 3;
            if (pointerMoving) {
              const r = RND[i];
              const a = stag(k1, r);
              const b = stag(k2, r);
              const px = ((S[i3] + (T[i3] - S[i3]) * a) * (1 - b) + G[i3] * b) * scale;
              const py = ((S[i3 + 1] + (T[i3 + 1] - S[i3 + 1]) * a) * (1 - b) + G[i3 + 1] * b) * scale;
              const pz = ((S[i3 + 2] + (T[i3 + 2] - S[i3 + 2]) * a) * (1 - b) + G[i3 + 2] * b) * scale;
              const vx = m00 * px + m01 * py + m02 * pz + Tv[0] + OFF[i3];
              const vy = m10 * px + m11 * py + m12 * pz + Tv[1] + OFF[i3 + 1];
              const vz = m20 * px + m21 * py + m22 * pz + Tv[2] + OFF[i3 + 2];
              const z = -vz;
              const s = F / z;
              const sxp = hw + ((vx * s) / aspect) * hw;
              const syp = hh - vy * s * hh;
              const dx = sxp - mx;
              const dy = syp - my;
              const r2 = dx * dx + dy * dy;
              if (r2 < RR) {
                const rr = Math.sqrt(r2) + 0.001;
                const f = 1 - rr / RAD;
                const k = f * f * (0.55 + r * 0.9);
                const upp = (2 * z) / (F * H);
                const ux = dx / rr;
                const uy = dy / rr;
                VEL[i3] += (ux * 2.3 - uy * 0.8 + mvx * 0.3) * k * upp;
                VEL[i3 + 1] -= (uy * 2.3 + ux * 0.8 + mvy * 0.3) * k * upp;
                VEL[i3 + 2] += (r - 0.35) * k * 0.012;
              }
            }
            const a = VEL[i3] * 0.9 - OFF[i3] * 0.011;
            const b = VEL[i3 + 1] * 0.9 - OFF[i3 + 1] * 0.011;
            const c = VEL[i3 + 2] * 0.9 - OFF[i3 + 2] * 0.011;
            VEL[i3] = a;
            VEL[i3 + 1] = b;
            VEL[i3 + 2] = c;
            OFF[i3] += a;
            OFF[i3 + 1] += b;
            OFF[i3 + 2] += c;
            energy += Math.abs(OFF[i3]) + Math.abs(a);
          }
          if (energy > 1e-3 || dirty) {
            gl!.bindBuffer(gl!.ARRAY_BUFFER, offBuf);
            gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, OFF);
            dirty = energy > 1e-3;
          }
        }

        const amt = updateDrops(now, heroK);
        gl!.useProgram(prog);
        gl!.enable(gl!.BLEND);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, amt > 0 ? fb : null);
        gl!.clearColor(0, 0, 0, 0);
        gl!.clear(gl!.COLOR_BUFFER_BIT);
        gl!.uniformMatrix3fv(U.uRot, false, R);
        gl!.uniform3fv(U.uT, Tv);
        gl!.uniform1f(U.uF, F);
        gl!.uniform1f(U.uAspect, aspect);
        gl!.uniform1f(U.uTime, time);
        gl!.uniform1f(U.uPx, DPR);
        gl!.uniform1f(U.uScale, scale);
        gl!.uniform1f(U.uM, m);
        gl!.uniform1f(U.uDim, dim);
        gl!.drawArrays(gl!.POINTS, 0, N);

        if (amt > 0 && qprog) {
          gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
          gl!.disable(gl!.BLEND);
          gl!.useProgram(qprog);
          gl!.activeTexture(gl!.TEXTURE0);
          gl!.bindTexture(gl!.TEXTURE_2D, tex);
          gl!.uniform1i(qU.uTex, 0);
          gl!.uniform2f(qU.uRes, canvas.width, canvas.height);
          gl!.uniform3fv(qU.uB, DB);
          gl!.uniform1f(qU.uK, gRs * 0.3 * gSz * DPR + 1);
          gl!.uniform1f(qU.uEdge, Math.max(6, gRs * 0.3 * gSz) * DPR);
          gl!.uniform1f(qU.uDisp, gRs * 0.26 * gSz * DPR);
          gl!.uniform1f(qU.uAmt, amt);
          gl!.uniform1f(qU.uTime, time);
          gl!.uniform1f(qU.uPx, DPR);
          gl!.drawArrays(gl!.TRIANGLES, 0, 3);
        }

        rafId = requestAnimationFrame(frame);

        rafId = requestAnimationFrame(frame);
      };

      const startAnimation = () => {
        if (disposed || document.hidden || rafId) return;
        rafId = requestAnimationFrame((t) => {
          rafId = 0;
          last = t;
          frame(t);
        });
      };

      const stopAnimation = () => {
        if (!rafId) return;
        cancelAnimationFrame(rafId);
        rafId = 0;
      };

      visibilityChangeHandler = () => {
        if (document.hidden) {
          stopAnimation();
        } else {
          last = performance.now();
          lastDraw = 0;
          startAnimation();
        }
      };
      document.addEventListener('visibilitychange', visibilityChangeHandler);

      canvas.classList.add('on');
      startAnimation();

      return cleanup;
      document.addEventListener('visibilitychange', visibilityChangeHandler);

      canvas.classList.add('on');
      startAnimation();

      return cleanup;
    } catch {
      cleanup();
      cleanup();
      return undefined;
    }
  }, [motionAllowed]);

  return <canvas ref={canvasRef} id="gl" aria-hidden="true" />;
}
