
import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/Projects/ProjectCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";


const Project = () => {

     let Projets=[
      {
      image1 : '/images/10.jpg',
      image2 : '/images/12.jpg'
     },
     {
      image1 : 'images/13.jpg',
      image2 : 'images/14.jpg'
     }, {
      image1 : 'images/15.jpg',
      image2 : 'images/16.jpg'
     },
     {
      image1 : 'images/17.jpg',
      image2 : 'images/18.jpg'
     },
     {
      image1 : 'images/19.jpg',
      image2 : 'images/20.jpg'
     },
     {
      image1 : 'images/21.jpg',
      image2 : 'images/22.jpg'
     }
    ]  
    
    gsap.registerPlugin(ScrollTrigger)
  
  useGSAP(function () {
  gsap.from(".hero", {
    height: '100px',
    stagger: {
      each: 0.4,
    },
    ease: "none",
    scrollTrigger: {
      trigger: ".lol",
      start: "top 100%",
      end: "top -150%",
      scrub: 1.5,
    },
  });
});




  return (
    <div>
      <div className="w-full pt-[50vw] lg:pt-[20vw] h-116 m-2 ">
        <h1 className="font-[MyCustom1] uppercase text-[13vw]">Work</h1>
      </div>

      <div className="lol m-2 lg:mb-0 lg:mt-0 -mt-70   ">
        
        {Projets.map(function(elem,idx){
          return  <div key={idx} className="hero h-75 w-full mt-3 flex lg:flex-row flex-col gap-3"> 
           <ProjectCard elem={elem}  />
           
           </div>
          
        })}

        
      </div>
    </div>
  );
};

export default Project;
