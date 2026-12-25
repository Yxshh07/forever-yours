(() => {
  "use strict";

  const LANGS = window.ROSE_LANGS || [["English", "I love you"]];
  const GOLDEN_ANGLE = 2.399963229728653;

  // Timed "Salaam-E-Ishq" (instrumental flute prelude 0..3.65s + 5:30->5:45 vocals)
  const SONG_LYRICS = [
    { start: 3.65, end: 8.80, text: "Main toh teri ibaadat karoon" },
    { start: 8.80, end: 13.55, text: "Hai meri soniye,\nna khabar hai tujhe" },
    { start: 13.55, end: 18.30, text: "Tujhse kitni mohabbat karoon" }
  ];

  const PALETTES = {
    neonpink: {
      bgCssTop: "#05020b",
      bgCssMid: "#140620",
      bgCssBot: "#08020f",
      petalCore: [0.34, 0.02, 0.15],
      petalMid: [0.76, 0.12, 0.44],
      petalRim: [1.0, 0.86, 0.95],
      stemGlow: [0.16, 0.94, 0.8],
      stemCore: [0.84, 1.0, 0.96],
      accent: "#ff5ca8",
      accentRgb: "255, 92, 168"
    },
    crimson: {
      bgCssTop: "#060205",
      bgCssMid: "#1c060e",
      bgCssBot: "#070204",
      petalCore: [0.30, 0.015, 0.05],
      petalMid: [0.74, 0.09, 0.17],
      petalRim: [1.0, 0.88, 0.72],
      stemGlow: [0.26, 0.9, 0.48],
      stemCore: [0.92, 1.0, 0.84],
      accent: "#ef4444",
      accentRgb: "239, 68, 68"
    },
    sunset: {
      bgCssTop: "#090304",
      bgCssMid: "#220c09",
      bgCssBot: "#080203",
      petalCore: [0.38, 0.06, 0.04],
      petalMid: [0.86, 0.28, 0.18],
      petalRim: [1.0, 0.90, 0.74],
      stemGlow: [0.24, 0.88, 0.56],
      stemCore: [0.94, 1.0, 0.84],
      accent: "#fb923c",
      accentRgb: "251, 146, 60"
    },
    champagne: {
      bgCssTop: "#070503",
      bgCssMid: "#1c1406",
      bgCssBot: "#060402",
      petalCore: [0.34, 0.16, 0.03],
      petalMid: [0.80, 0.54, 0.14],
      petalRim: [1.0, 0.96, 0.82],
      stemGlow: [0.28, 0.88, 0.62],
      stemCore: [0.92, 1.0, 0.86],
      accent: "#facc15",
      accentRgb: "250, 204, 21"
    },
    emerald: {
      bgCssTop: "#020806",
      bgCssMid: "#062018",
      bgCssBot: "#020605",
      petalCore: [0.03, 0.24, 0.16],
      petalMid: [0.10, 0.66, 0.44],
      petalRim: [0.86, 1.0, 0.94],
      stemGlow: [0.16, 0.94, 0.82],
      stemCore: [0.88, 1.0, 0.95],
      accent: "#34d399",
      accentRgb: "52, 211, 153"
    },
    sapphire: {
      bgCssTop: "#02050d",
      bgCssMid: "#071832",
      bgCssBot: "#020713",
      petalCore: [0.05, 0.13, 0.48],
      petalMid: [0.18, 0.54, 0.88],
      petalRim: [0.88, 0.97, 1.0],
      stemGlow: [0.2, 0.92, 0.74],
      stemCore: [0.88, 1.0, 0.95],
      accent: "#38bdf8",
      accentRgb: "56, 189, 248"
    },
    aurora: {
      bgCssTop: "#04030d",
      bgCssMid: "#12092a",
      bgCssBot: "#050311",
      petalCore: [0.22, 0.05, 0.50],
      petalMid: [0.60, 0.24, 0.88],
      petalRim: [0.86, 0.96, 1.0],
      stemGlow: [0.14, 0.88, 0.96],
      stemCore: [0.86, 0.98, 1.0],
      accent: "#c084fc",
      accentRgb: "192, 132, 252"
    },
    magenta: {
      bgCssTop: "#09020e",
      bgCssMid: "#22072e",
      bgCssBot: "#07020b",
      petalCore: [0.34, 0.03, 0.38],
      petalMid: [0.78, 0.18, 0.84],
      petalRim: [1.0, 0.88, 0.98],
      stemGlow: [0.20, 0.92, 0.86],
      stemCore: [0.90, 1.0, 0.96],
      accent: "#e879f9",
      accentRgb: "232, 121, 249"
    }
  };

  const LIVE_CODE_TEXT = `// rose3d_petal_shape.js - 40 petals, 143 languages
const GOLDEN_ANGLE = 2.3999632;

// White and pink "I love you" text rows per petal texture
for (let r = 0; r < 46; r++) {
  const token = LANGS[(cursor++) % LANGS.length][1] + "  ·  ";
  ctx.fillStyle = ((r + tokenIdx) & 1) ? "#ff58ad" : "#ffffff";
  ctx.fillText(token, cx, yBase + (u * u) * archAmp);
}

// 3D rose goblet curve along golden angle spiral
function sculptPetal(u, v, layer, openT) {
  const flare = lerp(budFlare, openFlare, openT);
  const rSpine = rBase + layer * 0.068 * Math.sin(v * Math.PI * 0.78)
               + Math.sin(v * Math.PI * 0.80) * (0.18 + flare * 0.55);
  const ySpine = yBase + Math.sin(v * Math.PI * 0.56) * curHeight - lip * 0.44;
  return [Math.cos(theta) * rSpine, ySpine, Math.sin(theta) * rSpine];
}`;

  const isMobile =
    (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) ||
    /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const canvas = document.getElementById("scene");
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: "high-performance"
  });

  if (!gl) {
    document.body.innerHTML =
      '<div style="color:#fff;padding:32px;font-family:sans-serif">WebGL is required to render the 3D Rose.</div>';
    return;
  }

  const anisoExt =
    gl.getExtension("EXT_texture_filter_anisotropic") ||
    gl.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
    gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");

  const menuRoot = document.getElementById("menuRoot");
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const settingsMenu = document.getElementById("settingsMenu");
  const replayBtn = document.getElementById("replayBtn");
  const progressSlider = document.getElementById("progressSlider");
  const camBtn = document.getElementById("camBtn");
  const spinBtn = document.getElementById("spinBtn");
  const codeBtn = document.getElementById("codeBtn");
  const closeCodeBtn = document.getElementById("closeCodeBtn");
  const openingVeil = document.getElementById("openingVeil");
  const startGate = document.getElementById("startGate");
  const audioHint = document.getElementById("audioHint");
  const lyricsBackdrop = document.getElementById("lyricsBackdrop");
  const finaleBgCanvas = document.getElementById("finaleBgCanvas");
  const fctx = finaleBgCanvas.getContext("2d");
  const codeDrawer = document.getElementById("codeDrawer");
  const codeOutput = document.getElementById("codeOutput");
  const hoverPill = document.getElementById("hoverPill");
  const hoverLang = document.getElementById("hoverLang");
  const hoverPhrase = document.getElementById("hoverPhrase");

  // Keep menu and drawer clicks from orbiting the canvas
  [menuRoot, settingsMenu, codeDrawer].forEach((el) => {
    if (!el) return;
    ["pointerdown", "mousedown", "touchstart", "wheel"].forEach((evt) => {
      el.addEventListener(evt, (e) => e.stopPropagation(), { passive: true });
    });
  });

  menuToggleBtn.addEventListener("click", () => {
    const isOpen = settingsMenu.classList.contains("hidden");
    settingsMenu.classList.toggle("hidden", !isOpen);
    menuToggleBtn.classList.toggle("active", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !settingsMenu.classList.contains("hidden")) {
      settingsMenu.classList.add("hidden");
      menuToggleBtn.classList.remove("active");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  const lyricEls = SONG_LYRICS.map((line) => {
    const div = document.createElement("div");
    div.className = "lyric-line";
    div.innerHTML = line.text.replace(/\n/g, "<br/>");
    lyricsBackdrop.appendChild(div);
    return div;
  });

  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeInOutSine = (t) => 0.5 - 0.5 * Math.cos(clamp(t, 0, 1) * Math.PI);
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

  const M4 = {
    create: () => new Float32Array(16),
    perspective: (out, fovy, aspect, near, far) => {
      const f = 1.0 / Math.tan(fovy * 0.5);
      const nf = 1.0 / (near - far);
      out.fill(0);
      out[0] = f / aspect;
      out[5] = f;
      out[10] = (far + near) * nf;
      out[11] = -1;
      out[14] = 2 * far * near * nf;
      return out;
    },
    lookAt: (out, eye, center, up) => {
      let zx = eye[0] - center[0];
      let zy = eye[1] - center[1];
      let zz = eye[2] - center[2];
      let len = Math.hypot(zx, zy, zz) || 1;
      zx /= len; zy /= len; zz /= len;
      let xx = up[1] * zz - up[2] * zy;
      let xy = up[2] * zx - up[0] * zz;
      let xz = up[0] * zy - up[1] * zx;
      len = Math.hypot(xx, xy, xz) || 1;
      xx /= len; xy /= len; xz /= len;
      const yx = zy * xz - zz * xy;
      const yy = zz * xx - zx * xz;
      const yz = zx * xy - zy * xx;
      out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
      out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
      out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
      out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
      out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
      out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
      out[15] = 1;
      return out;
    },
    multiply: (out, a, b) => {
      for (let i = 0; i < 4; i++) {
        const b0 = b[i * 4], b1 = b[i * 4 + 1], b2 = b[i * 4 + 2], b3 = b[i * 4 + 3];
        out[i * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
        out[i * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
        out[i * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
        out[i * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
      }
      return out;
    }
  };

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    return sh;
  }

  function createProgram(vsSrc, fsSrc) {
    const prog = gl.createProgram();
    gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    return prog;
  }

  const PETAL_VS = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec2 aUV;
    uniform mat4 uVP;
    uniform float uTime;
    uniform float uLayer;
    uniform float uBreath;
    varying vec3 vWorldPos;
    varying vec3 vNorm;
    varying vec2 vUV;
    void main() {
      vec3 pos = aPos;
      if (uBreath > 0.001) {
        float rLen = length(pos.xz);
        if (rLen > 0.0001) {
          float sway = sin(uTime * 1.15 + uLayer * 12.0 + aUV.y * 2.0) * 0.0038 * aUV.y * uBreath;
          pos.xz += (pos.xz / rLen) * sway;
        }
      }
      vWorldPos = pos;
      vNorm = normalize(aNorm);
      vUV = aUV;
      gl_Position = uVP * vec4(pos, 1.0);
    }
  `;

  const PETAL_FS = `
    precision highp float;
    uniform sampler2D uPetalTex;
    uniform vec3 uCamPos;
    uniform vec3 uCoreColor;
    uniform vec3 uMidColor;
    uniform vec3 uRimColor;
    uniform float uLayer;
    uniform float uOpacity;
    uniform float uTime;
    varying vec3 vWorldPos;
    varying vec3 vNorm;
    varying vec2 vUV;

    void main() {
      vec3 V = normalize(uCamPos - vWorldPos);
      vec3 N = normalize(vNorm);
      if (!gl_FrontFacing) N = -N;

      float u = vUV.x;
      float v = vUV.y;
      float ndv = abs(dot(N, V));
      float fresnel = pow(1.0 - ndv, 2.3);
      float crispFresnel = pow(1.0 - ndv, 3.6);
      float topLight = 0.56 + 0.44 * clamp(N.y * 0.7 + 0.5, 0.0, 1.0);

      float sideDist = 1.0 - abs(u);
      float topDist = 1.0 - v;
      float edgeDist = min(sideDist * 0.88, topDist * 1.35);
      float edgeCore = smoothstep(0.042, 0.0, edgeDist);
      float edgeHalo = smoothstep(0.18, 0.0, edgeDist);
      float rimBand = smoothstep(0.13, 0.0, edgeDist);

      float depthAO = mix(0.10, 1.0, smoothstep(0.0, 0.56, v)) * mix(0.44, 1.0, uLayer);
      vec3 velvetAbyss = uCoreColor * 0.08;
      vec3 bodyCol = mix(uCoreColor * 0.55, uMidColor, smoothstep(0.16, 0.85, v));
      vec3 baseCol = mix(velvetAbyss, bodyCol, smoothstep(0.04, 0.58, v)) * depthAO * topLight;

      vec2 texCoord = vec2(u * 0.48 + 0.5, v);
      vec4 glyphSample = texture2D(uPetalTex, texCoord, -0.35);
      float glyphMask = smoothstep(0.16, 0.68, glyphSample.a);
      float textFade = smoothstep(0.02, 0.08, v) * smoothstep(0.995, 0.96, v) * smoothstep(0.995, 0.94, abs(u));
      float finalGlyph = glyphMask * textFade;

      vec3 rawCol = glyphSample.rgb / max(0.08, glyphSample.a);
      float pinkAmt = clamp((rawCol.r - rawCol.g) * 1.9, 0.0, 1.0);
      vec3 whiteTxt = mix(vec3(1.0), uRimColor, 0.14) * 0.86;
      vec3 pinkTxt = mix(vec3(1.0, 0.36, 0.68), mix(uMidColor, uRimColor, 0.62), 0.32) * 0.90;
      vec3 glyphColor = mix(whiteTxt, pinkTxt, pinkAmt);

      // Key/fill lighting sheen and rim glints
      vec3 L1 = normalize(vec3(0.44, 0.82, 0.54));
      vec3 L2 = normalize(vec3(-0.62, 0.42, -0.58));
      vec3 H1 = normalize(L1 + V);
      vec3 H2 = normalize(L2 + V);
      float silkShine = pow(max(dot(N, H1), 0.0), 22.0) * 0.62 + pow(max(dot(N, H2), 0.0), 16.0) * 0.38;

      float sparkleStar = 0.0;
      if (rimBand > 0.005) {
        vec2 gA = vec2(u * 26.0 + uLayer * 5.3, v * 34.0);
        vec2 idA = floor(gA);
        vec2 fA = fract(gA) - 0.5;
        float hA = fract(sin(dot(idA, vec2(127.1, 311.7)) + uLayer * 73.1) * 43758.5453);
        float hA2 = fract(hA * 19.37 + 0.13);
        float dotA = smoothstep(0.24, 0.03, length(fA - vec2(hA - 0.5, hA2 - 0.5) * 0.42));
        vec3 facetNA = normalize(N + vec3(hA - 0.5, hA2 - 0.5, 0.25 * (hA - 0.5)) * 0.68);
        float specA = pow(max(dot(facetNA, H1), 0.0), 34.0) * 1.15 + pow(max(dot(facetNA, H2), 0.0), 30.0) * 0.95;

        vec2 gB = vec2(u * 42.0 - uLayer * 7.1, v * 52.0);
        vec2 idB = floor(gB);
        vec2 fB = fract(gB) - 0.5;
        float hB = fract(sin(dot(idB, vec2(269.5, 183.3)) + uLayer * 41.9) * 19283.4127);
        float hB2 = fract(hB * 23.11 + 0.27);
        float dotB = smoothstep(0.22, 0.02, length(fB - vec2(hB - 0.5, hB2 - 0.5) * 0.44));
        vec3 facetNB = normalize(N + vec3(hB - 0.5, hB2 - 0.5, 0.25 * (hB - 0.5)) * 0.72);
        float specB = pow(max(dot(facetNB, H1), 0.0), 40.0) + pow(max(dot(facetNB, H2), 0.0), 36.0);

        sparkleStar = (dotA * step(0.45, hA) * specA + dotB * step(0.55, hB) * specB) * rimBand;
      }
      float edgeSheen = edgeCore * (0.45 + 0.75 * max(dot(N, H1), dot(N, H2)) + crispFresnel * 0.55);
      vec3 diamondCol = mix(uRimColor, vec3(1.0), 0.92);

      vec3 surfaceCol = baseCol
        + uMidColor * fresnel * 0.32
        + uRimColor * (edgeHalo * 0.26 + edgeCore * 1.10 + crispFresnel * 0.34)
        + diamondCol * (sparkleStar * 2.10 + silkShine * 0.24 + edgeSheen * 0.52);

      vec3 finalCol = mix(surfaceCol, glyphColor, finalGlyph * 0.95);
      float bottomTranslucency = mix(0.56, 0.99, smoothstep(0.02, 0.46, v));
      float finalAlpha = clamp((bottomTranslucency + fresnel * 0.14 + finalGlyph * 0.20) * uOpacity, 0.0, 0.99);

      gl_FragColor = vec4(finalCol, finalAlpha);
    }
  `;

  const BOTANY_VS = PETAL_VS;
  const BOTANY_FS = `
    precision highp float;
    uniform vec3 uCamPos;
    uniform vec3 uGlowColor;
    uniform vec3 uCoreColor;
    uniform float uMode;
    uniform float uOpacity;
    varying vec3 vWorldPos;
    varying vec3 vNorm;
    varying vec2 vUV;

    void main() {
      vec3 V = normalize(uCamPos - vWorldPos);
      vec3 N = normalize(vNorm);
      if (!gl_FrontFacing) N = -N;
      float fresnel = pow(1.0 - abs(dot(N, V)), 1.9);

      if (uMode > 0.5 && uMode < 1.5) {
        float u = vUV.x;
        float v = vUV.y;
        float tooth = 0.92 + 0.08 * sin(v * 44.0);
        float edgeCoord = abs(u) / tooth;
        float border = smoothstep(0.10, 0.0, 1.0 - edgeCoord);
        float midrib = smoothstep(0.055, 0.0, abs(u));
        float veinCoord = abs(fract((v * 9.5 - abs(u) * 2.4)) - 0.5);
        float veins = smoothstep(0.075, 0.0, veinCoord) * smoothstep(0.94, 0.18, abs(u));
        float meshGrid = max(
          smoothstep(0.07, 0.0, abs(fract(u * 7.0) - 0.5)),
          smoothstep(0.07, 0.0, abs(fract(v * 16.0) - 0.5))
        ) * 0.25;
        float lineGlow = max(border * 1.15, max(midrib * 0.98, max(veins * 0.8, meshGrid)));
        vec3 col = uGlowColor * (0.14 + lineGlow * 0.95) + uCoreColor * (border * 0.65 + midrib * 0.5);
        float alpha = step(edgeCoord, 1.02) * clamp((0.36 + lineGlow * 0.68) * uOpacity, 0.0, 0.96);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
      } else if (uMode > 1.5) {
        vec3 col = mix(uGlowColor * 0.55, uCoreColor, 0.45 + fresnel * 0.75);
        gl_FragColor = vec4(col, clamp((0.85 + fresnel * 0.15) * uOpacity, 0.0, 1.0));
      } else {
        float ridges = 0.5 + 0.5 * sin(vUV.x * 62.8318);
        float nodeGlow = smoothstep(0.04, 0.0, abs(fract(vUV.y * 4.5) - 0.5)) * 0.25;
        vec3 col = mix(uGlowColor * (0.38 + 0.18 * ridges), uCoreColor, 0.35 + fresnel * 0.78 + nodeGlow);
        gl_FragColor = vec4(col, clamp((0.88 + fresnel * 0.12) * uOpacity, 0.0, 1.0));
      }
    }
  `;

  const QUAD_VS = `
    attribute vec2 aQuad;
    varying vec2 vUV;
    void main() {
      vUV = aQuad * 0.5 + 0.5;
      gl_Position = vec4(aQuad, 0.0, 1.0);
    }
  `;

  const BRIGHT_FS = `
    precision highp float;
    uniform sampler2D uTex;
    varying vec2 vUV;
    void main() {
      vec3 c = texture2D(uTex, vUV).rgb;
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      gl_FragColor = vec4(c * smoothstep(0.87, 1.0, lum) * 1.35, 1.0);
    }
  `;

  const BLUR_FS = `
    precision highp float;
    uniform sampler2D uTex;
    uniform vec2 uDir;
    varying vec2 vUV;
    void main() {
      vec3 s = texture2D(uTex, vUV).rgb * 0.227027;
      s += texture2D(uTex, vUV + uDir * 1.384615).rgb * 0.316216 + texture2D(uTex, vUV - uDir * 1.384615).rgb * 0.316216;
      s += texture2D(uTex, vUV + uDir * 3.230769).rgb * 0.070270 + texture2D(uTex, vUV - uDir * 3.230769).rgb * 0.070270;
      gl_FragColor = vec4(s, 1.0);
    }
  `;

  const COMPOSITE_FS = `
    precision highp float;
    uniform sampler2D uScene;
    uniform sampler2D uBloom;
    varying vec2 vUV;
    void main() {
      vec4 sc = texture2D(uScene, vUV);
      vec3 bl = texture2D(uBloom, vUV).rgb * 0.85;
      vec3 hdr = sc.rgb + bl;
      vec3 col = (hdr * (2.51 * hdr + 0.03)) / (hdr * (2.43 * hdr + 0.59) + 0.14);
      float blLum = max(bl.r, max(bl.g, bl.b));
      float outAlpha = clamp(sc.a + blLum, 0.0, 1.0);
      gl_FragColor = vec4(min(col, vec3(outAlpha)), outAlpha);
    }
  `;

  const petalProg = createProgram(PETAL_VS, PETAL_FS);
  const botanyProg = createProgram(BOTANY_VS, BOTANY_FS);
  const brightProg = createProgram(QUAD_VS, BRIGHT_FS);
  const blurProg = createProgram(QUAD_VS, BLUR_FS);
  const compProg = createProgram(QUAD_VS, COMPOSITE_FS);

  const P_LOC = {
    uVP: gl.getUniformLocation(petalProg, "uVP"),
    uCamPos: gl.getUniformLocation(petalProg, "uCamPos"),
    uCoreColor: gl.getUniformLocation(petalProg, "uCoreColor"),
    uMidColor: gl.getUniformLocation(petalProg, "uMidColor"),
    uRimColor: gl.getUniformLocation(petalProg, "uRimColor"),
    uTime: gl.getUniformLocation(petalProg, "uTime"),
    uLayer: gl.getUniformLocation(petalProg, "uLayer"),
    uOpacity: gl.getUniformLocation(petalProg, "uOpacity"),
    uBreath: gl.getUniformLocation(petalProg, "uBreath"),
    uPetalTex: gl.getUniformLocation(petalProg, "uPetalTex"),
    aPos: gl.getAttribLocation(petalProg, "aPos"),
    aNorm: gl.getAttribLocation(petalProg, "aNorm"),
    aUV: gl.getAttribLocation(petalProg, "aUV")
  };
  const BRIGHT_LOC = { uTex: gl.getUniformLocation(brightProg, "uTex") };
  const BLUR_LOC = { uTex: gl.getUniformLocation(blurProg, "uTex"), uDir: gl.getUniformLocation(blurProg, "uDir") };
  const COMP_LOC = { uScene: gl.getUniformLocation(compProg, "uScene"), uBloom: gl.getUniformLocation(compProg, "uBloom") };

  const quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  function drawQuad(prog) {
    const loc = gl.getAttribLocation(prog, "aQuad");
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // Petal typography atlas variants
  const PETAL_TEX_VARIANTS = 4;
  const petalTextures = [];

  for (let tIdx = 0; tIdx < PETAL_TEX_VARIANTS; tIdx++) {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 2048;
    const g = c.getContext("2d");

    g.clearRect(0, 0, 2048, 2048);
    const sampleLangs = [];
    const rowCount = 46;
    const rowH = 2000 / rowCount;
    let cursor = tIdx * 37;

    g.textBaseline = "middle";
    g.textAlign = "left";
    let tokIdx = 0;

    for (let r = 0; r < rowCount; r++) {
      const yBase = 24 + (r + 0.5) * rowH;
      const rf = r / (rowCount - 1);
      const fontSize = lerp(24, 19, rf);
      g.font = `700 ${fontSize.toFixed(0)}px ui-sans-serif, system-ui, -apple-system, sans-serif`;

      const archAmp = lerp(64, 22, rf);
      let x = -80 - (r % 3) * 90;

      while (x < 2140) {
        const entry = LANGS[(cursor++) % LANGS.length];
        if (r % 9 === 3 && sampleLangs.length < 3) sampleLangs.push(entry);
        const token = `${entry[1]}  ·  `;
        const tw = g.measureText(token).width;
        const cx = x + tw * 0.5;

        if (cx > -100 && cx < 2150) {
          const u = (cx - 1024) / 1024;
          const usePink = ((r + tokIdx++) & 1) === 1;
          g.fillStyle = usePink ? "#ff58ad" : "#ffffff";
          g.save();
          g.translate(cx, yBase + (u * u) * archAmp);
          g.rotate(2 * u * (archAmp / 1024));
          g.fillText(token, -tw * 0.5, 0);
          g.restore();
        }
        x += tw;
      }
    }

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (anisoExt) {
      const maxA = gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4;
      gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(isMobile ? 4 : 8, maxA));
    }
    petalTextures.push({ tex, sampleLangs });
  }

  function createFBO(w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);

    const depth = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fb, tex, depth, w, h };
  }

  let sceneFBO = null, bloomFBO_A = null, bloomFBO_B = null, viewW = 0, viewH = 0, dpr = 1, lastPw = 0, lastPh = 0;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    const pw = Math.max(2, Math.floor(viewW * dpr));
    const ph = Math.max(2, Math.floor(viewH * dpr));
    if (pw === lastPw && ph === lastPh && sceneFBO) return;
    lastPw = pw;
    lastPh = ph;
    finaleBgCanvas.width = viewW;
    finaleBgCanvas.height = viewH;
    canvas.width = pw;
    canvas.height = ph;

    [sceneFBO, bloomFBO_A, bloomFBO_B].forEach((f) => {
      if (f) {
        gl.deleteTexture(f.tex);
        gl.deleteRenderbuffer(f.depth);
        gl.deleteFramebuffer(f.fb);
      }
    });
    sceneFBO = createFBO(pw, ph);
    const bloomScale = isMobile ? 0.18 : 0.25;
    const bw = Math.max(2, Math.floor(pw * bloomScale));
    const bh = Math.max(2, Math.floor(ph * bloomScale));
    bloomFBO_A = createFBO(bw, bh);
    bloomFBO_B = createFBO(bw, bh);
  }
  window.addEventListener("resize", resize);
  resize();

  const P_COLS = 22, P_ROWS = 22, PETAL_INDICES = [];
  for (let r = 0; r < P_ROWS; r++) {
    for (let c = 0; c < P_COLS; c++) {
      const a = r * 23 + c, b = a + 1, d = a + 23, e = d + 1;
      PETAL_INDICES.push(a, b, d, b, e, d);
    }
  }
  const petalIdxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, petalIdxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(PETAL_INDICES), gl.STATIC_DRAW);

  const NUM_PETALS = 40, PETALS = [], vertCount = 529;
  for (let i = 0; i < NUM_PETALS; i++) {
    const layer = i / (NUM_PETALS - 1), isCore = i < 7, isInner = i >= 7 && i < 16, isMid = i >= 16 && i < 28;
    const uvBuf = gl.createBuffer(), uvs = new Float32Array(vertCount * 2);
    let ptr = 0;
    for (let r = 0; r <= P_ROWS; r++) for (let c = 0; c <= P_COLS; c++) {
      uvs[ptr++] = (c / P_COLS) * 2 - 1;
      uvs[ptr++] = r / P_ROWS;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, uvs, gl.STATIC_DRAW);

    PETALS.push({
      index: i, layer, phi: i * GOLDEN_ANGLE, seed: i * 1.91, texIdx: i % PETAL_TEX_VARIANTS,
      rBase: lerp(0.018, 0.168, Math.pow(layer, 1.05)),
      yBase: lerp(0.11, -0.06, Math.pow(layer, 0.90)),
      height: isCore ? lerp(0.86, 0.94, i / 6) : lerp(0.92, 1.08, (i - 7) / (NUM_PETALS - 8)),
      budHeight: lerp(1.04, 0.78, Math.pow(layer, 0.85)),
      halfArc: isCore ? 1.48 : isInner ? 1.22 : isMid ? 1.02 : 0.88,
      budFlare: lerp(0.01, 0.17, Math.pow(layer, 1.15)),
      openFlare: isCore ? lerp(0.06, 0.22, i / 6) : isInner ? lerp(0.26, 0.50, (i - 7) / 8) : isMid ? lerp(0.56, 0.84, (i - 16) / 11) : lerp(0.90, 1.24, (i - 28) / 11),
      reflex: isCore ? 0.06 : isInner ? 0.24 : isMid ? 0.54 : 0.84,
      bloomStart: 0.20 + (1 - layer) * 0.34,
      bloomEnd: 0.68 + (1 - layer) * 0.24,
      posArr: new Float32Array(vertCount * 3), normArr: new Float32Array(vertCount * 3),
      posBuf: gl.createBuffer(), normBuf: gl.createBuffer(), uvBuf,
      centerX: 0, centerY: 0, centerZ: 0, distSq: 0, hitX: 0, hitY: 0, hitR: 0, opacity: 0, lastOpenT: -1, openT: 0
    });
  }

  function updatePetalGeometry(p, openT) {
    const cosPhi = Math.cos(p.phi), sinPhi = Math.sin(p.phi), pos = p.posArr, norm = p.normArr;
    const flare = lerp(p.budFlare, p.openFlare, openT), curHeight = lerp(p.budHeight, p.height, openT);
    let idx = 0, sumX = 0, sumY = 0, sumZ = 0;
    for (let r = 0; r <= P_ROWS; r++) {
      const v = r / P_ROWS, wProfile = Math.max(0.08, Math.sin(Math.pow(v, 0.46) * Math.PI * 0.86));
      const bowlShape = Math.sin(v * Math.PI * 0.80), lip = Math.pow(Math.max(0, v - 0.58) / 0.42, 2.0) * flare * p.reflex;
      const layerSep = p.layer * 0.068 * Math.sin(v * Math.PI * 0.78);
      const rSpine = p.rBase + layerSep + bowlShape * (0.18 + flare * 0.55) + lip * 0.62;
      const ySpine = p.yBase + Math.sin(v * Math.PI * 0.56) * curHeight - lip * 0.44;
      const minRad = p.rBase + p.layer * 0.045 * Math.sin(v * Math.PI * 0.85);
      for (let c = 0; c <= P_COLS; c++) {
        const u = (c / P_COLS) * 2 - 1, theta = p.phi + u * p.halfArc * wProfile + (1 - p.layer) * v * 0.56;
        const shellCup = (1 - u * u) * lerp(0.035, 0.125, p.layer) * Math.sin(v * Math.PI);
        const cornerReflex = Math.pow(Math.abs(u), 2.3) * Math.pow(v, 1.6) * flare * p.reflex * 0.22;
        const centerFold = Math.exp(-u * u * 8.0) * Math.pow(v, 2.4) * 0.04;
        const rimWave = Math.sin(u * 3.6 + p.seed) * 0.015 * Math.pow(Math.max(0, (v - 0.70) / 0.30), 1.6) * openT;
        const rad = Math.max(minRad, rSpine - shellCup + cornerReflex);
        const wx = Math.cos(theta) * rad, wz = Math.sin(theta) * rad, wy = ySpine + rimWave - cornerReflex * 0.40 + centerFold;
        pos[idx] = wx; pos[idx + 1] = wy; pos[idx + 2] = wz; idx += 3;
        if (r === 14 && c === 11) { sumX = wx; sumY = wy; sumZ = wz; }
      }
    }
    p.centerX = sumX; p.centerY = sumY; p.centerZ = sumZ;
    for (let r = 0; r <= P_ROWS; r++) {
      const r0 = Math.max(0, r - 1), r1 = Math.min(P_ROWS, r + 1);
      for (let c = 0; c <= P_COLS; c++) {
        const c0 = Math.max(0, c - 1), c1 = Math.min(P_COLS, c + 1);
        const iL = (r * 23 + c0) * 3, iR = (r * 23 + c1) * 3, iD = (r0 * 23 + c) * 3, iU = (r1 * 23 + c) * 3;
        const tx = pos[iR] - pos[iL], ty = pos[iR + 1] - pos[iL + 1], tz = pos[iR + 2] - pos[iL + 2];
        const bx = pos[iU] - pos[iD], by = pos[iU + 1] - pos[iD + 1], bz = pos[iU + 2] - pos[iD + 2];
        const nx = ty * bz - tz * by, ny = tz * bx - tx * bz, nz = tx * by - ty * bx, nLen = Math.hypot(nx, ny, nz), oi = (r * 23 + c) * 3;
        if (nLen > 1e-5) { norm[oi] = nx / nLen; norm[oi + 1] = ny / nLen; norm[oi + 2] = nz / nLen; }
        else { norm[oi] = cosPhi; norm[oi + 1] = 0.35; norm[oi + 2] = sinPhi; }
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, p.posBuf); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, p.normBuf); gl.bufferData(gl.ARRAY_BUFFER, norm, gl.STATIC_DRAW);
  }

  function stemCurveAt(v, growT) {
    const bottomY = lerp(0.02, -3.5, growT);
    return { x: Math.sin(v * Math.PI * 1.25) * 0.14 * growT, y: lerp(0.05, bottomY, v), z: Math.cos(v * Math.PI * 0.9) * 0.06 * growT - 0.06 * growT };
  }

  function createStemMesh(growT) {
    const segsY = 34, segsR = 12, pos = [], norm = [], uvs = [], idx = [];
    for (let i = 0; i <= segsY; i++) {
      const v = i / segsY, pt = stemCurveAt(v, growT), rec = Math.exp(-v * v * 240.0) * 0.065, nb = Math.sin(v * Math.PI * 4.5);
      const rad = lerp(0.048, 0.032, v) + rec + (nb > 0.92 ? (nb - 0.92) * 0.08 : 0);
      for (let j = 0; j <= segsR; j++) {
        const a = (j / segsR) * Math.PI * 2, nx = Math.cos(a), nz = Math.sin(a);
        pos.push(pt.x + nx * rad, pt.y, pt.z + nz * rad); norm.push(nx, 0, nz); uvs.push(j / segsR, v);
      }
    }
    for (let i = 0; i < segsY; i++) for (let j = 0; j < segsR; j++) { const a = i * 13 + j, b = a + 1, c = a + 13, d = c + 1; idx.push(a, b, c, b, d, c); }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uvs), idx: new Uint16Array(idx) };
  }

  function createThornsMesh(growT) {
    const specs = [{ v: 0.18, ang: 0.4, s: 1.0 }, { v: 0.33, ang: 2.5, s: 1.05 }, { v: 0.48, ang: -1.1, s: 1.0 }, { v: 0.63, ang: 1.6, s: 0.95 }, { v: 0.78, ang: -2.4, s: 0.9 }];
    const pos = [], norm = [], uvs = [], idx = []; let bv = 0;
    for (let t = 0; t < specs.length; t++) {
      const th = specs[t], vis = smoothstep(th.v * 0.85, th.v * 0.85 + 0.12, growT); if (vis <= 0.05) continue;
      const base = stemCurveAt(th.v, growT), ca = Math.cos(th.ang), sa = Math.sin(th.ang), len = 0.14 * vis * th.s;
      for (let r = 0; r <= 5; r++) {
        const f = r / 5, rad = (1 - f) * 0.026 * vis, out = f * len, hookY = -f * f * 0.06 * vis;
        for (let c = 0; c <= 6; c++) {
          const a = (c / 6) * Math.PI * 2;
          pos.push(base.x + ca * out - sa * Math.cos(a) * rad, base.y + hookY + Math.sin(a) * rad * (1.2 - f * 0.4), base.z + sa * out + ca * Math.cos(a) * rad);
          norm.push(ca, 0.35, sa); uvs.push(c / 6, f);
        }
      }
      for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const a = bv + r * 7 + c, b = a + 1, d = a + 7, e = d + 1; idx.push(a, b, d, b, e, d); }
      bv += 42;
    }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uvs), idx: new Uint16Array(idx) };
  }

  function buildLeafMesh(vAttach, growT, yaw, pitchDown, len, width, scaleT) {
    const pt = stemCurveAt(vAttach, growT), rows = 14, cols = 10, pos = [], norm = [], uvs = [], idx = [], cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    for (let r = 0; r <= rows; r++) {
      const v = r / rows, bladeW = v < 0.14 ? lerp(0.015, 0.025, v / 0.14) : Math.sin(Math.pow((v - 0.14) / 0.86, 0.62) * Math.PI) * width * scaleT;
      const fwd = v * len * scaleT, droop = -Math.pow(v, 1.45) * pitchDown * scaleT + Math.sin(v * Math.PI) * 0.11 * scaleT;
      for (let c = 0; c <= cols; c++) {
        const u = (c / cols) * 2 - 1, lz = u * bladeW;
        pos.push(pt.x + fwd * cosY - lz * sinY, pt.y + droop - Math.abs(u) * 0.045 * scaleT + u * u * 0.02, pt.z + fwd * sinY + lz * cosY);
        norm.push(-sinY * 0.15, 1, cosY * 0.15); uvs.push(u, v);
      }
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * 11 + c, b = a + 1, d = a + 11, e = d + 1; idx.push(a, b, d, b, e, d); }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uvs), idx: new Uint16Array(idx) };
  }

  function buildCalyxMesh(openT) {
    const pos = [], norm = [], uvs = [], idx = []; let bv = 0;
    for (let s = 0; s < 5; s++) {
      const ang = (s / 5) * Math.PI * 2 + 0.3, cosA = Math.cos(ang), sinA = Math.sin(ang);
      for (let r = 0; r <= 7; r++) {
        const v = r / 7, rad = 0.06 + v * lerp(0.24, 0.52, openT), y = -0.02 + Math.sin(v * Math.PI * 0.72) * 0.15 - v * lerp(0.05, 0.28, openT), w = (1 - v) * 0.11;
        for (let c = 0; c <= 4; c++) { const u = (c / 4) * 2 - 1; pos.push(cosA * rad - sinA * u * w, y, sinA * rad + cosA * u * w); norm.push(cosA * 0.4, 0.85, sinA * 0.4); uvs.push(u, v); }
      }
      for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) { const a = bv + r * 5 + c, b = a + 1, d = a + 5, e = d + 1; idx.push(a, b, d, b, e, d); }
      bv += 40;
    }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uvs), idx: new Uint16Array(idx) };
  }

  const mkBuf = () => ({ posBuf: gl.createBuffer(), normBuf: gl.createBuffer(), uvBuf: gl.createBuffer(), idxBuf: gl.createBuffer(), count: 0, key: -1 });
  function uploadAndDrawBotany(m, d, vp, camPos, glowCol, coreCol, mode, opacity) {
    if (d) m.count = d.idx.length;
    if (!m.count) return;
    gl.useProgram(botanyProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(botanyProg, "uVP"), false, vp);
    gl.uniform3fv(gl.getUniformLocation(botanyProg, "uCamPos"), camPos);
    gl.uniform3fv(gl.getUniformLocation(botanyProg, "uGlowColor"), glowCol);
    gl.uniform3fv(gl.getUniformLocation(botanyProg, "uCoreColor"), coreCol);
    gl.uniform1f(gl.getUniformLocation(botanyProg, "uMode"), mode);
    gl.uniform1f(gl.getUniformLocation(botanyProg, "uOpacity"), opacity);
    const lP = gl.getAttribLocation(botanyProg, "aPos"), lN = gl.getAttribLocation(botanyProg, "aNorm"), lU = gl.getAttribLocation(botanyProg, "aUV");
    gl.bindBuffer(gl.ARRAY_BUFFER, m.posBuf); if (d) gl.bufferData(gl.ARRAY_BUFFER, d.pos, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(lP); gl.vertexAttribPointer(lP, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.normBuf); if (d) gl.bufferData(gl.ARRAY_BUFFER, d.norm, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(lN); gl.vertexAttribPointer(lN, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.uvBuf); if (d) gl.bufferData(gl.ARRAY_BUFFER, d.uv, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(lU); gl.vertexAttribPointer(lU, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.idxBuf); if (d) gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.idx, gl.DYNAMIC_DRAW);
    gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
  }
  const stemMeshBuf = mkBuf(), thornsMeshBuf = mkBuf(), calyxMeshBuf = mkBuf(), leafMeshBufs = [mkBuf(), mkBuf(), mkBuf(), mkBuf()];

  let paletteKey = "neonpink", autoCam = true, autoSpin = true, showCode = false, progress = 0;
  const DURATION_SEC = 18.28;
  let clockTime = 0, lastFrameMs = performance.now(), yaw = 0.32, pitch = 0.42, manualZoom = 1.0, yawVel = 0, pitchVel = 0;
  let dragging = false, lastPx = 0, lastPy = 0, lastMoveMs = 0, pointerX = -9999, pointerY = -9999, pointerActive = false, lastHoverPetal = -1, lastCodeChars = -1;
  let lastActiveLyric = -1;
  let endZoomClock = 0;
  let finaleMix = 0;
  let finaleCleared = true;
  const finaleStars = Array.from({ length: isMobile ? 36 : 68 }, (_, i) => ({
    x: ((i * 0.6180339887) % 1),
    y: ((i * 0.3819660113 + 0.17) % 1),
    r: 1.1 + (i % 5) * 0.75,
    speed: 0.012 + (i % 7) * 0.004,
    phase: i * 1.37,
    hueType: i % 3
  }));
  const finaleWisps = Array.from({ length: 18 }, (_, i) => ({
    x: ((i * 0.371 + 0.11) % 1),
    y: ((i * 0.527 + 0.07) % 1),
    rx: 4.5 + (i % 4) * 2.2,
    ry: 2.1 + (i % 3) * 1.1,
    vx: 0.006 + (i % 3) * 0.003,
    vy: 0.008 + (i % 5) * 0.0035,
    rot: i * 0.85,
    phase: i * 1.13
  }));
  const finaleBokeh = Array.from({ length: 12 }, (_, i) => ({
    x: ((i * 0.431 + 0.08) % 1),
    y: ((i * 0.293 + 0.14) % 1),
    radScale: 0.045 + (i % 4) * 0.022,
    speed: 0.007 + (i % 3) * 0.003,
    phase: i * 1.71,
    warm: i % 2 === 1
  }));

  function renderFinaleBackground(dt, active, time, pal) {
    finaleMix = clamp(finaleMix + (active ? 1 : -1) * dt * 0.55, 0, 1);
    if (finaleMix <= 0.004) {
      if (!finaleCleared) {
        fctx.clearRect(0, 0, viewW, viewH);
        finaleCleared = true;
      }
      return;
    }
    finaleCleared = false;
    fctx.clearRect(0, 0, viewW, viewH);

    const cx = viewW * 0.5;
    const cy = viewH * 0.44;
    const minDim = Math.min(viewW, viewH);
    const rgb = pal.accentRgb;

    // Soft aurora glow
    for (let a = 0; a < 3; a++) {
      const ang = time * (0.14 + a * 0.05) + a * 2.1;
      const ax = cx + Math.cos(ang) * minDim * 0.18;
      const ay = cy + Math.sin(ang * 0.8) * minDim * 0.12;
      const rad = minDim * (0.42 + 0.08 * Math.sin(time * 0.4 + a));
      const g = fctx.createRadialGradient(ax, ay, 0, ax, ay, rad);
      const col = a === 0 ? rgb : a === 1 ? "255, 210, 165" : "125, 232, 224";
      g.addColorStop(0, `rgba(${col}, ${(0.17 * finaleMix).toFixed(3)})`);
      g.addColorStop(0.55, `rgba(${col}, ${(0.05 * finaleMix).toFixed(3)})`);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = g;
      fctx.fillRect(0, 0, viewW, viewH);
    }

    // Subtle light shafts
    for (let b = 0; b < 2; b++) {
      const shift = Math.sin(time * 0.22 + b * 1.9) * minDim * 0.14;
      const bx0 = cx + (b === 0 ? -0.22 : 0.22) * viewW + shift;
      const beamG = fctx.createLinearGradient(bx0 - 180, 0, bx0 + 180, viewH);
      const beamA = (0.032 + 0.018 * Math.sin(time * 0.55 + b * 2.4)) * finaleMix;
      beamG.addColorStop(0, "rgba(255, 240, 248, 0)");
      beamG.addColorStop(0.5, `rgba(${b === 0 ? rgb : "255, 228, 196"}, ${beamA.toFixed(3)})`);
      beamG.addColorStop(1, "rgba(255, 240, 248, 0)");
      fctx.fillStyle = beamG;
      fctx.fillRect(0, 0, viewW, viewH);
    }

    // Faint radial glow behind the flower
    fctx.save();
    fctx.translate(cx, cy);
    for (let r = 0; r < 5; r++) {
      const rayAng = (r / 5) * Math.PI * 2 + Math.sin(time * 0.16 + r * 1.4) * 0.12;
      const rayLen = minDim * (0.48 + 0.06 * Math.sin(time * 0.45 + r));
      const rayW = 0.24 + 0.05 * Math.cos(time * 0.38 + r * 1.7);
      const rayA = (0.028 + 0.018 * Math.sin(time * 0.52 + r * 1.9)) * finaleMix;
      const gx = Math.cos(rayAng) * rayLen;
      const gy = Math.sin(rayAng) * rayLen;
      const rg = fctx.createLinearGradient(0, 0, gx, gy);
      const rCol = r % 2 === 0 ? rgb : "255, 224, 200";
      rg.addColorStop(0, `rgba(${rCol}, ${(rayA * 1.3).toFixed(3)})`);
      rg.addColorStop(0.55, `rgba(${rCol}, ${(rayA * 0.55).toFixed(3)})`);
      rg.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = rg;
      fctx.beginPath();
      fctx.moveTo(0, 0);
      fctx.arc(0, 0, rayLen, rayAng - rayW, rayAng + rayW);
      fctx.closePath();
      fctx.fill();
    }
    fctx.restore();

    // Floating bokeh
    for (let b = 0; b < finaleBokeh.length; b++) {
      const bk = finaleBokeh[b];
      bk.y -= bk.speed * dt;
      if (bk.y < -0.12) bk.y = 1.12;
      const bx = bk.x * viewW + Math.sin(time * 0.32 + bk.phase) * 24;
      const by = bk.y * viewH;
      const bRad = minDim * bk.radScale;
      const bAlpha = (0.022 + 0.018 * Math.sin(time * 0.65 + bk.phase)) * finaleMix;
      const bg = fctx.createRadialGradient(bx, by, 0, bx, by, bRad);
      const bCol = bk.warm ? "255, 226, 198" : rgb;
      bg.addColorStop(0, `rgba(${bCol}, ${bAlpha.toFixed(3)})`);
      bg.addColorStop(0.6, `rgba(${bCol}, ${(bAlpha * 0.35).toFixed(3)})`);
      bg.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = bg;
      fctx.beginPath();
      fctx.arc(bx, by, bRad, 0, Math.PI * 2);
      fctx.fill();
    }

    // Drifting petal wisps
    for (let w = 0; w < finaleWisps.length; w++) {
      const wp = finaleWisps[w];
      wp.x = (wp.x + wp.vx * dt * 0.6) % 1.06;
      wp.y = (wp.y + wp.vy * dt * 0.8) % 1.06;
      const wx = wp.x * viewW + Math.sin(time * 0.7 + wp.phase) * 18;
      const wy = wp.y * viewH;
      const wAlpha = (0.055 + 0.045 * Math.sin(time * 1.1 + wp.phase)) * finaleMix;
      fctx.save();
      fctx.translate(wx, wy);
      fctx.rotate(wp.rot + time * 0.22 + Math.sin(time * 0.8 + wp.phase) * 0.35);
      fctx.fillStyle = `rgba(255, 214, 236, ${wAlpha.toFixed(3)})`;
      fctx.beginPath();
      fctx.ellipse(0, 0, wp.rx, wp.ry, 0, 0, Math.PI * 2);
      fctx.fill();
      fctx.restore();
    }

    // Embers and connecting lines
    const pts = [];
    for (let i = 0; i < finaleStars.length; i++) {
      const s = finaleStars[i];
      s.y -= s.speed * dt;
      if (s.y < -0.04) s.y = 1.04;
      const px = s.x * viewW + Math.sin(time * 0.65 + s.phase) * 16;
      const py = s.y * viewH;
      const tw = 0.45 + 0.55 * Math.sin(time * 1.9 + s.phase);
      const col = s.hueType === 0 ? rgb : s.hueType === 1 ? "255, 228, 185" : "255, 196, 232";
      const alpha = (0.28 + 0.56 * tw) * finaleMix;

      const rad = s.r * (2.6 + tw * 1.4);
      const glow = fctx.createRadialGradient(px, py, 0, px, py, rad);
      glow.addColorStop(0, `rgba(255, 248, 252, ${alpha.toFixed(3)})`);
      glow.addColorStop(0.35, `rgba(${col}, ${(alpha * 0.72).toFixed(3)})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = glow;
      fctx.beginPath();
      fctx.arc(px, py, rad, 0, Math.PI * 2);
      fctx.fill();
      pts.push(px, py, alpha);
    }

    fctx.lineWidth = 0.75;
    for (let i = 0; i < finaleStars.length; i++) {
      const x1 = pts[i * 3], y1 = pts[i * 3 + 1], a1 = pts[i * 3 + 2];
      for (let j = i + 1; j < Math.min(i + 8, finaleStars.length); j++) {
        const x2 = pts[j * 3], y2 = pts[j * 3 + 1];
        const d2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
        if (d2 < 11000) {
          const linkA = (1 - Math.sqrt(d2) / 105) * 0.18 * Math.min(a1, pts[j * 3 + 2]);
          fctx.strokeStyle = `rgba(${rgb}, ${linkA.toFixed(3)})`;
          fctx.beginPath();
          fctx.moveTo(x1, y1);
          fctx.lineTo(x2, y2);
          fctx.stroke();
        }
      }
    }
  }

  // Salaam-E-Ishq audio clip
  function resolveAudioSrc() {
    const raw = window.ROSE_AUDIO_DATA_URL;
    if (!raw || typeof raw !== "string") return "salaam_clip.mp3";
    if (!raw.startsWith("data:")) return raw;
    try {
      const comma = raw.indexOf(",");
      const bin = atob(raw.slice(comma + 1));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
    } catch (_) {
      return raw;
    }
  }

  const PAUSED_FIRST_FRAME = 0.22;
  let audioCompleted = false;
  let audioUnlocked = false;
  let blockedAtStart = false;
  let experienceStarted = false;
  let startOffsetProgress = 0;
  let songClock = 0;
  const customAudioEl = new Audio(resolveAudioSrc());
  customAudioEl.loop = false;
  customAudioEl.preload = "auto";
  customAudioEl.playsInline = true;
  customAudioEl.setAttribute("playsinline", "");
  customAudioEl.addEventListener("ended", () => {
    audioCompleted = true;
    songClock = DURATION_SEC;
    if (audioHint) audioHint.classList.add("hidden");
  });

  function setWaitingState(waiting) {
    if (startGate) startGate.classList.toggle("waiting", waiting);
    if (audioHint) {
      audioHint.textContent = waiting ? "Tap anywhere to start" : "Tap anywhere for music";
      if (waiting) audioHint.classList.remove("hidden");
    }
  }

  function beginExperienceSync(fromPausedBud) {
    if (!experienceStarted) {
      experienceStarted = true;
      blockedAtStart = false;
      startOffsetProgress = fromPausedBud ? PAUSED_FIRST_FRAME : 0;
      progress = startOffsetProgress;
      songClock = 0;
      endZoomClock = 0;
      lastActiveLyric = -1;
      lastFrameMs = performance.now();
    }
    setWaitingState(false);
  }

  function syncAudioHint(playing) {
    if (!audioHint) return;
    if (!experienceStarted && blockedAtStart) {
      audioHint.classList.remove("hidden");
      return;
    }
    audioHint.classList.toggle("hidden", !experienceStarted || playing || audioCompleted);
  }

  function tryStartAudioFromClock(isUserGesture, evtType) {
    if (!customAudioEl || audioCompleted) return;
    if (!customAudioEl.paused && !customAudioEl.ended) {
      audioUnlocked = true;
      beginExperienceSync(blockedAtStart);
      syncAudioHint(true);
      return;
    }
    if (songClock >= DURATION_SEC - 0.15) {
      syncAudioHint(false);
      return;
    }
    const targetTime = experienceStarted && songClock > 0.35 ? songClock : 0;
    if (customAudioEl.readyState >= 1 && Number.isFinite(customAudioEl.duration)) {
      try {
        customAudioEl.currentTime = targetTime > 0 ? Math.min(customAudioEl.duration - 0.05, targetTime) : 0;
      } catch (_) {}
    }
    const playPromise = customAudioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(() => {
        audioUnlocked = true;
        beginExperienceSync(blockedAtStart);
        if (targetTime > 0 && Number.isFinite(customAudioEl.duration) && Math.abs(customAudioEl.currentTime - targetTime) > 0.5) {
          try {
            customAudioEl.currentTime = Math.min(customAudioEl.duration - 0.05, targetTime);
          } catch (_) {}
        }
        syncAudioHint(true);
      }).catch(() => {
        if (!experienceStarted) {
          if (isUserGesture && (evtType === "click" || evtType === "keydown")) {
            beginExperienceSync(blockedAtStart);
            syncAudioHint(false);
          } else if (!isUserGesture) {
            blockedAtStart = true;
            progress = PAUSED_FIRST_FRAME;
            progressSlider.value = String(Math.round(progress * 1000));
            setWaitingState(true);
          }
        } else {
          syncAudioHint(false);
        }
      });
    } else {
      audioUnlocked = !customAudioEl.paused;
      if (audioUnlocked || isUserGesture) beginExperienceSync(blockedAtStart);
      else {
        blockedAtStart = true;
        progress = PAUSED_FIRST_FRAME;
        progressSlider.value = String(Math.round(progress * 1000));
        setWaitingState(true);
      }
      syncAudioHint(audioUnlocked);
    }
  }

  const gestureEvents = ["touchstart", "touchend", "pointerdown", "click", "keydown"];
  function onUserGesture(e) {
    if (audioUnlocked && customAudioEl && !customAudioEl.paused) {
      gestureEvents.forEach((evt) => window.removeEventListener(evt, onUserGesture, true));
      return;
    }
    tryStartAudioFromClock(true, e ? e.type : "");
  }
  gestureEvents.forEach((evt) => window.addEventListener(evt, onUserGesture, { capture: true, passive: true }));
  tryStartAudioFromClock(false, "load");

  replayBtn.addEventListener("click", () => {
    experienceStarted = true;
    blockedAtStart = false;
    startOffsetProgress = 0;
    setWaitingState(false);
    progress = 0;
    songClock = 0;
    endZoomClock = 0;
    audioCompleted = false;
    lastActiveLyric = -1;
    for (let i = 0; i < lyricEls.length; i++) {
      lyricEls[i].classList.remove("active", "past");
      lyricEls[i].classList.add("next");
    }
    if (customAudioEl) {
      try { customAudioEl.currentTime = 0; } catch (_) {}
      tryStartAudioFromClock(true, "click");
    }
  });

  progressSlider.addEventListener("input", () => {
    experienceStarted = true;
    blockedAtStart = false;
    startOffsetProgress = 0;
    setWaitingState(false);
    progress = Number(progressSlider.value) / 1000;
    songClock = progress * DURATION_SEC;
    if (progress < 0.86) endZoomClock = 0;
    audioCompleted = songClock >= DURATION_SEC - 0.05;
    if (customAudioEl) {
      if (Number.isFinite(customAudioEl.duration)) {
        try { customAudioEl.currentTime = Math.min(customAudioEl.duration - 0.05, songClock); } catch (_) {}
      }
      if (!audioCompleted && customAudioEl.paused) tryStartAudioFromClock(true, "input");
    }
  });

  camBtn.addEventListener("click", () => {
    autoCam = !autoCam;
    camBtn.textContent = autoCam ? "Zoom: Auto" : "Zoom: Free";
    camBtn.classList.toggle("active", autoCam);
  });
  spinBtn.addEventListener("click", () => {
    autoSpin = !autoSpin;
    spinBtn.textContent = autoSpin ? "Spin: On" : "Spin: Off";
    spinBtn.classList.toggle("active", autoSpin);
    spinBtn.setAttribute("aria-pressed", String(autoSpin));
  });
  codeBtn.addEventListener("click", () => {
    showCode = !showCode;
    codeDrawer.classList.toggle("hidden", !showCode);
    codeBtn.classList.toggle("active", showCode);
  });
  closeCodeBtn.addEventListener("click", () => {
    showCode = false;
    codeDrawer.classList.add("hidden");
    codeBtn.classList.remove("active");
  });

  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      paletteKey = btn.dataset.palette;
      const pal = PALETTES[paletteKey];
      document.querySelectorAll(".swatch").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.documentElement.style.setProperty("--accent", pal.accent);
      document.documentElement.style.setProperty("--accent-rgb", pal.accentRgb);
      document.documentElement.style.setProperty("--bg-top", pal.bgCssTop);
      document.documentElement.style.setProperty("--bg-mid", pal.bgCssMid);
      document.documentElement.style.setProperty("--bg-bot", pal.bgCssBot);
    });
  });

  const activePointers = new Map();
  let pinchDist = 0;
  function getPinchDist() {
    const pts = Array.from(activePointers.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (e.target !== canvas) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
    dragging = activePointers.size > 0;
    if (activePointers.size === 1) {
      lastPx = e.clientX;
      lastPy = e.clientY;
      lastMoveMs = performance.now();
      yawVel = 0;
      pitchVel = 0;
    } else if (activePointers.size >= 2) {
      pinchDist = getPinchDist();
      yawVel = 0;
      pitchVel = 0;
    }
    if (e.pointerType !== "mouse") {
      pointerActive = false;
      if (lastHoverPetal !== -1) {
        lastHoverPetal = -1;
        hoverPill.style.opacity = "0";
      }
    }
  }, { passive: false });

  function handlePointerMove(e) {
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = e.pointerType === "mouse" && e.target === canvas;
    if (!activePointers.has(e.pointerId)) return;
    if (e.pointerType !== "mouse") e.preventDefault();
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
    const now = performance.now();
    const mDt = Math.max(0.008, (now - lastMoveMs) / 1000);
    if (activePointers.size === 1) {
      const dx = e.clientX - lastPx;
      const dy = e.clientY - lastPy;
      if (Math.abs(dx) < 220 && Math.abs(dy) < 220) {
        const dYaw = -dx * 0.008;
        const dPitch = dy * 0.006;
        yaw += dYaw;
        pitch = clamp(pitch + dPitch, 0.06, 1.35);
        yawVel = lerp(yawVel, clamp(dYaw / mDt, -5.0, 5.0), 0.5);
        pitchVel = lerp(pitchVel, clamp(dPitch / mDt, -3.5, 3.5), 0.5);
      }
      lastPx = e.clientX;
      lastPy = e.clientY;
      lastMoveMs = now;
    } else if (activePointers.size >= 2) {
      const nextDist = getPinchDist();
      if (pinchDist > 8 && nextDist > 8) {
        manualZoom = clamp(manualZoom * (nextDist / pinchDist), 0.55, 2.5);
      }
      pinchDist = nextDist;
    }
  }
  canvas.addEventListener("pointermove", handlePointerMove, { passive: false });
  window.addEventListener("pointermove", handlePointerMove, { passive: false });

  function endPointer(e) {
    if (!activePointers.has(e.pointerId) && !dragging) return;
    activePointers.delete(e.pointerId);
    try {
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}
    if (activePointers.size === 1) {
      const remaining = Array.from(activePointers.values())[0];
      lastPx = remaining.x;
      lastPy = remaining.y;
      pinchDist = 0;
      dragging = true;
    } else if (activePointers.size === 0) {
      dragging = false;
      pinchDist = 0;
    }
  }
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("lostpointercapture", endPointer);
  window.addEventListener("pointerup", endPointer);
  window.addEventListener("pointercancel", endPointer);
  window.addEventListener("blur", () => {
    activePointers.clear();
    dragging = false;
    pinchDist = 0;
  });
  canvas.addEventListener("pointerleave", () => {
    pointerActive = false;
    if (lastHoverPetal !== -1) {
      lastHoverPetal = -1;
      hoverPill.style.opacity = "0";
    }
  });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    manualZoom = clamp(manualZoom - e.deltaY * 0.001, 0.55, 2.5);
  }, { passive: false });

  const projMat = M4.create(), viewMat = M4.create(), vpMat = M4.create();
  function projectToScreen(x, y, z) {
    const cx = vpMat[0] * x + vpMat[4] * y + vpMat[8] * z + vpMat[12];
    const cy = vpMat[1] * x + vpMat[5] * y + vpMat[9] * z + vpMat[13];
    const cz = vpMat[2] * x + vpMat[6] * y + vpMat[10] * z + vpMat[14];
    const cw = vpMat[3] * x + vpMat[7] * y + vpMat[11] * z + vpMat[15];
    const invW = 1 / (cw || 1);
    return { sx: (cx * invW * 0.5 + 0.5) * viewW, sy: (0.5 - cy * invW * 0.5) * viewH, vz: cz };
  }

  function updateLyrics(dt) {
    if (!experienceStarted) {
      songClock = 0;
      if (lastActiveLyric !== -1) {
        lastActiveLyric = -1;
        for (let i = 0; i < lyricEls.length; i++) {
          lyricEls[i].classList.remove("active", "past");
          lyricEls[i].classList.add("next");
        }
      }
      return;
    }
    const songPlaying = !!(customAudioEl && !customAudioEl.paused);
    if (songPlaying) {
      songClock = Math.min(DURATION_SEC, customAudioEl.currentTime);
    } else if (!audioCompleted) {
      songClock = Math.min(DURATION_SEC, songClock + dt);
    }

    const songEnded = audioCompleted || (!songPlaying && songClock >= DURATION_SEC - 0.05);
    lyricsBackdrop.classList.toggle("ended", songEnded);
    renderFinaleBackground(dt, songEnded, clockTime, PALETTES[paletteKey]);

    if (songEnded) {
      lastActiveLyric = -1;
      return;
    }

    const t = songClock;
    let activeIdx = -1;
    for (let i = 0; i < SONG_LYRICS.length; i++) {
      if (t >= SONG_LYRICS[i].start && t < SONG_LYRICS[i].end) {
        activeIdx = i;
        break;
      }
    }
    if (activeIdx !== lastActiveLyric) {
      lastActiveLyric = activeIdx;
      for (let i = 0; i < lyricEls.length; i++) {
        lyricEls[i].classList.toggle("active", i === activeIdx);
        lyricEls[i].classList.toggle("past", activeIdx !== -1 && i < activeIdx);
        lyricEls[i].classList.toggle("next", activeIdx === -1 || i > activeIdx);
      }
    }
  }

  function render(nowMs) {
    const dt = Math.min((nowMs - lastFrameMs) / 1000, 0.05);
    lastFrameMs = nowMs;
    if (experienceStarted) clockTime += dt;

    updateLyrics(dt);

    if (experienceStarted && progress < 1) {
      const targetProg = startOffsetProgress > 0
        ? lerp(startOffsetProgress, 1.0, clamp(songClock / DURATION_SEC, 0, 1))
        : clamp(songClock / DURATION_SEC, 0, 1);
      progress = targetProg;
      progressSlider.value = String(Math.round(progress * 1000));
    }
    if (!dragging) {
      if (experienceStarted && autoSpin) yaw += dt * 0.18;
      if (Math.abs(yawVel) > 0.001 || Math.abs(pitchVel) > 0.001) {
        yaw += yawVel * dt;
        pitch = clamp(pitch + pitchVel * dt, 0.06, 1.35);
        yawVel *= Math.exp(-dt * 7.5);
        pitchVel *= Math.exp(-dt * 8.5);
      }
    }

    const tSec = songClock;
    if (openingVeil) {
      let veilAlpha = 1.0;
      if (blockedAtStart && !experienceStarted) veilAlpha = 0.0;
      else if (experienceStarted) veilAlpha = startOffsetProgress > 0 ? 0.0 : 1.0 - smoothstep(0.08, 1.15, tSec);
      openingVeil.style.opacity = veilAlpha.toFixed(3);
    }

    if (!dragging && experienceStarted && progress >= 0.86) {
      endZoomClock = Math.min(8.5, endZoomClock + dt);
    }

    const pal = PALETTES[paletteKey];
    let camDist = 5.4 / manualZoom, camPitch = pitch, targetY = -0.45;
    if (autoCam) {
      let zoomBell = 0;
      if (endZoomClock > 0 && endZoomClock < 8.5) {
        if (endZoomClock < 2.5) zoomBell = easeInOutSine(endZoomClock / 2.5);
        else if (endZoomClock < 5.2) zoomBell = 1.0;
        else zoomBell = 1.0 - easeInOutSine((endZoomClock - 5.2) / 3.3);
      }
      camDist = (lerp(3.1, 5.4, smoothstep(0.05, 0.38, progress)) / manualZoom) * (1.0 - zoomBell * 0.65);
      camPitch = clamp(pitch + zoomBell * 0.34, 0.06, 1.42);
      targetY = lerp(0.32, -0.58, smoothstep(0.06, 0.4, progress)) + zoomBell * 0.92;
    }

    const camPos = [
      Math.cos(camPitch) * Math.sin(yaw) * camDist,
      targetY + Math.sin(camPitch) * camDist,
      Math.cos(camPitch) * Math.cos(yaw) * camDist
    ];

    M4.perspective(projMat, 0.72, Math.max(0.4, viewW / Math.max(1, viewH)), 0.1, 45.0);
    M4.lookAt(viewMat, camPos, [0, targetY, 0], [0, 1, 0]);
    M4.multiply(vpMat, projMat, viewMat);

    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFBO.fb);
    gl.viewport(0, 0, sceneFBO.w, sceneFBO.h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const stemGrow = easeOutCubic(smoothstep(0.06, 0.44, progress));
    if (stemGrow > 0.02) {
      const stemDirty = Math.abs(stemGrow - stemMeshBuf.key) > 0.001;
      if (stemDirty) { stemMeshBuf.key = stemGrow; thornsMeshBuf.key = stemGrow; }
      uploadAndDrawBotany(stemMeshBuf, stemDirty ? createStemMesh(stemGrow) : null, vpMat, camPos, pal.stemGlow, pal.stemCore, 0.0, 1.0);
      uploadAndDrawBotany(thornsMeshBuf, stemDirty ? createThornsMesh(stemGrow) : null, vpMat, camPos, pal.stemGlow, pal.stemCore, 2.0, 1.0);
      const leafSpecs = [
        { v: 0.24, yaw: 0.18, pitch: 0.24, len: 0.96, w: 0.36, t0: 0.18 },
        { v: 0.32, yaw: Math.PI - 0.22, pitch: 0.26, len: 0.92, w: 0.34, t0: 0.22 },
        { v: 0.52, yaw: 0.58, pitch: 0.22, len: 0.72, w: 0.28, t0: 0.28 },
        { v: 0.68, yaw: -Math.PI + 0.45, pitch: 0.2, len: 0.58, w: 0.23, t0: 0.34 }
      ];
      for (let li = 0; li < leafSpecs.length; li++) {
        const lf = leafSpecs[li], lVis = easeOutCubic(clamp((progress - lf.t0) / 0.15, 0, 1));
        if (lVis <= 0.02) continue;
        const lKey = stemGrow * 10.0 + lVis;
        const lDirty = Math.abs(lKey - leafMeshBufs[li].key) > 0.001;
        if (lDirty) leafMeshBufs[li].key = lKey;
        uploadAndDrawBotany(leafMeshBufs[li], lDirty ? buildLeafMesh(lf.v, stemGrow, lf.yaw, lf.pitch, lf.len, lf.w, lVis) : null, vpMat, camPos, pal.stemGlow, pal.stemCore, 1.0, lVis);
      }
    }
    const calyxVis = smoothstep(0.03, 0.24, progress);
    if (calyxVis > 0.02) {
      const cOpen = smoothstep(0.24, 0.85, progress);
      const cDirty = Math.abs(cOpen - calyxMeshBuf.key) > 0.001;
      if (cDirty) calyxMeshBuf.key = cOpen;
      uploadAndDrawBotany(calyxMeshBuf, cDirty ? buildCalyxMesh(cOpen) : null, vpMat, camPos, pal.stemGlow, pal.stemCore, 2.0, calyxVis);
    }

    gl.depthMask(true);
    gl.useProgram(petalProg);
    gl.uniformMatrix4fv(P_LOC.uVP, false, vpMat);
    gl.uniform3fv(P_LOC.uCamPos, camPos);
    gl.uniform3fv(P_LOC.uCoreColor, pal.petalCore);
    gl.uniform3fv(P_LOC.uMidColor, pal.petalMid);
    gl.uniform3fv(P_LOC.uRimColor, pal.petalRim);
    gl.uniform1f(P_LOC.uTime, clockTime);
    gl.uniform1i(P_LOC.uPetalTex, 0);

    const locPPos = P_LOC.aPos, locPNorm = P_LOC.aNorm, locPUV = P_LOC.aUV;
    const uLayerLoc = P_LOC.uLayer, uOpLoc = P_LOC.uOpacity, uBreathLoc = P_LOC.uBreath;

    for (let i = 0; i < PETALS.length; i++) {
      const p = PETALS[i];
      p.opacity = smoothstep(0.02, 0.22, progress);
      if (p.opacity <= 0.01) continue;
      const openT = easeInOutSine(clamp((progress - p.bloomStart) / (p.bloomEnd - p.bloomStart), 0, 1));
      p.openT = openT;
      if (Math.abs(openT - p.lastOpenT) > 0.0008) {
        p.lastOpenT = openT;
        updatePetalGeometry(p, openT);
      }
      const proj = projectToScreen(p.centerX, p.centerY, p.centerZ);
      const dxC = p.centerX - camPos[0], dyC = p.centerY - camPos[1], dzC = p.centerZ - camPos[2];
      p.distSq = dxC * dxC + dyC * dyC + dzC * dzC;
      p.hitX = proj.sx;
      p.hitY = proj.sy;
      p.hitR = clamp((viewW * 0.18) / camDist, 24, 105) * (0.65 + p.layer * 0.65);
    }

    // Draw petals core-to-outer with depth write locked
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, petalIdxBuf);
    gl.activeTexture(gl.TEXTURE0);

    for (let i = 0; i < PETALS.length; i++) {
      const p = PETALS[i];
      if (p.opacity <= 0.01) continue;
      gl.bindTexture(gl.TEXTURE_2D, petalTextures[p.texIdx].tex);
      gl.uniform1f(uLayerLoc, p.layer);
      gl.uniform1f(uOpLoc, p.opacity);
      gl.uniform1f(uBreathLoc, experienceStarted ? p.openT : 0.0);

      gl.bindBuffer(gl.ARRAY_BUFFER, p.posBuf); gl.enableVertexAttribArray(locPPos); gl.vertexAttribPointer(locPPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, p.normBuf); gl.enableVertexAttribArray(locPNorm); gl.vertexAttribPointer(locPNorm, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, p.uvBuf); gl.enableVertexAttribArray(locPUV); gl.vertexAttribPointer(locPUV, 2, gl.FLOAT, false, 0, 0);
      gl.drawElements(gl.TRIANGLES, PETAL_INDICES.length, gl.UNSIGNED_SHORT, 0);
    }

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFBO_A.fb);
    gl.viewport(0, 0, bloomFBO_A.w, bloomFBO_A.h);
    gl.useProgram(brightProg);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneFBO.tex);
    gl.uniform1i(BRIGHT_LOC.uTex, 0);
    drawQuad(brightProg);

    gl.useProgram(blurProg);
    const dirLoc = BLUR_LOC.uDir;
    gl.uniform1i(BLUR_LOC.uTex, 0);
    for (let iter = 0; iter < 2; iter++) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFBO_B.fb); gl.viewport(0, 0, bloomFBO_B.w, bloomFBO_B.h);
      gl.bindTexture(gl.TEXTURE_2D, bloomFBO_A.tex); gl.uniform2f(dirLoc, (1.4 + iter * 0.8) / bloomFBO_A.w, 0); drawQuad(blurProg);
      gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFBO_A.fb); gl.viewport(0, 0, bloomFBO_A.w, bloomFBO_A.h);
      gl.bindTexture(gl.TEXTURE_2D, bloomFBO_B.tex); gl.uniform2f(dirLoc, 0, (1.4 + iter * 0.8) / bloomFBO_B.h); drawQuad(blurProg);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(compProg);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneFBO.tex); gl.uniform1i(COMP_LOC.uScene, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bloomFBO_A.tex); gl.uniform1i(COMP_LOC.uBloom, 1);
    drawQuad(compProg);

    let hoveredIdx = -1, minDistSq = Infinity;
    if (pointerActive && !dragging) {
      for (let i = 0; i < PETALS.length; i++) {
        const p = PETALS[i];
        if (p.opacity <= 0.1) continue;
        const dx = pointerX - p.hitX, dy = pointerY - p.hitY;
        if (dx * dx + dy * dy <= p.hitR * p.hitR && p.distSq < minDistSq) {
          minDistSq = p.distSq;
          hoveredIdx = p.index;
        }
      }
    }
    if (hoveredIdx !== -1) {
      const p = PETALS[hoveredIdx];
      if (lastHoverPetal !== hoveredIdx) {
        lastHoverPetal = hoveredIdx;
        const langs = petalTextures[p.texIdx].sampleLangs;
        hoverLang.textContent = langs.map((l) => l[0]).join(" · ");
        hoverPhrase.textContent = langs.map((l) => l[1]).join("  •  ");
      }
      const px = clamp(pointerX, 130, viewW - 130);
      const py = clamp(pointerY, 64, viewH - 80);
      hoverPill.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -140%)`;
      hoverPill.style.opacity = "1";
    } else if (lastHoverPetal !== -1) {
      lastHoverPetal = -1;
      hoverPill.style.opacity = "0";
    }

    if (showCode) {
      const chars = Math.floor(LIVE_CODE_TEXT.length * clamp(progress * 1.15, 0.05, 1));
      if (chars !== lastCodeChars) {
        lastCodeChars = chars;
        codeOutput.textContent = LIVE_CODE_TEXT.slice(0, chars) + "▌";
      }
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
