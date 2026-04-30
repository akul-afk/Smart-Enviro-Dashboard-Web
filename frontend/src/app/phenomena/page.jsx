import { FlaskConical } from 'lucide-react';
import styles from './phenomena.module.css';

const PHENOMENA = [
  {
    id: "recycle",
    label: "Carbon Cycle",
    file: "carbon_cycle.html",
    description: "Explore how carbon moves between the atmosphere, forests, oceans, soil, and fossil fuels.",
  },
  {
    id: "sun",
    label: "Greenhouse Effect",
    file: "greenhouse.html",
    description: "Visualize how solar radiation and greenhouse gases trap heat in Earth's atmosphere.",
  },
  {
    id: "waves",
    label: "Ocean Acidification",
    file: "ocean_acidification.html",
    description: "See how dissolved CO₂ lowers ocean pH, bleaching coral reefs and disrupting marine life.",
  },
  {
    id: "zap",
    label: "Renewable Energy",
    file: "renewable_energy.html",
    description: "Discover how solar, wind, and hydro systems generate clean electricity for the future.",
  },
  {
    id: "sparkles",
    label: "Aurora Borealis",
    file: "aurora_borealis.html",
    description: "Watch the stunning Northern Lights form as solar particles collide with our atmosphere.",
  },
];

export default function PhenomenaLab() {
  return (
    <div className="page-container">
      <header className={styles.header}>
        <div className={styles.networkTag}>
          <FlaskConical size={14} /> SIMULATION ENGINE: ACTIVE
        </div>
        <h1 className={styles.title}>Phenomena Lab: Climate Simulations</h1>
        <p className={styles.subtitle}>Interactive animations and simulations of global climate systems</p>
      </header>

      <div className={styles.content}>
        {PHENOMENA.map((phenomenon) => (
          <div key={phenomenon.id} className={`card-lowest ${styles.phenomenonCard}`}>
            <div className={styles.phenomenonHeader}>
              <h3 className={styles.phenomenonTitle}>{phenomenon.label}</h3>
              <p className={styles.phenomenonDesc}>{phenomenon.description}</p>
            </div>
            <div className={styles.iframeContainer}>
              <iframe
                src={`/animations/${phenomenon.file}`}
                className={styles.iframe}
                title={phenomenon.label}
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
