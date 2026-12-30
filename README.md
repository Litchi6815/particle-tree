# 四季粒子树

一棵由 1.4 万到 2.6 万个发光粒子组成的 3D 树，会跟着日期自己换装，也是一本能挂照片的相册。

- **四季**：春天粉白樱花、花瓣飘落；夏天浓绿、晴空大云；秋天金红、落叶；冬天蓝白雪松、下雪。按节气（立春、立夏、立秋、立冬）切换。
- **节日**：元旦、春节、元宵、清明、端午、七夕、中秋、国庆、重阳、冬至、圣诞，各有自己的配色、树顶装饰（福字、灯笼、月亮、爱心…）、飘落粒子和背景（烟花、圆月、银河、孔明灯）。农历日期在 `src/calendar.js` 里，覆盖 2025–2040 年。
- **照片**：点底栏的「添加」上传。聚合时，每张照片拆成几百个像素粒子，在树上团成一颗用照片颜色组成的光球；散开时，粒子飞出去在空中拼成这张照片，然后清晰的照片淡入。点一下照片就能看大图、写一句话、左右翻页。
- 点「换景」可以手动预览任何一个季节或节日，也可以在网址后面加 `#chunjie`、`#zhongqiu` 这样的名字直接打开。
- **场景**：每个节日、每个季节都有自己的一处地方，跟着日子自动换，「换景」里也能随时去看：圣诞是黄昏雪坡上的木屋、松林和坡下的小镇（可以整圈转、俯看、走近），元旦是外滩屋顶露台上的日出，春节是满山灯火的雪夜山城，元宵是鱼灯游过水面的夜晚，清明是雨后挂着彩虹的梯田，端午是青江上的水龙和龙舟，七夕是列车从银河开来的星海小站，中秋是湖上的月亮桥和望月亭，国庆是金秋长城上空的热气球，重阳是云海里的孤峰，冬至是刚下过雪的四合院，四季是蓝花山坡、海边电车道口、枫林光影和极光下的冰湖。画面是动漫风，每处固定在最好看的时刻；照片也会放在那个地方本来就该有照片的地方（元旦的拍立得相机、元宵的明信片架、七夕的旅行箱、夏天的单车筐、秋天的大树干、冬天的信箱、春天的心形灯牌、圣诞的信箱等），都是几张歪着放的小照片，点一下就能看。礼盒、大鼓、鞭炮、走马灯等都能点。代码：`src/scenes.js`（调度）、`src/anime.js`（动漫画法：分层着色、天空、调色）、`src/topper.js`（树顶装饰）、`src/chalet.js`（雪谷和木料）、`src/memo.js`（放照片的小物件）、`src/places.js`（圣诞）、`src/boughs.js`（用建模的枝叶拼圣诞树和松林）、`src/vistas.js`（其余 14 处场景）、`src/stage.js`（搭台子的零件）、`src/toys.js`（电车、列车、花田、热气球等大件）、`src/world.js`（天空、山、水、树、雪）、`src/cn.js`（中式建筑和灯笼）、`src/props.js`、`src/furniture.js`（小物和家具）。

## 怎么玩

| 操作 | 电脑 | 手机 / 平板 |
|---|---|---|
| 旋转 | 鼠标拖动 | 手指拖动 |
| 散开 / 聚合 | 点一下树、按空格，或点「散开」按钮 | 点一下屏幕，或点「散开」按钮 |
| 看照片 | 点树上或星云里的照片，左右方向键翻页 | 点照片，左右滑动翻页 |
| 缩放 | 滚轮 | 双指捏合 |


## 一键启动

| 系统 | 怎么启动 |
|---|---|
| Windows | 双击 `start-windows.bat`，会弹出一个黑色窗口并自动打开浏览器。关掉黑色窗口就停止。用的是 Windows 自带的 PowerShell，不用装任何东西。 |
| Mac | 双击 `start-mac.command`。第一次如果提示“无法验证开发者”，在文件上点右键 →「打开」→ 再点「打开」。 |
| Linux | 运行 `./start-linux.sh`（需要 python3）。 |

也可以直接双击 `index.html` 用 Chrome 或 Edge 打开，拖动、散开都能用。

用启动文件打开时，Three.js 从项目里的 `vendor/` 加载，不需要连外网。

## 部署到服务器（大家共用一棵树）

部署后，所有人打开同一个网址就能看到同一棵树和同样的照片。上传照片需要**邀请码**，删除照片需要**管理码**。

需要准备：一台 Ubuntu 或 Debian 云服务器（2 核 2G 就够）。国内服务器和海外服务器都能用：脚本只用系统自带的软件源装 Node.js 和 Caddy，**不需要 Docker、GitHub 或 npm**，阿里云、腾讯云的服务器默认就走它们自己的镜像。

1. 在云服务器的“安全组”（防火墙）里放行 **80** 和 **443** 端口。
2. 把 `particle-tree.zip` 传到服务器上并解压（可以用云服务商网页上的“远程登录”和“上传文件”，国内服务器连不上 GitHub 时就用这个办法）：
   ```bash
   apt-get update && apt-get install -y unzip
   unzip -o particle-tree.zip && cd particle-tree
   ```
3. 一键部署，先用 IP 访问：
   ```bash
   sudo bash deploy/setup.sh
   ```
   完成后会打印网址 `http://服务器IP`、邀请码和管理码。
4. 有了域名、而且能访问以后（国内服务器要等 **ICP 备案通过**、域名解析生效），再运行一次，自动申请 https 证书：
   ```bash
   sudo bash deploy/setup.sh tree.你的域名.com
   ```
   域名要先加一条 **A 记录** 指向服务器公网 IP。之后 `http://IP` 和 `https://域名` 都能用。


之后常用的命令（都在 `particle-tree` 文件夹里运行）：

| 想做什么 | 命令 |
|---|---|
| 换成新版本 | 传上新的压缩包，`unzip -o particle-tree.zip`，然后 `sudo bash deploy/update.sh`，照片和邀请码不会丢 |
| 备份所有照片 | `sudo bash deploy/backup.sh` |
| 看邀请码和管理码 | `sudo cat /etc/particle-tree.env` |
| 改邀请码 | 编辑 `/etc/particle-tree.env` 后运行 `sudo systemctl restart particle-tree` |
| 看运行日志 | `journalctl -u particle-tree -n 50` |

照片存在 `/var/lib/particle-tree`，程序装在 `/opt/particle-tree`，网站和 Caddy 都由 systemd 管理，服务器重启后会自动运行。服务端代码在 `server/server.mjs`，只用 Node.js 自带的模块，不用另外安装依赖（缩小照片用的 MozJPEG 已经放在 `server/mozjpeg/`）。手机上看照片用的是服务器另外存的一份长边 1600 的小图，放在 `/var/lib/particle-tree/view`，原图不动；这个文件夹删掉会自动重做。

海外服务器也可以用 Docker：`cd deploy && cp .env.example .env`（填好域名和两个码）后运行 `docker compose up -d --build`。

## 相册功能

- **支持照片、动图（GIF）、视频（MP4、MOV、WebM）**。照片会压缩到 2048 像素；动图和视频保存原文件，视频单个最大 500 MB（服务器上可用 `MAX_UPLOAD_MB` 调整）。上传时自动截封面，视频在树上和回忆册里带播放标记和时长。
- **相册分组**：上传时可以填相册名（比如旅行、家人），看照片时也能改；回忆册里按相册筛选。
- **查看器**：从点开的那张小图长出来，关掉再飞回原位；左右滑跟着手指走，前后几张提前备好，翻过去不用等；往下拉或两指捏小收起，点一下照片只留照片、收起文字；滚轮、双指或双击放大（放大后自动换成原图），拖动看细节；手机的返回键一次收起一层；幻灯片自动播放（照片停 5 秒，视频播完再换）；收藏；相框；明信片；「更多」里有改日期、全屏、下载原图、删除。
- **回忆放映**：底栏「放映」把照片按时间放成一段配乐短片（最多 16 张，收藏的、写过说明的优先）；回忆册里的「放映这些」只放当前筛选出来的。点屏幕左右两边换张，点中间暂停。代码在 `src/film.js`。
- **明信片**：看照片时点「明信片」，或在「换景」面板里「给树拍张明信片」，会排成一张可以保存、转发的图片。代码在 `src/postcard.js`。
- **安静模式**：放着不动半分钟，界面会自己退场，只留下树；碰一下就回来。
- **回忆册筛选**：全部 / 收藏 / 视频 / 动图，再叠加相册和心情；右边的年份可以直接跳过去。
- **相框**：素白、拍立得、胡桃木、鎏金、画廊、胶片、无框 7 款。默认每张照片随机搭配（同一张每次一样）；看照片时点“相框”可以给这张单独选，也可以设成“所有照片都用这款”。
- **散开后拉近看**：滚轮或双指捏合，以鼠标/手指所在位置为中心拉近；拉近后拖动是平移。近处的照片总是挡住远处的。
- 注意：iPhone 拍的部分视频是 HEVC 编码，Windows 上的 Chrome 可能放不了（能上传，但只显示深色封面）。iPhone 可在“设置 → 相机 → 格式”选“兼容性最佳”。

## 回忆功能

- 上传照片时会弹出“记录这一刻”：日期（默认读取照片里的拍摄日期，读不到就用文件日期）、心情（开心、温暖、感动、平静、想念、兴奋、疲惫、低落）和一句话。
- **那年今天**：如果以前的同一天存过照片，打开网页时右上角（手机在标题下方）会出现“一年前的今天”卡片，点开就能看。点 × 当天不再提示。
- **回忆册**：底部“回忆”按钮。按年、月排列所有照片，顶部有一条心情颜色（各种心情的占比），点一段就只看那种心情，也可以“随手翻一张”。
- 看照片时可以改说明，点日期旁边的心情标签可以改心情。
- **照片很多时**：所有照片都会保存，但树上只挂一部分，免得太挤（电脑 80 张、手机 60 张）：那年今天的照片优先，其次是最近的照片，剩下的位置每次打开网页随机挑老照片。照片越多，光球越小、越柔和。
- 散开时一次铺开一批（电脑 24 张、手机 12 张），其余照片退到远处变成小光点。用“换一批”按钮、键盘左右方向键切换。

## 照片存在哪

- **从服务器网址打开**：照片存在服务器上，所有人都能看到。
- **在自己电脑上用启动文件或双击打开**：照片只存在这台电脑的浏览器里，别人看不到，清除浏览器数据就会丢失。

### 能存多少张

- 服务器版默认**不限张数**，只受硬盘空间限制。每张照片（2048 像素原图 + 缩略图）大约 0.4～0.8 MB，所以 40 GB 硬盘大约能存 5～8 万张。
- 硬盘剩余空间不到 1 GB 时会停止接收新照片并提示，避免把服务器写满。这个值可以在 `/etc/particle-tree.env` 的 `MIN_FREE_MB` 里改；想限制张数就设置 `MAX_PHOTOS`。
- 已用 1 万张测试过：照片列表经过压缩约 330 KB，浏览器每分钟检查一次更新，没有变化时不重新下载；回忆册先显示前几百张，往下滚再接着加载。
- 照片多了以后建议定期运行 `sudo bash deploy/backup.sh` 备份，或者给服务器加一块数据盘。

## 技术说明

- **第三方库都放在 `vendor/` 里**（Three.js），不依赖国外 CDN，国内也能打开。更新这些库的版本时运行 `node tools/vendor.mjs`。
- 纯前端。`index.html` 是由 `src/` 合成的单文件，改代码请改 `src/` 里的文件，然后运行 `npm install`（只要第一次）和 `node tools/build.mjs` 重新生成。生成时用 esbuild 把页面脚本和用到的 Three.js 打包压缩进 `index.html`：打开网页只下载这一个文件（压缩传输约 0.47 MB），双击打开也不用联网。没装 esbuild 时会退回不压缩的老办法（Three.js 另外从 `vendor/` 或 jsDelivr 加载，大约多 0.3 MB）。
- 加载速度：服务器上的 Caddy 会压缩网页和脚本（gzip/zstd）；静态文件带 ETag，再次打开时没变的文件只回 304 不重新下载。模型一件一个文件，每个场景只下载自己用到的（大多约 1 到 2 MB，含一张天空图），在树出来以后才在后台加载，不影响进入。用到 [Three.js 0.187.0](https://threejs.org/)（MIT），许可证见 `vendor/three/LICENSE`。
- `src/main.js`：场景、辉光、交互、动画循环、主题切换（先散开、换颜色和形状、再聚合）。
- `src/themes.js`：所有季节和节日的配置，以及“今天该显示哪个主题”的规则。想加节日，在这里加一份配置即可。
- `src/style.css`：界面样式；`src/ceremony.css`：拆礼物仪式的样式；`src/journal.js`：界面动效。
- `src/fonts.css`、`src/fonts/`：精简后的字体文件。
- `src/world.js`：天空（图由 `tools/sky/make.py` 画好，存 `vendor/sky/`）、远山、水面倒影、树林、雪和花瓣、极光、月亮、烟花，场景共用。
- `src/scenes.js`：每个主题对应哪个场景。每处场景一个文件（`src/winter.js`、`src/yuandan.js`……圣诞在 `src/places.js`），共用的零件在 `src/realm.js`、`src/stage.js`、`src/pool.js`。`chalet.js`、`furniture.js`、`cn.js`、`toys.js` 大部分是旧场景留下的，模型已经删了，要找看 git 历史。
- `src/models.js`：加载 Blender 模型，单件、成批、成片树林三种摆法。
- `src/frames.js`：相框列表和随机搭配规则（3D 相框画在 `photos.js` 的着色器里，大图相框在 `style.css`）。
- `src/memories.js`：心情列表、拍摄日期读取（EXIF）、那年今天和回忆册的分组。
- `src/calendar.js`：由 `tools/gen-calendar.mjs` 用 [lunar-javascript](https://github.com/6tail/lunar-javascript)（MIT）生成的农历节日和节气表，已和国务院 2027 年放假通知核对。
- `src/tree.js`：按主题生成每个粒子的位置和颜色。`src/effects.js`：祝福时绽放的烟花。
- `src/photos.js`：照片的存储、压缩（最长边 2048 像素）、贴图集（一次最多显示 256 张）和点击判断。
- 手机上自动减少粒子数量、降低辉光分辨率。

本项目代码为原创，没有复制其他开源项目的代码。

## 许可证

MIT，见 [LICENSE](LICENSE)。

字体：正文用 [霞鹜文楷](https://github.com/lxgw/LxgwWenKai)，节日祝福和主题标题用行草 [Zhi Mang Xing](https://github.com/googlefonts/zhimangxing) 和英文花体 [Allura](https://github.com/googlefonts/allura)，按钮和小标题用 [Long Cang 手写体](https://github.com/google/fonts/tree/main/ofl/longcang)，春联和福字用 [Noto Serif SC 思源宋体](https://github.com/notofonts/noto-cjk)，数字和英文用 [Cormorant Garamond](https://github.com/CatharsisFonts/Cormorant)，都是 SIL Open Font License 1.1，可以免费商用。`src/fonts/` 里是只保留页面用到的字的精简版（由 `tools/subset-fonts.py` 生成），许可证见 `src/fonts/OFL.txt`。字体放在本地、打包进 `index.html`，不依赖谷歌字体，国内也能正常显示。改了页面文字后要重新运行 `python3 tools/subset-fonts.py`，否则新加的字会晚一点才显示出来。

## 重新生成模型

模型用 Blender 的 Python 包制作，改完脚本后这样重新生成：

```
pip install bpy shapely
npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
# 每个脚本一包模型：frost（冬）、xmas（圣诞）、bund pudong terrace（元旦，都存进 bund）、shan nian（春节，存进 shan）、
# su deng（元宵，存进 su）、cun（清明）、hai（夏）、jiang（端午）、xing（七夕）、feng（春）、qiu（秋）、yue（中秋）、
# guo（国庆）、yun（重阳）、dong（冬至）、plants（花草树木，存进 plant，近中远三档）、
# snap memo cozy home chalet outdoor treats（拍立得、信箱、长椅、相框、雪人、猫、蝴蝶结、雪橇、桌子这些小物件）
python3 tools/blender/dong.py /tmp/dong.glb && node tools/pack.mjs --into dong /tmp/dong.glb   # 拆成一件一个文件，存进 vendor/room/dong/
python3 tools/blender/leaves.py /tmp/leaves.png  # 树叶贴图，压缩后存成 vendor/room/leaves.webp
python3 tools/blender/buttons.py /tmp/buttons    # 操作栏图片，缩小后存进 vendor/ui/bar/
```
