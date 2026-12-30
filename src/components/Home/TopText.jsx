import video from "/public/myvideo.mp4"


const TopText = () => {
  return (
    <div>
      <div className="text-white font-[MyCustom1] mt-[256px] cursor-default text-[9vw] lg:mt-[55px] leading-[10vw] text-center uppercase">
        <div>
           The spark for
        </div>
        <div className="flex justify-center">
            all <div className="overflow-hidden h-[9vw] w-[16vw] rounded-full" > <video src={video} autoPlay muted loop></video> </div>   things
        </div>
        <div>
               creative

        </div>

      </div>
    </div>
  )
}

export default TopText