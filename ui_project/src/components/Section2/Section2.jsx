import React from "react";
import { useState } from "react";

const Section2 = () => {

  const [title, setTitle] = useState('');
  const submitHandler = (e) => {
    e.preventDefault();
    console.log('Form submitted with title:', title);
    setTitle('');
    
  };
  return (
    <div className="w-full h-screen">
      <form className="flex flex-col items-center justify-center h-full" onSubmit={(e) => {
        submitHandler(e);
      }}>
        <input className="border-2 border-black" 
        type="text" 
        placeholder="Enter your name"
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}/>
        <button className="border-2 border-black ml-4 p-2 bg-blue-500 text-white">Submit</button>
      </form>
    </div>
  );
}
export default Section2;
//agar function ko kisi button ke andar call kar rahe ho toh woh automatically invoke ho jayega jab component render hoga. 
// Isliye aise cases me arrow function ka use karte hain jaise ki onClick={() => handleClick()} 
// taaki function tabhi call ho jab button click ho.
//without bracket in running function inside the onClick event handler
// onClick={handleClick} 
// Isse function tabhi call hoga jab button click hoga, bina kisi extra invocation ke during render.\

//now study DOM events in reactjs

// React me events camelCase me likhe jate hain, jaise onClick, onChange, onSubmit, etc.
// .target property event object ka ek hissa hota hai jo us element ko refer karta hai jahan event hua hai.
//.value property us element ka current value hota hai, jaise input field me jo user ne type kiya hai.
//above all are commands used in event handling in reactjs
// onClick, onChange, onSubmit ,onMouseMove, onMouseOver, onMouseOut, onKeyDown, onKeyUp, onFocus, onBlur, onDoubleClick, onContextMenu,
//  onDrag, onDrop, onScroll, onLoad, onError,onScroll, onWheel(mouse wheel moving ) etc
//elem.ClientHeight, elem.ClientWidth, elem.ScrollHeight, elem.ScrollWidth, elem.OffsetHeight, elem.OffsetWidth
//elem.ClientX, elem.ClientY, elem.PageX, elem.PageY, elem.ScreenX, elem.ScreenY,elem.DeltaY(for mouse wheel speed scrolling) etc
// These properties help in determining the size and position of elements as well as mouse coordinates during events.