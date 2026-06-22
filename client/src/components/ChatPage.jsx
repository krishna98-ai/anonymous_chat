import socket from "../socket/socket";

function ChatPage({
  strangerName,
  messages,
  message,
  handleSend,
  isTyping,
  handleTyping,
  handleNextStranger,
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          margin: "0 auto",
          background: "#1e293b",
          borderRadius: "20px",
          padding: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            borderBottom: "1px solid #334155",
            paddingBottom: "15px",
          }}
        >
          <div>
            <h2
              style={{
                color: "#f8fafc",
                margin: 0,
              }}
            >
              💬 Chat
            </h2>

            <p
              style={{
                color: "#94a3b8",
                margin: "5px 0 0",
              }}
            >
              Connected with {strangerName}
            </p>
          </div>

          <button
            onClick={handleNextStranger}
            style={{
              background: "#ef4444",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Next →
          </button>
        </div>

        {/* Messages */}
        <div
          style={{
            height: "450px",
            overflowY: "auto",
            borderRadius: "12px",
            background: "#0f172a",
            padding: "15px",
            marginBottom: "15px",

            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {messages.map((msg, index) => (
            <div
              key={index}
              style={{
                alignSelf:
                  msg.senderId === socket.id
                    ? "flex-end"
                    : "flex-start",

                background:
                  msg.senderId === socket.id
                    ? "#3b82f6"
                    : "#334155",

                color: "white",

                padding: "12px",
                borderRadius: "14px",

                maxWidth: "70%",
                wordBreak: "break-word",
              }}
            >
              {msg.message}
            </div>
          ))}

          {isTyping && (
            <div
              style={{
                color: "#94a3b8",
                fontSize: "13px",
              }}
            >
              ✍️ Stranger is typing...
            </div>
          )}
        </div>

        {/* Input */}
        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            value={message}
            onChange={handleTyping}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #334155",
              background: "#0f172a",
              color: "white",
              outline: "none",
            }}
          />

          <button
            onClick={handleSend}
            style={{
              background: "#22c55e",
              color: "white",
              border: "none",
              padding: "14px 20px",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;