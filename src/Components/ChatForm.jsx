import { useRef } from "react";

const ChatForm = ({ chatHistory, setChatHistory, generateBotresponse }) => {

    const inputRef = useRef();

    const handleFormSubmit = (e) =>{
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if(!userMessage) return;
        inputRef.current.value = "";

        //update Chat History with the user's message
        setChatHistory((history) => [...history, { role: "user", text: userMessage}]);

        //Add a "Thinking..." Placeholder for the bot response
        setTimeout(() => {
             setChatHistory((history) => [...history, { role: "model", text: "Thinking..."}]);

        //Call the Function to generate the bot's response 
        generateBotresponse([...chatHistory, { role: "user", text: userMessage}]);
        }, 600);
    }

  return (
    <form action="#" className="chat-form" onSubmit={handleFormSubmit}>
              <input ref={inputRef} type="text" placeholder="Message..."        
               className="message-input" required />
               <button className="material-symbols-rounded">keyboard_arrow_up</button>
            </form>
  )
}

export default ChatForm