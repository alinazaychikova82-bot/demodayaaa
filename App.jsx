import { useState } from "react";
import "./App.css";

const movies = [
  {
    id: 1,
    title: "Интерстеллар",
    year: 2014,
    type: "Фильм",
    mood: "Вдохновение",
    genre: "Фантастика",
    rating: 8.7,
    emoji: "🚀",
    description: "История путешествия сквозь космос, времени и человеческих чувств.",
  },
  {
    id: 2,
    title: "Тед Лассо",
    year: 2020,
    type: "Сериал",
    mood: "Тепло и юмор",
    genre: "Комедия",
    rating: 8.8,
    emoji: "⚽",
    description: "Добрый сериал о команде, дружбе и оптимизме.",
  },
  {
    id: 3,
    title: "Острые козырьки",
    year: 2013,
    type: "Сериал",
    mood: "Драйк и напряжение",
    genre: "Драма",
    rating: 8.8,
    emoji: "🎩",
    description: "История семьи Шелби и её влияния в Бирмингеме.",
  },
  {
    id: 4,
    title: "Унесённые призраками",
    year: 2001,
    type: "Фильм",
    mood: "Уют и магия",
    genre: "Фэнтези",
    rating: 8.6,
    emoji: "🏮",
    description: "Волшебное путешествие девочки в загадочный мир.",
  },
  {
    id: 5,
    title: "Гарри Поттер",
    year: 2001,
    type: "Фильм",
    mood: "Уют и магия",
    genre: "Фэнтези",
    rating: 8.5,
    emoji: "🪄",
    description: "Мир магии, дружбы, приключений и волшебства.",
  },
  {
    id: 6,
    title: "1+1",
    year: 2011,
    type: "Фильм",
    mood: "Тепло и юмор",
    genre: "Драма",
    rating: 8.8,
    emoji: "🤝",
    description: "Необычная дружба, которая меняет жизнь двух людей.",
  },
  {
    id: 7,
    title: "Wednesday",
    year: 2022,
    type: "Сериал",
    mood: "Драйв и напряжение",
    genre: "Фэнтези",
    rating: 8.1,
    emoji: "🖤",
    description: "Загадочные события в академии Невермор.",
  },
  {
    id: 8,
    title: "Коко",
    year: 2017,
    type: "Фильм",
    mood: "Уют и магия",
    genre: "Анимация",
    rating: 8.4,
    emoji: "🎸",
    description: "Музыкальное путешествие о семье и мечтах.",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedMood, setSelectedMood] = useState("Все");
  const [selectedGenre, setSelectedGenre] = useState("Все");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [randomMovie, setRandomMovie] = useState(null);

  const moods = [
    "Все",
    "Вдохновение",
    "Тепло и юмор",
    "Драйв и напряжение",
    "Уют и магия",
  ];

  const genres = [
    "Все",
    "Фантастика",
    "Комедия",
    "Драма",
    "Фэнтези",
    "Анимация",
  ];

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesMood =
      selectedMood === "Все" || movie.mood === selectedMood;

    const matchesGenre =
      selectedGenre === "Все" || movie.genre === selectedGenre;

    const matchesFavorites =
      !showFavorites || favorites.includes(movie.id);

    return (
      matchesSearch &&
      matchesMood &&
      matchesGenre &&
      matchesFavorites
    );
  });

  const chooseRandomMovie = () => {
    if (filteredMovies.length === 0) {
      setRandomMovie(null);
      return;
    }

    const randomIndex = Math.floor(
      Math.random() * filteredMovies.length
    );

    setRandomMovie(filteredMovies[randomIndex]);
  };

  return (
    <div className="app">
      <header className="navbar">
        <h1>🎬 MoodWatch</h1>

        <nav>
          <button
            className={!showFavorites ? "active" : ""}
            onClick={() => setShowFavorites(false)}
          >
            Каталог
          </button>

          <button
            className={showFavorites ? "active" : ""}
            onClick={() => setShowFavorites(true)}
          >
            Избранное ({favorites.length})
          </button>
        </nav>
      </header>
    <section className="hero">
        <span className="hero-label">ТВОЁ КИНО — ТВОЁ НАСТРОЕНИЕ</span>

        <h2>Что посмотреть сегодня?</h2>

        <p>
          Подбери фильм или сериал под своё настроение,
          вдохновение или уютный вечер.
        </p>

        <button
          className="random-button"
          onClick={chooseRandomMovie}
        >
          🎲 Выбрать случайный фильм
        </button>
      </section>

      {randomMovie && (
        <section className="random-result">
          <h3>Мы выбрали для тебя:</h3>

          <div className="random-card">
            <span className="movie-emoji">{randomMovie.emoji}</span>
            <h2>{randomMovie.title}</h2>
            <p>{randomMovie.description}</p>
            <p>
              {randomMovie.year} · {randomMovie.genre} · ⭐{" "}
              {randomMovie.rating}
            </p>

            <button onClick={() => toggleFavorite(randomMovie.id)}>
              {favorites.includes(randomMovie.id)
                ? "♥ В избранном"
                : "♡ Добавить в избранное"}
            </button>
          </div>
        </section>
      )}

      <main className="catalog">
        <h2>{showFavorites ? "Избранное" : "Каталог фильмов"}</h2>

        <input
          className="search"
          type="text"
          placeholder="🔎 Найти фильм или сериал..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          <label>Настроение</label>

          <select
            value={selectedMood}
            onChange={(e) => setSelectedMood(e.target.value)}
          >
            {moods.map((mood) => (
              <option key={mood} value={mood}>
                {mood}
              </option>
            ))}
          </select>

          <label>Жанр</label>

          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>

        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <article className="movie-card" key={movie.id}>
              <div className="movie-image">
                <span>{movie.emoji}</span>
              </div>

              <div className="movie-info">
                <span className="movie-mood">{movie.mood}</span>

                <div className="movie-title-row">
                  <h3>{movie.title}</h3>
                  <span className="rating">⭐ {movie.rating}</span>
                </div>

                <p>
                  {movie.type} · {movie.year}
                </p>

                <p className="description">{movie.description}</p>

                <span className="genre-tag">{movie.genre}</span>

                <button
                  className="favorite-button"
                  onClick={() => toggleFavorite(movie.id)}
                >
                  {favorites.includes(movie.id)
                    ? "♥ Убрать из избранного"
                    : "♡ В избранное"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <p className="empty">
            Ничего не найдено. Попробуй изменить поиск или фильтры.
          </p>
        )}
      </main>

      <footer>
        <p>🎬 MoodWatch — кино под твоё настроение.</p>
      </footer>
    </div>
  );
}

export default App;  