import { BufferGeometry, Float32BufferAttribute, Group, LineSegments, Mesh, Shape, ShapeGeometry, Vector3 } from 'three';
import { inkFill, inkLine } from '../three/ink.js';

export const tau = Math.PI * 2;
export const sample = (count, point) => Array.from({ length: count + 1 }, (_, i) => point(i / count));
export const ellipse = (rx, ry, z, cx = 0, cy = 0, a = 0, b = tau) => sample(104, (t) => {
  const q = a + (b - a) * t;
  return [cx + rx * Math.cos(q), cy + ry * Math.sin(q), z];
});
export const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

export function drawing() {
  const root = new Group();
  const strokes = [];
  const faces = [];
  function stroke(parent, points, { from = 0, to = 1, color, opacity = 1, head = 0.65 } = {}) {
    const geometry = new BufferGeometry();
    const pos = [], time = [], off = [], fades = [];
    let total = 0;
    const lengths = [0];
    for (let i = 1; i < points.length; i++) {
      total += new Vector3(...points[i]).distanceTo(new Vector3(...points[i - 1]));
      lengths.push(total);
    }
    for (let i = 1; i < points.length; i++) {
      pos.push(...points[i-1], ...points[i]);
      time.push(lengths[i-1] / total, lengths[i] / total);
      off.push(0, 0);
      fades.push(1, 1);
    }
    geometry.setAttribute('position', new Float32BufferAttribute(pos, 3));
    geometry.setAttribute('aT', new Float32BufferAttribute(time, 1));
    geometry.setAttribute('aOff', new Float32BufferAttribute(off, 1));
    geometry.setAttribute('aFade', new Float32BufferAttribute(fades, 1));
    const material = inkLine({ color, opacity, head });
    const object = new LineSegments(geometry, material);
    object.renderOrder = 20;
    parent.add(object);
    strokes.push({object, material, from, to, head});
    return object;
  }
  function face(parent, geometry, { from = .04, to = .25, base, rim, opacity = 1, order = 1, key = [-.4,.6,1] } = {}) {
    const material = inkFill({ base, rim, opacity, key });
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = order;
    parent.add(mesh);
    faces.push({mesh, material, from, to, opacity});
    return mesh;
  }
  function polygon(parent, points, z, options) {
    const shape = new Shape();
    for (const [i, [x, y]] of points.entries()) i ? shape.lineTo(x,y) : shape.moveTo(x,y);
    shape.closePath();
    const mesh = face(parent, new ShapeGeometry(shape), options);
    mesh.position.z = z;
    return mesh;
  }
  function setBuild(build) {
    for (const {object, material, from, to, head} of strokes) {
      const p = clamp((build - from)/(to - from));
      object.visible = p > 0;
      material.uniforms.uReveal.value = p * .45 + .00001;
      material.uniforms.uHead.value = head * (1 - smooth((p - .96)/.04));
    }
    for (const {mesh, material, from, to, opacity} of faces) {
      const p = smooth((build - from)/(to - from));
      mesh.visible = p > .04;
      material.uniforms.uOpacity.value = opacity * p;
    }
  }
  return { root, stroke, face, polygon, setBuild };
}
