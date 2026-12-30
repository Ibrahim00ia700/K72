import { useGSAP, } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react"

const Agence = () => {
    
  gsap.registerPlugin(ScrollTrigger);

  const ImageArray=[
     "/images/1.jpg",
     "/images/2.jpg",
     "/images/3.jpg",
     "/images/4.jpg",
     "/images/5.jpg",
     "/images/6.jpg",
     "/images/7.jpg",
     "/images/8.jpg",
  ]

    const imageDiv = useRef(null);
    const image = useRef(null);


    useGSAP(function() {
      gsap.to(imageDiv.current,{
        scrollTrigger:{

          trigger: imageDiv.current,
          start : 'top 18%',
          end : 'top -140%',
          pinSpacer : true,
          pinReparent : true,
          pinType : 'transform',
          scrub: 1,
          anticipatePin : 1,
          invalidateOnRefresh : true,
          pin: true,
          onUpdate : (elem)=>{

            let ImgIndex; 

            if(elem.progress < 1) {

                ImgIndex=  Math.floor(elem.progress * ImageArray.length);

            } else {

              ImgIndex =ImageArray.length-1;
            }
            
            image.current.src = ImageArray[ImgIndex];
            
            
              
          }
        }
      })
    })

  return (
    <div className="py-1">
      <div ref={imageDiv} className="absolute top-20 lg:top-50 left-18 lg:left-[32vw] w-20 lg:w-53 object-cover h-24 lg:h-70 overflow-hidden">
        <img ref={image} className="h-full w-full rounded-3xl" src="/images/1.jpg" alt="" />
      </div>
      <div className="cursor-default relative text-center mt-42 lg:mt-108  ">
        <h1 className="text-[17vw]  font-['MyCustom1'] leading-[13vw]">SEVEN7Y <br />
               TWO</h1>
      </div>
      <div className="lg:mt-3 mt-25 cursor-default w-62.5 lg:w-200 ml-[7%]  lg:ml-[40%] font-['MyCustom1'] ">
        <p className=" text-xl lg:text-6xl leading-[7vw] lg:leading-[4vw] ">&ensp; &ensp; &ensp; &ensp; &ensp; &ensp;We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.</p>
      </div>
      <div className="h-screen w-screen">

      </div>
    </div>
  )
}

export default Agence