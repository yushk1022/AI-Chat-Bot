import ChatbotIcon from './Components/ChatbotIcon'
import ChatForm from './Components/ChatForm'
import Chatmessage from './Components/Chatmessage';
import { useState } from 'react';


const App = () => {

  const [chatHistory, setChatHistory] = useState ([]);

  const generateBotresponse = async (history) => {

    // Format Chat History for API Request 
    history = history.map (({role, text}) => ({role, parts: [{text}]}));

     const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({contents: history}) 
    } 

      // Make theAPI call to the bots response 
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}?key=${import.meta.env.VITE_API_KEY}`, requestOptions);
      const data = await response.json();
      if(!response.ok) throw new Error(data.error.message || "Something went wrong!");

      const botResponse = data.candidates[0].content.parts[0].text;

      setChatHistory(history => {
        const newHistory = [...history];
        newHistory[newHistory.length - 1] = { role: "model", text: botResponse };
        return newHistory;
      });
    }
    catch (error) {
      console.log(error);
    }

  };

  return (
    <div className="container">
      <div className="chatbot-poup">
        {/* Chat Bot Header */}
         <div className="chat-header">
            <div className="header-info">
              <ChatbotIcon/>
               <h2 className="logo-text">Chatbot</h2>
              </div>
              <button className="material-symbols-rounded">keyboard_arrow_down</button>
          </div>

          {/* Chat Bot Body */}

          <div className="chat-body">
            <div className="message bot-message">
              <ChatbotIcon/>
              <p className="message-text">
                Hey There 👋 <br /> How can I help you today?
              </p>
            </div>

            {/* Render the chat history dynamically */}

            {chatHistory.map((chat, index) => (
              <Chatmessage key={index} chat={chat} />
            ))}

          </div>

          {/* Chat Bot Footer */}

          <div className="chat-footer">
            <ChatForm chatHistory={chatHistory} setChatHistory={setChatHistory} generateBotresponse={generateBotresponse}/>
          </div>
      </div>
    </div>
  )
}

export default App
