/* React importy */
import { useEffect, useState } from "react";

/* Komponenty */
import Navbar from "../Homepage/Components/Navbar/Navbar";
import BasneSidebar from "./Components/Sidebar/BasneSidebar";

/* DB */
import { supabase } from "../hooks/database";

/* Typy */
import { Basen } from "./Components/Basne";

/* Obrázek */
import flower from "./Images/Flower.png";

/* CSS */
import "./basne.css";

/**
 * Stránka pro vykreslení seznamu mých básní
 * @returns
 */
export default function Basne() {
  const [basne, setBasne] = useState<Array<Basen>>([]);
  const [currentPoem, setCurrentPoem] = useState(basne[0]);

  useEffect(() => {
    setCurrentPoem(basne[0]);
  }, [basne]);

  useEffect(() => {
    async function download_data() {
      const { data, error } = await supabase.from("Basen").select("*");

      setBasne(data ?? []);
    }
    download_data();
  }, []);

  return (
    <section className="Basne">
      <Navbar />

      <div className="Basne__content">
        <BasneSidebar
          basne={basne}
          outsideBasen={currentPoem}
          outsideBasenSetter={setCurrentPoem}
        />

        {currentPoem && (
          <section className="Basne__basen">
            <h2 className="Basne__basen__heading">
              {" "}
              <img
                className="Basne__basen__heading__flower"
                src={flower}
              />
              {currentPoem.title}{" "}
              <img
                className="Basne__basen__heading__flower"
                src={flower}
              />
            </h2>
            <div className="Basne__basen__content">
              <pre>{currentPoem.content}</pre>
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
