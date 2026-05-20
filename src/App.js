import "./App.css";

import { useEffect, useState } from "react";

function App() {

  
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [savedMovies, setSavedMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [aiInput, setAiInput] = useState("");
  const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.lang = "en-US";
  recognition.interimResults = false;
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const signupUser = async () => {

  const response = await fetch(
    "http://localhost:8080/auth/signup",
    {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
        password,
      }),
    }
  );

  const data = await response.text();

  alert(data);

if (data === "Signup Successful") {

  setShowSignup(false);

  setShowLogin(true);

 }
};
const loginUser = async () => {

  const response = await fetch(
    "http://localhost:8080/auth/login",
    {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.text();

alert(data);

if (data === "Login Successful") {

  localStorage.setItem(
    "userEmail",
    email
  );

  localStorage.setItem(
    "userName",
    name
  );

  setShowLogin(false);
 }
};
  

  // THEME

  const [darkMode, setDarkMode] = useState(true);

  // AUTH STATES

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  // FETCH MOVIES

 useEffect(() => {

  const savedEmail =
  localStorage.getItem("userEmail");

if (savedEmail) {

  setEmail(savedEmail);
}

  fetch("http://localhost:8080/movies")
    .then((res) => res.json())
    .then((data) => {
      setMovies(data);
    })
    .catch((err) => console.log(err));

}, []);

// FETCH WATCHLIST

useEffect(() => {

  if (!email) return;

  fetch(
    `http://localhost:8080/watchlist/${email}`
  )

    .then((res) => res.json())

    .then((data) => {

      const convertedMovies =
        data.map((item, index) => ({

          id: index,

          title: item.movieName,

          image: item.movieImage,

        }));

      setSavedMovies(convertedMovies);

    })

    .catch((err) => console.log(err));

}, [email]);

  // SEARCH FILTER

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  // TOP MOVIES

  const topMovies = [...movies]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 10);


  // GENRES

  const actionMovies = movies.filter(
    (movie) => movie.genre?.toLowerCase() === "action"
  );

  const comedyMovies = movies.filter(
    (movie) => movie.genre?.toLowerCase() === "comedy"
  );

  const sciFiMovies = movies.filter(
    (movie) =>
      movie.genre?.toLowerCase() === "sci-fi" ||
      movie.genre?.toLowerCase() === "sci fi"
  );

  const horrorMovies = movies.filter(
    (movie) => movie.genre?.toLowerCase() === "horror"
  );

  const romanceMovies = movies.filter(
    (movie) => movie.genre?.toLowerCase() === "romance"
  );

  // WATCHLIST

  const toggleWatchlist = async (movie) => {

  try {

    const response = await fetch(
      "http://localhost:8080/watchlist/add",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          userEmail: email,

          movieName: movie.title,

          movieImage: movie.image,

        }),
      }
    );

    const data = await response.text();

    alert(data);

    setSavedMovies([
      ...savedMovies,
      movie,
    ]);

  } catch (error) {

    console.log(error);
  }
};

const removeFromWatchlist = (movieTitle) => {

  const updatedMovies =
    savedMovies.filter(
      (movie) =>
        movie.title !== movieTitle
    );

  setSavedMovies(updatedMovies);
};

// VOICE SEARCH

const startVoiceSearch = () => {

  recognition.start();

  recognition.onresult = (event) => {

    const transcript =
      event.results[0][0].transcript;

    setAiInput(transcript);

  };

};


  // AI SEARCH

const handleAiSearch = () => {

  const query = aiInput.toLowerCase();

  if (!query) return;

  const movieDatabase = [

    {
      keywords: [
        "interstellar",
        "space",
        "black hole",
        "cooper",
        "nasa",
        "time travel",
      ],
      results: ["Interstellar", "Gravity", "The Martian"],
    },

    {
      keywords: [
        "i am vengeance",
        "batman",
        "dark knight",
        "gotham",
      ],
      results: ["The Dark Knight", "Batman Begins"],
    },

    {
      keywords: [
        "john wick",
        "dog revenge",
        "baba yaga",
        "hitman",
        "keanu reeves",
      ],
      results: ["John Wick", "Nobody", "Extraction"],
    },

    {
      keywords: [
        "iron man",
        "avengers",
        "thanos",
        "snap",
        "marvel",
        "endgame",
      ],
      results: [
        "Avengers Endgame",
        "Infinity War",
      ],
    },

    {
      keywords: [
        "matrix",
        "neo",
        "red pill",
        "blue pill",
        "simulation",
      ],
      results: ["The Matrix", "Inception", "Ready Player One"],
    },

    {
      keywords: [
        "mission impossible",
        "tom cruise",
        "spy",
        "agent",
      ],
      results: [
        "Mission Impossible Fallout",
        "Top Gun Maverick",
      ],
    },

    {
      keywords: [
        "fast and furious",
        "cars",
        "family",
        "racing",
        "see you again",
      ],
      results: [
        "Fast X",
        "2 Fast 2 Furious",
        "Need for Speed",
      ],
    },

  {
  keywords: [
    "sad",
    "emotional",
    "cry",
    "heartbreak",
  ],
  results: [
    "Interstellar",
    "Titanic",
  ],
},

{
  keywords: [
    "romantic",
    "love",
    "couple",
  ],
  results: [
    "Titanic",
    "La La Land",
  ],
},

{
  keywords: [
    "mind bending",
    "brain",
    "twist",
  ],
  results: [
    "Inception",
    "The Matrix",
  ],
},

{
  keywords: [
    "joker",
    "why so serious",
    "dc",
    "batman villain",
    "dark villain",
    "mental",
    "clown",
  ],
  results: ["Joker", ],
},
{
  keywords: [
    "space",
    "astronaut",
    "future",
    "science",
    "black hole",
    "nasa",
    "survival",
  ],
  results: ["Interstellar", "Gravity"],
},
{
  keywords: [
    "iron man",
    "avengers",
    "marvel",
    "thanos",
    "snap",
    "superhero",
  ],
  results: ["Avengers Endgame", "Iron Man"],
},
]; 

  let matchedMovies = [];

  movieDatabase.forEach((item) => {

    item.keywords.forEach((word) => {

      if (
  query.includes(word) ||
  word.includes(query)
) {
  matchedMovies.push(...item.results);
}

    });

  });

  matchedMovies = [...new Set(matchedMovies)];

  if (matchedMovies.length === 0) {

    matchedMovies = [
      "Interstellar",
      "Inception",
      "The Dark Knight",
    ];

  }

  const recommendedMovies = movies.filter((movie) =>
    matchedMovies.some((name) =>
      movie.title.toLowerCase().includes(name.toLowerCase())
    )
  );

  setAiRecommendations(recommendedMovies);

};
   

  // MOVIE ROW

  const MovieRow = ({ title, data }) => (

    <section className="section">

      <h2>{title}</h2>

      <div className="movies-row">

        {data.map((movie) => (

          <div
            className="movie-card"
            key={movie.id}
            onClick={() => setSelectedMovie(movie)}
          >

            <img
              src={
                movie.image &&
                movie.image.startsWith("http")
                  ? movie.image
                  : `https://via.placeholder.com/300x450/111827/FFFFFF?text=${movie.title}`
              }

              alt={movie.title}

              onError={(e) => {
                e.target.src =
                  `https://via.placeholder.com/300x450/111827/FFFFFF?text=${movie.title}`;
              }}
            />

            <p>{movie.title}</p>

            <button
               className="watchlist-btn"
                onClick={() => toggleWatchlist(movie)}
            >
                ❤️ My Watchlist
            </button>

          </div>

        ))}

      </div>

    </section>

  );



  return (

    <div className={darkMode ? "app dark" : "app light"}>

      {/* NAVBAR */}

      <nav className="navbar">

        {/* LEFT */}

        <div className="nav-left">

          <h1 className="logo">NEXAPLIX</h1>

          <ul className="nav-links">

            <li
                onClick={() =>
                    window.scrollTo({
                      top: 0,
                        behavior: "smooth",
                  })
                }
              >
                Home
            </li>
            <li>Movies</li>
            <li>TV Shows</li>

          </ul>

        </div>

        {/* RIGHT */}

        <div className="nav-right">

          {/* AI SEARCH */}

          <div className="navbar-ai">

            <input
                type="text"
                placeholder="Ask AI movies..."
                className="search"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
            />

            <button
                className="ai-btn"
                onClick={handleAiSearch}
            >
                🤖
              </button>

            <button
              className="voice-navbar-btn"
              onClick={startVoiceSearch}
            >
              🎤
            </button>

          </div>

          {/* LOGIN */}

          {email ? (

  <div className="profile-box">

    <div className="profile-avatar">

      {name
        ? name.charAt(0).toUpperCase()
        : "U"}

    </div>

    <span className="profile-name">

      {name || "User"}

    </span>

    <button
      className="logout-btn"
      onClick={() => {

        localStorage.removeItem(
          "userEmail"
        );

        localStorage.removeItem(
          "userName"
        );

        setEmail("");

        setName("");

      }}
    >
      Logout
    </button>

  </div>

) : (

  <button
    className="login-btn"
    onClick={() =>
      setShowLogin(true)
    }
  >
    Login
  </button>

)}

          {/* THEME */}

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀" : "🌙"}
          </button>

          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search movies..."
            className="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </nav>

     {/* HERO */}

<section className="hero">

  {/* LEFT CONTENT */}

  <div className="hero-content">

    <h1>
      WELCOME <br />
      TO <br />
      <span>NEXAPLIX</span>
    </h1>

    <p>
      AI Powered Movie Streaming Platform
    </p>

    <button>
      ▶ Watch Now
    </button>

  </div>

      </section>

      {/* AI RESULTS */}

      {
        aiRecommendations.length > 0 && (

         <MovieRow
            title="🤖 AI Recommended Movies"
            data={aiRecommendations}
        />

  )
}

      {/* SEARCH */}

      {search ? (

        <MovieRow
          title="🔍 Search Results"
          data={filteredMovies}
        />

      ) : (

        <>

          <MovieRow
            title="🤖 AI Recommended Movies"
            data={aiRecommendations}
          />

          <div className="section">

  <h2>❤️ My Watchlist</h2>

  <div className="movies-row">

    {savedMovies.map((movie, index) => (

      <div className="movie-card" key={index}>

        <img
          src={movie.image}
          alt={movie.title}
        />

        <h3>{movie.title}</h3>

        <button
            className="remove-btn"
            onClick={() => removeFromWatchlist(movie.title)}
    >
          ❌ Remove
        </button>

      </div>

    ))}

  </div>

</div>

          <MovieRow
            title="🔥 Top Movies"
            data={topMovies}
          />

          <MovieRow
            title="💥 Action Movies"
            data={actionMovies}
          />

          <MovieRow
            title="😂 Comedy Movies"
            data={comedyMovies}
          />

          <MovieRow
            title="🚀 Sci-Fi Movies"
            data={sciFiMovies}
          />

          <MovieRow
            title="👻 Horror Movies"
            data={horrorMovies}
          />

          <MovieRow
            title="❤️ Romance Movies"
            data={romanceMovies}
          />

        </>

      )}

      {/* LOGIN MODAL */}

      {showLogin && (

        <div
          className="modal-overlay"
          onClick={() => setShowLogin(false)}
        >

          <div
            className="auth-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h1>Login</h1>

            <input
             type="text"
             placeholder="Enter Name"
             value={name}
             onChange={(e) => setName(e.target.value)}
/>

            <input
             type="email"
             placeholder="Enter Email"
             value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={loginUser}>
              Login
            </button>

            <p>

              Don't have an account?

              <span
                onClick={() => {
                  setShowLogin(false);
                  setShowSignup(true);
                }}
              >
                Signup
              </span>

            </p>

            <button
              className="close-btn"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

          </div>

        </div>

      )}

      {/* SIGNUP MODAL */}

{showSignup && (

  <div
    className="modal-overlay"
    onClick={() => setShowSignup(false)}
  >

    <div
      className="auth-modal"
      onClick={(e) => e.stopPropagation()}
    >

      <h1>Signup</h1>

      {/* NAME */}

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      {/* EMAIL */}

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      {/* PASSWORD */}

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      {/* SIGNUP BUTTON */}

      <button onClick={signupUser}>
        Signup
      </button>

      <p>

        Already have an account?

        <span
          onClick={() => {

            setShowSignup(false);

            setShowLogin(true);

          }}
        >
          Login
        </span>

      </p>

      <button
        className="close-btn"
        onClick={() => setShowSignup(false)}
      >
        ×
      </button>

    </div>

  </div>

)}

      {/* MOVIE MODAL */}

      {selectedMovie && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedMovie(null)}
        >

          <div
            className="movie-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={
                selectedMovie.image &&
                selectedMovie.image.startsWith("http")
                  ? selectedMovie.image
                  : `https://via.placeholder.com/300x450/111827/FFFFFF?text=${selectedMovie.title}`
              }

              alt={selectedMovie.title}
            />

            <div className="modal-content">

              <h1>{selectedMovie.title}</h1>

              <p>
                <strong>Genre:</strong>{" "}
                {selectedMovie.genre}
              </p>

              <p>
                <strong>Rating:</strong>{" "}
                ⭐ {selectedMovie.rating || "N/A"}
              </p>

              <div className="movie-buttons">

  {/* TRAILER BUTTON */}

  <button
  className="trailer-btn"
  onClick={() => {

    if (
      selectedMovie.title ===
      "Interstellar"
    ) {

      setTrailerUrl(
        "https://www.youtube.com/embed/zSWdZVtXT7E"
      );

    }

    else if (
      selectedMovie.title ===
      "Avengers Endgame"
    ) {

      setTrailerUrl(
        "https://www.youtube.com/embed/TcMBFSGVi1c"
      );

    }

    else if (
      selectedMovie.title ===
      "The Dark Knight"
    ) {

      setTrailerUrl(
        "https://www.youtube.com/embed/EXeTwQWrcwY"
      );

    }

    else {

      setTrailerUrl(
        "https://www.youtube.com/embed/dQw4w9WgXcQ"
      );

    }

  }}
>

  ▶ Watch Trailer

</button>

  {/* WATCH NOW BUTTON */}

  <button
    className="watch-now-btn"
    onClick={() =>
      window.open(
        "https://www.youtube.com/results?search_query=" +
          selectedMovie.title +
          " full movie",
        "_blank"
      )
    }
  >
    ▶ Watch Now
  </button>

</div>

            </div>
            <button
              className="close-btn"
              onClick={() => setSelectedMovie(null)}
            >
              ×
            </button>

          </div>

        </div>

      )}

      {/* TRAILER */}

      {trailerUrl && (

        <div
          className="modal-overlay"
          onClick={() => setTrailerUrl("")}
        >

          <div
            className="trailer-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <iframe
              width="100%"
              height="500"
              src={trailerUrl}
              title="Trailer"
              allowFullScreen
            ></iframe>

            <button
              className="close-btn"
              onClick={() => setTrailerUrl("")}
            >
              ×
            </button>

          </div>

        </div>

      )}

    </div>

  );
}

export default App;