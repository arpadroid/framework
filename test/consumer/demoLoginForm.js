import { ArpaElement, defineCustomElement } from '../../dist/arpadroid-framework.js';

const html = String.raw;

class LoginForm extends ArpaElement {
    $renderTemplate() {
        return html`<arpa-form id="my-form" title="Login" $on-submit="{onSubmitForm}">
            <email-field id="email" label="email/username" max-length="10" required $on-change="{onChangeEmail}"></email-field>
            <password-field id="password" label="Password" mode="login" $on-change="{onChangePassword}"></password-field>
        </arpa-form>`;
    }

    onChangeEmail(value) {
        console.log('Email changed', value);
    }

    onChangePassword(value) {
        console.log('Password changed', value);
    }

    onSubmitForm(values) {
        console.log('Form submitted', values);
    }
}

defineCustomElement('login-form', LoginForm);
