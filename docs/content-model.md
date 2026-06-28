# コンテンツモデル

## 方針

プロフィール、制作物、技術記事、活動履歴を構造化して管理する。文章中心の情報はMDX、単純な固定データはTypeScriptファイルで管理する。

## Profile

`src/data/profile.ts` で管理する。

- `name`
- `handle`
- `role`
- `bio`
- `location`

## Social Links

`src/data/social-links.ts` で管理する。

- `name`
- `url`
- `label`

## Articles

`src/content/articles/` にMDXで追加する。

- `title`
- `description`
- `publishedAt`
- `updatedAt`
- `tags`
- `externalUrl`
- `draft`

## Works

`src/content/works/` にMDXで追加する。

- `title`
- `description`
- `role`
- `period`
- `technologies`
- `repositoryUrl`
- `demoUrl`
- `featured`

## Activities

`src/content/activities/` にMDXで追加する。

- `title`
- `date`
- `category`
- `url`
- `description`
- `tags`

## 外部コンテンツ

- Zenn: RSSで取得する候補
- Qiita: APIまたは手動リンクで扱う候補
- GitHub: 代表的なリポジトリは手動選定し、必要ならREST APIで補助情報を取得する

初期実装では外部APIへの依存を増やしすぎず、手動管理を基本にする。
