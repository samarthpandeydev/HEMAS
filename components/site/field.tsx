import Link from "next/link";

const back = [
  { src: "/media/tile-hinge.jpg", top: "10%", left: "0%", width: "14%" },
  { src: "/media/tile-screws.jpg", top: "0%", left: "16%", width: "12%" },
  { src: "/media/tile-linen.jpg", top: "6%", left: "30%", width: "12%" },
  { src: "/media/tile-cable.jpg", top: "2%", left: "60%", width: "13%" },
  { src: "/media/tile-plates.jpg", top: "12%", left: "75%", width: "12%" },
  { src: "/media/tile-cell.jpg", top: "0%", left: "88%", width: "13%" },
];

const front = [
  { src: "/media/tile-workshop.jpg", top: "44%", left: "-4%", width: "19%" },
  { src: "/media/tile-fleet.jpg", top: "56%", left: "18%", width: "20%" },
  { src: "/media/tile-pour.jpg", top: "58%", left: "47%", width: "19%" },
  { src: "/media/tile-wipe.jpg", top: "50%", left: "71%", width: "18%" },
  { src: "/media/tile-screws.jpg", top: "42%", left: "90%", width: "14%" },
];

export function Field() {
  return (
    <section className="cr-field cr-break" aria-labelledby="cr-field-title">
      {back.map((shot) => (
        <img
          key={`back-${shot.src}-${shot.left}`}
          className="cr-field-shot is-back"
          src={shot.src}
          alt=""
          style={{ top: shot.top, left: shot.left, width: shot.width }}
        />
      ))}
      {front.map((shot) => (
        <img
          key={`front-${shot.left}`}
          className="cr-field-shot is-front"
          src={shot.src}
          alt=""
          style={{ top: shot.top, left: shot.left, width: shot.width }}
        />
      ))}
      <div className="cr-field-copy">
        <h2 id="cr-field-title">Interested in working together?</h2>
        <div className="cr-field-actions">
          <Link className="cr-button cr-field-go" href="/contact">
            Contact Us
          </Link>
          <Link className="cr-button" href="/careers">
            Careers
          </Link>
        </div>
      </div>
    </section>
  );
}
