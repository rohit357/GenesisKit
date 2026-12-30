// Small, self-contained illustrations for the avatar examples.
function portrait(backdrop: string, skin: string, hair: string, shirt: string, style: string) {
  const glasses =
    '<path d="M18 32h4m9 0h3m8 0h3" stroke="#241e31" stroke-width="2"/><g fill="none" stroke="#241e31" stroke-width="1.5"><circle cx="26" cy="32" r="5"/><circle cx="38" cy="32" r="5"/></g>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <path fill="${backdrop}" d="M0 0h64v64H0z"/>
    <g fill="${hair}">
      ${style === "bob" ? '<rect x="11" y="7" width="42" height="44" rx="19"/>' : ""}
      ${style === "bun" ? '<circle cx="32" cy="12" r="11"/><circle cx="32" cy="25" r="17"/>' : ""}
      ${style === "curls" ? '<circle cx="32" cy="24" r="20"/><circle cx="18" cy="24" r="9"/><circle cx="45" cy="18" r="10"/>' : ""}
      ${style === "crop" ? '<path d="M16 32Q9 6 29 8L46 5Q56 15 47 32Z"/>' : ""}
    </g>
    <path fill="${shirt}" d="M7 69q1-21 25-21t25 21"/>
    <g fill="${skin}">
      <rect x="26" y="40" width="12" height="15" rx="6"/>
      <circle cx="18" cy="32" r="4"/><circle cx="46" cy="32" r="4"/>
      <rect x="18" y="15" width="28" height="33" rx="14"/>
    </g>
    <path fill="${hair}" d="${style === "bob" ? "M16 27Q12 9 32 9t17 18H30l-2-5-1 5z" : "M16 29Q13 10 32 10t16 20L38 18q-8 6-18 6z"}"/>
    <g fill="#241e31">
      <ellipse cx="26" cy="32" rx="1.35" ry="1.75"/><ellipse cx="38" cy="32" rx="1.35" ry="1.75"/>
      <path d="M28 39q4 4 8 0" stroke="#542b31" fill="none" stroke-width="1.3" stroke-linecap="round"/>
    </g>
    ${style === "crop" || style === "bun" ? glasses : ""}
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

export const people = [
  { name: "Mia Lee", src: portrait("#fbbf91", "#ffddbc", "#312433", "#e4533f", "bob") },
  { name: "Noah Day", src: portrait("#bddaff", "#bd7955", "#242236", "#4053ce", "curls") },
  { name: "Zoe Brooks", src: portrait("#d6c3ff", "#f7bb98", "#54314a", "#853287", "bun") },
  { name: "Ken Park", src: portrait("#ade5d8", "#ffd3ac", "#202842", "#1a735f", "crop") }
];
