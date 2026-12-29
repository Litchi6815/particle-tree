// 手机的返回键：一次收起一层，什么都没开着才离开网站。
// 开着东西的时候在历史里垫一格，按返回键少一格，就对着收掉最上面那一层。
// iPhone 的微信只要有历史，底部就会冒出一条前进后退栏把画面顶上去，所以那里不垫（它也没有返回键）。
const bare = /MicroMessenger/i.test(navigator.userAgent) && /iPhone|iPad|iPod/.test(navigator.userAgent);
const rung = () => history.state?.over || 0;

// layers：从最底下到最上面，每一层是 [开着吗, 怎么收]。返回一个函数：有东西打开、收起时叫它一声
export function initBack(layers) {
  const mark = () => { if (!bare && !history.state) try { history.replaceState({ over: 0 }, ''); } catch {} };
  mark();
  let last = rung();
  const open = () => layers.filter(([on]) => on());
  const sync = () => {
    if (bare) return;
    const n = open().length;
    try { while (rung() < n) history.pushState({ over: rung() + 1 }, ''); } catch { return; }      // 预览页可能不让改历史
    last = rung();
  };
  addEventListener('popstate', () => {
    if (bare) return;
    if (!history.state) { mark(); last = 0; return; }      // 网址里 # 后面换了场景，是新的一格，不是返回
    const to = rung(), back = to < last; last = to;
    if (!back) return;
    const now = open();
    if (now.length > to) now[now.length - 1][1](); else history.back();      // 这一格对应的东西早就用按钮关掉了，接着往回退
  });
  // 弹出来的东西都靠 hidden 开关
  new MutationObserver(sync).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
  return sync;
}
