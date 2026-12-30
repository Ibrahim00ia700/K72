import { Link } from "react-router-dom"


const BottomText = () => {
  return (
    <div className="text-white font-[MyCustom1] lg:mb-0 mb-2 gap-3  flex lg:gap-6 justify-center text-center uppercase text-[8vw]">
      <Link to='/project' className=" lg:border-5 border-3 lg:pt-7   hover:text-green-600 hover:border-green-600z leading-[5vw]   rounded-full px-6 lg:py-4 py-2 pt-3 ">Work</Link>
      <Link to='/agence'  className=" lg:border-5  lg:pt-7 border-3 hover:text-green-600 hover:border-green-600z leading-[5vw]  rounded-full px-6 lg:py-4 pt-3 py-2 ">Agency</Link>
    </div>
  )
}

export default BottomText