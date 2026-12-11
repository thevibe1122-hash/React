
import { HashRouter as Router ,Routes,Route } from "react-router-dom"
import Home from "./pages/home"
import Page2 from "./pages/page2"
import TermsAndConditions from "./pages/page3"
import AboutPage from "./pages/page1"
import { Page4 } from "./pages/page4"
import { Layout } from "./layout"

function App() {
  
  return(<>
  
    <Router>
      <Routes>
        <Route element = {<Layout/>}>
        <Route path="/" element={<Home/>} />
        <Route path="/page1" element={<AboutPage/>} />
        <Route path="/page2" element={<Page2/>} />
        <Route path="/page4" element={<Page4/>} />
        <Route path="/page3" element={<TermsAndConditions/>} />
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App


