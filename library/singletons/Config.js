export class Config {
    static #instance;
    theme = 'dark';

    constructor() {
        if (Config.#instance) return Config.#instance;
        Config.#instance = this;
    }

    static getInstance() {
        if (!this.#instance) this.#instance = new Config();
        return this.#instance;
    }
}