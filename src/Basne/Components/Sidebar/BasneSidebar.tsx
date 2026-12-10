import { useState } from "react";
import { Basen } from "../Basne";
import "./BasneSidebar.scss";

import Flower from "../../Images/Flower.png";

export default function BasneSidebar({
  basne,
  outsideBasen,
  outsideBasenSetter,
}: {
  basne: Array<Basen>;
  outsideBasen: Basen;
  outsideBasenSetter: React.Dispatch<React.SetStateAction<Basen>>;
}) {
  const [popupOpen, setPopupOpen] = useState(false);

  const selectBasen = (basen: Basen) => {
    outsideBasenSetter(basen);
    setPopupOpen(false);
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!(basne.length > 0)) return <></>;
  if (!outsideBasen) return <></>;

  console.log(outsideBasen);
  console.log(basne);
  console.log(basne.findIndex((item) => item.id === outsideBasen.id));
  return (
    <>
      <section
        className="Basne__sidebar"
        id="sidebar"
      >
        <div className="Basne__sidebar__content">
          <h2>Básně</h2>

          {basne.map((basen: Basen) => (
            <p
              key={basen.title}
              className={`Basne__sidebar__link ${
                outsideBasen?.title === basen.title ? "Basne__sidebar__link__selected" : ""
              }`}
              onClick={() => selectBasen(basen)}
            >
              {basen.title}

              {outsideBasen?.title === basen.title && (
                <img
                  className="Basne__sidebar__header__flower"
                  src={Flower}
                  alt=""
                />
              )}
            </p>
          ))}
        </div>
      </section>

      <section
        className="Mobile__sidebar"
        id="popup"
      >
        {(() => {
          const outsideBasenIndex = outsideBasen
            ? basne.findIndex((item) => item.id === outsideBasen.id)
            : -1;

          const previousBasen = outsideBasenIndex > 0 ? basne[outsideBasenIndex - 1] : null;

          const nextBasen =
            outsideBasenIndex >= 0 && outsideBasenIndex < basne.length - 1
              ? basne[outsideBasenIndex + 1]
              : null;
          return (
            <>
              <p
                onClick={() => {
                  if (previousBasen) {
                    outsideBasenSetter(previousBasen);
                  }
                }}
                className="Mobile__sidebar__next-or-prev-poem Mobile__sidebar__next-or-prev-poem__left"
              >
                {previousBasen ? previousBasen.title : ""}
              </p>

              <button
                className={`Mobile__sidebar__button ${popupOpen ? "active" : ""}`}
                onClick={() => setPopupOpen(!popupOpen)}
              >
                <span>{popupOpen ? "Zavřít" : "Výběr"}</span>
              </button>

              <p
                onClick={() => {
                  if (nextBasen) {
                    outsideBasenSetter(nextBasen);
                  }
                }}
                className="Mobile__sidebar__next-or-prev-poem Mobile__sidebar__next-or-prev-poem__right"
              >
                {nextBasen ? nextBasen.title : ""}
              </p>
            </>
          );
        })()}

        {popupOpen && (
          <div
            className={`Popup__overlay`}
            onClick={() => setPopupOpen(false)}
          >
            <div
              className={`Popup__menu`}
              id="popup-menu"
            >
              <button
                className={`Popup__button ${popupOpen ? "active" : ""}`}
                onClick={() => setPopupOpen(!popupOpen)}
              >
                Zavřít
              </button>
              <h2 className="Popup__header">Básně</h2>

              <div className="Popup__content">
                {basne.map((basen: Basen, index: number) => (
                  <p
                    key={basen.title}
                    className={`Popup__basen ${
                      outsideBasen?.title === basen.title ? "selected" : ""
                    }`}
                    onClick={() => selectBasen(basen)}
                  >
                    {basen.title}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
