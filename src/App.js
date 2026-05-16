import "./App.css";

const topMovies = [
  {
    title: "Dune Part Two",
    image:
      "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
  },

  {
    title: "Godzilla x Kong",
    image:
      "https://image.tmdb.org/t/p/w500/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg",
  },

  {
    title: "The Dark Knight",
    image:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },

  {
    title: "Interstellar",
    image:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },

  {
    title: "Avengers Endgame",
    image:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },

  {
    title: "Inception",
    image:
      "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  },
];

const actionMovies = [
  {
    title: "John Wick 4",
    image:
      "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
  },

  {
    title: "Mad Max",
    image:
      "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
  },

  {
    title: "The Batman",
    image:
      "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  },

  {
    title: "Top Gun Maverick",
    image:
      "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
  },

  {
    title: "Fast X",
    image:
      "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
  },
];

const comedyMovies = [
  {
    title: "Deadpool",
    image:
      "https://image.tmdb.org/t/p/w500/fSRb7vyIP8rQpL0I47P3qUsEKX3.jpg",
  },

  {
    title: "Jumanji",
    image:
      "https://image.tmdb.org/t/p/w500/pSgXKPU5h6U89ipF7HBYajvYt7j.jpg",
  },

  {
    title: "The Hangover",
    image:
      "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
  },

  {
    title: "21 Jump Street",
    image:
      "https://image.tmdb.org/t/p/w500/8v3Sqv9UcIUC4ebmpKWROqPBINZ.jpg",
  },
];

const dramaMovies = [
  {
    title: "Shawshank",
    image:
      "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  },

  {
    title: "Forrest Gump",
    image:
      "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
  },

  {
    title: "Titanic",
    image:
      "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
  },

  {
    title: "Gladiator",
    image:
      "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
  },
];

const adventureMovies = [
  {
    title: "Indiana Jones",
    image:
      "https://image.tmdb.org/t/p/w500/Af4bXE63pVsb2FtbW8uYIyPBadD.jpg",
  },

  {
    title: "Pirates Caribbean",
    image:
      "https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg",
  },

  {
    title: "Lord of Rings",
    image:
      "https://image.tmdb.org/t/p/w500/56zTpe2xvaA4alU51sRWPoKPYZy.jpg",
  },

  {
    title: "Hunger Games",
    image:
      "https://image.tmdb.org/t/p/w500/iQK0pkTQC60XR3Zlu2pp8kujoqW.jpg",
  },
];

const horrorMovies = [
  {
    title: "Conjuring",
    image:
      "https://m.media-amazon.com/images/M/MV5BMTM3NjA1NDMyMV5BMl5BanBnXkFtZTcwMDQzNDMzOQ@@._V1_FMjpg_UX1000_.jpg",
  },

  {
    title: "IT",
    image:
      "https://upload.wikimedia.org/wikipedia/en/5/5a/It_%282017%29_poster.jpg",
  },

  {
    title: "The Nun",
    image:
      "https://upload.wikimedia.org/wikipedia/en/3/34/TheNunPoster.jpg",
  },

  {
    title: "Annabelle",
    image:
      "https://upload.wikimedia.org/wikipedia/en/9/90/Annabelle_film_poster.jpg",
  },

  {
    title: "Insidious",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Insidious_series_logo.jpg/250px-Insidious_series_logo.jpg",
  },
];

function MovieSection({ title, movies }) {
  return (
    <div className="section">

      <h2>{title}</h2>

      <div className="movies-row">

        {movies.map((movie, index) => (

          <div className="movie-card" key={index}>

            <img src={movie.image} alt={movie.title} />

            <p>{movie.title}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <h1 className="logo">NEXAPLIX</h1>

        <ul className="nav-links">

          <li>Home</li>
          <li>All</li>
          <li>Categories</li>
          <li className="ai-link">AI</li>
          <li>Movies</li>
          <li>TV Shows</li>

        </ul>

        <div className="nav-right">

          <input
            type="text"
            placeholder="Search movies..."
            className="search"
          />

          <div className="profile">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="profile"
            />

          </div>

        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <h1>
            WELCOME TO <br />
            NEXAPLIX
          </h1>

          <p>
            AI Powered Movie Streaming Platform
          </p>

          <button>▶ Watch Now</button>

        </div>

      </section>

      <MovieSection
        title="🔥 Top 10 This Month"
        movies={topMovies}
      />

      <MovieSection
        title="👊 Action Movies"
        movies={actionMovies}
      />

      <MovieSection
        title="😂 Comedy Movies"
        movies={comedyMovies}
      />

      <MovieSection
        title="🎭 Drama Movies"
        movies={dramaMovies}
      />

      <MovieSection
        title="🏔 Adventure Movies"
        movies={adventureMovies}
      />

      <MovieSection
        title="👻 Horror Movies"
        movies={horrorMovies}
      />

    </div>
  );
}

export default App;