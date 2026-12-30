# Form Atlas

[トップページ](https://yamaguchiyoshito.github.io/form-atlas/) · [技法一覧](https://yamaguchiyoshito.github.io/form-atlas/#browse) · [最新グループを開く](https://yamaguchiyoshito.github.io/form-atlas/#lab)

トップの作品は左右の矢印で切り替えられます。「この技法を試す」で編集画面へ進みます。一覧は技法名・番号・グループで絞り込めます。各技法のURLは `#study-601` のように表示番号で指定します。URLには編集した値や画像は含みません。

一覧と新着は編集画面と同じデータから生成します。特集とおすすめの番号は `src/home.js` の `featured` と `picks` で指定します。トップページの動作確認にはビルド後に `python tests/home.py` を実行します。

p5.js、D3.js、Tweakpane を使った生成表現の実験室。「機構と運動」「海の動きと発光」「宇宙と天体」「紙の造形と動き」「光跡と時間の断面」「風と植物の動き」「錯視と知覚」「夜の街と交通」「鉱物と結晶」「和の伝統文様」「光の舞台」「結び目と曲面」「砂紋と粒子の流れ」「音と振動のかたち」「鳥の群れと飛跡」「時計と時間の軌跡」「鉄道と路線の動き」「万華鏡と鏡映」「地層と地形の変化」「水滴と水面の光」「折り目と立体の変形」「煙と渦の流れ」「花火と火花の軌跡」「磁力と電場の模様」「雪と氷の風景」「月夜と夜の庭」「港と船の灯り」「活版と印刷の動き」「振り子と描画装置」「光の分散と回折」「顕微鏡の中のかたち」「陶芸と器の文様」「楽器の動きとリズム」「夜の遊園地」を含む72グループ・864技法を収録しています。技法の選択、パラメータ調整、PNG保存、GIF作成はブラウザ内で完結します。読み込んだ画像や入力文はサーバーへ送信しません。

「錯視と知覚」の「補助線％」と「結び目と曲面」の「格子線％」は、停止してから調整すると同じコマで見比べられます。補助線と格子線は保存画像にも反映されます。

作品右上の拡大アイコンで全画面に切り替え、Esc キーまたは縮小アイコンで戻ります。操作を止めて約1.5秒でアイコンとカーソルが消え、スクリーンショットを撮れます。マウス移動、タップ、Tab キーで再表示されます。全画面 API を使えない環境ではブラウザの表示領域に合わせます。

全技法で基本・和色・自然・鉱石・ネオン・印刷の6系統、計30配色を選べます。「配色を固定」にチェックすると、技法を移動しても同じ配色を適用します。原画や分析表示は色を保ちます。「宇宙と天体」「鉱物と結晶」は自然現象を図案化したものです。

## 動かす

Node.js 22 以降と Python 3 を使います。ビルドに npm パッケージのインストールは不要です。

```sh
npm run dev
# http://localhost:8000/
npm test
npm run build
# dist/FormAtlas.html はオフライン配布用
```

GitHub Pages は main の / (root) を配信します。公開入口は index.html のみ。ソースを変更して main にマージすると Pages が更新されます。dist はコミットしません。ローカルの index.html は ES Modules を使うため HTTP サーバー経由で開いてください。

## 技法の追加

```sh
git switch -c add/orbit-study
npm run new -- orbit-study "軌道の実験"
npm test
npm run build
```

1. 生成された src/groups/orbit-study.js の studies に技法を追加します。1件から追加でき、12件にそろえる必要はありません。src/extensions.js への登録はコマンドが行います。
2. params は [表示名, 初期値, 最小値, 最大値, 刻み幅] の配列です。刻み幅の省略時は1です。静止技法では animated を false にして、描画に効く数値を1つ以上指定してください。
3. draw は ctx、width、height、values、seed、palette、frame、p、d3 を受け取ります。900×540の領域を毎回描き直します。GIFとプレビューも同じ関数を呼ぶため、DOM操作やタイマーは不要です。
4. 新しいグループは末尾に追加され、総数、一覧、サムネイル、調整パネル、PNG・GIF保存が自動で対応します。1件だけの追加も既存の拡張グループの studies に追記できます。
5. 配布用ビルドでは、各行に1つの名前付き import、ファイル間で重複しない名前付き export を使用してください。例は tools/new-group.mjs にあります。

## 変更箇所

| パス | 役割 |
| --- | --- |
| index.html、src/style.css | 一画面の構造とスタイル |
| src/catalog.js、src/groups/ | 技法名、解説、初期値、調整範囲 |
| src/extensions.js | 追加グループの登録順 |
| src/renderers/ | 289〜456の描画処理。グループごとに分離 |
| src/palettes.js | 配色名・色見本・配色選択パネル・明度による色変換 |
| src/app.js | 既存1〜288の描画、共通状態、操作、切り替え |
| src/export/ | 動きの生成とGIF89aの符号化 |
| assets/previews.js | 301〜456の既存サムネイル。新規技法は自動描画 |
| vendor/ | 同梱ライブラリ。ライセンスは画面下部の Licenses に掲載 |

既存456件の配列位置は描画IDとして使われています。並べ替えや途中挿入を避け、拡張グループを使ってください。

## GIF保存

自動判定はアニメーション、筆順、場面転換などの進行を利用し、動かない場合はスライダー範囲内で無作為に選んだ値まで補間します。ランダム調整を明示的に選ぶこともできます。比較用の境界とルーペ倍率は固定します。比較位置0％のときだけ、書き出し用の比較位置を100％にします。

360・540・900px、2・3・5秒、10fps。逆順のフレームをつないだ無限往復です。現在の設定を複製した別キャンバスで生成するため、リアルタイム操作の録画や画面上の補助表示の保存には対応しません。高解像度や複雑な描画では処理に時間がかかります。軽量な設定は360px・2秒です。

## 結合テスト

Python の playwright、Pillow と Chromium を使います。ブラウザの場所は環境変数 CHROME_PATH でも指定できます。

```sh
python -m pip install playwright Pillow
python -m playwright install chromium
npm run build
python tests/palettes.py
python tests/perception.py
python tests/fullscreen.py
python tests/export.py
# 別のターミナルで npm run dev を実行
python tests/smoke.py http://127.0.0.1:8000/
```

全技法の選択と、代表例のGIFのデコード、フレーム変化、再生時間、無限ループ、往復の一致、設定保持、キャンセル、PNG保存を検査します。
