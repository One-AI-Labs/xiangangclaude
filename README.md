# 爱老师 · 海外实机租赁与设备托管

## 本地预览

需要 Node.js 20 或更高版本。在项目根目录运行 `npm start`，打开 <http://127.0.0.1:4173>。站点使用浏览器原生 JavaScript 和 Node 标准库，无需安装依赖。

## 配置与部署

| 配置 | 默认值 | 用途 |
| --- | --- | --- |
| HOST / PORT | 127.0.0.1 / 4173 | 本机监听地址和端口 |
| SITE_URL | 未设置 | 公共 HTTPS 域名，用于 canonical、分享地址、robots 和 sitemap |
| SHARE_IMAGE_PATH | /rack.webp | 分享卡片封面路径 |
| LEAD_DIR | .data/leads | 线索存储目录。生产环境使用持久化私有磁盘 |
| LEAD_RETENTION_DAYS | 30 | 启动时及每小时清理超期线索，调整期限时同步更新隐私说明 |

价格在 `config.json` 集中管理，重启服务后生效。设备月租 200 / 230 USD 取自 PRD 的参考基准，当前模式为 illustrative。可选订阅加价为空时，页面提示询价。最终机型、配置、所在地条件、订阅资格、押金、人民币报价、交付时间、公司资料及正式条款由运营方确认。公开部署前配置 HTTPS 反向代理、正式域名、持久卷与负责处理咨询的人员。

## 线索与统计

`POST /api/leads` 接收姓名、联络渠道、联系方式、意向、设备档位、订阅档位、设备数、留言、来源页及隐私授权。每条有效提交作为单独 JSON 文件写入私有目录。文件中的 interest 用于按咨询、设备投资、商务合作、渠道代理和批量采购筛选。以 requestId 重试可取得原回执，字段有变化时返回 409。运营人员通过服务器受控文件访问跟进；邮件通知、CRM 同步与第三方统计需确定服务商。

`metrics.js` 提供 `site:metric` 浏览器事件。事件包括浏览、方案浏览、导航、行动按钮、方案选择、计算器调整、发起咨询、成功提交。默认仅在当前页面分发，事件不携带姓名、账号、联系方式或留言；开启 DNT 或 GPC 时停用。线索提交结果以服务端回执为准。

## 内容与视觉资产

| 内容 | 维护位置 | 交付或替换依据 |
| --- | --- | --- |
| 品牌字标与图形 | brand.jpg、app.js | 工作名 爱老师，最终注册结果由品牌方核定 |
| 首页主视觉 | mini.jpg、computers.jpg | 实机外观示意，设备规格以商家核实为准 |
| 机房与布线场景 | rack.webp | 机房设备示意图，真实设施与机位由运营方核实 |
| 中英首页、导航与行动按钮 | app.js | 成对维护名称、说明和按钮动词 |
| 内页、FAQ、服务档位、表单与提示 | pages.js | 成对维护中英文字段与合规提示 |
| 首页设计令牌及组件 | style.css | 浅色与深色外观、蓝色租用与绿色投资按钮、响应式导航、轮播与热点 |
| 内页组件与状态 | pages.css | 设备选项、订阅选项、数量控件、摘要、表单、FAQ 与时间线 |
| 公共价格数据 | config.json | 商务确认后更新，未知金额使用 null |
| 页面 SEO、结构化数据与站点地图 | server.mjs | 独立路径及元数据，配置 SITE_URL 后生成正式域名链接 |

## 设计实现

首页分为实机租用和设备投资两个入口。租用区与 /plans 共用价格和配置，分享链接仅携带机房、机型、账号档位和台数。投资区按设备参考月租、台数与访客填写的购机价、月支出、出租率及分成比例估算收支。投资咨询带入机房、机型与台数，测算参数仅在当前页面使用。客户中心、在线支付与自动对账留待二期。

机位地球由 globe.js 在浏览器绘制，land.js 为 Natural Earth 陆地数据（经 world-atlas 2.0.2 转为经纬度扫描线，许可见文件头）。按城市标记马来西亚吉隆坡、越南胡志明、越南岘港、越南海防与美国奥斯汀，未接入实时库存。

## 页面中英文文案对照

| 页面 | English | 中文主张或说明 | English copy |
| --- | --- | --- | --- |
| 设备投资 | Hardware investment | 核对设备归属、运营成本和租金结算方式。 | Review ownership, operating costs and rental settlement terms. |
| 首页 | Home | 海外实机，整机独享 | Your own computer overseas |
| 产品方案与定价 | Plans & pricing | 选择设备与订阅，估算你的工位成本。 | Choose your hardware and subscription to estimate your workstation costs. |
| 专属账号服务 | Dedicated accounts | 按使用场景选择订阅服务，每个账号仅供对应客户使用。 | Choose a subscription for your workload. Each account is dedicated to its assigned customer. |
| 海外机房与节点 | Overseas locations | 从自己的桌面连接马来西亚吉隆坡、越南胡志明、越南岘港、越南海防或美国奥斯汀的实体设备。 | Computers in Kuala Lumpur, Ho Chi Minh City, Da Nang, Hai Phong and Austin, accessible from your own desktop. |
| 交付流程 | How delivery works | 从选择方案到首次接入，逐步核对每一项交付内容。 | From configuration to first connection, know what to check at each step. |
| 常见问题 | Frequently asked questions | 了解租期、费用、账号与远程接入。 | Answers about rental terms, pricing, accounts and remote access. |
| 关于爱老师 | About 爱老师 | 为需要长期独享海外工作环境的个人和团队，提供从设备到接入的服务。 | Dedicated overseas workspaces for individuals and teams, from hardware to remote access. |
| 联系入驻 | Contact & onboarding | 告诉我们你的使用场景，我们会据此核对设备、档期和服务范围。 | Tell us about your workload so we can check hardware, availability and service scope. |
| 开发者接入 | Developer access | 批量接入与控制台正在规划中。现阶段通过交付顾问领取远程连接指引。 | Batch provisioning and console access are planned. For now, your advisor provides remote connection instructions. |
| 客户中心 | Customer center | 订单、租期与连接资料将在客户中心统一管理。 | Order details, rental terms and connection information will be available here. |
| 隐私说明 | Privacy notice | 了解咨询表单的数据用途和处理方式。 | How inquiry form data is used and handled. |
| 服务说明 | Service terms | 下单前请与顾问核对最终服务范围。 | Confirm the final service scope with your advisor before ordering. |
| Cookie 与统计 | Cookies & analytics | 了解本站偏好设置与使用统计。 | How site preferences and usage statistics work. |

## Vercel 部署

GitHub 的 main 分支使用仓库内的 vercel.json 构建。首页及各内容页发布为静态 HTML，只有 POST /api/leads 运行 Node 函数。SITE_URL 可指定正式域名。

线上咨询记录使用 Upstash Redis REST。连接到本项目并设置 UPSTASH_REDIS_REST_URL、UPSTASH_REDIS_REST_TOKEN（也兼容 KV_REST_API_URL、KV_REST_API_TOKEN），然后重新部署。配置缺失时提交返回 503，表单保留输入；回执在写入成功后生成。记录按 LEAD_RETENTION_DAYS 自动过期。本地 npm start 仍使用私有文件目录。
