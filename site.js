/* =========================================================
   site.js — le seul fichier à modifier pour :
   - changer le nom, le contact ou les rubriques
   - ajouter un article (liste ARTICLES, le plus récent en haut)
   L'en-tête, le pied de page et toutes les listes d'articles
   sont fabriqués à partir d'ici.
   ========================================================= */

const SITE = {
  nom: "Chamss Bachiri",
  sousTitre: "Physique",
  contact: "",      // ex. "mailto:prenom@exemple.fr" ; laissé vide, la ligne n'apparaît pas
  github: "",       // ex. "https://github.com/pseudo"

  // Statistiques de visite (goatcounter.com). Mettez le code choisi à l'inscription :
  // si votre tableau de bord est https://chamss.goatcounter.com, écrivez "chamss".
  goatcounter: "",

  // Commentaires (giscus.app). Recopiez les quatre valeurs données par giscus.app.
  // Tant que repoId est vide, aucun cadre de commentaires n'apparaît.
  giscus: {
    repo: "",         // ex. "pseudo/pseudo.github.io"
    repoId: "",       // ex. "R_kgDO…"
    category: "",     // ex. "Announcements"
    categoryId: ""    // ex. "DIC_kwDO…"
  }
};

const RUBRIQUES = [
  { id: "simulations", nom: "Simulations et démonstrations", court: "Simulations",
    desc: "Partir d'une question précise et la rendre visible. Des figures qu'on manipule, pour les curieux qui veulent voir la physique bouger.",
    vide: "La première simulation arrive bientôt." },
  { id: "recherche", nom: "Recherche et réflexions", court: "Recherche",
    desc: "Notes de lecture, sujets de recherche qui m'occupent, questions ouvertes et idées en cours de maturation.",
    vide: "Les premières notes sont en cours d'écriture." },
  { id: "projets", nom: "Projets",
    desc: "Mes projets de physique au long cours : calculs, codes, montages, avec leurs impasses et leurs résultats.",
    vide: "Le premier projet sera documenté ici dès qu'il aura quelque chose à montrer." },
  { id: "recreations", nom: "Récréations",
    desc: "De la physique pour le plaisir : histoires, paradoxes, énigmes. Rigoureux sur le fond, pas forcément sérieux sur la forme.",
    vide: "Rien pour l'instant." },
  { id: "podcast", nom: "Podcast", page: "podcast.html",
    desc: "La chronique de physique : des épisodes courts sur l'actualité de la physique et sur des travaux de recherche, produits avec l'aide de l'intelligence artificielle.",
    vide: "Le premier épisode est en préparation." }
];

/* Vignettes : petits dessins SVG de 200 × 140, couleurs écrites en dur. */
const V_ETOILES = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<ellipse cx="100" cy="66" rx="62" ry="26" fill="none" stroke="#b9c2cc" stroke-dasharray="4 5"/>
<path d="M100 100v16" stroke="#9aa4b0" fill="none"/><path d="M95 112l5 9 5-9z" fill="#9aa4b0"/>
<circle cx="45.6" cy="53.5" r="4" fill="#4a86cf"/>
<circle cx="58.7" cy="85.4" r="8" fill="#e09a2e" opacity=".42"/>
<circle cx="69.6" cy="43.4" r="8" fill="#e09a2e" opacity=".42"/>
<circle cx="154.4" cy="78.5" r="9" fill="#e09a2e"/></svg>`;

const V_AIMANT = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<defs><linearGradient id="gA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c72c7"/><stop offset="44%" stop-color="#7fb2e8"/><stop offset="56%" stop-color="#ef8a78"/><stop offset="1" stop-color="#c8372d"/></linearGradient></defs>
<g fill="none" stroke="#7d8da0" stroke-width="1.2">__LOOPS__</g>
<rect x="48" y="52" width="104" height="36" rx="3" fill="#eef2f6" stroke="#a9b6c5"/>
<path d="M57 65H70L70 60L79 70L70 80L70 75H57Z" fill="url(#gA)"/>
<path d="M90 65H103L103 60L112 70L103 80L103 75H90Z" fill="url(#gA)"/>
<path d="M123 65H136L136 60L145 70L136 80L136 75H123Z" fill="url(#gA)"/>
<rect x="48" y="52" width="7" height="36" rx="2" fill="#2c72c7"/>
<rect x="145" y="52" width="7" height="36" rx="2" fill="#c8372d"/></svg>`;

const V_RICOCHETS = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M6 100H194" stroke="#9aa4b0" stroke-dasharray="3 5"/>
<path d="M12 100 Q43 48 74 100 Q96.9 61.5 119.9 100 Q136.9 71.5 153.8 100 Q166.4 78.9 179 100 Q188.3 84.4 197.5 100" fill="none" stroke="#1f4f8f" stroke-width="1.8"/>
<ellipse cx="74" cy="100" rx="9" ry="2.6" fill="none" stroke="#1f4f8f" opacity=".45"/>
<ellipse cx="120" cy="100" rx="7" ry="2.2" fill="none" stroke="#1f4f8f" opacity=".45"/>
<ellipse cx="154" cy="100" rx="5.5" ry="1.8" fill="none" stroke="#1f4f8f" opacity=".45"/>
<circle cx="12" cy="100" r="3.4" fill="#1b1f24"/></svg>`;

const V_PESER = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M22 110A82 82 0 0 1 186 110Z" fill="#f3f0fa"/>
<path d="M22 110A22 22 0 0 1 66 110" fill="none" stroke="#9b8ad0" stroke-dasharray="3 3"/>
<path d="M22 110A44 44 0 0 1 110 110" fill="none" stroke="#9b8ad0" stroke-dasharray="3 3"/>
<path d="M22 110A70 70 0 0 1 162 110" fill="none" stroke="#9b8ad0" stroke-dasharray="3 3"/>
<rect x="40" y="110" width="152" height="5" fill="#3a414b"/>
<ellipse cx="66" cy="106" rx="5" ry="3.5" fill="#d9730d"/>
<ellipse cx="110" cy="106" rx="5" ry="3.5" fill="#d9730d"/>
<ellipse cx="162" cy="106" rx="5" ry="3.5" fill="#d9730d" opacity=".6"/>
<circle cx="111" cy="50" r="4.5" fill="#d9730d" stroke="#8a4a08"/>
<rect x="12" y="116" width="20" height="14" rx="2" fill="#5d6672"/></svg>`;

const V_CONST = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M96.0 70.0L105.8 74.3L105.2 78.6L94.5 79.9L93.4 83.0L100.8 90.7L98.6 94.4L88.3 91.6L86.0 94.0L89.9 104.0L86.4 106.6L78.0 100.0L75.0 101.4L74.8 112.1L70.6 113.2L65.3 103.8L62.0 104.0L57.7 113.8L53.4 113.2L52.1 102.5L49.0 101.4L41.3 108.8L37.6 106.6L40.4 96.3L38.0 94.0L28.0 97.9L25.4 94.4L32.0 86.0L30.6 83.0L19.9 82.8L18.8 78.6L28.2 73.3L28.0 70.0L18.2 65.7L18.8 61.4L29.5 60.1L30.6 57.0L23.2 49.3L25.4 45.6L35.7 48.4L38.0 46.0L34.1 36.0L37.6 33.4L46.0 40.0L49.0 38.6L49.2 27.9L53.4 26.8L58.7 36.2L62.0 36.0L66.3 26.2L70.6 26.8L71.9 37.5L75.0 38.6L82.7 31.2L86.4 33.4L83.6 43.7L86.0 46.0L96.0 42.1L98.6 45.6L92.0 54.0L93.4 57.0L104.1 57.2L105.2 61.4L95.8 66.7Z" fill="#5d6672"/><circle cx="62" cy="70" r="9" fill="#fff"/>
<path d="M18 36H186" stroke="#e3a21a" stroke-width="2.4" stroke-dasharray="5 4"/>
<rect x="186" y="22" width="6" height="28" fill="#9fb0c3"/>
<circle cx="14" cy="36" r="6" fill="#e3a21a"/></svg>`;

const V_DOPPLER = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<g fill="none" stroke="#7d8da0" stroke-width="1.4">
<circle cx="58" cy="70" r="52"/><circle cx="72" cy="70" r="39"/><circle cx="86" cy="70" r="27"/><circle cx="100" cy="70" r="15"/></g>
<circle cx="114" cy="70" r="7" fill="#e3a21a" stroke="#a8790a"/>
<path d="M126 70h24" stroke="#5d6672" stroke-width="2"/><path d="M146 66l8 4l-8 4z" fill="#5d6672"/></svg>`;

const V_LASER = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="34" y="50" width="96" height="40" fill="#f0f3f7" stroke="#c3c9d1"/>
<rect x="28" y="42" width="8" height="56" fill="#5d6672"/><rect x="128" y="42" width="8" height="56" fill="#9aa4b0"/>
<g fill="#e3a21a"><rect x="52" y="68" width="14" height="4" rx="2"/><rect x="76" y="68" width="14" height="4" rx="2"/><rect x="100" y="68" width="14" height="4" rx="2"/></g>
<g fill="#7a5fc0"><circle cx="52" cy="58" r="4"/><circle cx="78" cy="58" r="4"/><circle cx="104" cy="58" r="4"/><circle cx="66" cy="82" r="4"/><circle cx="92" cy="82" r="4"/></g>
<path d="M136 70h50" stroke="#c8372d" stroke-width="7" opacity=".85"/></svg>`;

const V_SIMULT = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="24" y="34" width="152" height="30" rx="5" fill="#eef2f6" stroke="#1f4f8f" stroke-width="2"/>
<circle cx="40" cy="49" r="6" fill="#e3a21a"/><circle cx="160" cy="49" r="6" fill="#e3a21a"/>
<rect x="36" y="86" width="128" height="30" rx="5" fill="#eef2f6" stroke="#c8372d" stroke-width="2"/>
<circle cx="50" cy="101" r="6" fill="#e3a21a"/><circle cx="50" cy="101" r="13" fill="none" stroke="#e3a21a" stroke-width="2"/>
<circle cx="150" cy="101" r="6" fill="#1b1f24"/>
<path d="M14 72h172" stroke="#e2e0da"/></svg>`;

const V_JUMEAUX = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M18 124h164" stroke="#e2e0da"/>
<path d="M70 118V22" stroke="#1f4f8f" stroke-width="4"/>
<path d="M70 118L150 70L70 22" fill="none" stroke="#c8372d" stroke-width="4"/>
<path d="M70 118L168 20" stroke="#e3a21a" stroke-width="1.6" stroke-dasharray="5 5"/>
<circle cx="70" cy="118" r="6" fill="#1b1f24"/><circle cx="70" cy="22" r="6" fill="#1b1f24"/>
<circle cx="150" cy="70" r="7" fill="#fff" stroke="#c8372d" stroke-width="3"/></svg>`;

const V_COCHLEE = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M58 70m0 0a34 34 0 1 1 -24 -32a26 26 0 1 0 18 24a19 19 0 1 1 -13 -17" fill="none" stroke="#7a5fc0" stroke-width="6" stroke-linecap="round" opacity=".85"/>
<path d="M104 116h84" stroke="#c3c9d1"/>
<g fill="#1f4f8f"><rect x="110" y="70" width="9" height="46"/><rect x="126" y="40" width="9" height="76"/><rect x="142" y="84" width="9" height="32"/><rect x="158" y="58" width="9" height="58"/><rect x="174" y="96" width="9" height="20"/></g></svg>`;

const V_QFT = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<g stroke="#9fb0c3" stroke-width="1.2"><path d="M24 96v10M36 96v10M48 96v10M60 96v6M72 96v-18M84 96v-34M96 96v-6M108 96v14M120 96v8M132 96v10M144 96v10M156 96v10M168 96v10M180 96v10"/></g>
<path d="M18 96h168" stroke="#c3c9d1" stroke-dasharray="3 5"/>
<path d="M18 96q30 0 42 0q6 0 12 -22q6 -24 12 -24q6 0 12 28q6 18 12 18q30 0 78 0" fill="none" stroke="#1f4f8f" stroke-width="3"/>
<g stroke="#c8372d" stroke-width="3"><path d="M22 44h26"/><path d="M22 30h26"/></g>
<path d="M22 58h26" stroke="#c3c9d1" stroke-width="3"/></svg>`;

const V_BOLTZ = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="18" y="28" width="86" height="84" fill="#fafbfc" stroke="#c3c9d1"/>
<g><circle cx="34" cy="46" r="5" fill="#1f4f8f"/><circle cx="62" cy="38" r="5" fill="#d9730d"/><circle cx="86" cy="58" r="5" fill="#1f4f8f"/>
<circle cx="44" cy="74" r="5" fill="#c8372d"/><circle cx="74" cy="92" r="5" fill="#1f4f8f"/><circle cx="30" cy="98" r="5" fill="#d9730d"/></g>
<path d="M120 112h66" stroke="#c3c9d1"/>
<path d="M120 112q14 0 22 -46q8 -42 16 10q8 34 28 36" fill="none" stroke="#c8372d" stroke-width="3"/>
<g fill="#1f4f8f"><rect x="124" y="92" width="7" height="20"/><rect x="136" y="60" width="7" height="52"/><rect x="148" y="48" width="7" height="64"/><rect x="160" y="74" width="7" height="38"/><rect x="172" y="98" width="7" height="14"/></g></svg>`;

const V_NOBEL = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M12 26H188" stroke="#9aa4b0" stroke-width="1.6"/>
<rect x="18" y="34" width="164" height="92" fill="#f4f8fb" stroke="#c3c9d1"/>
<g stroke="#c3c9d1" stroke-width="1.1"><path d="M34 30v94M58 30v94M82 30v94M106 30v94M130 30v94M154 30v94"/></g>
<g fill="#c3c9d1"><circle cx="34" cy="108" r="2"/><circle cx="58" cy="118" r="2"/><circle cx="82" cy="46" r="2"/><circle cx="106" cy="118" r="2"/><circle cx="130" cy="50" r="2"/><circle cx="154" cy="60" r="2"/><circle cx="34" cy="80" r="2"/><circle cx="154" cy="84" r="2"/></g>
<path d="M26 38L178 118" stroke="#1b1f24" stroke-width="2"/>
<path d="M26 38L96 128" stroke="#1f4f8f" stroke-width="1" stroke-dasharray="4 4"/>
<path d="M26 38L132 30" stroke="#1f4f8f" stroke-width="1" stroke-dasharray="4 4"/>
<circle cx="34" cy="44" r="6.5" fill="#c8372d" opacity=".9"/>
<circle cx="58" cy="57" r="7" fill="#d9730d" opacity=".9"/>
<circle cx="82" cy="70" r="6.5" fill="#e3a21a" opacity=".9"/>
<circle cx="106" cy="83" r="5.5" fill="#2f8a5f" opacity=".9"/>
<circle cx="130" cy="96" r="4.5" fill="#2c72c7" opacity=".9"/>
<circle cx="154" cy="108" r="3.6" fill="#2c72c7" opacity=".9"/></svg>`;

const V_EVASION = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M8 96H192" stroke="#9aa4b0" stroke-dasharray="3 5"/>
<path d="M10 96C24 80 38 72 56 71C78 70 96 82 112 96Z" fill="#eceae4" stroke="#9aa4b0" stroke-width="1.2"/>
<rect x="44" y="57" width="26" height="15" fill="#fbfbf9" stroke="#1b1f24" stroke-width="1.4"/>
<path d="M51 60v9M57 60v9M63 60v9" stroke="#1b1f24"/>
<path d="M116 94Q140 82 164 92" fill="none" stroke="#1f4f8f" stroke-width="1.8" stroke-dasharray="6 5"/>
<path d="M152 94H188" stroke="#1b1f24" stroke-width="1.8"/>
<circle cx="158" cy="99" r="3.6" fill="#fbfbf9" stroke="#1b1f24" stroke-width="1.2"/>
<circle cx="170" cy="99" r="3.6" fill="#fbfbf9" stroke="#1b1f24" stroke-width="1.2"/>
<circle cx="182" cy="99" r="3.6" fill="#fbfbf9" stroke="#1b1f24" stroke-width="1.2"/>
<path d="M170 94V68" stroke="#1b1f24" stroke-width="1.8"/>
<path d="M172 69V91H189Z" fill="none" stroke="#1f4f8f" stroke-width="1.8"/>
<path d="M172 24v14M165 31h14M167 26l10 10M177 26l-10 10" stroke="#1f4f8f" stroke-width="1.2"/></svg>`;

/* Suites : « La suite : … » ajoutée en bas d'un texte qui en a une.
   Clé = la page, valeur = la page qui la continue. */
const SUITES = { "ricochets.html": "evasion.html" };

const V_OPTO = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="12" y="58" width="176" height="26" fill="#efe9dc" stroke="#d6cdb8"/>
<g fill="#ded3b9"><circle cx="22" cy="64" r="4.5"/><circle cx="38" cy="64" r="4.5"/><circle cx="54" cy="64" r="4.5"/><circle cx="70" cy="64" r="4.5"/><circle cx="136" cy="64" r="4.5"/><circle cx="152" cy="64" r="4.5"/><circle cx="168" cy="64" r="4.5"/><circle cx="182" cy="64" r="4.5"/>
<circle cx="22" cy="78" r="4.5"/><circle cx="38" cy="78" r="4.5"/><circle cx="54" cy="78" r="4.5"/><circle cx="70" cy="78" r="4.5"/><circle cx="136" cy="78" r="4.5"/><circle cx="152" cy="78" r="4.5"/><circle cx="168" cy="78" r="4.5"/><circle cx="182" cy="78" r="4.5"/></g>
<path d="M84 48h14v46H84Z" fill="#dce7f4" stroke="#1f4f8f" stroke-width="1.4"/>
<path d="M112 48h14v46h-14Z" fill="#dce7f4" stroke="#1f4f8f" stroke-width="1.4"/>
<path d="M100 74l4-3 3 2 4-3" fill="none" stroke="#d9730d" stroke-width="2.6"/>
<path d="M24 14q10 10 20 2t18 12l14 10" fill="none" stroke="#e3a21a" stroke-width="2.2"/>
<circle cx="78" cy="39" r="5" fill="#e3a21a"/>
<g fill="#2c72c7" opacity=".85"><circle cx="44" cy="40" r="5.5"/><circle cx="140" cy="26" r="5.5"/><circle cx="166" cy="42" r="5.5"/><circle cx="105" cy="34" r="5.5"/><circle cx="105" cy="104" r="5.5"/><circle cx="105" cy="126" r="5.5"/></g>
<path d="M152 92v22" stroke="#2c72c7" stroke-width="2"/><path d="M147 108l5 8 5-8z" fill="#2c72c7"/></svg>`;

const V_ENTRO = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<g><rect x="14" y="18" width="13" height="13" fill="#eef3f9"/><rect x="27" y="18" width="13" height="13" fill="#cfdcea"/><rect x="40" y="18" width="13" height="13" fill="#eef3f9"/><rect x="53" y="18" width="13" height="13" fill="#cfdcea"/><rect x="66" y="18" width="13" height="13" fill="#faf3ea"/><rect x="79" y="18" width="13" height="13" fill="#e5d8c4"/><rect x="92" y="18" width="13" height="13" fill="#faf3ea"/><rect x="105" y="18" width="13" height="13" fill="#e5d8c4"/><rect x="14" y="31" width="13" height="13" fill="#cfdcea"/><rect x="27" y="31" width="13" height="13" fill="#eef3f9"/><rect x="40" y="31" width="13" height="13" fill="#cfdcea"/><rect x="53" y="31" width="13" height="13" fill="#eef3f9"/><rect x="66" y="31" width="13" height="13" fill="#e5d8c4"/><rect x="79" y="31" width="13" height="13" fill="#faf3ea"/><rect x="92" y="31" width="13" height="13" fill="#e5d8c4"/><rect x="105" y="31" width="13" height="13" fill="#faf3ea"/><rect x="14" y="44" width="13" height="13" fill="#eef3f9"/><rect x="27" y="44" width="13" height="13" fill="#cfdcea"/><rect x="40" y="44" width="13" height="13" fill="#eef3f9"/><rect x="53" y="44" width="13" height="13" fill="#cfdcea"/><rect x="66" y="44" width="13" height="13" fill="#faf3ea"/><rect x="79" y="44" width="13" height="13" fill="#e5d8c4"/><rect x="92" y="44" width="13" height="13" fill="#faf3ea"/><rect x="105" y="44" width="13" height="13" fill="#e5d8c4"/><rect x="14" y="57" width="13" height="13" fill="#cfdcea"/><rect x="27" y="57" width="13" height="13" fill="#eef3f9"/><rect x="40" y="57" width="13" height="13" fill="#cfdcea"/><rect x="53" y="57" width="13" height="13" fill="#eef3f9"/><rect x="66" y="57" width="13" height="13" fill="#e5d8c4"/><rect x="79" y="57" width="13" height="13" fill="#faf3ea"/><rect x="92" y="57" width="13" height="13" fill="#e5d8c4"/><rect x="105" y="57" width="13" height="13" fill="#faf3ea"/><rect x="14" y="70" width="13" height="13" fill="#eef3f9"/><rect x="27" y="70" width="13" height="13" fill="#cfdcea"/><rect x="40" y="70" width="13" height="13" fill="#eef3f9"/><rect x="53" y="70" width="13" height="13" fill="#cfdcea"/><rect x="66" y="70" width="13" height="13" fill="#faf3ea"/><rect x="79" y="70" width="13" height="13" fill="#e5d8c4"/><rect x="92" y="70" width="13" height="13" fill="#faf3ea"/><rect x="105" y="70" width="13" height="13" fill="#e5d8c4"/><rect x="14" y="83" width="13" height="13" fill="#cfdcea"/><rect x="27" y="83" width="13" height="13" fill="#eef3f9"/><rect x="40" y="83" width="13" height="13" fill="#cfdcea"/><rect x="53" y="83" width="13" height="13" fill="#eef3f9"/><rect x="66" y="83" width="13" height="13" fill="#e5d8c4"/><rect x="79" y="83" width="13" height="13" fill="#faf3ea"/><rect x="92" y="83" width="13" height="13" fill="#e5d8c4"/><rect x="105" y="83" width="13" height="13" fill="#faf3ea"/><rect x="14" y="96" width="13" height="13" fill="#eef3f9"/><rect x="27" y="96" width="13" height="13" fill="#cfdcea"/><rect x="40" y="96" width="13" height="13" fill="#eef3f9"/><rect x="53" y="96" width="13" height="13" fill="#cfdcea"/><rect x="66" y="96" width="13" height="13" fill="#faf3ea"/><rect x="79" y="96" width="13" height="13" fill="#e5d8c4"/><rect x="92" y="96" width="13" height="13" fill="#faf3ea"/><rect x="105" y="96" width="13" height="13" fill="#e5d8c4"/><rect x="14" y="109" width="13" height="13" fill="#cfdcea"/><rect x="27" y="109" width="13" height="13" fill="#eef3f9"/><rect x="40" y="109" width="13" height="13" fill="#cfdcea"/><rect x="53" y="109" width="13" height="13" fill="#eef3f9"/><rect x="66" y="109" width="13" height="13" fill="#e5d8c4"/><rect x="79" y="109" width="13" height="13" fill="#faf3ea"/><rect x="92" y="109" width="13" height="13" fill="#e5d8c4"/><rect x="105" y="109" width="13" height="13" fill="#faf3ea"/></g>
<rect x="14" y="18" width="104" height="104" fill="none" stroke="#1b1f24" stroke-width="1.2"/>
<path d="M66 12v116" stroke="#1f4f8f" stroke-width="2"/>
<g fill="#1f4f8f"><circle cx="33.5" cy="37.5" r="5"/><circle cx="59.5" cy="63.5" r="5"/><circle cx="20.5" cy="89.5" r="5"/><circle cx="46.5" cy="102.5" r="5"/></g>
<g fill="#9a7d4a"><circle cx="85.5" cy="24.5" r="5"/><circle cx="111.5" cy="50.5" r="5"/><circle cx="72.5" cy="76.5" r="5"/><circle cx="98.5" cy="115.5" r="5"/></g>
<text x="134" y="64" font-size="20" font-family="Newsreader,Georgia,serif" font-style="italic" fill="#1b1f24">S = k</text>
<text x="180" y="68" font-size="12" font-family="Newsreader,Georgia,serif" fill="#1b1f24">B</text>
<text x="134" y="92" font-size="20" font-family="Newsreader,Georgia,serif" font-style="italic" fill="#1b1f24">ln W</text></svg>`;

const V_CONV = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/><rect x="18" y="16" width="12" height="16" fill="#1f4f8f"/><rect x="40" y="16" width="18" height="16" fill="#1f4f8f" opacity="0.95"/><rect x="60" y="16" width="18" height="16" fill="#c8372d" opacity="0.30"/><rect x="80" y="16" width="18" height="16" fill="#d9730d" opacity="0.30"/><rect x="100" y="16" width="18" height="16" fill="#2f8a5f" opacity="0.30"/><rect x="120" y="16" width="18" height="16" fill="#c68f0a" opacity="0.30"/><rect x="140" y="16" width="18" height="16" fill="#7a5fc0" opacity="0.30"/><rect x="18" y="34" width="12" height="16" fill="#c8372d"/><rect x="40" y="34" width="18" height="16" fill="#1f4f8f" opacity="0.30"/><rect x="60" y="34" width="18" height="16" fill="#c8372d" opacity="0.95"/><rect x="80" y="34" width="18" height="16" fill="#d9730d" opacity="0.30"/><rect x="100" y="34" width="18" height="16" fill="#2f8a5f" opacity="0.30"/><rect x="120" y="34" width="18" height="16" fill="#c68f0a" opacity="0.30"/><rect x="140" y="34" width="18" height="16" fill="#7a5fc0" opacity="0.30"/><rect x="18" y="52" width="12" height="16" fill="#d9730d"/><rect x="40" y="52" width="18" height="16" fill="#1f4f8f" opacity="0.30"/><rect x="60" y="52" width="18" height="16" fill="#c8372d" opacity="0.30"/><rect x="80" y="52" width="18" height="16" fill="#d9730d" opacity="0.95"/><rect x="100" y="52" width="18" height="16" fill="#2f8a5f" opacity="0.30"/><rect x="120" y="52" width="18" height="16" fill="#c68f0a" opacity="0.30"/><rect x="140" y="52" width="18" height="16" fill="#7a5fc0" opacity="0.30"/><rect x="18" y="70" width="12" height="16" fill="#2f8a5f"/><rect x="40" y="70" width="18" height="16" fill="#1f4f8f" opacity="0.30"/><rect x="60" y="70" width="18" height="16" fill="#c8372d" opacity="0.30"/><rect x="80" y="70" width="18" height="16" fill="#d9730d" opacity="0.30"/><rect x="100" y="70" width="18" height="16" fill="#2f8a5f" opacity="0.95"/><rect x="120" y="70" width="18" height="16" fill="#c68f0a" opacity="0.30"/><rect x="140" y="70" width="18" height="16" fill="#7a5fc0" opacity="0.30"/><rect x="18" y="88" width="12" height="16" fill="#c68f0a"/><rect x="40" y="88" width="18" height="16" fill="#1f4f8f" opacity="0.30"/><rect x="60" y="88" width="18" height="16" fill="#c8372d" opacity="0.30"/><rect x="80" y="88" width="18" height="16" fill="#d9730d" opacity="0.30"/><rect x="100" y="88" width="18" height="16" fill="#2f8a5f" opacity="0.30"/><rect x="120" y="88" width="18" height="16" fill="#c68f0a" opacity="0.95"/><rect x="140" y="88" width="18" height="16" fill="#7a5fc0" opacity="0.30"/><rect x="18" y="106" width="12" height="16" fill="#7a5fc0"/><rect x="40" y="106" width="18" height="16" fill="#1f4f8f" opacity="0.30"/><rect x="60" y="106" width="18" height="16" fill="#c8372d" opacity="0.30"/><rect x="80" y="106" width="18" height="16" fill="#d9730d" opacity="0.30"/><rect x="100" y="106" width="18" height="16" fill="#2f8a5f" opacity="0.30"/><rect x="120" y="106" width="18" height="16" fill="#c68f0a" opacity="0.30"/><rect x="140" y="106" width="18" height="16" fill="#7a5fc0" opacity="0.95"/>
<path d="M166 24h18M181 21l5 3l-5 3" fill="none" stroke="#1b1f24" stroke-width="1.4"/>
<path d="M166 60h18M181 57l5 3l-5 3" fill="none" stroke="#1b1f24" stroke-width="1.4"/>
<path d="M166 96h18M181 93l5 3l-5 3" fill="none" stroke="#1b1f24" stroke-width="1.4"/></svg>`;

const V_DIAM = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<path d="M24 30h38l6 -12l8 26l7 -18l6 10l9 -22l7 28l6 -12h55" fill="none" stroke="#c8372d" stroke-width="1.8"/>
<path d="M70 52h60l20 22l-50 56l-50 -56Z" fill="#eef3f9" stroke="#1f4f8f" stroke-width="1.8"/>
<path d="M50 74h100M70 52l-20 22M130 52l20 22M70 52l10 22M130 52l-10 22" fill="none" stroke="#9fb6d0" stroke-width="1"/>
<circle cx="92" cy="92" r="6" fill="#1f4f8f"/>
<circle cx="110" cy="92" r="6" fill="none" stroke="#c8372d" stroke-width="2" stroke-dasharray="3 3"/></svg>`;

const V_PART = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<g font-family="Newsreader,Georgia,serif" font-style="italic" font-size="19" text-anchor="middle">
<rect x="14" y="16" width="40" height="26" fill="#f3f0fa" stroke="#7a5fc0"/><text x="34" y="35" fill="#7a5fc0">u</text>
<rect x="58" y="16" width="40" height="26" fill="#f3f0fa" stroke="#7a5fc0"/><text x="78" y="35" fill="#7a5fc0">c</text>
<rect x="102" y="16" width="40" height="26" fill="#f3f0fa" stroke="#7a5fc0"/><text x="122" y="35" fill="#7a5fc0">t</text>
<rect x="14" y="46" width="40" height="26" fill="#f3f0fa" stroke="#7a5fc0"/><text x="34" y="65" fill="#7a5fc0">d</text>
<rect x="58" y="46" width="40" height="26" fill="#f3f0fa" stroke="#7a5fc0"/><text x="78" y="65" fill="#7a5fc0">s</text>
<rect x="102" y="46" width="40" height="26" fill="#f3f0fa" stroke="#7a5fc0"/><text x="122" y="65" fill="#7a5fc0">b</text>
<rect x="14" y="76" width="40" height="26" fill="#eaf4ef" stroke="#1f8f9f"/><text x="34" y="95" fill="#1f8f9f" font-size="15">ν</text>
<rect x="58" y="76" width="40" height="26" fill="#eaf4ef" stroke="#1f8f9f"/><text x="78" y="95" fill="#1f8f9f" font-size="15">ν</text>
<rect x="102" y="76" width="40" height="26" fill="#eaf4ef" stroke="#1f8f9f"/><text x="122" y="95" fill="#1f8f9f" font-size="15">ν</text>
<rect x="14" y="106" width="40" height="26" fill="#eaf3ec" stroke="#2f8a5f"/><text x="34" y="125" fill="#2f8a5f">e</text>
<rect x="58" y="106" width="40" height="26" fill="#eaf3ec" stroke="#2f8a5f"/><text x="78" y="125" fill="#2f8a5f">μ</text>
<rect x="102" y="106" width="40" height="26" fill="#eaf3ec" stroke="#2f8a5f"/><text x="122" y="125" fill="#2f8a5f">τ</text>
<rect x="148" y="16" width="38" height="56" fill="#fdf6e8" stroke="#d9730d"/><text x="167" y="40" fill="#d9730d">g</text><text x="167" y="62" fill="#d9730d">γ</text>
<rect x="148" y="76" width="38" height="56" fill="#fdf6e8" stroke="#d9730d"/><text x="167" y="100" fill="#d9730d">Z</text><text x="167" y="122" fill="#d9730d">W</text>
</g></svg>`;

const V_THERM = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="10" y="26" width="66" height="80" fill="#fafbfc" stroke="#c3c9d1"/>
<rect x="108" y="16" width="84" height="100" fill="#fafbfc" stroke="#c3c9d1"/>
<g fill="#1f4f8f" opacity="0.16"><circle cx="24" cy="40" r="6"/><circle cx="43" cy="40" r="6"/><circle cx="62" cy="40" r="6"/><circle cx="24" cy="66" r="6"/><circle cx="43" cy="66" r="6"/><circle cx="62" cy="66" r="6"/><circle cx="24" cy="92" r="6"/><circle cx="43" cy="92" r="6"/><circle cx="62" cy="92" r="6"/></g>
<g fill="#1f4f8f"><circle cx="24" cy="40" r="2.6"/><circle cx="43" cy="40" r="2.6"/><circle cx="62" cy="40" r="2.6"/><circle cx="24" cy="66" r="2.6"/><circle cx="43" cy="66" r="2.6"/><circle cx="62" cy="66" r="2.6"/><circle cx="24" cy="92" r="2.6"/><circle cx="43" cy="92" r="2.6"/><circle cx="62" cy="92" r="2.6"/></g>
<g fill="#1f4f8f" opacity="0.16"><circle cx="128" cy="40" r="17"/><circle cx="150" cy="40" r="17"/><circle cx="172" cy="40" r="17"/><circle cx="128" cy="66" r="17"/><circle cx="150" cy="66" r="17"/><circle cx="172" cy="66" r="17"/><circle cx="128" cy="92" r="17"/><circle cx="150" cy="92" r="17"/><circle cx="172" cy="92" r="17"/></g>
<g fill="#1f4f8f"><circle cx="128" cy="40" r="2.6"/><circle cx="150" cy="40" r="2.6"/><circle cx="172" cy="40" r="2.6"/><circle cx="128" cy="66" r="2.6"/><circle cx="150" cy="66" r="2.6"/><circle cx="172" cy="66" r="2.6"/><circle cx="128" cy="92" r="2.6"/><circle cx="150" cy="92" r="2.6"/><circle cx="172" cy="92" r="2.6"/></g>
<path d="M84 66h16" stroke="#c8372d" stroke-width="2"/><path d="M100 61.5l6 4.5l-6 4.5z" fill="#c8372d"/></svg>`;

const V_PELT = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="24" y="22" width="152" height="12" fill="#f0eee7" stroke="#c3c9d1"/>
<rect x="42" y="34" width="116" height="8" fill="#e8dcc6" stroke="#bfa06a"/>
<rect x="56" y="42" width="34" height="58" fill="#e8f0fa" stroke="#2c72c7" stroke-width="1.8"/>
<rect x="110" y="42" width="34" height="58" fill="#fdecea" stroke="#c8372d" stroke-width="1.8"/>
<text x="73" y="80" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="26" fill="#2c72c7" text-anchor="middle">n</text>
<text x="127" y="80" font-family="Newsreader,Georgia,serif" font-style="italic" font-size="26" fill="#c8372d" text-anchor="middle">p</text>
<rect x="42" y="100" width="54" height="8" fill="#e8dcc6" stroke="#bfa06a"/>
<rect x="104" y="100" width="54" height="8" fill="#e8dcc6" stroke="#bfa06a"/>
<rect x="24" y="108" width="152" height="12" fill="#f0eee7" stroke="#c3c9d1"/>
<g fill="#2c72c7"><path d="M63 4h6v9h-6z"/><path d="M60 12h12l-6 8z"/><path d="M131 4h6v9h-6z"/><path d="M128 12h12l-6 8z"/></g>
<g fill="#c8372d"><path d="M63 122h6v9h-6z"/><path d="M60 130h12l-6 8z"/><path d="M131 122h6v9h-6z"/><path d="M128 130h12l-6 8z"/></g></svg>`;

const V_INTERETS = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<g fill="none" stroke="#c3c9d1" stroke-width="1">
<path d="M10 40q45 0 90 26t90 26"/><path d="M10 60q45 0 90 26t90 26"/><path d="M10 20q45 0 90 26t90 26"/>
<path d="M40 14v20q0 44 0 88"/><path d="M80 16v22q0 42 0 86"/><path d="M120 24v24q0 40 0 78"/><path d="M160 34v26q0 38 0 70"/></g>
<circle cx="76" cy="54" r="15" fill="none" stroke="#7a5fc0" stroke-width="2" stroke-dasharray="4 3"/>
<circle cx="110" cy="66" r="15" fill="none" stroke="#7a5fc0" stroke-width="2" stroke-dasharray="4 3"/>
<circle cx="76" cy="54" r="4" fill="#7a5fc0"/><circle cx="110" cy="66" r="4" fill="#7a5fc0"/>
<path d="M80 56q15 2 26 8" stroke="#1f4f8f" stroke-width="1.6" fill="none" stroke-dasharray="3 3"/></svg>`;

const V_CARNET = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<rect x="34" y="14" width="132" height="112" fill="#fbfbf9" stroke="#1b1f24" stroke-width="1.4"/>
<path d="M50 14v112" stroke="#c8372d" stroke-width="1"/>
<g stroke="#dcd8cf" stroke-width="1"><path d="M34 34h132M34 50h132M34 66h132M34 82h132M34 98h132M34 114h132"/></g>
<g stroke="#1f4f8f" stroke-width="2" stroke-linecap="round">
<path d="M58 28h54"/><path d="M58 44h78"/><path d="M58 60h40"/><path d="M58 92h66"/><path d="M58 108h34"/></g>
<path d="M58 72h36" stroke="#2f8a5f" stroke-width="2" stroke-linecap="round"/>
<path d="M100 72h28" stroke="#c8372d" stroke-width="2" stroke-linecap="round"/></svg>`;

const V_PROJET = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>
<circle cx="52" cy="48" r="13" fill="#1f4f8f" opacity=".3"/><circle cx="52" cy="92" r="13" fill="#1f4f8f" opacity=".3"/>
<circle cx="148" cy="48" r="13" fill="#c8372d" opacity=".3"/><circle cx="148" cy="92" r="13" fill="#c8372d" opacity=".3"/>
<path d="M52 48v44M148 48v44" stroke="#9aa4b0" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M65 48h70M65 92h70M62 56l74 28M62 84l74-28" stroke="#7a5fc0" stroke-width="1.4" stroke-dasharray="5 4"/>
<text x="100" y="26" font-size="14" font-family="Newsreader,Georgia,serif" font-style="italic" text-anchor="middle" fill="#7a5fc0">G m² t / ħd</text>
<text x="100" y="128" font-size="14" font-family="Newsreader,Georgia,serif" font-style="italic" text-anchor="middle" fill="#1b1f24">τ = ħ / E</text></svg>`;

const ARTICLES = [
  { titre: "Les questions qui m'occupent",
    url: "interets.html", rubrique: "recherche",
    date: "2026-10-22", duree: "8 min",
    resume: "La mécanique quantique et la relativité générale fonctionnent parfaitement chacune de son côté, et aucune expérience ne les a jamais prises en défaut. Elles ne disent pourtant pas la même chose de l'espace, du temps et de la mesure. Les questions qui suivent se tiennent toutes sur cette couture, et aucune n'est tranchée.",
    vignette: V_INTERETS },
  { titre: "Carnet de reproduction",
    url: "carnet.html", rubrique: "recherche",
    date: "2026-10-22", duree: "3 min",
    resume: "Un article refait par mois, à la main. Je reprends le calcul depuis l'énoncé, je vérifie les cas limites, et je note ce qui a coincé. Les entrées de ce carnet sont écrites sans assistance d'intelligence artificielle, du premier calcul à la dernière phrase.",
    vignette: V_CARNET },
  { titre: "La gravité fait-elle s'effondrer les superpositions, ou les intrique-t-elle ?",
    url: "projet-gravite.html", rubrique: "projets",
    date: "2026-10-22", duree: "5 min",
    resume: "Deux hypothèses opposées portent sur le même objet : une masse placée en superposition de deux positions. Pour Diósi et Penrose, sa propre gravitation détruit la superposition. Pour Bose, Marletto et Vedral, la gravitation peut au contraire intriquer deux masses, ce qui prouverait qu'elle est quantique. Ce projet consiste à refaire les deux calculs et à tracer où chacun l'emporte.",
    vignette: V_PROJET },
  { titre: "Comment un courant électrique peut-il refroidir ?",
    url: "effet-peltier.html", rubrique: "simulations",
    date: "2026-11-26", duree: "11 min",
    resume: "Un courant ne transporte pas seulement de la charge, il transporte aussi de la chaleur, et la quantité emportée par unité de charge dépend du matériau. À la frontière entre deux matériaux, cette quantité change, et la différence est prise ou rendue au réseau cristallin : une face refroidit, l'autre chauffe. Trois simulations suivent le mécanisme, du diagramme des bandes jusqu'au bilan d'un module du commerce.",
    vignette: V_PELT },
  { titre: "Qu'est-ce que la longueur d'onde thermique ?",
    url: "longueur-onde-thermique.html", rubrique: "simulations",
    date: "2026-11-20", duree: "14 min",
    resume: "Une particule libre à la température T possède une longueur d'onde, et cette longueur grandit quand la température baisse. Tant qu'elle reste petite devant la distance entre voisines, le gaz se comporte comme un jeu de billes. Quand les deux longueurs deviennent comparables, les ondes se recouvrent et la statistique quantique prend la main. Trois simulations suivent le rapport entre ces deux distances, de l'air de la pièce aux étoiles à neutrons.",
    vignette: V_THERM },
  { titre: "Toutes les particules connues, et comment les classer",
    url: "particules.html", rubrique: "simulations",
    date: "2026-10-21", duree: "18 min",
    resume: "Dix-sept particules élémentaires ont été observées, et toute la matière du monde en utilise quatre. Les autres se rangent par génération, par charge et par force ressentie. Cette page présente le tableau complet, puis l'échelle des masses, les quatre forces et la façon dont les quarks s'assemblent en particules composées.",
    vignette: V_PART },
  { titre: "Comment un diamant mesure-t-il le champ magnétique du cœur ?",
    url: "diamant-coeur.html", rubrique: "simulations",
    date: "2026-10-21", duree: "14 min",
    resume: "Le cœur produit un champ magnétique un million de fois plus faible que celui de la Terre. En septembre 2026, trois équipes allemandes ont montré qu'un éclat de diamant de moins d'un demi-millimètre cube, posé sur la poitrine et à température ambiante, suffisait à l'enregistrer. Le principe tient dans un défaut du cristal, une fréquence et une moyenne.",
    vignette: V_DIAM },
  { titre: "Les conversions d'énergie, forme par forme",
    url: "conversions-energie.html", rubrique: "simulations",
    date: "2026-10-18", duree: "15 min",
    resume: "L'énergie se conserve, et pourtant elle ne cesse de changer de forme. Chaque passage d'une forme à une autre porte un nom et un rendement. La grille qui suit croise six formes au départ et six à l'arrivée, soit trente-six cases, avec ensuite un constructeur de chaînes et la limite de Carnot.",
    vignette: V_CONV },
  { titre: "Que compte l'entropie ?",
    url: "entropie-echiquier.html", rubrique: "simulations",
    date: "2026-10-09", duree: "16 min",
    resume: "Une position d'échiquier se décrit case par case, ou bien en disant seulement combien de pièces se trouvent de chaque côté. L'entropie compte les descriptions complètes compatibles avec la description grossière, et la relation S = kB ln W convertit ce compte en joules par kelvin. Les quatre simulations qui suivent mènent le dénombrement sur soixante-quatre cases, puis sur une mole de gaz.",
    vignette: V_ENTRO },
  { titre: "Comment la lumière commande-t-elle un neurone ?",
    url: "nobel-medecine-2026.html", rubrique: "simulations",
    date: "2026-10-08", duree: "14 min",
    resume: "Le prix Nobel de médecine 2026 a été attribué à Karl Deisseroth, Peter Hegemann et Georg Nagel pour leurs découvertes sur les canaux ioniques commandés par la lumière et sur l'optogénétique. La question posée ici est celle de la méthode : combien de photons faut-il, pour quelle charge électrique, et jusqu'à quelle profondeur dans un tissu qui n'est pas transparent. Quatre simulations suivent le trajet, du photon absorbé jusqu'au potentiel d'action.",
    vignette: V_OPTO },
  { titre: "Nobel de physique 2026 : l'observatoire IceCube et les neutrinos de haute énergie",
    url: "nobel-2026.html", rubrique: "simulations",
    date: "2026-10-07", duree: "12 min",
    resume: "Le 6 octobre 2026, le prix a été attribué à Francis Halzen, seul lauréat, pour l'observatoire IceCube et la découverte des neutrinos de haute énergie d'origine astrophysique. Un neutrino traverse la matière sans presque jamais s'y arrêter, ce qui en fait à la fois un messager fidèle et un objet très difficile à capter. Les quatre simulations qui suivent montrent comment un kilomètre cube de glace antarctique répond à ce problème.",
    vignette: V_NOBEL },
  { titre: "L'homme qui s'évada par principe",
    url: "evasion.html", rubrique: "recreations",
    date: "2026-10-07", duree: "12 min",
    resume: "Même physicien, même erreur de l'administration, une île de plus.",
    vignette: V_EVASION },
  { titre: "Qu'est-ce que la constante de Boltzmann ?",
    url: "boltzmann.html", rubrique: "simulations",
    date: "2026-09-29", duree: "15 min",
    resume: "Un thermomètre affiche des kelvins, alors que les molécules dont il mesure l'agitation portent des joules. La constante de Boltzmann est le facteur qui relie les deux unités, et elle vaut exactement 1,380 649 × 10−23 joule par kelvin depuis 2019. Cet article suit ce facteur dans les formules où il apparaît, puis montre comment on l'a mesuré en écoutant résonner une sphère de gaz.",
    vignette: V_BOLTZ },
  { titre: "Qu'est-ce qu'une particule, pour la théorie quantique des champs ?",
    url: "champs-quantiques.html", rubrique: "simulations",
    date: "2026-09-28", duree: "13 min",
    resume: "La théorie commence par des champs et non par des particules : un champ par espèce, étalé partout, dont les ondulations se comptent en nombres entiers. Quelques équations suffisent alors à relier la masse d'une particule, sa vitesse, la portée des forces et l'énergie qui subsiste dans le vide. Les quatre simulations qui suivent illustrent chacune l'une de ces conséquences.",
    vignette: V_QFT },
  { titre: "Comment l'oreille sépare-t-elle les fréquences d'un son ?",
    url: "cochlee.html", rubrique: "simulations",
    date: "2026-09-26", duree: "11 min",
    resume: "Un son ordinaire est une somme de sons purs, et l'oreille les sépare avant d'en transmettre quoi que ce soit au cerveau. Le tri se fait entièrement en mécanique, sur une membrane de trente-cinq millimètres dont chaque point résonne à une fréquence différente. Les figures de cette page produisent du son, à écouter au casque.",
    vignette: V_COCHLEE },
  { titre: "Pourquoi le jumeau qui voyage vieillit-il moins vite ?",
    url: "jumeaux.html", rubrique: "simulations",
    date: "2026-09-25", duree: "9 min",
    resume: "Deux jumeaux partent du même événement et se retrouvent au même événement, et celui qui a voyagé a moins vieilli. L'explication tient à une différence de signe dans la façon de mesurer les longueurs en espace-temps. On la calcule ici sur un aller-retour complet, puis on la compare aux horloges qui ont réellement fait le voyage.",
    vignette: V_JUMEAUX },
  { titre: "Pourquoi deux événements simultanés dans un train ne le sont pas pour le quai",
    url: "simultaneite.html", rubrique: "simulations",
    date: "2026-09-23", duree: "9 min",
    resume: "Deux voyageurs assis aux deux bouts d'un wagon allument leur cigare au même instant. Pour le chef de gare resté sur le quai, l'un des deux a pris feu avant l'autre. La transformation de Lorentz donne l'écart exact, et dit à partir de quelle vitesse et de quelle longueur il devient mesurable.",
    vignette: V_SIMULT },
  { titre: "Comment un laser produit-il des photons tous identiques ?",
    url: "laser.html", rubrique: "simulations",
    date: "2026-09-23", duree: "9 min",
    resume: "Une lampe émet des photons d'énergies variées, dans toutes les directions, à des instants indépendants les uns des autres. Un laser émet des photons de même énergie, de même direction et de même phase, parce qu'il les fait fabriquer par copie les uns des autres. Les formules et les simulations qui suivent donnent la condition à remplir pour cela, et montrent pourquoi elle oblige à maintenir le matériau hors d'équilibre.",
    vignette: V_LASER },
  { titre: "Pourquoi une sirène change-t-elle de note quand elle passe ?",
    url: "doppler.html", rubrique: "simulations",
    date: "2026-09-23", duree: "8 min",
    resume: "La sirène émet la même note du début à la fin, et pourtant la note entendue baisse au moment du passage. Tout vient de la distance que la source parcourt entre deux crêtes successives de son onde. Le même calcul, appliqué à la lumière, donne la vitesse des étoiles et la distance des galaxies.",
    vignette: V_DOPPLER },
  { titre: "Comment mesure-t-on les constantes fondamentales ?",
    url: "constantes.html", rubrique: "simulations",
    date: "2026-09-22", duree: "10 min",
    resume: "Les lois de la physique relient des grandeurs entre elles sans dire combien elles valent. Il a fallu mesurer la vitesse de la lumière avec une roue dentée, la gravitation avec un fil de torsion, la constante de Planck avec une balance électrique. Depuis le 20 mai 2019, sept de ces constantes portent une valeur fixée par convention, et ce sont les unités qui en découlent.",
    vignette: V_CONST },
  { titre: "Comment connaît-on la masse d'un électron ?",
    url: "peser-un-atome.html", rubrique: "simulations",
    date: "2026-09-21", duree: "8 min",
    resume: "Une balance compare un objet à un poids connu. Pour un électron, il n'existe aucun poids assez petit. On s'y prend donc autrement : on pousse la particule, et on regarde comment elle répond. Les quatre expériences qui suivent sont celles qui ont servi, et qu'on refait encore en travaux pratiques.",
    vignette: V_PESER },
  { titre: "La lumière va-t-elle plus vite si sa source avance ?",
    url: "etoiles-doubles.html", rubrique: "simulations",
    date: "2026-09-20", duree: "5 min",
    resume: "Une étoile double nous envoie sa lumière tantôt en venant vers nous, tantôt en s'éloignant. Si la vitesse de la source s'ajoutait à celle de sa lumière, les images d'un même tour d'orbite nous arriveraient mélangées. Willem de Sitter a remarqué en 1913 qu'il suffit de regarder le ciel pour trancher.",
    vignette: V_ETOILES },
  { titre: "Que se passe-t-il quand on coupe un aimant en deux ?",
    url: "aimant.html", rubrique: "simulations",
    date: "2026-09-20", duree: "7 min",
    resume: "On obtient deux aimants complets, chacun avec son pôle nord et son pôle sud. La raison se lit à l'échelle des atomes, où le magnétisme vient de boucles de courant minuscules, et dans une équation de Maxwell qui interdit à une ligne de champ de commencer quelque part. Les figures qui suivent descendent de l'aimant entier jusqu'à cette dernière boucle.",
    vignette: V_AIMANT },
  { titre: "L'homme qui ricochait",
    url: "ricochets.html", rubrique: "recreations",
    date: "2026-09-20", duree: "9 min",
    resume: "Survie absurde, physique exacte.",
    vignette: V_RICOCHETS }
];

/* =========================================================
   Mécanique du site : pas besoin de toucher en dessous
   ========================================================= */
(function () {
  const LOOPS = `<path d="M152.0 70 C161.8 59.2 157.4 34.1 100 34.1 C42.6 34.1 38.3 59.2 48.0 70"/><path d="M152.0 70 C161.8 80.8 157.4 105.9 100 105.9 C42.6 105.9 38.3 80.8 48.0 70"/><path d="M152.0 70 C183.2 53.2 169.2 14.0 100 14.0 C30.8 14.0 16.8 53.2 48.0 70"/><path d="M152.0 70 C183.2 86.8 169.2 126.0 100 126.0 C30.8 126.0 16.8 86.8 48.0 70"/>`;
  ARTICLES.forEach(a => { a.vignette = a.vignette.replace("__LOOPS__", LOOPS); });

  const $ = id => document.getElementById(id);
  const rub = id => RUBRIQUES.find(r => r.id === id);
  const lien = r => r.page || `rubrique.html?c=${r.id}`;
  const V_PODCAST = `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#fff"/>` +
    [18,34,52,30,64,44,80,56,38,70,48,26,58,36,20,42,30,16].map((h, i) =>
      `<rect x="${22 + i * 9}" y="${70 - h / 2}" width="5" height="${h}" rx="2.5" fill="#1f4f8f" opacity="${0.45 + (i % 3) * 0.2}"/>`).join("") + `</svg>`;
  const episodes = () => fetch("podcast/episodes.json?" + Date.now()).then(r => r.ok ? r.json() : []).catch(() => []);
  const fmt = iso => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  };
  const here = location.pathname.split("/").pop() || "index.html";
  const param = new URLSearchParams(location.search).get("c");
  const current = document.body.dataset.rubrique || (here === "rubrique.html" ? param : null);

  /* en-tête */
  const h = $("site-header");
  if (h) {
    let nav = RUBRIQUES.map(r =>
      `<a href="${lien(r)}"${current === r.id ? ' class="on"' : ""}>${r.court || r.nom}</a>`
    ).join("");
    nav += `<a href="a-propos.html"${here === "a-propos.html" ? ' class="on"' : ""}>À propos</a>`;
    h.innerHTML = `<div class="shell">
      <a class="brand" href="index.html"><span class="brand-name">${SITE.nom}</span><span class="brand-sub">${SITE.sousTitre}</span></a>
      <nav class="site-nav" aria-label="Rubriques">${nav}</nav></div>`;
  }

  /* pied de page */
  const f = $("site-footer");
  if (f) {
    let links = `<a href="a-propos.html">À propos</a>`;
    if (SITE.contact) links += `<a href="${SITE.contact}">Contact</a>`;
    if (SITE.github) links += `<a href="${SITE.github}">GitHub</a>`;
    f.innerHTML = `<div class="shell"><span>© ${new Date().getFullYear()} ${SITE.nom}</span><nav>${links}</nav></div>`;
  }

  /* statistiques de visite */
  if (SITE.goatcounter) {
    const g = document.createElement("script");
    g.async = true;
    g.src = "https://gc.zgo.at/count.js";
    g.setAttribute("data-goatcounter", `https://${SITE.goatcounter}.goatcounter.com/count`);
    document.head.appendChild(g);
  }
  const evenement = (chemin, titre) => {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: chemin, title: titre, event: true }); } catch (e) {}
  };

  /* commentaires */
  const gc = SITE.giscus || {};
  const commentairesActifs = () => !!(gc.repo && gc.repoId && gc.categoryId);
  function commentaires(conteneur, terme) {
    if (!commentairesActifs() || !conteneur) return false;
    document.querySelectorAll(".giscus, .giscus-frame, script[src*='giscus.app/client.js']").forEach(n => n.remove());
    const boite = document.createElement("div");
    boite.className = "giscus";
    conteneur.appendChild(boite);
    const sc = document.createElement("script");
    sc.src = "https://giscus.app/client.js";
    sc.async = true;
    sc.crossOrigin = "anonymous";
    const attr = { repo: gc.repo, "repo-id": gc.repoId, category: gc.category, "category-id": gc.categoryId,
      mapping: terme ? "specific" : "pathname", strict: "1", "reactions-enabled": "1", "emit-metadata": "0",
      "input-position": "top", theme: "light", lang: "fr", loading: "lazy" };
    if (terme) attr.term = terme;
    Object.entries(attr).forEach(([k, v]) => sc.setAttribute("data-" + k, v));
    conteneur.appendChild(sc);
    return true;
  }
  if (commentairesActifs()) {
    const st = document.createElement("style");
    st.textContent = ".comments{max-width:680px;margin:3rem auto 0}.comments .note{font-family:var(--sans);font-size:.84rem;color:var(--muted);margin:0 0 1rem}";
    document.head.appendChild(st);
    const nav = document.querySelector(".post-nav");
    if (nav) {
      const sec = document.createElement("section");
      sec.className = "comments";
      sec.innerHTML = '<h2 class="sec">Commentaires</h2><p class="note">Pour commenter, il faut un compte GitHub, gratuit. Les messages sont publics.</p>';
      nav.parentNode.insertBefore(sec, nav);
      commentaires(sec);
    }
  }

  /* figures plus larges que l'écran : on le signale une fois */
  function indiceFigures() {
    document.querySelectorAll(".scene").forEach(sc => {
      const large = sc.scrollWidth > sc.clientWidth + 4;
      const note = sc.nextElementSibling && sc.nextElementSibling.classList.contains("scene-hint")
        ? sc.nextElementSibling : null;
      if (large && !note) {
        const p = document.createElement("p");
        p.className = "scene-hint";
        p.textContent = "Figure plus large que l'écran : faites-la glisser horizontalement.";
        sc.parentNode.insertBefore(p, sc.nextSibling);
      } else if (!large && note) {
        note.remove();
      }
    });
  }
  addEventListener("load", () => setTimeout(indiceFigures, 400));
  setTimeout(indiceFigures, 900);
  let minuteur;
  addEventListener("resize", () => { clearTimeout(minuteur); minuteur = setTimeout(indiceFigures, 250); });

  /* barre de lecture */
  const p = $("prog");
  if (p) {
    const up = () => {
      const d = document.documentElement, m = d.scrollHeight - d.clientHeight;
      p.style.width = (m > 0 ? d.scrollTop / m * 100 : 0) + "%";
    };
    addEventListener("scroll", up, { passive: true }); addEventListener("resize", up); up();
  }

  /* Maillage interne. Chaque page porte une liste statique « Les autres articles »
     figée au jour de sa mise en ligne. On la complète ici avec les articles publiés
     depuis, ce qui évite de devoir renvoyer toutes les anciennes pages
     chaque fois qu'un article s'ajoute. */
  (function completerSuite() {
    const ul = document.querySelector("nav.suite ul");
    if (!ul) return;
    const deja = new Set(Array.from(ul.querySelectorAll("a")).map(a => a.getAttribute("href")));
    const court = { simulations: "Simulation", recherche: "Recherche", projets: "Projet",
                    recreations: "Récréation", podcast: "Podcast" };
    const manque = ARTICLES.filter(a => a.url !== here && !deja.has(a.url));
    if (!manque.length) return;
    ul.insertAdjacentHTML("afterbegin", manque.map(a =>
      `<li><a href="${a.url}">${a.titre}</a><span>${court[a.rubrique] || ""}</span></li>`).join(""));
  })();

  /* « La suite » en bas des textes qui en ont une (table SUITES) */
  (function suiteDuTexte() {
    const cible = SUITES[here];
    if (!cible) return;
    const a = ARTICLES.find(x => x.url === cible);
    const hote = document.querySelector(".prose .chapter:last-of-type") || document.querySelector(".prose");
    if (!a || !hote) return;
    const p = document.createElement("p");
    p.style.marginTop = "1.8rem";
    p.innerHTML = `<b>La suite :</b> <a href="${a.url}">${a.titre}</a>.`;
    hote.appendChild(p);
  })();

  /* listes */
  function item(a) {
    const r = rub(a.rubrique);
    return `<article class="feed-item">
      <a class="thumb" href="${a.url}" tabindex="-1" aria-hidden="true">${a.vignette || ""}</a>
      <div>
        ${r ? `<a class="rub" href="rubrique.html?c=${r.id}">${r.nom}</a>` : ""}
        <h3><a href="${a.url}">${a.titre}</a></h3>
        <p>${a.resume}</p>
        <div class="meta"><span>${fmt(a.date)}</span><span>${a.duree}</span></div>
      </div></article>`;
  }

  window.Site = {
    latest(id, n) {
      const el = $(id); if (!el) return;
      const montrer = liste => { el.innerHTML = liste.slice(0, n || 6).map(item).join(""); };
      montrer(ARTICLES);
      episodes().then(eps => {
        if (!eps.length) return;
        const e2 = eps.map(e => ({ titre: e.titre, url: "podcast.html#" + e.slug, rubrique: "podcast", date: e.date,
          duree: Math.max(1, Math.round(e.duree / 60)) + " min d'écoute", resume: e.resume, vignette: V_PODCAST }));
        const tout = ARTICLES.map((a, i) => ({ a, i })).concat(e2.map((a, i) => ({ a, i: i + 0.5 })))
          .sort((x, y) => (y.a.date > x.a.date) - (y.a.date < x.a.date) || x.i - y.i).map(x => x.a);
        montrer(tout);
      });
    },
    toc(id) {
      const el = $(id); if (!el) return;
      el.innerHTML = RUBRIQUES.map(r => {
        const n = ARTICLES.filter(a => a.rubrique === r.id).length;
        return `<a class="toc-row" href="${lien(r)}">
          <h3>${r.nom}</h3><p>${r.desc}</p>
          <span class="count" id="count-${r.id}">${n ? n + " article" + (n > 1 ? "s" : "") : "bientôt"}</span></a>`;
      }).join("");
      episodes().then(eps => {
        const c = $("count-podcast");
        if (c && eps.length) c.textContent = eps.length + " épisode" + (eps.length > 1 ? "s" : "");
      });
    },
    rubrique(titleId, descId, listId) {
      const r = rub(param);
      if (!r) { location.replace("index.html"); return; }
      if (r.page) { location.replace(r.page); return; }
      document.title = r.nom + " · " + SITE.nom;
      $(titleId).textContent = r.nom;
      $(descId).textContent = r.desc;
      const list = ARTICLES.filter(a => a.rubrique === r.id);
      $(listId).innerHTML = list.length ? list.map(item).join("")
        : `<div class="empty"><p>${r.vide}</p></div>`;
    },
    commentairesActifs,
    commentaires,
    evenement,
    contact(id) {
      const el = $(id); if (!el || !SITE.contact) return;
      el.innerHTML = `Pour me contacter : <a href="${SITE.contact}">${SITE.contact.replace("mailto:", "")}</a>.`;
    }
  };
})();
