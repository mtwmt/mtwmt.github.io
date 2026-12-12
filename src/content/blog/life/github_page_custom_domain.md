---
noindex: true
title: GitHub Pages 設定 Google Domain 個人網域
categories:
  - GitHub
tags:
  - life
  - GitHub
  - Google
date: 2022/02/17
---

隔了好久，終於也買了個人網域啦～
短網址就是爽！

## Google Domain 設定

### DNS 設定

建立兩筆新的記錄

1. 設定四組 IP

   > 185.199.108.153
   > 185.199.109.153
   > 185.199.110.153
   > 185.199.111.153

2. 設定 CNAME 如下圖

<img src="/assets/images/life/github_page_custom_domain/002.jpg"  width=100% />

---

## GitHub 設定

1. 切換到 `Setting` 點選右邊的 `Pages`
2. 設定 Custom domain
3. 都設定好後，等一段時間後，記得回來再 `Enforce HTTPS` 打勾

<img src="/assets/images/life/github_page_custom_domain/001.jpg"  width=100% />
