import { useEffect, useState } from "react";
import socket from "../socket/socket";

import LandingPage from "../components/LandingPage";
import SearchPage from "../components/SearchPage";
import ChatPage from "../components/ChatPage";
import StrangerLeft from "../components/StrangerLeftPage";

function Home() {

  const [name, setName] = useState("");
  const [strangerName, setStrangerName] = useState("");
const [onlineCount, setOnlineCount] = useState(0);
  const [roomID, setRoomID] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [strangerLeft, setStrangerLeft] = useState(false);
const [isTyping, setIsTyping] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // helper
  const addMessage = (msg) => {
    setMessages((prev) => [...prev, msg]);
  };

  useEffect(() => {

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

      socket.on("online-users", (data) => {
    setOnlineCount(data.count);
  });


    socket.on("matched", ({ roomID, strangerName }) => {

      setRoomID(roomID);
      setStrangerName(strangerName);
      setIsSearching(false);
      setStrangerLeft(false);

    });

    socket.on("receive-message", (data) => {
      addMessage(data);
    });

    socket.on("stranger-disconnected", () => {

      setStrangerLeft(true);
      setMessages([]);
      setRoomID(null);
      setStrangerName("");

    });

    socket.on("typing", () => {
  setIsTyping(true);
});

socket.on("stop-typing", () => {
  setIsTyping(false);
});

    return () => {
      socket.off("connect");
      socket.off("matched");
      socket.off("receive-message");
      socket.off("stranger-disconnected");
      socket.off("online-users");
    };

  }, []);

  // join queue
  const joinQueue = () => {

    if (!name.trim()) return;

    setIsSearching(true);
    setStrangerLeft(false);

    socket.emit("join-queue", {
      name,
    });

  };

  //handling typing event 
  const handleTyping = (e) => {
  setMessage(e.target.value);

  socket.emit("typing-start", {
    roomID,
  });

  clearTimeout(window.typingTimer);

  window.typingTimer = setTimeout(() => {
    socket.emit("typing-stop", {
      roomID,
    });
  }, 1000);
};

  // send message
  const handleSend = () => {

    if (!message.trim()) return;
    if (!roomID) return;

    addMessage({
      message,
      senderId: socket.id,
    });

    socket.emit("message-sent", {
      roomID,
      message,
    });

    setMessage("");

  };
//handle next btn 
const handleNextStranger = () => {
socket.emit("next-stranger");
  setMessages([]);
  setRoomID(null);
  setStrangerName("");
  setStrangerLeft(false);
  setIsSearching(true);
socket.emit("next-stranger");
  socket.emit("join-queue", {
    name,
  });

};
  
  // UI FLOW (IMPORTANT)

return (
  <div>

    {/* GLOBAL HEADER */}
    <div style={{
      padding: "10px",
      borderBottom: "1px solid #ddd",
      textAlign: "center"
    }}>
      🟢 Online Users: {onlineCount}
    </div>

    {/* PAGES */}
    {!roomID && !isSearching && !strangerLeft && (
      <LandingPage
        name={name}
        setName={setName}
        joinQueue={joinQueue}
      />
    )}

    {isSearching && <SearchPage />}

    {strangerLeft && (
      <StrangerLeft
        onFindNew={() => {
          setStrangerLeft(false);
          setIsSearching(true);
          socket.emit("join-queue", { name });
        }}
      />
    )}

    {roomID && (
      <ChatPage
        strangerName={strangerName}
        messages={messages}
        message={message}
        setMessage={setMessage}
        handleSend={handleSend}
        isTyping={isTyping}  
        handleTyping={handleTyping}
        handleNextStranger={handleNextStranger}
      />
    )}

  </div>
);
}

export default Home;