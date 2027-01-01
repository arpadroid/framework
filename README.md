# README - **_`@arpadroid/framework`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/framework) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/framework/issues) | 🤝 [Contributing](#contributing)

> A browser-ready bundle of the <strong>@arpadroid</strong> component and library ecosystem with TypeScript declarations, themes, internationalization, custom-element metadata and much more.

## ✨ Features

**From a single button to a whole application, built on web standards with no frontend framework required.**

🧩 **Components for every screen** - Dialogs, tooltips, menus, side navigation, notifications, image galleries, and forms with validation and more than 20 field types.<br>
🗂️ **Data, handled** - Searchable, sortable, paginated lists, CMS-style views, filters and batch operations, backed by API resources.<br>
🏛️ **Application architecture** - Shells, layouts, pages, client-side routing, API services and a shared context.<br>
⚙️ **A core to build on** - The `ArpaElement` base class, light DOM content projection through `arpa-zone`, pub/sub signals and a broad utility library.<br>
🎨 **Themes and languages** - Default, dark and mobile styles, plus English and Spanish with live language switching.<br>
🏗️ **Developer tooling** - TypeScript declarations and a Custom Elements manifest included. `@arpadroid/module` unifies Rollup, Storybook, Jest and ESLint, while `style-bun` bundles multi-theme CSS.<br>

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/framework
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported for installation and development.

The package is ESM-only. The root bundle is browser code and has import side effects because it registers custom elements.

## 🚀 Quick Start

### 1. Building the project

- Prod: `npm run build`
- Dev: `npm run dev`

### 2. Loading the assets

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <title>Framework Demo</title>
        <!-- Preload i18n default language -->
        <link id="i18n-link" rel="preload" href="/dist/i18n/en.json" as="fetch" type="application/json" crossorigin="" />
        <!-- Load CSS Themes -->
        <link rel="stylesheet" href="/dist/material-symbols/outlined.css" />
        <link rel="stylesheet" href="/dist/themes/default/default.bundled.final.css" />
        <!-- Optional themes can be enabled when the application switches modes. -->
        <link id="mobile-styles" rel="stylesheet" href="/dist/themes/mobile/mobile.bundled.final.css" disabled />
        <link id="dark-styles" rel="stylesheet" href="/dist/themes/dark/dark.bundled.final.css" disabled />
        <!-- Load framework -->
        <script type="module" src="/dist/arpadroid-framework.js"></script>
    </head>
    ...
</html>
```

### 3. Using the framework

```html
<body>
    <arpa-form id="my-form" title="My Form">
        <text-field id="nickname" label="Name" max-length="10" required></text-field>
    </arpa-form>
    <script type="module">
        const form = document.getElementById('my-form');
        form.onSubmit(payload => {
            console.log('✅ Form submitted', payload);
        });
        const textField = form.getField('nickname');
        textField.on('change', (value, field, event) => {
            console.log('✏️ Text field value changed', { value, field, event });
        });
    </script>
</body>
```

### 4. Extending ArpaElement

ArpaElement is the super class for all custom elements provided in the framework.
By extending it, you can take advantage of its lifecycle methods and utilities for building custom elements.

```javascript
import { ArpaElement, defineCustomElement } from '@arpadroid/framework';

const html = String.raw;

class LoginForm extends ArpaElement {
    $renderTemplate() {
        return `html`<arpa-form id="my-form" title="My Form" $on-submit="{onSubmitForm}">
            <email-field id="email" label="email/username" $on-change="{onChangeEmail}" max-length="10" required></email-field>
            <password-field id="password" mode="login" $on-change="{onChangePassword}"></password-field>
        </arpa-form>``;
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
```

Then simply use the element in HTML.

```html
<login-form></login-form>
```

## 🧪 Browser Examples

### Button with dialog

```html
<arpa-button icon="dialogs">
    Do the thing
    <!-- A dialog within a button automatically triggers when the button is clicked. -->
    <confirm-dialog title="Are you sure?"></confirm-dialog>
</arpa-button>
<script type="module">
    const button = document.querySelector('arpa-button');
    await button.promise;
</script>
```

The `promise` exposed by Arpadroid elements resolves after their internal render and initialization complete. Use it before calling component methods immediately after creating or connecting an element.

If you need to wait longer for content to be projected or updated you can also use the onRendered callback:

```js
button?.onRendered({ patient: true }).then(() => {
    console.log('Rendered');
});
```

## 📖 Exports

- `@arpadroid/framework` - Browser bundle and generated root TypeScript declarations
- `@arpadroid/framework/custom-elements.json` - Custom Elements Manifest
- `@arpadroid/framework/dist/themes/*` - Compiled theme CSS and referenced fonts or assets
- `@arpadroid/framework/dist/i18n/*` - Compiled translation JSON files, currently `en.json` and `es.json`

JSON and CSS subpaths require the matching support in the consuming runtime or bundler. The package does not provide a command-line interface.

## 🌐 Runtime And Dependencies

The root bundle expects browser APIs including `document`, `window`, `customElements`, `HTMLElement`, `navigator`, and the browser storage and networking APIs used by its modules. Use it in browser code or a browser-like environment; a plain Node.js process cannot execute the root entry point.

The browser modules are bundled into the root file. The package also declares Arpadroid ecosystem packages as peers because the published declaration graph references them and the config subpath executes `@arpadroid/module`. `yargs` is a direct runtime dependency of the config subpath.

The declared ecosystem peers cover <a href="https://www.npmjs.com/package/@arpadroid/application">application</a>, <a href="https://www.npmjs.com/package/@arpadroid/context">context</a>, <a href="https://www.npmjs.com/package/@arpadroid/forms">forms</a>, <a href="https://www.npmjs.com/package/@arpadroid/gallery">gallery</a>, <a href="https://www.npmjs.com/package/@arpadroid/i18n">i18n</a>, <a href="https://www.npmjs.com/package/@arpadroid/lists">lists</a>, <a href="https://www.npmjs.com/package/@arpadroid/list-manager">list manager</a>, <a href="https://www.npmjs.com/package/@arpadroid/logger">logger</a>, <a href="https://www.npmjs.com/package/@arpadroid/messages">messages</a>, <a href="https://www.npmjs.com/package/@arpadroid/module">module</a>, <a href="https://www.npmjs.com/package/@arpadroid/navigation">navigation</a>, <a href="https://www.npmjs.com/package/@arpadroid/resources">resources</a>, <a href="https://www.npmjs.com/package/@arpadroid/services">services</a>, <a href="https://www.npmjs.com/package/@arpadroid/signals">signals</a>, <a href="https://www.npmjs.com/package/@arpadroid/style-bun">style-bun</a>, <a href="https://www.npmjs.com/package/@arpadroid/tools">tools</a>, and <a href="https://www.npmjs.com/package/@arpadroid/ui">UI</a> packages.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm run build
npm run check:types
npm run lint
npm test
```

The `prepublishOnly` script runs the package's Arpadroid publish gate against the installed release environment.

<div id="contributing"></div>

## 🤝 Contributing

Issues and contribution requests should be submitted through the [repository issue tracker](https://github.com/arpadroid/framework/issues).

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
