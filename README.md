# vue-task-sample

作業メモを登録・完了できる小さな Vue アプリです。
「ソースコード解説手順書ジェネレーター」が Vue（単一ファイルコンポーネント）を
読めるかどうかを確かめるために作りました。

- Vue 3（`<script setup>`）/ Vite
- Vue Router（一覧・詳細・説明の 3 画面）
- Pinia（画面をまたいで共有する作業メモの置き場）

```
npm install
npm run dev     # http://localhost:5173/
npm test        # vitest
```

API サーバーは含めていません。`/api/tasks` に繋がらない場合は、
確認用の 2 件を表示します。
