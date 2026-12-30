const ProjectCard = (props) => {
   
   
  
   
  
    
   
  
  return (
    <>
      
        <div className="h-full lg:w-1/2 group hover:rounded-4xl rounded-none relative overflow-hidden transition-all  object-cover">
          <img className="h-full w-full" src={props.elem.image1} alt="" />

          <div className="opacity-0 absolute group-hover:opacity-100 transition-all flex justify-center text-white items-center top-0 left-0 h-full w-full bg-black/20 ">
            <h2 className="font-[MyCustom1] pt-2 border-4  rounded-[10vw] px-8 uppercase text-[5vw]">
              View Project
            </h2>
          </div>
        </div>
     
      
        <div className="h-full group hover:rounded-4xl rounded-none relative overflow-hidden transition-all lg:w-1/2 object-cover">
          <img className="h-full w-full" src={props.elem.image2} alt="" />

          <div className="opacity-0 absolute group-hover:opacity-100 transition-all flex justify-center text-white items-center top-0 left-0 h-full w-full bg-black/20 ">
            <h2 className="font-[MyCustom1] pt-2 border-4  rounded-[10vw] px-8 uppercase text-[5vw]">
              View Project
            </h2>
          </div>
        </div>
      

    </>
  );
};

export default ProjectCard;
