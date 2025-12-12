import logo from '../assets/logo.svg'
import { useState } from 'react'
function Header(){
   const[NavbarVisible,setNavbarVisible]=useState(false)
    return(
        <>
        <hr />
    <div className="head">
        <div className="row">
            <div className="col lg-4 sm-6">
               <img src={logo} alt="" /> 
            </div>
            <div className='col-4 search'>
            <nav className="navbar bg-body-tertiary">
  <div className="container-fluid">
    <form className="d-flex" role="search">
      <input className="form-control hs" type="search" placeholder="Search" aria-label="Search" />
    </form>
  </div>
</nav>
            </div>
            <div className='col-4'>
                <ul className='ulist d-flex gap-4'>
                    <li className='f'><i class="fa-regular fa-circle fa-xl "></i><span>Compare</span></li>
                    <li><i className="fa-regular fa-heart fa-xl"></i><span>Wishlist</span></li>
                    <li><i className="fa-solid fa-cart-shopping fa-xl"></i><span>Cart</span></li>
                    <li className='f'><i class="fa-regular fa-user fa-xl "></i><span>Account</span></li>
                </ul>
                 <div className="i">
       {
        NavbarVisible ?
        <i className="fa-solid fa-xmark cancel" onClick={()=> setNavbarVisible(!NavbarVisible)}></i>:
        <i className="fa-solid fa-bars" onClick={()=>setNavbarVisible(!NavbarVisible)}></i>
       }

        </div>
            </div>
               
          </div>
    </div>

     <div id="menu" className={`${NavbarVisible?`show`:`hide`}`} >
        <form className="d-flex" role="search">
      <input className="form-control msearch" type="search" placeholder="Search" aria-label="Search" />
    </form>
    <ul>
        <li>Home</li>
        <li>about</li>
        <li>contact</li>
        <li>shop</li>
    </ul>
    </div>
    <hr />
  
        </>
    )
}
export default Header