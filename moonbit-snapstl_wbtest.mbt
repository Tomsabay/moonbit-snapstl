///|
test "quantize handles positive, negative, and boundary 0.01mm coordinates" {
  assert_eq(quantize(0.0), 0)
  assert_eq(quantize(12.34), 1234)
  assert_eq(quantize(-12.34), -1234)
  assert_eq(quantize(0.006), 1)
  assert_eq(quantize(-0.006), -1)
  assert_true((unquantize(1234) - 12.34).abs() < 1.0e-9)
}

///|
test "overlapping union and negative-coordinate CSG remain watertight" {
  let solid = OrthoSolid::new()
  solid.add_box(-10.0, -10.0, 0.0, 10.0, 10.0, 10.0)
  solid.add_box(0.0, 0.0, 5.0, 20.0, 20.0, 15.0)
  solid.sub_box(-5.0, -5.0, 2.0, 5.0, 5.0, 12.0)
  let tris = solid.to_triangles()
  let rep = verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.bad_dup_edges, 0)
  assert_eq(rep.unmatched_edges, 0)
  // Box1 (20*20*10=4000) + Box2 (20*20*10=4000) - overlap (10*10*5=500) = 7500
  // Subtracted region [-5..5]x[-5..5]x[2..12]:
  //   inside Box1 (z in [2..10]): 10*10*8 = 800
  //   inside Box2 only (x in [0..5], y in [0..5], z in [10..12]): 5*5*2 = 50
  // Total = 7500 - 850 = 6650 mm^3 = 6.65 cm^3
  let vol = volume_cm3(tris)
  assert_true((vol - 6.65).abs() < 1.0e-6)
}

///|
test "extreme parameter clamping stays valid and watertight" {
  let m1 = gridfinity_bin(gx=-5, gy=99, height=1.0, wall=0.1, div_x=0, div_y=99)
  assert_true(verify_watertight_manifold(m1.triangles).watertight)
  let m2 = mac_mini_m4_mount(
    body_width=50.0,
    body_height=200.0,
    depth=10.0,
    ssd_pocket=true,
  )
  assert_true(verify_watertight_manifold(m2.triangles).watertight)
  let m3 = thunderbolt_ssd_dock(
    ssd_width=999.0,
    ssd_thickness=1.0,
    desk_thickness=1.0,
    dock_length=10.0,
  )
  assert_true(verify_watertight_manifold(m3.triangles).watertight)
}

///|
test "manifold verifier catches open single-triangle non-watertight mesh" {
  let open_mesh : Array[Triangle] = [
    {
      a: { x: 0.0, y: 0.0, z: 0.0, },
      b: { x: 10.0, y: 0.0, z: 0.0, },
      c: { x: 0.0, y: 10.0, z: 0.0, },
    },
  ]
  let rep = verify_watertight_manifold(open_mesh)
  assert_false(rep.watertight)
  assert_eq(rep.unmatched_edges, 3)
}

///|
test "manifold verifier catches duplicate non-manifold directed edge" {
  let dup_mesh : Array[Triangle] = [
    {
      a: { x: 0.0, y: 0.0, z: 0.0, },
      b: { x: 10.0, y: 0.0, z: 0.0, },
      c: { x: 0.0, y: 10.0, z: 0.0, },
    },
    {
      a: { x: 0.0, y: 0.0, z: 0.0, },
      b: { x: 10.0, y: 0.0, z: 0.0, },
      c: { x: 0.0, y: 0.0, z: 10.0, },
    },
  ]
  let rep = verify_watertight_manifold(dup_mesh)
  assert_false(rep.watertight)
  assert_true(rep.bad_dup_edges >= 1)
}
