const oilProfiles = [
  {
    id: "onion-oil",
    name: "Onion Oil",
    palette: ["#cc2d67", "#f1788d"],
    notes: "Helps reduce breakage, strengthens roots, and promotes a healthy scalp with sulfur-rich nourishment."
  },
  {
    id: "coconut-oil",
    name: "Coconut Oil",
    palette: ["#1e9a8b", "#90e0c5"],
    notes: "Deeply hydrates, smooths frizz, and leaves a glassy shine thanks to its lightweight fatty acids."
  },
  {
    id: "rosemary-oil",
    name: "Rosemary Oil",
    palette: ["#394669", "#7ea2c7"],
    notes: "Stimulates circulation, encourages regrowth, and adds herbal clarity to your scalp care ritual."
  },
  {
    id: "red-onion-oil",
    name: "Red Onion Oil",
    palette: ["#ff5b7e", "#ffb8c6"],
    notes: "A bold onion seed infusion celebrated for quick nourishment and glossy lengths."
  },
  {
    id: "method-oil",
    name: "Method Oil",
    palette: ["#7446ff", "#b49cff"],
    notes: "Balances moisture with a curated blend engineered for ritual hair therapy and gentle daily use."
  }
] as const satisfies {
  id: string;
  name: string;
  palette: [string, string];
  notes: string;
}[];

function Bottle({ name, palette }: { name: string; palette: [string, string]; }) {
  return (
    <div
      className="bottle"
      style={{
        background: `linear-gradient(160deg, ${palette[0]}, ${palette[1]})`
      }}
    >
      <div className="bottle-cap" aria-hidden />
      <span className="label">{name}</span>
    </div>
  );
}

export default function Page() {
  return (
    <main>
      <h1>Hair Oil Bottle Gallery</h1>
      <p className="lead">
        A curated visual board of artisan hair oils, each bottle styled with its own
        gradient palette and statement label typography.
      </p>
      <section className="oil-grid">
        {oilProfiles.map((oil) => (
          <article key={oil.id} className="bottle-card" aria-label={`${oil.name} bottle`}>
            <Bottle name={oil.name} palette={oil.palette} />
            <p className="tasting-notes">{oil.notes}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
