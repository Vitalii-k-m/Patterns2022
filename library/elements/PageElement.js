export class PageElement {
    domElement;
    params;

    constructor(params) {
        this.params = params;
    }

    getDOMElement() {
        return this.domElement;
    }

    clone() {
        const clone = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
        if (this.domElement) {
            clone.domElement = this.domElement.cloneNode(true);
        }
        return clone;
    }
}