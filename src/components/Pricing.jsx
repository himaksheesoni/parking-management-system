import Slider from "react-slick";

function Pricing() {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500
  };

  return (
    <section className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      
      <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">
        Pricing Plans
      </h2>

      <Slider {...settings}>

        <div className="mb-4 text-center">
          <h3 className="text-lg font-semibold text-indigo-600">
            Cycle
          </h3>
          <p className="text-gray-700">
            Daily: ₹5 | Monthly: ₹100 | Yearly: ₹500
          </p>
        </div>

        <div className="mb-4 text-center">
          <h3 className="text-lg font-semibold text-indigo-600">
            MotorCycle
          </h3>
          <p className="text-gray-700">
            Daily: ₹10 | Monthly: ₹200 | Yearly: ₹1000
          </p>
        </div>

        <div className="text-center">
          <h3 className="text-lg font-semibold text-indigo-600">
            Four Wheelers
          </h3>
          <p className="text-gray-700">
            Daily: ₹20 | Monthly: ₹500 | Yearly: ₹3500
          </p>
        </div>

      </Slider>

    </section>
  );
}

export default Pricing;