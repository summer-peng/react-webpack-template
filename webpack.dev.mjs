import path from "path"
import { fileURLToPath } from "url"
import HtmlWebpackPlugin from "html-webpack-plugin"
import { merge } from "webpack-merge"
import createEnvSubstPlugin from "./env-subst-plugin.js"
import common from "./webpack.common.mjs"

// __filename and __dirname equivalents in ESM
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default merge(common, {
  mode: "development",
  devtool: "inline-source-map",
  devServer: {
    server: "https",
    static: {
      directory: path.join(__dirname, "dist"),
    },
    compress: true,
    port: 3000,
    open: true,
    historyApiFallback: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
    createEnvSubstPlugin({
      variable: {
        ENV: "local",
        API_BASE_URL: "my-localhost",
        SENTRY_DSN: "",
      },
    }),
  ],
  // Add development-only plugins (e.g., React Refresh Webpack Plugin) here
})
