import "./homepage.css";
import "../ChlastCards.css";
import chlastCards from "./ChlastCards - BET.png";
import ChlastCardsNavbar from "./Components/Navbar/Navbar";
export default function ChlastCardsHomepage() {
  return (
    <div className="ChlastCards">
      <ChlastCardsNavbar />
      <section className="ChlastCards__headshot">
        <div className="ChlastCards__headshot__content">
          <h1> ChlastCards </h1>
          <h2> Hra pro opravdové fajnšmekry! </h2>
          <img src={chlastCards} />
        </div>
      </section>
      <section className="ChlastCards__section">
        <div className="ChlastCards__section__content">
          <h2> Co to je? </h2>
          <p>
            ChlastCards je <b>sběratelská karetní hra </b> pro 2 až nekonečno hráčů vytvořená na základě funky fotografií <b>přátel z mého okruhu</b>{" "}
          </p>

          <p>
            Cílem hry je zůstat jako <b>poslední</b>, zatímco ostatní hráči se Vás snaží <b>donutit pít.</b> To samé platí i pro Vás - vytvářejte <b>kombinace</b>, <b>překrucujte texty </b> karet,
            vymýšlejte, jak nejvíce hru <b>ochcat</b> a staňte se <b>králem</b> ChlastCards!
          </p>

          <p>
            ChlastCards vycházejí po <b>edicích</b>, kde každá nová edice obsahuje <b>nové</b> karty, které si můžete vyměňovat a spojit do balíčků.
          </p>
        </div>
      </section>
    </div>
  );
}
