import type { ShotId } from "@/lib/projet-demo";

const INK = "#3a2c1c";
const PAPER = "#f6efdf";
const OCHRE = "#b9772b";

const CHEESES = [
  { name: "Tomme de brebis", price: "6,40 €", rind: "#a9743a", paste: "#f0d9a0" },
  { name: "Bleu fermier", price: "5,20 €", rind: "#cfc6ae", paste: "#e9e6d6", blue: true },
  { name: "Chèvre cendré", price: "4,10 €", rind: "#6d6a63", paste: "#fbf8ee" },
];

const ORDERS = [
  { n: "n° 128", who: "Martine D.", what: "3 fromages", state: "Nouvelle", fill: "#f0d3ae" },
  { n: "n° 127", who: "Karim B.", what: "5 fromages", state: "En préparation", fill: "#efe4c4" },
  { n: "n° 126", who: "Élodie P.", what: "1 plateau", state: "Prête", fill: "#d5e0bd" },
  { n: "n° 125", who: "Jean R.", what: "2 fromages", state: "Prête", fill: "#d5e0bd" },
];

function Wedge({ x, y, scale = 1, rind, paste, blue }: { x: number; y: number; scale?: number; rind: string; paste: string; blue?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 42 L92 10 Q112 22 112 42 Z" fill={paste} />
      <path d="M92 10 Q112 22 112 42 L112 76 Q112 58 92 46 Z" fill={rind} />
      <path d="M0 42 L112 42 L112 76 L0 76 Z" fill={paste} />
      <path d="M0 42 L112 42" stroke={rind} strokeWidth="1.5" opacity="0.5" />
      <path d="M104 42 L112 42 L112 76 L104 76 Z" fill={rind} />
      {(blue ? [[18, 56], [40, 66], [62, 53], [84, 63]] : [[26, 60], [70, 56]]).map(([cx, cy]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx={blue ? 5 : 4} ry="3" fill={blue ? "#6c8794" : rind} opacity={blue ? 0.9 : 0.35} />
      ))}
    </g>
  );
}

function Header({ active }: { active: string }) {
  return (
    <>
      <text x="32" y="38" fontSize="20" fontWeight="700" fill={INK} fontFamily="Georgia, serif">
        La Cave aux Tommes
      </text>
      {["Accueil", "Fromages", "Panier (2)"].map((label, i) => (
        <text key={label} x={376 + i * 80} y="37" fontSize="13" fontWeight={label === active ? 700 : 400} fill={label === active ? OCHRE : INK}>
          {label}
        </text>
      ))}
      <line x1="0" x2="640" y1="58" y2="58" stroke={INK} strokeOpacity="0.15" />
    </>
  );
}

/** Captures d'écran fictives, dessinées pour la démonstration. */
export function DemoShot({ id, title }: { id: ShotId; title: string }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={`Capture d’écran : ${title}`} className="block h-auto w-full" fontFamily="system-ui, sans-serif">
      <rect width="640" height="400" fill={PAPER} />
      {id === "catalogue" && (
        <>
          <Header active="Fromages" />
          <text x="32" y="98" fontSize="24" fontWeight="700" fill={INK} fontFamily="Georgia, serif">
            Nos fromages
          </text>
          {["Tous", "Brebis", "Chèvre", "Vache"].map((label, i) => (
            <g key={label}>
              <rect x={32 + i * 82} y="114" width="74" height="28" rx="14" fill={i === 0 ? INK : "none"} stroke={INK} strokeOpacity="0.4" />
              <text x={69 + i * 82} y="133" fontSize="13" textAnchor="middle" fill={i === 0 ? PAPER : INK}>
                {label}
              </text>
            </g>
          ))}
          {CHEESES.map((cheese, i) => (
            <g key={cheese.name} transform={`translate(${32 + i * 196} 162)`}>
              <rect width="184" height="214" rx="6" fill="#fffaf0" stroke={INK} strokeOpacity="0.15" />
              <rect width="184" height="110" rx="6" fill="#e8d9b8" />
              <Wedge x={36} y={18} rind={cheese.rind} paste={cheese.paste} blue={cheese.blue} />
              <text x="14" y="136" fontSize="15" fontWeight="700" fill={INK}>
                {cheese.name}
              </text>
              <text x="14" y="156" fontSize="13" fill={INK} opacity="0.8">
                {cheese.price} les 200 g
              </text>
              <rect x="14" y="170" width="156" height="30" rx="4" fill={OCHRE} />
              <text x="92" y="190" fontSize="13" fontWeight="700" textAnchor="middle" fill="#fffaf0">
                Ajouter au panier
              </text>
            </g>
          ))}
        </>
      )}
      {id === "gestion" && (
        <>
          <rect width="150" height="400" fill={INK} />
          <text x="20" y="38" fontSize="16" fontWeight="700" fill={PAPER} fontFamily="Georgia, serif">
            Gestion
          </text>
          {["Commandes", "Produits", "Stock", "Horaires"].map((label, i) => (
            <text key={label} x="20" y={84 + i * 32} fontSize="14" fontWeight={i === 0 ? 700 : 400} fill={i === 0 ? "#e8b878" : PAPER}>
              {label}
            </text>
          ))}
          <text x="178" y="48" fontSize="22" fontWeight="700" fill={INK} fontFamily="Georgia, serif">
            Commandes du jour
          </text>
          {ORDERS.map((order, i) => (
            <g key={order.n} transform={`translate(178 ${76 + i * 74})`}>
              <rect width="430" height="60" rx="6" fill="#fffaf0" stroke={INK} strokeOpacity="0.15" />
              <text x="16" y="36" fontSize="14" fontWeight="700" fill={INK}>
                {order.n}
              </text>
              <text x="80" y="27" fontSize="14" fill={INK}>
                {order.who}
              </text>
              <text x="80" y="46" fontSize="12" fill={INK} opacity="0.75">
                {order.what}
              </text>
              <rect x="292" y="16" width="122" height="28" rx="14" fill={order.fill} />
              <text x="353" y="35" fontSize="13" fontWeight="600" textAnchor="middle" fill={INK}>
                {order.state}
              </text>
            </g>
          ))}
        </>
      )}
      {id === "accueil" && (
        <>
          <Header active="Accueil" />
          <rect y="59" width="640" height="221" fill="#e8d9b8" />
          <text fontSize="32" fontWeight="700" fill={INK} fontFamily="Georgia, serif">
            <tspan x="32" y="126">
              Des tommes affinées
            </tspan>
            <tspan x="32" y="164">
              sur place
            </tspan>
          </text>
          <text x="32" y="196" fontSize="15" fill={INK}>
            Commandez le matin, passez les prendre le soir.
          </text>
          <rect x="32" y="216" width="164" height="38" rx="4" fill={OCHRE} />
          <text x="114" y="240" fontSize="14" fontWeight="700" textAnchor="middle" fill="#fffaf0">
            Voir les fromages
          </text>
          <Wedge x={404} y={92} scale={1.8} rind="#a9743a" paste="#f6e3b0" />
          {[
            ["Ouvert", "Mardi au samedi"],
            ["Horaires", "9 h à 19 h"],
            ["Retrait", "À la boutique"],
          ].map(([label, value], i) => (
            <g key={label} transform={`translate(${32 + i * 204} 316)`}>
              <text fontSize="13" fill={OCHRE} fontWeight="700">
                {label}
              </text>
              <text y="26" fontSize="17" fill={INK} fontWeight="600">
                {value}
              </text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
