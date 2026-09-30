# Elaine 创意乐园

在原 Next.js 项目上新增完整互动 3D 乐园。首页跳转 /park/index.html；原图文首页保留在 /classic；原 /works 与作品详情路径保留。

## 运行与部署

安装 Node.js 20 或以上版本后执行 npm ci、npm run dev。生产构建 npm run build。Vercel 继续使用 Next.js 预设，项目根目录为本目录。

将本目录内容更新到原 1022 仓库即可通过原 Vercel Git 集成触发部署（取决于原项目配置）。本交付没有推送或发布到线上。

## 内容

public/park/park-content.js 保存从原站迁移的资料、五类作品、全部作品图片索引、技能和联系方式。public/park/index.html 是场景与交互。原始资料仍保留在 src/data。

参考来源：https://github.com/carpediemzzsssww-cpu/wonderpark ，MIT，许可保留在 public/park/LICENSE-WONDERPARK.txt。Three.js 0.160.0 本地托管，许可证随 vendor/three 保留。参考示例人物与作品没有用于个人作品集。
