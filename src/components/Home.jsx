import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      
      <h1 className="text-5xl font-bold text-blue-800 mb-6">
        Parking Management System
      </h1>
      <div className="w-full max-w-3xl mt-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{ delay: 2500 }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
        >
        <SwiperSlide>
         <div
           className="h-72 rounded-lg flex items-center justify-center text-3xl font-bold text-white bg-cover bg-center"
           style={{
           backgroundImage:
             "url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a')"
           }}
         >
          Secure Parking
         </div>
        </SwiperSlide>

        <SwiperSlide>
         <div
          className="h-72 rounded-lg flex items-center justify-center text-3xl font-bold text-white bg-cover bg-center"
          style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1493238792000-8113da705763')"
          }}
         >
          Easy Vehicle Management
         </div>
        </SwiperSlide>

        <SwiperSlide>
         <div
           className="h-72 rounded-lg flex items-center justify-center text-3xl font-bold text-white bg-cover bg-center"
           style={{
           backgroundImage:
             "url('https://images.unsplash.com/photo-1487754180451-c456f719a1fc')"
           }}
          >
            Affordable Pricing Plans
          </div>
        </SwiperSlide>
        </Swiper>
      </div>
      <div className="flex flex-col gap-4 text-lg">
        <Link to="/employee" className="text-blue-700 hover:text-blue-900">
          Add Employee
        </Link>

        <Link to="/vehicle" className="text-blue-700 hover:text-blue-900">
          Add Vehicle
        </Link>

        <Link to="/feedback" className="text-blue-700 hover:text-blue-900">
          Feedback
        </Link>

        <Link to="/pricing" className="text-blue-700 hover:text-blue-900">
          Pricing Plans
        </Link>
      </div>

    </div>
  );
}

export default Home;
