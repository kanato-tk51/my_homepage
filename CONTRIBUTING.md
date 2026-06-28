# Contributing

このリポジトリは個人ホームページ用のpublicリポジトリです。

## ブランチ

- `main` は本番公開用ブランチです。
- `main` への直接pushはせず、作業ブランチからPull Requestで取り込みます。
- 作業ブランチ名は `feature/*`, `fix/*`, `docs/*`, `content/*` を基本にします。

## Pull Request

- 変更は小さめに分けます。
- デザイン変更、コンテンツ追加、設定変更はなるべく別PRにします。
- merge前にCIとpreviewを確認します。

## チェック

PRでは以下が通る状態を目指します。

- `npm run check`
- `npm run build`

## Secrets

APIキー、トークン、認証情報、個人住所、非公開メールアドレス、管理画面の情報はcommitしません。
