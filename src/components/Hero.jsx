import curve from "../assets/hero/curve.png";
import robot from "../assets/hero/robot.jpg";
import heroBackground from "../assets/hero/hero-background.jpg";
import Button from "./Button";
import Section from "./Section";
import { BackgroundCircles, BottomLine, Gradient } from "./design/Hero";
import { heroIcons } from "../constants"
import { ScrollParallax } from "react-just-parallax";
import { useRef } from "react";
import Generating from "./Generating";
import Notification from "./Notification";
import CompanyLogos from "./CompanyLogos";
const Hero = () => {
  const parallaxRef = useRef(null);

  return (
    <section 
      className="pt-48 -mt-21"
      crosses
      crossesOffset='lg:translate-y-[5.25rem]'
      customPaddings
      id="hero"
    >
      <div className="container relative" ref={parallaxRef}>
        <div className="relative z-1 max-w-248 mx-auto text-center mb-16 lg:mb-20 lg:mb:[6rem]">
          <h1 className="h1 mb-6">
            Explore the power of{" "}
            <span className="text-color-1">AI</span> with 
            <div>
              <span className="inline-block relative">
                Brainwave{" "}
                <img 
                  src={curve}
                  className="absolute top-full left-0 w-full xl:mt-2"
                  width={624}
                  height={28}
                  alt="Curve"
                />
              </span>
            </div>
          </h1>

          <p className="body-1 max-w-3xl mx-auto mb-6 text-n-2 lg:mb-8">
            Unlock the potential of{" "}
            <span className="text-color-1">AI</span> with BrainwaveCurve. Our
            cutting-edge platform harnesses the power of{" "}
            <span className="text-color-1">AI</span> to revolutionize your
            business and drive success.
          </p>

          <Button href='/pricing' white>
            Get Started
          </Button>
        </div>
        <div className="relative max-w-92 mx-auto md:max-w-5xl xl:mb-24">
          <div className="relative z-1 p-0.5 rounded-full bg-conic-gradient">
            <div className="relative bg-n-8 rounded-2xl">
              <div className="h-[1.4rem] bg-n-10 rounded-t-[0.9rem]" />
              <div className="aspect-33/40 rounded-b-[0.9rem] overflow-hidden md:aspect-[688=/490] lg:aspect-1024/490">
                <img
                  src={robot}
                  className="w-full scale-[1.7] translate-y-[8%] md:scale-[1] md:-translate-y-[10%] lg:-translate-y-[23%]"
                  width={1024}
                  height={490}
                  alt="AI Robot"
                />
                {/* <ScrollParallax isAbsolutelyPositioned>
                  <Generating  className="absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:-translate-x-1/2" />
                </ScrollParallax> */}
                <Generating  className="absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:-translate-x-1/2" />

                <ScrollParallax isAbsolutelyPositioned>
                  <ul className="hidden absolute -left-22 bottom-30 px-1 py-1 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl xl:flex">
                    {heroIcons.map((icon, index) => (
                      <li className="p-5" key={index}>
                        <img src={icon} alt={icon} width={24} height={25} />
                      </li>
                    ))}
                  </ul>
                </ScrollParallax>

                <ScrollParallax isAbsolutelyPositioned>
                  <Notification 
                    className="hidden absolute -right-22 bottom-44 w-[18] xl:flex"
                    title="Code generation"
                  />
                </ScrollParallax>
              </div>
            </div>
                <Gradient />
          </div>

          <div className="absolute -top-[54%] left-1/2 w-[234%] -translate-x-1/2 md:-top-[46%] md:w-[138%] lg:-top-[104%]">
            <img 
              src={heroBackground} 
              className="w-full"
              width={1444}
              height={1800}
              alt="AI Robot" 
            />
          </div>
          <BackgroundCircles />
        </div>

        <CompanyLogos className='hidden relative z-10 mt-20 lg:block'/>
      </div>

      <BottomLine />
    </section>)
};

export default Hero;
