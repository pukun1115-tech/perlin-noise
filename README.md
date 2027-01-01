# perlin noise
* JavascriptのPerlinNoiseクラス
* インスタンスを生成
  ```javascript
   const pn = new PerlinNoise();
  ```
* デフォルトノイズ
  ```javascript
  const pn = new PerlinNoise();
  console.log(pn.noise(x, y, z));
  ```
* フラクタルブラウン運動によるノイズ
  ```javascript
  const pn = new PerlinNoise();
  console.log(pn.fbm(x, y, z));
  ```
* seed値に未対応です。
* seed値(number | string)に対応させるつもりです。
