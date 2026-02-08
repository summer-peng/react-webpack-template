import HtmlWebpackPlugin from "html-webpack-plugin"

const replace = ({ html, variable }) => {
  return html.replace(/\$\{(\w+)\}/g, (_, key) => {
    return variable[key] ?? `\${${key}}`
  })
}

const createEnvSubstPlugin =
  ({ variable }) =>
  (complier) => {
    complier.hooks.compilation.tap("EnvSubstLikePlugin", (compilation) => {
      HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tap("EnvSubstLikePlugin", (data) => {
        data.html = replace({ html: data.html, variable })
      })
    })
  }

export default createEnvSubstPlugin
