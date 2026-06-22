function StrangerLeft({ onFindNew }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          background: "#1e293b",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            fontSize: "60px",
            marginBottom: "15px",
          }}
        >
          💬
        </div>

        <h2
          style={{
            color: "#f8fafc",
            marginBottom: "10px",
          }}
        >
          Conversation Ended
        </h2>

        <p
          style={{
            color: "#94a3b8",
            lineHeight: "1.6",
            marginBottom: "25px",
          }}
        >
          The chat has ended.
          <br />
          Ready to meet someone new?
        </p>

        <button
          onClick={onFindNew}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#3b82f6",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Find New Stranger 🚀
        </button>

        <p
          style={{
            color: "#64748b",
            marginTop: "20px",
            fontSize: "13px",
          }}
        >
          Anonymous • Random • Real-Time
        </p>
      </div>
    </div>
  );
}

export default StrangerLeft;