/* React importy */
import { useEffect, useState } from "react";

/* Komponenty */
import Navbar from "../Homepage/Components/Navbar/Navbar";
import BasneSidebar from "./Components/Sidebar/BasneSidebar";

/* DB */
import { supabase } from "../hooks/database";

/* Typy */
import { Basen } from "./Components/Basne";

import "./basne.css";

/**
 * Stránka pro vykreslení seznamu mých básní
 * @returns
 */
export default function Basne() {
  const [basne, setBasne] = useState<Array<Basen>>([]);
  const [currentPoem, setCurrentPoem] = useState(basne[0]);

  useEffect(() => {
    async function download_data() {
      const { data, error } = await supabase.from("Basen").select("*");

      setBasne(data ?? []);
      console.log(error);
      console.log(data);
    }
    download_data();
  }, []);

  return (
    <section className="Basne">
      <Navbar />

      <div className="Basne__content">
        <BasneSidebar basne={basne} outsideBasen={currentPoem} outsideBasenSetter={setCurrentPoem} />

        {currentPoem && (
          <>
            <h2 className="ChlastCards__karty__heading"> {currentPoem.title} </h2>
            <div className="ChlastCards__karty__content">
              <pre>{currentPoem.content}</pre>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
