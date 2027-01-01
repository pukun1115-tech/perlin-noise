# perlin noise
* JavascriptのPerlinNoiseクラス
* インスタンスを生成
  ```javascript
   const pn = new PerlinNoise();
  ```
* デフォルトノイズ
  ```javascript
  const pn = new PerlinNoise();
  console.log(pn.noise(x: number, y?: number, z?: number));
  ```
* フラクタルブラウン運動によるノイズ
  ```javascript
  const pn = new PerlinNoise();
  console.log(pn.fbm(x: number, y?: number, z?: number, octaves?: number, persistence?: number, lacunarity?: number));
  ```
* seed値に未対応です。
* seed値{number | string}に対応させるつもりです。
