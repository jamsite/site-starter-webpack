const path = require('path')
const { WebpackManifestPlugin } = require('webpack-manifest-plugin')

const src = path.join(__dirname, 'src')

module.exports = {
  mode: 'development',
  entry: path.join(src, 'scripts', 'main.js'),
  output: {
    path: path.join(src, 'public', 'scripts'),
    publicPath: '/scripts/',
    filename: '[name].[contenthash:8].js',
    // webpack manifest is written there
    allowOutside: [path.join(src, 'data-static')]
  },
  plugins: [
    new WebpackManifestPlugin({
      writeToFileEmit: true,
      fileName: path.join(src, 'data-static', 'webpack-manifest.json')
    })
  ]
}
