function SearchPage() {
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
          background: "#1e293b",
          padding: "50px",
          borderRadius: "20px",
          textAlign: "center",
          width: "100%",
          maxWidth: "450px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            fontSize: "60px",
            marginBottom: "20px",
          }}
        >
          🔍
        </div>

        <h1
          style={{
            color: "#f8fafc",
            marginBottom: "10px",
          }}
        >
          Finding Stranger...
        </h1>

        <p
          style={{
            color: "#94a3b8",
            lineHeight: "1.6",
            marginBottom: "25px",
          }}
        >
          Looking for someone to chat with.
          <br />
          This usually takes a few seconds.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            fontSize: "30px",
          }}
        >
          <span>•</span>
          <span>•</span>
          <span>•</span>
        </div>

        <p
          style={{
            color: "#64748b",
            marginTop: "25px",
            fontSize: "13px",
          }}
        >
          Stay on this page while we match you.
        </p>
      </div>
    </div>
  );
}

export default SearchPage;