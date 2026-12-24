// 圣诞那一幕的天空：渐变、星河、卷云、一团团真有体积的积云（在三维里一步步走过去，算每一点挡了多少光）。
// 整圈 360 度，仰角 56～-8。用法见 tools/sky/xmas.sh
#include "noise.h"
#define W 8192
#define H 1540
static const float E1 = 56, E0 = -8, PI = 3.14159265f, SA = -13, SE = 4.0f;
static float *img;
typedef struct { float e; unsigned c; } stop;
static v3 ramp(const stop *s, int n, float x) { if (x <= s[0].e) return hex(s[0].c); for (int i = 1; i < n; i++) if (x < s[i].e) { float t = (x - s[i - 1].e) / (s[i].e - s[i - 1].e); return mix(hex(s[i - 1].c), hex(s[i].c), t); } return hex(s[n - 1].c); }
static const stop BASE[] = {{-8, 0xf7b38f}, {0, 0xffd0a0}, {3, 0xffb58c}, {8, 0xf58ea0}, {15, 0xb878c8}, {24, 0x6a6fd0}, {35, 0x3356b4}, {46, 0x1b3488}, {56, 0x101f60}};
static const stop COOL[] = {{-8, 0xe0a0c4}, {0, 0xf2a6b4}, {5, 0xd98cc0}, {12, 0x8d74cc}, {22, 0x4b62c2}, {35, 0x2648a2}, {46, 0x16307e}, {56, 0x0d1a56}};
static inline float wrap(float a) { return a > 180 ? a - 360 : a < -180 ? a + 360 : a; }
static v3 sky(float a, float e) { e = e < 12 ? e - 2.5f * (12 - e) / 12 : e; if (e < 0) e = 0; float k = expf(-powf(wrap(a - SA) / 40, 2)); return mix(ramp(COOL, 8, e), ramp(BASE, 9, e), k); }
static inline v3 scr(v3 c, v3 l, float k) { return V(1 - (1 - c.x) * (1 - l.x * k), 1 - (1 - c.y) * (1 - l.y * k), 1 - (1 - c.z) * (1 - l.z * k)); }
static uint32_t S;
#define RN (S ^= S << 13, S ^= S >> 17, S ^= S << 5, (S & 0xffffff) / 16777216.f)
// 一朵积云：几层大小不一的球堆成菜花的样子，再用噪声啃出边；先算进一块三维格子，再从格子算光
typedef struct { float az, by, w, h, far; int seed; } cu;
#define GX 384
#define GY 192
#define GZ 128
static void cumulus(cu C) {
  S = C.seed * 7919 + 13; int nb = 0; static float B[9000][4]; float hw = C.w / 2, dz = fmaxf(C.h * .75f, 4), x0 = -hw - C.h * .30f, x1 = hw + C.h * .30f, y0 = -C.h * .10f, y1 = C.h * 1.28f, z0 = -dz, z1 = dz;
  int n0 = 16 + C.w * 1.1f; for (int i = 0; i < n0; i++) { float u = RN * 2 - 1, pf = (1 - powf(fabsf(u), 2.2f)) * (.42f + .58f * powf(sinf(u * 2.7f + C.seed), 2)), v = powf(RN, .75f) * pf; float *b = B[nb++]; b[0] = u * hw; b[1] = v * C.h * .82f; b[2] = (RN * 2 - 1) * dz * .45f; b[3] = C.h * (.12f + .13f * RN) * (1 - .25f * v); }
  int a0 = 0, a1 = nb; const int cnt[2] = {9, 5}; for (int l = 0; l < 2; l++) { for (int i = a0; i < a1; i++) for (int k = 0; k < cnt[l] && nb < 8990; k++) { float t = RN * 2 * PI, p = RN * 2.0f - .45f, R = B[i][3], q = sqrtf(fmaxf(1 - p * p, 0)); if (p > 1) p = 1; float *b = B[nb++]; b[0] = B[i][0] + R * cosf(t) * q * .88f; b[1] = B[i][1] + R * p * .88f; b[2] = B[i][2] + R * sinf(t) * q * .88f; b[3] = R * (.34f + .24f * RN); } a0 = a1; a1 = nb; }
  float *D = malloc(sizeof(float) * GX * GY * GZ), *T = malloc(sizeof(float) * GX * GY * GZ), *O = malloc(sizeof(float) * GX * GY * GZ);
#define G(a, i, j, k) a[((size_t)(k) * GY + (j)) * GX + (i)]
  float cx = (x1 - x0) / (GX - 1), cy = (y1 - y0) / (GY - 1), cz = (z1 - z0) / (GZ - 1); for (size_t i = 0; i < (size_t)GX * GY * GZ; i++) D[i] = -9;
#pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < GZ; k++) { float z = z0 + k * cz; for (int b = 0; b < nb; b++) { float *q = B[b], R = q[3] * 1.35f, d = z - q[2]; if (fabsf(d) > R) continue; int i0 = cl((q[0] - R - x0) / cx, 0, GX - 1), i1 = cl((q[0] + R - x0) / cx + 1, 0, GX - 1), j0 = cl((q[1] - R - y0) / cy, 0, GY - 1), j1 = cl((q[1] + R - y0) / cy + 1, 0, GY - 1);
      for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { float X = x0 + i * cx - q[0], Y = y0 + j * cy - q[1], s = (q[3] - sqrtf(X * X + Y * Y + d * d)) / C.h; if (s > G(D, i, j, k)) G(D, i, j, k) = s; } } }
  float f = 9.f / C.h, sd = C.seed * 3.1f;
#pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < GZ; k++) for (int j = 0; j < GY; j++) for (int i = 0; i < GX; i++) { float s = G(D, i, j, k); if (s < -.06f) { G(D, i, j, k) = 0; continue; } float x = x0 + i * cx, y = y0 + j * cy, z = z0 + k * cz; s += (wf(x * f * .75f + sd, y * f * .75f, z * f * .75f, 3) - .52f) * .085f + fb(x * f * .35f, y * f * .35f + sd, z * f * .35f, 3) * .09f; s -= .10f * ss(.10f, -.06f, y / C.h + .10f * fb(x * f * .3f, 3, z * f * .3f + sd, 3)); G(D, i, j, k) = ss(-.004f, .030f, s); }
  float sx = wrap(SA - C.az), sg = (sx > 0 ? 1 : -1) * fminf(1, fabsf(sx) / 16 + .15f); v3 Lt = nor(V(sg * .86f, .46f, -.40f));      // 光从晚霞那边斜着打过来，朝着人的一面也受一点
  float st = C.h / 34, kd = 30.f / C.h;
#pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < GZ; k++) for (int j = 0; j < GY; j++) for (int i = 0; i < GX; i++) { float t = 0, o = 0; if (G(D, i, j, k) <= 0) { int near = 0; for (int q = 0; q < 6 && !near; q++) { int a = i + (q == 0) - (q == 1), b = j + (q == 2) - (q == 3), c = k + (q == 4) - (q == 5); if (a >= 0 && b >= 0 && c >= 0 && a < GX && b < GY && c < GZ && G(D, a, b, c) > 0) near = 1; } if (!near) { G(T, i, j, k) = 0; G(O, i, j, k) = 0; continue; } }
    for (float d = st * .6f, p = st; d < C.h * 1.1f; d += p, p *= 1.16f) { int a = i + Lt.x * d / cx + .5f, b = j + Lt.y * d / cy + .5f, c = k + Lt.z * d / cz + .5f; if (a < 0 || b < 0 || c < 0 || a >= GX || b >= GY || c >= GZ) break; t += G(D, a, b, c) * p; }
    for (float d = st, p = st; d < C.h * .6f; d += p, p *= 1.4f) { int b = j + d / cy + .5f; if (b < GY) o += G(D, i, b, k) * p; int a = i + d * .7f / cx, a2 = i - d * .7f / cx, c = k - d * .7f / cz; if (a < GX) o += G(D, a, j, k) * p * .5f; if (a2 >= 0) o += G(D, a2, j, k) * p * .5f; if (c >= 0) o += G(D, i, j, c) * p; }
    G(T, i, j, k) = t * kd; G(O, i, j, k) = o * kd; }
  float ppd = W / 360.f; int px0 = floorf((C.az + x0 + 180) * ppd), px1 = ceilf((C.az + x1 + 180) * ppd), py0 = cl((E1 - C.by - y1) / (E1 - E0) * H, 0, H), py1 = cl((E1 - C.by - y0) / (E1 - E0) * H, 0, H);
  v3 dk = hex(0x6a5cb8), db = hex(0xb878b4), am = hex(0xa88ad8), lt = hex(0xffa88c), ht = hex(0xffe9cc);
  float bk = ss(150, 60, fabsf(sx)); lt = mix(hex(0xf6a0b4), lt, bk); ht = mix(hex(0xffdcd8), ht, bk);
#pragma omp parallel for schedule(dynamic, 8)
  for (int py = py0; py < py1; py++) for (int pq = px0; pq < px1; pq++) { float e = E1 - (py + .5f) / H * (E1 - E0), x = (pq + .5f) / ppd - 180 - C.az, y = e - C.by, gx = (x - x0) / cx, gy = (y - y0) / cy; if (gx < 1 || gy < 1 || gx > GX - 2 || gy > GY - 2) continue;
      int i = gx, j = gy; float u = gx - i, v = gy - j, A = 1; v3 c = V(0, 0, 0);
#define TR(a) lp(lp(lp(G(a, i, j, k), G(a, i + 1, j, k), u), lp(G(a, i, j + 1, k), G(a, i + 1, j + 1, k), u), v), lp(lp(G(a, i, j, k + 1), G(a, i + 1, j, k + 1), u), lp(G(a, i, j + 1, k + 1), G(a, i + 1, j + 1, k + 1), u), v), r)
      for (float g = .25f; g < GZ - 2 && A > .02f; g += .5f) { int k = g; float r = g - k, d = TR(D); if (d < .02f) { g += .5f; continue; } float z = z0 + g * cz; 
        if (d < .98f || A > .5f) { float q = wf(x * f * 3.4f + sd, y * f * 3.4f, z * f * 3.4f, 2) - .5f; d = cl(d + q * 1.1f * (1.15f - d) , 0, 1); } if (d <= 0) continue;
        float t = TR(T), o = TR(O), al = 1 - expf(-d * cz * .5f * kd * 3.2f), b1 = .62f * expf(-t * 1.5f) + .28f * expf(-t * .28f) + .10f * expf(-t * .08f), oc = expf(-o * .16f), hy = cl(y / C.h, 0, 1);
        v3 sd_ = mix(mix(db, dk, ss(0, .55f, hy)), am, cl(oc * 1.2f, 0, 1)), q = mix(sd_, lt, ss(.10f, .50f, b1)); q = mix(q, ht, .92f * ss(.44f, 1.0f, b1 * (.72f + .40f * oc))); q = add(q, mul(V(.05f, .04f, .02f), oc)); c = add(c, mul(q, al * A)); A *= 1 - al; }
      float a = 1 - A; if (a < .004f) continue; a = a > .97f ? 1 : a; c = mul(c, 1 / (1 - A)); float rim = A * (1 - A) * 4 * expf(-fabsf(sx) / 45); c = scr(c, hex(0xffe0a8), rim * .5f);
      float az = wrap(C.az + x); v3 bg = sky(az, e); c = mix(c, mix(bg, sky(az, 1.5f), .35f), cl(C.far + .5f * expf(-fmaxf(e - .5f, 0) / 3.2f), 0, 1)); a *= ss(-.06f, .10f, y / C.h + .06f * fb(x * f * .4f, y * f, sd, 3));
      float *o = img + ((size_t)py * W + ((pq % W) + W) % W) * 3; o[0] = lp(o[0], c.x, a); o[1] = lp(o[1], c.y, a); o[2] = lp(o[2], c.z, a); }
  free(D); free(T); free(O); }
int main(void) {
  img = malloc(sizeof(float) * W * H * 3); static float mwv[H][W];
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, e = E1 - (j + .5f) / H * (E1 - E0), ra = a * PI / 180, re = e * PI / 180; v3 d = V(sinf(ra) * cosf(re), sinf(re), -cosf(ra) * cosf(re)), c = sky(a, e);
    float da = wrap(a - SA), dd = sqrtf(da * da * .5f + (e - SE) * (e - SE) * 1.4f); c = scr(c, hex(0xffcf80), expf(-dd / 9) * .55f); c = scr(c, hex(0xfff2c8), expf(-dd / 2.4f) * .85f);
    // 银河：一条斜带，亮的地方是一团团星云，中间有暗的尘埃
    v3 ax = nor(V(.62f, .30f, .72f)); float q = dot(d, ax) - .10f + .05f * fb(d.x * 3, d.y * 3, d.z * 3, 3), up = ss(13, 30, e), b0 = expf(-powf(q / .15f, 2)), b1 = expf(-powf(q / .055f, 2)), m1 = fb(d.x * 5 + 3, d.y * 5, d.z * 5, 7), m2 = fb(d.x * 9, d.y * 9 + 5, d.z * 9, 7), dust = ss(.02f, .22f, m2 + .25f * m1) * expf(-powf((q + .012f) / .07f, 2));
    float mw = up * (b0 * (.34f + .9f * m1) * .55f + b1 * (.42f + 1.0f * m1)) ; mw = fmaxf(mw, 0) * (1 - .72f * dust); mwv[j][i] = mw; c = scr(c, mix(hex(0x7f9cff), hex(0xffc4e4), cl(b1 * .9f + m2, 0, 1)), cl(mw * .62f, 0, .8f)); c = scr(c, hex(0xff8ec0), cl(up * b0 * ss(.16f, .42f, fb(d.x * 7 + 9, d.y * 7, d.z * 7, 6)) * .35f, 0, 1));
    img[((size_t)j * W + i) * 3] = c.x; img[((size_t)j * W + i) * 3 + 1] = c.y; img[((size_t)j * W + i) * 3 + 2] = c.z; }
  // 星星：绝大多数很小，几颗大的带一点光；银河里更密
  S = 4242; for (int n = 0; n < 60000; n++) { float x = RN * W, e = 11 + 45 * powf(RN, .8f), y = (E1 - e) / (E1 - E0) * H; int xi = x, yi = y; if (yi < 8 || yi > H - 8) continue; float mw = mwv[yi][xi], p = RN; if (p > .15f + mw * 1.5f) continue; float m = powf(RN, 13), b = (.14f + .30f * RN + 1.1f * m) * ss(11, 27, e), sg = .55f + .75f * m; int R = 2 + 5 * m; static const unsigned K[5] = {0xffffff, 0xcfe0ff, 0xffe6cc, 0xffd0e6, 0xb8ccff}; v3 k = hex(K[(int)(RN * 4.99f)]);
    for (int v = -R; v <= R; v++) for (int u = -R; u <= R; u++) { float dx = xi + u + .5f - x, dy = yi + v + .5f - y, r2 = dx * dx + dy * dy, g = expf(-r2 / (2 * sg * sg)) * b + (m > .35f ? .16f * b * expf(-r2 / 9) : 0); if (g < .004f) continue; float *o = img + ((size_t)(yi + v) * W + ((xi + u) % W + W) % W) * 3; o[0] = 1 - (1 - o[0]) * (1 - cl(k.x * g, 0, 1)); o[1] = 1 - (1 - o[1]) * (1 - cl(k.y * g, 0, 1)); o[2] = 1 - (1 - o[2]) * (1 - cl(k.z * g, 0, 1)); } }
  // 高空的卷云：铺在头顶一层平面上，近大远小，像被风梳过的羽毛
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, e = E1 - (j + .5f) / H * (E1 - E0); if (e < 4) continue; float ra = a * PI / 180, r = 1 / tanf((e + 3) * PI / 180), x = sinf(ra) * r, z = -cosf(ra) * r;
    float wx = x + .30f * fb(x * .9f, z * .9f, 2, 4), wz = z + .30f * fb(x * .9f, z * .9f, 6, 4), ca = .82f, sa = .57f, u = wx * ca + wz * sa, v = -wx * sa + wz * ca; v += .10f * fb(u * 2.4f, v * 2.4f, 4, 3);
    float pat = ss(-.02f, .30f, fb(x * .55f + 1.7f, z * .55f, 11, 4)), fibre = .5f + .9f * fb(u * 1.1f, v * 8.f, 1, 5) + .55f * fb(u * 3.f, v * 26.f, 3, 4), soft = .5f + .9f * fb(u * 1.6f, v * 2.8f, 8, 5), ci = pat * ss(.34f, .98f, fibre * .62f + soft * .46f);
        float al = cl(ci * .80f * ss(5, 13, e) * (1 - .55f * ss(38, 56, e)), 0, .88f), k = expf(-powf(wrap(a - SA) / 60, 2)); v3 c0 = mix(hex(0xc89ad8), hex(0xffae9e), k), c1 = mix(hex(0x97a0e8), hex(0xd8a8e0), k), c = mix(c0, c1, ss(9, 32, e)); c = mix(c, hex(0xfff0ea), .45f * ss(.45f, .95f, ci) * lp(.5f, 1, k));
    float *o = img + ((size_t)j * W + i) * 3; o[0] = lp(o[0], c.x, al); o[1] = lp(o[1], c.y, al); o[2] = lp(o[2], c.z, al); }
  static const cu L[] = {{-72, 4, 46, 13, .40f, 1}, {-34, 3, 34, 9, .30f, 2}, {16, 3, 26, 8, .30f, 3}, {52, 4, 44, 12, .35f, 4}, {84, 4, 36, 14, .35f, 24}, {-118, 4, 44, 12, .40f, 212}, {120, 4, 44, 13, .40f, 211}, {164, 4, 46, 9, .45f, 213}, {-160, 4, 40, 9, .45f, 214},
    {-56, 3.5f, 36, 21, .10f, 5}, {30, 2.5f, 34, 27, .02f, 8}, {66, 3, 42, 21, .08f, 6}, {-88, 3, 30, 17, .10f, 12}, {-30, 2, 22, 11, .08f, 9}, {7, 1.5f, 18, 6, .10f, 10}, {-15, 1, 16, 3, .20f, 14}, {48, 1.5f, 28, 10, .05f, 11}};
  for (unsigned i = 0; i < sizeof L / sizeof *L; i++) cumulus(L[i]);
  uint8_t *b = malloc((size_t)W * H * 3); S = 99; for (int j = 0; j < H; j++) { float e = E1 - (j + .5f) / H * (E1 - E0); for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, q = .45f * expf(-powf(fmaxf(e, 0) / 3.4f, 2)); v3 z = sky(a, 0); for (int k = 0; k < 3; k++) { float v = lp(img[((size_t)j * W + i) * 3 + k], k == 0 ? z.x : k == 1 ? z.y : z.z, q); b[((size_t)j * W + i) * 3 + k] = cl(cl(v, 0, 1) * 255 + RN, 0, 255); } } }
  fwrite(b, 1, (size_t)W * H * 3, stdout); return 0; }
