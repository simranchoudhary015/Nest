import { useState } from "react"
function Nav(){
    return(
        <>
        <div className="row nav">
            <div className="col-3">
            <div className="dropdown">
  <button className="btn btn-secondary dropdown-toggle buttonc fw-bold" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    All<br></br><p><i className="fa-solid fa-box-open"></i>Browse</p>category
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item" href="#">Action</a></li>
    <li><a className="dropdown-item" href="#">Another action</a></li>
    <li><a className="dropdown-item" href="#">Something else here</a></li>
  </ul>
</div>
            </div>
            <div className="col-7">
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse nav" id="navbarNavDropdown">
      <ul className="navbar-nav gap-2">
        <li className="nav-item di">
          <a className="nav-link active" aria-current="page" href="#"> <i class="fa-solid fa-fire"></i> Details</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
           Home
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home1</a></li>
            <li><a className="dropdown-item" href="#">Home2</a></li>
            <li><a className="dropdown-item" href="#">Home3</a></li>
            <li><a className="dropdown-item" href="#">Home4</a></li>
            <li><a className="dropdown-item" href="#">Home5</a></li>
            <li><a className="dropdown-item" href="#">Home6</a></li>
        </ul>
        </li>
          <li className="nav-item di">
          <a className="nav-link active" aria-current="page" href="#">About</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
           Shop
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home1</a></li>
            <li><a className="dropdown-item" href="#">Home2</a></li>
            <li><a className="dropdown-item" href="#">Home3</a></li>
            <li><a className="dropdown-item" href="#">Home4</a></li>
            <li><a className="dropdown-item" href="#">Home5</a></li>
            <li><a className="dropdown-item" href="#">Home6</a></li>
        </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
           Vendors
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home1</a></li>
            <li><a className="dropdown-item" href="#">Home2</a></li>
            <li><a className="dropdown-item" href="#">Home3</a></li>
            <li><a className="dropdown-item" href="#">Home4</a></li>
            <li><a className="dropdown-item" href="#">Home5</a></li>
            <li><a className="dropdown-item" href="#">Home6</a></li>
        </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Mega menu
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home1</a></li>
            <li><a className="dropdown-item" href="#">Home2</a></li>
            <li><a className="dropdown-item" href="#">Home3</a></li>
            <li><a className="dropdown-item" href="#">Home4</a></li>
            <li><a className="dropdown-item" href="#">Home5</a></li>
            <li><a className="dropdown-item" href="#">Home6</a></li>
        </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Blog
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home1</a></li>
            <li><a className="dropdown-item" href="#">Home2</a></li>
            <li><a className="dropdown-item" href="#">Home3</a></li>
            <li><a className="dropdown-item" href="#">Home4</a></li>
            <li><a className="dropdown-item" href="#">Home5</a></li>
            <li><a className="dropdown-item" href="#">Home6</a></li>
        </ul>
        </li>
         <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
        Pages
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Home1</a></li>
            <li><a className="dropdown-item" href="#">Home2</a></li>
            <li><a className="dropdown-item" href="#">Home3</a></li>
            <li><a className="dropdown-item" href="#">Home4</a></li>
            <li><a className="dropdown-item" href="#">Home5</a></li>
            <li><a className="dropdown-item" href="#">Home6</a></li>
        </ul>
        </li>
         <li className="nav-item di">
          <a className="nav-link active" aria-current="page" href="#">Contact</a>
        </li>
      </ul>
    </div>
  </div>
  
</nav></div>
<div className="col-2">
          <div className='siden'>
      <div className='he'>
     <ul>
        <li><i className="fa-solid fa-headphones fa-2x ml-5 headphone"></i></li>
        <li><h4>1900-<br/>888</h4><p>24/7 Support <br />Center</p></li>
        
      </ul>
      </div></div>
            
            </div>


            
        </div>
        <hr />
        </>
    )
}
export default Nav