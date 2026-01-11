import {DOM} from "../DOM.js";

class LightButton { build() { return DOM.tag({ name: 'button', class: 'btn-light', content: 'Light Theme Btn' }); } }
class DarkButton { build() { return DOM.tag({ name: 'button', class: 'btn-dark', content: 'Dark Theme Btn' }); } }

export class ThemeFactory {
    static getFactory(type) {
        return type === 'light' ? new LightTheme() : new DarkTheme();
    }
}

class LightTheme { createButton() { return new LightButton(); } }
class DarkTheme { createButton() { return new DarkButton(); } }