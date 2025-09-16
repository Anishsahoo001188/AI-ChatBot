import { useState } from "react";
import "./App.css";
import Chat from "./components/Chat/chat";
import Controls from "./components/Controls/controls";
import { Assistant } from "./Assitants/googleai";
import Loader from "./components/Loader/loader";

const assistant = new Assistant();

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function handleContentSend(content) {
    setMessages(prev => [...prev, { content, role: "user" }]);
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 0)); // let UI update

    try {
      const result = await assistant.chat(content, messages);
      setMessages(prev => [...prev, { content: result, role: "assistant" }]);
    } catch {
      setMessages(prev => [...prev, { content: "Error: Failed to get a response.", role: "assistant" }]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="App">
      <header className="Header">
        <img src="/chat-bot.png" className="Logo" alt="AI CHATBOT" />
        <h2 className="Title">AI Chatbot</h2>
      </header>

      <div className="ChatContainer">
        <Chat messages={messages} />
        {isLoading && <Loader />}
      </div>

      <Controls onSend={handleContentSend} disabled={isLoading} />
    </div>
  );
}

export default App;
