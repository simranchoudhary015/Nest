function Fourth(){
    return(
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
              <div className='hea'>
                <a className="navbar-brand fw-bold " href="#"><h2>Popular Products</h2></a>
              </div>
  <div className="container-fluid fo">
    
    <div className="collapse navbar-collapse" id="navbarText">
      <ul className="navbar-nav">
        <li className="nav-item">
          <a className="nav-link active text-success" aria-current="page" href="#">All</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Milks and Dairies</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Coffe and Teas</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Pet Foods</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Meats</a>
        </li>
         <li className="nav-item">
          <a className="nav-link" href="#">Vegetables</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Fruits</a>
        </li>
      </ul>
    </div>
  </div>
</nav>

<div className="secondn">
    <div className="row">
        <div className="col-sm-12 mt-3">
         <a class="navbar-brand" href="#"><h2>Popular Products</h2></a>    
        </div>
    </div>
    <div className="row">
        <div className="col-sm-12">
        <ul className="sl d-flex gap-3">
        <li>Milks and Dairies</li>
        <li>Coffe and Teas</li>
        <li>Pet Food</li><br/>
        <li>Meats</li>
        <li>Vegetables</li>
        <li>Fruits</li>
    </ul>
    </div>
    </div>
</div>
        </>
    )
}
export default Fourth