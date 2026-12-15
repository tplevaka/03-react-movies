import s from "./SearchBar.module.css";
import toast from "react-hot-toast";
interface SearchBarProps {
  onSubmit: (query: string) => void;
}
export default function SearchBar({ onSubmit }: SearchBarProps) {
  function submit(data: FormData) {
    const query = String(data.get("query") ?? "").trim();
    if (query) onSubmit(query);
    else toast.error("Please enter your search query.");
  }
  return (
    <header className={s.header}>
      <div className={s.container}>
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by TMDB
        </a>
        <form action={submit} className={s.form}>
          <input
            name="query"
            type="text"
            autoComplete="off"
            placeholder="Search movies"
            aria-label="Movie title"
          />
          <button className={s.button} type="submit">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
