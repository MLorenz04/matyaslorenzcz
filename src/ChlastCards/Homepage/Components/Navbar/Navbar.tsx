import "./navbar.css";

export default function ChlastCardsNavbar() {
  return (
    <nav className="--white">
      <a className="--white" href="/">
        {" "}
        Domů
      </a>
      <a className="--white" href="/ChlastCards/karty">
        {" "}
        Karty{" "}
      </a>
      <a className="--white" href="/ChlastCards/Pravidla.pdf">
        {" "}
        Pravidla{" "}
      </a>
    </nav>
  );
}
