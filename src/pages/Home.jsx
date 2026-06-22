import Navbar from "../components/Navbar";

function Home() {
  const books = [
    {
      title: "Atomic Habits",
      author: "James Clear",
      image:
        "https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL.jpg",
    },
    {
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      image:
        "https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg",
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      image:
        "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg",
    },
    {
      title: "Ikigai",
      author: "Hector Garcia",
      image:
        "https://images-na.ssl-images-amazon.com/images/I/81l3rZK4lnL.jpg",
    },
    {
      title: "Think and Grow Rich",
      author: "Napoleon Hill",
      image:
        "https://images-na.ssl-images-amazon.com/images/I/81-QB7nDh4L.jpg",
    },
    {
      title: "Psychology of Money",
      author: "Morgan Housel",
      image:
        "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom, #020617, #0f172a, #1e1b4b)",
        color: "white",
      }}
    >
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "70px 20px",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
          }}
        >
          📚 BookVerse
        </h1>

        <h2>Discover Your Next Great Read</h2>

        <p
          style={{
            color: "#cbd5e1",
          }}
        >
          Borrow books, share knowledge and connect with readers.
        </p>
      </div>

      {/* Search Bar */}

      <div
        style={{
          width: "85%",
          margin: "auto",
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search books..."
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <select
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        >
          <option>All Categories</option>
          <option>Novel</option>
          <option>Science</option>
          <option>History</option>
          <option>Biography</option>
        </select>

        <button
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {/* Suggested Books */}

      <div
        style={{
          width: "90%",
          margin: "50px auto",
        }}
      >
        <h2>📚 Suggested Books</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {books.map((book, index) => (
            <div
              key={index}
              style={{
                background: "#111827",
                padding: "15px",
                borderRadius: "12px",
              }}
            >
              <img
                src={book.image}
                alt={book.title}
                style={{
                  width: "100%",
                  height: "320px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />

              <h3>{book.title}</h3>

              <p>{book.author}</p>

              <button
                style={{
                  width: "100%",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                View Book
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;