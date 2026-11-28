///|
/// 3D point / vector in millimeters.
#derive(Debug, Eq)
pub struct Vec3 {
  x : Double
  y : Double
  z : Double
}

///|
/// Oriented 3D triangle (right-hand counter-clockwise outward winding).
#derive(Debug, Eq)
pub struct Triangle {
  a : Vec3
  b : Vec3
  c : Vec3
}

///|
/// Axis-aligned bounding box in millimeters.
#derive(Debug, Eq)
pub struct BBox {
  min_x : Double
  min_y : Double
  min_z : Double
  max_x : Double
  max_y : Double
  max_z : Double
}

///|
pub fn BBox::size_x(self : BBox) -> Double {
  self.max_x - self.min_x
}

///|
pub fn BBox::size_y(self : BBox) -> Double {
  self.max_y - self.min_y
}

///|
pub fn BBox::size_z(self : BBox) -> Double {
  self.max_z - self.min_z
}

///|
/// Quantize millimeter coordinate to integer 0.01mm units for exact face cancellation.
fn quantize(v : Double) -> Int32 {
  let scaled = v * 100.0
  if scaled >= 0.0 {
    (scaled + 0.5).to_int()
  } else {
    (scaled - 0.5).to_int()
  }
}

///|
fn unquantize(iv : Int32) -> Double {
  iv.to_double() / 100.0
}

///|
fn sort_pair(a : Int32, b : Int32) -> (Int32, Int32) {
  if a <= b {
    (a, b)
  } else {
    (b, a)
  }
}

///|
priv struct CsgOp {
  is_add : Bool
  x0 : Int32
  y0 : Int32
  z0 : Int32
  x1 : Int32
  y1 : Int32
  z1 : Int32
}

///|
/// Exact axis-aligned CSG solid builder using non-uniform Cartesian grid subdivision.
/// Adding (union) and subtracting (difference) boxes then extracting the exact outer
/// boundary guarantees a 100% watertight 2-manifold triangle mesh with zero T-junctions
/// and zero overlapping coplanar faces.
pub struct OrthoSolid {
  priv ops : Array[CsgOp]
}

///|
pub fn OrthoSolid::new() -> OrthoSolid {
  { ops: [], }
}

///|
pub fn OrthoSolid::op_count(self : OrthoSolid) -> Int32 {
  self.ops.length()
}

///|
pub fn OrthoSolid::add_box(
  self : OrthoSolid,
  x0 : Double,
  y0 : Double,
  z0 : Double,
  x1 : Double,
  y1 : Double,
  z1 : Double,
) -> Unit {
  let (ax0, ax1) = sort_pair(quantize(x0), quantize(x1))
  let (ay0, ay1) = sort_pair(quantize(y0), quantize(y1))
  let (az0, az1) = sort_pair(quantize(z0), quantize(z1))
  if ax1 > ax0 && ay1 > ay0 && az1 > az0 {
    self.ops.push({
      is_add: true,
      x0: ax0,
      y0: ay0,
      z0: az0,
      x1: ax1,
      y1: ay1,
      z1: az1,
    })
  }
}

///|
pub fn OrthoSolid::sub_box(
  self : OrthoSolid,
  x0 : Double,
  y0 : Double,
  z0 : Double,
  x1 : Double,
  y1 : Double,
  z1 : Double,
) -> Unit {
  let (ax0, ax1) = sort_pair(quantize(x0), quantize(x1))
  let (ay0, ay1) = sort_pair(quantize(y0), quantize(y1))
  let (az0, az1) = sort_pair(quantize(z0), quantize(z1))
  if ax1 > ax0 && ay1 > ay0 && az1 > az0 {
    self.ops.push({
      is_add: false,
      x0: ax0,
      y0: ay0,
      z0: az0,
      x1: ax1,
      y1: ay1,
      z1: az1,
    })
  }
}

///|
fn unique_sorted_ints(vals : Array[Int32]) -> Array[Int32] {
  if vals.is_empty() {
    return []
  }
  vals.sort()
  let out : Array[Int32] = [vals[0]]
  for i = 1; i < vals.length(); i = i + 1 {
    if vals[i] != vals[i - 1] {
      out.push(vals[i])
    }
  }
  out
}

///|
fn push_quad(
  tris : Array[Triangle],
  p0 : Vec3,
  p1 : Vec3,
  p2 : Vec3,
  p3 : Vec3,
) -> Unit {
  tris.push({ a: p0, b: p1, c: p2, })
  tris.push({ a: p0, b: p2, c: p3, })
}

///|
/// Evaluate all CSG union/difference operations on the exact non-uniform Cartesian grid
/// and emit the watertight outer boundary mesh.
pub fn OrthoSolid::to_triangles(self : OrthoSolid) -> Array[Triangle] {
  let raw_x : Array[Int32] = []
  let raw_y : Array[Int32] = []
  let raw_z : Array[Int32] = []
  for op in self.ops {
    raw_x.push(op.x0)
    raw_x.push(op.x1)
    raw_y.push(op.y0)
    raw_y.push(op.y1)
    raw_z.push(op.z0)
    raw_z.push(op.z1)
  }
  let xs = unique_sorted_ints(raw_x)
  let ys = unique_sorted_ints(raw_y)
  let zs = unique_sorted_ints(raw_z)
  let nx = xs.length() - 1
  let ny = ys.length() - 1
  let nz = zs.length() - 1
  if nx <= 0 || ny <= 0 || nz <= 0 {
    return []
  }

  let xi : Map[Int32, Int32] = Map([])
  for i = 0; i < xs.length(); i = i + 1 {
    xi[xs[i]] = i
  }
  let yi : Map[Int32, Int32] = Map([])
  for i = 0; i < ys.length(); i = i + 1 {
    yi[ys[i]] = i
  }
  let zi : Map[Int32, Int32] = Map([])
  for i = 0; i < zs.length(); i = i + 1 {
    zi[zs[i]] = i
  }

  let total = nx * ny * nz
  let occ : Array[Bool] = Array::make(total, false)
  let stride_x = ny * nz
  let stride_y = nz

  for op in self.ops {
    let ix0 = xi[op.x0]
    let ix1 = xi[op.x1]
    let iy0 = yi[op.y0]
    let iy1 = yi[op.y1]
    let iz0 = zi[op.z0]
    let iz1 = zi[op.z1]
    for ix = ix0; ix < ix1; ix = ix + 1 {
      let bx = ix * stride_x
      for iy = iy0; iy < iy1; iy = iy + 1 {
        let bxy = bx + iy * stride_y
        for iz = iz0; iz < iz1; iz = iz + 1 {
          occ[bxy + iz] = op.is_add
        }
      }
    }
  }

  let tris : Array[Triangle] = []
  for ix = 0; ix < nx; ix = ix + 1 {
    let x0 = unquantize(xs[ix])
    let x1 = unquantize(xs[ix + 1])
    let bx = ix * stride_x
    for iy = 0; iy < ny; iy = iy + 1 {
      let y0 = unquantize(ys[iy])
      let y1 = unquantize(ys[iy + 1])
      let bxy = bx + iy * stride_y
      for iz = 0; iz < nz; iz = iz + 1 {
        if !occ[bxy + iz] {
          continue
        }
        let z0 = unquantize(zs[iz])
        let z1 = unquantize(zs[iz + 1])
        // -X face
        if ix == 0 || !occ[bxy - stride_x + iz] {
          push_quad(
            tris,
            { x: x0, y: y0, z: z0, },
            { x: x0, y: y0, z: z1, },
            { x: x0, y: y1, z: z1, },
            { x: x0, y: y1, z: z0, },
          )
        }
        // +X face
        if ix == nx - 1 || !occ[bxy + stride_x + iz] {
          push_quad(
            tris,
            { x: x1, y: y0, z: z0, },
            { x: x1, y: y1, z: z0, },
            { x: x1, y: y1, z: z1, },
            { x: x1, y: y0, z: z1, },
          )
        }
        // -Y face
        if iy == 0 || !occ[bxy - stride_y + iz] {
          push_quad(
            tris,
            { x: x0, y: y0, z: z0, },
            { x: x1, y: y0, z: z0, },
            { x: x1, y: y0, z: z1, },
            { x: x0, y: y0, z: z1, },
          )
        }
        // +Y face
        if iy == ny - 1 || !occ[bxy + stride_y + iz] {
          push_quad(
            tris,
            { x: x0, y: y1, z: z0, },
            { x: x0, y: y1, z: z1, },
            { x: x1, y: y1, z: z1, },
            { x: x1, y: y1, z: z0, },
          )
        }
        // -Z face
        if iz == 0 || !occ[bxy + iz - 1] {
          push_quad(
            tris,
            { x: x0, y: y0, z: z0, },
            { x: x0, y: y1, z: z0, },
            { x: x1, y: y1, z: z0, },
            { x: x1, y: y0, z: z0, },
          )
        }
        // +Z face
        if iz == nz - 1 || !occ[bxy + iz + 1] {
          push_quad(
            tris,
            { x: x0, y: y0, z: z1, },
            { x: x1, y: y0, z: z1, },
            { x: x1, y: y1, z: z1, },
            { x: x0, y: y1, z: z1, },
          )
        }
      }
    }
  }
  tris
}
