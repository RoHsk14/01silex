export function Schematic() {
  return (
    <figure className="border border-ligne bg-papier px-4 py-5 sm:px-6">
      <svg
        viewBox="0 0 460 390"
        role="img"
        aria-labelledby="schema-titre schema-desc"
        className="h-auto w-full"
      >
        <title id="schema-titre">Schéma de flux, avant et après</title>
        <desc id="schema-desc">
          Quatre outils dispersés — papier, tableur, messages et caisse — reliés
          par un fil vers un diagnostic, un outil unique et une équipe formée.
        </desc>
        <text
          x="8"
          y="22"
          fill="#8c3d16"
          fontFamily="var(--font-mono), monospace"
          fontSize="12"
          letterSpacing="0.14em"
        >
          AVANT
        </text>
        <text
          x="286"
          y="22"
          fill="#8c3d16"
          fontFamily="var(--font-mono), monospace"
          fontSize="12"
          letterSpacing="0.14em"
        >
          APRÈS
        </text>
        {[
          [72, "Papier"],
          [148, "Tableur"],
          [224, "Messages"],
          [300, "Caisse"],
        ].map(([y, label]) => (
          <g key={String(label)}>
            <rect
              x="8"
              y={Number(y) - 26}
              width="148"
              height="48"
              fill="#f7f8f6"
              stroke="#d0d8d3"
            />
            <text
              x="24"
              y={Number(y) + 5}
              fill="#1a2420"
              fontFamily="var(--font-display), sans-serif"
              fontSize="18"
            >
              {label}
            </text>
            <line
              x1="156"
              y1={Number(y)}
              x2="196"
              y2={Number(y)}
              stroke="#1a2420"
              strokeWidth="1.25"
            />
          </g>
        ))}
        <line x1="196" y1="72" x2="196" y2="300" stroke="#1a2420" strokeWidth="1.25" />
        <path
          className="fil-cuivre"
          d="M196 186 H268 V104 H286 M268 186 H286 M268 186 V268 H286"
          fill="none"
          stroke="#c45c26"
          strokeWidth="2.25"
        />
        {[
          [104, "Diagnostic"],
          [186, "Outil unique"],
          [268, "Équipe formée"],
        ].map(([y, label]) => (
          <g key={String(label)}>
            <rect
              x="286"
              y={Number(y) - 26}
              width="166"
              height="48"
              fill="#f7f8f6"
              stroke="#8c3d16"
            />
            <text
              x="302"
              y={Number(y) + 5}
              fill="#1a2420"
              fontFamily="var(--font-display), sans-serif"
              fontSize="16"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 max-w-md font-mono text-xs leading-relaxed tracking-wide text-encre-doux">
        Le diagnostic sert à voir ce qui est branché en désordre, puis à décider
        ce qui reste.
      </figcaption>
    </figure>
  );
}
