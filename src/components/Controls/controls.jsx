import { useState } from "react";
import "./control.css"
export default function Controls({onSend}){
    const [content,setContent]=useState("");
    function handlecontentchange(event){
        setContent(event.target.value);
    }
    function handlecontentsend(){
        if(content.length>0){
            onSend(content);
            setContent("");
        }
    }
    function handleenterPress(event){
        if(event.key==='Enter'&& !event.shiftKey){
            event.preventDefault();
            handlecontentsend();
        }
    }
    return(
        <div className="Controls">
            <div className="TextAreaContainer">
                <textarea placeholder="Type your message here..." className="TextArea" onChange={handlecontentchange} onKeyDown={handleenterPress}></textarea>
            </div>
            <button className="Button" onClick={handlecontentsend}>{<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="M120-160v-640l760 320-760 320Zm80-120 474-200-474-200v140l240 60-240 60v140Zm0 0v-400 400Z"/></svg>}</button>
        </div>
    );
}
