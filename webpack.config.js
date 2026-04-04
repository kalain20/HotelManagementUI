const { AngularWebpackPlugin } = require('@ngtools/webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin'); // <-- AJOUTER CECI
const path = require('path');

module.exports = {
  mode: 'production',
  entry: './src/main.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
  },
  resolve: {
    extensions: ['.ts', '.js'], // <-- AJOUTER CECI pour aider Webpack à trouver les fichiers
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        loader: '@ngtools/webpack',
      },
    ],
  },
  plugins: [
    new AngularWebpackPlugin({
      tsconfig: './tsconfig.json',
      // Supprimez entryModule si vous êtes sur une version récente d'Angular (13+)
      sourceMap: true,
    }),
    new HtmlWebpackPlugin({
      template: './src/index.html', // <-- INDIQUEZ VOTRE FICHIER SOURCE
      inject: 'body'                // <-- IL AJOUTERA LE SCRIPT AUTOMATIQUEMENT
    }),
  ],
};
