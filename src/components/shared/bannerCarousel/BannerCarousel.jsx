import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const BannerCarousel = () => {
  return (
    <div className="w-full max-w-6xl mx-auto overflow-hidden rounded-2xl">
      <Carousel
        showThumbs={false}
        showStatus={false}
        infiniteLoop
        autoPlay
        interval={3000}
        swipeable
        emulateTouch
      >
        {/* Slide 1 */}
        <div>
          <img
            src="https://i.ibb.co.com/vm0w4vD/s22ultra.jpg"
            alt="Banner 1"
            className="w-full h-[55vh] md:h-[60vh] lg:h-[70vh] object-cover"
          />
        </div>

        {/* Slide 2 */}
        <div>
          <img
            src="https://i.ibb.co.com/vm0w4vD/s22ultra.jpg"
            alt="Banner 2"
            className="w-full h-[55vh] md:h-[60vh] lg:h-[70vh] object-cover"
          />
        </div>

        {/* Slide 3 */}
        <div>
          <img
            src="https://i.ibb.co.com/vm0w4vD/s22ultra.jpg"
            alt="Banner 3"
            className="w-full h-[55vh] md:h-[60vh] lg:h-[70vh] object-cover"
          />
        </div>
      </Carousel>
    </div>
  );
};

export default BannerCarousel;
