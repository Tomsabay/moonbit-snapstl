///|
/// Generated parametric 3D model output.
pub struct ModelResult {
  name : String
  dims : String
  triangles : Array[Triangle]
}

///|
fn clamp_d(v : Double, lo : Double, hi : Double) -> Double {
  if v < lo {
    lo
  } else if v > hi {
    hi
  } else {
    v
  }
}

///|
fn clamp_i(v : Int32, lo : Int32, hi : Int32) -> Int32 {
  if v < lo {
    lo
  } else if v > hi {
    hi
  } else {
    v
  }
}

///|
/// 1. Parametric Gridfinity Modular Storage Bin (42mm pitch, dividers & optional 6x2mm magnet pockets).
pub fn gridfinity_bin(
  gx~ : Int32 = 2,
  gy~ : Int32 = 1,
  height~ : Double = 35.0,
  wall~ : Double = 2.0,
  div_x~ : Int32 = 2,
  div_y~ : Int32 = 1,
  magnets~ : Bool = true,
) -> ModelResult {
  let cgx = clamp_i(gx, 1, 5)
  let cgy = clamp_i(gy, 1, 5)
  let ch = clamp_d(height, 14.0, 120.0)
  let cw = clamp_d(wall, 1.2, 4.0)
  let cdx = clamp_i(div_x, 1, 6)
  let cdy = clamp_i(div_y, 1, 4)

  let len = cgx.to_double() * 42.0 - 0.5
  let wid = cgy.to_double() * 42.0 - 0.5
  let base_h = 4.8

  let b = OrthoSolid::new()
  b.add_box(1.6, 1.6, 0.0, len - 1.6, wid - 1.6, 2.4)
  b.add_box(0.0, 0.0, 2.4, len, wid, ch)

  let inner_l = len - 2.0 * cw
  let inner_w = wid - 2.0 * cw
  let cell_l = (inner_l - (cdx - 1).to_double() * cw) / cdx.to_double()
  let cell_w = (inner_w - (cdy - 1).to_double() * cw) / cdy.to_double()

  for ix = 0; ix < cdx; ix = ix + 1 {
    let cx0 = cw + ix.to_double() * (cell_l + cw)
    let cx1 = cx0 + cell_l
    for iy = 0; iy < cdy; iy = iy + 1 {
      let cy0 = cw + iy.to_double() * (cell_w + cw)
      let cy1 = cy0 + cell_w
      b.sub_box(cx0, cy0, base_h, cx1, cy1, ch + 1.0)
    }
  }

  if magnets {
    let offsets = [(5.0, 5.0), (30.5, 5.0), (5.0, 30.5), (30.5, 30.5)]
    for u = 0; u < cgx; u = u + 1 {
      for v = 0; v < cgy; v = v + 1 {
        let ox = u.to_double() * 42.0
        let oy = v.to_double() * 42.0
        for off in offsets {
          let mx = ox + off.0
          let my = oy + off.1
          if mx + 6.2 < len - 2.0 && my + 6.2 < wid - 2.0 {
            b.sub_box(mx, my, 0.0, mx + 6.2, my + 6.2, 2.2)
          }
        }
      }
    }
  }

  let tris = b.to_triangles()
  {
    name: "gridfinity_\{cgx}x\{cgy}_\{ch.to_int()}mm.stl",
    dims: "\{len}x\{wid}x\{ch}mm",
    triangles: tris,
  }
}

///|
/// 2. Bambu Lab AMS / Filament Dry-Box Vented Desiccant Pod.
pub fn ams_desiccant_pod(
  length~ : Double = 82.0,
  width~ : Double = 44.0,
  height~ : Double = 50.0,
  wall~ : Double = 2.2,
  slot_w~ : Double = 1.8,
) -> ModelResult {
  let len = clamp_d(length, 40.0, 180.0)
  let wid = clamp_d(width, 25.0, 120.0)
  let hgt = clamp_d(height, 25.0, 120.0)
  let cw = clamp_d(wall, 1.6, 4.0)
  let sw = clamp_d(slot_w, 1.2, 3.0)

  let b = OrthoSolid::new()
  b.add_box(0.0, 0.0, 0.0, len, wid, hgt)
  b.sub_box(cw, cw, cw, len - cw, wid - cw, hgt + 1.0)

  let pitch = sw + 3.2
  let mut x = 7.0
  while x + sw <= len - 7.0 {
    b.sub_box(x, -1.0, 7.0, x + sw, wid + 1.0, hgt - 6.0)
    x = x + pitch
  }
  let mut y = 7.0
  while y + sw <= wid - 7.0 {
    b.sub_box(-1.0, y, 7.0, len + 1.0, y + sw, hgt - 6.0)
    y = y + pitch
  }

  let tris = b.to_triangles()
  {
    name: "ams_desiccant_\{len.to_int()}x\{wid.to_int()}x\{hgt.to_int()}mm.stl",
    dims: "\{len}x\{wid}x\{hgt}mm",
    triangles: tris,
  }
}

///|
/// 3. Desk-Edge Clip Cable Organizer (fitted to exact desk thickness & cable diameter).
pub fn desk_cable_comb(
  desk_thickness~ : Double = 25.0,
  slots~ : Int32 = 5,
  cable_dia~ : Double = 5.5,
) -> ModelResult {
  let dt = clamp_d(desk_thickness, 10.0, 60.0)
  let sl = clamp_i(slots, 2, 10)
  let cd = clamp_d(cable_dia, 3.0, 12.0)
  let wall = 4.0
  let depth = 26.0
  let slot_pitch = cd + 5.0
  let total_w = sl.to_double() * slot_pitch + 6.0
  let total_h = dt + 2.0 * wall
  let comb_h = cd + 4.5

  let b = OrthoSolid::new()
  b.add_box(0.0, 0.0, 0.0, total_w, depth, total_h)
  b.sub_box(-1.0, wall + 2.0, wall, total_w + 1.0, depth + 1.0, wall + dt)
  b.add_box(0.0, 0.0, total_h, total_w, 14.0, total_h + comb_h)

  for i = 0; i < sl; i = i + 1 {
    let cx = 3.0 + i.to_double() * slot_pitch + slot_pitch / 2.0
    b.sub_box(
      cx - cd / 2.0,
      -1.0,
      total_h + 1.5,
      cx + cd / 2.0,
      15.0,
      total_h + 1.5 + cd,
    )
    let mouth = cd * 0.78
    b.sub_box(
      cx - mouth / 2.0,
      -1.0,
      total_h + 1.5 + cd - 0.5,
      cx + mouth / 2.0,
      15.0,
      total_h + comb_h + 1.0,
    )
  }

  let tris = b.to_triangles()
  {
    name: "cable_comb_desk\{dt.to_int()}mm_\{sl}slots.stl",
    dims: "\{total_w}x\{depth}x\{total_h + comb_h}mm",
    triangles: tris,
  }
}

///|
/// 4. IKEA SKADIS Pegboard Parametric Storage Bin (40mm hook pitch, 5mm board clearance).
pub fn skadis_bin(
  length~ : Double = 90.0,
  width~ : Double = 55.0,
  height~ : Double = 60.0,
  wall~ : Double = 2.4,
) -> ModelResult {
  let len = clamp_d(length, 50.0, 200.0)
  let wid = clamp_d(width, 30.0, 110.0)
  let hgt = clamp_d(height, 30.0, 120.0)
  let cw = clamp_d(wall, 1.8, 4.0)

  let b = OrthoSolid::new()
  b.add_box(0.0, 0.0, 0.0, len, wid, hgt)
  b.sub_box(cw, cw, cw, len - cw, wid - cw, hgt + 1.0)

  let raw_hooks = ((len - 12.0) / 40.0).to_int() + 1
  let num_hooks = if raw_hooks < 2 { 2 } else { raw_hooks }
  let span = (num_hooks - 1).to_double() * 40.0
  let start_x = (len - span) / 2.0
  let hook_z = hgt - 18.0
  for i = 0; i < num_hooks; i = i + 1 {
    let hx = start_x + i.to_double() * 40.0
    b.add_box(hx - 2.3, -6.2, hook_z, hx + 2.3, 0.0, hook_z + 10.0)
    b.add_box(hx - 2.3, -9.8, hook_z - 8.0, hx + 2.3, -6.2, hook_z + 10.0)
  }

  let tris = b.to_triangles()
  {
    name: "skadis_bin_\{len.to_int()}x\{wid.to_int()}x\{hgt.to_int()}mm.stl",
    dims: "\{len}x\{wid + 9.8}x\{hgt}mm",
    triangles: tris,
  }
}

///|
/// 5. Mac mini M4 Under-Desk Mount with bottom power-button finger notch, airflow vent,
/// and optional integrated Thunderbolt NVMe SSD side pocket.
pub fn mac_mini_m4_mount(
  body_width~ : Double = 128.0,
  body_height~ : Double = 51.0,
  depth~ : Double = 112.0,
  wall~ : Double = 4.0,
  ssd_pocket~ : Bool = true,
  ssd_width~ : Double = 54.0,
  ssd_thickness~ : Double = 18.5,
) -> ModelResult {
  let bw = clamp_d(body_width, 126.5, 136.0)
  let bh = clamp_d(body_height, 49.5, 58.0)
  let dep = clamp_d(depth, 80.0, 132.0)
  let cw = clamp_d(wall, 3.0, 6.0)
  let sw = clamp_d(ssd_width, 35.0, 80.0)
  let st = clamp_d(ssd_thickness, 10.0, 32.0)

  let outer_w = bw + 2.0 * cw
  let outer_h = bh + 2.0 * cw
  let flange = 18.0

  let b = OrthoSolid::new()
  b.add_box(0.0, 0.0, 0.0, outer_w, dep, outer_h)
  b.sub_box(cw, cw, cw, cw + bw, dep + 1.0, cw + bh)
  // Rear port window
  b.sub_box(
    cw + 10.0,
    -1.0,
    cw + 8.0,
    outer_w - cw - 10.0,
    cw + 1.0,
    outer_h - cw - 8.0,
  )
  // Bottom circular intake approximation airflow cutout
  let vent_m = 22.0
  if bw > 2.0 * vent_m + 10.0 && dep > 2.0 * vent_m + 10.0 {
    b.sub_box(
      cw + vent_m,
      cw + vent_m,
      -1.0,
      outer_w - cw - vent_m,
      dep - 14.0,
      cw + 1.0,
    )
  }
  // Bottom rear-left power-button finger cutout
  b.sub_box(cw + 4.0, cw + 4.0, -1.0, cw + 34.0, cw + 34.0, cw + 1.0)
  // Top antenna/thermal window
  b.sub_box(
    cw + 14.0,
    cw + 22.0,
    outer_h - cw - 1.0,
    outer_w - cw - 14.0,
    dep - 22.0,
    outer_h + 1.0,
  )
  // Side ventilation windows
  for sy in [22.0, 52.0, 82.0] {
    if sy + 14.0 < dep - 8.0 {
      b.sub_box(-1.0, sy, cw + 10.0, cw + 1.0, sy + 14.0, outer_h - cw - 10.0)
      b.sub_box(
        outer_w - cw - 1.0,
        sy,
        cw + 10.0,
        outer_w + 1.0,
        sy + 14.0,
        outer_h - cw - 10.0,
      )
    }
  }

  // Under-desk screw flanges
  b.add_box(-flange, 0.0, outer_h - cw, 0.0, dep, outer_h)
  b.add_box(outer_w, 0.0, outer_h - cw, outer_w + flange, dep, outer_h)
  for sy in [18.0, dep - 22.0] {
    b.sub_box(
      -flange + 6.5,
      sy,
      outer_h - cw - 1.0,
      -flange + 11.5,
      sy + 5.0,
      outer_h + 1.0,
    )
    b.sub_box(
      outer_w + 6.5,
      sy,
      outer_h - cw - 1.0,
      outer_w + 11.5,
      sy + 5.0,
      outer_h + 1.0,
    )
  }

  // Optional side Thunderbolt NVMe SSD pocket
  if ssd_pocket {
    let px0 = outer_w
    let px1 = outer_w + st + cw
    let pz1 = if sw + 2.0 * cw < outer_h { sw + 2.0 * cw } else { outer_h }
    let pdepth = if dep < 96.0 { dep } else { 96.0 }
    b.add_box(px0, 0.0, 0.0, px1, pdepth, pz1)
    b.sub_box(px0, -1.0, cw, px0 + st, pdepth + 1.0, pz1 - cw)
    for sy in [16.0, 44.0, 70.0] {
      if sy + 16.0 < pdepth - 6.0 {
        b.sub_box(
          px0 + st - 1.0,
          sy,
          cw + 6.0,
          px1 + 1.0,
          sy + 16.0,
          pz1 - cw - 6.0,
        )
      }
    }
  }

  let tris = b.to_triangles()
  let tag = if ssd_pocket { "ssd_" } else { "" }
  {
    name: "mac_mini_m4_mount_\{tag}\{bw.to_int()}mm.stl",
    dims: "\{outer_w}x\{dep}x\{outer_h}mm",
    triangles: tris,
  }
}

///|
/// 6. Thunderbolt / USB4 NVMe SSD Enclosure Desk-Edge Clamp & Heatsink Ventilation Cradle.
pub fn thunderbolt_ssd_dock(
  ssd_width~ : Double = 54.0,
  ssd_thickness~ : Double = 18.5,
  desk_thickness~ : Double = 25.0,
  dock_length~ : Double = 86.0,
) -> ModelResult {
  let sw = clamp_d(ssd_width, 34.0, 90.0)
  let st = clamp_d(ssd_thickness, 10.0, 36.0)
  let dt = clamp_d(desk_thickness, 12.0, 55.0)
  let dl = clamp_d(dock_length, 55.0, 140.0)
  let wall = 4.0

  let clamp_d_val = 30.0
  let clamp_h = dt + 2.0 * wall
  let cradle_w = st + 2.0 * wall
  let cradle_h = sw + wall

  let b = OrthoSolid::new()
  b.add_box(0.0, 0.0, 0.0, dl, clamp_d_val, clamp_h)
  b.sub_box(-1.0, wall + 2.0, wall, dl + 1.0, clamp_d_val + 1.0, wall + dt)
  b.add_box(0.0, -cradle_w, 0.0, dl, 0.0, cradle_h)
  b.sub_box(-1.0, -cradle_w + wall, wall, dl + 1.0, -wall, cradle_h + 1.0)

  let mut x = 12.0
  while x + 12.0 <= dl - 12.0 {
    b.sub_box(
      x,
      -cradle_w - 1.0,
      wall + 7.0,
      x + 12.0,
      -cradle_w + wall + 1.0,
      cradle_h - 6.0,
    )
    x = x + 20.0
  }

  let tris = b.to_triangles()
  {
    name: "thunderbolt_ssd_dock_\{sw.to_int()}x\{st.to_int()}_desk\{dt.to_int()}mm.stl",
    dims: "\{dl}x\{clamp_d_val + cradle_w}x\{cradle_h}mm",
    triangles: tris,
  }
}
