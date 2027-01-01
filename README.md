# perlin noise
* JavascriptのPerlinNoiseクラス
* constructor
  * ```javascript
      constructor(seed: number) : void
    ```
  * 例
    ```javascript
      const pn = new PerlinNoise(0);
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
    const pn = new PerlinNoise(0);
    console.log(pn.noise(0.1, 0, 0.02));
    ```
* fbmメソッド
  * noiseメソッドの結果を重ねたノイズ
  * 戻り値は`-1`以上`1`以下
  * ```javascript
    fbm(
        x: number,
        y?: number,
        z?: number,
        octaves?: number, //重ねるノイズの数
        persistence?: number, //振幅の減衰の割合
        lacunarity?: number //周波数の増加の割合
    ) : number
    ```
  * 使用例
    ```javascript
    const pn = new PerlinNoise(0);
    console.log(pn.fbm(0.2, 0.1, 0.3));
    ```
