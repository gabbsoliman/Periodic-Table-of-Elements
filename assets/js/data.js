(() => {
const ELEMENT_ROWS = [
  "H,Hydrogen,1.008",
  "He,Helium,4.0026",
  "Li,Lithium,6.94",
  "Be,Beryllium,9.0122",
  "B,Boron,10.81",
  "C,Carbon,12.011",
  "N,Nitrogen,14.007",
  "O,Oxygen,15.999",
  "F,Fluorine,18.998",
  "Ne,Neon,20.180",
  "Na,Sodium,22.990",
  "Mg,Magnesium,24.305",
  "Al,Aluminium,26.982",
  "Si,Silicon,28.085",
  "P,Phosphorus,30.974",
  "S,Sulfur,32.06",
  "Cl,Chlorine,35.45",
  "Ar,Argon,39.948",
  "K,Potassium,39.098",
  "Ca,Calcium,40.078",
  "Sc,Scandium,44.956",
  "Ti,Titanium,47.867",
  "V,Vanadium,50.942",
  "Cr,Chromium,51.996",
  "Mn,Manganese,54.938",
  "Fe,Iron,55.845",
  "Co,Cobalt,58.933",
  "Ni,Nickel,58.693",
  "Cu,Copper,63.546",
  "Zn,Zinc,65.38",
  "Ga,Gallium,69.723",
  "Ge,Germanium,72.630",
  "As,Arsenic,74.922",
  "Se,Selenium,78.971",
  "Br,Bromine,79.904",
  "Kr,Krypton,83.798",
  "Rb,Rubidium,85.468",
  "Sr,Strontium,87.62",
  "Y,Yttrium,88.906",
  "Zr,Zirconium,91.224",
  "Nb,Niobium,92.906",
  "Mo,Molybdenum,95.95",
  "Tc,Technetium,98",
  "Ru,Ruthenium,101.07",
  "Rh,Rhodium,102.91",
  "Pd,Palladium,106.42",
  "Ag,Silver,107.87",
  "Cd,Cadmium,112.41",
  "In,Indium,114.82",
  "Sn,Tin,118.71",
  "Sb,Antimony,121.76",
  "Te,Tellurium,127.60",
  "I,Iodine,126.90",
  "Xe,Xenon,131.29",
  "Cs,Caesium,132.91",
  "Ba,Barium,137.33",
  "La,Lanthanum,138.91",
  "Ce,Cerium,140.12",
  "Pr,Praseodymium,140.91",
  "Nd,Neodymium,144.24",
  "Pm,Promethium,145",
  "Sm,Samarium,150.36",
  "Eu,Europium,151.96",
  "Gd,Gadolinium,157.25",
  "Tb,Terbium,158.93",
  "Dy,Dysprosium,162.50",
  "Ho,Holmium,164.93",
  "Er,Erbium,167.26",
  "Tm,Thulium,168.93",
  "Yb,Ytterbium,173.05",
  "Lu,Lutetium,174.97",
  "Hf,Hafnium,178.49",
  "Ta,Tantalum,180.95",
  "W,Tungsten,183.84",
  "Re,Rhenium,186.21",
  "Os,Osmium,190.23",
  "Ir,Iridium,192.22",
  "Pt,Platinum,195.08",
  "Au,Gold,196.97",
  "Hg,Mercury,200.59",
  "Tl,Thallium,204.38",
  "Pb,Lead,207.2",
  "Bi,Bismuth,208.98",
  "Po,Polonium,209",
  "At,Astatine,210",
  "Rn,Radon,222",
  "Fr,Francium,223",
  "Ra,Radium,226",
  "Ac,Actinium,227",
  "Th,Thorium,232.04",
  "Pa,Protactinium,231.04",
  "U,Uranium,238.03",
  "Np,Neptunium,237",
  "Pu,Plutonium,244",
  "Am,Americium,243",
  "Cm,Curium,247",
  "Bk,Berkelium,247",
  "Cf,Californium,251",
  "Es,Einsteinium,252",
  "Fm,Fermium,257",
  "Md,Mendelevium,258",
  "No,Nobelium,259",
  "Lr,Lawrencium,266",
  "Rf,Rutherfordium,267",
  "Db,Dubnium,268",
  "Sg,Seaborgium,269",
  "Bh,Bohrium,270",
  "Hs,Hassium,277",
  "Mt,Meitnerium,278",
  "Ds,Darmstadtium,281",
  "Rg,Roentgenium,282",
  "Cn,Copernicium,285",
  "Nh,Nihonium,286",
  "Fl,Flerovium,289",
  "Mc,Moscovium,290",
  "Lv,Livermorium,293",
  "Ts,Tennessine,294",
  "Og,Oganesson,294"
];

const DESCRIPTIONS = [
  "The lightest element, commonly used in fuel cells and found in water.",
  "A lightweight, nonflammable gas used in balloons and cooling systems.",
  "A soft, lightweight metal commonly used in rechargeable batteries.",
  "A lightweight, strong metal used in aerospace equipment and electronics.",
  "A metalloid used in glass, detergents, and agricultural products.",
  "An essential element found in all known living organisms.",
  "A colorless gas that makes up most of Earth's atmosphere.",
  "A gas essential for respiration and combustion.",
  "A highly reactive gas used in producing fluoride compounds and chemicals.",
  "A noble gas commonly used in illuminated signs and lighting.",
  "A soft, reactive metal found in table salt and other compounds.",
  "A lightweight metal used in alloys, fireworks, and medicines.",
  "A lightweight, corrosion-resistant metal used in cans, aircraft, and construction.",
  "A metalloid widely used in computer chips, electronics, and glass.",
  "An essential element used in fertilizers and found in DNA and bones.",
  "A yellow nonmetal used in fertilizers, chemicals, and rubber production.",
  "A reactive gas used to disinfect water and manufacture chemicals.",
  "An inert gas used in light bulbs and welding.",
  "A reactive metal essential for muscle function and plant growth.",
  "An essential mineral that strengthens bones and teeth.",
  "A lightweight metal used in aerospace alloys and sports equipment.",
  "A strong, lightweight, corrosion-resistant metal used in aircraft and medical implants.",
  "A metal used to strengthen steel and manufacture industrial alloys.",
  "A hard, shiny metal used in stainless steel and protective coatings.",
  "A metal used in steel production and rechargeable batteries.",
  "A strong metal widely used in construction, machinery, and manufacturing.",
  "A metal used in rechargeable batteries, magnets, and industrial alloys.",
  "A corrosion-resistant metal used in coins, stainless steel, and batteries.",
  "A reddish metal known for its excellent electrical and thermal conductivity.",
  "A metal used to protect steel from rust and produce alloys.",
  "A soft metal that melts near room temperature and is used in semiconductors.",
  "A metalloid used in fiber optics, infrared technology, and electronics.",
  "A toxic metalloid used in certain semiconductors and industrial materials.",
  "A nonmetal used in electronics, glassmaking, and photovoltaic technology.",
  "A reddish-brown liquid element used in flame retardants and chemicals.",
  "A noble gas used in specialized lighting and photographic equipment.",
  "A highly reactive metal used in research and specialized atomic clocks.",
  "A metal used in fireworks to produce bright red colors.",
  "A metal used in LEDs, lasers, and advanced electronic materials.",
  "A corrosion-resistant metal used in nuclear reactors and ceramics.",
  "A metal used in superconducting magnets and strong steel alloys.",
  "A metal that strengthens steel and withstands high temperatures.",
  "A radioactive element commonly used in medical imaging.",
  "A rare metal used in electronics, catalysts, and chemical production.",
  "A rare, reflective metal used in catalytic converters and jewelry coatings.",
  "A precious metal used in catalytic converters, electronics, and jewelry.",
  "A shiny precious metal known for its excellent electrical conductivity.",
  "A toxic metal formerly widely used in rechargeable batteries and pigments.",
  "A soft metal used in touchscreens and flat-panel displays.",
  "A soft metal used in solder, coatings, and metal alloys.",
  "A brittle metalloid used in flame retardants and metal alloys.",
  "A rare metalloid used in solar panels and electronic materials.",
  "An essential element used in antiseptics and thyroid hormone production.",
  "A noble gas used in specialized lamps, flashlights, and medical applications.",
  "A highly reactive metal used in highly accurate atomic clocks.",
  "A reactive metal used in medical imaging compounds and fireworks.",
  "A rare-earth metal used in camera lenses and rechargeable batteries.",
  "A rare-earth metal used in glass polishing and catalytic converters.",
  "A rare-earth metal used in strong magnets and specialized glass.",
  "A rare-earth metal used to produce powerful permanent magnets.",
  "A radioactive rare-earth element used in specialized research and devices.",
  "A rare-earth metal used in powerful magnets and nuclear applications.",
  "A rare-earth metal used in red and blue phosphors for display screens.",
  "A rare-earth metal used in MRI contrast agents and specialized magnets.",
  "A rare-earth metal used in green phosphors and electronic devices.",
  "A rare-earth metal used to improve the heat resistance of powerful magnets.",
  "A rare-earth metal used in specialized lasers and magnetic applications.",
  "A rare-earth metal used in fiber-optic communication and lasers.",
  "A rare-earth metal used in specialized lasers and portable X-ray devices.",
  "A rare-earth metal used in fiber lasers and atomic clocks.",
  "A rare-earth metal used in medical imaging and scientific research.",
  "A heat-resistant metal used in nuclear reactors and electronic components.",
  "A corrosion-resistant metal used in electronic capacitors and medical implants.",
  "A very dense metal with an extremely high melting point, used in industrial tools.",
  "A rare metal used in jet engine components and high-temperature alloys.",
  "An extremely dense metal used in specialized alloys and scientific equipment.",
  "A very dense, corrosion-resistant metal used in specialized industrial equipment.",
  "A precious metal used in jewelry, laboratory equipment, and catalytic converters.",
  "A valuable, corrosion-resistant metal used in jewelry, electronics, and investments.",
  "A silvery liquid metal at room temperature, formerly used in thermometers.",
  "A highly toxic metal used in specialized electronic and optical materials.",
  "A dense, toxic metal used in lead-acid batteries and radiation shielding.",
  "A brittle metal used in medicines, cosmetics, and low-melting alloys.",
  "A highly radioactive element discovered by Marie and Pierre Curie.",
  "An extremely rare, radioactive halogen with limited practical applications.",
  "A radioactive noble gas that can accumulate in buildings and pose health risks.",
  "An extremely rare and highly radioactive alkali metal.",
  "A highly radioactive metal historically used in luminous paints.",
  "A radioactive metal used in scientific research and cancer treatment research.",
  "A radioactive metal being studied as a potential nuclear fuel.",
  "A rare, radioactive metal found naturally in uranium ores.",
  "A radioactive metal primarily used as fuel in nuclear reactors.",
  "A radioactive synthetic element produced in nuclear reactions.",
  "A radioactive metal used in nuclear energy and specialized nuclear applications.",
  "A radioactive element used in many household smoke detectors.",
  "A radioactive synthetic element used in scientific research.",
  "A synthetic radioactive element used mainly for scientific research.",
  "A radioactive element used as a neutron source in research and industry.",
  "A synthetic radioactive element produced in nuclear reactions.",
  "A synthetic radioactive element used exclusively for scientific research.",
  "A synthetic radioactive element named after Dmitri Mendeleev.",
  "A synthetic radioactive element named after Alfred Nobel.",
  "A synthetic radioactive element named after physicist Ernest Lawrence.",
  "A synthetic radioactive element named after scientist Ernest Rutherford.",
  "A synthetic radioactive element named after the Russian town of Dubna.",
  "A synthetic radioactive element named after chemist Glenn Seaborg.",
  "A synthetic radioactive element named after physicist Niels Bohr.",
  "A synthetic radioactive element named after the German state of Hesse.",
  "A synthetic radioactive element named after physicist Lise Meitner.",
  "A synthetic radioactive element named after the German city of Darmstadt.",
  "A synthetic radioactive element named after physicist Wilhelm Röntgen.",
  "A synthetic radioactive element named after astronomer Nicolaus Copernicus.",
  "A synthetic radioactive element named after Japan, or Nihon.",
  "A synthetic radioactive element named after the Flerov Laboratory of Nuclear Reactions.",
  "A synthetic radioactive element named after the Moscow region of Russia.",
  "A synthetic radioactive element named after Lawrence Livermore National Laboratory.",
  "A synthetic radioactive element named after the state of Tennessee.",
  "A synthetic radioactive element named after physicist Yuri Oganessian."
];

const CATS = {
  alkali: { label: 'Alkali Metal', color: 'var(--c-alkali)' },
  alkaline: { label: 'Alkaline Earth Metal', color: 'var(--c-alkaline)' },
  transition: { label: 'Transition Metal', color: 'var(--c-transition)' },
  post: { label: 'Post-transition Metal', color: 'var(--c-post)' },
  metalloid: { label: 'Metalloid', color: 'var(--c-metalloid)' },
  nonmetal: { label: 'Reactive Nonmetal', color: 'var(--c-nonmetal)' },
  halogen: { label: 'Halogen', color: 'var(--c-halogen)' },
  noble: { label: 'Noble Gas', color: 'var(--c-noble)' },
  lanthanide: { label: 'Lanthanide', color: 'var(--c-lanthanide)' },
  actinide: { label: 'Actinide', color: 'var(--c-actinide)' }
};

const DISCOVERIES = [
  ["Henry Cavendish", "1766"],
  ["Pierre Janssen, Norman Lockyer", "1868"],
  ["Johan August Arfwedson", "1817"],
  ["Louis Nicolas Vauquelin", "1798"],
  ["Joseph Louis Gay-Lussac, Louis Jacques Thénard", "1808"],
  ["Ancient Egyptians and Sumerians", "c. 3750 BCE"],
  ["Daniel Rutherford", "1772"],
  ["Carl Wilhelm Scheele, Joseph Priestley", "1774"],
  ["André-Marie Ampère", "1810"],
  ["William Ramsay, Morris Travers", "1898"],
  ["Humphry Davy", "1807"],
  ["Joseph Black", "1755"],
  ["Hans Christian Ørsted", "1824"],
  ["Jöns Jacob Berzelius", "1823"],
  ["Hennig Brand", "1669"],
  ["Ancient peoples", "c. 2000 BCE"],
  ["Carl Wilhelm Scheele", "1774"],
  ["Lord Rayleigh, William Ramsay", "1894"],
  ["Humphry Davy", "1807"],
  ["Humphry Davy", "1808"],
  ["Lars Fredrik Nilson", "1879"],
  ["William Gregor", "1791"],
  ["Andrés Manuel del Río", "1801"],
  ["Louis Nicolas Vauquelin", "1794"],
  ["Carl Wilhelm Scheele", "1774"],
  ["Known since antiquity", "N/A"],
  ["Georg Brandt", "1735"],
  ["Axel Fredrik Cronstedt", "1751"],
  ["Known since antiquity", "N/A"],
  ["Ancient Indian metallurgists", "c. 1000 BCE"],
  ["Paul-Émile Lecoq de Boisbaudran", "1875"],
  ["Clemens Winkler", "1886"],
  ["Zosimos of Panopolis", "c. 300"],
  ["Jöns Jacob Berzelius, Johan Gottlieb Gahn", "1817"],
  ["Antoine Jérôme Balard, Carl Jacob Löwig", "1825"],
  ["William Ramsay, Morris Travers", "1898"],
  ["Robert Bunsen, Gustav Kirchhoff", "1861"],
  ["William Cruickshank", "1787"],
  ["Johan Gadolin", "1794"],
  ["Martin Heinrich Klaproth", "1789"],
  ["Charles Hatchett", "1801"],
  ["Carl Wilhelm Scheele", "1778"],
  ["Carlo Perrier, Emilio Segrè", "1937"],
  ["Karl Ernst Claus", "1844"],
  ["William Hyde Wollaston", "1804"],
  ["William Hyde Wollaston", "1802"],
  ["Known since antiquity", "N/A"],
  ["Friedrich Stromeyer, Karl Samuel Leberecht Hermann", "1817"],
  ["Ferdinand Reich, Hieronymous Theodor Richter", "1863"],
  ["Known since antiquity", "N/A"],
  ["Jabir ibn Hayyan", "c. 850"],
  ["Franz-Joseph Müller von Reichenstein", "1782"],
  ["Bernard Courtois", "1811"],
  ["William Ramsay, Morris Travers", "1898"],
  ["Robert Bunsen, Gustav Kirchhoff", "1860"],
  ["Carl Wilhelm Scheele", "1772"],
  ["Carl Gustaf Mosander", "1838"],
  ["Martin Heinrich Klaproth, Wilhelm Hisinger, Jöns Jacob Berzelius", "1803"],
  ["Carl Auer von Welsbach", "1885"],
  ["Carl Auer von Welsbach", "1885"],
  ["Charles D. Coryell, Jacob A. Marinsky, Lawrence E. Glendenin", "1945"],
  ["Lecoq de Boisbaudran", "1879"],
  ["Eugène-Anatole Demarçay", "1896"],
  ["Jean Charles Galissard de Marignac", "1880"],
  ["Carl Gustaf Mosander", "1843"],
  ["Lecoq de Boisbaudran", "1886"],
  ["Jacques-Louis Soret, Marc Delafontaine", "1878"],
  ["Carl Gustaf Mosander", "1843"],
  ["Per Teodor Cleve", "1879"],
  ["Jean Charles Galissard de Marignac", "1878"],
  ["Carl Auer von Welsbach, Georges Urbain, Charles James", "1907"],
  ["Dirk Coster, George de Hevesy", "1922"],
  ["Anders Gustaf Ekeberg", "1802"],
  ["Juan José Elhuyar, Fausto Elhuyar", "1783"],
  ["Walter Noddack, Ida Noddack, Otto Berg", "1925"],
  ["Smithson Tennant", "1803"],
  ["Smithson Tennant", "1803"],
  ["Antonio de Ulloa", "1735"],
  ["Known since antiquity", "N/A"],
  ["Ancient Egyptians", "c. 1500 BCE"],
  ["William Crookes", "1861"],
  ["Known since antiquity", "N/A"],
  ["Claude François Geoffroy", "1753"],
  ["Pierre Curie, Marie Curie", "1898"],
  ["Dale R. Corson, Kenneth Ross MacKenzie, Emilio Segrè", "1940"],
  ["Ernest Rutherford, Robert Bowie Owens", "1899"],
  ["Marguerite Perey", "1939"],
  ["Pierre Curie, Marie Curie", "1898"],
  ["André-Louis Debierne", "1899"],
  ["Jöns Jacob Berzelius", "1829"],
  ["Oswald Helmuth Göhring, Kazimierz Fajans", "1913"],
  ["Martin Heinrich Klaproth", "1789"],
  ["Edwin McMillan, Philip H. Abelson", "1940"],
  ["Glenn T. Seaborg, Arthur Wahl, Joseph W. Kennedy, Edwin McMillan", "1940"],
  ["Glenn T. Seaborg, R. A. James, Leon O. Morgan, Albert Ghiorso", "1944"],
  ["Glenn T. Seaborg, Ralph A. James, Albert Ghiorso", "1944"],
  ["Lawrence Berkeley National Laboratory", "1949"],
  ["Lawrence Berkeley National Laboratory", "1950"],
  ["Lawrence Berkeley National Laboratory", "1952"],
  ["Lawrence Berkeley National Laboratory", "1952"],
  ["Lawrence Berkeley National Laboratory", "1955"],
  ["Joint Institute for Nuclear Research", "1966"],
  ["Lawrence Berkeley National Laboratory, Joint Institute for Nuclear Research", "1961"],
  ["Joint Institute for Nuclear Research, Lawrence Berkeley National Laboratory", "1969"],
  ["Lawrence Berkeley Laboratory, Joint Institute for Nuclear Research", "1970"],
  ["Lawrence Berkeley National Laboratory", "1974"],
  ["Gesellschaft für Schwerionenforschung", "1981"],
  ["Gesellschaft für Schwerionenforschung", "1984"],
  ["Gesellschaft für Schwerionenforschung", "1982"],
  ["Gesellschaft für Schwerionenforschung", "1994"],
  ["Gesellschaft für Schwerionenforschung", "1994"],
  ["Gesellschaft für Schwerionenforschung", "1996"],
  ["RIKEN", "2003"],
  ["Joint Institute for Nuclear Research, Lawrence Livermore National Laboratory", "1998"],
  ["Joint Institute for Nuclear Research, Lawrence Livermore National Laboratory", "2003"],
  ["Joint Institute for Nuclear Research, Lawrence Livermore National Laboratory", "2000"],
  ["Joint Institute for Nuclear Research, Lawrence Livermore National Laboratory, Vanderbilt University, Oak Ridge National Laboratory", "2009"],
  ["Joint Institute for Nuclear Research, Lawrence Livermore National Laboratory", "2002"]
];

const inList = (z, arr) => arr.includes(z);
function category(z) {
  if (inList(z, [3, 11, 19, 37, 55, 87])) return 'alkali';
  if (inList(z, [4, 12, 20, 38, 56, 88])) return 'alkaline';
  if (inList(z, [2, 10, 18, 36, 54, 86, 118])) return 'noble';
  if (inList(z, [9, 17, 35, 53, 85, 117])) return 'halogen';
  if (inList(z, [5, 14, 32, 33, 51, 52])) return 'metalloid';
  if (inList(z, [1, 6, 7, 8, 15, 16, 34])) return 'nonmetal';
  if (z >= 57 && z <= 71) return 'lanthanide';
  if (z >= 89 && z <= 103) return 'actinide';
  if (inList(z, [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116])) return 'post';
  return 'transition';
}

function position(z) {
  if (z === 1) return [1, 1];
  if (z === 2) return [1, 18];
  if (z <= 4) return [2, z - 2];
  if (z <= 10) return [2, z + 8];
  if (z <= 12) return [3, z - 10];
  if (z <= 18) return [3, z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54];
  if (z <= 71) return [9, z - 57 + 3];
  if (z <= 86) return [6, z - 68];
  if (z <= 88) return [7, z - 86];
  if (z <= 103) return [10, z - 89 + 3];
  return [7, z - 100];
}

function phase(z) {
  if (inList(z, [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86])) return 'Gas';
  if (inList(z, [35, 80])) return 'Liquid';
  if (z >= 104 || inList(z, [85, 87])) return 'Unknown';
  return 'Solid';
}

const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const CAP = { s: 2, p: 6, d: 10, f: 14 };
const EXC = {
  24: { '4s': 1, '3d': 5 }, 29: { '4s': 1, '3d': 10 }, 41: { '5s': 1, '4d': 4 }, 42: { '5s': 1, '4d': 5 },
  44: { '5s': 1, '4d': 7 }, 45: { '5s': 1, '4d': 8 }, 46: { '5s': 0, '4d': 10 }, 47: { '5s': 1, '4d': 10 },
  57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 }, 78: { '6s': 1, '5d': 9 },
  79: { '6s': 1, '5d': 10 }, 89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 },
  92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 }, 103: { '6d': 0, '7p': 1 }
};

function subshells(z) {
  const occ = {}; let left = z;
  for (const s of ORDER) { const n = Math.min(left, CAP[s[1]]); occ[s] = n; left -= n; if (!left) break; }
  Object.assign(occ, EXC[z] || {});
  return occ;
}

const CORES = [[86, '[Rn]', '6p'], [54, '[Xe]', '5p'], [36, '[Kr]', '4p'], [18, '[Ar]', '3p'], [10, '[Ne]', '2p'], [2, '[He]', '1s']];
const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
function configString(z, occ) {
  const core = CORES.find(c => c[0] < z);
  const cut = core ? ORDER.indexOf(core[2]) : -1;
  const prefix = core ? core[1] + ' ' : '';
  const list = ORDER.filter((s, i) => occ[s] > 0 && i > cut);
  list.sort((a, b) => (+a[0] - +b[0]) || ('spdf'.indexOf(a[1]) - 'spdf'.indexOf(b[1])));
  return prefix + list.map(s => s + sup(occ[s])).join(' ');
}

function shells(occ) {
  const out = [];
  for (const [s, n] of Object.entries(occ)) if (n) out[+s[0] - 1] = (out[+s[0] - 1] || 0) + n;
  return Array.from(out, v => v || 0);
}

const ELEMENTS = ELEMENT_ROWS.map((r, i) => {
  const [sym, name, mass] = r.split(',');
  const [discoveredBy, discoveryYear] = DISCOVERIES[i] || ['N/A', 'N/A'];
  const z = i + 1, [row, col] = position(z), period = row;
  const occ = subshells(z);
  const cat = category(z);
  const f = (z >= 57 && z <= 71) || (z >= 89 && z <= 103);

  return {
    z, sym, name, mass, cat, row, period: z >= 57 && z <= 71 ? 6 : z >= 89 && z <= 103 ? 7 : period,
    group: f ? '—' : col, col, phase: phase(z), occ,
    block: blockOf(z, row, col),
    config: configString(z, occ), shells: shells(occ),
    description: DESCRIPTIONS[i] || `${name} is a ${CATS[cat].label.toLowerCase()} element.`,
    discoveredBy, discoveryYear
  };
});

function blockOf(z, row, col) {
  if (z === 71 || z === 103) return 'd';
  if (row >= 9) return 'f';
  if (z === 2 || col <= 2) return 's';
  return col >= 13 ? 'p' : 'd';
}


window.PeriodicTableData = Object.freeze({ CATS, ELEMENTS });
})();
