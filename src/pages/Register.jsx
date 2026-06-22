function Register() {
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
          width: "450px",
          color: "white",
        }}
      >
        <h2>Add New Book</h2>

        <input
          type="text"
          placeholder="Author Name"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
          }}
        />

        <input
          type="text"
          placeholder="Book Name"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
          }}
        />

        <input
          type="file"
          style={{
            width: "100%",
            marginBottom: "15px",
          }}
        />

        <button
          style={{
            width: "100%",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius: "8px",
          }}
        >
          Upload Book
        </button>

        <div
          style={{
            marginTop: "25px",
          }}
        >
          <h3>Suggested Books</h3>

          <img
            src="https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL.jpg"
            alt="Atomic Habits"
            width="120"
          />

          <img
            src="https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg"
            alt="Rich Dad Poor Dad"
            width="120"
          />

          <img
            src="https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg"
            alt="The Alchemist"
            width="120"
          />
        </div>
      </div>
    </div>
  );
}

export default Register;