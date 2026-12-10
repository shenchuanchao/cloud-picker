# 云选 · 云产品选型站

按「角色 + 要解决的问题 + 规模 + 预算 + 硬性要求」筛选云产品，每个产品直达官方产品页。

## 文件构成

| 文件 | 作用 | 是否上传 |
|---|---|---|
| `index.html` | 站点本体（结构 + 样式 + 筛选逻辑） | 是 |
| `data.js` | 36 个产品的数据、8 类角色、18 个场景、快捷方案 | 是 |
| `README.md` | 本说明 | 否 |

**必须两个文件一起上传**，`index.html` 依赖同目录的 `data.js`。本地直接双击 `index.html` 也能打开。

## 上线前改四个参数

全部在 `index.html` 里搜 `var CONFIG`，一处改完全站生效：

```js
var CONFIG = {
  brand:'云选',                              // 品牌名
  org:'主体信息待填写',                      // 个人姓名或公司名
  icp:'',                                   // 国内服务器部署才需要填
  aliUserCode:'udro8c1n',                   // ← 换成你的阿里云 userCode
  txCpsKey:'acc47993a04a6251ac38efb2ab9be4b1', // ← 换成你的腾讯云 cps_key
  qiniuMode:'deep',
  qiniuShort:'https://s.qiniu.com/Fvuimy',  // ← 换成你的七牛推广短链
  QNLINK:{}
};
```

改完刷新页面即生效，`data.js` 里的 36 条产品数据不用动。

## 链接机制（重要）

36 个产品的跳转地址由 `linkOf()` 实时拼装，分三种情况：

| 平台 | 跳转到 | 归属 | 说明 |
|---|---|---|---|
| 阿里云 | `aliyun.com/product/xxx?userCode=你的号` | 有 | 产品深链 + 追踪参数 |
| 腾讯云 | `cloud.tencent.com/product/xxx?cps_key=你的号` | 有 | 产品深链 + 追踪参数 |
| 七牛云 | `qiniu.com/products/xxx` | **无** | 深链不带参，赚不到佣 |

**七牛是唯一的短板**，必须处理，两个办法：

1. 去七牛推广后台，给每个产品单独生成推广短链，填进 `CONFIG.QNLINK`，再把 `qiniuMode` 改成 `'cps'`：
   ```js
   qiniuMode:'cps',
   QNLINK:{
     'qn-kodo':'https://s.qiniu.com/xxxxx',
     'qn-qcdn':'https://s.qiniu.com/yyyyy'
   }
   ```
   没单独配的产品会自动回落到 `qiniuShort`，不会出现死链。

2. 暂时不管，接受七牛不产生佣金（阿里云、腾讯云正常结算）。

腾讯云的 CloudBase 已单独填了官方推广落地页（`tx-cloudbase` 那条的 `lp` 字段），点进去是 CloudBase 活动页而不是通用活动页。

## 新增 / 修改产品

只需编辑 `data.js` 里的 `PRODUCTS` 数组，一条一行：

```js
{id:'唯一id', n:'产品名', v:'ali|tx|qn', c:'品类',
 u:'官方产品页地址',
 s:['场景key'], r:['角色key或*'], z:['s','m','l'], b:1|2|3,
 f:['ba','inv','ov','sec','pay'],
 spec:'起步规格', why:'一句话为什么选它'},
```

- `s` 场景 key 见 `SCENES`，`r` 角色 key 见 `ROLES`，写错了会筛不出来
- `f` 能力标记：`ba` 可备案 / `inv` 可开专票 / `ov` 有海外节点 / `sec` 满足等保 / `pay` 按量付费
- 想给某个产品指定专属推广链接，加 `lp:'https://...'`，优先级最高

新增产品时务必先确认 `u` 能打开——页面不会自动校验，死链会直接暴露给客户。

## 部署

| 方式 | 步骤 | 备案 |
|---|---|---|
| Vercel | 拖文件夹进 vercel.com，两个文件传上去即可 | 不需要 |
| GitHub Pages | 建仓库 → 上传两个文件 → Settings 开 Pages | 不需要 |
| 阿里云 OSS | 建 Bucket → 开静态网站托管 → 上传两个文件 | 绑自定义域名需要 |

绑定国内服务器或国内 CDN 域名才需要 ICP 备案，用 Vercel / Pages 的默认域名不需要。

## 埋点

点击产品按钮会向 `window.dataLayer` 推一条：

```js
{event:'affiliate_click', product:'qn-kodo', role:'pcb', scenes:'storage|backup'}
```

只进 dataLayer，没有接 GA 就不会发出去。要接 GA4 自己加 gtag 初始化，然后在 GTM 里监听这个事件即可。

## 已知限制

- **纯前端渲染**，产品内容不在 HTML 源码里，搜索引擎抓不到。要 SEO 得改成静态生成或给每个角色单独出 HTML。
- **不显示价格**，只给预算档位。价格变动快，写死会误导客户。
- 产品规格是通用建议，不是对具体业务的性能承诺，页面底部已有免责说明。

## 内容口径

对客户页面不出现任何佣金比例、返现、结算周期信息。这是平台推广规则的普遍要求，也是信任基础。佣金数据放在 `internal-commission.html`，那是给自己看的，不要一起上传。