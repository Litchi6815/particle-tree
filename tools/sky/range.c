// 最远处的一整圈山：真的地形（噪声造形 → 水流冲刷、陡坡垮塌），山上一棵棵树，按每个场景的光色画成一条全景带，天空的地方透明。
// 横向 -180°～180°（0 是正前方），纵向仰角 28.75～-5。形状和颜色写在 tools/sky/make.py 的 FAR 里：range 清单.txt > 图.rgba
// 种类：alps 雪山；green 圆润的青山；karst 峰林；huang 花岗岩石峰，脚下是云海；ridge 长城那样的山脊
#include "noise.h"
#define W 8192
#define H 768
#define N 2048
#define R 16.5f                     /* 半边长 */
#define AT(a, i, j) a[(size_t)(j) * N + (i)]
enum { ALPS, GREEN, KARST, HUANG, RIDGE };
static const float E0 = -5, E1 = 28.75f, PI = 3.14159265f;
static float *h, *sh, *ao, *lo, EYE = .30f, TOP = 1, FC = -.20f, F0 = .62f, F1 = 1.25f, FT = .5f, SA = -13, SW = 34, FD = 21, FP = 1.5f, LF = .60f, LH = .34f, LD = 6.5f, SN0 = .36f, SN1 = .50f, WK = 1, WTOP = 1.05f, CS = 0, OX, OZ, R0 = 1.0f, NEAR_ = 3.6f, TREE = .024f, GLK = 0, LAMP = 0; static int TYPE = ALPS, SEED = 0, LAKE = 0, OPEN = 0, WALL = 0, CONE = 1, nT = 0; static float MK = 0, MY = .5f, MT = .10f; static v3 mc; static v3 L, snL, snP, snS, snD, rkL, rkS, rk2L, rk2S, trL[8], trS[8], gL, gS, hz0, hz1, hu0, hu1, cdL, cdM, cdS, wa, wb, wc, wd_, wg, sL, sS;
static float bil(const float *a, float x, float z) { float u = cl((x + R) / (2 * R) * (N - 1), 1, N - 3), v = cl((z + R) / (2 * R) * (N - 1), 1, N - 3); int i = u, j = v; u -= i; v -= j; return lp(lp(AT(a, i, j), AT(a, i + 1, j), u), lp(AT(a, i, j + 1), AT(a, i + 1, j + 1), u), v); }
static inline float cub(float a, float b, float c, float d, float t) { return b + .5f * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); }
static float bic(const float *a, float x, float z) { float u = cl((x + R) / (2 * R) * (N - 1), 2, N - 4), v = cl((z + R) / (2 * R) * (N - 1), 2, N - 4); int i = u, j = v; u -= i; v -= j; float q[4]; for (int k = 0; k < 4; k++) q[k] = cub(AT(a, i - 1, j + k - 1), AT(a, i, j + k - 1), AT(a, i + 1, j + k - 1), AT(a, i + 2, j + k - 1), u); return cub(q[0], q[1], q[2], q[3], v); }
static float ridge(float x, float z, int o) { float s = 0, a = .5f, w = 1; for (int i = 0; i < o; i++) { float n = 1 - fabsf(pn(x, z, 3.3f + i)) * 1.55f; n = n > 0 ? n * n : 0; n *= w; w = cl(n * 1.9f, 0, 1); s += n * a; float t = x * 1.63f + z * 1.22f; z = z * 1.63f - x * 1.22f + 4.7f; x = t + 9.1f; a *= .48f; } return s; }
static void land(void) {
#pragma omp parallel for schedule(dynamic, 16)
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) {
    float x = (i / (N - 1.f) * 2 - 1) * R, z = (j / (N - 1.f) * 2 - 1) * R, r = hypotf(x, z), a = atan2f(x, -z), X = x + OX, Z = z + OZ, y = 0; float da = fabsf(a - FC); if (da > PI) da = 2 * PI - da;
    float va = F1 > 0 ? 1 - ss(F0, F1, da) : 0, nr1 = .9f * fb(a * 1.6f + OX, 2, 5, 3) * ss(PI, PI - .5f, fabsf(a));
    if (TYPE == ALPS || TYPE == RIDGE) {
      float wx = X + 1.1f * fb(X * .22f, Z * .22f, 1, 4), wz = Z + 1.1f * fb(X * .22f, Z * .22f, 9, 4), r1 = lp(NEAR_, 8.6f, va) + nr1, r2 = lp(NEAR_ + 6.6f, 13.4f, va), up = ss(r1, r2, r), big = .5f + .5f * pn(wx * .17f + 2, wz * .17f, 7), mt = ridge(wx * .20f + 3, wz * .20f + 1, 9), top = lp(5.0f, 5.0f * FT, va) * TOP;
      y = up * top * (.10f + .92f * mt) * (.46f + .74f * big); if (TYPE == ALPS) y *= 1 - .62f * expf(-powf((a + .21f) / .26f, 2)) * (FC < 9);
      y += .16f * ss(2.2f, 5, r) * (.35f + ridge(X * .5f, Z * .5f, 5)) * (1 - va) + .05f * fb(X * .6f, Z * .6f, 4, 5) + .03f * va * ss(5, 9, r) + .015f;
    } else if (TYPE == GREEN) {      // 一层层圆润的山：近的矮，远的高
      float wx = X + .9f * fb(X * .30f, Z * .30f, 1, 4), wz = Z + .9f * fb(X * .30f, Z * .30f, 9, 4), r1 = lp(NEAR_, NEAR_ + 3.4f, va) + nr1 * .6f, n1 = 1 - fabsf(pn(wx * .34f, wz * .34f, 3.1f)) * 1.7f, n2 = 1 - fabsf(pn(wx * .71f + 4, wz * .71f, 8.2f)) * 1.6f, big = .5f + .62f * pn(X * .15f + 5, Z * .15f, 6), m = fmaxf(0, .62f * n1 + .30f * n2 * cl(n1 + .3f, 0, 1) + .12f * fb(X * 1.4f, Z * 1.4f, 2, 5));
      float lay = .34f * ss(r1, r1 + 1.6f, r) + .66f * ss(r1 + 2.0f, r1 + 8.5f, r); y = 3.2f * TOP * lp(1, FT, va) * lay * (.12f + .95f * m) * cl(big, .25f, 1.15f) + .03f * fb(X * .9f, Z * .9f, 4, 4) + .01f;
    } else if (TYPE == KARST) {      // 峰林：一座座从平地上拔起来，壁陡、顶圆
      y = 0; for (int q = 0; q < 2; q++) { float c = q ? .95f : 1.75f, m = 0; float gx = X + .22f * fb(X * .9f, Z * .9f, 2 + q, 4), gz = Z + .22f * fb(X * .9f, Z * .9f, 7 + q, 4); int ci = floorf(gx / c), cj = floorf(gz / c);
        for (int v = -1; v < 2; v++) for (int u = -1; u < 2; u++) { uint32_t s = hs(ci + u, cj + v, 31 + q); float px = (ci + u + .18f + .64f * (s & 255) / 255.f) * c, pz = (cj + v + .18f + .64f * (s >> 8 & 255) / 255.f) * c, wr = hypotf(px - OX, pz - OZ), wa_ = fabsf(atan2f(px - OX, -(pz - OZ)) - FC), pr = (s >> 16 & 255) / 255.f; if (wa_ > PI) wa_ = 2 * PI - wa_; float op = F1 > 0 ? 1 - ss(F0, F1, wa_) : 0; if (wr < lp(NEAR_, NEAR_ + 4.2f, op) || pr > (q ? .62f : .80f)) continue;
          float rad = c * (.24f + .15f * (s >> 24 & 127) / 127.f), H_ = (q ? 1.0f : 1.75f) * TOP * (.55f + .75f * hs(ci + u, cj + v, 5) / 4294967296.f) * (.75f + .05f * wr) * lp(1, FT, op), as = .8f + .5f * (hs(ci + u, cj + v, 9) & 255) / 255.f, th = (s & 1023) * .006f, dx = gx - px, dz = gz - pz, e = hypotf((dx * cosf(th) + dz * sinf(th)) * as, (dz * cosf(th) - dx * sinf(th)) / as) / rad;
          float t2 = atan2f(dz, dx), sk = 1 + .30f * cosf(t2 - th * 2.1f) + .10f * sinf(3 * t2 + th * 5), e3 = e * sk, sh_ = 1.9f + 1.5f * (hs(ci + u, cj + v, 13) & 255) / 255.f, p = e3 < 1.9f ? H_ * (powf(fmaxf(0, 1 - powf(e3, sh_)), .62f) * .84f + .16f * powf(fmaxf(0, 1 - e3 / 1.9f), 1.5f)) : 0; { float s_ = H_ * .27f, f_ = p / s_ + .6f * pn(px * 3, pz * 3, 2), g_ = floorf(f_); p = lp(p, p + s_ * (ss(.25f, .85f, f_ - g_) - (f_ - g_)), .55f); } if (p > m) m = p; }
        if (m > y) y = m; }
      y *= 1 + .34f * fb(X * 2.2f, Z * 2.2f, 4, 5); y += .02f * fb(X, Z, 4, 4) + .006f;
    } else {      // 花岗岩石峰：一根根竖着劈开，成群
      float wx = X + .7f * fb(X * .35f, Z * .35f, 1, 4), wz = Z + .7f * fb(X * .35f, Z * .35f, 9, 4), r1 = lp(NEAR_, NEAR_ + 3.2f, va) + nr1 * .7f, up = ss(r1, r1 + 1.4f, r) * (.62f + .38f * ss(r1, r1 + 8, r)), m = ridge(wx * .34f, wz * .34f, 4), w1 = wo(wx * 1.15f, 1.3f, wz * 1.15f), w2 = wo(wx * 2.7f + 5, 4.2f, wz * 2.7f), grp = ss(-.10f, .30f, pn(wx * .23f + 1, wz * .23f, 5) + .08f);
      float q = m * .62f + .55f * powf(cl(w1, 0, 1), 1.6f) + .20f * powf(cl(w2, 0, 1), 1.5f); y = up * 3.1f * TOP * lp(1, FT, va) * q * grp; float s = .42f, f = y / s, fl_ = floorf(f); y = lp(y, (fl_ + ss(.30f, .92f, f - fl_)) * s, .72f * ss(.3f, .8f, y)); y += .04f * fb(X * 2, Z * 2, 4, 4); }
    if (OPEN) y -= .055f * (1 - ss(.0f, .11f, y));
    AT(h, i, j) = y; } }
static void erode(int n) {                        // 一滴滴水从山上流下来，带走泥石，冲出沟
  uint32_t s = 7 + SEED * 977; float cell = 2 * R / (N - 1);
#define RN (s ^= s << 13, s ^= s >> 17, s ^= s << 5, (s & 0xffffff) / 16777216.f)
  for (int k = 0; k < n; k++) { float x = 3 + RN * (N - 8), z = 3 + RN * (N - 8), dx = 0, dz = 0, v = 1, w = 1, c = 0; if (bil(h, x * cell - R, z * cell - R) < .25f) continue;
    for (int t = 0; t < 70; t++) { int i = x, j = z; if (i < 2 || j < 2 || i > N - 4 || j > N - 4) break; float u = x - i, q = z - j, a = AT(h, i, j), b = AT(h, i + 1, j), d = AT(h, i, j + 1), e = AT(h, i + 1, j + 1);
      float gx = (b - a) * (1 - q) + (e - d) * q, gz = (d - a) * (1 - u) + (e - b) * u, y = lp(lp(a, b, u), lp(d, e, u), q); dx = dx * .25f - gx * .75f; dz = dz * .25f - gz * .75f; float l = hypotf(dx, dz); if (l < 1e-9f) break; dx /= l; dz /= l; x += dx; z += dz;
      int i2 = x, j2 = z; if (i2 < 2 || j2 < 2 || i2 > N - 4 || j2 > N - 4) break; float u2 = x - i2, q2 = z - j2, y2 = lp(lp(AT(h, i2, j2), AT(h, i2 + 1, j2), u2), lp(AT(h, i2, j2 + 1), AT(h, i2 + 1, j2 + 1), u2), q2), dh = y2 - y, cap = fmaxf(-dh, .0004f) * v * w * 3.2f, m;
      if (c > cap || dh > 0) { m = dh > 0 ? fminf(dh, c) : (c - cap) * .25f; c -= m; } else { m = -fminf((cap - c) * .30f, -dh); c -= m; }
      AT(h, i, j) += m * (1 - u) * (1 - q); AT(h, i + 1, j) += m * u * (1 - q); AT(h, i, j + 1) += m * (1 - u) * q; AT(h, i + 1, j + 1) += m * u * q;
      v = sqrtf(fmaxf(v * v - dh * 60, .02f)); if (v > 4) v = 4; w *= .975f; } } }
static void slide(int n, float mx) {              // 太陡的地方会塌
  float cell = 2 * R / (N - 1), *d = malloc(sizeof(float) * N * N);
  for (int k = 0; k < n; k++) {
#pragma omp parallel for
    for (int j = 2; j < N - 2; j++) for (int i = 2; i < N - 2; i++) { float y = AT(h, i, j), t = 0, m = mx * (.80f + .9f * h1(i >> 3, j >> 3, 5)) * cell; const int D[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}}; for (int q = 0; q < 4; q++) { float e = AT(h, i + D[q][0], j + D[q][1]) - y; if (e > m) t += e - m; else if (e < -m) t += e + m; } AT(d, i, j) = t * .2f; }
#pragma omp parallel for
    for (int j = 2; j < N - 2; j++) for (int i = 2; i < N - 2; i++) AT(h, i, j) += AT(d, i, j); }
  free(d); }
static void blur(const float *a, float *b, int r) { float *t = malloc(sizeof(float) * N * N);
#define CI(k) ((k) < 0 ? 0 : (k) >= N ? N - 1 : (k))
#pragma omp parallel for
  for (int j = 0; j < N; j++) { double t0 = 0; for (int k = -r; k <= r; k++) t0 += AT(a, CI(k), j); for (int i = 0; i < N; i++) { AT(t, i, j) = t0 / (2 * r + 1); t0 += AT(a, CI(i + r + 1), j) - AT(a, CI(i - r), j); } }
#pragma omp parallel for
  for (int i = 0; i < N; i++) { double t0 = 0; for (int k = -r; k <= r; k++) t0 += AT(t, i, CI(k)); for (int j = 0; j < N; j++) { AT(b, i, j) = t0 / (2 * r + 1); t0 += AT(t, i, CI(j + r + 1)) - AT(t, i, CI(j - r)); } } free(t); }
static float wood(float x, float z, float y, float ny) {
  float X = x + OX, Z = z + OZ; if (TYPE == ALPS) return ss(.62f, .76f, ny) * ss(WTOP, WTOP * .52f, y + .5f * fb(X * 1.1f, Z * 1.1f, 6, 4)) * ss(-.10f, .08f, fb(X * 1.6f + 4, Z * 1.6f, 2, 5) + .06f) * ss(.0f, .025f, y) * WK;
  if (TYPE == KARST) return ss(.10f, .30f, ny + .42f * fb(X * 2.6f, Z * 2.6f, y * 1.2f, 4)) * ss(.012f, .04f, y); if (TYPE == HUANG) return ss(.50f, .72f, ny + .30f * fb(X * 4, Z * 4, y * 3, 4)) * ss(-.16f, .10f, fb(X * 2.2f, Z * 2.2f, 2, 4)) * WK;
  if (TYPE == RIDGE) return ss(.50f, .72f, ny + .22f * fb(X * 3, Z * 3, 2, 4)) * ss(-.22f, .02f, fb(X * 1.5f + 4, Z * 1.5f, 2, 5)) * WK; return ss(.45f, .60f, ny + .2f * fb(X * 3, Z * 3, 2, 3)) * ss(.02f, .07f, y) * ss(-.30f, -.08f, fb(X * 1.2f + 4, Z * 1.2f, 2, 5)) * WK; }
// 一棵棵树：CONE 是尖尖的松，不是就是圆圆的树冠。返回多高，*tip 离树尖多近，*id 哪一棵，n 树冠的朝向
static float grove(float x, float z, float k, float *tip, uint32_t *id, v3 *nn) { const float c = CONE ? TREE * .875f : TREE * 1.15f; int i = floorf(x / c), j = floorf(z / c); float m = 0; for (int b = -1; b < 2; b++) for (int a = -1; a < 2; a++) { uint32_t q = hs(i + a, j + b, 77); if ((q >> 20 & 255) / 255.f > k * 1.15f) continue; float X = (i + a + (q & 255) / 255.f) * c, Z = (j + b + (q >> 8 & 255) / 255.f) * c, u = (q >> 24 & 63) / 63.f, dx = x - X, dz = z - Z, d = hypotf(dx, dz), t, y;
      if (CONE) { t = TREE * (.83f + .75f * u); y = t * (1 - d / (t * .34f)); } else { float r = c * (.62f + .36f * u); t = TREE * (.75f + .6f * u); r *= 1 + .34f * pn(x / c * 3.1f, z / c * 3.1f, u * 9); if (d >= r) continue; float e = d / r; y = t * (.45f + .55f * sqrtf(1 - e * e)); }
      if (y > m) { m = y; *tip = y / t; *id = q; if (nn) { float r = CONE ? t * .34f : c * .8f; *nn = nor(V(dx / r, CONE ? .55f : sqrtf(fmaxf(.05f, 1 - (dx * dx + dz * dz) / (r * r))), dz / r)); } } } return m; }
static float ground(float x, float z) { return bic(h, x, z); }
static float lakeAt(float x, float z) { if (!LAKE) return 0; float r = hypotf(x, z), a = atan2f(x, -z) + .23f; return ss(.62f, .50f, fabsf(a) + .10f * fb(x, z, 3, 3)) * ss(3.0f, 3.3f, r + .5f * fb(x * .5f, z * .5f, 8, 4)) * ss(7.4f, 7.0f, r + .8f * fb(x * .4f, z * .4f, 5, 4)); }
static float sea(float x, float z) { if (CS <= 0) return -9; float X = x * .9f + OX, Z = z * .9f, q = wf(X * 1.1f, 2.3f, Z * 1.1f, 4), b = fb(X * .45f, 3, Z * .45f, 4); return CS + .46f * (q - .5f) * (1 + b) + .30f * b; }
// 长城：顺着山脊走的一条线，每隔一段一座敌楼
#define NW 1400
static float wxy[NW][2]; static int nW = 0; static short *wi;
static void wall(void) { enum { M = 72 }; static float best[NW][M]; static signed char from[NW][M]; nW = NW; wi = malloc(sizeof(short) * N * N); for (size_t i = 0; i < (size_t)N * N; i++) wi[i] = -1; const float r0 = NEAR_ + .9f, dr = (7.6f - NEAR_ - .9f) / M;
  for (int k = 0; k < NW; k++) for (int q = 0; q < M; q++) { float a = FC + (k / (NW - 1.f) * 2 - 1) * 2.7f, r = r0 + q * dr, y = bil(lo, sinf(a) * r, -cosf(a) * r), v = y - .035f * r, b = -1e9f; int bi = 0; if (k == 0) { best[k][q] = v; continue; } for (int u = -2; u <= 2; u++) { int p = q + u; if (p < 0 || p >= M) continue; float s = best[k - 1][p] - abs(u) * .035f; if (s > b) { b = s; bi = u; } } best[k][q] = b + v; from[k][q] = bi; }
  int q = 0; for (int p = 1; p < M; p++) if (best[NW - 1][p] > best[NW - 1][q]) q = p;
  for (int k = NW - 1; k >= 0; k--) { float a = FC + (k / (NW - 1.f) * 2 - 1) * 2.7f, r = r0 + q * dr; wxy[k][0] = sinf(a) * r; wxy[k][1] = -cosf(a) * r; q += from[k][q]; }
  for (int k = 0; k < 14; k++) for (int i = 1; i < nW - 1; i++) for (int p = 0; p < 2; p++) wxy[i][p] = (wxy[i - 1][p] + wxy[i][p] * 2 + wxy[i + 1][p]) / 4;
  float cell = 2 * R / (N - 1); for (int k = 0; k < nW - 1; k++) { int ci = (wxy[k][0] + R) / cell, cj = (wxy[k][1] + R) / cell; for (int v = -4; v <= 4; v++) for (int u = -4; u <= 4; u++) { int i = ci + u, j = cj + v; if (i < 0 || j < 0 || i >= N || j >= N) continue; float x = i * cell - R, z = j * cell - R, d = hypotf(x - wxy[k][0], z - wxy[k][1]); short o = AT(wi, i, j); if (o < 0 || d < hypotf(x - wxy[o][0], z - wxy[o][1])) AT(wi, i, j) = k; } } }
static float wallAt(float x, float z, float *side, float *along, int *tower) { if (!WALL) return 0; float cell = 2 * R / (N - 1); int i = (x + R) / cell + .5f, j = (z + R) / cell + .5f; if (i < 0 || j < 0 || i >= N || j >= N) return 0; int k = AT(wi, i, j); if (k < 0) return 0; float bd = 9, bs = 0, bt = 0; int bk = k;
  for (int q = k - 3; q <= k + 3; q++) { if (q < 0 || q >= nW - 1) continue; float ax = wxy[q][0], az = wxy[q][1], dx = wxy[q + 1][0] - ax, dz = wxy[q + 1][1] - az, l2 = dx * dx + dz * dz, t = cl(((x - ax) * dx + (z - az) * dz) / l2, 0, 1), ex = x - ax - dx * t, ez = z - az - dz * t, d = hypotf(ex, ez); if (d < bd) { bd = d; bs = (ex * -dz + ez * dx) > 0 ? 1 : -1; bt = q + t; bk = q; } }
  (void)bk; *side = bs * bd; *along = bt; float tp = roundf(bt / 24.f) * 24.f; if (tp > 2 && tp < nW - 3) { int q = tp; float ax = wxy[q][0], az = wxy[q][1], dx = wxy[q + 1][0] - ax, dz = wxy[q + 1][1] - az, l = hypotf(dx, dz), u = ((x - ax) * dx + (z - az) * dz) / l, v = ((x - ax) * -dz + (z - az) * dx) / l; if (fabsf(u) < .034f && fabsf(v) < .030f) { *tower = 1; return .105f - (fmodf(fabsf(u) + .004f, .012f) < .005f && fabsf(u) < .026f ? .006f : 0); } }
  if (bd < .017f) return .052f + (bd > .012f && fmodf(bt * 5.f, 1.f) < .55f ? .006f : 0); return 0; }
static char *tk(void) { return strtok(NULL, " \n"); } static v3 col(void) { char *t = tk(); return t ? hex(strtoul(t, 0, 16)) : V(0, 0, 0); } static float num(float d) { char *t = tk(); return t ? atof(t) : d; }
static void conf(const char *f) { char l[2000]; FILE *fp = fopen(f, "r"); if (!fp) exit(1); L = V(-.86f, .33f, -.22f);
  while (fgets(l, sizeof l, fp)) { char *k = strtok(l, " \n"); if (!k || *k == '#') continue;
#define IS(s) (!strcmp(k, s))
    if IS("type") { char *t = tk(); TYPE = !strcmp(t, "green") ? GREEN : !strcmp(t, "karst") ? KARST : !strcmp(t, "huang") ? HUANG : !strcmp(t, "ridge") ? RIDGE : ALPS; CONE = TYPE == ALPS || TYPE == HUANG; } else if IS("seed") { SEED = num(0); OX = SEED * 3.7f; OZ = SEED * 5.3f; } else if IS("top") TOP = num(1); else if IS("near") NEAR_ = num(3.6f); else if IS("eye") EYE = num(.3f);
    else if IS("front") { FC = num(-.2f); F0 = num(.62f); F1 = num(1.25f); FT = num(.5f); } else if IS("light") { float x = num(-.86f), y = num(.33f); L = V(x, y, num(-.22f)); } else if IS("sun") { SA = num(-13); SW = num(34); } else if IS("snow") { snL = col(); snP = col(); snS = col(); snD = col(); } else if IS("snowline") { SN0 = num(.36f); SN1 = num(.5f); } else if IS("rock") { rkL = col(); rkS = col(); rk2L = col(); rk2S = col(); }
    else if IS("tree") { trL[nT] = col(); trS[nT] = col(); nT++; } else if IS("cone") CONE = num(1); else if IS("size") TREE = num(.024f); else if IS("grass") { gL = col(); gS = col(); } else if IS("haze") { hz1 = col(); hz0 = col(); hu1 = col(); hu0 = col(); } else if IS("fog") { FD = num(21); FP = num(1.5f); LF = num(.6f); LH = num(.34f); LD = num(6.5f); } else if IS("mist") { MK = num(.7f); MY = num(.5f); MT = num(.1f); mc = col(); } else if IS("wood") { WK = num(1); WTOP = num(1.05f); }
    else if IS("lake") { LAKE = 1; wa = col(); wb = col(); wc = col(); wd_ = col(); wg = col(); GLK = num(.95f); } else if IS("lamp") LAMP = num(900); else if IS("clouds") { CS = num(.5f); cdL = col(); cdM = col(); cdS = col(); } else if IS("open") OPEN = 1; else if IS("wall") { WALL = 1; sL = col(); sS = col(); } else fprintf(stderr, "不认得 %s\n", k); }
  fclose(fp); L = nor(L); }
int main(int argc, char **argv) {
  if (argc < 2) return 1; conf(argv[1]); h = malloc(sizeof(float) * N * N); sh = malloc(sizeof(float) * N * N); ao = malloc(sizeof(float) * N * N); lo = malloc(sizeof(float) * N * N);
  land(); if (TYPE == ALPS) { erode(1400000); slide(70, 1.12f); erode(1500000); slide(8, 1.5f); } else if (TYPE == RIDGE) { erode(1500000); slide(40, 1.05f); erode(900000); slide(6, 1.3f); } else if (TYPE == GREEN) { slide(30, .95f); erode(1200000); slide(24, .9f); } else if (TYPE == HUANG) { erode(500000); }
  blur(h, lo, 1);
#pragma omp parallel for
  for (int k = 0; k < N * N; k++) h[k] = lp(h[k], lo[k], TYPE == HUANG || TYPE == KARST ? .2f : .35f);
  // 太尖的石针削矮：比周围一圈平均高出太多的部分按比例压下去
  if (TYPE != KARST && TYPE != HUANG) { blur(h, lo, 9);
#pragma omp parallel for
    for (int k = 0; k < N * N; k++) { float q = h[k] - lo[k] - .13f; if (q > 0) h[k] -= q * .62f; } }
  if (WALL) { blur(h, lo, 6); wall(); }
  blur(h, lo, 14); blur(h, ao, 3);
#pragma omp parallel for schedule(dynamic, 16)
  for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { float x = (i / (N - 1.f) * 2 - 1) * R, z = (j / (N - 1.f) * 2 - 1) * R, y = AT(h, i, j), m = 1; for (float t = .03f; t < 9; t *= 1.045f, t += .008f) { float yy = y + L.y * t; if (yy > 6) break; float X = x + L.x * t, Z = z + L.z * t; if (fabsf(X) > R || fabsf(Z) > R) break; float q = (yy - bil(h, X, Z)) / t * 16; if (q < m) { m = q; if (m < 0) { m = 0; break; } } } AT(sh, i, j) = ss(0, 1, m); }
  const int SX = 2, SY = 2, w = W * SX, hh = H * SY; float *dep = malloc(sizeof(float) * w * hh); for (size_t i = 0; i < (size_t)w * hh; i++) dep[i] = 0;
#pragma omp parallel for schedule(dynamic, 32)
  for (int i = 0; i < w; i++) { float a = ((i + .5f) / w * 2 - 1) * PI, sx = sinf(a), cz = -cosf(a), pe = tanf(E0 * PI / 180), pr = R0; int row = hh, wet = 0;      // 从近到远走一遍，记下每个像素碰到的是多远的山
    for (float r = R0; r < R && row > 0; r += r * .00055f) { float x = sx * r, z = cz * r; if (fabsf(x) > R * .985f || fabsf(z) > R * .985f) break; float y = ground(x, z), tp = 0; uint32_t id = 0; float g0 = y; if ((TYPE != ALPS || y < WTOP * 1.45f) && r < 13) { float e = .012f, dx = (bil(h, x + e, z) - bil(h, x - e, z)) / (2 * e), dz = (bil(h, x, z + e) - bil(h, x, z - e)) / (2 * e), wd = wood(x, z, y, 1 / sqrtf(1 + dx * dx + dz * dz)); if (wd > .05f && lakeAt(x, z) < .3f) { float sd, al; int tw = 0; float wl = wallAt(x, z, &sd, &al, &tw); y += wl > 0 ? 0 : grove(x, z, wd, &tp, &id, 0); } }
      if (WALL && r < 11) { float sd = 0, al = 0; int tw = 0; float q = wallAt(x, z, &sd, &al, &tw); if (q > 0) y = g0 + q; } if (CS > 0) { float q = sea(x, z); if (q > y) y = q; } if (OPEN && g0 < .004f) { pr = r; wet = 1; continue; }
      if (y < 0) y = 0; float e = (y - EYE) / r; if (e > pe) { float p0 = (E1 - atanf(e) * 180 / PI) / (E1 - E0) * hh; int top = ceilf(p0 - .5f); if (top < 0) top = 0; int from = row; if (wet) { int q = cl((E1 - atanf((0 - EYE) / r) * 180 / PI) / (E1 - E0) * hh, top, hh); if (q < from) row = from = q; } for (; row > top; row--) dep[(size_t)(row - 1) * w + i] = lp(pr, r, from - top > 1 ? (from - row) / (float)(from - top - .999f) : 1); pe = e; } wet = 0; pr = r; } }
  static float *out; out = calloc((size_t)W * H * 4, sizeof(float));
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float A = 0; v3 S = V(0, 0, 0);
    for (int q = 0; q < SY; q++) for (int p = 0; p < SX; p++) { int u = i * SX + p, v = j * SY + q; float r = dep[(size_t)v * w + u]; if (r <= 0) continue; float a = ((u + .5f) / w * 2 - 1) * PI, x = sinf(a) * r, z = -cosf(a) * r, el = E1 - (v + .5f) / hh * (E1 - E0), sunk = expf(-powf((a * 180 / PI - SA) / SW, 2)), yv = EYE + tanf(el * PI / 180) * r;
      float e = fmaxf(.010f, r * .0011f), y = ground(x, z), dx = (ground(x + e, z) - ground(x - e, z)) / (2 * e), dz = (ground(x, z + e) - ground(x, z - e)) / (2 * e), ny0 = 1 / sqrtf(1 + dx * dx + dz * dz), st = ss(.90f, .62f, ny0) * ss(.15f, .5f, y); float X = x + OX, Z = z + OZ; v3 c;
      { float f = .0045f, k = st * (TYPE == KARST ? .022f : TYPE == HUANG ? .060f : .046f);      // 岩壁上再刻细一层：竖的裂沟和横的岩层
#define DT(X, Z) (ridge((X) * 7.f, (Z) * 7.f, 4) + .5f * ridge((X) * 21.f, (Z) * 21.f, 3))
        float b = DT(x, z); dx += k * (DT(x + f, z) - b) / f; dz += k * (DT(x, z + f) - b) / f; }
      { float f = .006f, k = .0035f; float b = fb(x * 9, z * 9, 1, 3); dx += k * (fb((x + f) * 9, z * 9, 1, 3) - b) / f; dz += k * (fb(x * 9, (z + f) * 9, 1, 3) - b) / f; }
      v3 n = nor(V(-dx, 1, -dz)); float cv = (y - bil(ao, x, z)) * 26, oc = cl(.5f + (y - bil(lo, x, z)) * 3.0f, 0, 1), ndl = dot(n, L), S0 = bil(sh, x, z), lt = S0 * ss(-.08f, .86f, ndl), nz = fb(x * 5, z * 5, y * 5, 4), str = TYPE == KARST || TYPE == HUANG ? .5f + 1.0f * fb(X * 9.f, yv * 1.5f, Z * 9.f, 4) : .5f + 1.1f * fb(X * 6.f, y * 16 + 3 * fb(X * 1.8f, Z * 1.8f, 2, 3), Z * 6.f, 5);
      v3 rs = mix(rkS, rk2S, cl(str, 0, 1) * .6f), rl = mix(rkL, rk2L, cl(str, 0, 1) * .7f), rock = mul(mix(rs, rl, lt), 1 + (TYPE == KARST || TYPE == HUANG ? .42f * fb(X * 26, yv * 3.2f, Z * 26, 5) + .16f * fb(X * 6, yv * 24, Z * 6, 4) : .55f * fb(X * 14, y * 14, Z * 14, 5))); if (TYPE == KARST) { float vs = fb(X * 16, yv * 2.2f, Z * 16, 4), stn = ss(.02f, .22f, vs); rock = mix(rock, mul(mix(rk2S, rk2L, lt), .92f), stn * .7f); }
      if (TYPE == ALPS) { float snow = ss(SN0, SN1, lp(n.y, ny0, .45f) + nz * .16f - cl(cv, -.10f, .30f) * .55f + ss(1.0f, 2.4f, y) * .07f); v3 ssn = mix(snD, snS, cl(oc * .8f + .35f * n.y - .05f, 0, 1)), sl = mix(snP, snL, ss(.25f, .85f, ndl)), sn = mix(ssn, sl, lt); sn = add(sn, mul(V(.05f, .035f, .06f), (n.y - .7f) * (1 - lt))); c = mix(rock, sn, snow); }
      else { float gk = ss(.42f, .66f, ny0 + nz * .22f) * (TYPE == HUANG ? .55f : 1); v3 g = mix(mul(gS, .86f + .3f * oc), gL, lt); g = mul(g, 1 + .30f * fb(X * 7, Z * 7, 3, 5)); c = mix(rock, g, gk); }
      float wd = (TYPE != ALPS || y < WTOP * 1.45f) && r < 13.5f ? wood(x, z, y, ny0) : 0, tp = 0, sd = 0, al = 0; int tw = 0; uint32_t id = 0; float wl = WALL && r < 11.2f ? wallAt(x, z, &sd, &al, &tw) : 0;
      if (wl > 0) { float hy = cl((yv - y) / wl, 0, 1.2f); float lit = S0 * (hy > .93f ? 1 : ((a > 0 ? 1 : -1) * L.x > 0 ? .30f : .85f)); c = mix(sS, sL, lit); c = mul(c, .92f + .16f * (fmodf(fabsf(yv) * 160, 1) < .5f) * (hy < .8f)); if (tw && hy > .42f && hy < .66f && fmodf(fabsf(al) * 1.4f + 9, .45f) < .16f) c = mul(sS, .5f); }
      else if (wd > .05f) { v3 cn = V(0, 1, 0); float t = grove(x, z, wd, &tp, &id, &cn); if (t > 0) { int s0 = nT < 2 ? 0 : ((id >> 5 & 255) / 255.f * .42f + .50f + 1.25f * fb(X * .8f, Z * .8f, 5, 4)) * nT * .76f; s0 = s0 < 0 ? 0 : s0 >= nT ? nT - 1 : s0; v3 m = nor(add(mul(n, CONE ? .7f : 1.5f), cn)); float l2 = S0 * ss(-.05f, .75f, dot(m, L)), up = CONE ? .35f + .5f * tp : .30f + .70f * cl(tp * 1.3f - .30f, 0, 1); v3 tr = mix(trS[s0], trL[s0], CONE ? S0 * up : cl(l2 * up * 1.25f, 0, 1)); tr = mul(tr, CONE ? .90f + .22f * (id >> 13 & 127) / 127.f : .95f + .12f * (id >> 13 & 127) / 127.f + .30f * fb(X * 60, Z * 60, yv * 60, 2)); if (!CONE) tr = mul(tr, .74f + .30f * ss(.42f, .95f, tp));
            if (TYPE == ALPS) tr = mix(tr, mix(snS, snL, S0), ss(.45f, .95f, tp + .5f * h1((int)floorf(x * 260), (int)floorf(z * 260), 1)) * .62f); c = TYPE == ALPS ? mix(tr, hz1, .06f + sunk * .12f) : tr; } else if (TYPE == ALPS) c = mix(c, snD, .35f * wd); else c = mul(c, 1 - .35f * wd); }
      if (CS > 0) { float cy = sea(x, z), d = cy - y; if (d > -.10f) { float f = .02f, gx = (sea(x + f, z) - sea(x - f, z)) / (2 * f), gz = (sea(x, z + f) - sea(x, z - f)) / (2 * f); v3 m = nor(V(-gx * .8f, 1, -gz * .8f)); float l2 = ss(-.10f, .85f, dot(m, L)), k = cl(.5f + (cy - CS) * 2.4f, 0, 1); v3 cc = mix(mix(cdS, cdM, k), cdL, l2 * (.35f + .65f * k)); c = mix(c, cc, ss(-.10f, .04f, d)); } }
      // 空气：越远、越低越溶进天边的颜色
      v3 hz = mix(hz0, hz1, sunk), hzu = mix(hu0, hu1, sunk); float fd = 1 - expf(-powf(r / FD, FP)), fl = CS > 0 ? 0 : expf(-fmaxf(y, 0) / LH) * (1 - expf(-r / LD));
      float lk = lakeAt(x, z); if (y < .16f && lk > .02f) { float rp = fb(x * 3, z * 26, 2, 4) + .35f * fb(x * 16, z * 90, 5, 3); float dn = ss(-1.9f, -4.2f, el); v3 wt = mix(wa, wb, dn); wt = mix(wt, wc, ss(.0f, .30f, rp) * .75f); wt = mix(wt, wd_, ss(.04f, .36f, -rp) * .55f); wt = mix(wt, wg, ss(-.12f, .22f, rp) * expf(-powf((a * 180 / PI - SA - 2) / (3.0f + 3.5f * dn), 2)) * GLK); c = mix(c, wt, ss(.35f, .6f, lk)); fl *= .30f; fd *= .5f; }
      if (MK > 0 && yv > 0) { float mm = 0; for (int q = 0; q < 3; q++) { float yc = MY * (.45f + .55f * q) * (1 + .5f * fb(X * .35f, Z * .35f, 3 + q, 3)) + .05f * fb(X * 2.f, Z * 2.f, q, 3), k = ss(-.06f, .30f, fb(X * .55f + 7 * q, Z * .55f, 1 + q, 5)), e2 = (yv - yc) / (MT * (.7f + .6f * q)); mm = fmaxf(mm, k * expf(-e2 * e2) * (.72f + .5f * fb(X * 5, yv * 26, Z * 5, 4))); } c = mix(c, mc, cl(mm * MK * ss(NEAR_ - .5f, NEAR_ + 1.5f, r), 0, .95f)); }
      c = mix(c, hzu, cl(fd, 0, 1) * .92f); c = mix(c, hz, cl(fl * LF, 0, 1)); A += 1; S = add(S, c); }
    float *o = out + ((size_t)j * W + i) * 4; if (A > 0) { o[0] = S.x / A; o[1] = S.y / A; o[2] = S.z / A; o[3] = A / (SX * SY); } }
  // 山谷里星星点点的灯，三五成村
  if (LAMP > 0) { uint32_t s = 91 + SEED; int nv = 22; for (int k = 0; k < LAMP * 3; k++) { int g = hs(k, 3, SEED) % nv; float c = (g + .5f) / nv * 2 * PI - PI + (hs(g, 1, SEED) & 255) / 500.f, u1 = sqrtf(-2 * logf(RN + 1e-4f)) , u2 = RN * 6.2832f, wd_g = .03f + .07f * (hs(g, 4, SEED) & 255) / 255.f, a = c + u1 * cosf(u2) * wd_g, r = 2.6f + (hs(g, 2, SEED) & 255) / 255.f * 3.6f + u1 * sinf(u2) * .45f, x = sinf(a) * r, z = -cosf(a) * r, y = ground(x, z); if (y > .55f || lakeAt(x, z) > .2f) continue; float e = atanf((fmaxf(y, 0) + .012f - EYE) / r) * 180 / PI; int px = (a / PI + 1) / 2 * W, py = (E1 - e) / (E1 - E0) * H; if (py < 4 || py > H - 5 || px < 4 || px > W - 5) continue; float dd = dep[(size_t)(py * 2) * w + px * 2]; if (dd < r * .93f) continue; float b = .35f + .65f * RN; v3 cc = mix(hex(0xffb050), hex(0xffe2a8), RN);
      for (int v = -4; v <= 4; v++) for (int u = -4; u <= 4; u++) { float d = u * u + v * v, g2 = (expf(-d / .8f) + .22f * expf(-d / 7.f)) * b; float *o = out + ((size_t)(py + v) * W + px + u) * 4; o[0] = lp(o[0], cc.x, cl(g2, 0, 1)); o[1] = lp(o[1], cc.y, cl(g2, 0, 1)); o[2] = lp(o[2], cc.z, cl(g2, 0, 1)); } } }
  uint8_t *b = malloc((size_t)W * H * 4); for (size_t i = 0; i < (size_t)W * H * 4; i++) b[i] = cl(out[i], 0, 1) * 255 + .5f; fwrite(b, 1, (size_t)W * H * 4, stdout); return 0; }
