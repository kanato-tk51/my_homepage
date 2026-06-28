# 運用メモ

## 開発

```bash
npm install
npm run dev
```

## チェック

```bash
npm run check
npm run build
```

## デプロイ

Cloudflare Workersへデプロイする。

```bash
npm run deploy
```

`main` ブランチを本番公開用ブランチとし、Pull Requestではpreviewを確認する。

## ドメイン

- 独自ドメインをCloudflare Registrarで取得する。
- DNSはCloudflare DNSで管理する。
- ドメイン候補は `.page`, `.dev`, `.com`, `.me` を中心に検討する。
- 初年度価格ではなく、2年目以降の更新料を重視する。

## コンテンツ更新

- 技術記事は `src/content/articles/` に追加する。
- 制作物は `src/content/works/` に追加する。
- 活動履歴は `src/content/activities/` に追加する。
- プロフィールやSNSリンクは `src/data/` に追加する。

## 秘密情報

APIキー、トークン、Cloudflareの管理情報、個人住所、非公開メールアドレスはリポジトリに置かない。
