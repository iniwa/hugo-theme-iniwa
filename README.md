# hugo-theme-iniwa

日本語の技術ブログと月ごとの日記に使える Hugo テーマです。記事の目次、明暗の切り替え、サイト内検索を備えています。Daisuke Tsuji さんの [Robust](https://github.com/dim0627/hugo_theme_robust) をもとに、個人サイト「いにわの欠け耳」と「いにわの庭」向けに作りました。

| 書きたいもの | `params.theme_variant` | トップページ |
| --- | --- | --- |
| 技術メモ、ゲームの記事、制作物の紹介 | `"tech"` | 制作物、「技術」「ゲーム」の記事を各最大3件、新着記事 |
| 写真や出来事を月ごとにまとめた日記 | `"garden"` | 最新の1か月を大きく紹介し、過去の日記を年で絞り込み |

どちらか一方だけで始められます。記事の生成と自サイト内の検索には、CMS や外部の検索サービスは不要です。

> **試す前に**：作者のサイト名やリンクがテンプレートに残っています。ブラウザーで開くと、初期設定では作者のもう一方のサイトに新着情報を問い合わせます。外部通信を避けたい場合は、先に[サイト固有の部分](#サイト固有の部分)を変更してください。

## 最初の1記事を表示する

Git と Hugo Extended を用意します。動作確認版は **Hugo Extended 0.171.0** です。`hugo version` でバージョンと `extended` の表示を確認できます。

### 1. サイトにテーマを追加する

```sh
hugo new site my-site
cd my-site
git init
git submodule add -b main https://github.com/iniwa/hugo-theme-iniwa.git themes/robust-iniwa
```

以降のコマンドはサイトのルートで実行します。すでに Git 管理している Hugo サイトなら最後の行だけ実行します。登録済みの場合は[既存サイトの復元と更新](#既存サイトの復元と更新)へ進んでください。

### 2. 表示形式を選ぶ

新規サイトの `hugo.toml` を次の内容に置き換えます。分割設定を使う場合は `config/_default/hugo.toml` の該当項目に合わせてください。リポジトリ名と設置先の名前が異なるため、`theme` にはディレクトリ名の `robust-iniwa` を指定します。

```toml
baseURL = "https://example.org/"
title = "わたしのノート"
theme = "robust-iniwa"
defaultContentLanguage = "ja"

[params]
  theme_variant = "tech"
  description = "試したことを記録しています。"

[params.author]
  name = "ノートの管理人"

[outputs]
  home = ["HTML", "RSS", "JSON"]
```

日記なら `theme_variant = "garden"` に変更します。公開時は `baseURL` を自分のサイトの URL に変更してください。ナビゲーションや検索はドメイン直下での運用を想定しています。

### 3. 記事を置く

選んだ形式に合わせ、次のどちらかのファイルをディレクトリごと作ります。トップで確認できるよう、例では公開扱いの記事にしています。

**技術ブログ** — `content/tech/hello/index.md`

```markdown
---
title: "はじめての Hugo"
date: 2026-01-15
draft: false
categories: ["技術"]
tags: ["Hugo"]
---

## 試したこと

ローカルで最初の記事を表示しました。
```

「技術」欄に載せるにはカテゴリー名を例と揃えます。新着の絞り込みには先頭のカテゴリーが使われます。ナビの「記事一覧」も使う場合は、`content/articles/_index.md` にタイトルを設定します。一覧の対象は `tech`、`pc`、`game` セクションです。

**日記** — `content/2026/01/index.md`

```markdown
---
title: "2026年1月の日記"
date: 2026-01-31
draft: false
description: "初詣と冬の散歩の記録。"
---

## 1月3日

近所の神社まで歩きました。
```

日記トップの対象は URL が `/2026/01/` のように **西暦4桁・月2桁** になる記事です。最新の判定には記事の `date` が使われます。

### 4. ブラウザーで読む

```sh
hugo server -D
```

端末に表示された URL（通常は `http://localhost:1313/`）を開きます。技術ブログなら「新着記事」、日記なら「最新の日記」から本文へ進めます。`draft: true` の記事は `-D` で生成してもトップの新着や検索には出ません。記事の URL を直接開いてください。

## 自分のサイトに合わせる

サイト側にテーマと同じ相対パスでファイルを置くと、テーマを直接編集せずに上書きできます。まず対象ファイルを `themes/robust-iniwa/` からコピーし、必要な部分を変更します。

### サイト固有の部分

| 変えたいもの | サイト側で編集するファイル |
| --- | --- |
| 配色、余白、本文の読みやすさ | `assets/astra.css`、`assets/reader.css` |
| ヘッダーのメニュー、相手サイトの URL、検索ダイアログ | `layouts/_partials/frame.html` |
| 相手サイトの新着リンク、免責事項、プライバシー、生成 AI に関する表記 | `layouts/_partials/end.html` |
| 別サイトの新着取得と横断検索 | `assets/reader.js` |
| カテゴリー名、特集、制作物欄、日記の Twitch リンク | `layouts/list.html` |
| プロフィールの表示とリンク先 | `layouts/_partials/profile-card.html` |

単独運用では `reader.js` の `json(peer + '/latest.json')` で始まる新着取得処理を外し、検索先を `location.origin` だけにします。ヘッダーの相手サイトへのリンクと「両サイトから探す」、フッターの新着欄も合わせて外します。プロフィールの `/about_me/` など、リンク先のページはサイト側で用意するか、メニューから外してください。

### プロフィール、リンク集、制作物

名前と紹介文には設定例の `params.author.name` と `params.description` が使われます。詳しく設定する場合は、サイトに `data/cms_settings.toml` を作ります。手書きで管理でき、同名のプロフィール項目はこちらが優先されます。

```toml
[profile]
  name = "山田"
  intro = "休日に小さなツールを作っています。"

[[links]]
  title = "プロフィール"
  url = "/about_me/"

[[works]]
  title = "最初の制作物"
  path = "/tech/hello"
  caption = "制作の記録を読む"
```

`works.path` はサイト内の公開記事を指します。独立した一覧ページを作る場合は `content/works/_index.md`、リンク集には `content/links/_index.md` を用意します。

### 検索と画像

- **検索**：設定例の `outputs.home` にある `JSON` で `/index.json` を生成します。本文も含む公開ファイルです。`noindex: true` または `indexable: false` で検索対象から外せますが、記事自体へのアクセスは制限されません。別ドメインも検索する場合は相手側の JSON と CORS の許可が必要です。
- **記事画像**：`index.md` の隣に `cover.jpg` を置き、本文には `![冬の散歩道](cover.jpg)`、記事冒頭の設定には `thumbnail: "cover.jpg"` と書くと一覧にも使えます。
- **SNS の共有画像（OGP）**：外部生成を使わない場合は `thumbnail`、`image` の順で記事画像を探し、なければ `params.author.thumbnail`、最後に同梱の `images/default.jpg` を使います。

## 既存サイトの復元と更新

サイト側の Git コミットがテーマのバージョンを固定します。初回は表示を確認したら次のように登録します。設定や記事もサイト側で管理してください。

```sh
git add .gitmodules themes/robust-iniwa
git commit -m "Add hugo-theme-iniwa"
```

**既存のチェックアウトを復元する**には、サイトが記録したコミットを取得します。

```sh
git submodule sync -- themes/robust-iniwa
git submodule update --init -- themes/robust-iniwa
```

**固定先を更新する**には、テーマ内に未保存の変更がないことを確認し、`COMMIT` を公開済みの `main` 上の採用したいコミット SHA に置き換えます。

```sh
git -C themes/robust-iniwa fetch origin main
git -C themes/robust-iniwa checkout --detach COMMIT
hugo --environment production --printPathWarnings
```

サイト側の上書きが優先されるため、テーマに取り込まれた一時的な上書きは差分を確認して整理します。`hugo server -D` で表示を確認したら、サイト側で新しい固定先を記録します。

```sh
git add themes/robust-iniwa
git commit -m "Update hugo-theme-iniwa pin"
```

## 作者のサイトで使っている任意の連携

- **アクセス解析**：Google Analytics や Umami を設定する場合、`config/production/config.toml` の `[params]` に `analytics_host = "example.org"` のように本番ホスト名を指定します。HTTPS かつホスト名が完全一致する場合だけ読み込むため、本番設定で生成した別ホストのプレビューや localhost では読み込みません。
- **外部コンテンツ**：Memos は `params.memos_url`、Google Fonts は `params.googlefonts` で指定します。利用する場合だけ自分のサービスに合わせて設定してください。
- **OGP の事前生成**：作者の Cloudflare Pages 環境では Node.js とサイト側のビルド設定を用意し、サイトルートで `node themes/robust-iniwa/scripts/build-pages.mjs` を実行します。対象コミットの画像マニフェストを検証してから Hugo を起動します。マニフェストの不足や不正はビルドエラーになります。別途 `params.og_worker_url` を指定した環境では、マニフェスト画像がない場合に Worker を利用できます。通常のローカル表示は上記の Hugo コマンドだけで行えます。

## Robust からの変更点

| 区分 | 対象 | 内容 |
| --- | --- | --- |
| [mod] | `layouts`、`assets` | 記事レイアウト、2種類の表示形式、ショートコード、スタイルのフィンガープリント付与 |
| [new] | `assets/js`、`static/js` | 任意の閲覧行動計測、Memos 連携、ツールチップ |
| [new] | `scripts` | OGP マニフェストの検証とテスト |

## ライセンスとクレジット

[MIT ライセンス](LICENSE.md) © 2016 Daisuke Tsuji / © 2019 Ress

- 既定画像 `static/images/default.jpg` は [Robust](https://github.com/dim0627/hugo_theme_robust) に由来します。
- Fonticons, Inc. による [Font Awesome Free 6.7.2](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2/svgs) のアイコンは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) に基づき使用しています。インライン表示用テンプレートでは、元のパスと `viewBox` を維持し、ラッパー、クラス、塗り（`fill`）、アクセシビリティ属性を変更しています。
