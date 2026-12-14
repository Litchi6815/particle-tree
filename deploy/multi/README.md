# 给别人开独立的记忆树

同一台服务器上，每个人一棵自己的树：照片、邀请码、管理码、链接全部分开，互相看不到。
现有那棵树（`deploy/setup.sh` 装的）一点不动：程序、照片、网址都照旧。
这个目录里只有新增的文件，仓库里原有的文件都没有改。

## 它是怎么分开的

| | 现有那棵树 | 每棵新树 |
| --- | --- | --- |
| 网址 | `https://域名/` | `https://域名/t/一串随机字符/` |
| 照片 | `/var/lib/particle-tree` | `/var/lib/particle-tree-trees/名字/`（只有这棵树自己的进程能读写） |
| 设置（邀请码、管理码） | `/etc/particle-tree.env` | `/etc/particle-tree-trees/名字.env` |
| 后台服务 | `particle-tree` | `particle-tree-tree@名字`（各自一个进程、一个端口、一个系统用户 `pt-名字`） |
| 网址规则 | Caddyfile | `/etc/caddy/trees/名字.caddy`，由 Caddyfile 里的一行 `import` 引进来 |

所有树共用同一份网站程序（`/opt/particle-tree`），以后更新程序所有树一起更新。

链接里那串随机字符就是这棵树的“钥匙”，不知道它就进不来。想更保险，可以再加一道看树密码，
打开链接时浏览器会弹出用户名和密码框。

## 怎么用

先把这个分支的代码传到服务器（和平时更新一样，解压到 `/root/particle-tree`），然后：

```bash
cd /root/particle-tree
sudo bash deploy/multi/tree.sh add xiaoming              # 开一棵树，名字只给你自己看
sudo bash deploy/multi/tree.sh add xiaohong --password   # 开一棵带看树密码的树
sudo bash deploy/multi/tree.sh list                      # 看所有新树：状态、照片数、占用空间
sudo bash deploy/multi/tree.sh info xiaoming             # 再看一次链接和邀请码、管理码
sudo bash deploy/multi/tree.sh password xiaoming on      # 加上 / 重设看树密码（off 去掉）
sudo bash deploy/multi/tree.sh backup xiaoming           # 备份这棵树的照片到当前目录
sudo bash deploy/multi/tree.sh remove xiaoming           # 停掉这棵树，照片挪到回收目录，不直接删
```

`add` 会打印链接、邀请码、管理码（有密码的话还有看树密码，只显示这一次），把它们发给这棵树的主人就行。

## 以后更新网站程序

有了新树以后，**用这个代替 `deploy/update.sh`**：

```bash
sudo bash deploy/multi/tree.sh update
```

它会先照常跑 `deploy/update.sh`（现有那棵树的更新方式不变），再把新树的网址接回去、重启所有新树。

原因：`deploy/setup.sh` 每次都会重写 Caddyfile，把新树的那行 `import` 冲掉。
如果不小心直接跑了 `deploy/update.sh`，新树的链接会暂时打不开（不会串到别的树），
跑一次 `sudo bash deploy/multi/tree.sh sync` 就恢复了。

## 要知道的几件事

- **加新树、改密码时 Caddy 会平滑重载**，正在看树的人不会断开。脚本改 Caddyfile 前会先校验，
  校验不过就不改，现有那棵树不会被连累。
- **一台服务器能放多少棵**：每棵树的进程平时约占 50 MB 内存，2 GB 内存大约 20~30 棵；
  更早碰到的上限通常是硬盘（视频很占空间）和带宽。`list` 能看到每棵树占了多少空间。
- **同一个浏览器打开两棵树**：浏览器记住的邀请码是按网站记的，换到另一棵树时会提示邀请码不对，重新输一次就好。
  这只影响同一台设备上的同一个浏览器，别人看不到你的邀请码。
- **备案**：所有树都在同一个域名下，不需要新的备案和解析。建议只给认识的人开树，不做公开注册。

## 测试

`test/run-test.sh` 在本机模拟一台服务器（不碰真服务器），开一棵老树和两棵新树，检查 40 项：
互相看不到照片和照片文件、邀请码和管理码不能串用、看树密码有效、编造的链接拿不到东西、
更新后能接回、删树后链接失效、老树的数据从头到尾没变。需要 root、node 和 caddy：

```bash
sudo bash deploy/multi/test/run-test.sh
```
