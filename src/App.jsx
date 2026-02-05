import { BrowserRouter, Routes, Route } from "react-router-dom"

import routesConfig from "./routes-config"

const App = () => {
  return (
    <BrowserRouter>
      <h1>Hello, Webpack with React111!</h1>
      <Routes>
        {routesConfig.map((config, index) => {
          return <Route key={index} path={config.path} element={<config.Component />} />
        })}
      </Routes>
    </BrowserRouter>
  )
}

export default App
