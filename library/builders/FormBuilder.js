import {DOM} from "../DOM.js";

export class FormBuilder {
    #fields = [];

    addField(type, placeholder) {
        this.#fields.push({ type, placeholder });
        return this;
    }

    build() {
        const form = DOM.tag({ name: 'div', class: 'custom-form' });
        this.#fields.forEach(f => {
            form.appendChild(DOM.tag({ name: 'input', attributes: { type: f.type, placeholder: f.placeholder } }));
        });
        return form;
    }
}