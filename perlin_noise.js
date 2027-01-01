export class PerlinNoise {
    /**
     * @param {number} [seed=Math.floor(Math.random() * (2 ** 32))]
     */
    constructor(seed = Math.floor(Math.random() * (2 ** 32))) {
        if (!Number.isSafeInteger(seed)) {
            throw new TypeError("seed must be a safe integer");
        }

        let state = seed >>> 0;
        const random = () => {
            state += 0x6D2B79F5;
            let value = state;
            value = Math.imul(value ^ (value >>> 15), value | 1);
            value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
            return ((value ^ (value >>> 14)) >>> 0) / 2 ** 32;
        };

        /** @type {Uint8Array} */
        const permutation = new Uint8Array(256);
        for (let i = 0; i < 256; i++) {
            permutation[i] = i;
        }

        for (let i = 255; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [permutation[i], permutation[j]] = [permutation[j], permutation[i]];
        }

        /** @type {Uint8Array} */
        this.p = new Uint8Array(512);
        for (let i = 0; i < 512; i++) {
            this.p[i] = permutation[(i & 255)];
        }
    }

    /**
     * @param {number} t
     * @returns {number}
     */
    fade(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }

    /**
     * @param {number} t
     * @param {number} a
     * @param {number} b
     * @returns {number}
     */
    lerp(t, a, b) {
        return a + t * (b - a);
    }

    /**
     * @param {number} hash
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    grad(hash, x, y, z) {
        const h = hash & 15;

        const u = (h < 8 ? x : y);
        const v = (h < 4 ? y : (h === 12 || h === 14 ? x : z));

        return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
    }

    /**
     * @param {number} x
     * @param {number} [y=0]
     * @param {number} [z=0]
     * @returns {number} -1 ~ 1
     */
    noise(x, y = 0, z = 0) {
        const X = (Math.floor(x) & 255);
        const Y = (Math.floor(y) & 255);
        const Z = (Math.floor(z) & 255);

        x -= Math.floor(x);
        y -= Math.floor(y);
        z -= Math.floor(z);

        const u = this.fade(x);
        const v = this.fade(y);
        const w = this.fade(z);

        const a = this.p[X] + Y;
        const b = this.p[X + 1] + Y;

        const idx000 = this.p[a] + Z;
        const idx010 = this.p[a + 1] + Z;
        const idx100 = this.p[b] + Z;
        const idx110 = this.p[b + 1] + Z;
        const idx001 = this.p[a] + Z + 1;
        const idx011 = this.p[a + 1] + Z + 1;
        const idx101 = this.p[b] + Z + 1;
        const idx111 = this.p[b + 1] + Z + 1;

        const value = this.lerp(
            w,
            this.lerp(
                v,
                this.lerp(
                    u,
                    this.grad(this.p[idx000], x - 0, y - 0, z - 0),
                    this.grad(this.p[idx100], x - 1, y - 0, z - 0)
                ),
                this.lerp(
                    u,
                    this.grad(this.p[idx010], x - 0, y - 1, z - 0),
                    this.grad(this.p[idx110], x - 1, y - 1, z - 0)
                )
            ),
            this.lerp(
                v,
                this.lerp(
                    u,
                    this.grad(this.p[idx001], x - 0, y - 0, z - 1),
                    this.grad(this.p[idx101], x - 1, y - 0, z - 1)
                ),
                this.lerp(
                    u,
                    this.grad(this.p[idx011], x - 0, y - 1, z - 1),
                    this.grad(this.p[idx111], x - 1, y - 1, z - 1)
                )
            )
        );

        return Math.max(-1, Math.min(1, value));
    }

    /**
     * @description Fractal Brownian Motion
     * @param {number} x
     * @param {number} [y=0]
     * @param {number} [z=0]
     * @param {number} [octaves=4] ノイズの数
     * @param {number} [persistence=0.5] 振幅の減衰の割合
     * @param {number} [lacunarity=2.0] 周波数の増加の割合
     * @returns {number} -1 ~ 1
     */
    fbm(x, y = 0, z = 0, octaves = 4, persistence = 0.5, lacunarity = 2.0) {
        if (octaves <= 0) {
            return 0;
        }
        let total = 0;
        let frequency = 1;
        let amplitude = 1;
        let maxValue = 0;

        for (let i = 0; i < octaves; i++) {
            total += this.noise(x * frequency, y * frequency, z * frequency) * amplitude;
            maxValue += amplitude;

            amplitude *= persistence;
            frequency *= lacunarity;
        }

        return total / maxValue;
    }
}
