import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stairs = (props) => {
  const StairsDiv = useRef(null);
   
  const Appref = useRef(null);





  const path = useLocation().pathname;

  const tl = gsap.timeline();

  useGSAP(
    function () {
      tl.to(StairsDiv.current, {
        display: "block",
      });

      tl.from(".stair", {
        height: 0,

        stagger: {
          amount: -0.3,
        },
      });

      tl.to(".stair", {
        y: "100%",
        stagger: {
          amount: 0.3,
        },
      });

      tl.to(StairsDiv.current, {
        display: "none",
      });

      tl.to(".stair", {
        y: "0%",
      });
       
      gsap.from(Appref.current,{
        opacity : 0,
        delay : 1.3,
        scale : 1.2,
      })

    },
    [path],
  );

  return (
    <div>
      <div ref={StairsDiv} className="h-screen w-full  fixed z-20 top-0">
        <div className="h-full w-full flex ">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={Appref}>
        {props.children}
      </div>
    </div>
  );
};

export default Stairs;
