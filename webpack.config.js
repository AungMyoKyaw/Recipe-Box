const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: ['./app/js/index.jsx'],
    output: {
      filename: 'build.js',
      path: path.resolve(__dirname, 'build'),
      clean: isProduction,
    },
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          include: path.resolve(__dirname, 'app/js'),
          loader: 'babel-loader',
        },
        {
          test: /\.scss$/,
          include: path.resolve(__dirname, 'app/style'),
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'sass-loader',
          ],
        },
      ],
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    plugins: [
      new MiniCssExtractPlugin({
        filename: 'style.css',
      }),
    ],
    devServer: {
      static: {
        directory: path.resolve(__dirname, 'build'),
      },
      port: 3000,
      hot: true,
      open: true,
    },
    devtool: isProduction ? false : 'source-map',
  };
};
