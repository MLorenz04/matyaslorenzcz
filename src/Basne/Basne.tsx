import { useEffect, useState } from "react";
import ChlastCardsNavbar from "../Homepage/Components/Navbar/Navbar";
import BasneSidebar from "./Components/Sidebar/BasneSidebar";
import "./basne.css";
import { supabase } from "../hooks/database";
import { Basen } from "./Components/Basne";

export default function Basne() {
  const [basne, setBasne] = useState<Array<Basen>>([]);
  const [currentPoem, setCurrentPoem] = useState(basne[0]);
  const [image, setImage] = useState<string | null>(null);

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
    <section className="ChlastCards ChlastCards__karty">
      <ChlastCardsNavbar />
      {currentPoem && (
        <>
          <h2 className="ChlastCards__karty__heading"> {currentPoem.title} </h2>
          <div className="ChlastCards__karty__content">
            <BasneSidebar basne={basne} outsideBasen={currentPoem} outsideBasenSetter={setCurrentPoem} />
            <div></div>
          </div>
        </>
      )}
    </section>
  );
}
