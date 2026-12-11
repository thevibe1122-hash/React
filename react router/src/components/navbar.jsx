import { Link } from "react-router-dom";


function Navbar() {
 
return (
  <>
  <nav><Link to="/"><button>Home</button></Link>
      <Link to="/page1"><button>About</button></Link>
      <Link to="/page2"><button>contact us</button></Link>
      <Link to="/page3"><button>Terms and Conditions</button></Link>
      <Link to="/page4"><button>Page 4</button></Link>
    </nav>
  </>
)
}


export default Navbar;