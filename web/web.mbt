///|
/// Return comma-separated list of supported parametric 3D models.
#export_name("list_models")
pub fn list_models() -> String {
  "mac_mini_m4,thunderbolt_ssd,gridfinity,ams_desiccant,cable_comb,skadis_bin"
}

///|
/// Generate a parametric 3D model, verify 2-manifold watertightness, compute signed volume,
/// encode IEEE-754 binary STL, and return compact JSON (including centered vertices for 3D Canvas).
#export_name("generate_model_json")
pub fn generate_model_json(
  model : String,
  p1 : Double,
  p2 : Double,
  p3 : Double,
) -> String {
  let m : @snapstl.ModelResult = match model {
    "mac_mini_m4" =>
      @snapstl.mac_mini_m4_mount(
        body_width=p1,
        body_height=p2,
        ssd_pocket=p3 >= 0.5,
      )
    "thunderbolt_ssd" =>
      @snapstl.thunderbolt_ssd_dock(
        ssd_width=p1,
        ssd_thickness=p2,
        desk_thickness=p3,
      )
    "ams_desiccant" =>
      @snapstl.ams_desiccant_pod(length=p1, width=p2, height=p3)
    "cable_comb" =>
      @snapstl.desk_cable_comb(
        desk_thickness=p1,
        slots=p2.to_int(),
        cable_dia=p3,
      )
    "skadis_bin" => @snapstl.skadis_bin(length=p1, width=p2, height=p3)
    _ => @snapstl.gridfinity_bin(gx=p1.to_int(), gy=p2.to_int(), height=p3)
  }
  let rep = @snapstl.verify_watertight_manifold(m.triangles)
  let vol = @snapstl.volume_cm3(m.triangles)
  let grams = @snapstl.estimate_pla_grams(m.triangles)
  let bb = @snapstl.bounding_box(m.triangles)
  let stl_len = @snapstl.encode_binary_stl(m.triangles, header=m.name).length()
  let cx = (bb.min_x + bb.max_x) / 2.0
  let cy = (bb.min_y + bb.max_y) / 2.0
  let cz = (bb.min_z + bb.max_z) / 2.0
  let sb = StringBuilder()
  sb.write_string("{\"name\":\"\{m.name}\",\"dims\":\"\{m.dims}\",")
  sb.write_string(
    "\"watertight\":\{rep.watertight},\"triangles\":\{rep.triangles},",
  )
  sb.write_string(
    "\"directed_edges\":\{rep.directed_edges},\"bad_dup_edges\":\{rep.bad_dup_edges},\"unmatched_edges\":\{rep.unmatched_edges},",
  )
  sb.write_string(
    "\"vol_cm3\":\{vol},\"pla_grams\":\{grams},\"stl_bytes\":\{stl_len},",
  )
  sb.write_string(
    "\"bbox\":[\{bb.size_x()},\{bb.size_y()},\{bb.size_z()}],\"verts\":[",
  )
  let mut first = true
  for t in m.triangles {
    let pts = [t.a, t.b, t.c]
    for p in pts {
      if !first {
        sb.write_string(",")
      }
      first = false
      sb.write_string("\{p.x - cx},\{p.y - cy},\{p.z - cz}")
    }
  }
  sb.write_string("]}")
  sb.to_string()
}
