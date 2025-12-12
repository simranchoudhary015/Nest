import slider1 from '../assets/slider1.png'
import slider2 from '../assets/slider2.png'
function Slider(){
    return(
        <>
        <div className='row'>
            <div className='col-lg-12 col-sm-12'>
         <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active s1">
      <img src={slider1} className="d-block w-100" alt="...">
      </img>
     <div className="card-img-overlay">
    <h1 className="card-title fw-bold mt-5 ms-5">Fresh Vegetables <br></br>Big Discount</h1>
    <p className="card-text mt-4 ms-5">Save up to 50% off on your first order</p>
    <form className="d-flex" role="search">
        <input className="form-control me-2 rounded-pill w-25 mt-4 ms-5 position-relative" type="search" placeholder="Your email address" aria-label="Search"/>
        <input className="btn btn-primary rounded-pill position-absolute sbtn" type="button" value="Subscribe"/>
      </form>
    
    </div>
    </div>
    <div className="carousel-item">
      <img src={slider2} className="d-block w-100" alt="..."></img>
      <div className="card-img-overlay">
    <h1 className="card-title fw-bold mt-5 ms-5">Don't Miss Amazing<br></br> Grocery Deals</h1>
    <p className="card-text mt-4 ms-5">Singup for the daily newsletter</p>
   <form className="d-flex" role="search">
        <input className="form-control me-2 rounded-pill w-25 mt-4 ms-5 position-relative" type="search" placeholder="Your email address" aria-label="Search"/>
       <input className="btn btn-primary rounded-pill position-absolute sbtn" type="button" value="Subscribe"/>
      </form>

  </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
</div>
</div>
        </>
    )
}
export default Slider