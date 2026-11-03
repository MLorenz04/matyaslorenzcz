import { Basen } from "../Basne";
import "./BasneSidebar.css";

export default function BasneSidebar({ basne, outsideBasen, outsideBasenSetter }: { basne: Array<Basen>; outsideBasen: Basen; outsideBasenSetter: React.Dispatch<React.SetStateAction<Basen>> }) {
  return (
    <section className="Basne__sidebar" id="sidebar">
      <h2 className="Basne__sidebar__header"> Edice </h2>
      {basne.map((basen: Basen) => (
        <p className={`Basne__sidebar__link ${outsideBasen.title === basen.title ? "Basne__sidebar__link__selected" : ""}`} onClick={() => outsideBasenSetter(basen)}>
          {basen.title}
        </p>
      ))}
    </section>
  );
}
