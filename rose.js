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

      float sideDist = (1.0 - abs(u)) * (0.42 + 0.46 * (1.0 - pow(max(0.0, (v - 0.66) / 0.34), 2.1)));
      float topDist = 1.0 - v;
      float edgeDist = min(sideDist, topDist * 1.25);
      float edgeCore = smoothstep(0.028, 0.0, edgeDist);
      float edgeHalo = smoothstep(0.15, 0.0, edgeDist);
      float rimBand = smoothstep(0.11, 0.0, edgeDist) * smoothstep(0.22, 0.62, v);

      float depthAO = mix(0.10, 1.0, smoothstep(0.0, 0.56, v)) * mix(0.42, 1.0, uLayer);
      vec3 velvetAbyss = uCoreColor * 0.07;
      vec3 L1 = normalize(vec3(0.44, 0.82, 0.54));
      vec3 L2 = normalize(vec3(-0.62, 0.42, -0.58));
      float wrapKey = clamp((dot(N, L1) + 0.55) / 1.55, 0.0, 1.0);
      float backGlow = pow(max(dot(V, -L2), 0.0), 2.5) * (0.50 + 0.50 * v) * 0.34;
      float veinWave = sin(u * 24.0 + sin(v * 5.2) * 1.15) * 0.5 + 0.5;
      float petalVeins = mix(0.95, 1.04, veinWave * smoothstep(0.05, 0.45, v) * smoothstep(0.98, 0.40, v));
      vec3 bodyCol = mix(uCoreColor * 0.48, uMidColor * (0.76 + 0.24 * wrapKey), smoothstep(0.14, 0.84, v)) * petalVeins;
      vec3 baseCol = mix(velvetAbyss, bodyCol, smoothstep(0.04, 0.58, v)) * depthAO * topLight;

      float claw = smoothstep(0.0, 0.22, v);
      float tipRound = pow(max(0.001, 1.0 - pow(max(0.0, (v - 0.66) / 0.34), 2.1)), 0.48);
      float wProf = max(0.06, (0.14 + 0.86 * claw) * tipRound);
      float uScale = mix(0.24, 1.0, wProf);
      vec2 texCoord = vec2(u * uScale * 0.48 + 0.5, v);
      vec4 glyphSample = texture2D(uPetalTex, texCoord, -0.95);
      float glyphMask = smoothstep(0.22, 0.64, glyphSample.a);
      float textFade = smoothstep(0.03, 0.09, v) * smoothstep(0.985, 0.94, v) * smoothstep(0.985, 0.92, abs(u));
      float finalGlyph = glyphMask * textFade;

      vec3 rawCol = glyphSample.rgb / max(0.08, glyphSample.a);
      float pinkAmt = clamp((rawCol.r - rawCol.g) * 1.9, 0.0, 1.0);
      vec3 whiteTxt = mix(vec3(1.0), uRimColor, 0.10) * 0.92;
      vec3 pinkTxt = mix(vec3(1.0, 0.36, 0.68), mix(uMidColor, uRimColor, 0.62), 0.30) * 0.94;
      vec3 glyphColor = mix(whiteTxt, pinkTxt, pinkAmt);

      // Soft satin velvet sheen and crisp pinpoint rim glints
      vec3 H1 = normalize(L1 + V);
      vec3 H2 = normalize(L2 + V);
      float satinSheen = pow(max(dot(N, H1), 0.0), 14.0) * 0.22 + pow(max(dot(N, H2), 0.0), 12.0) * 0.14;

      float sparkleStar = 0.0;
      if (rimBand > 0.005) {
        vec2 spUV = vec2(u * wProf, v);
        vec2 gA = vec2(spUV.x * 72.0 + uLayer * 5.3, spUV.y * 88.0);
        vec2 idA = floor(gA);
        vec2 fA = fract(gA) - 0.5;
        float hA = fract(sin(dot(idA, vec2(127.1, 311.7)) + uLayer * 73.1) * 43758.5453);
        float hA2 = fract(hA * 19.37 + 0.13);
        float dotA = smoothstep(0.13, 0.015, length(fA - vec2(hA - 0.5, hA2 - 0.5) * 0.44));
        vec3 facetNA = normalize(N + vec3(hA - 0.5, hA2 - 0.5, 0.22 * (hA - 0.5)) * 0.52);
        float specA = pow(max(dot(facetNA, H1), 0.0), 64.0) * 1.15 + pow(max(dot(facetNA, H2), 0.0), 56.0) * 0.90;

        vec2 gB = vec2(spUV.x * 118.0 - uLayer * 7.1, spUV.y * 142.0);
        vec2 idB = floor(gB);
        vec2 fB = fract(gB) - 0.5;
        float hB = fract(sin(dot(idB, vec2(269.5, 183.3)) + uLayer * 41.9) * 19283.4127);
        float hB2 = fract(hB * 23.11 + 0.27);
        float dotB = smoothstep(0.12, 0.012, length(fB - vec2(hB - 0.5, hB2 - 0.5) * 0.44));
        vec3 facetNB = normalize(N + vec3(hB - 0.5, hB2 - 0.5, 0.22 * (hB - 0.5)) * 0.56);
        float specB = pow(max(dot(facetNB, H1), 0.0), 72.0) + pow(max(dot(facetNB, H2), 0.0), 64.0);

        sparkleStar = (dotA * step(0.76, hA) * specA + dotB * step(0.80, hB) * specB) * rimBand;
      }
      float edgeSheen = edgeCore * (0.28 + 0.45 * max(dot(N, H1), dot(N, H2)) + crispFresnel * 0.35);
      vec3 satinTint = mix(uMidColor, uRimColor, 0.65);
      vec3 diamondCol = mix(uRimColor, vec3(1.0), 0.88);

      vec3 surfaceCol = baseCol
        + uMidColor * (fresnel * 0.30 + backGlow)
        + satinTint * satinSheen
        + uRimColor * (edgeHalo * 0.16 + edgeCore * 0.52 + crispFresnel * 0.28)
        + diamondCol * (sparkleStar * 1.15 + edgeSheen * 0.28);

      vec3 finalCol = mix(surfaceCol, glyphColor, finalGlyph * 0.96);
      float baseDepthFade = mix(0.94, 1.0, smoothstep(0.02, 0.32, v));
      float finalAlpha = clamp((baseDepthFade + fresnel * 0.08 + finalGlyph * 0.10) * uOpacity, 0.0, 1.0);
      if (finalAlpha < 0.02) discard;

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
    uniform vec2 uTexel;
    varying vec2 vUV;
    void main() {
      vec4 sc = texture2D(uScene, vUV);
      vec4 sN = texture2D(uScene, vUV + vec2(0.0, uTexel.y));
      vec4 sS = texture2D(uScene, vUV - vec2(0.0, uTexel.y));
      vec4 sE = texture2D(uScene, vUV + vec2(uTexel.x, 0.0));
      vec4 sW = texture2D(uScene, vUV - vec2(uTexel.x, 0.0));
      vec4 avg4 = (sN + sS + sE + sW) * 0.25;
      float edgeContrast = clamp((abs(sN.a - sS.a) + abs(sE.a - sW.a) + length(sN.rgb - sS.rgb) * 0.45 + length(sE.rgb - sW.rgb) * 0.45) * 0.85, 0.0, 0.55);
      sc = mix(sc, avg4, edgeContrast);

      vec3 bl = texture2D(uBloom, vUV).rgb * 0.58;
      vec3 hdr = sc.rgb + bl;
      vec3 col = (hdr * (2.51 * hdr + 0.03)) / (hdr * (2.43 * hdr + 0.59) + 0.14);
      vec2 vd = vUV - 0.5;
      col *= clamp(1.0 - dot(vd, vd) * 0.24, 0.72, 1.0);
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
  const COMP_LOC = { uScene: gl.getUniformLocation(compProg, "uScene"), uBloom: gl.getUniformLocation(compProg, "uBloom"), uTexel: gl.getUniformLocation(compProg, "uTexel") };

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

      const archAmp = lerp(36, 14, rf);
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
    dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2);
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
    const bloomScale = isMobile ? 0.22 : 0.28;
    const bw = Math.max(2, Math.floor(pw * bloomScale));
    const bh = Math.max(2, Math.floor(ph * bloomScale));
    bloomFBO_A = createFBO(bw, bh);
    bloomFBO_B = createFBO(bw, bh);
  }
  window.addEventListener("resize", resize);
  resize();

  const P_COLS = 26, P_ROWS = 26, P_STRIDE = P_COLS + 1, PETAL_INDICES = [];
  for (let r = 0; r < P_ROWS; r++) {
    for (let c = 0; c < P_COLS; c++) {
      const a = r * P_STRIDE + c, b = a + 1, d = a + P_STRIDE, e = d + 1;
      PETAL_INDICES.push(a, b, d, b, e, d);
    }
  }
  const petalIdxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, petalIdxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(PETAL_INDICES), gl.STATIC_DRAW);

  const NUM_PETALS = 40, PETALS = [], vertCount = P_STRIDE * P_STRIDE;
  for (let i = 0; i < NUM_PETALS; i++) {
    const layer = i / (NUM_PETALS - 1);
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
      rBase: lerp(0.024, 0.135, Math.pow(layer, 1.05)),
      yBase: lerp(0.075, -0.035, Math.pow(layer, 0.95)),
      budLen: lerp(0.96, 0.88, Math.pow(layer, 0.85)),
      openLen: lerp(0.92, 1.44, Math.pow(layer, 0.64)),
      halfArc: lerp(1.16, 0.82, Math.pow(layer, 0.65)),
      budTilt: lerp(0.01, 0.06, Math.pow(layer, 1.15)),
      openTilt: lerp(0.24, 1.56, Math.pow(layer, 1.06)),
      reflexAmt: lerp(0.04, 0.84, Math.pow(layer, 1.24)),
      bloomStart: 0.18 + (1 - layer) * 0.36,
      bloomEnd: 0.76 + (1 - layer) * 0.20,
      posArr: new Float32Array(vertCount * 3), normArr: new Float32Array(vertCount * 3),
      posBuf: gl.createBuffer(), normBuf: gl.createBuffer(), uvBuf,
      centerX: 0, centerY: 0, centerZ: 0, distSq: 0, hitX: 0, hitY: 0, hitR: 0, opacity: 0, lastOpenT: -1, openT: 0
    });
  }

  const _spineR = new Float32Array(P_ROWS + 1);
  const _spineY = new Float32Array(P_ROWS + 1);

  function updatePetalGeometry(p, openT) {
    const cosPhi = Math.cos(p.phi), sinPhi = Math.sin(p.phi), pos = p.posArr, norm = p.normArr;
    const baseOpen = easeInOutSine(openT);
    const rimSoft = smoothstep(0.0, 0.70, openT);
    const tipRoll = Math.pow(baseOpen, 1.28);
    const tilt = lerp(p.budTilt, p.openTilt, baseOpen);
    const ds = lerp(p.budLen, p.openLen, baseOpen) / P_ROWS;
    let rCur = p.rBase, yCur = p.yBase;
    _spineR[0] = rCur;
    _spineY[0] = yCur;
    for (let r = 1; r <= P_ROWS; r++) {
      const vMid = (r - 0.5) / P_ROWS;
      const baseBow = (0.48 - vMid * 0.84) * (0.28 + 0.34 * p.layer) * (1.0 - baseOpen * 0.72);
      const openSweep = Math.pow(vMid, 0.68) * tilt;
      const budCup = -(1.0 - rimSoft) * Math.pow(Math.max(0, (vMid - 0.44) / 0.56), 1.35) * (0.14 + p.layer * 0.14);
      const reflexCurl = Math.pow(Math.max(0, (vMid - 0.56) / 0.44), 1.75) * p.reflexAmt * (0.14 * rimSoft + 0.86 * tipRoll);
      const ang = 0.04 + p.layer * 0.16 + baseBow + openSweep + budCup + reflexCurl;
      rCur += Math.sin(ang) * ds;
      yCur += Math.cos(ang) * ds;
      _spineR[r] = rCur;
      _spineY[r] = yCur;
    }

    let idx = 0, sumX = 0, sumY = 0, sumZ = 0;
    for (let r = 0; r <= P_ROWS; r++) {
      const v = r / P_ROWS;
      const claw = smoothstep(0.0, 0.22, v);
      const tipRound = Math.pow(Math.max(0.001, 1.0 - Math.pow(Math.max(0, (v - 0.66) / 0.34), 2.1)), 0.48);
      const wProfile = Math.max(0.06, (0.14 + 0.86 * claw) * tipRound);
      const rSpine = _spineR[r], ySpine = _spineY[r];
      const cleft = p.layer > 0.3 ? Math.pow(v, 4.5) * 0.022 * p.layer : 0;
      const spiralTwist = (1 - p.layer) * v * (0.48 - baseOpen * 0.14);
      for (let c = 0; c <= P_COLS; c++) {
        const u = (c / P_COLS) * 2 - 1;
        const theta = p.phi + u * p.halfArc * wProfile + spiralTwist;
        const shellBelly = (1 - u * u) * lerp(0.004, 0.015, p.layer) * Math.sin(v * Math.PI) * (0.55 + 0.45 * baseOpen);
        const cornerReflex = Math.pow(Math.abs(u), 2.2) * Math.pow(Math.max(0, (v - 0.56) / 0.44), 1.6) * p.reflexAmt * baseOpen * 0.055;
        const centerArch = Math.exp(-u * u * 7.0) * Math.pow(v, 2.2) * 0.010 - Math.exp(-u * u * 16.0) * cleft;
        const silkWave = Math.sin(u * 4.2 + p.seed) * 0.004 * Math.pow(Math.max(0, (v - 0.68) / 0.32), 1.5) * (0.35 + 0.65 * baseOpen);
        const rad = Math.max(0.016, rSpine + shellBelly + cornerReflex);
        const wx = Math.cos(theta) * rad, wz = Math.sin(theta) * rad, wy = ySpine + silkWave - cornerReflex * 0.42 + centerArch;
        pos[idx] = wx; pos[idx + 1] = wy; pos[idx + 2] = wz; idx += 3;
        if (r === 16 && c === 13) { sumX = wx; sumY = wy; sumZ = wz; }
      }
    }
    p.centerX = sumX; p.centerY = sumY; p.centerZ = sumZ;
    for (let r = 0; r <= P_ROWS; r++) {
      const r0 = Math.max(0, r - 1), r1 = Math.min(P_ROWS, r + 1);
      for (let c = 0; c <= P_COLS; c++) {
        const c0 = Math.max(0, c - 1), c1 = Math.min(P_COLS, c + 1);
        const iL = (r * P_STRIDE + c0) * 3, iR = (r * P_STRIDE + c1) * 3, iD = (r0 * P_STRIDE + c) * 3, iU = (r1 * P_STRIDE + c) * 3;
        const tx = pos[iR] - pos[iL], ty = pos[iR + 1] - pos[iL + 1], tz = pos[iR + 2] - pos[iL + 2];
        const bx = pos[iU] - pos[iD], by = pos[iU + 1] - pos[iD + 1], bz = pos[iU + 2] - pos[iD + 2];
        const nx = ty * bz - tz * by, ny = tz * bx - tx * bz, nz = tx * by - ty * bx, nLen = Math.hypot(nx, ny, nz), oi = (r * P_STRIDE + c) * 3;
        if (nLen > 1e-5) { norm[oi] = nx / nLen; norm[oi + 1] = ny / nLen; norm[oi + 2] = nz / nLen; }
        else { norm[oi] = cosPhi; norm[oi + 1] = 0.35; norm[oi + 2] = sinPhi; }
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, p.posBuf); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, p.normBuf); gl.bufferData(gl.ARRAY_BUFFER, norm, gl.STATIC_DRAW);
  }

  function stemCurveAt(v, growT) {
    const bottomY = lerp(-0.32, -3.5, growT);
    return { x: Math.sin(v * Math.PI * 1.25) * 0.14 * growT, y: lerp(0.01, bottomY, v), z: Math.cos(v * Math.PI * 0.9) * 0.06 * growT - 0.06 * growT };
  }

  function createStemMesh(growT) {
    const segsY = 48, segsR = 12, pos = [], norm = [], uvs = [], idx = [];
    for (let i = 0; i <= segsY; i++) {
      const v = Math.pow(i / segsY, 1.45), pt = stemCurveAt(v, growT), yDrop = Math.max(0, 0.01 - pt.y), nb = Math.sin(v * Math.PI * 4.5);
      const hipBulge = Math.exp(-Math.pow((yDrop - 0.075) / 0.062, 2)) * 0.110;
      const rad = lerp(0.046, 0.032, v) + hipBulge + (nb > 0.92 ? (nb - 0.92) * 0.08 : 0);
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
        const v = r / 7, rad = 0.125 + v * lerp(0.24, 0.48, openT), y = -0.055 - v * lerp(0.05, 0.34, openT) + Math.sin(v * Math.PI * 0.72) * lerp(0.055, 0.02, openT), w = Math.sin(Math.pow(v, 0.58) * Math.PI) * 0.115 * (1.0 - 0.35 * v);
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
  const ambientMotes = Array.from({ length: isMobile ? 28 : 44 }, (_, i) => ({
    x: ((i * 0.6180339887) % 1),
    y: ((i * 0.3819660113 + 0.13) % 1),
    r: 0.75 + (i % 4) * 0.42,
    speed: 0.008 + (i % 6) * 0.0032,
    drift: 0.0028 + (i % 5) * 0.0014,
    phase: i * 1.43,
    hueType: i % 3
  }));
  const ambientBokeh = Array.from({ length: isMobile ? 6 : 10 }, (_, i) => ({
    x: ((i * 0.431 + 0.09) % 1),
    y: ((i * 0.293 + 0.16) % 1),
    radScale: 0.036 + (i % 4) * 0.018,
    speed: 0.005 + (i % 3) * 0.0025,
    phase: i * 1.79,
    warm: i % 2 === 1
  }));

  function renderFinaleBackground(dt, finaleActive, time, pal) {
    finaleMix = clamp(finaleMix + (finaleActive ? 1 : -1) * dt * 0.55, 0, 1);
    const ambStrength = 0.46 + 0.54 * finaleMix;
    fctx.clearRect(0, 0, viewW, viewH);

    const cx = viewW * 0.5;
    const cy = viewH * 0.44;
    const minDim = Math.min(viewW, viewH);
    const rgb = pal.accentRgb;

    // Subtle breathing twilight halo mist behind the rose
    for (let a = 0; a < 2; a++) {
      const ang = time * (0.10 + a * 0.04) + a * 2.4;
      const ax = cx + Math.cos(ang) * minDim * 0.14;
      const ay = cy + Math.sin(ang * 0.85) * minDim * 0.09;
      const rad = minDim * (0.44 + 0.05 * Math.sin(time * 0.35 + a));
      const g = fctx.createRadialGradient(ax, ay, 0, ax, ay, rad);
      const col = a === 0 ? rgb : "255, 222, 198";
      g.addColorStop(0, `rgba(${col}, ${((0.10 + 0.07 * finaleMix) * ambStrength).toFixed(3)})`);
      g.addColorStop(0.52, `rgba(${col}, ${(0.035 * ambStrength).toFixed(3)})`);
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = g;
      fctx.fillRect(0, 0, viewW, viewH);
    }

    // Soft out-of-focus evening depth bokeh
    for (let b = 0; b < ambientBokeh.length; b++) {
      const bk = ambientBokeh[b];
      bk.y -= bk.speed * dt;
      if (bk.y < -0.14) bk.y = 1.14;
      const bx = bk.x * viewW + Math.sin(time * 0.28 + bk.phase) * 20;
      const by = bk.y * viewH;
      const bRad = minDim * bk.radScale;
      const bAlpha = (0.015 + 0.014 * Math.sin(time * 0.6 + bk.phase)) * ambStrength;
      const bg = fctx.createRadialGradient(bx, by, 0, bx, by, bRad);
      const bCol = bk.warm ? "255, 228, 204" : rgb;
      bg.addColorStop(0, `rgba(${bCol}, ${bAlpha.toFixed(3)})`);
      bg.addColorStop(0.55, `rgba(${bCol}, ${(bAlpha * 0.36).toFixed(3)})`);
      bg.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = bg;
      fctx.beginPath();
      fctx.arc(bx, by, bRad, 0, Math.PI * 2);
      fctx.fill();
    }

    // Delicate rising golden-rose stardust motes
    for (let i = 0; i < ambientMotes.length; i++) {
      const m = ambientMotes[i];
      m.y -= m.speed * dt;
      m.x = (m.x + Math.sin(time * 0.42 + m.phase) * m.drift * dt + 1) % 1;
      if (m.y < -0.04) m.y = 1.04;
      const px = m.x * viewW;
      const py = m.y * viewH;
      const tw = 0.42 + 0.58 * Math.sin(time * 1.45 + m.phase);
      const col = m.hueType === 0 ? rgb : m.hueType === 1 ? "255, 232, 204" : "255, 206, 236";
      const alpha = (0.20 + 0.44 * tw) * ambStrength;
      const rad = m.r * (2.8 + tw * 1.2);
      const glow = fctx.createRadialGradient(px, py, 0, px, py, rad);
      glow.addColorStop(0, `rgba(255, 250, 253, ${(alpha * 1.08).toFixed(3)})`);
      glow.addColorStop(0.32, `rgba(${col}, ${(alpha * 0.65).toFixed(3)})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      fctx.fillStyle = glow;
      fctx.beginPath();
      fctx.arc(px, py, rad, 0, Math.PI * 2);
      fctx.fill();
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

  let animClock = 0;
  function updateLyrics(dt) {
    if (!experienceStarted) {
      songClock = 0;
      renderFinaleBackground(dt, false, animClock, PALETTES[paletteKey]);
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
    renderFinaleBackground(dt, songEnded, animClock, PALETTES[paletteKey]);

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
    animClock += dt;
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
      if (autoSpin) yaw += dt * 0.18;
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

    const stemFade = smoothstep(0.0, 0.12, progress);
    const stemGrow = easeOutCubic(smoothstep(0.0, 0.38, progress));
    if (stemFade > 0.01) {
      const stemDirty = Math.abs(stemGrow - stemMeshBuf.key) > 0.001;
      if (stemDirty) { stemMeshBuf.key = stemGrow; thornsMeshBuf.key = stemGrow; }
      uploadAndDrawBotany(stemMeshBuf, stemDirty ? createStemMesh(stemGrow) : null, vpMat, camPos, pal.stemGlow, pal.stemCore, 0.0, stemFade);
      uploadAndDrawBotany(thornsMeshBuf, stemDirty ? createThornsMesh(stemGrow) : null, vpMat, camPos, pal.stemGlow, pal.stemCore, 2.0, stemFade);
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
    const calyxVis = smoothstep(0.0, 0.14, progress);
    if (calyxVis > 0.01) {
      const cOpen = smoothstep(0.22, 0.85, progress);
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
      p.opacity = smoothstep(0.0, 0.12, progress);
      if (p.opacity <= 0.01) continue;
      const openT = clamp((progress - p.bloomStart) / (p.bloomEnd - p.bloomStart), 0, 1);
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
    gl.uniform2f(COMP_LOC.uTexel, 1.0 / sceneFBO.w, 1.0 / sceneFBO.h);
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
