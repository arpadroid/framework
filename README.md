# README - **_`@arpadroid/framework`_**

![version](https://img.shields.io/badge/version-1.1.0-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/framework) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/framework/issues)

> A browser-ready bundle of the Arpadroid component ecosystem, with TypeScript declarations, custom-element assets, themes, and translations.

## ✨ Features

🧩 **Complete Bundle** - Ships the Arpadroid UI, form, application, navigation, list, context, resource, service, and tool APIs<br>
🌐 **Browser Components** - Defines the Arpadroid custom elements in a single ES module bundle<br>
🎨 **Theme Assets** - Includes default, dark, and mobile theme configurations<br>
🌍 **Translations** - Ships English and Spanish i18n assets<br>
🎯 **Type Declarations** - Publishes generated declarations for TypeScript consumers<br>

<div id="installation"></div>

## 📦 Installation

```bash
npm install @arpadroid/framework
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported.

## 🚀 Quick Start

Import the browser bundle from the package root:

```javascript
import '@arpadroid/framework';
```

The package is an ES module and registers its custom elements when loaded in a browser.

For build tooling, import the framework build configuration:

```javascript
import config from '@arpadroid/framework/arpadroid.config';
```

## 📖 Exports

- `@arpadroid/framework` - Main browser bundle and generated TypeScript declarations
- `@arpadroid/framework/arpadroid.config` - Arpadroid build configuration
- `@arpadroid/framework/dist/themes/*` - Built theme CSS, fonts, and assets

The package ships `custom-elements.json`, theme assets, and i18n assets. It does not provide a Node.js CLI or a separate CSS entrypoint.

## 🌐 Runtime Requirements

The root bundle expects browser APIs including `document`, `window`, `customElements`, `HTMLElement`, and `navigator`. Use it in browser code or a browser-like environment; it is not a server-only Node.js module.

## 🤝 Contributing

Issues and contribution requests should be submitted through the repository issue tracker.

## 📄 License

MIT
