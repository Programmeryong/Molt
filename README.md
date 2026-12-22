# 蜕 · Molt（Windows 软件残留治理与空间变化审计）

> **把软件生命周期留下的旧壳收走，并看清磁盘空间的变化。**  
> 默认只读 · 证据可解释 · 100% 回收站可逆 · 全程本地运行、零静默联网上传。

![Windows 10/11](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20x64-144A74?style=flat-square)
![Version](https://img.shields.io/badge/Release-v2.0.2-2c6e49?style=flat-square)
![License](https://img.shields.io/badge/License-EULA%20免费使用-33302a?style=flat-square)

---

## 界面预览

![扫描清单与五重证据链](./site/assets/shot-scan.png)

| 变化趋势 · 快照 Diff | 巡检历史与审计 |
| :---: | :---: |
| ![变化趋势](./site/assets/shot-diff.png) | ![巡检历史](./site/assets/shot-history.png) |

---

## 下载与校验

- **最新版本**：[`Molt-Setup-2.0.2.exe`](https://github.com/Programmeryong/Molt/releases/latest)（`59.53 MB` · NSIS x64 安装包）
- **SHA-256 校验值**：`cd4f17c1d588b4754129cad0712e259f117cdc51fb7697901b76925bbb710041`

在 PowerShell 中验证安装包完整性：

```powershell
Get-FileHash .\Molt-Setup-2.0.2.exe -Algorithm SHA256
```

> **提示**：安装包目前未购买商用 EV 代码签名证书，首次运行时 Windows SmartScreen 可能提示「Windows 已保护你的电脑」。确认 SHA-256 一致后，点击「更多信息 → 仍要运行」即可。

---

## 核心能力

- **更新残壳精准识别**：覆盖 Electron `*-updater`（支持无版本号时读取安装包 PE 头兜底）、Squirrel.Windows（`.dead` 墓碑与 `RELEASES` 增量链保护）、以及通过注册表 / 快捷方式自动发现的非标国产更新目录。
- **孤儿卸载残骸发现**：保守扫描 `%LOCALAPPDATA%` / `%APPDATA%` / `%ProgramData%` 中已无安装引用的遗留目录，默认归为「疑似残留」，绝不误标为「安全可清」。
- **五重安全证据链**：一票否决白名单 → 进程/服务/计划任务/快捷方式引用检测 → 48 小时冷却与暂存标记 → 真实 PE 版本比对 → 独占句柄锁复检。
- **100% 回收站可逆与实时同步**：常规清理仅移入 Windows 回收站，支持 SHA-256 校验一键还原；自动同步回收站状态，手动清空后自动消除失效还原按钮。
- **空间快照 Diff 与每周只读巡检**：对比历史快照输出新增残留 / 体积膨胀 / 已回收清单；可选开启用户态计划任务（每周日 10:00，错过后开机补跑，全程只读）。
- **自定管理路径**：支持手动添加单文件或文件夹（如调试日志 `.log` / `.bk`），实时统计体积，仍受完整安全护栏校验。
- **隐私与反馈闭环**：全程本地运行；每日操作记录严格限制 **1 MB** 并保留 14 天；导出样本与 Bug 反馈 JSON 自动脱敏用户名与非系统盘符。

## 明确不做（边界声明）

- 不做注册表垃圾、浏览器历史 / Cookie、WinSxS 泛扫
- 不做开发者工具构建缓存清理（`node_modules` / `npm` / `pip` 等）
- 不做后台静默联网或遥测上传
- 不在未经用户明确授权时执行任何永久删除

---

## 问题反馈

遇到异常时，请在应用内 **「巡检历史 → 操作记录（Bug 反馈日志）」** 点击 **「导出反馈日志」** 生成脱敏 JSON 文件，然后前往 [GitHub Issues](https://github.com/Programmeryong/Molt/issues/new/choose) 提交反馈。

---

## 版权与协议

- 本仓库为 **蜕 · Molt** 的公开发布与官网仓库（闭源免费分发，不含程序源代码）。
- 安装与使用前请阅读 [EULA.txt](./EULA.txt)（最终用户许可协议与隐私说明）。
- 版权归属：**泳猿** · 联系邮箱：`yongyuan261210@gmail.com`

