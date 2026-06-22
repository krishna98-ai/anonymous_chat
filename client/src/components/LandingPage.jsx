function LandingPage({ name, setName, joinQueue }) {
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
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#f8fafc",
            marginBottom: "10px",
            fontSize: "2.2rem",
          }}
        >
          💬 Bhasad Chat
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
            lineHeight: "1.6",
          }}
        >
          Meet random people from around the world.
          <br />
          No signup. No history. Just chat.
        </p>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "1px solid #334155",
            background: "#0f172a",
            color: "white",
            fontSize: "15px",
            outline: "none",
            marginBottom: "15px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={joinQueue}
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
          Start Chat 🚀
        </button>

        <p
          style={{
            color: "#64748b",
            marginTop: "20px",
            fontSize: "13px",
          }}
        >
          Anonymous • Real-Time • Random Matching
        </p>
      </div>
    </div>
  );
}

export default LandingPage;