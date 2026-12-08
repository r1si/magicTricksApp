// Aritmetica vettoriale minima per i sensori di movimento (m/s², frame del
// dispositivo). Nessuna dipendenza: usabile sia dal motore sia dai test.

export type Vec3 = { x: number; y: number; z: number };

export const vec3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });

export const dot = (a: Vec3, b: Vec3): number =>
  a.x * b.x + a.y * b.y + a.z * b.z;

export const magnitude = (v: Vec3): number => Math.hypot(v.x, v.y, v.z);

/** Vettore unitario; il vettore nullo resta nullo (mai NaN). */
export function norm(v: Vec3): Vec3 {
  const m = magnitude(v);
  if (m === 0) return vec3();
  return { x: v.x / m, y: v.y / m, z: v.z / m };
}

/** Angolo tra due vettori in radianti, robusto agli errori di arrotondamento. */
export function angleBetween(a: Vec3, b: Vec3): number {
  const d = dot(norm(a), norm(b));
  return Math.acos(Math.min(1, Math.max(-1, d)));
}

export const toDeg = (rad: number): number => (rad * 180) / Math.PI;
export const toRad = (deg: number): number => (deg * Math.PI) / 180;
