// 天空和雪山共用的噪声、小工具
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
typedef struct { float x, y, z; } v3;
static inline v3 V(float x, float y, float z) { return (v3){x, y, z}; }
static inline v3 add(v3 a, v3 b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline v3 mul(v3 a, float k) { return V(a.x * k, a.y * k, a.z * k); }
static inline float dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline v3 nor(v3 a) { return mul(a, 1.f / sqrtf(dot(a, a) + 1e-20f)); }
static inline float cl(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static inline float ss(float a, float b, float x) { float t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
static inline float lp(float a, float b, float t) { return a + (b - a) * t; }
static inline v3 mix(v3 a, v3 b, float t) { return V(lp(a.x, b.x, t), lp(a.y, b.y, t), lp(a.z, b.z, t)); }
static inline v3 hex(unsigned h) { return V((h >> 16 & 255) / 255.f, (h >> 8 & 255) / 255.f, (h & 255) / 255.f); }
static inline uint32_t hs(int x, int y, int z) { uint32_t h = (uint32_t)x * 374761393u + (uint32_t)y * 668265263u + (uint32_t)z * 2246822519u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
static inline float h1(int x, int y, int z) { return (hs(x, y, z) & 0xffffff) / 16777216.f; }
static inline float gr(int x, int y, int z, float a, float b, float c) { uint32_t h = hs(x, y, z) & 15; float u = h < 8 ? a : b, v = h < 4 ? b : (h == 12 || h == 14) ? a : c; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); }
static float pn(float x, float y, float z) {      // 柏林噪声，约 -1～1
  int i = floorf(x), j = floorf(y), k = floorf(z); float a = x - i, b = y - j, c = z - k, u = a * a * a * (a * (a * 6 - 15) + 10), v = b * b * b * (b * (b * 6 - 15) + 10), w = c * c * c * (c * (c * 6 - 15) + 10);
  return lp(lp(lp(gr(i, j, k, a, b, c), gr(i + 1, j, k, a - 1, b, c), u), lp(gr(i, j + 1, k, a, b - 1, c), gr(i + 1, j + 1, k, a - 1, b - 1, c), u), v),
            lp(lp(gr(i, j, k + 1, a, b, c - 1), gr(i + 1, j, k + 1, a - 1, b, c - 1), u), lp(gr(i, j + 1, k + 1, a, b - 1, c - 1), gr(i + 1, j + 1, k + 1, a - 1, b - 1, c - 1), u), v), w); }
static float fb(float x, float y, float z, int o) { float s = 0, a = .5f; for (int i = 0; i < o; i++) { s += a * pn(x, y, z); x = x * 2.03f + 7.1f; y = y * 2.03f + 3.7f; z = z * 2.03f + 1.9f; a *= .5f; } return s; }
static float wo(float x, float y, float z) {      // 1 减去到最近一点的距离：一颗颗鼓包
  int i = floorf(x), j = floorf(y), k = floorf(z); float m = 9;
  for (int c = -1; c < 2; c++) for (int b = -1; b < 2; b++) for (int a = -1; a < 2; a++) { uint32_t h = hs(i + a, j + b, k + c); float X = i + a + (h & 1023) / 1024.f - x, Y = j + b + (h >> 10 & 1023) / 1024.f - y, Z = k + c + (h >> 20 & 1023) / 1024.f - z, d = X * X + Y * Y + Z * Z; if (d < m) m = d; }
  return 1 - sqrtf(m); }
static float wf(float x, float y, float z, int o) { float s = 0, a = .6f, t = 0; for (int i = 0; i < o; i++) { s += a * wo(x, y, z); t += a; x = x * 2.1f + 5.3f; y = y * 2.1f + 1.7f; z = z * 2.1f + 8.1f; a *= .5f; } return s / t; }
