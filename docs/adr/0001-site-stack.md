# 0001. サイト基盤の技術選定

日付: 2026-06-28
ステータス: 採用

## 背景

このサイトは、プロフィール、SNSリンク、GitHub、技術記事、活動履歴を見せるための個人サイトである。ログイン、DB、管理画面を持つWebアプリではない。

判断軸は以下とする。

- 表示が速い
- 運用が軽い
- 記事や活動を増やしやすい
- GitHub、Zenn、Qiitaとつなぎやすい
- 後から拡張できる

## 決定

Astro + TypeScript + Tailwind CSS v4 + MDX + Astro Content Collections + lucide を採用する。

## 理由

- Astroはコンテンツ中心の静的サイトに向いている。
- TypeScriptにより、プロフィール、記事、活動履歴などのデータ構造を安全に扱える。
- Tailwind CSS v4は、モダンな見た目を素早く整えやすい。
- MDXにより、記事や活動紹介の中に独自コンポーネントを埋め込める。
- Astro Content Collectionsにより、記事や活動履歴のメタデータを型安全に管理できる。
- lucideは軽量で統一感のある線画アイコンを使える。

## 補足

2026-06-28時点では、`@lucide/astro` はAstro 7をpeer dependencyに含めていない。そのため初期設定ではAstro 7との互換性を優先し、`lucide-astro` を使用する。`@lucide/astro` がAstro 7に対応したら移行を検討する。

## 比較した候補

- Next.js: 強力だが、今回の用途にはやや大きい。
- SvelteKit: 良い選択肢だが、Svelte前提の構成になる。
- Nuxt: Vueを中心にしたい場合は有力だが、今回はAstroを優先する。
- Eleventy: 軽量だが、コンポーネントベースのUI開発ではAstroの方が扱いやすい。
- Hugo: 大量記事を扱う静的サイトに強いが、今回の開発体験とは少しずれる。
- 素のCSS: 可能だが、Tailwindの方がデザイン調整を速く進めやすい。
- 外部CMS: 後から導入可能だが、初期段階では不要。

## 影響

- サイトは静的で高速に保ちやすい。
- 将来的にReactコンポーネントや外部API連携を追加できる。
- Astroのディレクトリ構成とContent Collectionsの設計に従う。
- Tailwindのクラス設計がHTML/コンポーネントに近い場所へ寄る。
