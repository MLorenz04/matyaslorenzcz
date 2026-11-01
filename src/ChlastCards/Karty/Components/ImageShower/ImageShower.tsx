import { ReactElement } from "react";
import "./imageShower.css";
export default function ImageShower({ img, setOuterImage }: { img: string | null; setOuterImage: React.Dispatch<React.SetStateAction<string | null>> }): ReactElement {
  if (img)
    return (
      <div className="image-shower">
        <div className="image-shower__image" onClick={() => setOuterImage(null)}>
          <img src={img} onClick={(e) => e.stopPropagation()} />
        </div>
      </div>
    );

  return <></>;
}
