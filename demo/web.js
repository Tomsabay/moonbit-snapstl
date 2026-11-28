function _M0TP28tomsabay7snapstl4Vec3(param0, param1, param2) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
}
function _M0TP28tomsabay7snapstl4BBox(param0, param1, param2, param3, param4, param5) {
  this.min_x = param0;
  this.min_y = param1;
  this.min_z = param2;
  this.max_x = param3;
  this.max_y = param4;
  this.max_z = param5;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGiiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGiiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
var $bytes_literal$0 = new Uint8Array();
function _M0TPB12MutArrayViewGiE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28tomsabay7snapstl14ManifoldReport(param0, param1, param2, param3, param4) {
  this.watertight = param0;
  this.triangles = param1;
  this.directed_edges = param2;
  this.bad_dup_edges = param3;
  this.unmatched_edges = param4;
}
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i32_reinterpret_f32(a) {
  $reinterpret_view.setFloat32(0, a, true);
  return $reinterpret_view.getInt32(0, true);
}
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28tomsabay7snapstl5CsgOp(param0, param1, param2, param3, param4, param5, param6) {
  this.is_add = param0;
  this.x0 = param1;
  this.y0 = param2;
  this.z0 = param3;
  this.x1 = param4;
  this.y1 = param5;
  this.z1 = param6;
}
function _M0TP28tomsabay7snapstl10OrthoSolid(param0) {
  this.ops = param0;
}
function _M0TPB5ArrayGRP28tomsabay7snapstl5CsgOpE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28tomsabay7snapstl8Triangle(param0, param1, param2) {
  this.a = param0;
  this.b = param1;
  this.c = param2;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28tomsabay7snapstl8TriangleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUiiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28tomsabay7snapstl11ModelResult(param0, param1, param2) {
  this.name = param0;
  this.dims = param1;
  this.triangles = param2;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP28tomsabay7snapstl12face__normalN6recordS745 = new _M0TP28tomsabay7snapstl4Vec3(0, 0, 0);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP28tomsabay7snapstl13bounding__boxN6recordS724 = new _M0TP28tomsabay7snapstl4BBox(0, 0, 0, 0, 0, 0);
var _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS915 = { _0: 5, _1: 5 };
var _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS916 = { _0: 30.5, _1: 5 };
var _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS917 = { _0: 5, _1: 30.5 };
var _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS918 = { _0: 30.5, _1: 30.5 };
var _M0FP38tomsabay7snapstl3web17bytes__to__base64N8alphabetS1120 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP28tomsabay7snapstl5CsgOpEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP28tomsabay7snapstl5CsgOpEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
  logger.method_table.method_0(logger.self, self ? "true" : "false");
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC15array5Array13Array_2einnerGyE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGyE(new Uint8Array([]), 0) : new _M0TPB5ArrayGyE(new Uint8Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGUssEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGUssEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGUssEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUssEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUssEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGUssEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUssEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
  return new _M0TPB5ArrayGbE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGiiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGiiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGiiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGiiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGiiE(self, key, value) {
  _M0MPB3Map15set__with__hashGiiE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGiiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map2atGiiE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15array12MutArrayView4swapGiE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGiE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGiE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGiE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S588GiE(_env, a, b) {
  const arr = _env._1;
  const swaps = _env._0;
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S589GiE(_env, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S588GiE(_env, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S588GiE(_env, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S588GiE(_env, a, b);
}
function _M0FPB20fixed__choose__pivotGiE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: swaps, _1: arr };
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S589GiE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S589GiE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S589GiE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S589GiE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGiE(arr, index) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && arr.buf[arr.start + child | 0] < arr.buf[arr.start + (child + 1 | 0) | 0] ? child + 1 | 0 : child;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child$2 | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGiE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGiE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
      _M0FPB17fixed__sift__downGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGiE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGiE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGiE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGiE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGiE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGiE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGiE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGiE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGiE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGiE(self) {
  _M0FPB18fixed__quick__sortGiE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGiE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind));
}
function _M0MPC15array5Array4makeGbE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0FP28tomsabay7snapstl8quantize(v) {
  const scaled = v * 100;
  return scaled >= 0 ? _M0MPC16double6Double7to__int(scaled + 0.5) : _M0MPC16double6Double7to__int(scaled - 0.5);
}
function _M0FP28tomsabay7snapstl4vkey(v) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0FP28tomsabay7snapstl8quantize(v.x));
  const _p = ",";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0FP28tomsabay7snapstl8quantize(v.y));
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0FP28tomsabay7snapstl8quantize(v.z));
  return _string_builder.val;
}
function _M0FP28tomsabay7snapstl4ekey(u, v) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, u);
  const _p = "->";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, v);
  return _string_builder.val;
}
function _M0FP28tomsabay7snapstl28verify__watertight__manifold(tris) {
  const _bind = [];
  const directed = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const pairs = new _M0TPB5ArrayGUssEE([], 0);
  const _bind$2 = tris.len;
  const _bind$3 = tris.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const t = _bind$3[_];
      const qa = _M0FP28tomsabay7snapstl4vkey(t.a);
      const qb = _M0FP28tomsabay7snapstl4vkey(t.b);
      const qc = _M0FP28tomsabay7snapstl4vkey(t.c);
      let edges_buf = [{ _0: qa, _1: qb }, { _0: qb, _1: qc }, { _0: qc, _1: qa }];
      let edges_len = 3;
      const _bind$4 = edges_len;
      const _bind$5 = edges_buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const e = _bind$5[_$2];
          const k = _M0FP28tomsabay7snapstl4ekey(e._0, e._1);
          const _bind$6 = _M0MPB3Map3getGsiE(directed, k);
          if (_bind$6 === undefined) {
            _M0MPB3Map3setGsiE(directed, k, 1);
            _M0MPC15array5Array4pushGUssEE(pairs, e);
          } else {
            const _Some = _bind$6;
            const _c = _Some;
            _M0MPB3Map3setGsiE(directed, k, _c + 1 | 0);
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let bad_dup = 0;
  let unmatched = 0;
  const _bind$4 = pairs.len;
  const _bind$5 = pairs.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const e = _bind$5[_];
      const k = _M0FP28tomsabay7snapstl4ekey(e._0, e._1);
      const rev = _M0FP28tomsabay7snapstl4ekey(e._1, e._0);
      if (_M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(directed, k), 0) !== 1) {
        bad_dup = bad_dup + 1 | 0;
      }
      if (_M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(directed, rev), 0) !== 1) {
        unmatched = unmatched + 1 | 0;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28tomsabay7snapstl14ManifoldReport(!(tris.len === 0) && (bad_dup === 0 && unmatched === 0), tris.len, directed.size, bad_dup, unmatched);
}
function _M0FP28tomsabay7snapstl11volume__cm3(tris) {
  let vol6 = 0;
  const _bind = tris.len;
  const _bind$2 = tris.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = _bind$2[_];
      const a = t.a;
      const b = t.b;
      const c = t.c;
      vol6 = vol6 + (a.x * (b.y * c.z - b.z * c.y) - a.y * (b.x * c.z - b.z * c.x) + a.z * (b.x * c.y - b.y * c.x));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const abs_v = vol6 < 0 ? -vol6 : vol6;
  return abs_v / 6000;
}
function _M0FP28tomsabay7snapstl20estimate__pla__grams(tris) {
  return _M0FP28tomsabay7snapstl11volume__cm3(tris) * 0.62;
}
function _M0FP28tomsabay7snapstl13bounding__box(tris) {
  if (tris.len === 0) {
    return _M0FP28tomsabay7snapstl13bounding__boxN6recordS724;
  }
  if (0 >= tris.len) {
    $panic();
  }
  const p0 = tris.buf[0].a;
  let min_x = p0.x;
  let min_y = p0.y;
  let min_z = p0.z;
  let max_x = p0.x;
  let max_y = p0.y;
  let max_z = p0.z;
  const _bind = tris.len;
  const _bind$2 = tris.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = _bind$2[_];
      let pts_buf = [t.a, t.b, t.c];
      let pts_len = 3;
      const _bind$3 = pts_len;
      const _bind$4 = pts_buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$3) {
          const p = _bind$4[_$2];
          if (p.x < min_x) {
            min_x = p.x;
          }
          if (p.y < min_y) {
            min_y = p.y;
          }
          if (p.z < min_z) {
            min_z = p.z;
          }
          if (p.x > max_x) {
            max_x = p.x;
          }
          if (p.y > max_y) {
            max_y = p.y;
          }
          if (p.z > max_z) {
            max_z = p.z;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP28tomsabay7snapstl4BBox(min_x, min_y, min_z, max_x, max_y, max_z);
}
function _M0FP28tomsabay7snapstl12face__normal(t) {
  const ux = t.b.x - t.a.x;
  const uy = t.b.y - t.a.y;
  const uz = t.b.z - t.a.z;
  const vx = t.c.x - t.a.x;
  const vy = t.c.y - t.a.y;
  const vz = t.c.z - t.a.z;
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  const mag = Math.sqrt(nx * nx + ny * ny + nz * nz);
  return mag < 1e-12 ? _M0FP28tomsabay7snapstl12face__normalN6recordS745 : new _M0TP28tomsabay7snapstl4Vec3(nx / mag, ny / mag, nz / mag);
}
function _M0FP28tomsabay7snapstl13push__u16__le(buf, v) {
  _M0MPC15array5Array4pushGyE(buf, v & 255);
  _M0MPC15array5Array4pushGyE(buf, v >> 8 & 255);
}
function _M0FP28tomsabay7snapstl13push__u32__le(buf, v) {
  _M0MPC15array5Array4pushGyE(buf, v & 255);
  _M0MPC15array5Array4pushGyE(buf, v >>> 8 & 255);
  _M0MPC15array5Array4pushGyE(buf, v >>> 16 & 255);
  _M0MPC15array5Array4pushGyE(buf, v >>> 24 & 255);
}
function _M0FP28tomsabay7snapstl13push__f32__le(buf, v) {
  const f = Math.fround(v);
  _M0FP28tomsabay7snapstl13push__u32__le(buf, $i32_reinterpret_f32(f));
}
function _M0FP28tomsabay7snapstl27encode__binary__stl_2einner(tris, header) {
  const total_bytes = 84 + (Math.imul(50, tris.len) | 0) | 0;
  const buf = _M0MPC15array5Array13Array_2einnerGyE(total_bytes);
  let h_len = 0;
  const _bind = header.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = header.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = header.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (h_len >= 80) {
        break;
      }
      const code = _decoded_char;
      if (code >= 32 && code <= 126) {
        _M0MPC15array5Array4pushGyE(buf, code & 255);
        h_len = h_len + 1 | 0;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (h_len < 80) {
      _M0MPC15array5Array4pushGyE(buf, 32);
      h_len = h_len + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP28tomsabay7snapstl13push__u32__le(buf, tris.len);
  const _bind$2 = tris.len;
  const _bind$3 = tris.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const t = _bind$3[_];
      const n = _M0FP28tomsabay7snapstl12face__normal(t);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, n.x);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, n.y);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, n.z);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.a.x);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.a.y);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.a.z);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.b.x);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.b.y);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.b.z);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.c.x);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.c.y);
      _M0FP28tomsabay7snapstl13push__f32__le(buf, t.c.z);
      _M0FP28tomsabay7snapstl13push__u16__le(buf, 0);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(buf.buf, 0, buf.len));
}
function _M0FP28tomsabay7snapstl10sort__pair(a, b) {
  return a <= b ? { _0: a, _1: b } : { _0: b, _1: a };
}
function _M0MP28tomsabay7snapstl10OrthoSolid8add__box(self, x0, y0, z0, x1, y1, z1) {
  const _bind = _M0FP28tomsabay7snapstl10sort__pair(_M0FP28tomsabay7snapstl8quantize(x0), _M0FP28tomsabay7snapstl8quantize(x1));
  const _ax0 = _bind._0;
  const _ax1 = _bind._1;
  const _bind$2 = _M0FP28tomsabay7snapstl10sort__pair(_M0FP28tomsabay7snapstl8quantize(y0), _M0FP28tomsabay7snapstl8quantize(y1));
  const _ay0 = _bind$2._0;
  const _ay1 = _bind$2._1;
  const _bind$3 = _M0FP28tomsabay7snapstl10sort__pair(_M0FP28tomsabay7snapstl8quantize(z0), _M0FP28tomsabay7snapstl8quantize(z1));
  const _az0 = _bind$3._0;
  const _az1 = _bind$3._1;
  if (_ax1 > _ax0 && (_ay1 > _ay0 && _az1 > _az0)) {
    _M0MPC15array5Array4pushGUssEE(self.ops, new _M0TP28tomsabay7snapstl5CsgOp(true, _ax0, _ay0, _az0, _ax1, _ay1, _az1));
    return;
  } else {
    return;
  }
}
function _M0MP28tomsabay7snapstl10OrthoSolid3new() {
  return new _M0TP28tomsabay7snapstl10OrthoSolid(new _M0TPB5ArrayGRP28tomsabay7snapstl5CsgOpE([], 0));
}
function _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(self, x0, y0, z0, x1, y1, z1) {
  const _bind = _M0FP28tomsabay7snapstl10sort__pair(_M0FP28tomsabay7snapstl8quantize(x0), _M0FP28tomsabay7snapstl8quantize(x1));
  const _ax0 = _bind._0;
  const _ax1 = _bind._1;
  const _bind$2 = _M0FP28tomsabay7snapstl10sort__pair(_M0FP28tomsabay7snapstl8quantize(y0), _M0FP28tomsabay7snapstl8quantize(y1));
  const _ay0 = _bind$2._0;
  const _ay1 = _bind$2._1;
  const _bind$3 = _M0FP28tomsabay7snapstl10sort__pair(_M0FP28tomsabay7snapstl8quantize(z0), _M0FP28tomsabay7snapstl8quantize(z1));
  const _az0 = _bind$3._0;
  const _az1 = _bind$3._1;
  if (_ax1 > _ax0 && (_ay1 > _ay0 && _az1 > _az0)) {
    _M0MPC15array5Array4pushGUssEE(self.ops, new _M0TP28tomsabay7snapstl5CsgOp(false, _ax0, _ay0, _az0, _ax1, _ay1, _az1));
    return;
  } else {
    return;
  }
}
function _M0FP28tomsabay7snapstl10push__quad(tris, p0, p1, p2, p3) {
  _M0MPC15array5Array4pushGUssEE(tris, new _M0TP28tomsabay7snapstl8Triangle(p0, p1, p2));
  _M0MPC15array5Array4pushGUssEE(tris, new _M0TP28tomsabay7snapstl8Triangle(p0, p2, p3));
}
function _M0FP28tomsabay7snapstl20unique__sorted__ints(vals) {
  if (vals.len === 0) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  _M0MPC15array5Array4sortGiE(vals);
  if (0 >= vals.len) {
    $panic();
  }
  const out = new _M0TPB5ArrayGiE([vals.buf[0]], 1);
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < vals.len) {
      if (i < 0 || i >= vals.len) {
        $panic();
      }
      const _tmp$2 = vals.buf[i];
      const _bind = i - 1 | 0;
      if (_bind < 0 || _bind >= vals.len) {
        $panic();
      }
      if (_tmp$2 !== vals.buf[_bind]) {
        if (i < 0 || i >= vals.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGiE(out, vals.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(self) {
  const raw_x = new _M0TPB5ArrayGiE([], 0);
  const raw_y = new _M0TPB5ArrayGiE([], 0);
  const raw_z = new _M0TPB5ArrayGiE([], 0);
  const _bind = self.ops;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const op = _bind$3[_];
      _M0MPC15array5Array4pushGiE(raw_x, op.x0);
      _M0MPC15array5Array4pushGiE(raw_x, op.x1);
      _M0MPC15array5Array4pushGiE(raw_y, op.y0);
      _M0MPC15array5Array4pushGiE(raw_y, op.y1);
      _M0MPC15array5Array4pushGiE(raw_z, op.z0);
      _M0MPC15array5Array4pushGiE(raw_z, op.z1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const xs = _M0FP28tomsabay7snapstl20unique__sorted__ints(raw_x);
  const ys = _M0FP28tomsabay7snapstl20unique__sorted__ints(raw_y);
  const zs = _M0FP28tomsabay7snapstl20unique__sorted__ints(raw_z);
  const nx = xs.len - 1 | 0;
  const ny = ys.len - 1 | 0;
  const nz = zs.len - 1 | 0;
  if (nx <= 0 || (ny <= 0 || nz <= 0)) {
    return new _M0TPB5ArrayGRP28tomsabay7snapstl8TriangleE([], 0);
  }
  const _bind$4 = [];
  const xi = _M0MPB3Map3MapGiiE(new _M0TPB9ArrayViewGUiiEE(_bind$4, 0, 0), undefined);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < xs.len) {
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      _M0MPB3Map3setGiiE(xi, xs.buf[i], i);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = [];
  const yi = _M0MPB3Map3MapGiiE(new _M0TPB9ArrayViewGUiiEE(_bind$5, 0, 0), undefined);
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < ys.len) {
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      _M0MPB3Map3setGiiE(yi, ys.buf[i], i);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = [];
  const zi = _M0MPB3Map3MapGiiE(new _M0TPB9ArrayViewGUiiEE(_bind$6, 0, 0), undefined);
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < zs.len) {
      if (i < 0 || i >= zs.len) {
        $panic();
      }
      _M0MPB3Map3setGiiE(zi, zs.buf[i], i);
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const total = Math.imul(Math.imul(nx, ny) | 0, nz) | 0;
  const occ = _M0MPC15array5Array4makeGbE(total, false);
  const stride_x = Math.imul(ny, nz) | 0;
  const _bind$7 = self.ops;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$8) {
      const op = _bind$9[_];
      const ix0 = _M0MPB3Map2atGiiE(xi, op.x0);
      const ix1 = _M0MPB3Map2atGiiE(xi, op.x1);
      const iy0 = _M0MPB3Map2atGiiE(yi, op.y0);
      const iy1 = _M0MPB3Map2atGiiE(yi, op.y1);
      const iz0 = _M0MPB3Map2atGiiE(zi, op.z0);
      const iz1 = _M0MPB3Map2atGiiE(zi, op.z1);
      let _tmp$6 = ix0;
      while (true) {
        const ix = _tmp$6;
        if (ix < ix1) {
          const bx = Math.imul(ix, stride_x) | 0;
          let _tmp$7 = iy0;
          while (true) {
            const iy = _tmp$7;
            if (iy < iy1) {
              const bxy = bx + (Math.imul(iy, nz) | 0) | 0;
              let _tmp$8 = iz0;
              while (true) {
                const iz = _tmp$8;
                if (iz < iz1) {
                  const _bind$10 = bxy + iz | 0;
                  const _bind$11 = op.is_add;
                  if (_bind$10 < 0 || _bind$10 >= occ.len) {
                    $panic();
                  }
                  occ.buf[_bind$10] = _bind$11;
                  _tmp$8 = iz + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$7 = iy + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$6 = ix + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tris = new _M0TPB5ArrayGRP28tomsabay7snapstl8TriangleE([], 0);
  let _tmp$6 = 0;
  while (true) {
    const ix = _tmp$6;
    if (ix < nx) {
      if (ix < 0 || ix >= xs.len) {
        $panic();
      }
      const _p = xs.buf[ix];
      const x0 = (_p + 0) / 100;
      const _bind$10 = ix + 1 | 0;
      if (_bind$10 < 0 || _bind$10 >= xs.len) {
        $panic();
      }
      const _p$2 = xs.buf[_bind$10];
      const x1 = (_p$2 + 0) / 100;
      const bx = Math.imul(ix, stride_x) | 0;
      let _tmp$7 = 0;
      while (true) {
        const iy = _tmp$7;
        if (iy < ny) {
          if (iy < 0 || iy >= ys.len) {
            $panic();
          }
          const _p$3 = ys.buf[iy];
          const y0 = (_p$3 + 0) / 100;
          const _bind$11 = iy + 1 | 0;
          if (_bind$11 < 0 || _bind$11 >= ys.len) {
            $panic();
          }
          const _p$4 = ys.buf[_bind$11];
          const y1 = (_p$4 + 0) / 100;
          const bxy = bx + (Math.imul(iy, nz) | 0) | 0;
          let _tmp$8 = 0;
          while (true) {
            const iz = _tmp$8;
            if (iz < nz) {
              _L: {
                const _bind$12 = bxy + iz | 0;
                if (_bind$12 < 0 || _bind$12 >= occ.len) {
                  $panic();
                }
                if (!occ.buf[_bind$12]) {
                  break _L;
                }
                if (iz < 0 || iz >= zs.len) {
                  $panic();
                }
                const _p$5 = zs.buf[iz];
                const z0 = (_p$5 + 0) / 100;
                const _bind$13 = iz + 1 | 0;
                if (_bind$13 < 0 || _bind$13 >= zs.len) {
                  $panic();
                }
                const _p$6 = zs.buf[_bind$13];
                const z1 = (_p$6 + 0) / 100;
                let _tmp$9;
                if (ix === 0) {
                  _tmp$9 = true;
                } else {
                  const _bind$14 = (bxy - stride_x | 0) + iz | 0;
                  if (_bind$14 < 0 || _bind$14 >= occ.len) {
                    $panic();
                  }
                  _tmp$9 = !occ.buf[_bind$14];
                }
                if (_tmp$9) {
                  _M0FP28tomsabay7snapstl10push__quad(tris, new _M0TP28tomsabay7snapstl4Vec3(x0, y0, z0), new _M0TP28tomsabay7snapstl4Vec3(x0, y0, z1), new _M0TP28tomsabay7snapstl4Vec3(x0, y1, z1), new _M0TP28tomsabay7snapstl4Vec3(x0, y1, z0));
                }
                let _tmp$10;
                if (ix === (nx - 1 | 0)) {
                  _tmp$10 = true;
                } else {
                  const _bind$14 = (bxy + stride_x | 0) + iz | 0;
                  if (_bind$14 < 0 || _bind$14 >= occ.len) {
                    $panic();
                  }
                  _tmp$10 = !occ.buf[_bind$14];
                }
                if (_tmp$10) {
                  _M0FP28tomsabay7snapstl10push__quad(tris, new _M0TP28tomsabay7snapstl4Vec3(x1, y0, z0), new _M0TP28tomsabay7snapstl4Vec3(x1, y1, z0), new _M0TP28tomsabay7snapstl4Vec3(x1, y1, z1), new _M0TP28tomsabay7snapstl4Vec3(x1, y0, z1));
                }
                let _tmp$11;
                if (iy === 0) {
                  _tmp$11 = true;
                } else {
                  const _bind$14 = (bxy - nz | 0) + iz | 0;
                  if (_bind$14 < 0 || _bind$14 >= occ.len) {
                    $panic();
                  }
                  _tmp$11 = !occ.buf[_bind$14];
                }
                if (_tmp$11) {
                  _M0FP28tomsabay7snapstl10push__quad(tris, new _M0TP28tomsabay7snapstl4Vec3(x0, y0, z0), new _M0TP28tomsabay7snapstl4Vec3(x1, y0, z0), new _M0TP28tomsabay7snapstl4Vec3(x1, y0, z1), new _M0TP28tomsabay7snapstl4Vec3(x0, y0, z1));
                }
                let _tmp$12;
                if (iy === (ny - 1 | 0)) {
                  _tmp$12 = true;
                } else {
                  const _bind$14 = (bxy + nz | 0) + iz | 0;
                  if (_bind$14 < 0 || _bind$14 >= occ.len) {
                    $panic();
                  }
                  _tmp$12 = !occ.buf[_bind$14];
                }
                if (_tmp$12) {
                  _M0FP28tomsabay7snapstl10push__quad(tris, new _M0TP28tomsabay7snapstl4Vec3(x0, y1, z0), new _M0TP28tomsabay7snapstl4Vec3(x0, y1, z1), new _M0TP28tomsabay7snapstl4Vec3(x1, y1, z1), new _M0TP28tomsabay7snapstl4Vec3(x1, y1, z0));
                }
                let _tmp$13;
                if (iz === 0) {
                  _tmp$13 = true;
                } else {
                  const _bind$14 = (bxy + iz | 0) - 1 | 0;
                  if (_bind$14 < 0 || _bind$14 >= occ.len) {
                    $panic();
                  }
                  _tmp$13 = !occ.buf[_bind$14];
                }
                if (_tmp$13) {
                  _M0FP28tomsabay7snapstl10push__quad(tris, new _M0TP28tomsabay7snapstl4Vec3(x0, y0, z0), new _M0TP28tomsabay7snapstl4Vec3(x0, y1, z0), new _M0TP28tomsabay7snapstl4Vec3(x1, y1, z0), new _M0TP28tomsabay7snapstl4Vec3(x1, y0, z0));
                }
                let _tmp$14;
                if (iz === (nz - 1 | 0)) {
                  _tmp$14 = true;
                } else {
                  const _bind$14 = (bxy + iz | 0) + 1 | 0;
                  if (_bind$14 < 0 || _bind$14 >= occ.len) {
                    $panic();
                  }
                  _tmp$14 = !occ.buf[_bind$14];
                }
                if (_tmp$14) {
                  _M0FP28tomsabay7snapstl10push__quad(tris, new _M0TP28tomsabay7snapstl4Vec3(x0, y0, z1), new _M0TP28tomsabay7snapstl4Vec3(x1, y0, z1), new _M0TP28tomsabay7snapstl4Vec3(x1, y1, z1), new _M0TP28tomsabay7snapstl4Vec3(x0, y1, z1));
                }
                break _L;
              }
              _tmp$8 = iz + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$7 = iy + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$6 = ix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return tris;
}
function _M0FP28tomsabay7snapstl23gridfinity__bin_2einner(gx, gy, height, wall, div_x, div_y, magnets) {
  const cgx = gx < 1 ? 1 : gx > 5 ? 5 : gx;
  const cgy = gy < 1 ? 1 : gy > 5 ? 5 : gy;
  const ch = height < 14 ? 14 : height > 120 ? 120 : height;
  const cw = wall < 1.2 ? 1.2 : wall > 4 ? 4 : wall;
  const cdx = div_x < 1 ? 1 : div_x > 6 ? 6 : div_x;
  const cdy = div_y < 1 ? 1 : div_y > 4 ? 4 : div_y;
  const len = (cgx + 0) * 42 - 0.5;
  const wid = (cgy + 0) * 42 - 0.5;
  const b = _M0MP28tomsabay7snapstl10OrthoSolid3new();
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 1.6, 1.6, 0, len - 1.6, wid - 1.6, 2.4);
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, 2.4, len, wid, ch);
  const inner_l = len - 2 * cw;
  const inner_w = wid - 2 * cw;
  const cell_l = (inner_l - ((cdx - 1 | 0) + 0) * cw) / (cdx + 0);
  const cell_w = (inner_w - ((cdy - 1 | 0) + 0) * cw) / (cdy + 0);
  let _tmp = 0;
  while (true) {
    const ix = _tmp;
    if (ix < cdx) {
      const cx0 = cw + (ix + 0) * (cell_l + cw);
      const cx1 = cx0 + cell_l;
      let _tmp$2 = 0;
      while (true) {
        const iy = _tmp$2;
        if (iy < cdy) {
          const cy0 = cw + (iy + 0) * (cell_w + cw);
          const cy1 = cy0 + cell_w;
          _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cx0, cy0, 4.8, cx1, cy1, ch + 1);
          _tmp$2 = iy + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = ix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (magnets) {
    let offsets_buf = [_M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS915, _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS916, _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS917, _M0FP28tomsabay7snapstl23gridfinity__bin_2einnerN5tupleS918];
    let offsets_len = 4;
    let _tmp$2 = 0;
    while (true) {
      const u = _tmp$2;
      if (u < cgx) {
        let _tmp$3 = 0;
        while (true) {
          const v = _tmp$3;
          if (v < cgy) {
            const ox = (u + 0) * 42;
            const oy = (v + 0) * 42;
            const _bind = offsets_len;
            const _bind$2 = offsets_buf;
            let _tmp$4 = 0;
            while (true) {
              const _ = _tmp$4;
              if (_ < _bind) {
                const off = _bind$2[_];
                const mx = ox + off._0;
                const my = oy + off._1;
                if (mx + 6.2 < len - 2 && my + 6.2 < wid - 2) {
                  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, mx, my, 0, mx + 6.2, my + 6.2, 2.2);
                }
                _tmp$4 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$3 = v + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = u + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const tris = _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(b);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "gridfinity_";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, cgx);
  const _p$2 = "x";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, cgy);
  const _p$3 = "_";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(ch));
  const _p$4 = "mm.stl";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  const _tmp$2 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, len);
  const _p$5 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, wid);
  const _p$6 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, ch);
  const _p$7 = "mm";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  return new _M0TP28tomsabay7snapstl11ModelResult(_tmp$2, _string_builder$2.val, tris);
}
function _M0FP28tomsabay7snapstl27ams__desiccant__pod_2einner(length, width, height, wall, slot_w) {
  const len = length < 40 ? 40 : length > 180 ? 180 : length;
  const wid = width < 25 ? 25 : width > 120 ? 120 : width;
  const hgt = height < 25 ? 25 : height > 120 ? 120 : height;
  const cw = wall < 1.6 ? 1.6 : wall > 4 ? 4 : wall;
  const sw = slot_w < 1.2 ? 1.2 : slot_w > 3 ? 3 : slot_w;
  const b = _M0MP28tomsabay7snapstl10OrthoSolid3new();
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, 0, len, wid, hgt);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw, cw, cw, len - cw, wid - cw, hgt + 1);
  const pitch = sw + 3.2;
  let x = 7;
  while (true) {
    if (x + sw <= len - 7) {
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, x, -1, 7, x + sw, wid + 1, hgt - 6);
      x = x + pitch;
      continue;
    } else {
      break;
    }
  }
  let y = 7;
  while (true) {
    if (y + sw <= wid - 7) {
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, -1, y, 7, len + 1, y + sw, hgt - 6);
      y = y + pitch;
      continue;
    } else {
      break;
    }
  }
  const tris = _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(b);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "ams_desiccant_";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(len));
  const _p$2 = "x";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(wid));
  const _p$3 = "x";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(hgt));
  const _p$4 = "mm.stl";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  const _tmp = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, len);
  const _p$5 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, wid);
  const _p$6 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, hgt);
  const _p$7 = "mm";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  return new _M0TP28tomsabay7snapstl11ModelResult(_tmp, _string_builder$2.val, tris);
}
function _M0FP28tomsabay7snapstl25desk__cable__comb_2einner(desk_thickness, slots, cable_dia) {
  const dt = desk_thickness < 10 ? 10 : desk_thickness > 60 ? 60 : desk_thickness;
  const sl = slots < 2 ? 2 : slots > 10 ? 10 : slots;
  const cd = cable_dia < 3 ? 3 : cable_dia > 12 ? 12 : cable_dia;
  const slot_pitch = cd + 5;
  const total_w = (sl + 0) * slot_pitch + 6;
  const total_h = dt + 8;
  const comb_h = cd + 4.5;
  const b = _M0MP28tomsabay7snapstl10OrthoSolid3new();
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, 0, total_w, 26, total_h);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, -1, 6, 4, total_w + 1, 27, 4 + dt);
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, total_h, total_w, 14, total_h + comb_h);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < sl) {
      const cx = 3 + (i + 0) * slot_pitch + slot_pitch / 2;
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cx - cd / 2, -1, total_h + 1.5, cx + cd / 2, 15, total_h + 1.5 + cd);
      const mouth = cd * 0.78;
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cx - mouth / 2, -1, total_h + 1.5 + cd - 0.5, cx + mouth / 2, 15, total_h + comb_h + 1);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tris = _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(b);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "cable_comb_desk";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(dt));
  const _p$2 = "mm_";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, sl);
  const _p$3 = "slots.stl";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _tmp$2 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, total_w);
  const _p$4 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, 26);
  const _p$5 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, total_h + comb_h);
  const _p$6 = "mm";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  return new _M0TP28tomsabay7snapstl11ModelResult(_tmp$2, _string_builder$2.val, tris);
}
function _M0FP28tomsabay7snapstl19skadis__bin_2einner(length, width, height, wall) {
  const len = length < 50 ? 50 : length > 200 ? 200 : length;
  const wid = width < 30 ? 30 : width > 110 ? 110 : width;
  const hgt = height < 30 ? 30 : height > 120 ? 120 : height;
  const cw = wall < 1.8 ? 1.8 : wall > 4 ? 4 : wall;
  const b = _M0MP28tomsabay7snapstl10OrthoSolid3new();
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, 0, len, wid, hgt);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw, cw, cw, len - cw, wid - cw, hgt + 1);
  const raw_hooks = _M0MPC16double6Double7to__int((len - 12) / 40) + 1 | 0;
  const num_hooks = raw_hooks < 2 ? 2 : raw_hooks;
  const span = ((num_hooks - 1 | 0) + 0) * 40;
  const start_x = (len - span) / 2;
  const hook_z = hgt - 18;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < num_hooks) {
      const hx = start_x + (i + 0) * 40;
      _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, hx - 2.3, -6.2, hook_z, hx + 2.3, 0, hook_z + 10);
      _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, hx - 2.3, -9.8, hook_z - 8, hx + 2.3, -6.2, hook_z + 10);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tris = _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(b);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "skadis_bin_";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(len));
  const _p$2 = "x";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(wid));
  const _p$3 = "x";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(hgt));
  const _p$4 = "mm.stl";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  const _tmp$2 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, len);
  const _p$5 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, wid + 9.8);
  const _p$6 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, hgt);
  const _p$7 = "mm";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  return new _M0TP28tomsabay7snapstl11ModelResult(_tmp$2, _string_builder$2.val, tris);
}
function _M0FP28tomsabay7snapstl28mac__mini__m4__mount_2einner(body_width, body_height, depth, wall, ssd_pocket, ssd_width, ssd_thickness) {
  const bw = body_width < 126.5 ? 126.5 : body_width > 136 ? 136 : body_width;
  const bh = body_height < 49.5 ? 49.5 : body_height > 58 ? 58 : body_height;
  const dep = depth < 80 ? 80 : depth > 132 ? 132 : depth;
  const cw = wall < 3 ? 3 : wall > 6 ? 6 : wall;
  const sw = ssd_width < 35 ? 35 : ssd_width > 80 ? 80 : ssd_width;
  const st = ssd_thickness < 10 ? 10 : ssd_thickness > 32 ? 32 : ssd_thickness;
  const outer_w = bw + 2 * cw;
  const outer_h = bh + 2 * cw;
  const b = _M0MP28tomsabay7snapstl10OrthoSolid3new();
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, 0, outer_w, dep, outer_h);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw, cw, cw, cw + bw, dep + 1, cw + bh);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw + 10, -1, cw + 8, outer_w - cw - 10, cw + 1, outer_h - cw - 8);
  if (bw > 54 && dep > 54) {
    _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw + 22, cw + 22, -1, outer_w - cw - 22, dep - 14, cw + 1);
  }
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw + 4, cw + 4, -1, cw + 34, cw + 34, cw + 1);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, cw + 14, cw + 22, outer_h - cw - 1, outer_w - cw - 14, dep - 22, outer_h + 1);
  let _bind_buf = [22, 52, 82];
  let _bind_len = 3;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const sy = _bind$2[_];
      if (sy + 14 < dep - 8) {
        _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, -1, sy, cw + 10, cw + 1, sy + 14, outer_h - cw - 10);
        _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, outer_w - cw - 1, sy, cw + 10, outer_w + 1, sy + 14, outer_h - cw - 10);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, -18, 0, outer_h - cw, 0, dep, outer_h);
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, outer_w, 0, outer_h - cw, outer_w + 18, dep, outer_h);
  let _bind_buf$2 = [18, dep - 22];
  let _bind_len$2 = 2;
  const _bind$3 = _bind_len$2;
  const _bind$4 = _bind_buf$2;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const sy = _bind$4[_];
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, -11.5, sy, outer_h - cw - 1, -6.5, sy + 5, outer_h + 1);
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, outer_w + 6.5, sy, outer_h - cw - 1, outer_w + 11.5, sy + 5, outer_h + 1);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (ssd_pocket) {
    const px1 = outer_w + st + cw;
    const pz1 = sw + 2 * cw < outer_h ? sw + 2 * cw : outer_h;
    const pdepth = dep < 96 ? dep : 96;
    _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, outer_w, 0, 0, px1, pdepth, pz1);
    _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, outer_w, -1, cw, outer_w + st, pdepth + 1, pz1 - cw);
    let _bind_buf$3 = [16, 44, 70];
    let _bind_len$3 = 3;
    const _bind$5 = _bind_len$3;
    const _bind$6 = _bind_buf$3;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const sy = _bind$6[_];
        if (sy + 16 < pdepth - 6) {
          _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, outer_w + st - 1, sy, cw + 6, px1 + 1, sy + 16, pz1 - cw - 6);
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const tris = _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(b);
  const tag = ssd_pocket ? "ssd_" : "";
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "mac_mini_m4_mount_";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, tag);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(bw));
  const _p$2 = "mm.stl";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _tmp$3 = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, outer_w);
  const _p$3 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, dep);
  const _p$4 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, outer_h);
  const _p$5 = "mm";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  return new _M0TP28tomsabay7snapstl11ModelResult(_tmp$3, _string_builder$2.val, tris);
}
function _M0FP28tomsabay7snapstl30thunderbolt__ssd__dock_2einner(ssd_width, ssd_thickness, desk_thickness, dock_length) {
  const sw = ssd_width < 34 ? 34 : ssd_width > 90 ? 90 : ssd_width;
  const st = ssd_thickness < 10 ? 10 : ssd_thickness > 36 ? 36 : ssd_thickness;
  const dt = desk_thickness < 12 ? 12 : desk_thickness > 55 ? 55 : desk_thickness;
  const dl = dock_length < 55 ? 55 : dock_length > 140 ? 140 : dock_length;
  const clamp_h = dt + 8;
  const cradle_w = st + 8;
  const cradle_h = sw + 4;
  const b = _M0MP28tomsabay7snapstl10OrthoSolid3new();
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, 0, 0, dl, 30, clamp_h);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, -1, 6, 4, dl + 1, 31, 4 + dt);
  _M0MP28tomsabay7snapstl10OrthoSolid8add__box(b, 0, -cradle_w, 0, dl, 0, cradle_h);
  _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, -1, -cradle_w + 4, 4, dl + 1, -4, cradle_h + 1);
  let x = 12;
  while (true) {
    if (x + 12 <= dl - 12) {
      _M0MP28tomsabay7snapstl10OrthoSolid8sub__box(b, x, -cradle_w - 1, 11, x + 12, -cradle_w + 4 + 1, cradle_h - 6);
      x = x + 20;
      continue;
    } else {
      break;
    }
  }
  const tris = _M0MP28tomsabay7snapstl10OrthoSolid13to__triangles(b);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "thunderbolt_ssd_dock_";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(sw));
  const _p$2 = "x";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(st));
  const _p$3 = "_desk";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPC16double6Double7to__int(dt));
  const _p$4 = "mm.stl";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  const _tmp = _string_builder.val;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, dl);
  const _p$5 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, 30 + cradle_w);
  const _p$6 = "x";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, cradle_h);
  const _p$7 = "mm";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  return new _M0TP28tomsabay7snapstl11ModelResult(_tmp, _string_builder$2.val, tris);
}
function _M0FP38tomsabay7snapstl3web12list__models() {
  return "mac_mini_m4,thunderbolt_ssd,gridfinity,ams_desiccant,cable_comb,skadis_bin";
}
function _M0FP38tomsabay7snapstl3web21generate__model__json(model, p1, p2, p3) {
  let m;
  switch (model) {
    case "mac_mini_m4": {
      m = _M0FP28tomsabay7snapstl28mac__mini__m4__mount_2einner(p1, p2, 112, 4, p3 >= 0.5, 54, 18.5);
      break;
    }
    case "thunderbolt_ssd": {
      m = _M0FP28tomsabay7snapstl30thunderbolt__ssd__dock_2einner(p1, p2, p3, 86);
      break;
    }
    case "ams_desiccant": {
      m = _M0FP28tomsabay7snapstl27ams__desiccant__pod_2einner(p1, p2, p3, 2.2, 1.8);
      break;
    }
    case "cable_comb": {
      m = _M0FP28tomsabay7snapstl25desk__cable__comb_2einner(p1, _M0MPC16double6Double7to__int(p2), p3);
      break;
    }
    case "skadis_bin": {
      m = _M0FP28tomsabay7snapstl19skadis__bin_2einner(p1, p2, p3, 2.4);
      break;
    }
    default: {
      m = _M0FP28tomsabay7snapstl23gridfinity__bin_2einner(_M0MPC16double6Double7to__int(p1), _M0MPC16double6Double7to__int(p2), p3, 2, 2, 1, true);
    }
  }
  const rep = _M0FP28tomsabay7snapstl28verify__watertight__manifold(m.triangles);
  const vol = _M0FP28tomsabay7snapstl11volume__cm3(m.triangles);
  const grams = _M0FP28tomsabay7snapstl20estimate__pla__grams(m.triangles);
  const bb = _M0FP28tomsabay7snapstl13bounding__box(m.triangles);
  const stl_len = _M0FP28tomsabay7snapstl27encode__binary__stl_2einner(m.triangles, m.name).length;
  const cx = (bb.min_x + bb.max_x) / 2;
  const cy = (bb.min_y + bb.max_y) / 2;
  const cz = (bb.min_z + bb.max_z) / 2;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"name\":\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, m.name);
  const _p$2 = "\",\"dims\":\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, m.dims);
  const _p$3 = "\",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  sb.val = `${sb.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "\"watertight\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGbE(_string_builder$2, rep.watertight);
  const _p$6 = ",\"triangles\":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, rep.triangles);
  const _p$7 = ",";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  const _p$8 = _string_builder$2.val;
  sb.val = `${sb.val}${_p$8}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "\"directed_edges\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, rep.directed_edges);
  const _p$10 = ",\"bad_dup_edges\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, rep.bad_dup_edges);
  const _p$11 = ",\"unmatched_edges\":";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, rep.unmatched_edges);
  const _p$12 = ",";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  const _p$13 = _string_builder$3.val;
  sb.val = `${sb.val}${_p$13}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "\"vol_cm3\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, vol);
  const _p$15 = ",\"pla_grams\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, grams);
  const _p$16 = ",\"stl_bytes\":";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, stl_len);
  const _p$17 = ",";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  const _p$18 = _string_builder$4.val;
  sb.val = `${sb.val}${_p$18}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$19 = "\"bbox\":[";
  _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, bb.max_x - bb.min_x);
  const _p$20 = ",";
  _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, bb.max_y - bb.min_y);
  const _p$21 = ",";
  _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, bb.max_z - bb.min_z);
  const _p$22 = "],\"verts\":[";
  _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
  const _p$23 = _string_builder$5.val;
  sb.val = `${sb.val}${_p$23}`;
  let first = true;
  const _bind = m.triangles;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const t = _bind$3[_];
      let pts_buf = [t.a, t.b, t.c];
      let pts_len = 3;
      const _bind$4 = pts_len;
      const _bind$5 = pts_buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const p = _bind$5[_$2];
          if (!first) {
            const _p$24 = ",";
            sb.val = `${sb.val}${_p$24}`;
          }
          first = false;
          const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, p.x - cx);
          const _p$24 = ",";
          _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
          _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, p.y - cy);
          const _p$25 = ",";
          _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
          _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, p.z - cz);
          const _p$26 = _string_builder$6.val;
          sb.val = `${sb.val}${_p$26}`;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$24 = "]}";
  sb.val = `${sb.val}${_p$24}`;
  return sb.val;
}
function _M0FP38tomsabay7snapstl3web17bytes__to__base64(data) {
  const chars = _M0MPC16string6String9to__array(_M0FP38tomsabay7snapstl3web17bytes__to__base64N8alphabetS1120);
  const n = data.length;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < n) {
      const _tmp = i;
      const b0 = _tmp >>> 0 < data.length ? data[_tmp] : $oob();
      const has1 = (i + 1 | 0) < n;
      const has2 = (i + 2 | 0) < n;
      let b1;
      if (has1) {
        const _tmp$2 = i + 1 | 0;
        b1 = _tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob();
      } else {
        b1 = 0;
      }
      let b2;
      if (has2) {
        const _tmp$2 = i + 2 | 0;
        b2 = _tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob();
      } else {
        b2 = 0;
      }
      const triple = b0 << 16 | b1 << 8 | b2;
      const _bind = triple >> 18 & 63;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, chars.buf[_bind]);
      const _bind$2 = triple >> 12 & 63;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, chars.buf[_bind$2]);
      let _tmp$2;
      if (has1) {
        const _bind$3 = triple >> 6 & 63;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        _tmp$2 = chars.buf[_bind$3];
      } else {
        _tmp$2 = 61;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _tmp$2);
      let _tmp$3;
      if (has2) {
        const _bind$3 = triple & 63;
        if (_bind$3 < 0 || _bind$3 >= chars.len) {
          $panic();
        }
        _tmp$3 = chars.buf[_bind$3];
      } else {
        _tmp$3 = 61;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _tmp$3);
      i = i + 3 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP38tomsabay7snapstl3web29generate__binary__stl__base64(model, p1, p2, p3) {
  let m;
  switch (model) {
    case "mac_mini_m4": {
      m = _M0FP28tomsabay7snapstl28mac__mini__m4__mount_2einner(p1, p2, 112, 4, p3 >= 0.5, 54, 18.5);
      break;
    }
    case "thunderbolt_ssd": {
      m = _M0FP28tomsabay7snapstl30thunderbolt__ssd__dock_2einner(p1, p2, p3, 86);
      break;
    }
    case "ams_desiccant": {
      m = _M0FP28tomsabay7snapstl27ams__desiccant__pod_2einner(p1, p2, p3, 2.2, 1.8);
      break;
    }
    case "cable_comb": {
      m = _M0FP28tomsabay7snapstl25desk__cable__comb_2einner(p1, _M0MPC16double6Double7to__int(p2), p3);
      break;
    }
    case "skadis_bin": {
      m = _M0FP28tomsabay7snapstl19skadis__bin_2einner(p1, p2, p3, 2.4);
      break;
    }
    default: {
      m = _M0FP28tomsabay7snapstl23gridfinity__bin_2einner(_M0MPC16double6Double7to__int(p1), _M0MPC16double6Double7to__int(p2), p3, 2, 2, 1, true);
    }
  }
  const bin = _M0FP28tomsabay7snapstl27encode__binary__stl_2einner(m.triangles, m.name);
  return _M0FP38tomsabay7snapstl3web17bytes__to__base64(bin);
}
export { _M0FP38tomsabay7snapstl3web12list__models as list_models, _M0FP38tomsabay7snapstl3web21generate__model__json as generate_model_json, _M0FP38tomsabay7snapstl3web29generate__binary__stl__base64 as generate_binary_stl_base64 }
