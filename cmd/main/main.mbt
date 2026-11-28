///|
/// Demo CLI verifying all 6 parametric 3D-printable STL generators with exact
/// topological watertight 2-manifold checks, volume/PLA estimates, and binary STL encoding.
fn main {
  let models : Array[@snapstl.ModelResult] = [
    @snapstl.gridfinity_bin(),
    @snapstl.ams_desiccant_pod(),
    @snapstl.desk_cable_comb(),
    @snapstl.skadis_bin(),
    @snapstl.mac_mini_m4_mount(),
    @snapstl.thunderbolt_ssd_dock(),
  ]
  println(
    "SnapSTL MoonBit Kernel — Watertight 2-Manifold Parametric 3D STL Benchmark",
  )
  println(
    "==========================================================================",
  )
  for m in models {
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    let vol = @snapstl.volume_cm3(m.triangles)
    let grams = @snapstl.estimate_pla_grams(m.triangles)
    let bin = @snapstl.encode_binary_stl(
      m.triangles,
      header="SnapSTL \{m.name}",
    )
    println(
      "[\{m.name}] watertight=\{rep.watertight} tris=\{rep.triangles} edges=\{rep.directed_edges} vol=\{vol}cm3 pla~\{grams}g stl_bytes=\{bin.length()}",
    )
  }
}
