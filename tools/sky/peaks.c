// 圣诞那一幕最远处的一整圈雪山：真的地形（山脊噪声 → 水流冲刷出沟壑），按原神那样的傍晚侧光画成一条全景带。
// gcc -O3 -march=native -ffast-math -fopenmp peaks.c -lm -o peaks && ./peaks > peaks.rgba   （用法见 tools/sky/xmas.sh）
// 横向 -180°～180°（0 是正前方），纵向仰角 E1～E0。前方留出晚霞，两侧和背后是高山。
#include "noise.h"
#define W 8192
#define H 768
#define N 2048
#define R 16.5f                     /* 半边长，千米 */
static const float E0 = -5, E1 = 28.75f, EYE = .30f, PI = 3.14159265f;
static float *h, *sh, *ao, *lo;
#define AT(a, i, j) a[(size_t)(j) * N + (i)]
static float bil(const float *a, float x, float z) { float u = cl((x + R) / (2 * R) * (N - 1), 1, N - 3), v = cl((z + R) / (2 * R) * (N - 1), 1, N - 3); int i = u, j = v; u -= i; v -= j; return lp(lp(AT(a, i, j), AT(a, i + 1, j), u), lp(AT(a, i, j + 1), AT(a, i + 1, j + 1), u), v); }
static inline float cub(float a, float b, float c, float d, float t) { return b + .5f * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); }
static float bic(const float *a, float x, float z) { float u = cl((x + R) / (2 * R) * (N - 1), 2, N - 4), v = cl((z + R) / (2 * R) * (N - 1), 2, N - 4); int i = u, j = v; u -= i; v -= j; float q[4]; for (int k = 0; k < 4; k++) q[k] = cub(AT(a, i - 1, j + k - 1), AT(a, i, j + k - 1), AT(a, i + 1, j + k - 1), AT(a, i + 2, j + k - 1), u); return cub(q[0], q[1], q[2], q[3], v); }
static float ridge(float x, float z, int o) {     // 尖脊：越高的地方细节越多
  float s = 0, a = .5f, w = 1; for (int i = 0; i < o; i++) { float n = 1 - fabsf(pn(x, z, 3.3f + i)) * 1.55f; n = n > 0 ? n * n : 0; n *= w; w = cl(n * 1.9f, 0, 1); s += n * a; float t = x * 1.63f + z * 1.22f; z = z * 1.63f - x * 1.22f + 4.7f; x = t + 9.1f; a *= .48f; } return s; }
static void land(void) {
#pragma omp parallel for schedule(dynamic, 16)
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) {
    float x = (i / (N - 1.f) * 2 - 1) * R, z = (j / (N - 1.f) * 2 - 1) * R, r = hypotf(x, z), a = atan2f(x, -z);
    float wx = x + 1.1f * fb(x * .22f, z * .22f, 1, 4), wz = z + 1.1f * fb(x * .22f, z * .22f, 9, 4), va = 1 - ss(.62f, 1.25f, fabsf(a + .20f));
    float r1 = lp(3.6f, 8.6f, va) + .9f * fb(a * 1.6f, 2, 5, 3), r2 = lp(10.2f, 13.4f, va), up = ss(r1, r2, r), big = .5f + .5f * pn(wx * .17f + 2, wz * .17f, 7), mt = ridge(wx * .20f + 3, wz * .20f + 1, 9);
    float top = lp(5.0f, 2.5f, va), e = up * top * (.10f + .92f * mt) * (.46f + .74f * big);
    e *= 1 - .62f * expf(-powf((a + .21f) / .26f, 2)); float hill = .16f * ss(2.2f, 5, r) * (.35f + ridge(x * .5f, z * .5f, 5)) * (1 - va), fl = .05f * fb(x * .6f, z * .6f, 4, 5) + .03f * va * ss(5, 9, r);
    AT(h, i, j) = e + hill + fl + .015f; } }
static void erode(int n) {                        // 一滴滴水从山上流下来，带走泥石，冲出沟
  uint32_t s = 7; float cell = 2 * R / (N - 1);
#define RN (s ^= s << 13, s ^= s >> 17, s ^= s << 5, (s & 0xffffff) / 16777216.f)
  for (int k = 0; k < n; k++) { float x = 3 + RN * (N - 8), z = 3 + RN * (N - 8), dx = 0, dz = 0, v = 1, w = 1, c = 0; if (bil(h, x * cell - R, z * cell - R) < .25f) continue;
    for (int t = 0; t < 70; t++) { int i = x, j = z; if (i < 2 || j < 2 || i > N - 4 || j > N - 4) break; float u = x - i, q = z - j, a = AT(h, i, j), b = AT(h, i + 1, j), d = AT(h, i, j + 1), e = AT(h, i + 1, j + 1);
      float gx = (b - a) * (1 - q) + (e - d) * q, gz = (d - a) * (1 - u) + (e - b) * u, y = lp(lp(a, b, u), lp(d, e, u), q); dx = dx * .25f - gx * .75f; dz = dz * .25f - gz * .75f; float l = hypotf(dx, dz); if (l < 1e-9f) break; dx /= l; dz /= l; x += dx; z += dz;
      int i2 = x, j2 = z; if (i2 < 2 || j2 < 2 || i2 > N - 4 || j2 > N - 4) break; float u2 = x - i2, q2 = z - j2, y2 = lp(lp(AT(h, i2, j2), AT(h, i2 + 1, j2), u2), lp(AT(h, i2, j2 + 1), AT(h, i2 + 1, j2 + 1), u2), q2), dh = y2 - y, cap = fmaxf(-dh, .0004f) * v * w * 3.2f, m;
      if (c > cap || dh > 0) { m = dh > 0 ? fminf(dh, c) : (c - cap) * .25f; c -= m; } else { m = -fminf((cap - c) * .30f, -dh); c -= m; }
      AT(h, i, j) += m * (1 - u) * (1 - q); AT(h, i + 1, j) += m * u * (1 - q); AT(h, i, j + 1) += m * (1 - u) * q; AT(h, i + 1, j + 1) += m * u * q;
      v = sqrtf(fmaxf(v * v - dh * 60, .02f)); if (v > 4) v = 4; w *= .975f; } } }
static void slide(int n, float mx) {              // 太陡的地方会塌：比 mx 还陡就往下滑一点，留下碎石坡
  float cell = 2 * R / (N - 1), *d = malloc(sizeof(float) * N * N);
  for (int k = 0; k < n; k++) {
#pragma omp parallel for
    for (int j = 2; j < N - 2; j++) for (int i = 2; i < N - 2; i++) { float y = AT(h, i, j), s = 0, m = mx * (.80f + .9f * h1(i >> 3, j >> 3, 5)) * cell; const int D[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}}; for (int q = 0; q < 4; q++) { float e = AT(h, i + D[q][0], j + D[q][1]) - y; if (e > m) s += e - m; else if (e < -m) s += e + m; } AT(d, i, j) = s * .2f; }
#pragma omp parallel for
    for (int j = 2; j < N - 2; j++) for (int i = 2; i < N - 2; i++) AT(h, i, j) += AT(d, i, j); }
  free(d); }
static void blur(const float *a, float *b, int r) { float *t = malloc(sizeof(float) * N * N);
#define CI(k) ((k) < 0 ? 0 : (k) >= N ? N - 1 : (k))
#pragma omp parallel for
  for (int j = 0; j < N; j++) { double s = 0; for (int k = -r; k <= r; k++) s += AT(a, CI(k), j); for (int i = 0; i < N; i++) { AT(t, i, j) = s / (2 * r + 1); s += AT(a, CI(i + r + 1), j) - AT(a, CI(i - r), j); } }
#pragma omp parallel for
  for (int i = 0; i < N; i++) { double s = 0; for (int k = -r; k <= r; k++) s += AT(t, i, CI(k)); for (int j = 0; j < N; j++) { AT(b, i, j) = s / (2 * r + 1); s += AT(t, i, CI(j + r + 1)) - AT(t, i, CI(j - r)); } } free(t); }
static v3 L;
static float wood(float x, float z, float y, float ny) { return ss(.62f, .76f, ny) * ss(1.05f, .55f, y + .5f * fb(x * 1.1f, z * 1.1f, 6, 4)) * ss(-.10f, .08f, fb(x * 1.6f + 4, z * 1.6f, 2, 5) + .06f) * ss(.0f, .025f, y); }
// 一棵棵小松树：每格一棵，锥形
static float firs(float x, float z, float k, float *tip) { const float c = .021f; int i = floorf(x / c), j = floorf(z / c); float m = 0; for (int b = -1; b < 2; b++) for (int a = -1; a < 2; a++) { uint32_t q = hs(i + a, j + b, 77); if ((q >> 20 & 255) / 255.f > k * 1.15f) continue; float X = (i + a + (q & 255) / 255.f) * c, Z = (j + b + (q >> 8 & 255) / 255.f) * c, t = .020f + .018f * (q >> 24 & 63) / 63.f, d = hypotf(x - X, z - Z), y = t * (1 - d / (t * .34f)); if (y > m) { m = y; *tip = y / t; } } return m; }
static float ground(float x, float z) { return bic(h, x, z); }
static float lakeAt(float x, float z) { float r = hypotf(x, z), a = atan2f(x, -z) + .23f; return ss(.62f, .50f, fabsf(a) + .10f * fb(x, z, 3, 3)) * ss(3.0f, 3.3f, r + .5f * fb(x * .5f, z * .5f, 8, 4)) * ss(7.4f, 7.0f, r + .8f * fb(x * .4f, z * .4f, 5, 4)); }
int main(void) {
  h = malloc(sizeof(float) * N * N); sh = malloc(sizeof(float) * N * N); ao = malloc(sizeof(float) * N * N); lo = malloc(sizeof(float) * N * N); L = nor(V(-.86f, .33f, -.22f));
  land(); erode(1400000); slide(70, 1.12f); erode(1500000); slide(8, 1.5f); blur(h, lo, 1);
#pragma omp parallel for
  for (int k = 0; k < N * N; k++) h[k] = lp(h[k], lo[k], .35f);
  blur(h, lo, 14);
#pragma omp parallel for
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = (i / (N - 1.f) * 2 - 1) * R, z = (j / (N - 1.f) * 2 - 1) * R, a = atan2f(x, -z), q = AT(h, i, j) - AT(lo, i, j) - .10f; if (q > 0) AT(h, i, j) -= q * .85f * fmaxf(ss(.10f, .05f, fabsf(a - 2.688f)), ss(.075f, .035f, fminf(fabsf(a + 2.664f), fabsf(a - 1.251f)))); }      // 有三根石针太尖，削矮
  blur(h, lo, 14); blur(h, ao, 3);
#pragma omp parallel for schedule(dynamic, 16)
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = (i / (N - 1.f) * 2 - 1) * R, z = (j / (N - 1.f) * 2 - 1) * R, y = AT(h, i, j), m = 1; for (float t = .03f; t < 9; t *= 1.045f, t += .008f) { float yy = y + L.y * t; if (yy > 5) break; float X = x + L.x * t, Z = z + L.z * t; if (fabsf(X) > R || fabsf(Z) > R) break; float q = (yy - bil(h, X, Z)) / t * 16; if (q < m) { m = q; if (m < 0) { m = 0; break; } } } AT(sh, i, j) = ss(0, 1, m); }
  const int SX = 2, SY = 2, w = W * SX, hh = H * SY; float *dep = malloc(sizeof(float) * w * hh); for (size_t i = 0; i < (size_t)w * hh; i++) dep[i] = 0;
#pragma omp parallel for schedule(dynamic, 32)
  for (int i = 0; i < w; i++) { float a = ((i + .5f) / w * 2 - 1) * PI, sx = sinf(a), cz = -cosf(a), pe = tanf(E0 * PI / 180), pr = 1; int row = hh;      // 从近到远走一遍，记下每个像素碰到的是多远的山
    for (float r = 1.0f; r < R * 1.0f && row > 0; r += r * .00055f) { float x = sx * r, z = cz * r; if (fabsf(x) > R * .985f || fabsf(z) > R * .985f) break; float y = ground(x, z), tp = 0; if (y < 1.5f && r < 12) { float e = .012f, dx = (bil(h, x + e, z) - bil(h, x - e, z)) / (2 * e), dz = (bil(h, x, z + e) - bil(h, x, z - e)) / (2 * e), wd = wood(x, z, y, 1 / sqrtf(1 + dx * dx + dz * dz)); if (wd > .05f && lakeAt(x, z) < .3f) y += firs(x, z, wd, &tp); }
      if (y < 0) y = 0; float e = (y - EYE) / r; if (e > pe) { float p0 = (E1 - atanf(e) * 180 / PI) / (E1 - E0) * hh; int top = ceilf(p0 - .5f); if (top < 0) top = 0; int from = row; for (; row > top; row--) dep[(size_t)(row - 1) * w + i] = lp(pr, r, from - top > 1 ? (from - row) / (float)(from - top - .999f) : 1); pe = e; } pr = r; } }
  static float *out; out = calloc((size_t)W * H * 4, sizeof(float));
  v3 snL = hex(0xfff1e6), snP = hex(0xffc4bc), snS = hex(0x9a92dc), snD = hex(0x6f6cc0), rkL = hex(0xb48a9e), rkS = hex(0x5a5494), trL = hex(0x6d8f98), trS = hex(0x3a4a80);
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float A = 0; v3 S = V(0, 0, 0);
    for (int q = 0; q < SY; q++) for (int p = 0; p < SX; p++) { int u = i * SX + p, v = j * SY + q; float r = dep[(size_t)v * w + u]; if (r <= 0) continue; float a = ((u + .5f) / w * 2 - 1) * PI, x = sinf(a) * r, z = -cosf(a) * r, el = E1 - (v + .5f) / hh * (E1 - E0), sunk = expf(-powf((a * 180 / PI + 13) / 34, 2));
      float e = fmaxf(.010f, r * .0011f), y = ground(x, z), dx = (ground(x + e, z) - ground(x - e, z)) / (2 * e), dz = (ground(x, z + e) - ground(x, z - e)) / (2 * e), ny0 = 1 / sqrtf(1 + dx * dx + dz * dz), st = ss(.90f, .62f, ny0) * ss(.15f, .5f, y);
      // 岩壁上再刻细一层：竖的裂沟和横的岩层
      { float f = .0045f, k = st * .046f; 
#define DT(X, Z) (ridge((X) * 7.f, (Z) * 7.f, 4) + .5f * ridge((X) * 21.f, (Z) * 21.f, 3))
        float b = DT(x, z); dx += k * (DT(x + f, z) - b) / f; dz += k * (DT(x, z + f) - b) / f; }
      { float f = .006f, k = .0035f; float b = fb(x * 9, z * 9, 1, 3); dx += k * (fb((x + f) * 9, z * 9, 1, 3) - b) / f; dz += k * (fb(x * 9, (z + f) * 9, 1, 3) - b) / f; }
      v3 n = nor(V(-dx, 1, -dz)); float cv = (y - bil(ao, x, z)) * 26, oc = cl(.5f + (y - bil(lo, x, z)) * 3.0f, 0, 1), ndl = dot(n, L), S0 = bil(sh, x, z), lt = S0 * ss(-.08f, .86f, ndl);
      float nz = fb(x * 5, z * 5, y * 5, 4), snow = ss(.36f, .50f, lp(n.y, ny0, .45f) + nz * .16f - cl(cv, -.10f, .30f) * .55f + ss(1.0f, 2.4f, y) * .07f);
      float str = .5f + 1.1f * fb(x * 6.f, y * 16 + 3 * fb(x * 1.8f, z * 1.8f, 2, 3), z * 6.f, 5);
      v3 rs = mix(rkS, hex(0x474278), cl(str, 0, 1) * .6f), rl = mix(rkL, hex(0x8c6a8e), cl(str, 0, 1) * .7f), ssn = mix(snD, snS, cl(oc * .8f + .35f * n.y - .05f, 0, 1)), sl = mix(snP, snL, ss(.25f, .85f, ndl));
      v3 rock = mul(mix(rs, rl, lt), 1 + .55f * fb(x * 14, y * 14, z * 14, 5)), sn = mix(ssn, sl, lt); sn = add(sn, mul(V(.05f, .035f, .06f), (n.y - .7f) * (1 - lt))); v3 c = mix(rock, sn, snow);
      float wd = y < 1.5f && r < 12.5f ? wood(x, z, y, ny0) : 0, tp = 0; if (wd > .05f) { float t = firs(x, z, wd, &tp); if (t > 0) { v3 tr = mix(trS, trL, S0 * (.35f + .5f * tp)); tr = mix(tr, mix(snS, snL, S0), ss(.45f, .95f, tp + .5f * h1((int)floorf(x * 260), (int)floorf(z * 260), 1)) * .62f); c = mix(tr, hex(0xd890b8), .15f + sunk * .55f); } else c = mix(c, snD, .35f * wd); }
      // 空气：越远、越低越溶进天边的颜色
      v3 hz = mix(hex(0xd8a0d0), hex(0xffc2a2), sunk), hzu = mix(hex(0xb48cd2), hex(0xf09cae), sunk); float fd = 1 - expf(-powf(r / 21.f, 1.5f)), fl = expf(-y / .34f) * (1 - expf(-r / 6.5f)); 
      float lk = lakeAt(x, z); if (y < .16f && lk > .02f) { float rp = fb(x * 3, z * 26, 2, 4) + .35f * fb(x * 16, z * 90, 5, 3); float dn = ss(-1.9f, -4.2f, el); v3 wt = mix(mix(hex(0x9c7cc4), hex(0xd98cae), sunk), mix(hex(0x8078cc), hex(0xc07cc0), sunk), dn); wt = mix(wt, mix(hex(0xe0a0cc), hex(0xffb8a0), sunk), ss(.0f, .30f, rp) * .75f); wt = mix(wt, hex(0x6a62b8), ss(.04f, .36f, -rp) * .55f); wt = mix(wt, hex(0xfff0c8), ss(-.12f, .22f, rp) * expf(-powf((a * 180 / PI + 11) / (3.0f + 3.5f * dn), 2)) * .95f); c = mix(c, wt, ss(.35f, .6f, lk)); fl *= .30f; fd *= .5f; }
      c = mix(c, hzu, cl(fd, 0, 1) * .92f); c = mix(c, hz, cl(fl * .60f, 0, 1));
      A += 1; S = add(S, c); (void)el; }
    float *o = out + ((size_t)j * W + i) * 4; if (A > 0) { o[0] = S.x / A; o[1] = S.y / A; o[2] = S.z / A; o[3] = A / (SX * SY); } }
  // 山谷里星星点点的灯
  { uint32_t s = 91; for (int k = 0; k < 900; k++) { float c = (k % 9) / 9.f * 2.2f - 1.35f + (hs(k % 9, 1, 1) & 255) / 700.f, a = c + (RN + RN + RN - 1.5f) * .10f, r = 2.4f + RN * RN * 5.5f, x = sinf(a) * r, z = -cosf(a) * r, y = ground(x, z); if (y > .30f || lakeAt(x, z) > .2f) continue; float e = atanf((fmaxf(y, 0) + .012f - EYE) / r) * 180 / PI; int px = (a / PI + 1) / 2 * W, py = (E1 - e) / (E1 - E0) * H; if (py < 4 || py > H - 5 || px < 4 || px > W - 5) continue; int di = py * 2 * w + px * 2; if (dep[di] < r * .93f) continue; float b = .35f + .65f * RN; v3 cc = mix(hex(0xffb050), hex(0xffe2a8), RN); for (int v = -4; v <= 4; v++) for (int u = -4; u <= 4; u++) { float d = u * u + v * v, g = (expf(-d / .8f) + .22f * expf(-d / 7.f)) * b; float *o = out + ((size_t)(py + v) * W + px + u) * 4; o[0] = lp(o[0], cc.x, cl(g, 0, 1)); o[1] = lp(o[1], cc.y, cl(g, 0, 1)); o[2] = lp(o[2], cc.z, cl(g, 0, 1)); } } }
  uint8_t *b = malloc((size_t)W * H * 4); for (size_t i = 0; i < (size_t)W * H * 4; i++) b[i] = cl(out[i], 0, 1) * 255 + .5f; fwrite(b, 1, (size_t)W * H * 4, stdout); return 0; }
