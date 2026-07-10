import "./Nav.css";

export default function Nav() {
  return (
    <>
      <ul className="mt-4 mb-4 nav-list flex flex-row gap-6 text-sm font-bold uppercase text-zinc-700 dark:text-zinc-300">
        <li>LIVE</li>
        <li>MERCH</li>
        <li>MUSIC</li>
        <li>BAND</li>
        <li>NEWS</li>
        <li>PHOTOS</li>
      </ul>
    </>
  );
}
