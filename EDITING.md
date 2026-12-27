# 博客维护

[中文首页](https://xueyushuanghan.github.io/) · [English](https://xueyushuanghan.github.io/en/) · [订阅](https://xueyushuanghan.github.io/feed.xml)

直接用浏览器打开 `index.html` 可以预览。修改文章和模板后，在仓库根目录运行 `node build.mjs` 重新生成页面。推荐使用 Node.js 20 或更新版本，无需安装其他依赖。

| 想改的内容 | 对应文件 |
| --- | --- |
| 昵称、介绍、导航、关于页 | build.mjs |
| 文章标题、摘要、正文、参考资料 | notes.mjs |
| 机械臂、投影和反馈实验的界面 | demos.mjs |
| 计算、拖动和深浅色切换 | site.js |
| 颜色、字体与手机布局 | style.css |
| 首页插画和网站图标 | robot.webp、mark.svg |

中英文共用同一份模板。正文中 `en ? 英文 : 中文` 表示英文页和中文页各自使用的内容。新增文章时，使用唯一的英文文件名作为 `slug`，并在 `build.mjs` 中的 `sketches` 里补上对应的缩略图。当前三篇笔记同日发布，共用一个日期。

把源文件与重新生成的 HTML、RSS 和站点地图一起提交至 `main`。只改样式和交互脚本时可以直接提交。发布过程可以在 [Actions](https://github.com/xueyushuanghan/xueyushuanghan.github.io/actions) 中查看。
