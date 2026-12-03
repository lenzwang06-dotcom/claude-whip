# whip 🪢

Claude Code 的状态栏小鞭子：Claude 干活时，状态栏里有根鞭子一直在抽——扬起、甩出、💥 啪！——还会喊口号（快干活！不许摸鱼！）并记下抽了几下。干完活鞭子收起，显示今天一共抽了多少下。

A tiny Claude Code mod: while Claude is working, a little whip cracks in the status line, with a running count of cracks.

## 安装 / Install

在 Claude Code 终端会话的输入框里：

```
/plugin install whip --marketplace lenzwang06-dotcom/claude-whip
```

然后按 `y` 添加 marketplace，再选择安装范围。

或者在 shell 里：

```
claude plugin install whip --marketplace lenzwang06-dotcom/claude-whip
```

## 自定义

改 `hooks/register.ts` 里的 `SWING`（动画帧）和 `SHOUTS`（口号）。

## License

MIT
