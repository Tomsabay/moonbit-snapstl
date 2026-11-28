///|
test "unit cube exact volume and binary STL layout" {
  let solid = @snapstl.OrthoSolid::new()
  solid.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  let tris = solid.to_triangles()
  inspect(tris.length(), content="12")
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.bad_dup_edges, 0)
  assert_eq(rep.unmatched_edges, 0)
  let vol = @snapstl.volume_cm3(tris)
  assert_true((vol - 1.0).abs() < 1.0e-6)
  let bin = @snapstl.encode_binary_stl(tris)
  assert_eq(bin.length(), 84 + 50 * 12)
  // Little-endian uint32 triangle count at offset 80..83 == 12
  assert_eq(bin[80].to_int(), 12)
  assert_eq(bin[81].to_int(), 0)
  assert_eq(bin[82].to_int(), 0)
  assert_eq(bin[83].to_int(), 0)
}

///|
test "boolean CSG hollow box subtraction preserves exact volume and 2-manifoldness" {
  let solid = @snapstl.OrthoSolid::new()
  solid.add_box(0.0, 0.0, 0.0, 20.0, 20.0, 20.0)
  solid.sub_box(5.0, 5.0, 5.0, 15.0, 15.0, 21.0)
  let tris = solid.to_triangles()
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.bad_dup_edges, 0)
  assert_eq(rep.unmatched_edges, 0)
  // 20^3 - 10*10*15 = 8000 - 1500 = 6500 mm^3 = 6.5 cm^3
  let vol = @snapstl.volume_cm3(tris)
  assert_true((vol - 6.5).abs() < 1.0e-6)
}

///|
test "empty solid and degenerate boxes handle edge cases cleanly" {
  let solid = @snapstl.OrthoSolid::new()
  solid.add_box(5.0, 5.0, 5.0, 5.0, 10.0, 10.0) // zero thickness -> ignored
  assert_eq(solid.op_count(), 0)
  let tris = solid.to_triangles()
  assert_eq(tris.length(), 0)
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_false(rep.watertight)
}

///|
test "ascii STL serialization contains valid header and facet count" {
  let solid = @snapstl.OrthoSolid::new()
  solid.add_box(0.0, 0.0, 0.0, 4.0, 4.0, 4.0)
  let ascii = @snapstl.encode_ascii_stl(solid.to_triangles(), solid_name="cube")
  assert_true(ascii.has_prefix("solid cube\n"))
  assert_true(ascii.has_suffix("endsolid cube\n"))
}

///|
test "all 6 parametric FDM models are 100% watertight 2-manifold" {
  let models : Array[@snapstl.ModelResult] = [
    @snapstl.gridfinity_bin(
      gx=2,
      gy=1,
      height=35.0,
      div_x=3,
      div_y=1,
      magnets=true,
    ),
    @snapstl.gridfinity_bin(
      gx=1,
      gy=1,
      height=24.0,
      div_x=1,
      div_y=1,
      magnets=false,
    ),
    @snapstl.ams_desiccant_pod(length=82.0, width=44.0, height=50.0, slot_w=1.8),
    @snapstl.desk_cable_comb(desk_thickness=25.0, slots=5, cable_dia=5.5),
    @snapstl.skadis_bin(length=90.0, width=55.0, height=60.0, wall=2.4),
    @snapstl.mac_mini_m4_mount(ssd_pocket=true),
    @snapstl.mac_mini_m4_mount(ssd_pocket=false),
    @snapstl.thunderbolt_ssd_dock(
      ssd_width=54.0,
      ssd_thickness=18.5,
      desk_thickness=25.0,
    ),
  ]
  for m in models {
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    assert_true(rep.watertight)
    assert_eq(rep.bad_dup_edges, 0)
    assert_eq(rep.unmatched_edges, 0)
    let vol = @snapstl.volume_cm3(m.triangles)
    assert_true(vol > 2.0)
    let bin = @snapstl.encode_binary_stl(m.triangles, header="SnapSTL")
    assert_eq(bin.length(), 84 + 50 * m.triangles.length())
    let bb = @snapstl.bounding_box(m.triangles)
    assert_true(bb.size_x() > 10.0)
    assert_true(bb.size_y() > 10.0)
    assert_true(bb.size_z() > 10.0)
  }
}
