import "./MovieDetails.css";

function MovieDetails({

  movie,

  onClose,

  onTrailer,

}) {

  if (!movie) return null;

  return (

    <div className="details-page">

      {/* BACKGROUND */}

      <div
        className="details-banner"
        style={{
          backgroundImage:
            `url(${movie.image})`,
        }}
      >

        <div className="details-overlay">

          <button
            className="back-btn"
            onClick={onClose}
          >
            ← Back
          </button>

          <div className="details-content">

            {/* POSTER */}

            <img
              src={movie.image}
              alt={movie.title}
              className="details-poster"
            />

            {/* INFO */}

            <div className="details-info">

              <h1>{movie.title}</h1>

              <p>
                <strong>Genre:</strong>
                {" "}
                {movie.genre}
              </p>

              <p>
                <strong>Rating:</strong>
                {" "}
                ⭐ {movie.rating || "N/A"}
              </p>

              <p className="description">

                Experience the world of
                {" "}
                {movie.title}
                {" "}
                with stunning visuals,
                action and immersive storytelling.

              </p>

              {/* BUTTONS */}

              <div className="details-buttons">

                <button
                  className="play-btn"
                  onClick={() =>
                    window.open(
                      "https://www.youtube.com/results?search_query=" +
                        movie.title +
                        " full movie",
                      "_blank"
                    )
                  }
                >
                  ▶ Watch Now
                </button>

                <button
                  className="trailer-btn"
                  onClick={() => onTrailer(movie)}
                >
                  🎬 Trailer
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default MovieDetails;