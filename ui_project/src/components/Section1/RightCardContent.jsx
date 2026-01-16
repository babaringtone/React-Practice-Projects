import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="h-full w-80 overflow-hidden relative  rounded-4xl ">
      <img className="h-full w-full object-cover " src={props.img} alt="" />
      <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className="bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center">{props.id + 1}</h2>
        <div>
            <p className=" text-shadow-2xs text-xl leading-relaxed text-white mb-14">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.Dolores pariatur quis cupiditate atque delectus ut.</p>
            <div className="flex justify-between">
                <button style={{backgroundColor:props.color}} className="text-white font-medium px-7 py-3 rounded-full ">{props.tag}</button>
                <button className="bg-blue-600 text-white font-medium px-3 py-2 rounded-full " ><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 5 20 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right-icon lucide-arrow-right">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
            </div>
        </div>
      </div>
    </div>
  )};
export default RightCardContent;  