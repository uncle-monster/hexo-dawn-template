# Hexo Dawn Template

一个不含文章和个人资料的 Hexo 博客模板。仓库保留 Dawn 主题的布局、样式与交互，并将站点信息、评论、统计和社交链接全部改为关闭状态或通用占位值。

## 功能

- 响应式双栏布局与可折叠侧边栏
- 亮色、暗色和跟随系统三种显示方式
- 文章目录、阅读进度、沉浸式阅读和标题折叠
- 代码高亮与一键复制
- MathJax 数学公式
- 本地搜索、RSS、归档、分类与标签
- 可选 Giscus 评论和百度统计

## 开始使用

需要 Node.js 20 或更高版本。

```bash
npm ci
npm run server
```

浏览器访问 `http://localhost:4000`。创建第一篇文章：

```bash
npm run new -- "文章标题"
```

文章将生成在 `source/_posts/`。模板本身只保留该目录的空占位文件。

## 必改配置

编辑根目录的 `_config.yml`：

```yaml
title: My Blog
subtitle: A clean space for ideas
description: A personal blog powered by Hexo and Dawn.
author: Your Name
url: https://example.com
root: /
```

如果部署到 `https://USERNAME.github.io/REPOSITORY/`，请使用：

```yaml
url: https://USERNAME.github.io/REPOSITORY
root: /REPOSITORY/
```

主题选项位于 `themes/dawn/_config.yml`。可以在这里调整菜单、头像、页脚、社交链接、Giscus、统计服务和 CDN。

### 社交链接

`social` 默认只启用 RSS。按需添加公开地址：

```yaml
social:
  GitHub: https://github.com/USERNAME
  Email: mailto:you@example.com
  RSS: /atom.xml
```

### Giscus 评论

先在 [giscus.app](https://giscus.app/) 为自己的仓库生成参数，再填写 `themes/dawn/_config.yml` 中的 `repo`、`repo_id`、`category` 和 `category_id`，最后将 `enable` 改为 `true`。

### 百度统计

将 `analytics.baidu.tracking_id` 填写为自己的统计 ID，并将 `enable` 改为 `true`。模板不包含任何预置统计标识。

## 内容边界

此模板不包含来源博客的文章、个人介绍、友情链接、邮箱、头像、封面、独立内容页、评论仓库标识、统计 ID 或部署密钥。`source/img/` 内的 SVG 仅是通用占位图形，可以直接替换。

## 许可证

[MIT](LICENSE)
