///|
test "csg commutativity: union order does not affect volume or watertightness" {
  let s1 = @snapstl.OrthoSolid::new()
  s1.add_box(0.0, 0.0, 0.0, 12.0, 8.0, 6.0)
  s1.add_box(6.0, 4.0, 2.0, 18.0, 12.0, 10.0)
  let s2 = @snapstl.OrthoSolid::new()
  s2.add_box(6.0, 4.0, 2.0, 18.0, 12.0, 10.0)
  s2.add_box(0.0, 0.0, 0.0, 12.0, 8.0, 6.0)
  let t1 = s1.to_triangles()
  let t2 = s2.to_triangles()
  assert_true(@snapstl.verify_watertight_manifold(t1).watertight)
  assert_true(@snapstl.verify_watertight_manifold(t2).watertight)
  assert_true(
    (@snapstl.volume_cm3(t1) - @snapstl.volume_cm3(t2)).abs() < 1.0e-6,
  )
}

///|
test "csg idempotence: duplicate add_box keeps identical volume" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(1.0, 2.0, 3.0, 11.0, 12.0, 13.0)
  s.add_box(1.0, 2.0, 3.0, 11.0, 12.0, 13.0)
  let tris = s.to_triangles()
  assert_true(@snapstl.verify_watertight_manifold(tris).watertight)
  assert_true((@snapstl.volume_cm3(tris) - 1.0).abs() < 1.0e-6)
}

///|
test "csg full annihilation: subtracting identical box leaves empty mesh" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  s.sub_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  let tris = s.to_triangles()
  assert_eq(tris.length(), 0)
  assert_false(@snapstl.verify_watertight_manifold(tris).watertight)
}

///|
test "csg reversed coordinates are normalized safely" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(10.0, 10.0, 10.0, 0.0, 0.0, 0.0)
  let tris = s.to_triangles()
  assert_true(@snapstl.verify_watertight_manifold(tris).watertight)
  assert_true((@snapstl.volume_cm3(tris) - 1.0).abs() < 1.0e-6)
}

///|
test "csg disjoint multi-island solids stay watertight with additive volume" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  s.add_box(50.0, 0.0, 0.0, 60.0, 10.0, 10.0)
  s.add_box(0.0, 50.0, 0.0, 10.0, 60.0, 10.0)
  let tris = s.to_triangles()
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.triangles, 36)
  assert_true((@snapstl.volume_cm3(tris) - 3.0).abs() < 1.0e-6)
}

///|
test "csg touching face-adjacent cubes cancel internal shared wall cleanly" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  s.add_box(10.0, 0.0, 0.0, 20.0, 10.0, 10.0)
  let tris = s.to_triangles()
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.bad_dup_edges, 0)
  assert_eq(rep.unmatched_edges, 0)
  assert_true((@snapstl.volume_cm3(tris) - 2.0).abs() < 1.0e-6)
}

///|
test "csg through-hole frame (genus-1 torus topology) stays watertight" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 30.0, 30.0, 10.0)
  s.sub_box(10.0, 10.0, -1.0, 20.0, 20.0, 11.0)
  let tris = s.to_triangles()
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.bad_dup_edges, 0)
  assert_eq(rep.unmatched_edges, 0)
  // (30*30 - 10*10) * 10 = 8000 mm^3 = 8.0 cm^3
  assert_true((@snapstl.volume_cm3(tris) - 8.0).abs() < 1.0e-6)
}

///|
test "csg completely enclosed internal void preserves exact shell volume" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 20.0, 20.0, 20.0)
  s.sub_box(5.0, 5.0, 5.0, 15.0, 15.0, 15.0)
  let tris = s.to_triangles()
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  // 8000 - 1000 = 7000 mm^3 = 7.0 cm^3
  assert_true((@snapstl.volume_cm3(tris) - 7.0).abs() < 1.0e-6)
}

///|
test "csg step staircase L-bracket eliminates T-junctions" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 40.0, 20.0, 5.0)
  s.add_box(0.0, 0.0, 5.0, 10.0, 20.0, 25.0)
  s.add_box(10.0, 5.0, 5.0, 25.0, 15.0, 15.0)
  let tris = s.to_triangles()
  let rep = @snapstl.verify_watertight_manifold(tris)
  assert_true(rep.watertight)
  assert_eq(rep.bad_dup_edges, 0)
  assert_eq(rep.unmatched_edges, 0)
  // 4000 + 4000 + 1500 = 9500 mm^3 = 9.5 cm^3
  assert_true((@snapstl.volume_cm3(tris) - 9.5).abs() < 1.0e-6)
}

///|
test "csg subtract-before-add obeys painter order" {
  let s = @snapstl.OrthoSolid::new()
  s.sub_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  s.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  let tris = s.to_triangles()
  assert_true(@snapstl.verify_watertight_manifold(tris).watertight)
  assert_true((@snapstl.volume_cm3(tris) - 1.0).abs() < 1.0e-6)
}

///|
test "csg non-overlapping subtraction leaves solid unchanged" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  s.sub_box(20.0, 20.0, 20.0, 30.0, 30.0, 30.0)
  let tris = s.to_triangles()
  assert_true(@snapstl.verify_watertight_manifold(tris).watertight)
  assert_true((@snapstl.volume_cm3(tris) - 1.0).abs() < 1.0e-6)
}

///|
test "face_normal returns unit vectors for all cube facets" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  for tri in s.to_triangles() {
    let n = @snapstl.face_normal(tri)
    let len = (n.x * n.x + n.y * n.y + n.z * n.z).sqrt()
    assert_true((len - 1.0).abs() < 1.0e-6)
  }
}

///|
test "bounding_box matches exact box extents with negative offsets" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(-12.5, -4.25, 3.0, 7.5, 15.75, 23.0)
  let bb = @snapstl.bounding_box(s.to_triangles())
  assert_true((bb.min_x - -12.5).abs() < 1.0e-6)
  assert_true((bb.max_x - 7.5).abs() < 1.0e-6)
  assert_true((bb.size_x() - 20.0).abs() < 1.0e-6)
  assert_true((bb.size_y() - 20.0).abs() < 1.0e-6)
  assert_true((bb.size_z() - 20.0).abs() < 1.0e-6)
}

///|
test "estimate_pla_grams scales linearly with volume" {
  let s1 = @snapstl.OrthoSolid::new()
  s1.add_box(0.0, 0.0, 0.0, 10.0, 10.0, 10.0)
  let s2 = @snapstl.OrthoSolid::new()
  s2.add_box(0.0, 0.0, 0.0, 20.0, 10.0, 10.0)
  let g1 = @snapstl.estimate_pla_grams(s1.to_triangles())
  let g2 = @snapstl.estimate_pla_grams(s2.to_triangles())
  assert_true(g1 > 0.0)
  assert_true((g2 - 2.0 * g1).abs() < 1.0e-6)
}

///|
test "binary STL header truncates long strings cleanly to 80 bytes" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 5.0, 5.0, 5.0)
  let long_hdr = "01234567890123456789012345678901234567890123456789012345678901234567890123456789EXTRA"
  let bin = @snapstl.encode_binary_stl(s.to_triangles(), header=long_hdr)
  assert_eq(bin.length(), 84 + 50 * 12)
  assert_eq(bin[80].to_int(), 12)
}

///|
test "ascii STL emits exact facet count for cube" {
  let s = @snapstl.OrthoSolid::new()
  s.add_box(0.0, 0.0, 0.0, 6.0, 6.0, 6.0)
  let txt = @snapstl.encode_ascii_stl(s.to_triangles(), solid_name="unit6")
  let mut facets = 0
  for line in txt.split("\n") {
    if line.has_prefix("  facet normal ") {
      facets = facets + 1
    }
  }
  assert_eq(facets, 12)
}

///|
test "differential reference check: mac_mini_m4_mount matches Python byte size 338884" {
  let m = @snapstl.mac_mini_m4_mount(ssd_pocket=true)
  let rep = @snapstl.verify_watertight_manifold(m.triangles)
  assert_true(rep.watertight)
  assert_eq(rep.triangles, 6776)
  assert_eq(rep.directed_edges, 20328)
  let bin = @snapstl.encode_binary_stl(m.triangles)
  assert_eq(bin.length(), 338884)
}

///|
test "gridfinity parametric sweep: 1x1 to 4x3 with and without magnets" {
  let configs : Array[(Int32, Int32, Double, Int32, Int32, Bool)] = [
    (1, 1, 21.0, 1, 1, false),
    (1, 2, 28.0, 1, 2, true),
    (2, 2, 42.0, 2, 2, true),
    (3, 2, 35.0, 3, 1, false),
    (4, 3, 56.0, 2, 3, true),
  ]
  for cfg in configs {
    let (gx, gy, h, dx, dy, mag) = cfg
    let m = @snapstl.gridfinity_bin(
      gx~,
      gy~,
      height=h,
      div_x=dx,
      div_y=dy,
      magnets=mag,
    )
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    assert_true(rep.watertight)
    assert_eq(rep.bad_dup_edges, 0)
    assert_eq(rep.unmatched_edges, 0)
    assert_true(@snapstl.volume_cm3(m.triangles) > 5.0)
  }
}

///|
test "ams_desiccant_pod parametric sweep across vent slot widths" {
  for sw in [1.4, 1.8, 2.2, 2.8] {
    let m = @snapstl.ams_desiccant_pod(
      length=90.0,
      width=48.0,
      height=55.0,
      wall=2.2,
      slot_w=sw,
    )
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    assert_true(rep.watertight)
    assert_eq(rep.bad_dup_edges, 0)
    assert_eq(rep.unmatched_edges, 0)
  }
}

///|
test "desk_cable_comb parametric sweep across desk thicknesses and slot counts" {
  for dt in [15.0, 25.0, 38.0, 50.0] {
    for slots in [3, 6, 10] {
      let m = @snapstl.desk_cable_comb(desk_thickness=dt, slots~, cable_dia=5.5)
      let rep = @snapstl.verify_watertight_manifold(m.triangles)
      assert_true(rep.watertight)
      assert_eq(rep.bad_dup_edges, 0)
      assert_eq(rep.unmatched_edges, 0)
    }
  }
}

///|
test "skadis_bin parametric sweep across compact and wide pegboard bins" {
  let sizes : Array[(Double, Double, Double, Double)] = [
    (60.0, 45.0, 40.0, 2.0),
    (100.0, 60.0, 70.0, 2.4),
    (160.0, 90.0, 100.0, 3.2),
  ]
  for sz in sizes {
    let (l, w, h, wall) = sz
    let m = @snapstl.skadis_bin(length=l, width=w, height=h, wall~)
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    assert_true(rep.watertight)
    assert_eq(rep.bad_dup_edges, 0)
    assert_eq(rep.unmatched_edges, 0)
  }
}

///|
test "mac_mini_m4_mount parametric sweep with custom SSD pocket dimensions" {
  let ssd_dims : Array[(Bool, Double, Double)] = [
    (false, 54.0, 18.0),
    (true, 42.0, 12.0),
    (true, 54.0, 18.5),
    (true, 68.0, 24.0),
  ]
  for d in ssd_dims {
    let (pocket, sw, st) = d
    let m = @snapstl.mac_mini_m4_mount(
      ssd_pocket=pocket,
      ssd_width=sw,
      ssd_thickness=st,
    )
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    assert_true(rep.watertight)
    assert_eq(rep.bad_dup_edges, 0)
    assert_eq(rep.unmatched_edges, 0)
  }
}

///|
test "thunderbolt_ssd_dock parametric sweep across SSD and desk sizes" {
  for dt in [16.0, 28.0, 45.0] {
    let m = @snapstl.thunderbolt_ssd_dock(
      ssd_width=56.0,
      ssd_thickness=19.0,
      desk_thickness=dt,
      dock_length=85.0,
    )
    let rep = @snapstl.verify_watertight_manifold(m.triangles)
    assert_true(rep.watertight)
    assert_eq(rep.bad_dup_edges, 0)
    assert_eq(rep.unmatched_edges, 0)
  }
}
