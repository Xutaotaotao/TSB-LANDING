# agri_server_app 入职手册站点

入口文件：`index.html`

这个目录是一个静态 HTML 手册项目，可直接用浏览器打开，不依赖 Node、Vite 或后端服务。

页面结构：

- `index.html`：岗位学习地图、3 个月计划、首月 20 个工作日安排。
- `architecture.html`：agri_server_app 项目架构图和目录索引。
- `water-pile.html`：出水桩业务核心流程。
- `dotter.html`：打点器、NTRIP、田块/点线面业务。
- `release.html`：Flutter 打包、iOS、Google Play、国内应用商店上架流程。
- `resources.html`：Git、Cursor、Codex、Flutter 和项目学习资料链接。

维护红线：

- 不写入签名密码、证书、应用市场账号、API key、secret、token。
- `agri_server_app` 结构、发布 flavor、出水桩接口或 MQTT 事件变化后，需要同步更新相关页面。
- 本站点中的 `../agri_server_app/...` 链接假设两个目录同级，建议直接打开本地 HTML 文件阅读。
