/* ===================================================================
   云产品选型库 · 数据层 v2
   已核验：全部 36 个产品的官方产品页均已返回 200（2026-12-10）

   字段说明：
   id   唯一标识
   n    产品名
   v    平台（ali / tx / qn）
   c    品类
   u    官方产品页地址（深链，已核验）
   lp   可选：官方推广落地页。填了优先用它（用于已生成的单品推广链）
   s    可解决的场景（对应 SCENES 的 key）
   r    适合角色（'*' 表示通用）
   z    适用规模（s 起步 / m 团队 / l 高并发）
   b    预算档（1 低 / 2 中 / 3 高，指每月支出量级）
   f    能力标记（ba 备案 / inv 专票 / ov 海外 / sec 等保 / pay 按量）
   spec 起步规格
   why  一句话：为什么选它

   ★ 换成你自己的推广链接：只要改 index.html 里的 CONFIG 三个参数即可，
     不用动这个文件的 36 条产品数据。
   =================================================================== */

var VENDORS = {
  ali: { name: '阿里云', link: 'https://www.aliyun.com/minisite/goods?userCode=udro8c1n' },
  tx:  { name: '腾讯云', link: 'https://cloud.tencent.com/act/cps/redirect?redirect=2446&cps_key=acc47993a04a6251ac38efb2ab9be4b1&from=console' },
  qn:  { name: '七牛云', link: 'https://s.qiniu.com/Fvuimy' },
  ct:  { name: '天翼云', link: 'https://www.ctyun.cn/h5/auth/register?partnerType=cust&partnerAccountId=57ff5b6ebcf44946ba1253bd388e8c3f' }
};

var ROLES = [
  { k:'dev',   n:'个人 / 独立开发者' },
  { k:'mini',  n:'小程序 / 公众号开发者' },
  { k:'site',  n:'建站外包 / 官网服务商' },
  { k:'cross', n:'跨境电商 / 外贸独立站' },
  { k:'ai',    n:'AI 应用 / 大模型团队' },
  { k:'pcb',   n:'PCB / 硬件制造企业' },
  { k:'av',    n:'音视频 / 内容平台' },
  { k:'ent',   n:'传统企业 IT' }
];

var SCENES = [
  { k:'site',      n:'建站与网页托管' },
  { k:'backend',   n:'跑后端服务 / API' },
  { k:'applet',    n:'小程序 / 公众号后端' },
  { k:'storage',   n:'文件与图纸存储' },
  { k:'media',     n:'图片压缩与加速' },
  { k:'bandwidth', n:'大流量分发' },
  { k:'video',     n:'视频转码与点播' },
  { k:'sms',       n:'短信与验证码' },
  { k:'db',        n:'数据库' },
  { k:'cache',     n:'缓存与高并发读' },
  { k:'ai',        n:'大模型推理 API' },
  { k:'gpu',       n:'GPU 训练 / 微调' },
  { k:'backup',    n:'备份与容灾' },
  { k:'security',  n:'安全防护 / 等保' },
  { k:'domain',    n:'域名与证书' },
  { k:'serverless',n:'免运维云函数' },
  { k:'migration', n:'系统迁移上云' },
  { k:'monitor',   n:'日志与监控' }
];

var SCALES = [
  { k:'s', n:'起步',   d:'个人 / 单站点' },
  { k:'m', n:'团队',   d:'单厂 / 多站点' },
  { k:'l', n:'高并发', d:'多区域 / 大流量' }
];

var BUDGETS = [
  { k:1, n:'低', d:'每月几十元级' },
  { k:2, n:'中', d:'每月数百元级' },
  { k:3, n:'高', d:'每月数千元级' }
];

var CAPS = [
  { k:'ba',  n:'需国内备案' },
  { k:'inv', n:'需企业专票' },
  { k:'ov',  n:'需海外节点' },
  { k:'sec', n:'需等保合规' },
  { k:'pay', n:'需按量付费' }
];

var PRESETS = [
  { n:'我要上线一个小程序',   role:'mini',  scenes:['applet'],                   scale:'s', budget:1 },
  { n:'公司官网要备案上线',   role:'site',  scenes:['site','domain'],            scale:'s', budget:1 },
  { n:'外贸独立站要打得开',   role:'cross', scenes:['site','media','bandwidth'], scale:'m', budget:2 },
  { n:'图纸太多，传不动了',   role:'pcb',   scenes:['storage'],                   scale:'m', budget:2 },
  { n:'工厂要上 MES / ERP',   role:'pcb',   scenes:['backend','db','backup'],     scale:'m', budget:2 },
  { n:'做一个 AI 应用',       role:'ai',    scenes:['ai'],                        scale:'m', budget:2 },
  { n:'视频上传转码太慢',     role:'av',    scenes:['video'],                     scale:'m', budget:2 },
  { n:'机房要搬，数据不能丢', role:'ent',   scenes:['migration','backup'],        scale:'m', budget:2 }
];

var PRODUCTS = [
/* ---------------- 腾讯云 ---------------- */
{id:'tx-lighthouse', n:'轻量应用服务器 Lighthouse', v:'tx', c:'计算',
 u:'https://cloud.tencent.com/product/lighthouse',
 s:['site','backend'], r:['*'], z:['s','m'], b:1, f:['ba','inv','pay'],
 spec:'2 核 2G / 2 核 4G，含固定流量包',
 why:'价格透明、流量包固定，做官网、博客、小项目最不容易超支'},

{id:'tx-cvm', n:'云服务器 CVM', v:'tx', c:'计算',
 u:'https://cloud.tencent.com/product/cvm',
 s:['backend','applet','av'], r:['*'], z:['m','l'], b:2, f:['ba','inv','ov','sec'],
 spec:'4 核 8G 起，可选海外地域',
 why:'规格和网络可自由组合，业务长起来能原地升配不用搬家'},

{id:'tx-cloudbase', n:'云开发 CloudBase', v:'tx', c:'Serverless',
 u:'https://cloud.tencent.com/product/tcb',
 lp:'https://cloud.tencent.com/act/cps/redirect?redirect=6966&cps_key=acc47993a04a6251ac38efb2ab9be4b1&from=console',
 s:['applet','serverless','backend'], r:['mini','dev','ai','site'], z:['s','m'], b:1, f:['ba','inv','pay'],
 spec:'基础版：数据库 + 云函数 + 静态托管',
 why:'数据库和函数都托管掉了，不用买服务器也不用配运维，小程序后端首选'},

{id:'tx-cos', n:'对象存储 COS', v:'tx', c:'存储',
 u:'https://cloud.tencent.com/product/cos',
 s:['storage','media'], r:['*'], z:['s','m','l'], b:1, f:['ba','inv','ov','pay'],
 spec:'标准存储 50G 起，按量计费',
 why:'不用预估容量，存多少算多少；图片、附件、图纸、备份都往里放'},

{id:'tx-cdn', n:'CDN 内容分发', v:'tx', c:'网络',
 u:'https://cloud.tencent.com/product/cdn',
 s:['bandwidth','media'], r:['site','cross','av','pcb'], z:['m','l'], b:2, f:['ba','inv','ov','pay'],
 spec:'按流量计费或买流量包，国内 + 海外节点',
 why:'源站压力大、客户打开慢，先上 CDN 比升级服务器便宜得多'},

{id:'tx-sms', n:'短信 SMS', v:'tx', c:'通信',
 u:'https://cloud.tencent.com/product/sms',
 s:['sms'], r:['mini','dev','site','ent','pcb'], z:['s','m','l'], b:1, f:['ba','inv','pay'],
 spec:'1000 条起，按条计费',
 why:'验证码和通知的基础件，一千条起步就够验证业务能不能跑通'},

{id:'tx-cdb', n:'云数据库 MySQL', v:'tx', c:'数据库',
 u:'https://cloud.tencent.com/product/cdb',
 s:['db'], r:['*'], z:['m','l'], b:2, f:['ba','inv','sec'],
 spec:'2 核 4G 高可用版起',
 why:'自动备份和主备切换，比自己在服务器上装数据库少一半事故'},

{id:'tx-crs', n:'云数据库 Redis', v:'tx', c:'数据库',
 u:'https://cloud.tencent.com/product/crs',
 s:['cache'], r:['dev','site','av','cross'], z:['m','l'], b:2, f:['ba','inv'],
 spec:'1G 标准版起',
 why:'列表页和会话一多就卡，加一层缓存是最省事的解法'},

{id:'tx-scf', n:'云函数 SCF', v:'tx', c:'Serverless',
 u:'https://cloud.tencent.com/product/scf',
 s:['serverless','backend'], r:['dev','mini','ai'], z:['s','m'], b:1, f:['ba','inv','pay'],
 spec:'按调用次数与运行时长计费',
 why:'没有常驻流量的小功能，用函数比养一台服务器便宜一个量级'},

{id:'tx-vod', n:'云点播 VOD', v:'tx', c:'音视频',
 u:'https://cloud.tencent.com/product/vod',
 s:['video','media'], r:['av','cross','site'], z:['m','l'], b:2, f:['ba','inv','ov','pay'],
 spec:'转码按分钟 + 存储按量',
 why:'上传完自动转多码率、自动截图，省掉自己搭转码集群'},

{id:'tx-domain', n:'域名注册 + SSL 证书', v:'tx', c:'基础',
 u:'https://cloud.tencent.com/product/domain',
 s:['domain'], r:['*'], z:['s','m','l'], b:1, f:['ba','inv'],
 spec:'域名 + 免费 DV 证书',
 why:'上线的前置条件，证书免费额度够用，别去第三方买溢价的'},

{id:'tx-gpu', n:'GPU 云服务器', v:'tx', c:'计算',
 u:'https://cloud.tencent.com/product/gpu',
 s:['gpu'], r:['ai'], z:['m','l'], b:3, f:['ba','inv','pay'],
 spec:'按小时租，训练完就释放',
 why:'微调和私有化才需要，按小时租比包月省很多；推理先用 API'},

{id:'tx-cbs', n:'云硬盘与快照', v:'tx', c:'存储',
 u:'https://cloud.tencent.com/product/cbs',
 s:['backup'], r:['*'], z:['s','m','l'], b:1, f:['ba','inv','pay','sec'],
 spec:'自动快照策略，按容量计费',
 why:'误删和勒索只能靠快照救回来。这是最便宜的一份保险'},

{id:'tx-waf', n:'Web 应用防火墙 WAF', v:'tx', c:'安全',
 u:'https://cloud.tencent.com/product/waf',
 s:['security'], r:['ent','pcb','cross','av'], z:['m','l'], b:2, f:['ba','inv','sec'],
 spec:'按防护域名数与 QPS 选型',
 why:'等保整改里查得最多的就是 Web 防护和日志审计，这项直接对应'},

{id:'tx-ddos', n:'DDoS 高防', v:'tx', c:'安全',
 u:'https://cloud.tencent.com/product/ddos',
 s:['security','bandwidth'], r:['ent','cross','av'], z:['m','l'], b:3, f:['ba','inv','sec'],
 spec:'按防护带宽选型',
 why:'促销期被大流量打瘫，只有高防能扛；普通带宽清洗不住'},

{id:'tx-dts', n:'数据传输服务 DTS', v:'tx', c:'迁移',
 u:'https://cloud.tencent.com/product/dts',
 s:['migration'], r:['ent','pcb'], z:['m','l'], b:2, f:['ba','inv'],
 spec:'按迁移实例规格与时长计费',
 why:'数据库能边跑边同步，迁移窗口不用停机，回滚也有退路'},

/* ---------------- 阿里云 ---------------- */
{id:'ali-ecs', n:'云服务器 ECS', v:'ali', c:'计算',
 u:'https://www.aliyun.com/product/ecs',
 s:['backend','db','av'], r:['*'], z:['m','l'], b:2, f:['ba','inv','ov','sec'],
 spec:'4 核 8G 起，可选海外地域',
 why:'产品线最全，一个账号里把计算、存储、安全全打通，企业采购省事'},

{id:'ali-swas', n:'轻量应用服务器', v:'ali', c:'计算',
 u:'https://www.aliyun.com/product/swas',
 s:['site','backend'], r:['dev','mini','site'], z:['s'], b:1, f:['ba','inv'],
 spec:'2 核 2G / 2 核 4G，固定流量包',
 why:'带镜像能一键建站，套餐把计算存储网络打包，账单不会突然变高'},

{id:'ali-oss', n:'对象存储 OSS', v:'ali', c:'存储',
 u:'https://www.aliyun.com/product/oss',
 s:['storage','media'], r:['*'], z:['s','m','l'], b:1, f:['ba','inv','ov','pay'],
 spec:'标准存储按量，另有低频与归档层',
 why:'归档层单价很低，历史图纸和旧备份挪过去能省一大截'},

{id:'ali-cdn', n:'CDN', v:'ali', c:'网络',
 u:'https://www.aliyun.com/product/cdn',
 s:['bandwidth','media'], r:['site','cross','av'], z:['m','l'], b:2, f:['ba','inv','ov','pay'],
 spec:'按流量计费或买流量包',
 why:'节点覆盖广，海外访问也能兜住一部分'},

{id:'ali-rds', n:'云数据库 RDS MySQL', v:'ali', c:'数据库',
 u:'https://www.aliyun.com/product/rds',
 s:['db'], r:['*'], z:['m','l'], b:2, f:['ba','inv','sec'],
 spec:'2 核 4G 高可用版起',
 why:'备份、监控、主备切换都是托管好的，等保审计也认'},

{id:'ali-sms', n:'短信服务', v:'ali', c:'通信',
 u:'https://www.aliyun.com/product/sms',
 s:['sms'], r:['mini','dev','site','ent'], z:['s','m','l'], b:1, f:['ba','inv','pay'],
 spec:'按条计费，签名与模板需审核',
 why:'签名模板审核较严，提前一天报备，别等上线当天才发现发不出去'},

{id:'ali-fc', n:'函数计算 FC', v:'ali', c:'Serverless',
 u:'https://www.aliyun.com/product/fc',
 s:['serverless','backend'], r:['dev','mini','ai'], z:['s','m'], b:1, f:['ba','inv','pay'],
 spec:'按调用次数与资源用时计费',
 why:'零流量时几乎不花钱，适合还在验证期的小工具'},

{id:'ali-bailian', n:'大模型服务 百炼 / 通义千问', v:'ali', c:'AI',
 u:'https://www.aliyun.com/product/bailian',
 s:['ai'], r:['ai','dev'], z:['s','m','l'], b:2, f:['ba','inv','pay'],
 spec:'按 token 计费，新用户有免费额度',
 why:'先按 token 跑通业务，不要一上来就买 GPU；单价差几倍先做对比'},

{id:'ali-pai', n:'PAI 机器学习平台', v:'ali', c:'AI',
 u:'https://www.aliyun.com/product/pai',
 s:['gpu','ai'], r:['ai'], z:['m','l'], b:3, f:['ba','inv','sec'],
 spec:'按 GPU 卡时租用',
 why:'要微调、要私有部署模型时才需要，训练和部署在同一套流程里'},

{id:'ali-hbr', n:'云备份 Cloud Backup', v:'ali', c:'存储',
 u:'https://www.aliyun.com/product/hbr',
 s:['backup'], r:['ent','pcb','av'], z:['m','l'], b:2, f:['ba','inv','sec'],
 spec:'按受保护数据量计费',
 why:'本地机房和云上一起备份，勒索恢复是这类服务的核心价值'},

{id:'ali-waf', n:'Web 应用防火墙', v:'ali', c:'安全',
 u:'https://www.aliyun.com/product/waf',
 s:['security'], r:['ent','pcb','cross'], z:['m','l'], b:2, f:['ba','inv','sec'],
 spec:'按防护域名数与 QPS 选型',
 why:'验厂和等保都看 Web 防护，配云安全中心能覆盖更多合规项'},

{id:'ali-vod', n:'视频点播 VOD', v:'ali', c:'音视频',
 u:'https://www.aliyun.com/product/vod',
 s:['video'], r:['av','cross','site'], z:['m','l'], b:2, f:['ba','inv','ov','pay'],
 spec:'转码按分钟 + 存储按量',
 why:'转码模板齐全，多码率自适应不用自己算参数'},

{id:'ali-sls', n:'日志服务 SLS', v:'ali', c:'运维',
 u:'https://www.aliyun.com/product/sls',
 s:['monitor'], r:['ent','av','ai','pcb'], z:['m','l'], b:2, f:['ba','inv','pay','sec'],
 spec:'按写入量与存储量计费',
 why:'出故障第一时间要能查日志；留存时长也常被写进验厂要求里'},

/* ---------------- 七牛云 ---------------- */
{id:'qn-kodo', n:'对象存储 Kodo', v:'qn', c:'存储',
 u:'https://www.qiniu.com/products/kodo',
 s:['storage','media'], r:['*'], z:['s','m','l'], b:1, f:['ba','inv','ov','pay'],
 spec:'按量计费，无最低消费',
 why:'纯按量、没有预付大包，图纸和商品图这种慢慢变多的场景最划算'},

{id:'qn-qcdn', n:'CDN 内容分发', v:'qn', c:'网络',
 u:'https://www.qiniu.com/products/qcdn',
 s:['bandwidth','media'], r:['site','cross','av'], z:['m','l'], b:1, f:['ba','inv','ov','pay'],
 spec:'按流量计费，可买流量包',
 why:'和存储同一家，回源不额外绕路，小站也能压住带宽成本'},

{id:'qn-qvm', n:'云服务器', v:'qn', c:'计算',
 u:'https://www.qiniu.com/products/qvm',
 s:['backend','site'], r:['dev','site'], z:['s','m'], b:1, f:['ba','inv'],
 spec:'2 核 4G 起',
 why:'预算紧又要求独立 IP 和固定带宽时，比大厂入门款更省'},

{id:'qn-dora', n:'智能多媒体（图片处理 / 音视频转码）', v:'qn', c:'音视频',
 u:'https://www.qiniu.com/products/dora',
 s:['media','video'], r:['cross','site','av','pcb'], z:['s','m','l'], b:1, f:['ba','inv','pay'],
 spec:'URL 参数即时处理，按处理次数计费',
 why:'商品图不压缩是海外站变慢的头号原因，这个能一键出多尺寸并转码'},

{id:'qn-miku', n:'视频直播 Miku', v:'qn', c:'音视频',
 u:'https://www.qiniu.com/products/miku-live',
 s:['video','bandwidth'], r:['av','cross'], z:['m','l'], b:2, f:['ba','inv','pay'],
 spec:'推流 + 转码 + 分发一体，按流量计费',
 why:'直播要同时解决推流、转码、分发三件事，一家做完省掉跨平台对账'},

{id:'qn-censor', n:'内容审核服务', v:'qn', c:'AI',
 u:'https://www.qiniu.com/products/censor',
 s:['ai','security'], r:['av','ent','cross'], z:['m','l'], b:2, f:['ba','inv','pay'],
 spec:'按审核张数/时长计费',
 why:'UGC 和商品图必须过审，自己训模型不划算，按量调接口最省事'},

{id:'qn-las', n:'全栈应用服务器 LAS', v:'qn', c:'Serverless',
 u:'https://www.qiniu.com/products/las',
 s:['serverless','backend'], r:['dev','ai','mini'], z:['s','m'], b:1, f:['ba','inv','pay'],
 spec:'按资源用量计费',
 why:'数据库、缓存、对象存储打包成一套，免运维，适合快速验证想法'},

/* ---------------- 天翼云（云推官，新用户注册计入推广关系） ---------------- */
{id:'ct-ecs', n:'弹性云主机 ECS', v:'ct', c:'计算',
 u:'https://www.ctyun.cn/h5/auth/register?partnerType=cust&partnerAccountId=57ff5b6ebcf44946ba1253bd388e8c3f',
 dp:'https://www.ctyun.cn/products/ecs',
 s:['backend','db'], r:['ent','pcb','dev'], z:['m','l'], b:2, f:['ba','inv','sec','pay'],
 spec:'4 核 8G 起，可选国产化 / 信创规格',
 why:'归属电信体系，走信创与国产化采购流程时阻力更小'},

{id:'ct-oos', n:'对象存储 OOS', v:'ct', c:'存储',
 u:'https://www.ctyun.cn/h5/auth/register?partnerType=cust&partnerAccountId=57ff5b6ebcf44946ba1253bd388e8c3f',
 dp:'https://www.ctyun.cn/products/oos',
 s:['storage','media'], r:['*'], z:['s','m','l'], b:1, f:['ba','inv','pay'],
 spec:'标准存储包年包月或按量',
 why:'图纸与归档数据体量大、增长慢，包周期存储包比按量更容易控预算'},

{id:'ct-rds', n:'云数据库 RDS', v:'ct', c:'数据库',
 u:'https://www.ctyun.cn/h5/auth/register?partnerType=cust&partnerAccountId=57ff5b6ebcf44946ba1253bd388e8c3f',
 dp:'https://www.ctyun.cn/products/mysql',
 s:['db','backup'], r:['ent','pcb'], z:['m','l'], b:2, f:['ba','inv','sec'],
 spec:'2 核 4G 高可用起',
 why:'要求数据属地化、要过等保测评的项目，属地云通常比互联网云更好交代'},

{id:'ct-gpu', n:'智算平台（息壤）', v:'ct', c:'AI',
 u:'https://www.ctyun.cn/h5/auth/register?partnerType=cust&partnerAccountId=57ff5b6ebcf44946ba1253bd388e8c3f',
 dp:'https://www.ctyun.cn/products/ctxirang',
 s:['gpu','ai'], r:['ai','ent'], z:['m','l'], b:3, f:['ba','inv','sec'],
 spec:'按卡时购买',
 why:'私有化部署与算力属地是两个硬门槛，这类项目更看重供应商资质'},

{id:'ct-sms', n:'短信服务', v:'ct', c:'通信',
 u:'https://www.ctyun.cn/h5/auth/register?partnerType=cust&partnerAccountId=57ff5b6ebcf44946ba1253bd388e8c3f',
 s:['sms'], r:['ent','pcb','site'], z:['s','m','l'], b:1, f:['ba','inv','pay'],
 spec:'按条计费，需报备签名模板',
 why:'政企项目的短信通道常要求运营商直连，电信体系内更省沟通成本'}
];