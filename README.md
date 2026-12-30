# README - **_`@arpadroid/framework`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/framework) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/framework/issues) | 🤝 [Contributing](#contributing)

> A browser-ready bundle of the Arpadroid component ecosystem with TypeScript declarations, themes, translations, and custom-element metadata.

## ✨ Features

🧩 **Complete Bundle** - Combines the public application, UI, form, list, navigation, context, resource, service, i18n, gallery, and tool APIs<br>
🌐 **Browser Components** - Registers the Arpadroid custom elements when the root module loads<br>
🎨 **Theme Assets** - Publishes compiled default, dark, and mobile themes with their referenced assets<br>
🌍 **Translations** - Publishes compiled English and Spanish JSON resources<br>
🎯 **Type Declarations** - Exposes generated TypeScript declarations for the root bundle and build configuration<br>

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/framework
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported for installation and development.

The package is ESM-only. The root bundle is browser code and has import side effects because it registers custom elements.

## 🚀 Quick Start

### With A Bundler

Import and initialize the complete browser bundle from the package root, then load a compiled theme:

```javascript
import '@arpadroid/framework';
import '@arpadroid/framework/dist/themes/default/default.bundled.final.css';
```

### Directly In The Browser

Storybook serves the package's `dist` directory as the static root, then loads the bundle and theme assets with ordinary `<script>` and `<link>` tags. The same setup works in a static site:

```html
<!doctype html>
<html lang="en">
<head>
    <link rel="preload" href="/i18n/en.json" as="fetch" type="application/json" crossorigin>
    <link rel="stylesheet" href="/material-symbols/outlined.css">
    <link rel="stylesheet" href="/themes/default/default.bundled.final.css">

    <!-- Optional themes can be enabled when the application switches modes. -->
    <link id="mobile-styles" rel="stylesheet" href="/themes/mobile/mobile.bundled.final.css" disabled>
    <link id="dark-styles" rel="stylesheet" href="/themes/dark/dark.bundled.final.css" disabled>

    <script type="module" src="/arpadroid-framework.js"></script>
</head>
<body>
    <arpa-button icon="check_circle">Ready</arpa-button>

    <script type="module">
        await customElements.whenDefined('arpa-button');
    </script>
</body>
</html>
```

Copy the complete contents of `dist` into the directory exposed as `/`. Keeping its structure preserves the theme's relative font URLs, Material Symbols, translations under `/i18n`, and the bundle at `/arpadroid-framework.js`.

The framework initializes i18n from `/i18n/en.json` by default. To serve translations elsewhere, run this after the bundle has loaded:

```html
<script type="module">
    await import('/arpadroid-framework.js');
    window.i18nInstance.setPath('/assets/i18n');
    await window.i18nInstance.initialize();
</script>
```

### Build Tooling

For Arpadroid build tooling, import the published framework configuration:

```javascript
import config from '@arpadroid/framework/arpadroid.config';

export default config;
```

## 🧪 Browser Examples

### Interactive Button

The import registers the custom elements, so declarative markup works without a framework adapter. Wait for the element definition before accessing component methods:

```html
<arpa-button id="save-button" icon="save" tooltip="Save changes">
    Save profile
</arpa-button>

<script type="module">
    import '@arpadroid/framework';

    await customElements.whenDefined('arpa-button');

    document.querySelector('#save-button').addEventListener('click', async () => {
        const response = await fetch('/api/profile', { method: 'POST' });
        console.log('Profile saved:', response.ok);
    });
</script>
```

### Validated Form

Fields participate in the parent form automatically. `onSubmit` receives only successfully validated values, and a returned promise keeps the form in its loading state until completion:

```html
<arpa-form
    id="profile-form"
    title="Edit profile"
    success-message="Profile saved"
    debounce="0"
>
    <text-field id="name" label="Name" required></text-field>
    <email-field id="email" label="Email" required></email-field>
</arpa-form>

<script type="module">
    import '@arpadroid/framework';

    await customElements.whenDefined('arpa-form');

    const form = document.querySelector('#profile-form');
    await form.promise;

    form.onSubmit(async values => {
        await fetch('/api/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(values)
        });

        return { formValues: values };
    });
</script>
```

### Data-Driven List

Use a template for each list item, then provide records through the list resource:

```html
<arpa-list id="people" title="Team" has-resource items-per-page="20">
    <template template-type="list-item" image="{avatar}" title="{name}">
        <arpa-zone name="content">{role}</arpa-zone>
    </template>
</arpa-list>

<script type="module">
    import '@arpadroid/framework';

    await customElements.whenDefined('arpa-list');

    const list = document.querySelector('#people');
    await list.promise;

    await list.setItems([
        { name: 'Ada Lovelace', role: 'Engineer', avatar: '/avatars/ada.jpg' },
        { name: 'Grace Hopper', role: 'Computer scientist', avatar: '/avatars/grace.jpg' }
    ]);
</script>
```

The `promise` exposed by Arpadroid elements resolves after their internal render and initialization complete. Use it before calling component methods immediately after creating or connecting an element.

## 📖 Exports

- `@arpadroid/framework` - Browser bundle and generated root TypeScript declarations
- `@arpadroid/framework/arpadroid.config` - Arpadroid build configuration and its declaration
- `@arpadroid/framework/custom-elements.json` - Custom Elements Manifest
- `@arpadroid/framework/dist/themes/*` - Compiled theme CSS and referenced fonts or assets
- `@arpadroid/framework/dist/i18n/*` - Compiled translation JSON files, currently `en.json` and `es.json`

JSON and CSS subpaths require the matching support in the consuming runtime or bundler. The package does not provide a command-line interface.

## 🌐 Runtime And Dependencies

The root bundle expects browser APIs including `document`, `window`, `customElements`, `HTMLElement`, `navigator`, and the browser storage and networking APIs used by its modules. Use it in browser code or a browser-like environment; a plain Node.js process cannot execute the root entry point.

The browser modules are bundled into the root file. The package also declares Arpadroid ecosystem packages as peers because the published declaration graph references them and the config subpath executes `@arpadroid/module`. `yargs` is a direct runtime dependency of the config subpath.

The declared ecosystem peers cover application, context, forms, gallery, i18n, lists, list manager, logger, messages, module, navigation, resources, services, signals, style-bun, tools, tools-iso, tools-node, and UI packages.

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
