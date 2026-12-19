---
title: 日区 Google AI / Gemini 大学生专属优惠申请教程
date: 2026-12-19
category: 学习笔记
summary: 整理日区 Google AI 学生优惠三档方案、账号切区、绑卡与官方验证的完整图文步骤及避坑提示
---

> 适用对象：符合 Google 官方大学生优惠资格的真实在读高校学生
>
> 整理时间：2026-12 / 页面价格以 Google One 实时展示为准
>
> 范围说明：仅含地区配置、绑卡与官方学生验证步骤（截图已脱敏）

## 核心网址速查

先收藏下面五个入口，整个流程只在官方页面之间跳转即可完成。

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
<table style="width:100%;border-collapse:collapse;margin:1.6em 0;font-size:13.5px;line-height:1.7;">
  <thead>
    <tr>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;white-space:nowrap;">用途</th>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;">入口链接</th>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;">说明</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;">学生优惠申请入口</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);white-space:nowrap;"><a href="https://one.google.com/ai-student">one.google.com/ai-student</a></td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--muted);">查看日区三档方案并进入官方资格验证</td>
    </tr>
    <tr>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;">Google 付款中心</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);white-space:nowrap;"><a href="https://payments.google.com/">payments.google.com</a></td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--muted);">核对国家/地区（日本 JP）、关闭旧资料、绑卡</td>
    </tr>
    <tr>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;">删除 Google 服务</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);white-space:nowrap;"><a href="https://myaccount.google.com/deleteservices">myaccount.google.com/deleteservices</a></td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--muted);">必要时单独移除 Google Pay（已去除个人 <code>rapt</code> 参数）</td>
    </tr>
    <tr>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;">Play 商店设置</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);white-space:nowrap;"><a href="https://play.google.com/settings">play.google.com/settings</a></td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--muted);">确认账号关联地区状态，避免跨区报错</td>
    </tr>
    <tr>
      <td style="padding:9px 10px;color:var(--text);white-space:nowrap;">网络环境准备</td>
      <td style="padding:9px 10px;white-space:nowrap;"><a href="https://kitty.fo/register?invite=6PX9QPSF">日本节点入口</a></td>
      <td style="padding:9px 10px;color:var(--muted);">按需自备干净稳定的日本（JP）地区网络环境</td>
    </tr>
  </tbody>
</table>
</div>

## 日区三档学生方案对比

使用日本节点且账号归属日区时，打开 [Google One 学生优惠页](https://one.google.com/ai-student) 会看到三档可选方案，货币单位显示为 `JP¥`。

<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
<table style="width:100%;border-collapse:collapse;margin:1.6em 0;font-size:13.5px;line-height:1.7;">
  <thead>
    <tr>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;white-space:nowrap;">方案</th>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;white-space:nowrap;">学生优惠价</th>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;white-space:nowrap;">存储空间</th>
      <th style="text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);color:var(--ink);font-weight:700;">主要权益</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;"><strong>Google AI Plus</strong></td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--accent-dark);white-space:nowrap;">JP¥0/月（原价 JP¥725）</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;">400 GB</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--muted);">免费畅享 12 个月，含更多 Gemini / NotebookLM / 创作权限</td>
    </tr>
    <tr>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;"><strong>Google AI Pro</strong></td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--accent-dark);white-space:nowrap;">JP¥720/月（原价 JP¥2,900）</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--text);white-space:nowrap;">5 TB</td>
      <td style="padding:9px 10px;border-bottom:1px solid var(--line);color:var(--muted);">优惠 75%、最长 4 年，含 Google Antigravity 与开发者高级权限</td>
    </tr>
    <tr>
      <td style="padding:9px 10px;color:var(--text);white-space:nowrap;"><strong>Pro + YouTube 套装</strong></td>
      <td style="padding:9px 10px;color:var(--accent-dark);white-space:nowrap;">JP¥1,280/月（原价 JP¥4,180）</td>
      <td style="padding:9px 10px;color:var(--text);white-space:nowrap;">5 TB</td>
      <td style="padding:9px 10px;color:var(--muted);">优惠 69%、最长 4 年，包含上方全部 Pro 权益 + YouTube Premium</td>
    </tr>
  </tbody>
</table>
</div>

![Google One 日区大学生专属优惠三档方案界面](/images/gemini-student-jp/01-student-offers.png)

*上图：日区账号打开 `one.google.com/ai-student` 后看到的三档方案页面（价格与期限以官方实时标价为准）。*

## 完整图文操作步骤

### 1. 准备稳定的日本地区网络环境

先切换至干净、稳定的日本（JP）节点，确认访问 Google 服务时识别的地区为日本。

建议使用**独立的 Chrome 浏览器配置文件**登录目标 Google 账号，减少多账号 Cookie 串扰导致页面显示非日区币种。

### 2. 检查 Google 付款资料地区

打开 [Google 付款中心](https://payments.google.com/)，点击顶部导航栏的 **「设置」**，在 **「支付资料」** 卡片里查看 **「国家/地区」** 一栏：

- 如果已经显示 **`日本 (JP)`**，直接跳到第 4 步绑卡。
- 如果显示为其他国家/地区，先按第 3 步清理旧区支付资料再重建日区资料。

![Google 付款中心设置页面，查看支付资料的国家或地区是否为日本 (JP)](/images/gemini-student-jp/02-payments-settings.png)

*上图：付款中心「设置」页顶部，重点核对「国家/地区」是否已显示为 `日本 (JP)`（图中 ID 与姓名已脱敏）。*

### 3. 旧区账号切区清理（仅非日区账号需要）

> 操作前提醒：关闭支付资料或移除 Google Pay 之前，请先确认账号里没有重要未到期订阅或待结算余额。

**3.1 关闭旧支付资料**：在付款中心「设置」页一直滑到最底部，找到 **「支付资料状态」**，点击 **「关闭支付资料」** 并按页面提示确认。

![Google 付款中心设置页底部，点击关闭支付资料](/images/gemini-student-jp/03-close-payment-profile.png)

*上图：滑到付款中心「设置」页底部即可看到「关闭支付资料」入口（图中联系人邮箱已脱敏）。*

**3.2 清理 Google Pay 服务残留（按需）**：若关闭后申请时仍提示跨区，打开 [删除 Google 服务](https://myaccount.google.com/deleteservices)，在列表里找到 **Google Pay**，点击右侧垃圾桶图标单独移除。

![Google 删除服务页面，仅移除 Google Pay 切勿误删 Gmail 或 YouTube](/images/gemini-student-jp/04-delete-services.png)

*上图：只点 **Google Pay** 右侧的垃圾桶图标，**切勿误点 YouTube 或 Gmail**。*

**3.3 核对 Play 商店地区**：打开 [Google Play 设置](https://play.google.com/settings)，滑到下方 **「国家/地区和个人资料」**，确认当前选中区域为日本。

![Google Play 商店设置页，确认国家/地区和个人资料为日本](/images/gemini-student-jp/06-play-settings.png)

*上图：Play 设置页底部的「国家/地区和个人资料」，确保已关联到日本（图中姓名已脱敏）。*

### 4. 绑定支持外币结算的支付方式

切换到付款中心顶部的 **[支付方式](https://payments.google.com/gp/w/home/paymentmethods)** 页面：

1. 点击右侧 **「+ 添加支付方式」**，绑定支持日元或国际结算的 **Mastercard** / **Visa** 银行卡。
2. 账单国家/地区选择 **日本（JP）**，填写规范的日本邮编与地址信息。
3. 保存后回到列表，确认卡片已出现在「Google 钱包中的支付方式」中。

![Google 付款中心的支付方式管理页面](/images/gemini-student-jp/05-payment-methods.png)

*上图：绑定完成后可在「Google 钱包中的支付方式」里看到卡片信息（图中尾号与到期日已脱敏）。*

### 5. 完成官方学生验证并确认额度生效

1. 打开 [Gemini 学生优惠申请入口](https://one.google.com/ai-student)，确认页面货币单位已显示为 **`JP¥`**。
2. 挑选适合自己的方案（入门选 **Google AI Plus** 免费 12 个月，长期高频使用选 **Google AI Pro**），点击蓝色按钮 **「获取学生优惠」**（或「购买学生套装」）。
3. 按跳转页面的官方审核指引，使用**本人真实有效的高校学生身份、校园邮箱或官方认可的在读证明材料**完成资格验证。
4. 验证通过后返回 Google One 确认付款方式并完成订阅，随后可进入 Gemini 用量页面确认会员标识与额度状态。

![Gemini 用量限额页面，确认 PRO 会员权益与用量状态已生效](/images/gemini-student-jp/07-gemini-usage-pro.png)

*上图：订阅生效后的 Gemini「用量限额」界面，顶部会显示对应方案标识（如 `PRO`，图中左下角头像已脱敏）。*

## 踩坑与隐私安全提示

> 1. 自动续费提醒：12 个月免费期或学生折扣期结束后将按原价自动续费。如果后续不再使用，记得提前到付款中心的「订阅及服务」里取消自动续费。
>
> 2. 不要分享带 `rapt=` 的链接：访问 `myaccount.google.com/deleteservices` 时地址栏会自动附带 `rapt=...` 参数，这属于个人临时安全认证令牌。对外发笔记或贴评论时务必截断，只保留 `https://myaccount.google.com/deleteservices`。
>
> 3. 截图与录屏先脱敏：整理教程或发群求助前，务必遮挡「支付资料 ID」「真实姓名」「邮箱地址」「银行卡尾号/有效期」和头像等敏感信息。

## 总结

整个日区学生优惠申请流程的核心就三件事：**网络与账号地区统一为日本（JP）**、**备好支持外币结算的银行卡**、**通过官方渠道完成真实学生身份验证**。按照上面五步走下来，基本不会遇到跨区或支付资料冲突报错。

---

*本文整理自配套制作的《日区 Gemini 学生优惠操作指南》，配图均为脱敏后的界面示意，具体资格规则与定价以 Google 官方最新说明为准。*
