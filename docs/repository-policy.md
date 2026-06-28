# リポジトリ運用ルール

## 方針

このリポジトリはpublicな個人ホームページとして運用する。`main` ブランチは常に本番公開可能な状態に保つ。

## ブランチ

- `main`: 本番公開用
- `feature/*`: 機能追加
- `fix/*`: 不具合修正
- `docs/*`: ドキュメント追加・修正
- `content/*`: 記事、制作物、活動履歴の追加・修正
- `chore/*`: 依存関係、設定、CIなどのメンテナンス

## Pull Request

- `main` への直接pushはしない。
- 作業ブランチからPull Requestを作成する。
- PR単位は小さく保つ。
- デザイン変更、コンテンツ追加、設定変更はなるべく分ける。
- merge前にCIとCloudflareのpreviewを確認する。

## チェック

PRでは以下を確認する。

```bash
npm run check
npm run build
```

## デプロイ

- `main` は本番公開用ブランチとする。
- `main` へのmerge後、Cloudflare Workersへ本番反映する。
- Pull Requestではpreviewを確認する。

## 技術選定

- 重要な技術選定や方針変更は `docs/adr/` に記録する。
- ADRは「背景」「決定」「理由」「比較した候補」「影響」を書く。
- 決定が変わった場合は既存ADRを書き換えず、新しいADRで置き換え理由を残す。

## Public Repositoryで扱わない情報

以下はcommitしない。

- APIキー、トークン、認証情報
- `.env`, `.dev.vars` などのローカル環境変数
- CloudflareやGitHubの管理アカウント情報
- 個人住所、電話番号、非公開メールアドレス
- 請求情報、バックアップコード、セキュリティ設定の詳細

ドメイン名、公開URL、公開SNSリンクは公開情報として扱ってよい。

## GitHub側で設定すること

`main` ブランチには以下の保護ルールを設定する。

- Require a pull request before merging
- Require status checks to pass before merging
- Restrict force pushes
- Restrict deletions
