import Test from "./pages/Test"

const routesConfig = [
  { path: "/", Component: () => <div>index</div> },
  { path: "/test", Component: Test },
]

export default routesConfig
