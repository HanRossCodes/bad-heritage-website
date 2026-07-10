import "./Nav.css";
import NavLogo from "./NavLogo";

export default function Nav() {
  return (
    <ul className="nav-list flex flex-row gap-4 text-sm font-bold uppercase text-zinc-700 dark:text-zinc-300">
      <NavLogo />
      <li>LIVE</li>
      <li>MERCH</li>
      <li>MUSIC</li>
      <li>BAND</li>
      <li>NEWS</li>
      <li>PHOTOS</li>
    </ul>
  );
}
