# 新しいゲームの追加手順

このプロジェクトに新しいゲームを追加する際は、以下の手順に従ってください。

## 1. ゲーム用フォルダの作成
`games` フォルダの中に、新しいゲーム用のフォルダを作成します。
フォルダ名は英小文字とハイフンのみを使用することを推奨します（例: `snake`, `block-breaker`）。

```bash
games/
  └── new-game/  <-- 新しいフォルダを作成
```

## 2. ゲームファイルの配置
作成したフォルダの中に、ゲームに必要なファイル（`index.html`, `style.css`, `script.js` など）を作成・配置します。

- `index.html`: ゲームのメインページ
- `style.css`: スタイルシート
- `script.js`: ゲームロジック

※ `index.html` には `<link rel="stylesheet" href="style.css">` と `<script src="script.js"></script>` を忘れずに記述してください。

## 3. ポータルサイトへのリンク追加
ルートディレクトリにある `index.html`（ポータルサイト）を編集し、新しいゲームへのリンクカードを追加します。

`index.html` の `<!-- ゲームカードのリスト -->` セクション内に、以下のコードを追加してください。

```html
<a href="games/new-game/index.html" class="game-card">
    <div class="card-icon">🎮</div> <!-- ゲームに合ったアイコンや絵文字に変更 -->
    <div class="card-content">
        <h2>新しいゲームのタイトル</h2>
        <p>ゲームの短い説明文をここに記述します。</p>
    </div>
</a>
```

## 4. 動作確認
ブラウザでポータルサイト (`index.html`) を開き、追加したカードが表示されているか、リンクをクリックしてゲームが正しく動作するか確認してください。
