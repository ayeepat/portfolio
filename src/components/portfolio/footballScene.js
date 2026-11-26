import {
  BufferGeometry, DataTexture, DirectionalLight, Float32BufferAttribute, Group,
  HemisphereLight, IcosahedronGeometry, LinearFilter, LinearMipmapLinearFilter,
  Mesh, MeshStandardMaterial, OrthographicCamera, RedFormat, Scene,
  SphereGeometry, Vector3, WebGLRenderer,
} from 'three';

function footballPanels() {
  const icosahedron = new IcosahedronGeometry(1);
  const positions = icosahedron.getAttribute('position');
  const vertices = new Map();
  const neighbors = new Map();
  const hexagons = [];

  function corner(index) {
    const point = new Vector3().fromBufferAttribute(positions, index);
    const key = point.toArray().join(',');
    if (!vertices.has(key)) {
      vertices.set(key, point);
      neighbors.set(point, new Set());
    }
    return vertices.get(key);
  }

  const cutEdge = (start, end) => start.clone().lerp(end, 1 / 3).normalize();

  // Cutting each tip creates twelve pentagons and turns the original faces into hexagons.
  for (let index = 0; index < positions.count; index += 3) {
    const a = corner(index);
    const b = corner(index + 1);
    const c = corner(index + 2);
    neighbors.get(a).add(b).add(c);
    neighbors.get(b).add(a).add(c);
    neighbors.get(c).add(a).add(b);

    hexagons.push([cutEdge(a, b), cutEdge(b, a), cutEdge(b, c), cutEdge(c, b), cutEdge(c, a), cutEdge(a, c)]);
  }
  icosahedron.dispose();

  const pentagons = Array.from(neighbors, ([center, adjacent]) => {
    const points = [...adjacent].map((tip) => cutEdge(center, tip));
    const tangent = points[0].clone().addScaledVector(center, -points[0].dot(center)).normalize();
    const bitangent = new Vector3().crossVectors(center, tangent);
    const angle = (point) => Math.atan2(point.dot(bitangent), point.dot(tangent));

    return points.sort((a, b) => angle(a) - angle(b));
  });

  return { hexagons, pentagons };
}

function panelGeometry(panels) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const segments = 6;

  for (const panel of panels) {
    const center = panel.reduce((sum, corner) => sum.add(corner), new Vector3()).normalize();
    const rim = panel.map((corner) => corner.clone().lerp(center, 0.024).normalize());
    const tangent = rim[0].clone().addScaledVector(center, -rim[0].dot(center)).normalize();
    const bitangent = new Vector3().crossVectors(center, tangent);

    function addVertex(direction, onRim) {
      const radius = onRim ? 0.997 : 1.007;
      positions.push(direction.x * radius, direction.y * radius, direction.z * radius);
      const normal = onRim ? direction.clone().multiplyScalar(1.7).sub(center).normalize() : direction;
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(0.5 + direction.dot(tangent), 0.5 + direction.dot(bitangent));
    }

    for (let side = 0; side < rim.length; side += 1) {
      const a = rim[side];
      const b = rim[(side + 1) % rim.length];
      const points = Array.from({ length: segments + 1 }, (_, row) =>
        Array.from({ length: segments - row + 1 }, (_, column) =>
          center.clone().multiplyScalar(1 - (row + column) / segments)
            .addScaledVector(a, row / segments)
            .addScaledVector(b, column / segments)
            .normalize(),
        ),
      );

      const addPoint = (row, column) => addVertex(points[row][column], row + column === segments);
      for (let row = 0; row < segments; row += 1) {
        for (let column = 0; column < segments - row; column += 1) {
          addPoint(row, column);
          addPoint(row + 1, column);
          addPoint(row, column + 1);
          if (row + column < segments - 1) {
            addPoint(row + 1, column);
            addPoint(row + 1, column + 1);
            addPoint(row, column + 1);
          }
        }
      }
    }
  }

  return new BufferGeometry()
    .setAttribute('position', new Float32BufferAttribute(positions, 3))
    .setAttribute('normal', new Float32BufferAttribute(normals, 3))
    .setAttribute('uv', new Float32BufferAttribute(uvs, 2));
}

function leatherGrain() {
  const size = 128;
  const grain = new Uint8Array(size * size);
  let seed = 4871;
  for (let pixel = 0; pixel < grain.length; pixel += 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    grain[pixel] = 80 + ((seed >>> 24) % 112);
  }

  const texture = new DataTexture(grain, size, size, RedFormat);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/** @param {HTMLCanvasElement} canvas */
export function createFootballScene(canvas) {
  /** @type {WebGLContextAttributes} */
  const options = { alpha: true, antialias: true, powerPreference: 'low-power' };
  const context = canvas.getContext('webgl2', options);
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, ...options });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const camera = new OrthographicCamera(-1.15, 1.15, 1.15, -1.15, 0.1, 20);
  camera.position.z = 4;

  const ball = new Group();
  ball.rotation.set(0.34, -0.58, 0.16);
  const { hexagons, pentagons } = footballPanels();
  const grain = leatherGrain();
  const leather = { roughness: 0.62, bumpMap: grain, bumpScale: 0.017 };

  const meshes = [
    new Mesh(new SphereGeometry(0.987, 48, 32), new MeshStandardMaterial({ color: 0x292a23, roughness: 0.9 })),
    new Mesh(panelGeometry(hexagons), new MeshStandardMaterial({ ...leather, color: 0xe8dbc0 })),
    new Mesh(panelGeometry(pentagons), new MeshStandardMaterial({ ...leather, color: 0x292b27 })),
  ];
  ball.add(...meshes);

  const key = new DirectionalLight(0xfff0d7, 2.65);
  key.position.set(-3, 3, 4);
  const rim = new DirectionalLight(0xd9e7d3, 0.85);
  rim.position.set(3, 1, -2);
  scene.add(ball, key, rim, new HemisphereLight(0xf5f2df, 0x626951, 1.05));

  let frame = 0;

  function render() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!context.isContextLost()) renderer.render(scene, camera);
    });
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (width && height) {
      renderer.setSize(Math.round(width), Math.round(height), false);
      render();
    }
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    rotate(dx, dy = 0) {
      ball.rotation.y += dx * 0.017;
      ball.rotation.x += dy * 0.017;
      render();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const mesh of meshes) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      grain.dispose();
      renderer.dispose();
    },
  };
}
