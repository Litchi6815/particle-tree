// 各个场景的天空：渐变、星河、月亮、卷云、彩虹、一团团真有体积的积云（在三维里一步步走过去，算每一点挡了多少光）。
// 整圈 360 度（0 是正前方），仰角 56～-8。颜色和云的位置写在 tools/sky/make.py 里，由它传一份清单进来：ring 清单.txt > 图.raw
#include "noise.h"
#define W 8192
#define H 1540
static const float E1 = 56, E0 = -8, PI = 3.14159265f;
static float *img;
typedef struct { float e; unsigned c; } stop;
typedef struct { float az, by, w, h, far; int seed; } cu; static cu T_[40]; static int nT;
static stop BASE[20], COOL[20]; static int nB, nC, nL; static cu L[80];
static float MWX = .62f, MWY = .30f, MWZ = .72f, MWW = 1;      // 银河那一圈的轴和宽窄
static float SA = 0, SE = 5, SPREAD = 40, GK = .55f, GW = 9, CK = .85f, STARS = 0, SE0 = 11, MW = 0, MOFF = .10f, ME0 = 13, ME1 = 30, CI = 0, HK = .45f, HW = 3.4f, DR = 0, MR = 0, RIM = .5f, BANDS = 0, LK = 1, SOFT = 0, RBK = 0, RBA, RBE, RBR; static int SIDE = 1;
static v3 GLOW, CORE, MAX_, MC0, MC1, MC2, CI0, CI1, CI2, HZ, DC, MC, RC, BC, FIX, dk, db, am, lt0, ht0, lt1, ht1; static int hasHZ = 0;
static v3 ramp(const stop *s, int n, float x) { if (x <= s[0].e) return hex(s[0].c); for (int i = 1; i < n; i++) if (x < s[i].e) { float t = (x - s[i - 1].e) / (s[i].e - s[i - 1].e); return mix(hex(s[i - 1].c), hex(s[i].c), t); } return hex(s[n - 1].c); }
static inline float wrap(float a) { return a > 180 ? a - 360 : a < -180 ? a + 360 : a; }
static v3 sky(float a, float e) { e = e < 12 ? e - 2.5f * (12 - e) / 12 : e; if (e < 0) e = 0; float k = expf(-powf(wrap(a - SA) / SPREAD, 2)); return mix(ramp(COOL, nC, e), ramp(BASE, nB, e), k); }
static inline v3 scr(v3 c, v3 l, float k) { return V(1 - (1 - c.x) * (1 - l.x * k), 1 - (1 - c.y) * (1 - l.y * k), 1 - (1 - c.z) * (1 - l.z * k)); }
static uint32_t S;
#define RN (S ^= S << 13, S ^= S >> 17, S ^= S << 5, (S & 0xffffff) / 16777216.f)
#define PX(i, j) (img + ((size_t)(j) * W + (((i) % W) + W) % W) * 3)
// 一朵积云：几层大小不一的球堆成菜花的样子，再用噪声啃出边；先算进一块三维格子，再从格子算光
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
  for (int k = 0; k < GZ; k++) for (int j = 0; j < GY; j++) for (int i = 0; i < GX; i++) { float s = G(D, i, j, k); if (s < -.06f) { G(D, i, j, k) = 0; continue; } float x = x0 + i * cx, y = y0 + j * cy, z = z0 + k * cz; s += (wf(x * f * .75f + sd, y * f * .75f, z * f * .75f, 3) - .52f) * .085f + fb(x * f * .35f, y * f * .35f + sd, z * f * .35f, 3) * .09f; s -= .10f * ss(.10f, -.06f, y / C.h + .10f * fb(x * f * .3f, 3, z * f * .3f + sd, 3)); G(D, i, j, k) = ss(-.004f, .030f + .05f * SOFT, s); }
  float sx = wrap(SA - C.az), sg = (sx > 0 ? 1 : -1) * fminf(1, fabsf(sx) / 16 + .15f); v3 Lt = SIDE ? nor(V(sg * .86f, .46f, -.40f)) : nor(FIX);      // 太阳低：光从那边斜着打过来；太阳高：按给的方向
  float st = C.h / 34, kd = 30.f / C.h;
#pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < GZ; k++) for (int j = 0; j < GY; j++) for (int i = 0; i < GX; i++) { float t = 0, o = 0; if (G(D, i, j, k) <= 0) { int near = 0; for (int q = 0; q < 6 && !near; q++) { int a = i + (q == 0) - (q == 1), b = j + (q == 2) - (q == 3), c = k + (q == 4) - (q == 5); if (a >= 0 && b >= 0 && c >= 0 && a < GX && b < GY && c < GZ && G(D, a, b, c) > 0) near = 1; } if (!near) { G(T, i, j, k) = 0; G(O, i, j, k) = 0; continue; } }
    for (float d = st * .6f, p = st; d < C.h * 1.1f; d += p, p *= 1.16f) { int a = i + Lt.x * d / cx + .5f, b = j + Lt.y * d / cy + .5f, c = k + Lt.z * d / cz + .5f; if (a < 0 || b < 0 || c < 0 || a >= GX || b >= GY || c >= GZ) break; t += G(D, a, b, c) * p; }
    for (float d = st, p = st; d < C.h * .6f; d += p, p *= 1.4f) { int b = j + d / cy + .5f; if (b < GY) o += G(D, i, b, k) * p; int a = i + d * .7f / cx, a2 = i - d * .7f / cx, c = k - d * .7f / cz; if (a < GX) o += G(D, a, j, k) * p * .5f; if (a2 >= 0) o += G(D, a2, j, k) * p * .5f; if (c >= 0) o += G(D, i, j, c) * p; }
    G(T, i, j, k) = t * kd; G(O, i, j, k) = o * kd; }
  float ppd = W / 360.f; int px0 = floorf((C.az + x0 + 180) * ppd), px1 = ceilf((C.az + x1 + 180) * ppd), py0 = cl((E1 - C.by - y1) / (E1 - E0) * H, 0, H), py1 = cl((E1 - C.by - y0) / (E1 - E0) * H, 0, H);
  float bk = SIDE ? ss(150, 60, fabsf(sx)) : 1; v3 lt = mix(lt1, lt0, bk), ht = mix(ht1, ht0, bk);
#pragma omp parallel for schedule(dynamic, 8)
  for (int py = py0; py < py1; py++) for (int pq = px0; pq < px1; pq++) { float e = E1 - (py + .5f) / H * (E1 - E0), x = (pq + .5f) / ppd - 180 - C.az, y = e - C.by, gx = (x - x0) / cx, gy = (y - y0) / cy; if (gx < 1 || gy < 1 || gx > GX - 2 || gy > GY - 2) continue;
      int i = gx, j = gy; float u = gx - i, v = gy - j, A = 1; v3 c = V(0, 0, 0);
#define TR(a) lp(lp(lp(G(a, i, j, k), G(a, i + 1, j, k), u), lp(G(a, i, j + 1, k), G(a, i + 1, j + 1, k), u), v), lp(lp(G(a, i, j, k + 1), G(a, i + 1, j, k + 1), u), lp(G(a, i, j + 1, k + 1), G(a, i + 1, j + 1, k + 1), u), v), r)
      for (float g = .25f; g < GZ - 2 && A > .02f; g += .5f) { int k = g; float r = g - k, d = TR(D); if (d < .02f) { g += .5f; continue; } float z = z0 + g * cz;
        if (d < .98f || A > .5f) { float q = wf(x * f * 3.4f + sd, y * f * 3.4f, z * f * 3.4f, 2) - .5f; d = cl(d + q * 1.1f * (1.15f - d) , 0, 1); } if (d <= 0) continue;
        float t = TR(T), o = TR(O), al = 1 - expf(-d * cz * .5f * kd * 3.2f), b1 = .62f * expf(-t * 1.5f) + .28f * expf(-t * .28f) + .10f * expf(-t * .08f), oc = expf(-o * .16f), hy = cl(y / C.h, 0, 1);
        v3 sd_ = mix(mix(db, dk, ss(0, .55f, hy)), am, cl(oc * 1.2f, 0, 1)), q = mix(sd_, lt, LK * ss(.10f, .50f, b1)); q = mix(q, ht, LK * .92f * ss(.44f, 1.0f, b1 * (.72f + .40f * oc))); q = add(q, mul(V(.05f, .04f, .02f), oc)); c = add(c, mul(q, al * A)); A *= 1 - al; }
      float a = 1 - A; if (a < .004f) continue; a = a > .97f ? 1 : a; c = mul(c, 1 / (1 - A)); float rim = A * (1 - A) * 4 * (SIDE ? expf(-fabsf(sx) / 45) : .35f); c = scr(c, RC, rim * RIM);
      float az = wrap(C.az + x); v3 bg = sky(az, e); c = mix(c, mix(bg, sky(az, 1.5f), .35f), cl(C.far + .5f * expf(-fmaxf(e - .5f, 0) / 3.2f), 0, 1)); a *= ss(-.06f, .10f, y / C.h + .06f * fb(x * f * .4f, y * f, sd, 3)) * (1 - .35f * SOFT);
      float *o = PX(pq, py); o[0] = lp(o[0], c.x, a); o[1] = lp(o[1], c.y, a); o[2] = lp(o[2], c.z, a); }
  free(D); free(T); free(O); }
// 薄薄一层的横云：顺着风拉长的絮，朝光的上沿亮
static float stf(float a, float e, cu C) { float s = C.seed * 5.7f, u = (a - C.az) / (C.w * .5f), v = (e - C.by) / (C.h * .5f); if (fabsf(u) > 1.05f) return 0; v -= .35f * sinf(u * 2.2f + s) ; float k = 9.f / C.h, x = a * .055f * k, y = e * .30f * k, q = .55f * fb(x * .8f + s, y * .7f, s, 3); float n = fb(x + q, y + q * .8f, s + 3, 6) + .35f * fb(x * 3.2f, y * 2.6f, s, 4), f = (1 - u * u) * expf(-v * v * 1.6f); return ss(.02f, .52f, f * .62f + n * .95f - .22f) * ss(1.0f, .7f, fabsf(u)); }
static void stratus(cu C) {
  float ppd = W / 360.f; int x0 = floorf((C.az - C.w * .55f + 180) * ppd), x1 = ceilf((C.az + C.w * .55f + 180) * ppd), y0 = cl((E1 - C.by - C.h * 1.3f) / (E1 - E0) * H, 0, H), y1 = cl((E1 - C.by + C.h * 1.3f) / (E1 - E0) * H, 0, H);
#pragma omp parallel for schedule(dynamic, 4)
  for (int j = y0; j < y1; j++) for (int i = x0; i < x1; i++) { float a = (i + .5f) / ppd - 180, e = E1 - (j + .5f) / H * (E1 - E0), d = stf(a, e, C); if (d < .004f) continue; float sx = wrap(SA - a), near = SIDE ? expf(-powf(sx / 42, 2)) : .6f, dx = SIDE ? cl(sx / 10, -1, 1) * .5f : -.4f * (FIX.x < 0 ? 1 : -1), o = stf(a + dx * C.h * .11f, e + (SIDE && SE < e - 2 ? -.6f : 1) * C.h * .075f, C), o2 = stf(a, e + C.h * .16f, C), lit = cl(.42f + (d - o) * 1.7f + (d - o2) * .55f, 0, 1);
    v3 l = mix(lt1, lt0, near), h = mix(ht1, ht0, near), c = mix(mix(db, dk, .45f), am, .55f * (1 - d)); c = mix(c, l, LK * ss(.30f, .72f, lit)); c = mix(c, h, LK * ss(.66f, 1.0f, lit) * (.35f + .65f * near)); c = scr(c, RC, d * (1 - d) * 3.4f * RIM * near); c = mix(c, sky(a, e), C.far * .5f); float al = d * (1 - C.far) * (.55f + .45f * d); float *p = PX(i, j); p[0] = lp(p[0], c.x, al); p[1] = lp(p[1], c.y, al); p[2] = lp(p[2], c.z, al); } }
static v3 col(void) { char *t = strtok(NULL, " \n"); return t ? hex(strtoul(t, 0, 16)) : V(0, 0, 0); }
static float num(float d) { char *t = strtok(NULL, " \n"); return t ? atof(t) : d; }
static int stops(stop *s) { int n = 0; char *t; while ((t = strtok(NULL, " \n")) && n < 20) { char *q = strchr(t, ':'); s[n].e = atof(t); s[n++].c = strtoul(q + 1, 0, 16); } return n; }
static void conf(const char *f) { char l[2000]; FILE *fp = fopen(f, "r"); if (!fp) { fprintf(stderr, "没有清单 %s\n", f); exit(1); } GLOW = hex(0xffcf80); CORE = hex(0xfff2c8); RC = hex(0xffe0a8); MC0 = hex(0x7f9cff); MC1 = hex(0xffc4e4); MC2 = hex(0xff8ec0); FIX = V(-.5f, .75f, -.42f);
  while (fgets(l, sizeof l, fp)) { char *k = strtok(l, " \n"); if (!k || *k == '#') continue;
#define IS(s) (!strcmp(k, s))
    if IS("base") nB = stops(BASE); else if IS("cool") nC = stops(COOL); else if IS("sun") { SA = num(0); SE = num(5); SPREAD = num(40); } else if IS("glow") { GLOW = col(); GK = num(.55f); GW = num(9); CORE = col(); CK = num(.85f); }
    else if IS("disc") { DR = num(4); DC = col(); } else if IS("moon") { MR = num(4); MC = col(); } else if IS("stars") { STARS = num(1); SE0 = num(11); } else if IS("mw") { MW = num(1); MOFF = num(.10f); ME0 = num(13); ME1 = num(30); } else if IS("mwax") { MWX = num(.62f); MWY = num(.30f); MWZ = num(.72f); MWW = num(1); } else if IS("mwcol") { MC0 = col(); MC1 = col(); MC2 = col(); }
    else if IS("cirrus") { CI = num(.8f); CI0 = col(); CI1 = col(); CI2 = col(); } else if IS("pal") { dk = col(); db = col(); am = col(); lt0 = col(); ht0 = col(); lt1 = lt0; ht1 = ht0; } else if IS("back") { lt1 = col(); ht1 = col(); } else if IS("rim") { RC = col(); RIM = num(.5f); }
    else if IS("light") { SIDE = 0; float x = num(-.5f), y = num(.75f); FIX = V(x, y, num(-.42f)); } else if IS("lk") LK = num(1); else if IS("soft") SOFT = num(1); else if IS("haze") { HZ = col(); hasHZ = 1; HK = num(.45f); HW = num(3.4f); } else if IS("bands") { BANDS = num(.5f); BC = col(); } else if IS("rainbow") { RBK = num(.3f); RBA = num(0); RBE = num(-8); RBR = num(40); }
    else if IS("st") { cu c; c.az = num(0); c.by = num(12); c.w = num(30); c.h = num(5); c.far = num(.2f); c.seed = num(1); if (nT < 40) T_[nT++] = c; } else if IS("cu") { cu c; c.az = num(0); c.by = num(3); c.w = num(30); c.h = num(9); c.far = num(.2f); c.seed = num(1); if (nL < 80) L[nL++] = c; } else fprintf(stderr, "不认得 %s\n", k); }
  fclose(fp); }
int main(int argc, char **argv) {
  if (argc < 2) return 1; conf(argv[1]); img = malloc(sizeof(float) * W * H * 3); static float mwv[H][W];
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, e = E1 - (j + .5f) / H * (E1 - E0), ra = a * PI / 180, re = e * PI / 180; v3 d = V(sinf(ra) * cosf(re), sinf(re), -cosf(ra) * cosf(re)), c = sky(a, e);
    float da = wrap(a - SA), dd = sqrtf(da * da * (MR > 0 ? .95f : .5f) + (e - SE) * (e - SE) * (MR > 0 ? 1 : 1.4f)); if (GK > 0) c = scr(c, GLOW, expf(-dd / GW) * GK); if (CK > 0) c = scr(c, CORE, expf(-dd / (GW * .27f)) * CK);
    // 银河：一条斜带，亮的地方是一团团星云，中间有暗的尘埃
    mwv[j][i] = 0; if (MW > 0) { v3 ax = nor(V(MWX, MWY, MWZ)); float q = dot(d, ax) - MOFF + .05f * fb(d.x * 3, d.y * 3, d.z * 3, 3), up = ss(ME0, ME1, e), b0 = expf(-powf(q / (.15f * MWW), 2)), b1 = expf(-powf(q / (.055f * MWW), 2)), m1 = fb(d.x * 5 + 3, d.y * 5, d.z * 5, 7), m2 = fb(d.x * 9, d.y * 9 + 5, d.z * 9, 7), dust = ss(MWW > 1 ? -.06f : .02f, MWW > 1 ? .46f : .22f, m2 + .25f * m1 + (MWW > 1 ? .55f * fb(d.x * 24, d.y * 24 + 3, d.z * 24, 6) : 0)) * expf(-powf((q + .012f * MWW) / (.07f * MWW), 2));
      float mw = up * (b0 * (.34f + .9f * m1) * .55f + b1 * (.42f + 1.0f * m1)) ; mw = fmaxf(mw, 0) * (1 - .72f * dust); mwv[j][i] = mw * fminf(MW, 1.4f); c = scr(c, mix(MC0, MC1, cl(b1 * .9f + m2, 0, 1)), cl(mw * .62f * MW, 0, .92f)); c = scr(c, MC2, cl(up * b0 * ss(.16f, .42f, fb(d.x * 7 + 9, d.y * 7, d.z * 7, 6)) * .35f * MW, 0, 1)); }
    float *o = PX(i, j); o[0] = c.x; o[1] = c.y; o[2] = c.z; }
  // 星星：绝大多数很小，几颗大的带一点光；银河里更密
  if (STARS > 0) { S = 4242; for (int n = 0; n < 60000; n++) { float x = RN * W, e = SE0 + (56 - SE0) * powf(RN, .8f), y = (E1 - e) / (E1 - E0) * H; int xi = x, yi = y; if (yi < 8 || yi > H - 8) continue; float mw = mwv[yi][xi], p = RN; if (p > (.15f + mw * 1.5f) * STARS) continue; float m = powf(RN, 13), b = (.14f + .30f * RN + 1.1f * m) * ss(SE0, SE0 + 16, e) * fminf(1.25f, .6f + STARS * .4f), sg = .55f + .75f * m; int R = 2 + 5 * m; static const unsigned K[5] = {0xffffff, 0xcfe0ff, 0xffe6cc, 0xffd0e6, 0xb8ccff}; v3 k = hex(K[(int)(RN * 4.99f)]);
    if (MR > 0) { float da = wrap((float)xi / W * 360 - 180 - SA), dd = hypotf(da, e - SE); b *= ss(MR * 1.1f, MR * 3.4f, dd); }
    for (int v = -R; v <= R; v++) for (int u = -R; u <= R; u++) { float dx = xi + u + .5f - x, dy = yi + v + .5f - y, r2 = dx * dx + dy * dy, g = expf(-r2 / (2 * sg * sg)) * b + (m > .35f ? .16f * b * expf(-r2 / 9) : 0); if (g < .004f) continue; float *o = PX(xi + u, yi + v); o[0] = 1 - (1 - o[0]) * (1 - cl(k.x * g, 0, 1)); o[1] = 1 - (1 - o[1]) * (1 - cl(k.y * g, 0, 1)); o[2] = 1 - (1 - o[2]) * (1 - cl(k.z * g, 0, 1)); } } }
  // 月亮：盘面上有淡淡的月海；太阳：一个干净的圆
  if (MR > 0 || DR > 0) { float R = MR > 0 ? MR : DR; v3 c0 = MR > 0 ? MC : DC;
#pragma omp parallel for schedule(dynamic, 8)
    for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, e = E1 - (j + .5f) / H * (E1 - E0), x = wrap(a - SA) / R, y = (e - SE) / R, r = hypotf(x, y); if (r > 1.1f) continue; v3 c = c0;
      if (MR > 0) { float z = sqrtf(fmaxf(0, 1 - r * r)), m = fb(x * 1.25f + 3.1f, y * 1.25f + 1.7f, z * 1.25f + 5, 5), m2 = fb(x * 6 + 1, y * 6, z * 6 + 2, 4), sea = ss(-.02f, .20f, m) * ss(1.0f, .72f, r); c = mix(c, V(c.x * .80f, c.y * .80f, c.z * .90f), .62f * sea + .35f * cl(m2, 0, 1)); c = mix(c, V(1, 1, .98f), .10f * ss(.0f, .35f, -m) + .25f * ss(.80f, 1.0f, r) * (.5f + .5f * x)); c = mul(c, .95f + .05f * z); }
      float *o = PX(i, j), k = ss(1 + .10f / R, 1 - .06f / R, r); o[0] = lp(o[0], c.x, k); o[1] = lp(o[1], c.y, k); o[2] = lp(o[2], c.z, k); } }
  // 高空的卷云：铺在头顶一层平面上，近大远小，像被风梳过的羽毛
  if (CI > 0)
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, e = E1 - (j + .5f) / H * (E1 - E0); if (e < 4) continue; float ra = a * PI / 180, r = 1 / tanf((e + 3) * PI / 180), x = sinf(ra) * r + SA * .013f, z = -cosf(ra) * r + CI * 2;
    float wx = x + .30f * fb(x * .9f, z * .9f, 2, 4), wz = z + .30f * fb(x * .9f, z * .9f, 6, 4), ca = .82f, sa = .57f, u = wx * ca + wz * sa, v = -wx * sa + wz * ca; v += .10f * fb(u * 2.4f, v * 2.4f, 4, 3);
    float pat = ss(-.02f, .30f, fb(x * .55f + 1.7f, z * .55f, 11, 4)), fibre = .5f + .9f * fb(u * 1.1f, v * 8.f, 1, 5) + .55f * fb(u * 3.f, v * 26.f, 3, 4), soft = .5f + .9f * fb(u * 1.6f, v * 2.8f, 8, 5), ci = pat * ss(.34f, .98f, fibre * .62f + soft * .46f);
    float al = cl(ci * CI * ss(5, 13, e) * (1 - .55f * ss(38, 56, e)), 0, .88f), k = SIDE ? expf(-powf(wrap(a - SA) / 60, 2)) : .8f; v3 c = mix(CI0, CI1, ss(9, 32, e)); c = mix(mix(c, sky(a, e), .30f * (1 - k)), CI2, .45f * ss(.45f, .95f, ci) * lp(.5f, 1, k));
    float *o = PX(i, j); o[0] = lp(o[0], c.x, al); o[1] = lp(o[1], c.y, al); o[2] = lp(o[2], c.z, al); }
  for (int i = 0; i < nT; i++) stratus(T_[i]);
  for (int i = 0; i < nL; i++) cumulus(L[i]);
  // 彩虹：外红里紫，下面虚一点；外侧再淡淡一道
  if (RBK > 0)
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, e = E1 - (j + .5f) / H * (E1 - E0), r = hypotf(wrap(a - RBA), e - RBE); for (int q = 0; q < 2; q++) { float t = q ? (RBR * 1.24f + 1.9f - r) / 3.8f : (r - RBR + 1.6f) / 3.2f; if (t < -.2f || t > 1.2f) continue; float w = expf(-powf((t - .5f) / .36f, 4)) * RBK * (q ? .28f : 1) * ss(-3, 9, e) * (.75f + .5f * fb(a * .05f, e * .05f, 3, 3)); v3 c = V(cl(1.4f * ss(.42f, .78f, t) + .75f * ss(.16f, 0, t), 0, 1), cl(1.25f * ss(.18f, .42f, t) * ss(.98f, .66f, t), 0, 1), cl(1.3f * ss(.56f, .24f, t), 0, 1)); float *o = PX(i, j); o[0] = 1 - (1 - o[0]) * (1 - c.x * w); o[1] = 1 - (1 - o[1]) * (1 - c.y * w); o[2] = 1 - (1 - o[2]) * (1 - c.z * w); o[0] = lp(o[0], c.x, w * .45f); o[1] = lp(o[1], c.y, w * .45f); o[2] = lp(o[2], c.z, w * .45f); } }
  // 贴着天边的几缕横云
  if (BANDS > 0)
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = 0; j < H; j++) for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 2 * PI, e = E1 - (j + .5f) / H * (E1 - E0); if (e > 16) continue; float x = cosf(a) * 2.2f, z = sinf(a) * 2.2f, m = ss(.02f, .26f, fb(x, e * 1.15f + .3f * fb(x * 3, z * 3, 1, 3), z, 5)) * expf(-powf((e - 5) / 3.4f, 2)) * BANDS; float *o = PX(i, j); o[0] = lp(o[0], BC.x, m); o[1] = lp(o[1], BC.y, m); o[2] = lp(o[2], BC.z, m); }
  uint8_t *b = malloc((size_t)W * H * 3); S = 99; for (int j = 0; j < H; j++) { float e = E1 - (j + .5f) / H * (E1 - E0); for (int i = 0; i < W; i++) { float a = (i + .5f) / W * 360 - 180, q = HK * expf(-powf(fmaxf(e, 0) / HW, 2)); v3 z = hasHZ ? mix(sky(a, 0), HZ, .6f) : sky(a, 0); for (int k = 0; k < 3; k++) { float v = lp(img[((size_t)j * W + i) * 3 + k], k == 0 ? z.x : k == 1 ? z.y : z.z, q); b[((size_t)j * W + i) * 3 + k] = cl(cl(v, 0, 1) * 255 + RN, 0, 255); } } }
  fwrite(b, 1, (size_t)W * H * 3, stdout); return 0; }
