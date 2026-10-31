import { useEffect, useRef, useState } from "react";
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

  const typingTimer = useRef(null);

  // Socket listeners
  useEffect(() => {
    const handleConnect = () => {
      console.log("Connected:", socket.id);
    };

    const handleOnlineUsers = (data) => {
      setOnlineCount(data.count);
    };

    const handleMatched = ({ roomID, strangerName }) => {
      setRoomID(roomID);
      setStrangerName(strangerName);

      setIsSearching(false);
      setStrangerLeft(false);
      setIsTyping(false);

      setMessages([]);
      setMessage("");
    };

    const handleReceiveMessage = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    const handleStrangerDisconnected = () => {
      setStrangerLeft(true);

      setMessages([]);
      setMessage("");
      setRoomID(null);
      setStrangerName("");
      setIsTyping(false);

      clearTimeout(typingTimer.current);
    };

    const handleTyping = () => {
      setIsTyping(true);
    };

    const handleStopTyping = () => {
      setIsTyping(false);
    };

    socket.on("connect", handleConnect);
    socket.on("online-users", handleOnlineUsers);
    socket.on("matched", handleMatched);
    socket.on("receive-message", handleReceiveMessage);
    socket.on("stranger-disconnected", handleStrangerDisconnected);
    socket.on("typing", handleTyping);
    socket.on("stop-typing", handleStopTyping);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("online-users", handleOnlineUsers);
      socket.off("matched", handleMatched);
      socket.off("receive-message", handleReceiveMessage);
      socket.off("stranger-disconnected", handleStrangerDisconnected);
      socket.off("typing", handleTyping);
      socket.off("stop-typing", handleStopTyping);

      clearTimeout(typingTimer.current);
    };
  }, []);

  // Join queue
  const joinQueue = () => {
    if (!name.trim()) return;

    setIsSearching(true);
    setStrangerLeft(false);

    setRoomID(null);
    setStrangerName("");
    setMessages([]);
    setMessage("");
    setIsTyping(false);

    socket.emit("join-queue", {
      name: name.trim(),
    });
  };

  // Typing event
  const handleTypingInput = (e) => {
    const value = e.target.value;
    setMessage(value);

    if (!roomID) return;

    socket.emit("typing-start", { roomID });

    clearTimeout(typingTimer.current);

    typingTimer.current = setTimeout(() => {
      socket.emit("typing-stop", { roomID });
    }, 1000);
  };

  // Send message
  const handleSend = () => {
    if (!message.trim() || !roomID) return;

    const messageData = {
      message: message.trim(),
      senderId: socket.id,
    };

    // Show message immediately in our chat
    setMessages((prev) => [...prev, messageData]);

    // Send to stranger
    socket.emit("message-sent", {
      roomID,
      message: message.trim(),
    });

    setMessage("");
  };

  // Next stranger
  const handleNextStranger = () => {
    if (!roomID) return;

    clearTimeout(typingTimer.current);

    setMessages([]);
    setMessage("");
    setRoomID(null);
    setStrangerName("");
    setIsTyping(false);

    setStrangerLeft(false);
    setIsSearching(true);

    // Emit only once
    socket.emit("next-stranger");
  };

  return (
    <div className="h-screen overflow-hidden">
      {/* Global online count */}
      <div className="border-b border-gray-700 bg-[#17212b] px-4 py-2 text-center text-sm text-gray-400">
        🟢 Online Users: {onlineCount}
      </div>

      {/* Landing Page */}
      {!roomID && !isSearching && !strangerLeft && (
        <LandingPage name={name} setName={setName} joinQueue={joinQueue} />
      )}

      {/* Searching Page */}
      {isSearching && <SearchPage />}

      {/* Stranger Left Page */}
      {strangerLeft && <StrangerLeft onFindNew={joinQueue} />}

      {/* Chat Page */}
      {roomID && (
        <ChatPage
          strangerName={strangerName}
          messages={messages}
          message={message}
          setMessage={setMessage}
          handleSend={handleSend}
          isTyping={isTyping}
          handleTyping={handleTypingInput}
          handleNextStranger={handleNextStranger}
        />
      )}
    </div>
  );
}

export default Home;
