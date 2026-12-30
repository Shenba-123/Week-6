class WebComponent {

    selector: string;

    constructor(selector: string) {
        this.selector = selector;
    }

    click(): void {
        console.log(`Clicking on component: ${this.selector}`);
    }

    focus(): void {
        console.log(`Focusing on component: ${this.selector}`);
    }
}

class Button extends WebComponent {

    override click(): void {
        super.click();
        console.log(`Button clicked: ${this.selector}`);
    }
}
class TextInput extends WebComponent {

    value: string = "";

    enterText(text: string): void {
        this.value = text;
        console.log(`Entering text "${text}" into ${this.selector}`);
    }
}
function testComponents(): void {

    console.log("===== BUTTON TEST =====");

    const button = new Button("#loginButton");

    button.focus();
    button.click();

    console.log("===== TEXT INPUT TEST =====");

    const textInput = new TextInput("#username");

    textInput.focus();
    textInput.click();
    textInput.enterText("Admin");

    console.log("Text Input Value:", textInput.value);
}
testComponents();