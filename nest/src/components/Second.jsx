import cat1 from '../assets/cat1.png'
import cat2 from '../assets/cat2.png'
import cat3 from '../assets/cat3.png'
import cat4 from '../assets/cat4.png'
import cat5 from '../assets/cat5.png'
import cat9 from '../assets/cat9.png'
import cat11 from '../assets/cat11.png'
import cat12 from '../assets/cat12.png'
import cat13 from '../assets/cat13.png'
import cat14 from '../assets/cat14.png'
import cat15 from '../assets/cat15.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/navigation'
function Second(){
    return(
        <>
        <nav class="navbar navbar-expand-lg bg-body-tertiary secn">
  <div class="container-fluid">
    <a class="navbar-brand" href="#"><h2>Featured Categories</h2></a>
    <div class="collapse navbar-collapse" id="navbarText">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link" href="#">Cake & Milk</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Coffe & Teas</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active text-success" aria-current="page" href="#">Pet Foods</a>
        </li>
         <li class="nav-item">
          <a class="nav-link" href="#">Vegetables</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div className="secondn">
    <div className="row">
        <div className="col-sm-12 mt-3">
         <a class="navbar-brand" href="#"><h2>Featured Categories</h2></a>    
        </div>
    </div>
    <div className="row">
        <div className="col-sm-12">
        <ul className="sl d-flex gap-3">
        <li>Cake & milk</li>
        <li>Coffee & Teas</li>
        <li>Pet Food</li><br />
        <li>Vegetable</li>
    </ul>
    </div>
    </div>
</div>
<div className='sec'>
     <Swiper modules={[Navigation, Autoplay]}
            // slidesPerView={10}
            speed={2000}
            loop={true}
            navigation={{ Clickable: true }}
            // autoplay={{
            //   delay: 1000,
            // }}
            breakpoints={{
              0: {slidesPerView: 2},
             575:{slidesPerView: 4},
             768:{slidesPerView: 5},
             992:{slidesPerView: 7},
             1200:{slidesPerView: 8},
             1300:{slidesPerView: 10}


            }}
          >
            <SwiperSlide>
             <div class="card c1">
    <img src={cat1} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Vegetables</h5>
      <p class="card-text"><small class="text-body-secondary"> 72 items</small></p>
    </div>
    </div>
 </SwiperSlide>
 <SwiperSlide>
  <div class="card c2">
    <img src={cat2} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Strawberry</h5>
      <p class="card-text"><small class="text-body-secondary">36 iems</small></p>
    </div>
    </div>  
 </SwiperSlide>
 <SwiperSlide>
    <div class="card c3">
    <img src={cat3} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Snack</h5>
      <p class="card-text"><small class="text-body-secondary">56 items</small></p>
    </div>
    </div>
 </SwiperSlide>
 <SwiperSlide>
    <div class="card c4">
    <img src={cat4} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Black plum</h5>
      <p class="card-text"><small class="text-body-secondary">123 items</small></p>
    </div>
    </div>
 </SwiperSlide>
<SwiperSlide>
  <div class="card c5">
    <img src={cat5} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Custard apple</h5>
      <p class="card-text"><small class="text-body-secondary">34 items</small></p>
    </div>
    </div>
</SwiperSlide>
<SwiperSlide>
  <div class="card c9">
    <img src={cat9} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Red apple</h5>
      <p class="card-text"><small class="text-body-secondary">54 items</small></p>
    </div>
    </div>
</SwiperSlide>
<SwiperSlide>
  <div class="card c11">
    <img src={cat11} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Peach</h5>
      <p class="card-text"><small class="text-body-secondary">14 items</small></p>
    </div>
    </div>
    </SwiperSlide>
    <SwiperSlide>
      <div class="card c12">
    <img src={cat12} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Organic kiwi</h5>
      <p class="card-text"><small class="text-body-secondary">28 items</small></p>
    </div>
    </div>
    </SwiperSlide>
    <SwiperSlide>
      <div class="card c13">
    <img src={cat13} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Cake & milk</h5>
      <p class="card-text"><small class="text-body-secondary">26 items</small></p>
    </div>
    </div>
    </SwiperSlide>
    <SwiperSlide>
      <div class="card c14">
    <img src={cat14} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Coffee & Tea </h5>
      <p class="card-text"><small class="text-body-secondary">89 items</small></p>
    </div>
    </div>
    </SwiperSlide>
    <SwiperSlide>
      <div class="card c15">
    <img src={cat15} class="card-img-top" width="50px" height="80px" alt="..."/>
    <div class="card-body secht">
      <h5 class="card-title">Headphone</h5>
      <p class="card-text"><small class="text-body-secondary">87 items</small></p>
    </div>
    </div>
    </SwiperSlide>
            </Swiper>
            </div>
        </>
    )
}
export default Second