import "./chat.css"
export default function Chat({messages}){
    const welcome_msg={
        role:"assitant",
        content:"Hello! How can i assist you right now?"
    }
    return(
        <div className="chat">
            {[welcome_msg,...messages].map(({role,content},index)=>{
                return(<div key={index} className="message" data-role={role}>
                    {content}
                </div>)
            })}
        </div>
    );
}