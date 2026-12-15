import s from "./ErrorMessage.module.css";
export default function ErrorMessage() {
  return (
    <p role="status" className={s.text}>
      There was an error, please try again...
    </p>
  );
}
