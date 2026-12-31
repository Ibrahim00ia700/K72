import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef } from "react";
import { NavBarContext } from "../../context/NavContext";


const NavDiv = () => {


  
     let [NavCome,setNavCome]=useContext(NavBarContext);
      
     
     



  const AllLinksRef = useRef(null);
  const FullScreenRef = useRef(null);
  const CrossRef = useRef(null);


  
  const tl = gsap.timeline(); 
  
  function gsapAnimation(){

    tl.to(FullScreenRef.current,{
          display : 'block'
        })
    
      tl.to(".navstair", {
        height: '100%',
        ease: "power3.out",
        stagger: {
          amount: -0.2,
        },
      });

       tl.set(CrossRef.current,{
        opacity : 1,
        duration : 0.05,
        x : 0,
       
      });

      

      
     

      
      tl.to('.navLink', {
        opacity : 1,
        
        
      },"-=0.2");



      tl.fromTo('.Link',
  {
    opacity: 0,
    rotateX: 90,
  },
  {
    opacity: 1,
    rotateX: 0,
    duration: 0.5,
    ease: "power3.out",
    stagger: {
      amount: 0.2,
    },
  }
);
      

  }
 
  function gsapAnimationReverse(){
    
    
  

    tl.to('.Link', {
      opacity : 0,
      rotateX : 90,
      duration:0,
      stagger: {
        amount: 0.2,
      },
      
    });

    
      tl.to(CrossRef.current,{
        opacity : 0,
        x : 30,
        duration : 0.1
      })


    
     tl.to(".navstair", {
        height: 0,
        ease: "power3.out",
        stagger: {
          amount: -0.3,
        },
      });

      
      
      

      

      tl.to(FullScreenRef.current,{
        display : 'none'
      })
  }
  
  
  useGSAP(
    function () {
      
      if(NavCome){
        
        gsapAnimation();
  
      } else {
          gsapAnimationReverse();
      }
      

     
    },[NavCome]
    
  );
  return (
     
    
    

    <div ref={FullScreenRef} className="h-screen  absolute hidden z-50 w-screen    text-white">
       
      <div  className="h-screen w-screen fixed">
        <div  className="h-full w-full  flex ">
          <div className="navstair h-full w-1/5 bg-black"></div>
          <div className="navstair h-full w-1/5 bg-black"></div>
          <div className="navstair h-full w-1/5 bg-black"></div>
          <div className="navstair h-full w-1/5 bg-black"></div>
          <div className="navstair h-full w-1/5 bg-black"></div>
        </div>
      </div>
    <div ref={AllLinksRef} className="lg:mt-0 mt-[86px] lg:pt-0 pt-[83px] relative">

      <div className=" relative lg:top-4 top-[-150px]">
        <div className="flex  w-full">
        <div className="px-4 lg:mt-0 mt-[-10px] lg:mr-0 mr-[-175px]">
            <svg className="lg:w-28 w-20" xmlns="http://www.w3.org/2000/svg"  width="103" height="44" viewBox="0 0 103 44">
                      <path fillRule="evenodd" fill="white" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
        </div>
        <div onClick={()=>{
          setNavCome(false);
        }} ref={CrossRef} className="group lg:mt-0 mt-[-2px] lg:ml-[80vw] right-6 top-2 absolute   ml-auto mr-1 lg:h-20 h-7 lg:w-28 w-7 lg:mt-0 mt-2  cursor-pointer   ">
              <div className="group-hover:bg-[#D3FD50] absolute -rotate-45 bg-white origin-top h-10 lg:h-40 w-0.5 "> </div>
              <div className="group-hover:bg-[#D3FD50] absolute rotate-45 bg-white origin-top right-0 h-10 lg:h-40 w-0.5 "> </div>
        </div>
    </div>
      </div>

  <div className="navLink  h-full w-full pt-[10vw]">

      
     
      <div className="Link w-screen origin-top  relative   justify-center text-center">
        
        <h1 className="text-[9vw]  leading-[7vw] pt-3 uppercase font-[MyCustom] border-y">
          Work
        </h1>
        <div className="w-full flex MoveLink text-black absolute  overflow-hidden top-0.5 h-8 lg:h-27 bg-[#D3FD50]   justify-center text-center">
          
            <div className=" Moving flex   items-center">
              <h1 className="whitespace-nowrap lg:pb-0   text-[9vw] lg:leading-[7vw]  lg:pt-5 uppercase font-[MyCustom1]">
                See Everything
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/10.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0  text-[9vw] leading-[7vw]   lg:pt-5 uppercase font-[MyCustom1]">
                See Everything
              </h1>
              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2 shrink-0 object-cover rounded-full w-80 "
                src="/images/9.jpg"
                alt=""
              />
            
            </div>
        <div className="Moving  flex  items-center">

              <h1 className="whitespace-nowrap text-[9vw] lg:pb-0  leading-[7vw]  lg:pt-5 uppercase font-[MyCustom1]">
                See Everything
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/10.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap text-[9vw] lg:pb-0  leading-[7vw]   lg:pt-5 uppercase font-[MyCustom1]">
                See Everything
              </h1>
              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2 shrink-0 object-cover  rounded-full w-80 "
                src="/images/9.jpg"
                alt=""
              />
            
        </div>
    
        </div>
        
      </div>
      <div className="Link w-screen origin-top relative   justify-center text-center">
        
        <h1 className="text-[9vw]  leading-[7vw] pt-3 uppercase font-[MyCustom] border-y">
          Agent
        </h1>
        <div className="w-full flex MoveLink text-black  absolute overflow-hidden top-0.5 h-8 lg:h-27 bg-[#D3FD50]   justify-center text-center">
          
            <div className=" Moving flex  items-center">
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5  text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Know Us
              </h1>

              <img
                className="h-28 mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/1.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Know Us
              </h1>
              <img
                className="h-[8vw] shrink-0 object-cover mt-2 rounded-full w-80 "
                src="/images/2.jpg"
                alt=""
              />
            
            </div>
        <div className="Moving  flex  items-center">

              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Know Us
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/1.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Know Us
              </h1>
              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2 shrink-0 object-cover  rounded-full w-80 "
                src="/images/2.jpg"
                alt=""
              />
            
        </div>
    
        </div>
        
      </div>
      <div className="Link w-screen origin-top relative   justify-center text-center">
        
        <h1 className="text-[9vw] leading-[7vw] pt-3 uppercase font-[MyCustom] border-y">
          Contact
        </h1>
        <div className="w-full flex MoveLink absolute text-black h-8 lg:h-27 overflow-hidden top-0.5 bg-[#D3FD50]   justify-center text-center">
          
            <div className=" Moving flex  items-center">
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Send Us a fax
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2 rounded-full w-80 shrink-0 object-cover   "
                src="/images/1.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Send us a fax
              </h1>
              <img
                className="lg:h-28 h-20  lg:mt-2 shrink-0 object-cover mt-2 rounded-full w-80 "
                src="/images/2.jpg"
                alt=""
              />
            
            </div>
        <div className="Moving  flex  items-center">

              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Send us a fax
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/1.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Send us a fax
              </h1>
              <img
                className="lg:h-28 h-20  lg:mt-2 shrink-0 object-cover mt-2 rounded-full w-80 "
                src="/images/2.jpg"
                alt=""
              />
            
        </div>
    
        </div>
        
      </div>
      <div className="Link w-screen origin-top  relative   justify-center text-center">
        
        <h1 className="text-[9vw] leading-[7vw] pt-3 uppercase font-[MyCustom] border-y">
          Blog
        </h1>
        <div className="w-full flex MoveLink absolute overflow-hidden top-0.5 h-8 lg:h-27 text-black bg-[#D3FD50]   justify-center text-center">
          
            <div className=" Moving flex  items-center">
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Read Articles
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/9.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Read Articles
              </h1>
              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2 shrink-0 object-cover mt-2 rounded-full w-80 "
                src="/images/9.jpg"
                alt=""
              />
            
            </div>
        <div className="Moving  flex  items-center">

              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Read Articles
              </h1>

              <img
                className="lg:h-28 h-20 mt-0 lg:mt-2  rounded-full w-80 shrink-0 object-cover   "
                src="/images/9.jpg"
                alt=""
              />
              <h1 className="whitespace-nowrap lg:pb-0 pb-3.5 text-[9vw] leading-[7vw]  pt-5 uppercase font-[MyCustom1]">
                Read Articles
              </h1>
              <img
                className="lg:h-28 h-20  lg:mt-2 shrink-0 object-cover mt-2 rounded-full w-80 "
                src="/images/9.jpg"
                alt=""
              />
            
        </div>
    
        </div>
        
      </div>
    </div>
    </div>
  </div>
    
  );
};

export default NavDiv;
