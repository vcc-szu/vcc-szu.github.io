# VCC SZU Awesome

Vite + React 静态网站，页眉样式参考 https://vcc.tech/research 。背景色 #930040、Gotham-Light 字体和 VCC 图标来自参考站。

运行：`npm install`，`npm run dev`。构建：`npm run build`，将 dist 部署到 GitHub Pages。

## giscus

启用公开仓库的 Discussions 并安装 giscus GitHub App。在 https://giscus.app/zh-CN 获取仓库和分类 ID；预先创建一条固定 Discussion。
复制 .env.example 为 .env.local，填写所有五项配置，然后重启开发服务器或重新构建。
页眉按钮打开 giscus 面板，授权后使用官方 metadata viewer 消息同步头像和用户名。未配置时显示明确提示，不模拟登录。
网站仅使用该身份作显示和评论，不作为访问权限认证。官方 giscus 负责 OAuth，静态站不保存 client secret 或访问 token。
