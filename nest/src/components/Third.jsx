import banner1 from '../assets/banner1.png'
import banner2 from '../assets/banner2.png'
import banner3 from '../assets/banner3.png'
function Third(){
    return(
        <>
         <div className='container-fluid d-flex gap-2 thir'>
        <div className="row">
            <div className="col-lg-4 col-sm-12">
              <div class="card">
  <img src={banner1} class="card-img" alt="..."/>
  <div class="card-img-overlay">
    <h4 class="card-title mt-5 fw-bold">Everyday Fresh &<br></br>
Clean with Our<br></br>
Products</h4>
<button type="button" class="btn btn-success">Shop now <i class="fa-solid fa-arrow-right"></i></button>
 </div>
</div>
            </div>
            <div className='col-lg-4 col-sm-12'>
                <div class="card">
  <img src={banner2} class="card-img" alt="..."/>
  <div class="card-img-overlay">
    <h4 class="card-title mt-5 fw-bold">Make your Breakfast<br></br>
Healthy and Easy</h4>
   <button type="button" class="btn btn-success mt-4">Shop now <i class="fa-solid fa-arrow-right"></i></button> 
  </div>
</div>
            </div>
            <div className='col-lg-4 col-sm-12'>
                <div class="card">
  <img src={banner3} class="card-img" alt="..."/>
  <div class="card-img-overlay">
    <h4 class="card-title mt-5 fw-bold">The best Organic<br></br>
Products Online</h4>
<button type="button" class="btn btn-success mt-4">Shop now <i class="fa-solid fa-arrow-right"></i></button>
    </div>
    </div>
            </div>
        </div>
        </div>
        </>
    )
}
export default Third