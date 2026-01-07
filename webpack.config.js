const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;

const sharedDependencies = {
  react: { singleton: true, requiredVersion: '^18.2.0' },
  'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
  // '@grafana/faro-web-sdk': { singleton: true, requiredVersion: '^1.10.0' },
  // Note: @grafana/faro-web-sdk is NOT shared so each micro frontend can have its own instance
};

module.exports = [
  // Main Content Remote
  {
    name: 'mainContent',
    mode: 'development',
    devtool: 'source-map',
    entry: './packages/main-content/src/index.ts',
    output: {
      path: path.resolve(__dirname, 'dist/main-content'),
      publicPath: '/main-content/',
      clean: true,
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'mainContent',
        filename: 'remoteEntry.js',
        exposes: {
          './MainContent': './packages/main-content/src/MainContent',
        },
        shared: sharedDependencies,
      }),
    ],
  },

  // Sidebar Remote
  {
    name: 'sidebar',
    mode: 'development',
    devtool: 'source-map',
    entry: './packages/sidebar/src/index.ts',
    output: {
      path: path.resolve(__dirname, 'dist/sidebar'),
      publicPath: '/sidebar/',
      clean: true,
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'sidebar',
        filename: 'remoteEntry.js',
        exposes: {
          './Sidebar': './packages/sidebar/src/Sidebar',
        },
        shared: sharedDependencies,
      }),
    ],
  },

  // Shell (Host)
  {
    name: 'shell',
    mode: 'development',
    devtool: 'source-map',
    entry: './packages/shell/src/index.tsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      publicPath: '/',
      clean: {
        keep: /^(main-content|sidebar)\//,
      },
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'shell',
        remotes: {
          mainContent: 'mainContent@/main-content/remoteEntry.js',
          sidebar: 'sidebar@/sidebar/remoteEntry.js',
        },
        shared: sharedDependencies,
      }),
      new HtmlWebpackPlugin({
        template: './packages/shell/public/index.html',
        filename: 'index.html',
      }),
    ],
    devServer: {
      port: 3000,
      static: {
        directory: path.join(__dirname, 'dist'),
      },
      hot: true,
      historyApiFallback: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
  },
];

