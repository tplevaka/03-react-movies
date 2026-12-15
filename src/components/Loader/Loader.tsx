import s from "./Loader.module.css";
export default function Loader() {
  return (
    <p role="status" className={s.text}>
      Loading movies, please wait...
    </p>
  );
}
