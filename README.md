# hugo-theme-iniwa

日本語の技術ブログと月ごとの日記に使える Hugo テーマです。記事の目次、明暗の切り替え、サイト内検索を備えています。Daisuke Tsuji さんの [Robust](https://github.com/dim0627/hugo_theme_robust) をもとに、個人サイト「いにわの欠け耳」と「いにわの庭」向けに作りました。

| 書きたいもの | `params.theme_variant` | トップページ |
| --- | --- | --- |
| 技術メモ、ゲームの記事、制作物の紹介 | `"tech"` | 特集（条件付き）、制作物、「技術」「ゲーム」の記事を各最大3件、新着記事の絞り込み |
| 写真や出来事を月ごとにまとめた日記 | `"garden"` | 最新の1か月を大きく紹介し、過去の日記を年で絞り込み |

どちらか一方だけで始められます。記事の生成と自サイト内の検索には、CMS や外部の検索サービスは不要です。

> **試す前に**：作者のサイト名やリンクがテンプレートに残っています。ブラウザーで開くと、初期設定では作者のもう一方のサイトに新着情報を問い合わせます。外部通信を避けたい場合は、先に[サイト固有の部分](#サイト固有の部分)を変更してください。

## 2つの表示形式を実画面で見る

同じテーマでも、`params.theme_variant` を変えるとトップページと記事ページの構成・配色が変わります。ここでは両モードを実画面で比較します。

掲載している画像は、このテーマと公開可能な日本語サンプルサイト（架空の人物・記事・画像）を **Hugo Extended 0.171.0** でローカル生成し、実ブラウザーで撮影したものです。実際のサイトや CMS の画面ではなく、テーマの見た目を変える上書きも使っていません。画像をクリックすると原寸で開きます。

### デスクトップ表示（ライト）

| tech（`theme_variant = "tech"`） | garden（`theme_variant = "garden"`） |
| --- | --- |
| [![サンプル技術ノートのトップページ（デスクトップ・ライト）。特集、制作物、技術、ゲーム、新着記事が並ぶ](docs/screenshots/tech-home-desktop-light.png)](docs/screenshots/tech-home-desktop-light.png) | [![サンプル庭日記のトップページ（デスクトップ・ライト）。最新の日記、カバー、過去の日記を年別に選ぶボタンが並ぶ](docs/screenshots/garden-home-desktop-light.png)](docs/screenshots/garden-home-desktop-light.png) |
| トップ。特集（条件付き）、制作物、技術・ゲームの各3件、絞り込み付きの新着記事、右サイドバーのプロフィール・カテゴリー・人気記事。 | トップ。最新の日記をカバー付きで大きく表示し、過去の日記を年ボタンで切り替える。抜粋とカバー付きの一覧。 |
| [![はじめての Hugo の記事ページ（デスクトップ・ライト）。右サイドバーにプロフィールと目次があり、本文にコードと画像がある](docs/screenshots/tech-article-desktop-light.png)](docs/screenshots/tech-article-desktop-light.png) | [![2026年3月のサンプル日記の記事ページ（デスクトップ・ライト）。カバー画像と目次、暖色系の本文がある](docs/screenshots/garden-article-desktop-light.png)](docs/screenshots/garden-article-desktop-light.png) |
| 記事。ヘッダー画像、タグ、目次（右サイドバー）。本文のコードにはコピーボタンが付く。 | 記事。表紙のカバー画像、タグ、目次。garden は暖色系の配色と明朝体の見出しになる。 |

### スマートフォン幅（390px・ライト）

| tech | garden |
| --- | --- |
| [![サンプル技術ノートのトップページ（スマートフォン幅・ライト）。ナビゲーションがメニューボタンに畳まれ、特集と制作物が1列で並ぶ](docs/screenshots/tech-home-mobile-light.png)](docs/screenshots/tech-home-mobile-light.png) | [![サンプル庭日記のトップページ（スマートフォン幅・ライト）。最新の日記のカバー画像が本文の下に縦積みになる](docs/screenshots/garden-home-mobile-light.png)](docs/screenshots/garden-home-mobile-light.png) |
| トップ。ヘッダーはメニューボタン・検索・明暗切替だけになり、特集と制作物は1列表示。 | トップ。最新の日記はカバー画像が本文の下に縦積みになり、年ボタンと抜粋が続く。 |
| [![はじめての Hugo の記事ページ（スマートフォン幅・ライト）。目次が本文の直前に移動して表示される](docs/screenshots/tech-article-mobile-light.png)](docs/screenshots/tech-article-mobile-light.png) | [![2026年3月のサンプル日記の記事ページ（スマートフォン幅・ライト）。カバー画像の下、本文の直前に目次が表示される](docs/screenshots/garden-article-mobile-light.png)](docs/screenshots/garden-article-mobile-light.png) |
| 記事。プロフィールと目次は1列に収まり、目次は本文の直前に移動する。 | 記事。カバー画像の下に目次と本文が続く。横スクロールは出ない。 |

### ダークモード（デスクトップ）

OS がダーク配色のときの初期表示です（ヘッダーのボタンでライトとダークを切り替えられます）。

| tech | garden |
| --- | --- |
| [![サンプル技術ノートのトップページ（デスクトップ・ダーク）。紺色の背景に青系のアクセント](docs/screenshots/tech-home-desktop-dark.png)](docs/screenshots/tech-home-desktop-dark.png) | [![サンプル庭日記のトップページ（デスクトップ・ダーク）。茶色の背景に暖色系のアクセント](docs/screenshots/garden-home-desktop-dark.png)](docs/screenshots/garden-home-desktop-dark.png) |
| トップ。tech は紺色の背景と青系のアクセント。 | トップ。garden は茶色の背景と暖色系のアクセント。 |
| [![はじめての Hugo の記事ページ（デスクトップ・ダーク）](docs/screenshots/tech-article-desktop-dark.png)](docs/screenshots/tech-article-desktop-dark.png) | [![2026年3月のサンプル日記の記事ページ（デスクトップ・ダーク）](docs/screenshots/garden-article-desktop-dark.png)](docs/screenshots/garden-article-desktop-dark.png) |
| 記事。コードや目次も暗色の配色に切り替わる。 | 記事。暖色系の暗色表示になる。 |

<details>
<summary>絞り込みの例を見る（tech の記事一覧・garden の年別表示）</summary>

| tech：記事一覧のカテゴリーとタグの絞り込み | garden：過去の日記の年別切り替え |
| --- | --- |
| [![記事一覧でカテゴリー「技術」とタグ「Hugo」を選んだ画面。2件に絞り込まれ、件数が表示される](docs/screenshots/tech-articles-filter.png)](docs/screenshots/tech-articles-filter.png) | [![過去の日記で2025年を選んだ画面。2025年の日記4件がカバー付きで表示される](docs/screenshots/garden-year-filter.png)](docs/screenshots/garden-year-filter.png) |
| カテゴリーとタグを組み合わせると2件に絞り込まれます。「タグで絞り込む」は複数選択できます。 | 年ボタンを押すと、その年の過去の日記だけが表示されます。初期表示は最新の年です。 |

</details>

## 最初の1記事を表示する

Git と Hugo Extended を用意します。動作確認版は **Hugo Extended 0.171.0** です（`theme.toml` の `min_version` も 0.171.0）。`hugo version` でバージョンと `extended` の表示を確認できます。

### 1. サイトにテーマを追加する

```sh
hugo new site my-site
cd my-site
git init
git submodule add -b main https://github.com/iniwa/hugo-theme-iniwa.git themes/hugo-theme-iniwa
```

以降のコマンドはサイトのルートで実行します。すでに Git 管理している Hugo サイトなら最後の行だけ実行します。登録済みの場合は[既存サイトの復元と更新](#既存サイトの復元と更新)へ進んでください。

> **以前の設置先を使っている場合**：以前の案内では設置先を `themes/robust-iniwa` としていました。設置先を旧名のまま使う場合は、`theme = "robust-iniwa"` と旧パスのビルドコマンド（例：`node themes/robust-iniwa/scripts/build-pages.mjs`）を維持すればそのまま更新できます。`theme` には `themes/` 下の実際のディレクトリ名と一致する名前を指定してください。新しい設置先へ変更する手順は[既存サイトの復元と更新](#既存サイトの復元と更新)の「旧設置先から変更する」にあります。

### 2. 表示形式を選ぶ

新規サイトの `hugo.toml` を次の内容に置き換えます。分割設定を使う場合は `config/_default/hugo.toml` の該当項目に合わせてください。`theme` には `themes/` 下のディレクトリ名 `hugo-theme-iniwa` を指定します。

```toml
baseURL = "https://example.org/"
title = "わたしのノート"
theme = "hugo-theme-iniwa"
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

`theme_variant` は `tech` か `garden` を指定します。未設定のときの挙動は[表示形式と表示条件](#表示形式と表示条件)を参照してください。`outputs.home` の `JSON` はサイト内検索の `/index.json` を作るために必要です。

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

「技術」欄に載せるにはカテゴリー名を例と揃えます。新着の絞り込みには先頭のカテゴリーが使われます。ナビの「記事一覧」も使う場合は、`content/articles/_index.md` にタイトルを設定します。一覧の対象は `tech`、`pc`、`game`、`info` セクションです。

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

日記トップの対象は URL が `/2026/01/` のように **西暦4桁・月2桁** になる記事です。最新の判定には記事の `date` が使われます。表紙の画像を付ける場合は `index.md` の隣に `cover.jpg` を置き、front matter に `thumbnail: "cover.jpg"` と書きます。`description` はトップの抜粋とヒーローに使われ、未指定なら本文の先頭から80文字ほどが抜粋に使われます。

### 4. ブラウザーで読む

```sh
hugo server -D
```

端末に表示された URL（通常は `http://localhost:1313/`）を開きます。技術ブログなら「新着記事」、日記なら「最新の日記」から本文へ進めます。`draft: true` の記事は `-D` で生成してもトップの新着や検索には出ません。記事の URL を直接開いてください。

公開前の確認には本番設定での生成を使います。

```sh
hugo --environment production --printPathWarnings
```

## 表示形式と表示条件

### tech：制作物・技術・ゲーム・新着記事

`theme_variant = "tech"` のとき、トップページは次の順で表示されます。サイドバーにはプロフィール、カテゴリー、人気記事が並びます。

- **特集（条件付き）**：`content/game/efttool/index.md` が存在し、下書きではなく `featured` が有効なときだけ、記事の上に大きな特集枠が出ます。表紙には記事の `thumbnail`（無ければテーマ同梱の夕焼けタワーの SVG）を使います。特集の見出し「特集 / EFT」、説明「Escape from Tarkov のタスク管理」、ボタンの「ツールを開く」リンク先は `layouts/list.html` に固定された作者サイト向けの値です。ページが無い・下書き・`featured: false` のときは特集枠自体が出ません。
- **制作物**：`data/cms_settings.toml` の `[[works]]` に書いた順に並びます。`path` が公開中のページを指すものだけが表示され、`title` と `caption`（未指定ならページのタイトル）を使います。`/works/` の一覧ページでも同じ一覧を表示します。
- **技術／ゲーム**：カテゴリー名が `技術` と `ゲーム` の記事のうち、下書きでなく `featured` が有効なものを新しい順に最大3件ずつ表示します。該当する記事が無い欄は表示されません。「一覧を見る」はカテゴリーのページへ進みます。
- **新着記事**：公開中で `featured` が有効な通常ページを新しい順に並べます（下書き・未来の記事は除く）。JavaScript が有効な場合、初期状態の「すべて」では最新5件だけを表示し、「技術」「PC・配信環境」「ゲーム」「お知らせ」のボタンで先頭カテゴリーごとに絞り込めます。ボタンの名前は固定で、記事の先頭カテゴリー（`categories` の1つ目）と照合します。JavaScript が無い場合は全件が見えます。
- **`/articles/` の記事一覧**：`tech`・`pc`・`game`・`info` セクションの公開記事を新しい順に並べます。カテゴリーボタンと、複数選択できるタグの絞り込み、10件ごとのページ送り、件数表示があります。絞り込み条件は URL の `category`・`tag`・`page` に反映されます。`content/articles/_index.md` にタイトルを置くと見出しに使われます。
- **一覧ページの案内**：セクションやタームの `_index.md` に本文を書くと、見出しの下に案内として表示されます。固定ページの本文を複製する用途ではなく、`/info/` からプライバシーポリシーなど固定ページへリンクする案内に使えます。
- **`/categories/` と `/archives/`**：`/categories/` はカテゴリーごとにタグと件数をまとめます。`/archives/` は `archives` タクソノミー（例：`archives: ["2026-01"]`）を年別に並べて投稿月から探せるようにします。使う場合は `hugo.toml` に次のように定義し、記事の front matter にも `archives` を書きます。
  ```toml
  [taxonomies]
    category = "categories"
    tag = "tags"
    archive = "archives"
  ```
- **固定ページの扱い**：プロフィールや免責事項などの固定ページも `date` があって `featured` が有効なままだと新着記事に混ざります。トップに出したくないページには `featured: false` を付けます（テーマのサンプルでもそうしています）。`featured: false` にしても記事ページや `/articles/`・検索からは消えません。

### garden：最新の日記・カバー・年別の過去日記

`theme_variant = "garden"` のとき、トップページは暖色系の配色と明朝体の見出しになります。サイドバーはプロフィールだけで、カテゴリーや人気記事は出ません。

- **最新の日記**：公開中で `featured` が有効な記事のうち、URL が `/YYYY/MM/` 形式（`content/2026/03/index.md` など）のものを新しい順に並べ、先頭を「最新の日記」として大きく表示します。`date` が最新の判定に使われ、`title`・`description`・表紙画像（`thumbnail`、例：`cover.jpg`）・「日記を読む →」ボタンを表示します。該当する記事が無ければヒーローは出ません。
- **過去の日記**：最新の1件を除いた月別日記を、URL の年（`content/2026/...` の `2026`）ごとにまとめます。見出し右の年ボタン（例：`2026年`・`2025年`・`2024年`）で年を切り替えられ、JavaScript が有効な場合は最初に最新の年が選ばれます。各行には月、表紙画像（あれば）、タイトル、`description`（無ければ本文の先頭を80文字ほどに切ったもの）が出ます。
- **記事ページ**：月別の URL は既定でヒーロー画像（表紙）が出ます。ヒーローは `header_image` で別画像に差し替えられ、`hero: false` で消せます。目次は tech と同じく右サイドバーに表示され、狭い画面では本文の直前に移動します。タグのうち `diary` は garden の記事ページでは表示から除かれます。
- **配色と素材**：garden は `.g` クラスで暖色の配色・角丸の大きなカード・ヒーロー上部のテープ風の飾り・カバー画像の縦積み（スマートフォン幅）が有効になります。tech は青系の配色・角丸の小さめのカード・特集ヒーローが基本です。
- **Twitch リンク**：トップ下部の Twitch リンクは作者サイト向けに `layouts/list.html` へ固定で書かれています。必要に応じて変更・削除してください。

### theme_variant を設定しない場合

`params.theme_variant` が未設定（空）のときは、tech／garden 専用のトップ構成（特集、制作物、技術・ゲーム欄、最新の日記、年別の過去日記）は出力されず、通常の一覧ページになります。サイドバー（プロフィール、カテゴリー、人気記事、記事の目次）も出力されません。`tech`・`garden` 以外の値でも専用表示は完全には切り替わらないため、必ず `tech` か `garden` を明示してください。

### 記事の表示設定

記事の表示は、`data/cms_settings.toml` の `defaults`、カテゴリー別の設定（記事の先頭カテゴリー名の表）、記事の front matter の順に上書きされます。`inherit` は継承、`false` は明示した値として扱います。主な項目は次のとおりです。

- `featured`：トップの特集・技術／ゲーム欄・新着記事や garden の月一覧に載せるか。既定は `true`。
- `toc`：記事の目次を出すか。既定は `true` で、見出しがある記事だけに表示されます。
- `hero`：記事冒頭のヒーロー画像を出すか。garden の月別 URL は既定で表示、tech などは `header_image` を指定したとき既定で表示されます。`true`／`false` で切り替えられます。
- `indexable`：検索と `noindex` の対象から外すか。`noindex: true` でも同じように外れます。
- `header_image`：記事のヒーローに使う画像（page bundle 内のファイル名）。未指定時は `thumbnail` など通常のサムネイル解決を使います。
- `char_count`（文字数）と `reading`（読了目安）：どちらも既定は `true` で、個別に `false` で非表示にできます。
- そのほか、`share`（共有ボタン）、`related`・`projects`・`series`（関連記事など）、`history`（更新履歴）、`warning`（注意書き）、`tested`（動作確認）、`preset`（画像の代替）、`ads`・`slots`（広告枠）があります。

文字数は Hugo が生成した本文のプレーンテキスト（見出し、コード、ショートコードが出力するテキストを含む）から空白・改行を除き、Unicode の文字単位で数えます。画像そのものや HTML タグは含みません。読了目安はその文字数を毎分 600 文字で割って切り上げ、最低 1 分とします。どちらもビルド時に計算し、front matter に計算値は保存しません。記事だけ非表示にする例：

```yaml
char_count: false
reading: false
```

### 共通の機能

- **検索**：ヘッダーの検索ボタンでダイアログを開き、`/index.json` を検索します。検索語は NFKC 正規化・小文字化して複数語の AND で照合し、タイトル・説明・本文・タグが対象です。`draft: true`、`indexable: false`（または `noindex: true`）、URL に `/_draft/` を含むページは索引から外れます。`/index.json` は本文を含む公開ファイルです。初期状態では同じサイトだけを検索し、「両サイトから探す」にチェックすると相手サイトの `/index.json` と `/latest.json` も参照します（相手サイト側の CORS 許可が必要です）。
- **目次**：`theme_variant` が `tech` または `garden` で、記事に `h2` などの見出しがあれば、右サイドバーに目次を表示します。1000px 以下では本文直前の目次に切り替わり、JavaScript が無効でも `details` で開閉できます。記事の front matter や `data/cms_settings.toml` の `toc: false` で両方を非表示にできます。
- **明暗の切り替え**：初回は OS の配色設定に従い、ヘッダーのボタン（☾／☀）を押すたびにライトとダークを切り替えて `localStorage` に記憶します。tech は青系、garden は暖色系の暗色になります。
- **記事を読む**：見出しの追従表示と読書進捗、前後の記事、関連記事・シリーズ・関連制作物へのカード、カテゴリー・タグ・パンくずを組み合わせます。コードのコピー、共有 URL のコピー、記事画像の拡大・前後送りにも対応します。
- **画像とリンクの自動処理**：
  - Markdown 画像（`layouts/_markup/render-image.html`）はページバンドル → `assets/` の順で解決し、メタ情報のある画像には `width`・`height` を自動付与します。既定は `loading="lazy"`・`decoding="async"` で、ファーストビューなど優先読み込みしたい画像は front matter の `eager_images`（文字列または配列）や属性 `loading="eager"` で切り替えられます。
  - 外部 Web リンク（`layouts/_markup/render-link.html`）は自動で `target="_blank"` と `rel="noopener"` を付け、対象のアフィリエイトドメイン（Amazon・楽天・A8.net 等）には `rel="sponsored noopener"` を付与します。
- **検索・SNS 向けメタ情報**：`layouts/_partials/meta.html` と各種 JSON-LD テンプレートで、`description`（記事 `description` → 本文抜粋 160 文字 → サイト説明）、`canonical`・`og:url`（一覧 2 ページ目以降はページャー URL に一致）、`og:locale`（region 判定時のみ出力）、`article:published_time` / `article:modified_time`、Website / Single / Breadcrumb 構造化データを出力します。
- **サイト固有の素材**：テーマに同梱しているのは `static/images/default.jpg`（OGP の既定画像）、インライン SVG のアイコン・ブランドの猫・tech の特集背景（`layouts/_partials/tower.html`）、`static/js/tooltip.js` などです。次の素材はテーマに含まれないため、サイト側で用意します（サンプルの画像では自作のサンプル素材を使っています）。
  - `static/images/skyline.svg`：`assets/astra.css` がフッター背景のマスクに参照します。未設置でも表示は崩れませんが、用意するとページ下部にシルエットが出ます。
  - `static/images/favicon.ico`：既定のファビコン。`params.favicon` で変更できます。
  - 記事のサムネイル・カバー画像、`params.author.thumbnail` などのプロフィール・OGP 用画像。

Hugo 自体にも目次、タクソノミー、ショートコードやレンダリングフックの仕組みがあります。このテーマでは、それらを上記の画面や記事向けの表示に組み合わせています。

### この版とサイト側上書きの区別

このリポジトリの配布内容とサイト側上書きの境界は次のとおりです。

| 区分 | 含まれるもの |
| --- | --- |
| **この版** | `tech` / `garden` の 2 形式、記事表示設定の継承、`box`・`accordion`・`codefile`・`img-view`・`img`・`img-text`・`tip`、画像・リンクの自動処理、検索・目次・明暗切替、OGP 検証・計測/広告の安全設計、Google Fonts、キャッシュ同期スクリプト（`scripts/sync-version.mjs`） |
| **v1.0.0 タグ** | 以前の固定版です。`img-text` やこの版の目次・プロフィール・人気記事の改善は含みません |
| **サイト側の上書き・固有設定** | サイト固有のロゴ・原稿・`static/images/skyline.svg`・配信設定（`_headers` 等）、および作者の編集版で先行利用している一時上書き（`layouts/_shortcodes/img-text.html`、モバイル/PC 目次の切替調整、人気記事枠・ロゴ円形背景など。公開版の固定更新時に整理予定） |

## 記事で使う設定とショートコード

記事ごとに表示を変えるには front matter に指定します。例えば、読了時間・注意書き・動作確認・更新履歴を表示し、公開済みの別記事を関連記事として指定できます。

```yaml
---
title: "Hugo の設定メモ"
date: 2026-01-15
categories: ["技術"]
reading: true
toc: true
warning: "設定は利用するバージョンに合わせて確認してください。"
tested:
  date: "2026-01-15"
  version: "Hugo 0.171.0"
history:
  - "2026-01-15 初版"
related: ["/tech/hello"]
---
```

`related`・`series`・`projects` はサイト内のページを指す配列です（下書きは自動で除外されます）。`rss: false` は RSS から除外し、`featured: false` はトップへの掲載を止めます。サイト全体と先頭カテゴリーの初期値も、手書きの `data/cms_settings.toml` に設定できます。

```toml
[defaults]
  reading = true
  toc = true

[categories."技術"]
  toc = false
```

この例では「技術」の記事は目次なしが初期値ですが、記事に `toc: true` と書けば表示されます。設定は項目ごとに組込値、`defaults`、先頭カテゴリー、記事の順で上書きし、`false` や空配列も明示値として扱います（`"inherit"` は上位の値を継承します）。

### 公開版で使えるショートコード

本文では次のショートコードを使えます。`box` は `warning`、`point` などの囲み枠を作り、`accordion` は内容を折りたたみます。

```markdown
{{< box type="warning" title="注意" >}}
作業前に設定を確認してください。
{{< /box >}}

{{< accordion title="補足を開く" >}}
詳細な説明をここに書きます。
{{< /accordion >}}

{{< codefile file="hugo.toml" lang="toml" lines="2" >}}
[params]
  theme_variant = "tech"
{{< /codefile >}}
```

- **`box`**：`type="warning"` / `"point"` などの囲み枠（`title` 任意）、`type="divider"`（区切り線 `<hr>`）、`type="card"` / `"button"`（`title` と `url` を指定するリンク）。
- **`accordion`**：`<details class="sc-accordion">` による折りたたみ（既定見出し `Details`）。ネタバレの表示にも使えます。初期状態は閉じており、JavaScript 不要で開閉し、内側を Markdown として描画します。
- **`codefile`**：ファイル名と行番号を表示し、`lines` で強調行を指定します（`lang` 省略時は `text`）。右上のボタンは行番号を含めずコードをコピーし、成功時は約2秒間「コピーしました」と表示します。
- **`img-view`**：記事と同じページバンドル内の画像をグリッド表示し、幅 300px の WebP サムネイルを自動生成します（先頭の数値で列数指定、省略時は 3 列）。
- **`img`**：単独画像にキャプションやリンク先を付けます（`src`、`caption`、`href`、`w`、`h`、`class`、`loading="lazy"|"eager"`）。
- **`tip`**：語句に hover / focus / click で開くインライン注釈を付けます（Escape で閉じます）。

```markdown
{{< img-view 2 "photo1.jpg" "photo2.jpg" >}}

{{< img src="images/sample.jpg" caption="画面の例" loading="lazy" >}}

これは {{< tip "Hugo の記事と画像をまとめる単位" >}}ページバンドル{{< /tip >}} の例です。
```

### 画像と文章の横並び（`img-text`）

`img-text` はこの版に収録しています。サイト全体の追加設定は不要です。作者のサイト編集版では一時上書きとして先行利用しており、テーマの固定更新時に照合・整理します。

```markdown
{{< img-text src="screen.png" alt="設定画面の例" caption="設定画面" >}}
画像の横に並べたい説明文を Markdown で書きます。
{{< /img-text >}}
```

- **`src`（必須）**：ページバンドル内の画像ファイル名、または画像 URL。ページバンドル内のラスター画像では `width`・`height` を自動付与し、`loading="lazy"`・`decoding="async"` で出力します。
- **`side`（任意・既定 `"left"`）**：`"left"` で左に画像・右に文章、`"right"` で右に画像・左に文章になります（`"left"` / `"right"` 以外はビルドエラー）。
- **`alt` / `caption`（任意）**：代替テキストと図のキャプションを指定できます。
- **狭い画面での折り返し**：各列 `flex: 1 1 17rem` で折り返し、画面幅が狭いときは `side` の指定に関係なく「画像が先・文章が後」の縦並びになります。

## 自分のサイトに合わせる

サイト側にテーマと同じ相対パスでファイルを置くと、テーマを直接編集せずに上書きできます。まず対象ファイルを `themes/hugo-theme-iniwa/` からコピーし、必要な部分を変更します。

### サイト固有の部分

| 変えたいもの | サイト側で編集するファイル |
| --- | --- |
| 配色、余白、本文の読みやすさ | `assets/astra.css`、`assets/reader.css` |
| ヘッダーのメニュー、相手サイトの URL、検索ダイアログ | `layouts/_partials/frame.html` |
| 相手サイトの新着リンク、免責事項、プライバシー、生成 AI に関する表記 | `layouts/_partials/end.html` |
| 別サイトの新着取得と横断検索 | `assets/reader.js` |
| カテゴリー名、特集、制作物欄、日記の Twitch リンク | `layouts/list.html` |
| プロフィールの表示とリンク先 | `layouts/_partials/profile-card.html` |

テーマには作者の2サイト向けの固定値がいくつか残っています。ヘッダーの相手サイトへのリンクと「両サイトから探す」、`reader.js` の相手サイト取得先、`layouts/list.html` の「特集 / EFT」と EFT の説明・`efttool.iniwach.com` へのリンク、garden の Twitch リンク、フッターの `/notice/`・`/privacy/`・生成 AI の案内などです。単独運用では `reader.js` の `json(peer + '/latest.json')` で始まる新着取得処理を外し、検索先を `location.origin` だけにします。ヘッダーの相手サイトへのリンクと「両サイトから探す」、フッターの新着欄も合わせて外します。プロフィールの `/about_me/` など、リンク先のページはサイト側で用意するか、メニューから外してください。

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

`works.path` はサイト内の公開記事を指します。独立した一覧ページを作る場合は `content/works/_index.md`、リンク集には `content/links/_index.md` を用意します。人気記事には `data/cms_settings.toml` のトップレベルに `popular = ["/tech/hello", "/tech/another"]` のように公開記事のパスを並べます（最大5件。存在しないページと下書きは除外）。JSON でも同じ `popular` 配列を使えます。

人気記事は既定で tech のみ表示し、対象記事がなければ見出しも表示しません。サイト設定の `[params]` で `popular_enabled = false` にすると非表示、`true` にすると garden でも表示できます。枠付きリンクにするには `popular_style = "boxed"` を指定します。未指定時は従来の枠なし表示です。

ヘッダー左は既定で猫アイコンとサイト名を表示します。文字だけにするには `[params]` に `header_text = "iniwachのログ"` を指定します。この値はヘッダー表示のみを変え、サイト名やプロフィールには影響しません。後から画像にする場合は `header_text` を削除し、サイトの `static/images/` に画像を置いて `header_logo = "images/header-logo.png"` を指定します。画像とサイト名を並べて表示します。

プロフィール画像は既定でテーマの猫アイコンです。サイト側に画像を用意し、`[params]` に `profile_logo = "images/profile-logo.png"` のように指定すると画像に切り替わります。画像は名前の左に横並びで表示されます。さらに `profile_logo_style = "circle"` を指定すると、画像を白い余白なしで直径88pxの円いっぱいに表示します。画像の素材とパスはサイト側で管理します。

旧 AUTHOR 欄の partial を利用する場合、`[params.author]` の `profile_icon` に画像パスを指定できます。未指定時は `thumbnail` を使います。画像URLは相対URLとして解決され、画像素材と設定値はサイト側で管理します。この設定は現行プロフィールカードの `profile_logo` や OGP 用の `thumbnail` とは別です。

### 検索と画像

- **検索**：設定例の `outputs.home` にある `JSON` で `/index.json` を生成します。本文も含む公開ファイルです。`noindex: true` または `indexable: false` で検索対象から外せますが、記事自体へのアクセスは制限されません。別ドメインも検索する場合は相手側の JSON と CORS の許可が必要です。
- **記事画像**：`index.md` の隣に `cover.jpg` を置き、本文には `![冬の散歩道](cover.jpg)`、記事冒頭の設定には `thumbnail: "cover.jpg"` と書くと一覧にも使えます。`header_image: "cover.jpg"` とすると記事冒頭のヒーロー画像になります。
- **SNS の共有画像（OGP）**：外部生成を使わない場合は `thumbnail`、`image` の順で記事画像を探し、なければ `params.author.thumbnail`、最後に同梱の `images/default.jpg` を使います。

## 既存サイトの復元と更新

サイト側の Git コミットがテーマのバージョンを固定します。初回は表示を確認したら次のように登録します。設定や記事もサイト側で管理してください。

```sh
git add .gitmodules themes/hugo-theme-iniwa
git commit -m "Add hugo-theme-iniwa"
```

**既存のチェックアウトを復元する**には、サイトが記録したコミットを取得します。

```sh
git submodule sync -- themes/hugo-theme-iniwa
git submodule update --init -- themes/hugo-theme-iniwa
```

**固定先を更新する**には、テーマ内に未保存の変更がないことを確認し、`COMMIT` を公開済みの `main` 上の採用したいコミット SHA に置き換えます。

```sh
git -C themes/hugo-theme-iniwa fetch origin main
git -C themes/hugo-theme-iniwa checkout --detach COMMIT
hugo --environment production --printPathWarnings
```

サイト側の上書きが優先されるため、テーマに取り込まれた一時的な上書きは差分を確認して整理します。`hugo server -D` で表示を確認したら、サイト側で新しい固定先を記録します。

```sh
git add themes/hugo-theme-iniwa
git commit -m "Update hugo-theme-iniwa pin"
```

`themes/robust-iniwa` のまま使っているサイトは、固定先の確認や更新のコマンドの `themes/hugo-theme-iniwa` を `themes/robust-iniwa` に読み替えてください（`theme = "robust-iniwa"` もそのまま使えます）。

### 旧設置先から変更する

設置先を旧 `themes/robust-iniwa` から変更する場合は、先に旧サブモジュールを外してから新しいパスに追加します。

```sh
git submodule deinit -f themes/robust-iniwa
git rm themes/robust-iniwa
git submodule add -b main https://github.com/iniwa/hugo-theme-iniwa.git themes/hugo-theme-iniwa
```

`config/_default/hugo.toml` などの `theme = "robust-iniwa"` を `theme = "hugo-theme-iniwa"` に変更し、Cloudflare Pages などのビルドコマンドも `node themes/hugo-theme-iniwa/scripts/build-pages.mjs` に合わせます。設置先を旧名のまま使う場合は、`theme = "robust-iniwa"` と旧パスのビルドコマンドを維持すればそのまま更新できます。

ビルドと表示を確認したら、変更をコミットします。

```sh
git add .gitmodules themes/hugo-theme-iniwa
git commit -m "Add hugo-theme-iniwa"
```

## 作者のサイトで使っている任意の連携と安全設計

- **アクセス解析（本番ホスト限定）**：Google Analytics や Umami を設定する場合、`config/production/config.toml` の `[params]` に `analytics_host = "example.org"` のように本番ホスト名を指定します。本番ビルドかつブラウザー側で `https:` とホスト名が完全一致するときだけ動的読込するため、`hugo server` や Pages Preview では計測しません。Umami は `[params.umami]`（`website_id`、`script_url`、任意の読了計測 `engagement.enabled` / `section_pattern`）で設定します。
- **広告配信の多段ゲート（既定は停止）**：サイト確認用メタタグ（`params.adsense_verification`）と広告配信（`params.adsense_client_id`）を分離しています。広告スクリプトと手動枠（`layouts/_partials/ad.html`・`slot.html`）は、`layouts/_partials/ads-active.html` で以下を**すべて**満たすときだけ出力されます。
  - 本番ビルド（`hugo.IsProduction`）かつ `hugo server` でない
  - `baseURL` と `params.ads_delivery_url` が一致する
  - `params.ads_approved = true`、`params.consent_ready = true`、`data/cms_settings` の `ads_enabled = true`
  - 記事に `no_ads: true` が無く、継承後の `ads` が `"on"` かつ `params.adsense_client_id` が空でない
- **OGP の事前生成とビルド検証**：作者の Cloudflare Pages 環境では Node.js とサイト側のビルド設定を用意し、サイトルートで `node themes/hugo-theme-iniwa/scripts/build-pages.mjs` を実行します。対象コミットの `data/ogp_manifest.json` を検証してから Hugo を起動し、マニフェストの欠損や不正な HTTPS URL があればビルドエラーで停止します。マニフェストが無いローカル環境では `params.og_worker_url` → 記事画像（`thumbnail` / `image`） → `params.author.thumbnail` → 同梱 `images/default.jpg` の順にフォールバックします。通常のローカル表示は上記の Hugo コマンドだけで行えます。`themes/robust-iniwa` のまま使っているサイトは、コマンド中の `themes/hugo-theme-iniwa` を `themes/robust-iniwa` に読み替えてください。
- **外部コンテンツ**：Google Fonts は `params.googlefonts` を指定したときだけ有効になります。利用しない場合は未設定（またはコメントアウト）のままにしてください。

## Robust からの変更点

| 区分 | 対象 | 内容 |
| --- | --- | --- |
| [mod] | `layouts`、`assets` | 記事レイアウト、2種類の表示形式、ショートコード、スタイルのフィンガープリント付与 |
| [new] | `assets/js`、`static/js` | 任意の閲覧行動計測、ツールチップ |
| [new] | `scripts` | OGP マニフェストの検証とテスト |

## ライセンスとクレジット

[MIT ライセンス](LICENSE.md) © 2016 Daisuke Tsuji / © 2019 Ress

- 既定画像 `static/images/default.jpg` は [Robust](https://github.com/dim0627/hugo_theme_robust) に由来します。
- Fonticons, Inc. による [Font Awesome Free 6.7.2](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2/svgs) のアイコンは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) に基づき使用しています。インライン表示用テンプレートでは、元のパスと `viewBox` を維持し、ラッパー、クラス、塗り（`fill`）、アクセシビリティ属性を変更しています。
