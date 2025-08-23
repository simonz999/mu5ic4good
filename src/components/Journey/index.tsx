"use client";
import React, { useRef, useEffect } from "react";
import SectionTitle from "../Common/SectionTitle";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Journey = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
  };

  return (
    <>
      <section className="pt-16">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="bg-bg pt-10 pb-20 text-gray-200 dark:bg-gray-800 dark:text-gray-300">
              <div className="mx-auto max-w-4xl px-4">
                <div className="m-auto block text-center">
                  {/*<video width="640" height="480" controls autoPlay loop muted>
                <source src="/VIGB4016.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>*/}

                  <Slider {...settings}>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/ulaUK3kDmLY"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/SowKT57O5oE"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/s3E4-A2VD-Y"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/PwLydCi9KAs"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/KUEauWgkuDw"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/H9lX46rF53Y"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/6f2h2z4OSbg"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/I4uFa3kmuiA"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/rdtv5uWOYNY"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/tjIEKjrCRvk"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/ktYiYl8snd0"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>

                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/JZ8i8CLwovM"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/GZvSOpzBEns"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/w9ZnoYNtysE"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/ylkYGpnw2ho"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/sdyW454utWU"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/v5j9_bwbKgg"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/KGYWCtUx2uQ"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                    <div>
                      <iframe
                        className="h-64 w-full md:h-96 lg:h-[600px]"
                        src="https://www.youtube.com/embed/6Ibg77wf6Aw"
                        title="MU5IC4GOOD: Raising Awareness on the Benefits of Music Therapy for Children with Autism"
                        allowFullScreen
                      />
                    </div>
                  </Slider>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Journey;
