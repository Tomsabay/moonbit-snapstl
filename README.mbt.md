# tomsabay/snapstl (`moonbit-snapstl`)

**Zero-Dependency, Mathematically Watertight 2-Manifold Cartesian-CSG Parametric 3D STL Kernel & FDM Model Library in Pure MoonBit 1.0**

纯 MoonBit 1.0 零依赖水密 2-流形参数化 3D 打印 STL 几何内核与免支撑模型库（支持 Wasm / JS / Native 全目标编译，直接生成可拖进 Bambu Studio / OrcaSlicer / PrusaSlicer 切片的 IEEE-754 二进制 `.stl`）。

> **Live 100% Client-Side MoonBit Browser Demo (Zero Server Calls)**: <https://stylefuse.top/stl/moonbit/> (`3.3ms–38ms` in-browser CSG + 2-manifold proof!)  
> Full STL Export Studio: <https://stylefuse.top/stl/> · **Alipay SkillPay Offline CLI Skill (¥0.10)**: <https://skillpay.alipay.com/shelf/product?productId=P0806000215825444&merchantId=2088522331444507>  
> Ported cleanly from [`Tomsabay/snapstl-studio`](https://github.com/Tomsabay/snapstl-studio) (MIT) into idiomatic MoonBit 1.0 with Apache-2.0 licensing, full half-edge manifold verification, ASCII + Binary STL encoders, and Wasm/JS multi-target compilation.

---

## Why This Project Exists / 项目价值

Most lightweight browser/script STL generators suffer from **non-manifold edges, internal shared walls, T-junctions, or inverted normals** that force slicers (Bambu Studio / OrcaSlicer) to run slow mesh repairs or fail slicing altogether.

`tomsabay/snapstl` solves this from first principles in pure MoonBit:
- **Exact Quantized Cartesian-CSG Kernel (`OrthoSolid`)**: Every `add_box` (union) and `sub_box` (difference) is quantized to `0.01 mm` integer coordinates, evaluated on a non-uniform 3D Cartesian grid subdivision, and surface-extracted so **every shared internal face cancels mathematically** — guaranteeing **0 T-junctions, 0 duplicate faces, 0 open boundary edges**.
- **Built-in Topological 2-Manifold Verifier (`verify_watertight_manifold`)**: Checks every directed half-edge `(u -> v)` has exact multiplicity `1` and exactly one opposite twin `(v -> u)`.
- **Pure IEEE-754 Little-Endian Binary STL & ASCII STL Encoders**: Zero external dependencies; outputs exact `84 + 50 * N` byte binary STL buffers directly ready for WebAssembly download or CLI file export.
- **Exact Signed-Tetrahedron Volume & PLA Filament Estimator**: Computes closed-mesh volume in `cm³` and realistic PLA gram usage before printing.
- **6 Ready-to-Print Zero-Support FDM Parametric Generators**:
  1. `gridfinity_bin` — 42mm pitch modular storage bins with dividers & optional `6×2mm` magnet pockets
  2. `ams_desiccant_pod` — Bambu Lab AMS / dry-box vented silica gel pod
  3. `desk_cable_comb` — Parametric desk-edge C-clamp + snap-fit cable organizer
  4. `skadis_bin` — IKEA SKÅDIS pegboard storage bin (exact 40mm hook pitch)
  5. `mac_mini_m4_mount` — Apple Mac mini M4 under-desk mount with bottom power-button finger cutout, 360° intake vent, antenna window, and optional integrated Thunderbolt NVMe SSD side pocket
  6. `thunderbolt_ssd_dock` — Ventilated desk-edge clamp & heatsink cradle for Thunderbolt/USB4 NVMe enclosures

---

## Architecture / 架构设计

```text
moonbit-snapstl/
├── csg.mbt                    # Vec3, Triangle, BBox, OrthoSolid (0.01mm quantized Cartesian-CSG kernel)
├── stl.mbt                    # Half-edge 2-manifold verifier, signed-tetrahedron volume, IEEE-754 Binary & ASCII STL encoders
├── generators.mbt             # 6 parametric no-support FDM 3D model generators
├── cmd/main/main.mbt          # Runnable benchmark CLI verifying all 6 models end-to-end
├── moonbit-snapstl_test.mbt   # Blackbox tests (exact volume, CSG subtraction, binary STL layout, 6 models)
└── moonbit-snapstl_wbtest.mbt # Whitebox tests (quantization rounding, overlapping negative-coord CSG, clamping)
```

---

## Quick Start / 快速运行与验证

```bash
# 1. Type-check (0 warnings, 0 errors)
moon check

# 2. Run all blackbox & whitebox unit tests
moon test

# 3. Run the 6-model watertight benchmark CLI
moon run cmd/main

# 4. Build WebAssembly & JavaScript targets
moon build --target wasm
moon build --target js
```

---

## Library Usage / 核心 API 示例

```moonbit nocheck
///|
let m = @snapstl.mac_mini_m4_mount(
  body_width=128.0,
  body_height=51.0,
  ssd_pocket=true,
  ssd_width=54.0,
  ssd_thickness=18.5,
)

///|
let report = @snapstl.verify_watertight_manifold(m.triangles)
// report.watertight == true, report.bad_dup_edges == 0, report.unmatched_edges == 0

///|
let stl_bytes : Bytes = @snapstl.encode_binary_stl(m.triangles, header=m.name)
```

---

## License

Apache-2.0 — see [LICENSE](LICENSE).
