# Kanato Takahashi Homepage

かなとの個人ホームページ用リポジトリです。プロフィール、制作物、技術記事、活動履歴を掲載するコンテンツサイトとして運用します。

## 技術スタック

- Astro
- TypeScript
- Tailwind CSS v4
- MDX
- Astro Content Collections
- lucide
- Cloudflare Workers
- Cloudflare Registrar / Cloudflare DNS

技術選定の理由は [docs/adr/0001-site-stack.md](docs/adr/0001-site-stack.md) に記録しています。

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

Cloudflare Workersにデプロイします。

```bash
npm run deploy
```

公開・ドメイン運用の方針は [docs/adr/0003-hosting-and-domain.md](docs/adr/0003-hosting-and-domain.md) を参照してください。

## ドキュメント

- [リポジトリ運用ルール](docs/repository-policy.md)
- [コンテンツモデル](docs/content-model.md)
- [デザイン方針](docs/design-direction.md)
- [運用メモ](docs/operations.md)
- [ロードマップ](docs/roadmap.md)
