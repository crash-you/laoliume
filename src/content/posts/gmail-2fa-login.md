---
title: "谷歌邮箱 2FA 登录教程"
description: "登录 Gmail 时，输完密码还要填六位验证码？跟着四张图打开邮箱、输入密码、获取 2FA 验证码，再回到 Google 登录页完成验证。"
date: 2026-11-29
slug: "gmail-2fa-login"
topic: "google"
published: true
---

登录 Gmail，输完密码，页面又问你要一个六位数？如果屏幕上写着「Google Authenticator」，这个码要从绑定邮箱的身份验证器里取。先留着登录页面，拿到码还要回来填。

## 1. 打开 Gmail

在浏览器打开 Gmail。如果看到下图这样的介绍页，点右上角的 **Sign in（登录）**。如果已经看到邮箱输入框，直接往下走。[打开 Gmail 官网](https://mail.google.com/)

![Gmail 官网右上角的 Sign in 登录入口](/images/gmail-2fa-login/open-gmail.jpg)

## 2. 输入邮箱和密码

在 **Email or phone** 一栏填完整的 Gmail 地址，点 **Next（下一步）**。核对下一页显示的账号，输入这个邮箱的密码，再点 **Next**。

![Google 登录的两步界面，上图填写邮箱，下图填写密码](/images/gmail-2fa-login/email-and-password.jpg)

## 3. 获取六位验证码

如果手机已经绑好了 Google 身份验证器，打开应用，找到这个邮箱，读出旁边的六位数字就行。[Google 身份验证器使用说明](https://support.google.com/accounts/answer/1066447?hl=zh-Hans)

下图演示 2FA.FUN 的网页取码操作。把演示用的 2FA 密钥填入上方输入框，点 **获取验证码**，再点结果里的 **复制**。旁边显示的是剩余秒数。快到零时，等下一组数字出现再复制。[图中工具 2FA.FUN](https://2fa.fun/)

[![放大查看 2FA.FUN 取码界面，红箭头标出了网址、密钥输入框和验证码复制按钮](/images/gmail-2fa-login/get-code.png)](/images/gmail-2fa-login/get-code.png "查看原尺寸截图")

**2FA 密钥可以反复生成新码。** 自己日常用的邮箱，把密钥保存在自己的验证器里。邮箱密码只填在 Google 登录页。

## 4. 回到 Google 登录页填写验证码

切回刚才的 **2-Step Verification（两步验证）** 页面，把六位数字填进 **Enter code**，点 **Next**。验证通过后就能继续进入 Gmail。如果页面提示验证码过期，取最新的一组再填一次。

![Google 两步验证页的 Enter code 输入框和 Next 按钮](/images/gmail-2fa-login/enter-code.jpg)

登录步骤和三张 Gmail 界面图参考[《谷歌邮箱使用2FA登录教程》](https://accs88.com/archives/jc1345)。
