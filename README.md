# perlin noise
* JavascriptのPerlinNoiseクラス
* インスタンスを生成
  ```javascript
   const pn = new PerlinNoise();
  ```
* noiseメソッド
  * 戻り値は`-1`以上`1`以下
  * ```javascript
    noise(
        x: number,
        y?: number,
        z?: number
    ) : number
    ```
  * 使用例
    ```javascript
    const pn = new PerlinNoise();
    console.log(pn.noise(0.1, 0, 0.02));
    ```
* fbmメソッド
  * noiseメソッドの結果を合成したノイズ
  * 戻り値は`-1`以上`1`以下
  * ```javascript
    fbm(
        x: number,
        y?: number,
        z?: number,
        octaves?: number,
        persistence?: number,
        lacunarity?: number
    ) : number
    ```
  * 使用例
    ```javascript
    const pn = new PerlinNoise();
    console.log(pn.fbm(0.2, 0.1, 0.3));
    ```
* seed値に未対応です。
* seed値{number | string}に対応させるつもりです。
