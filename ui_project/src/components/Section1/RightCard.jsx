import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full flex shrink-0 flex-nowrap relative w-80 rounded-4xl ">
        
        <RightCardContent id={props.id} color={props.color} img={props.img} intro={props.intro} tag={props.tag}/>
        
        
    </div>
  )};
export default RightCard;