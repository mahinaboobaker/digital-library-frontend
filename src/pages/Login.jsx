function Login() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom,#020617,#1e1b4b,#000)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#111827",
          padding: "30px",
          borderRadius: "15px",
          width: "400px",
          color: "white",
        }}
      >
        <h2 style={{ textAlign: "center" }}>
          Login to Digital Library
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            marginBottom: "10px",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
          }}
        />

        <p
          style={{
            color: "#60a5fa",
            cursor: "pointer",
          }}
        >
          Forgot Password?
        </p>

        <button
          style={{
            width: "100%",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        >
          Login
        </button>

        <p style={{ marginTop: "15px" }}>
          Don't have an account? Register
        </p>
      </div>
    </div>
  );
}

export default Login;