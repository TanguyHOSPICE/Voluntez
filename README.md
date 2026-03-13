# React + TypeScript + Vite

# VoluntezApp

VoluntezApp is a React application template set up with Vite, featuring Hot Module Replacement (HMR) and some ESLint rules to ensure code quality.

## Features

-   **React with Vite**: Fast and efficient development setup.
-   **Hot Module Replacement (HMR)**: Instant updates without full reloads.
-   **ESLint Configuration**: Pre-configured with essential linting rules.

## Plugins

Currently, two official plugins are available:

-   [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh.
-   [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh.

## Expanding the ESLint Configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

-   Configure the top-level `parserOptions` property like this:

```js
export default {
	// other rules...
	parserOptions: {
		ecmaVersion: 'latest',
		sourceType: 'module',
		project: ['./tsconfig.json', './tsconfig.node.json'],
		tsconfigRootDir: __dirname,
	},
};
```

-   Replace `plugin:@typescript-eslint/recommended` with `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`.
-   Optionally add `plugin:@typescript-eslint/stylistic-type-checked`.
-   Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list.

## Environment Configuration

Create a `.env` file in the root of your project and add the following:

```
VITE_API_BASE_URL='YourApiUrl'
```

Replace `'YourApiUrl'` with the actual base URL of your API.

## Getting Started

1. **Clone the repository**:

```sh
git clone https://gitlab.com/yourusername/voluntezApp.git
cd voluntezApp
```

2. **Install dependencies**:

Using npm:

```sh
npm install
```

Using pnpm:

```sh
pnpm install
```

3. **Run the development server**:

Using npm:

```sh
npm run dev
```

Using pnpm:

```sh
pnpm run dev
```

4. **Build for production**:

Using npm:

```sh
npm run build
```

Using pnpm:

```sh
pnpm run build
```

5. **Preview the production build**:

Using npm:

```sh
npm run preview
```

Using pnpm:

```sh
pnpm run preview
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
