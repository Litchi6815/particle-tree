// 远处一整圈的城市：街区、裙楼、塔楼、屋顶上的机房都是一条条光线实打实算出来的，晨雾沉在街上，高楼从雾里露出来。
// 横向 -180°～180°（0 是正前方），纵向仰角 28.75～-5，和 range.c 同一种格式。雾越浓越透明，直接透出后面画好的天空。
// 指令：eye 高  sun 方位 仰角  lit up dn 三个颜色  fog 浓度 雾高  calm 方位 半宽（这一段楼矮一点）  tall 方位 半宽 距离 高（一片高楼）  walls 颜色…  roofs 颜色…  glass 上 下  lamp 颜色 几成  seed n
#pragma GCC diagnostic ignored "-Wunused-result"
#include "noise.h"
#define W 8192
#define H 768
#define C 36.f
static const float E0 = -5, E1 = 28.75f, PI = 3.14159265f; static float EYE = 62, SAZ = 20, SEL = 12, FD = 1 / 2300.f, FH = 70, LK = .10f, CA = 0, CW = 0, ROT = .37f; static v3 LIT, UP, DN, GT, GB, LC, WL[16], RF[8], SUN; static int nW, nR, SEED = 1; static struct { float x, z, r, h; } T[24]; static int nT;
typedef struct { float x0, x1, z0, z1, y0, y1; int kind; } bx;      // kind 0 墙 1 玻璃 2 机房
static float field(float x, float z) { float m = 0; for (int i = 0; i < nT; i++) { float d = hypotf(x - T[i].x, z - T[i].z) / T[i].r; if (d < 1.6f) m = fmaxf(m, T[i].h * expf(-d * d * 1.6f)); } return m; }
// 一格里有几个盒子；返回个数。*id 用来挑颜色。沿街的格子是空的
static int lot(int i, int j, bx *b, uint32_t *id) {
  uint32_t s = hs(i, j, 11 + SEED); *id = s; int a = ((i % 7) + 7) % 7, c = ((j % 6) + 6) % 6; if (a == 0 || c == 0) return 0; float x = i * C, z = j * C, cx = x + C / 2, cz = z + C / 2, r = hypotf(cx, cz); if (r < 240) return 0;
  float u = h1(i, j, 2 + SEED), v = h1(i, j, 3), w = h1(i, j, 5), dn = fb(cx * .0016f, 1.7f, cz * .0016f, 3), f = field(cx, cz); if (dn > .30f && f < 20) return 0;      // 公园
  float az = atan2f(cx, -cz) * 180 / PI, lo = CW > 0 ? 1 - .55f * expf(-(az - CA) * (az - CA) / (CW * CW)) : 1; float base = (12 + 16 * u * u + 26 * ss(-.05f, .35f, -dn) * v) * lo, h = base; int n = 0;
  float hi = f * (.35f + .75f * u) + (v > .90f ? (60 + 70 * u) * lo : 0); if (r < 1250) hi *= ss(950, 1250, r); float g = 2.2f + 2.0f * w; bx q = {x + g, x + C - g, z + g, z + C - g, 0, h, 0};
  if (hi > 46) { q.y1 = 10 + 9 * v; b[n++] = q; float ix = 3 + 5 * v, iz = 3 + 5 * w; int gl = (s >> 9 & 7) < 4; bx t = {x + g + ix, x + C - g - iz, z + g + iz, z + C - g - ix, q.y1, hi, gl}; b[n++] = t; if (s >> 12 & 1) { float k = 2.5f + 2 * u; bx t2 = {t.x0 + k, t.x1 - k, t.z0 + k, t.z1 - k, hi, hi * (1.05f + .10f * v), gl}; b[n++] = t2; hi = t2.y1; if (s >> 13 & 1) { bx t3 = {t2.x0 + k, t2.x1 - k, t2.z0 + k, t2.z1 - k, hi, hi * 1.06f, gl}; b[n++] = t3; hi = t3.y1; } } if ((s >> 15 & 7) == 0) { bx m = {(t.x0 + t.x1) / 2 - .9f, (t.x0 + t.x1) / 2 + .9f, (t.z0 + t.z1) / 2 - .9f, (t.z0 + t.z1) / 2 + .9f, hi, hi * 1.16f + 6, 2}; b[n++] = m; } }
  else { b[n++] = q; float m = x + g + (C - 2 * g) * (.25f + .5f * v); if (s >> 9 & 1) { bx t = {q.x0, m, q.z0, q.z1, h, h + 3.6f * (1 + (s >> 17 & 3)), 0}; b[n++] = t; } bx e = {m - 2.4f, m + 2.4f, cz - 2, cz + 2.5f, h, h + ((s >> 9 & 1) ? 3.6f * (1 + (s >> 17 & 3)) : 0) + 3.0f, 2}; b[n++] = e; }
  return n; }
static float hitbox(const bx *b, v3 o, v3 d, int *ax) { float t0 = -1e9f, t1 = 1e9f, a, c; int k = 0; const float lo[3] = {b->x0, b->y0, b->z0}, hi[3] = {b->x1, b->y1, b->z1}, oo[3] = {o.x, o.y, o.z}, dd[3] = {d.x, d.y, d.z};
  for (int i = 0; i < 3; i++) { float inv = 1 / (fabsf(dd[i]) < 1e-7f ? 1e-7f : dd[i]); a = (lo[i] - oo[i]) * inv; c = (hi[i] - oo[i]) * inv; if (a > c) { float q = a; a = c; c = q; } if (a > t0) { t0 = a; k = i; } if (c < t1) t1 = c; } if (t1 < t0 || t1 < 0 || t0 < 0) return -1; *ax = k; return t0; }
typedef struct { float t; int ax, kind; uint32_t id; bx b; } hit;
static int cast(v3 o, v3 d, float tmax, hit *h, int any) {
  int i = floorf(o.x / C), j = floorf(o.z / C), si = d.x > 0 ? 1 : -1, sj = d.z > 0 ? 1 : -1; float ix = fabsf(C / (fabsf(d.x) < 1e-6f ? 1e-6f : d.x)), iz = fabsf(C / (fabsf(d.z) < 1e-6f ? 1e-6f : d.z)), tx = (d.x > 0 ? (i + 1) * C - o.x : o.x - i * C) / fmaxf(fabsf(d.x), 1e-6f), tz = (d.z > 0 ? (j + 1) * C - o.z : o.z - j * C) / fmaxf(fabsf(d.z), 1e-6f), t = 0;
  float tg = d.y < 0 ? -o.y / d.y : 1e9f; bx b[6]; uint32_t id;
  while (t < tmax) { float y0 = o.y + d.y * t; if (y0 > 420 && d.y > 0) return 0; int n = lot(i, j, b, &id); float best = 1e9f; for (int k = 0; k < n; k++) { int ax; float q = hitbox(&b[k], o, d, &ax); if (q > 0 && q < best && q < tmax) { best = q; h->t = q; h->ax = ax; h->kind = b[k].kind; h->id = id; h->b = b[k]; } } if (best < 1e8f && best < tg) return 1;
    float tn = fminf(tx, tz); if (tg < tn) { h->t = tg; h->ax = 3; h->id = id; return any ? 0 : 1; } t = tn; if (tx < tz) { tx += ix; i += si; } else { tz += iz; j += sj; } }
  return 0; }
static v3 shade(v3 p, v3 d, hit *h, float dist) {
  float s0 = SUN.x, px = dist * 4.5e-4f; v3 n = V(0, 1, 0), base, c; uint32_t s = h->id; float win = 0, hot = 0; (void)s0; int wall = h->ax == 0 || h->ax == 2; if (h->ax == 0) n = V(d.x > 0 ? -1 : 1, 0, 0); else if (h->ax == 2) n = V(0, 0, d.z > 0 ? -1 : 1);
  if (h->ax == 3) { int a = (int)floorf(p.x / C), b = (int)floorf(p.z / C); int st = ((a % 7) + 7) % 7 == 0 || ((b % 6) + 6) % 6 == 0; float tr = ss(.05f, .30f, pn(p.x * .09f, 2, p.z * .09f)); base = st ? mix(hex(0xb8a8b0), hex(0x86a890), tr * .8f) : mix(hex(0xa8b498), hex(0x6f9880), tr); }
  else if (wall) { base = h->kind == 1 ? mix(GB, GT, ss(0, 200, p.y)) : h->kind == 2 ? mul(WL[(s >> 3) % nW], .84f) : WL[(s >> 3) % nW];
    float u = h->ax == 0 ? p.z - h->b.z0 : p.x - h->b.x0, wd = h->ax == 0 ? h->b.z1 - h->b.z0 : h->b.x1 - h->b.x0, bw = h->kind == 1 ? 2.2f : 3.1f, fl = h->kind == 1 ? 4.0f : 3.5f, y = p.y - h->b.y0, k = ss(1.7f, .5f, px); int bi = floorf(u / bw), fi = floorf(y / fl); float fu = u / bw - bi, fy = y / fl - fi, e = cl(px / bw, .02f, .3f), g = cl(px / fl, .02f, .3f);
    if (h->kind < 2) { float a = h->kind == 1 ? .08f : .24f, b = h->kind == 1 ? .06f : .28f; win = ss(a - e, a + e, fu) * ss(1 - a + e, 1 - a - e, fu) * ss(b - g, b + g, fy) * ss(1 - b * .6f + g, 1 - b * .6f - g, fy); if (u < 1 || u > wd - 1 || p.y > h->b.y1 - 1.6f || fi == 0 && h->b.y0 > 1) win *= .2f; win = lp(h->kind == 1 ? .70f : .30f, win, k); hot = h1(bi + (int)(s & 1023), fi, h->ax + 7) < LK ? k * win : LK * .5f * win; }
    base = mul(base, .93f + .10f * ss(0, 40, p.y)); if (p.y > h->b.y1 - 1.0f) base = mix(base, V(1, 1, 1), .25f); }
  else { base = RF[(s >> 6) % nR]; float ex = fminf(fminf(p.x - h->b.x0, h->b.x1 - p.x), fminf(p.z - h->b.z0, h->b.z1 - p.z)); base = mul(base, .90f + .12f * pn(p.x * .3f, 3, p.z * .3f)); if (ex < .8f) base = mix(base, V(1, 1, 1), .3f); }
  float nl = dot(n, SUN), sh = 0; if (nl > 0) { hit q; v3 o = add(p, mul(n, .15f)); sh = cast(o, SUN, 700, &q, 1) ? 0 : 1; } float li = ss(.0f, .16f, nl) * sh; v3 am = mix(DN, UP, .5f + .5f * n.y); if (wall) am = mul(am, .86f + .14f * ss(0, 30, p.y));
  c = V(base.x * lp(am.x, LIT.x, li), base.y * lp(am.y, LIT.y, li), base.z * lp(am.z, LIT.z, li));
  if (win > 0) { v3 r = V(d.x - 2 * dot(d, n) * n.x, d.y, d.z - 2 * dot(d, n) * n.z); float g = ss(.90f, .995f, dot(r, SUN)) * sh; v3 gl = mix(mix(hex(0xe8c4b8), hex(0x6a86c0), ss(-.05f, .5f, r.y)), hex(0x5a6c9c), .35f); gl = mul(gl, .80f + .25f * li); gl = mix(gl, hex(0xfff2c4), cl(g * 1.2f, 0, 1)); c = mix(c, gl, win * .85f); c = mix(c, LC, hot * .9f); }
  return c; }
static v3 rd(FILE *f) { char s[32]; unsigned v; if (fscanf(f, "%31s", s) != 1) exit(3); sscanf(s, "%x", &v); return hex(v); }
int main(int ac, char **av) {
  FILE *f = fopen(av[1], "r"); char k[32]; if (!f) return 1; (void)ac;
  while (fscanf(f, "%31s", k) == 1) {
#define IS(q) !strcmp(k, q)
    if (IS("eye")) fscanf(f, "%f", &EYE); else if (IS("sun")) fscanf(f, "%f %f", &SAZ, &SEL); else if (IS("lit")) LIT = rd(f), UP = rd(f), DN = rd(f); else if (IS("fog")) { fscanf(f, "%f %f", &FD, &FH); FD = 1 / FD; } else if (IS("calm")) fscanf(f, "%f %f", &CA, &CW); else if (IS("tall")) { float a, w, d, h; fscanf(f, "%f %f %f %f", &a, &w, &d, &h); a *= PI / 180; float s = sinf(-ROT), c = cosf(-ROT), x = sinf(a) * d, z = -cosf(a) * d; T[nT].x = x * c - z * s; T[nT].z = x * s + z * c; T[nT].r = w; T[nT++].h = h; }
    else if (IS("walls")) { fscanf(f, "%d", &nW); for (int i = 0; i < nW; i++) WL[i] = rd(f); } else if (IS("roofs")) { fscanf(f, "%d", &nR); for (int i = 0; i < nR; i++) RF[i] = rd(f); } else if (IS("glass")) GT = rd(f), GB = rd(f); else if (IS("lamp")) { LC = rd(f); fscanf(f, "%f", &LK); } else if (IS("seed")) fscanf(f, "%d", &SEED); else { fprintf(stderr, "不认识 %s\n", k); return 2; } }
  { float a = SAZ * PI / 180 - 0, e = SEL * PI / 180, x = sinf(a) * cosf(e), z = -cosf(a) * cosf(e), s = sinf(-ROT), c = cosf(-ROT); SUN = V(x * c - z * s, sinf(e), x * s + z * c); }
  static uint8_t o[H][W][4]; const float cr = cosf(-ROT), sr = sinf(-ROT);
#pragma omp parallel for schedule(dynamic, 32)
  for (int i = 0; i < W; i++) for (int j = 0; j < H; j++) { float A = 0; v3 S = V(0, 0, 0); if (E1 + (E0 - E1) * j / H > 19) { o[j][i][3] = 0; continue; }
      for (int q = 0; q < 4; q++) { float az = ((i + (q & 1 ? .75f : .25f)) / W * 2 - 1) * PI, el = (E1 + (E0 - E1) * (j + (q == 0 || q == 3 ? .25f : .75f)) / H) * PI / 180, x = sinf(az) * cosf(el), z = -cosf(az) * cosf(el); v3 d = V(x * cr - z * sr, sinf(el), x * sr + z * cr), e = V(0, EYE, 0); hit h; if (!cast(e, d, 9000, &h, 0)) continue; v3 p = add(e, mul(d, h.t)), c = shade(p, d, &h, h.t);
        float dy = d.y * h.t, a = expf(-EYE / FH), b = expf(-(EYE + dy) / FH), m = fabsf(dy) < 1 ? a : (a - b) * FH / dy, fg = 1 - expf(-h.t * FD * (.30f + 1.5f * m)); float al = 1 - fg; S = add(S, mul(c, al)); A += al; }
      if (A > .004f) { S = mul(S, 1 / A); A *= .25f; o[j][i][0] = cl(S.x, 0, 1) * 255; o[j][i][1] = cl(S.y, 0, 1) * 255; o[j][i][2] = cl(S.z, 0, 1) * 255; o[j][i][3] = A * 255; } }
  fwrite(o, 1, sizeof o, stdout); return 0; }
