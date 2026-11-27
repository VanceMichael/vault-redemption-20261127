# vault-redemption

用于本地金融工程的合成资料工作区，业务输入含独立场景和交付顺序。当前可运行资料检查器，业务处理尚未实现。所有资产、账户、签名和市场均为虚构，不连接实际交易系统。

## 环境与使用

使用 Node.js 22.22.1 至 22.x，依赖仅为 Node.js 内置库。`npm ci --ignore-scripts` 可核对锁文件；`npm run inspect` 读取全部场景并显示资料摘要；`npm test` 校验资料封装。无需外部服务。

## 文件

`docs/wire.md` 说明输入协议和单位；`data/scenarios.json` 保存独立的初始事实及后续交付；`tools/inspect-data.mjs` 提供只读资料入口；`test/materials.test.mjs` 验证资料读取与损坏封装。此处的检查结果仅代表资料可读取，不代表任何业务处理已经完成。
