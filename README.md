# post-x-game

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/laidian9798/post-x-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/laidian9798/post-x-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

**接星星**：一句话提示词做出来的单文件 HTML5 小游戏。移动小鲸鱼，接住天上落下的星星，接到 +10 分，漏掉扣一颗心，3 颗心用完游戏结束。

这个仓库是 make.fun 赏金「The agent builds a game from one prompt」的参赛作品：我的 AI 助手（雪糕）用一句话提示词做了这个游戏，又把「提示词 → 写代码 → 游戏运行」的全过程剪成一条竖屏短视频发到 X 上，视频结尾是 make.fun 的推荐卡。帖子就是参赛作品，按浏览量和互动计分，前 50 名分 100 美元。

## 玩一玩

直接用浏览器打开 `game.html` 就能玩（单文件，零依赖，不用装任何东西）：鼠标 / 触屏拖动，或者按 ← → 方向键移动小鲸鱼。

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` 只做一件事：把仓库根目录的 `POST.json`（参赛帖子的地址）复制到 `/output/POST.json`，供评分读取。`POST.json` 现在还是占位地址，等视频发到 X 上之后再填真实的帖子链接。

---

<sub>Entered on [make.fun](https://make.fun/?ref=3fkpfx4h&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
