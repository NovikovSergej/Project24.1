const path = require('path');
const HtmlPlugin = require('html-webpack-plugin');
const CssPlugin = require('mini-css-extract-plugin');

module.exports = {
  entry: './src/index.jsx',
  output: {
    filename: 'bundle[fullhash].js',
    path: path.resolve(__dirname, 'build'),
    clean: true
  },
  mode: 'development',
  plugins: [
    new HtmlPlugin({
      template: './src/index.html'
    }),
    new CssPlugin({
      filename: 'main[fullhash].css'
    })
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.json'],
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        test: /\.css$/,
        use: [
          CssPlugin.loader,
          'css-loader'
        ]
      }
    ]
  },
  devServer: {
    port: 5500,
    static: {
      directory: path.join(__dirname, 'build')
    },
    devMiddleware: {
      writeToDisk: true
    },
    open: true
  }
};