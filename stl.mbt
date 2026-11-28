///|
/// Topological watertight 2-manifold verification report.
#derive(Debug, Eq)
pub struct ManifoldReport {
  watertight : Bool
  triangles : Int32
  directed_edges : Int32
  bad_dup_edges : Int32
  unmatched_edges : Int32
}

///|
fn vkey(v : Vec3) -> String {
  "\{quantize(v.x)},\{quantize(v.y)},\{quantize(v.z)}"
}

///|
fn ekey(u : String, v : String) -> String {
  "\{u}->\{v}"
}

///|
/// Verify topological watertight 2-manifold integrity:
/// Every directed half-edge (u -> v) must appear exactly once and have exactly one
/// oppositely oriented twin half-edge (v -> u).
pub fn verify_watertight_manifold(tris : Array[Triangle]) -> ManifoldReport {
  let directed : Map[String, Int32] = Map([])
  let pairs : Array[(String, String)] = []
  for t in tris {
    let qa = vkey(t.a)
    let qb = vkey(t.b)
    let qc = vkey(t.c)
    let edges = [(qa, qb), (qb, qc), (qc, qa)]
    for e in edges {
      let k = ekey(e.0, e.1)
      match directed.get(k) {
        Some(c) => directed[k] = c + 1
        None => {
          directed[k] = 1
          pairs.push(e)
        }
      }
    }
  }
  let mut bad_dup = 0
  let mut unmatched = 0
  for e in pairs {
    let k = ekey(e.0, e.1)
    let rev = ekey(e.1, e.0)
    if directed.get(k).unwrap_or(0) != 1 {
      bad_dup = bad_dup + 1
    }
    if directed.get(rev).unwrap_or(0) != 1 {
      unmatched = unmatched + 1
    }
  }
  {
    watertight: !tris.is_empty() && bad_dup == 0 && unmatched == 0,
    triangles: tris.length(),
    directed_edges: directed.length(),
    bad_dup_edges: bad_dup,
    unmatched_edges: unmatched,
  }
}

///|
/// Compute signed tetrahedron volume of a closed watertight mesh in cm^3.
pub fn volume_cm3(tris : Array[Triangle]) -> Double {
  let mut vol6 = 0.0
  for t in tris {
    let a = t.a
    let b = t.b
    let c = t.c
    vol6 = vol6 +
      (
        a.x * (b.y * c.z - b.z * c.y) -
        a.y * (b.x * c.z - b.z * c.x) +
        a.z * (b.x * c.y - b.y * c.x)
      )
  }
  let abs_v = if vol6 < 0.0 { -vol6 } else { vol6 }
  abs_v / 6000.0
}

///|
/// Estimate realistic FDM PLA filament usage in grams (~1.24 g/cm^3 at ~50% effective wall+infill).
pub fn estimate_pla_grams(tris : Array[Triangle]) -> Double {
  volume_cm3(tris) * 0.62
}

///|
/// Compute axis-aligned bounding box of a triangle mesh.
pub fn bounding_box(tris : Array[Triangle]) -> BBox {
  if tris.is_empty() {
    return {
      min_x: 0.0,
      min_y: 0.0,
      min_z: 0.0,
      max_x: 0.0,
      max_y: 0.0,
      max_z: 0.0,
    }
  }
  let p0 = tris[0].a
  let mut min_x = p0.x
  let mut min_y = p0.y
  let mut min_z = p0.z
  let mut max_x = p0.x
  let mut max_y = p0.y
  let mut max_z = p0.z
  for t in tris {
    let pts = [t.a, t.b, t.c]
    for p in pts {
      if p.x < min_x {
        min_x = p.x
      }
      if p.y < min_y {
        min_y = p.y
      }
      if p.z < min_z {
        min_z = p.z
      }
      if p.x > max_x {
        max_x = p.x
      }
      if p.y > max_y {
        max_y = p.y
      }
      if p.z > max_z {
        max_z = p.z
      }
    }
  }
  { min_x, min_y, min_z, max_x, max_y, max_z, }
}

///|
/// Compute unit outward normal for triangle (a, b, c).
pub fn face_normal(t : Triangle) -> Vec3 {
  let ux = t.b.x - t.a.x
  let uy = t.b.y - t.a.y
  let uz = t.b.z - t.a.z
  let vx = t.c.x - t.a.x
  let vy = t.c.y - t.a.y
  let vz = t.c.z - t.a.z
  let nx = uy * vz - uz * vy
  let ny = uz * vx - ux * vz
  let nz = ux * vy - uy * vx
  let mag = (nx * nx + ny * ny + nz * nz).sqrt()
  if mag < 1.0e-12 {
    { x: 0.0, y: 0.0, z: 0.0, }
  } else {
    { x: nx / mag, y: ny / mag, z: nz / mag, }
  }
}

///|
fn push_u16_le(buf : Array[Byte], v : Int32) -> Unit {
  buf.push((v & 0xFF).to_byte())
  buf.push(((v >> 8) & 0xFF).to_byte())
}

///|
fn push_u32_le(buf : Array[Byte], v : UInt32) -> Unit {
  buf.push((v & 0xFFU).reinterpret_as_int().to_byte())
  buf.push(((v >> 8) & 0xFFU).reinterpret_as_int().to_byte())
  buf.push(((v >> 16) & 0xFFU).reinterpret_as_int().to_byte())
  buf.push(((v >> 24) & 0xFFU).reinterpret_as_int().to_byte())
}

///|
fn push_f32_le(buf : Array[Byte], v : Double) -> Unit {
  let f : Float = Float::from_double(v)
  push_u32_le(buf, f.reinterpret_as_uint())
}

///|
/// Serialize triangles into standard IEEE-754 little-endian Binary STL (`84 + 50 * N` bytes),
/// directly sliceable in Bambu Studio, OrcaSlicer, PrusaSlicer, and Cura.
pub fn encode_binary_stl(
  tris : Array[Triangle],
  header~ : String = "SnapSTL MoonBit Kernel",
) -> Bytes {
  let total_bytes = 84 + 50 * tris.length()
  let buf : Array[Byte] = Array(capacity=total_bytes)
  // 80-byte ASCII header padded with spaces
  let mut h_len = 0
  for ch in header {
    if h_len >= 80 {
      break
    }
    let code = ch.to_int()
    if code >= 32 && code <= 126 {
      buf.push(code.to_byte())
      h_len = h_len + 1
    }
  }
  while h_len < 80 {
    buf.push(b' ')
    h_len = h_len + 1
  }
  // 4-byte little-endian uint32 triangle count
  push_u32_le(buf, tris.length().reinterpret_as_uint())
  // 50 bytes per triangle: normal (12) + v1 (12) + v2 (12) + v3 (12) + attr (2)
  for t in tris {
    let n = face_normal(t)
    push_f32_le(buf, n.x)
    push_f32_le(buf, n.y)
    push_f32_le(buf, n.z)
    push_f32_le(buf, t.a.x)
    push_f32_le(buf, t.a.y)
    push_f32_le(buf, t.a.z)
    push_f32_le(buf, t.b.x)
    push_f32_le(buf, t.b.y)
    push_f32_le(buf, t.b.z)
    push_f32_le(buf, t.c.x)
    push_f32_le(buf, t.c.y)
    push_f32_le(buf, t.c.z)
    push_u16_le(buf, 0)
  }
  Bytes::from_array(buf)
}

///|
/// Serialize triangles into human-readable ASCII STL.
pub fn encode_ascii_stl(
  tris : Array[Triangle],
  solid_name~ : String = "snapstl",
) -> String {
  let sb = StringBuilder()
  sb.write_string("solid \{solid_name}\n")
  for t in tris {
    let n = face_normal(t)
    sb.write_string("  facet normal \{n.x} \{n.y} \{n.z}\n")
    sb.write_string("    outer loop\n")
    sb.write_string("      vertex \{t.a.x} \{t.a.y} \{t.a.z}\n")
    sb.write_string("      vertex \{t.b.x} \{t.b.y} \{t.b.z}\n")
    sb.write_string("      vertex \{t.c.x} \{t.c.y} \{t.c.z}\n")
    sb.write_string("    endloop\n")
    sb.write_string("  endfacet\n")
  }
  sb.write_string("endsolid \{solid_name}\n")
  sb.to_string()
}
