import { BrowserRouter,Route,Routes } from "react-router";
import { Home } from "./pages/Home";
import { Notfound } from "./pages/Notfound";
import { useState } from "react";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route>
          <Route index element={<Home/>}/>
          <Route path="*" element={<Notfound/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
