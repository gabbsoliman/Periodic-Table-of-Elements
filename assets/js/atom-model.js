(() => {
function atomFallbackSVG(e) {
  const cx = 150, cy = 150, n = e.shells.length;
  const step = n > 1 ? 118 / n : 0;
  let out = `<svg viewBox="0 0 300 300" role="img" aria-label="Bohr model of ${e.name}"><defs>
    <radialGradient id="nuc"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="var(--c)"/></radialGradient></defs>`;
  
  e.shells.forEach((count, i) => {
    const r = 26 + step * (i + 1) - (n === 1 ? -16 : 0);
    const dur = 6 + i * 3.5;
    
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(150,180,255,.3)" stroke-dasharray="2 4"/>`;
    out += `<g class="orbit" style="animation-duration:${dur}s;${i % 2 ? 'animation-direction:reverse' : ''}">`;
    
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2;
      out += `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="3.4" fill="#62e6ff"><title>Shell ${i + 1}</title></circle>`;
    }
    out += '</g>';
  });
  out += `<circle cx="${cx}" cy="${cy}" r="14" fill="url(#nuc)"><animate attributeName="r" values="13;16;13" dur="2.4s" repeatCount="indefinite"/></circle></svg>`;
  return out;
}

function atomModelMarkup(e) {
  const shellText = e.shells.map((count, i) => `shell ${i + 1}: ${count} electron${count === 1 ? '' : 's'}`).join(', ');
  return `<div class="atom-model" tabindex="0" role="img" aria-label="Interactive 3D Bohr model of ${e.name}; ${shellText}. Drag to rotate or use the arrow keys."><canvas class="atom-canvas" aria-hidden="true"></canvas></div>`;
}

function initAtomModel(card, element, reduceMotion) {
  const model = card.querySelector('.atom-model');
  const canvas = card.querySelector('.atom-canvas');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true }) || canvas.getContext('experimental-webgl');
  if (!gl) {
    model.innerHTML = atomFallbackSVG(element);
    model.removeAttribute('tabindex');
    return () => {};
  }

  const vertexSource = `
    attribute vec3 aPosition; attribute float aSize; attribute vec4 aColor;
    uniform float uPixelRatio; varying vec4 vColor;
    void main() { gl_Position = vec4(aPosition, 1.0); gl_PointSize = aSize * uPixelRatio; vColor = aColor; }
`;

  const fragmentSource = `
    precision mediump float; uniform float uPointMode; varying vec4 vColor;
    void main() {
      if (uPointMode > 0.5) {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float light = 0.48 + 0.8 * sqrt(max(0.0, 1.0 - 4.0 * d * d));
        float alpha = 1.0 - smoothstep(0.36, 0.5, d);
        gl_FragColor = vec4(vColor.rgb * light, vColor.a * alpha);
      } else { gl_FragColor = vColor; }
    }
  `;

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  };

  let frame = 0, dragging = false, lastX = 0, lastY = 0;
  let rotX = -0.32, rotY = 0.45;

  try {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    
    const buffer = gl.createBuffer();
    const pos = gl.getAttribLocation(program, 'aPosition');
    const size = gl.getAttribLocation(program, 'aSize');
    const color = gl.getAttribLocation(program, 'aColor');
    const pointMode = gl.getUniformLocation(program, 'uPointMode');
    const pixelRatio = gl.getUniformLocation(program, 'uPixelRatio');
    
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(size); gl.vertexAttribPointer(size, 1, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(color); gl.vertexAttribPointer(color, 4, gl.FLOAT, false, 32, 16);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const put = (arr, x, y, z, px, rgba) => arr.push(x, y, z, px, rgba[0], rgba[1], rgba[2], rgba[3]);
    const neutronCount = Math.max(0, Math.round(+element.mass) - element.z);
    const nucleonCount = element.z + neutronCount;
    const nucleons = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nucleonCount; i++) {
      const y = nucleonCount === 1 ? 0 : 1 - 2 * (i + 0.5) / nucleonCount;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = i * goldenAngle;
      const radius = nucleonCount === 1 ? 0 : 0.13 * Math.cbrt((i + 1) / nucleonCount);
      nucleons.push([
        radius * ring * Math.cos(angle), radius * y,
        radius * ring * Math.sin(angle), i < element.z
      ]);
  }

    const transform = (x, y, z, tiltX, tiltY) => {
      let yy = y * Math.cos(tiltX) - z * Math.sin(tiltX);
      let zz = y * Math.sin(tiltX) + z * Math.cos(tiltX);
      let xx = x * Math.cos(tiltY) + zz * Math.sin(tiltY);
      zz = -x * Math.sin(tiltY) + zz * Math.cos(tiltY); x = xx;
      const oldY = yy;

      yy = oldY * Math.cos(rotX) - zz * Math.sin(rotX);
      zz = oldY * Math.sin(rotX) + zz * Math.cos(rotX);
      xx = x * Math.cos(rotY) + zz * Math.sin(rotY);
      zz = -x * Math.sin(rotY) + zz * Math.cos(rotY);
      
      const perspective = 2.45 / (3.1 - zz);
      return [xx * perspective, yy * perspective, -zz * 0.45];
    };

    const draw = timestamp => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      gl.viewport(0, 0, width, height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(pixelRatio, dpr); gl.uniform1f(pointMode, 0);

      const rings = [], points = [], secs = timestamp / 1000;
      element.shells.forEach((count, i) => {
        const radius = 0.27 + (i + 1) * 0.088;
        const tiltX = 0.38 + i * 0.69;
        const tiltY = i * 0.57 + secs * 0.72 * (i % 2 ? -1 : 1);
        const samples = 96;

        for (let j = 0; j < samples; j++) {
          const a = j * Math.PI * 2 / samples, b = (j + 1) * Math.PI * 2 / samples;
          const p = transform(radius * Math.cos(a), radius * Math.sin(a), 0, tiltX, tiltY);
          const q = transform(radius * Math.cos(b), radius * Math.sin(b), 0, tiltX, tiltY);
          put(rings, p[0], p[1], p[2], 1, [0.45, 0.68, 1, 0.34]);
          put(rings, q[0], q[1], q[2], 1, [0.45, 0.68, 1, 0.34]);
        }

        const offset = secs * (0.85 + i * 0.11) * (i % 2 ? -1 : 1);
        for (let k = 0; k < count; k++) {
          const a = k * Math.PI * 2 / count + offset;
          const p = transform(radius * Math.cos(a), radius * Math.sin(a), 0, tiltX, tiltY);
          put(points, p[0], p[1], p[2], 7, [0.38, 0.88, 1, 1]);
        }
      });

      for (const [x, y, z, isProton] of nucleons) {
        const p = transform(x, y, z, 0, 0);
        put(points, p[0], p[1], p[2], nucleonCount > 120 ? 3 : 4, isProton ? [1, 0.48, 0.58, 1] : [0.76, 0.82, 0.94, 1]);
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rings), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.LINES, 0, rings.length / 8);
      gl.uniform1f(pointMode, 1); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, points.length / 8);
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    draw(0);
    model.addEventListener('pointerdown', startDrag);
    model.addEventListener('pointermove', moveDrag);
    model.addEventListener('pointerup', stopDrag);
    model.addEventListener('pointercancel', stopDrag);
    model.addEventListener('keydown', keyTurn);

    function startDrag(ev) { dragging = true; lastX = ev.clientX; lastY = ev.clientY; model.classList.add('dragging'); model.setPointerCapture(ev.pointerId); }
    function moveDrag(ev) {
      if (!dragging) return;
      rotY += (ev.clientX - lastX) * 0.009; rotX += (ev.clientY - lastY) * 0.009;
      rotX = Math.max(-1.45, Math.min(1.45, rotX)); lastX = ev.clientX; lastY = ev.clientY;
      if (reduceMotion) draw(0);
    }

    function stopDrag() { dragging = false; model.classList.remove('dragging'); }
    function keyTurn(ev) {
      const step = 0.12;
      if (ev.key === 'ArrowLeft') rotY -= step;
      else if (ev.key === 'ArrowRight') rotY += step;
      else if (ev.key === 'ArrowUp') rotX -= step;
      else if (ev.key === 'ArrowDown') rotX += step;
      else return;
      ev.preventDefault(); rotX = Math.max(-1.45, Math.min(1.45, rotX));
      if (reduceMotion) draw(0);
    }
    if (!reduceMotion) frame = requestAnimationFrame(draw);
  } 
  
  catch (err) {
    model.innerHTML = atomFallbackSVG(element);
    model.removeAttribute('tabindex');
  }
  return () => cancelAnimationFrame(frame);
}

window.AtomModel = Object.freeze({ markup: atomModelMarkup, mount: initAtomModel });
})();
