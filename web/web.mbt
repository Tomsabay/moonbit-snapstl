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

///|
/// Pure MoonBit Base64 encoder for exporting IEEE-754 Binary STL directly in browsers.
fn bytes_to_base64(data : Bytes) -> String {
  let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  let chars = alphabet.to_array()
  let n = data.length()
  let sb = StringBuilder()
  let mut i = 0
  while i < n {
    let b0 = data[i].to_int()
    let has1 = i + 1 < n
    let has2 = i + 2 < n
    let b1 = if has1 { data[i + 1].to_int() } else { 0 }
    let b2 = if has2 { data[i + 2].to_int() } else { 0 }
    let triple = (b0 << 16) | (b1 << 8) | b2
    sb.write_char(chars[(triple >> 18) & 63])
    sb.write_char(chars[(triple >> 12) & 63])
    sb.write_char(if has1 { chars[(triple >> 6) & 63] } else { '=' })
    sb.write_char(if has2 { chars[triple & 63] } else { '=' })
    i += 3
  }
  sb.to_string()
}

///|
/// Generate IEEE-754 Binary STL bytes directly in-browser and return Base64 string.
#export_name("generate_binary_stl_base64")
pub fn generate_binary_stl_base64(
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
  let bin = @snapstl.encode_binary_stl(m.triangles, header=m.name)
  bytes_to_base64(bin)
}
