import { Link } from "react-router-dom"

function Navbar(){
    return (
      <>
        <nav class="Hero-bar navbar navbar-expand-lg bg-body-tertiary border-bottom">
          <div class="container-fluid d-flex text-center">
            <Link to = "/" class="navbar-brand" href="#">
              <img src="assets/logo.svg" className="w-25"></img>
            </Link>
            <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
              <div class="navbar-nav d-flex Navbar-righthalf">
                <Link to = "/signup" class="nav-link active" aria-current="page" href="#">
                  Signup
                </Link>
                <Link to = "/about" class="nav-link" href="#">
                  About
                </Link>
                <Link to = "products" class="nav-link" href="#">
                  Products
                </Link>
                <Link to = "/pricing" class="nav-link" href="#">
                  Pricing
                </Link>
                <Link to = "/support" class="nav-link" href="#">
                  Support
                </Link>
                <a className="nav-link" href="#">
                    <i class="fa-solid fa-bars"></i>                  
                </a>
              </div>
            </div>
          </div>
        </nav>
      </>
    );
}


export default Navbar;