///|
test "base64 encoder matches RFC 4648 vectors and binary STL size" {
  assert_eq(bytes_to_base64(Bytes::from_array([b'M', b'a', b'n'])), "TWFu")
  assert_eq(bytes_to_base64(Bytes::from_array([b'M', b'a'])), "TWE=")
  assert_eq(bytes_to_base64(Bytes::from_array([b'M'])), "TQ==")
  let b64 = generate_binary_stl_base64("thunderbolt_ssd", 54.0, 18.5, 25.0)
  // Valid base64 is non-empty and multiple of 4 chars
  assert_true(b64.length() > 1000)
  assert_eq(b64.length() % 4, 0)
}
