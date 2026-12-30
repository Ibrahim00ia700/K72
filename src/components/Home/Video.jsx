import BottomText from "./BottomText";
import TopText from "./TopText";
import myVideo from "/myvideo.mp4";


const Video = () => {
  return (
 <div>

    <div className="h-screen fixed w-screen ">
        <video className="h-screen w-full object-cover"  autoPlay muted loop src={myVideo}></video>
    </div>
    <div className=" relative justify-between h-screen w-screen flex flex-col">
         <TopText/>
         <BottomText/>
    </div>
</div>
  )
}

export default Video