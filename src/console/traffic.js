// What moves in the city's streets: police cruisers with their lights going, old-school sedans on big rims, and
// people on the pavements. Everything is built from boxes and cylinders here; nothing is loaded.
import {
  AdditiveBlending, BoxGeometry, CanvasTexture, Color, CylinderGeometry, Euler, Float32BufferAttribute, Group, InstancedMesh,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CARS, carAt, people, personAt } from './logic.js';

/** A geometry in one colour. `level` over 1 makes it glow. */
function tint(geometry, color, level = 1) {
  const c = new Color(color).multiplyScalar(level), n = geometry.attributes.position.count;
  geometry.setAttribute('color', new Float32BufferAttribute(Array.from({ length: n }, () => [c.r, c.g, c.b]).flat(), 3));
  return geometry;
}
const block = (w, h, d, x, y, z, color, level) => tint(new BoxGeometry(w, h, d).translate(x, y, z), color, level);

/** A round pool of light, for headlights, police lights and underglow. */
function pool() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const g = canvas.getContext('2d'), glow = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, '#fff'); glow.addColorStop(0.3, '#6A6A6A'); glow.addColorStop(0.65, '#1C1C1C'); glow.addColorStop(1, '#000');
  g.fillStyle = glow; g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(canvas);
}

/** Cars drive toward +x. Returns their painted body and the parts that shine. */
function bodyOf({ kind, paint }) {
  const glass = '#0B0F16', chrome = '#B9C0C8', lights = [], y = kind === 'police' ? 0.2 : 0.3;
  const lamps = (front, back, at) => {
    for (const z of [-0.18, 0.18]) lights.push(block(0.03, 0.06, 0.1, front, at, z, '#FFF1D0', 3.2), block(0.03, 0.05, 0.12, back, at, z, '#FF1A10', 1.8));
  };
  if (kind === 'police') {
    lamps(0.62, -0.62, y + 0.03);
    return {
      lights,
      body: [
        block(1.22, 0.17, 0.5, 0, y, 0, '#0C0D10'), block(0.56, 0.175, 0.51, -0.04, y, 0, '#F2F4F7'),
        block(0.62, 0.15, 0.43, -0.06, y + 0.15, 0, glass), block(0.46, 0.03, 0.42, -0.07, y + 0.235, 0, '#F2F4F7'),
        block(0.05, 0.1, 0.36, 0.63, y - 0.02, 0, '#24272D'),
      ],
    };
  }
  lamps(0.7, -0.7, y + 0.02);
  return {
    lights,
    body: [
      block(1.38, 0.16, 0.5, 0, y, 0, paint), block(0.46, 0.03, 0.46, 0.43, y + 0.09, 0, paint),
      block(0.62, 0.15, 0.42, -0.14, y + 0.15, 0, glass), block(0.56, 0.03, 0.43, -0.15, y + 0.235, 0, '#F3E9D2'),
      block(0.04, 0.06, 0.52, 0.7, y - 0.05, 0, chrome), block(0.04, 0.06, 0.52, -0.7, y - 0.05, 0, chrome), block(1.3, 0.018, 0.515, 0, y - 0.01, 0, chrome),
    ],
  };
}

/** A wheel that rolls about z. The old-schools' are oversized, nearly all rim. */
function wheelOf({ kind, rim = '#8B929B' }) {
  const big = kind === 'hooptie', r = big ? 0.2 : 0.125, inner = r * (big ? 0.82 : 0.6), parts = [];
  const disc = (radius, depth, color, level) => tint(new CylinderGeometry(radius, radius, depth, 20).rotateX(Math.PI / 2), color, level);
  parts.push(disc(r, 0.09, '#08080A'));
  if (big) {
    parts.push(disc(inner * 0.94, 0.094, '#17181C'), tint(new TorusGeometry(inner, 0.016, 6, 24).translate(0, 0, 0.047), rim, 1.3), tint(new TorusGeometry(inner, 0.016, 6, 24).translate(0, 0, -0.047), rim, 1.3));
    for (let i = 0; i < 5; i++) parts.push(tint(new BoxGeometry(inner, 0.036, 0.112).translate(inner / 2, 0, 0).rotateZ(i * Math.PI * 0.4), rim, 1.3));
  } else {
    parts.push(disc(inner, 0.096, rim));
  }
  return { r, geometry: mergeGeometries(parts) };
}

/** Put the traffic in `scene`. Returns { move(seconds) }. */
export function addTraffic(scene, plan) {
  const glow = pool();
  const solid = new MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.25 }), shine = new MeshBasicMaterial({ vertexColors: true });
  const light = color => new MeshBasicMaterial({ map: glow, color, transparent: true, blending: AdditiveBlending, depthWrite: false });
  const beam = light(new Color(0.42, 0.33, 0.19)), red = new MeshBasicMaterial(), blue = new MeshBasicMaterial(), redPool = light('#000'), bluePool = light('#000');
  const floor = (w, d, x, z, y = 0.045) => new PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, y, z);

  const cars = CARS.map(car => {
    const group = new Group(), { body, lights } = bodyOf(car), { r, geometry } = wheelOf(car), reach = car.kind === 'police' ? 0.38 : 0.44;
    group.add(new Mesh(mergeGeometries(body), solid), new Mesh(mergeGeometries(lights), shine), new Mesh(floor(1.5, 0.8, 1.25, 0), beam));
    const wheels = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => {
      const wheel = new Mesh(geometry, solid);
      wheel.position.set(x * reach, r, z * 0.235);
      group.add(wheel);
      return wheel;
    });
    if (car.kind === 'police') {
      const bar = z => new BoxGeometry(0.1, 0.06, 0.19).translate(-0.07, 0.48, z);
      group.add(new Mesh(bar(-0.1), red), new Mesh(bar(0.1), blue), new Mesh(floor(2.3, 2.3, 0, -0.35, 0.05), redPool), new Mesh(floor(2.3, 2.3, 0, 0.35, 0.055), bluePool));
    } else {
      group.add(new Mesh(floor(2.1, 1.25, 0, 0, 0.05), light(new Color(car.paint).multiplyScalar(2.2))));
    }
    scene.add(group);
    return { car, group, wheels, r, rolled: null };
  });

  // People: a coat with its hood up, bent forward from the hips, over two legs.
  const crowd = people(plan), HIP = 0.2;
  const coat = mergeGeometries([new BoxGeometry(0.1, 0.2, 0.15).translate(0, 0.1, 0), new SphereGeometry(0.055, 10, 8).translate(0.015, 0.25, 0), new BoxGeometry(0.06, 0.16, 0.035).translate(0.03, 0.09, 0.09), new BoxGeometry(0.06, 0.16, 0.035).translate(0.03, 0.09, -0.09)]);
  const cloth = new MeshStandardMaterial({ roughness: 0.95 }), denim = new MeshStandardMaterial({ roughness: 0.95 });
  const tops = new InstancedMesh(coat, cloth, crowd.length), legs = new InstancedMesh(new BoxGeometry(0.055, HIP, 0.055).translate(0, -HIP / 2, 0), denim, crowd.length * 2);
  const COATS = ['#8C8F98', '#54647F', '#7A5B43', '#A39A86', '#5E6B52', '#8A4A42'], hue = new Color();
  crowd.forEach((p, i) => {
    tops.setColorAt(i, hue.set(COATS[Math.floor(p.shade * COATS.length)]));
    for (const k of [0, 1]) legs.setColorAt(i * 2 + k, hue.set(p.shade > 0.5 ? '#3A4A66' : '#3B3836'));
  });
  tops.frustumCulled = legs.frustumCulled = false;
  scene.add(tops, legs);

  const at = new Matrix4(), turn = new Quaternion(), tip = new Euler(0, 0, 0, 'YXZ'), spot = new Vector3(), one = new Vector3(1, 1, 1);
  const place = (mesh, i, x, y, z, yaw, lean) => mesh.setMatrixAt(i, at.compose(spot.set(x, y, z), turn.setFromEuler(tip.set(0, yaw, lean)), one));

  return {
    move(seconds) {
      for (const c of cars) {
        const { x, z, angle } = carAt(plan, c.car, seconds);
        c.group.position.set(x, 0, z);
        c.group.rotation.y = -angle;
        const went = c.rolled ? Math.min(0.5, Math.hypot(x - c.rolled.x, z - c.rolled.z)) : 0;
        for (const w of c.wheels) w.rotation.z -= went / c.r;
        c.rolled = { x, z };
      }
      // Red and blue take turns, a little over once a second: well under the rate that can trigger seizures.
      const beat = 0.5 + 0.5 * Math.sin(seconds * 7.5), r = beat ** 2, b = (1 - beat) ** 2;
      red.color.setRGB(0.5 + 5 * r, 0.02 + 0.1 * r, 0.02 + 0.08 * r); blue.color.setRGB(0.02 + 0.1 * b, 0.06 + 0.4 * b, 0.6 + 6 * b);
      redPool.color.setRGB(1.3 * r, 0.03 * r, 0.03 * r); bluePool.color.setRGB(0.03 * b, 0.12 * b, 1.7 * b);
      crowd.forEach((p, i) => {
        const { x, z, angle } = personAt(p, seconds), yaw = -angle, stride = p.standing ? 0 : Math.sin(seconds * 5 + p.shade * 20) * 0.5;
        const stoop = p.stoop + (p.standing ? 0.12 * Math.sin(seconds * 0.7 + p.shade * 9) : 0.03 * Math.sin(seconds * 10 + p.shade * 40));
        place(tops, i, x, HIP + 0.07, z, yaw, -stoop);
        for (const k of [0, 1]) {
          const side = k ? 0.04 : -0.04;
          place(legs, i * 2 + k, x - Math.sin(angle) * side, HIP + 0.07, z + Math.cos(angle) * side, yaw, k ? stride : -stride);
        }
      });
      tops.instanceMatrix.needsUpdate = legs.instanceMatrix.needsUpdate = true;
    },
  };
}
