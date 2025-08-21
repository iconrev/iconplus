const path = require('path');
const nodeExternals = require('webpack-node-externals');
const slsw = require('serverless-webpack');
const webpack = require('webpack');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  entry: slsw.lib.entries,
  target: 'node',
  mode: slsw.lib.webpack.isLocal ? 'development' : 'production',
  externals: [
    nodeExternals({
      allowlist: [
        '@aws-sdk/client-cognito-identity-provider',
        'mysql2',
        '@aws-sdk/client-dynamodb',
        '@aws-sdk/client-sns',
        './models',
        /^\.\/functions/,
        /^\.\/services/,
        /^\.\/auth/
      ]
    }),
    'aws-sdk',
    '@aws-sdk/client-dynamodb',
    '@aws-sdk/client-sns',
    '/var/runtime/aws-sdk'
  ],
  output: {
    libraryTarget: 'commonjs2',
    path: path.resolve(__dirname, '.webpack'),
    filename: '[name].js'
  },
  resolve: {
    alias: {
      'sequelize': path.resolve(__dirname, 'node_modules/sequelize/dist/lib/sequelize.js'),
      '@models': path.resolve(__dirname, 'models'),
      'mysql2': path.resolve(__dirname, 'node_modules/mysql2')
    },
    extensions: ['.js', '.json'],
    fallback: {
      fs: false,
      path: false,
      stream: false
    }
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      }
    ]
  },
  plugins: [
    new webpack.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/
    }),
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production')
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: 'models', to: 'models' }, // ✅ ISSO garante que os models entrem no bundle
        { from: 'functions', to: 'functions' }, // ✅ Copia as functions
        { from: 'services', to: 'services' }, // ✅ Copia os services
        { from: 'auth', to: 'auth' }, // ✅ Copia os auth
        { from: 'config', to: 'config' } // ✅ Copia as configs
      ]
    })
  ],
  optimization: {
    minimize: false, // Desabilita minificação para debug
    usedExports: false,
    concatenateModules: false,
    splitChunks: false
  }
};
