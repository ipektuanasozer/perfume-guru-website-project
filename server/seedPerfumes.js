

const db = require("./db");

/* ================= ORIGINAL PERFUMES (1–60) ================= */
const perfumes = [
  /* ================= WOMEN – WINTER (1–15) ================= */
  { id: 1,  name: "Black Opium EDP", brand: "Yves Saint Laurent", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 8700,  notes: ["coffee","vanilla","pear"], img: "images/blackopi.jpg" },
  { id: 2,  name: "La Vie Est Belle", brand: "Lancôme", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9000,  notes: ["iris","praline","vanilla"], img: "images/lavie.jpg" },
  { id: 3,  name: "Good Girl", brand: "Carolina Herrera", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 8800,  notes: ["tonka bean","jasmine","cocoa"], img: "images/goodgirl.jpg" },
  { id: 4,  name: "Scandal", brand: "Jean Paul Gaultier", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 8600,  notes: ["honey","jasmine","patchouli"], img: "images/scandal.jpg" },
  { id: 5,  name: "Hypnotic Poison", brand: "Dior", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9200,  notes: ["almond","vanilla","jasmine"], img: "images/hypnotic.jpg" },
  { id: 6,  name: "Poison Girl", brand: "Dior", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9400,  notes: ["tonka bean","bitter orange","rose"], img: "images/poison.jpg" },
  { id: 7,  name: "Alien", brand: "Mugler", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9800,  notes: ["jasmine","amber","cashmeran"], img: "images/mugler.jpg" },
  { id: 8,  name: "Sì Intense", brand: "Giorgio Armani", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9600,  notes: ["black currant","vanilla","patchouli"], img: "images/armani.jpg" },
  { id: 9,  name: "Black Orchid", brand: "Tom Ford", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 16000, notes: ["black orchid","patchouli","chocolate"], img: "images/blackorc.jpg" },
  { id: 10, name: "Flowerbomb", brand: "Viktor & Rolf", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9300,  notes: ["jasmine","rose","patchouli"], img: "images/flowerbomb.jpg" },
  { id: 11, name: "Coco Mademoiselle", brand: "Chanel", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 17000, notes: ["patchouli","rose","orange blossom"], img: "images/cocochanel.jpg" },
  { id: 12, name: "Narciso (EDP)", brand: "Narciso Rodriguez", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9500,  notes: ["musk","rose","amber"], img: "images/narcis.jpg" },
  { id: 13, name: "Gucci Guilty Intense (F)", brand: "Gucci", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9200,  notes: ["plum","patchouli","amber"], img: "images/gucciguilt.jpg" },
  { id: 14, name: "Burberry Her EDP", brand: "Burberry", gender: "women", season: "winter", occasion: "night", intensity: 2, price: 9000,  notes: ["strawberry","blackberry","musk"], img: "images/burberry.jpg" },
  { id: 15, name: "Libre Intense", brand: "Yves Saint Laurent", gender: "women", season: "winter", occasion: "night", intensity: 3, price: 9900,  notes: ["lavender","vanilla","tonka bean"], img: "images/libre.jpg" },

  /* ================= WOMEN – SUMMER (16–30) ================= */
  { id: 16, name: "Chance Eau Tendre", brand: "Chanel", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 16500, notes: ["grapefruit","quince","jasmine"], img: "images/chanel.jpg" },
  { id: 17, name: "Light Blue", brand: "Dolce & Gabbana", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 8200, notes: ["lemon","green apple","cedar"], img: "images/lightblue.jpg" },
  { id: 18, name: "My Way", brand: "Giorgio Armani", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 9800, notes: ["orange blossom","jasmine","vanilla"], img: "images/myway.jpg" },
  { id: 19, name: "Dylan Turquoise", brand: "Versace", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 7900, notes: ["mandarin","guava","musk"], img: "images/versace1.jpg" },
  { id: 20, name: "Daisy Eau So Fresh", brand: "Marc Jacobs", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 7600, notes: ["raspberry","pear","violet"], img: "images/daisy.jpg" },
  { id: 21, name: "Mon Paris", brand: "Yves Saint Laurent", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 9500, notes: ["strawberry","jasmine","patchouli"], img: "images/mon.jpg" },
  { id: 22, name: "Idôle", brand: "Lancôme", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 9800, notes: ["rose","jasmine","musk"], img: "images/idole.jpg" },
  { id: 23, name: "Gucci Bloom", brand: "Gucci", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 10400, notes: ["jasmine","tuberose","honeysuckle"], img: "images/guccibloom.jpg" },
  { id: 24, name: "Angel Nova", brand: "Mugler", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 9000, notes: ["raspberry","rose","akigalawood"], img: "images/angelnova.jpg" },
  { id: 25, name: "Eternity", brand: "Calvin Klein", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 6500, notes: ["lily","jasmine","sandalwood"], img: "images/eternity.jpg" },
  { id: 26, name: "Her London Dream", brand: "Burberry", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 8800, notes: ["lemon","ginger","peony"], img: "images/burberryher.jpg" },
  { id: 27, name: "Miami Blossom", brand: "Escada", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 7600, notes: ["pineapple","watermelon","jasmine"], img: "images/miami.jpg" },
  { id: 28, name: "Wood Sage & Sea Salt", brand: "Jo Malone", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 12000, notes: ["sea salt","sage","wood"], img: "images/wood.jpg" },
  { id: 29, name: "Fleur Musc", brand: "Narciso Rodriguez", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 9800, notes: ["musk","rose","pink pepper"], img: "images/fleur.jpg" },
  { id: 30, name: "Mandarine Basilic", brand: "Guerlain", gender: "women", season: "summer", occasion: "daily", intensity: 2, price: 9000, notes: ["mandarine","basil","green tea"], img: "images/aqua.jpg" },

  /* ================= MEN – WINTER (31–45) ================= */
  { id: 31, name: "Sauvage EDP", brand: "Dior", gender: "men", season: "winter", occasion: "daily", intensity: 2, price: 9800, notes: ["bergamot","pepper","ambroxan"], img: "images/sauvage.jpg" },
  { id: 32, name: "Bleu de Chanel EDP", brand: "Chanel", gender: "men", season: "winter", occasion: "daily", intensity: 2, price: 17000, notes: ["grapefruit","incense","sandalwood"], img: "images/bluechanel.jpg" },
  { id: 33, name: "1 Million Parfum", brand: "Paco Rabanne", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9200, notes: ["rose","sun notes","leather"], img: "images/onemillion.jpg" },
  { id: 34, name: "Spicebomb Extreme", brand: "Viktor & Rolf", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9600, notes: ["cinnamon","cumin","vanilla"], img: "images/spicebomb.jpg" },
  { id: 35, name: "Man In Black", brand: "Bvlgari", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 10200, notes: ["rum","leather","tonka bean"], img: "images/maninblack.jpg" },
  { id: 36, name: "Code Profumo", brand: "Giorgio Armani", gender: "men", season: "winter", occasion: "evening", intensity: 3, price: 9900, notes: ["tonka bean","amber","leather"], img: "images/code.jpg" },
  { id: 37, name: "The One EDP", brand: "Dolce & Gabbana", gender: "men", season: "winter", occasion: "night", intensity: 2, price: 9800, notes: ["tobacco","amber","ginger"], img: "images/one.jpg" },
  { id: 38, name: "Le Male Le Parfum", brand: "Jean Paul Gaultier", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9700, notes: ["cardamom","lavender","vanilla"], img: "images/lemaleelixir.jpg" },
  { id: 39, name: "CH Men Prive", brand: "Carolina Herrera", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9600, notes: ["whiskey","leather","tonka bean"], img: "images/ch.jpg" },
  { id: 40, name: "La Nuit de L'Homme", brand: "Yves Saint Laurent", gender: "men", season: "winter", occasion: "night", intensity: 2, price: 9800, notes: ["cardamom","cedarwood","lavender"], img: "images/lanuit.jpg" },
  { id: 41, name: "A*Men", brand: "Mugler", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9200, notes: ["cocoa","coffee","patchouli"], img: "images/mugler.jpg" },
  { id: 42, name: "Eros Flame", brand: "Versace", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9500, notes: ["blood orange","pepper","vanilla"], img: "images/flame.jpg" },
  { id: 43, name: "Gentleman Boisee", brand: "Givenchy", gender: "men", season: "winter", occasion: "evening", intensity: 2, price: 9800, notes: ["iris","sandalwood","cocoa"], img: "images/givenchy.jpg" },
  { id: 44, name: "Luna Rossa Black", brand: "Prada", gender: "men", season: "winter", occasion: "evening", intensity: 2, price: 9400, notes: ["amber","vanilla","musk"], img: "images/prada.jpg" },
  { id: 45, name: "Club Black", brand: "Mercedes-Benz", gender: "men", season: "winter", occasion: "night", intensity: 3, price: 9000, notes: ["vanilla","benzoin","smoke"], img: "images/mercedes.jpg" },

  /* ================= MEN – SUMMER (46–60) ================= */
  { id: 46, name: "Acqua di Giò Profondo", brand: "Giorgio Armani", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 10200, notes: ["sea notes","bergamot","incense"], img: "images/acqua.jpg" },
  { id: 47, name: "Dylan Blue", brand: "Versace", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9600, notes: ["bergamot","grapefruit","patchouli"], img: "images/dylanblue.jpg" },
  { id: 48, name: "Allure Homme Sport Eau Extrême", brand: "Chanel", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 16500, notes: ["mandarin","sea notes","tonka bean"], img: "images/allure.jpg" },
  { id: 49, name: "Dior Homme Sport", brand: "Dior", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9600, notes: ["lemon","ginger","cedarwood"], img: "images/diorhome.jpg" },
  { id: 50, name: "Aqva Atlantiqve", brand: "Bvlgari", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9800, notes: ["water notes","bergamot","amber"], img: "images/aqva.jpg" },
  { id: 51, name: "Light Blue Pour Homme", brand: "Dolce & Gabbana", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9000, notes: ["grapefruit","juniper","musk"], img: "images/lightblue.jpg" },
  { id: 52, name: "Y EDT", brand: "Yves Saint Laurent", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9800, notes: ["apple","bergamot","sage"], img: "images/yvessaint.jpg" },
  { id: 53, name: "Cool Water Intense", brand: "Davidoff", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 8200, notes: ["sea notes","mandarin","amber"], img: "images/davidoff.jpg" },
  { id: 54, name: "Clinique Happy", brand: "Clinique", gender: "men", season: "summer", occasion: "daily", intensity: 1, price: 7800, notes: ["mandarin","lemon","cedarwood"], img: "images/clinique.jpg" },
  { id: 55, name: "L.12.12 Blanc", brand: "Lacoste", gender: "men", season: "summer", occasion: "daily", intensity: 1, price: 8400, notes: ["grapefruit","cardamom","cedarwood"], img: "images/lacoste.jpg" },
  { id: 56, name: "Terre d Hermès Eau Très Fraîche", brand: "Hermès", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 11000, notes: ["orange","vetiver","cedarwood"], img: "images/hermes.jpg" },
  { id: 57, name: "Legend Spirit", brand: "Montblanc", gender: "men", season: "summer", occasion: "daily", intensity: 1, price: 8800, notes: ["bergamot","grapefruit","musk"], img: "images/montblanc.jpg" },
  { id: 58, name: "Boss Bottled Tonic", brand: "Hugo Boss", gender: "men", season: "summer", occasion: "daily", intensity: 1, price: 8600, notes: ["grapefruit","apple","vetiver"], img: "images/hugoboss.jpg" },
  { id: 59, name: "L Eau d Issey Pour Homme", brand: "Issey Miyake", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9200, notes: ["yuzu","bergamot","sandalwood"], img: "images/issey.jpg" },
  { id: 60, name: "Luna Rossa Ocean", brand: "Prada", gender: "men", season: "summer", occasion: "daily", intensity: 2, price: 9800, notes: ["bergamot","iris","musk"], img: "images/lunarossa.jpg" }
];

/* ================= SEED LOGIC ================= */

// helper to run SQL
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

// helper to get single row
function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

(async () => {
  try {
    // Prevent duplicates
    const row = await get("SELECT COUNT(*) AS c FROM perfumes");
    if (row.c > 0) {
      console.log("⚠️ Database already seeded. Skipping.");
      process.exit(0);
    }

    console.log("🌱 Seeding perfumes...");

    for (const p of perfumes) {
      await run(
        `INSERT INTO perfumes
         (id, name, brand, gender, season, occasion, intensity, price, notes, img)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.id,
          p.name,
          p.brand,
          p.gender,
          p.season,
          p.occasion,
          p.intensity,
          p.price,
          p.notes.join(","), // store notes as TEXT
          p.img
        ]
      );
    }

    console.log(`✅ Done! Inserted ${perfumes.length} perfumes.`);
    process.exit(0);

  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
})();
