# 0003. 公開基盤とドメイン管理の選定

日付: 2026-06-28
ステータス: 採用

## 背景

このサイトは小規模な個人サイトとして公開する。ドメイン取得、DNS、SSL、CDN、ホスティングをなるべく一貫して扱い、Cloudflareの基本的な運用も学べる構成にしたい。

## 決定

Cloudflare Workersでサイトを公開し、Cloudflare Registrarで独自ドメインを取得する。DNSはCloudflare DNSで管理する。

## 理由

- 小規模な静的コンテンツ配信と相性がよい。
- ドメイン、DNS、SSL、CDN、ホスティングをCloudflareに集約できる。
- Cloudflare Registrarは更新料を見ながら安めのドメインを選びやすい。
- 将来的にWorkersで軽いAPI、リダイレクト、外部コンテンツ取得などを追加できる。
- Vercelより少し設定を理解する必要があるが、DNSやCDNの実務感が身につく。

## 比較した候補

- Vercel: フロントエンドのデプロイ体験は非常に良いが、今回はCloudflareのドメイン/DNS/Workersを使う方針を優先する。
- Netlify: 静的サイト運用には良いが、Cloudflareに寄せる構成を優先する。
- GitHub Pages: 最小構成には向くが、独自ドメイン、DNS、CDN、将来拡張まで考えるとCloudflareの方が学びが多い。

## ドメイン方針

- `.page`, `.dev`, `.com`, `.me` を中心に検討する。
- 初年度価格ではなく、2年目以降の更新料を重視する。
- ドメイン名はpublic repoに書いてよい。
- 管理アカウント、請求情報、セキュリティ情報はpublic repoに書かない。

## 影響

- `wrangler` とCloudflare用設定を追加する。
- `main` ブランチへのmerge後にCloudflare Workersへ本番反映する運用にする。
- Cloudflare固有の設定は必要最小限にして、将来ほかのホスティングへ移れる余地は残す。
