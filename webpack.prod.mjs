import HtmlWebpackPlugin from "html-webpack-plugin"
import { merge } from "webpack-merge"
import common from "./webpack.common.mjs"

export default merge(common, {
  mode: "production",
  devtool: "source-map", // Recommended for production
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html.template",
    }),
  ],
  // Add production-only plugins (e.g., MiniCssExtractPlugin) here
})
