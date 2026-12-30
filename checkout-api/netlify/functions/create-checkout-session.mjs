// ETTORE: creates a Stripe Embedded Checkout session (ui_mode: embedded_page) for one piece or a whole bag.
// The secret key comes ONLY from the env secret STRIPE_SECRET_KEY_ETTORE_LIVE. Never commit it.
// Prices are decided here, never by the browser: every line is priced from CATALOG (Stripe Price IDs,
// or a fixed SEK amount for pieces without a Price yet).
// Allowed browser origins (exact match). The live site is ettorehouse.com; the old github.io origin stays allowed.
const ORIGINS = ["https://ettorehouse.com", "https://www.ettorehouse.com", "https://velvetfasion-a11y.github.io"];
const SITE_BY_ORIGIN = { "https://velvetfasion-a11y.github.io": "https://velvetfasion-a11y.github.io/ettore/" };
const DEFAULT_SITE = "https://ettorehouse.com/";
const siteFor = (o) => SITE_BY_ORIGIN[o] || (o && ORIGINS.includes(o) ? o + "/" : DEFAULT_SITE);
const APPAREL = ["XS", "S", "M", "L", "XL"];
const MAX_LINES = 8;
const MAX_QTY = 5;
// Whitelist: slug -> Stripe price (or SEK amount + name) + allowed sizes (null = one size)
const CATALOG = {
  "sculpt-shoulder":         { price: "price_1Uk9xLPc80AOEZ95qTd1iFDe", sizes: APPAREL },
  "curve-quarter-zip":       { price: "price_1Uk9xKPc80AOEZ95kPCCLuW4", sizes: ["S", "M", "L", "XL"] }, // no XS on Printify
  "pleat-trouser":           { price: "price_1Uk9xKPc80AOEZ95F39u3jKX", sizes: APPAREL },
  "cortina-beanie":            { price: "price_1Uk9xKPc80AOEZ95jHGTb2Xo", sizes: null },
  "wordmark-tee-latte":      { price: "price_1Uk9xLPc80AOEZ95UOgVulvU", sizes: APPAREL },
  "wordmark-tee-natural-raw":{ price: "price_1Uk9xLPc80AOEZ95rV3nOIiY", sizes: APPAREL },
  "signature-sweatpants-latte": { price: "price_1UkNTgPc80AOEZ95spTGe2h3", sizes: APPAREL },
  "verona-zip-jacket-desert-dust": { price: "price_1UkNTkPc80AOEZ95eMiNBxma", sizes: APPAREL },
  "como-quarter-zip-desert-dust": { price: "price_1UkNToPc80AOEZ95ELCvf1mn", sizes: APPAREL },
  "amalfi-crewneck-natural-raw": { price: "price_1UkNTvPc80AOEZ95YaMUdGOo", sizes: APPAREL },
  "amalfi-crewneck-latte": { price: "price_1UkNTzPc80AOEZ95v0E9SXBs", sizes: APPAREL },
  "amalfi-crewneck-desert-dust": { price: "price_1UkNU2Pc80AOEZ95B3Y0J87o", sizes: ["S", "M", "L", "XL"] }, // no XS on Printify
  "amalfi-crewneck-heritage-brown": { price: "price_1UkNU6Pc80AOEZ953uEOTFLo", sizes: APPAREL },
  "milano-hoodie-natural-raw": { price: "price_1UkNU9Pc80AOEZ95RGb2BQzD", sizes: APPAREL },
  "milano-hoodie-latte": { price: "price_1UkNUCPc80AOEZ95MhIeSHpD", sizes: APPAREL },
  "milano-hoodie-desert-dust": { price: "price_1UkNUGPc80AOEZ952PoSYagB", sizes: APPAREL },
  "milano-hoodie-heritage-brown": { price: "price_1UkNUJPc80AOEZ95pTta0iRf", sizes: APPAREL },
  "signature-tote-natural": { price: "price_1UlAnaPc80AOEZ95PoIOJiRS", sizes: null },
  "sorrento-tee-desert-dust": { price: "price_1UmnG1Pc80AOEZ95lr0zVuNT", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sorrento Tee 1390 kr, no XS on Printify
  "sorrento-tee-natural-raw": { price: "price_1UmnG7Pc80AOEZ95k7PzzWqo", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sorrento Tee 1390 kr, no XS on Printify
  "sorrento-tee-black": { price: "price_1UmnGBPc80AOEZ955WErOxWG", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sorrento Tee 1390 kr, no XS on Printify
  "bormio-cap-dark-brown": { price: "price_1UmnGFPc80AOEZ95u6TecLFU", sizes: null }, // Bormio Corduroy Cap 890 kr
  "taormina-boxy-tee-sand": { price: "price_1UmzYhPc80AOEZ953Qwq6m5M", sizes: ["S", "M", "L", "XL", "2XL"] }, // Taormina Boxy Tee 1290 kr
  "taormina-boxy-tee-black": { price: "price_1UmzYlPc80AOEZ952If5szVk", sizes: ["S", "M", "L", "XL", "2XL"] }, // Taormina Boxy Tee 1290 kr
  "varenna-long-sleeve-natural-raw": { price: "price_1UmzYpPc80AOEZ95fLTd6HUR", sizes: ["S", "M", "L", "XL", "2XL"] }, // Varenna Long Sleeve Tee 1590 kr
  "varenna-long-sleeve-navy": { price: "price_1UmzYvPc80AOEZ95KHHvgivP", sizes: ["S", "M", "L", "XL", "2XL"] }, // Varenna Long Sleeve Tee 1590 kr
  "varenna-long-sleeve-black": { price: "price_1UmzZ0Pc80AOEZ95aQsYGxK0", sizes: ["S", "M", "L", "XL", "2XL"] }, // Varenna Long Sleeve Tee 1590 kr
  "cervinia-hoodie-washed-black": { price: "price_1UmzZ4Pc80AOEZ95ll16XQTj", sizes: ["S", "M", "L", "XL", "2XL"] }, // Cervinia Hoodie 2290 kr
  "sestriere-sweatpant-black": { price: "price_1UmzZ8Pc80AOEZ95NyPpCuQc", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sestriere Sweatpant 1690 kr
  "sestriere-sweatpant-grey-melange": { price: "price_1UmzZEPc80AOEZ95WT5jTJiJ", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sestriere Sweatpant 1690 kr
  "sestriere-sweatpant-navy": { price: "price_1UmzZKPc80AOEZ95RDt1cNJn", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sestriere Sweatpant 1690 kr
  "asolo-quarter-zip-black": { price: "price_1UmzZPPc80AOEZ9525Ufbhye", sizes: ["M", "L", "XL"] }, // Asolo Quarter-Zip 1590 kr
  "asolo-quarter-zip-grey-melange": { price: "price_1UmzZVPc80AOEZ95EVrR5Vq7", sizes: ["S", "M", "L", "XL", "2XL"] }, // Asolo Quarter-Zip 1590 kr
  "stresa-cap-oyster": { price: "price_1UmzZaPc80AOEZ95pye9X8wO", sizes: null }, // Stresa Cap 790 kr
  "stresa-cap-black": { price: "price_1UmzZhPc80AOEZ95T664aReF", sizes: null }, // Stresa Cap 790 kr
  "ischia-bucket-hat-bone": { price: "price_1UmzZlPc80AOEZ95IqWvnSip", sizes: null }, // Ischia Bucket Hat 890 kr
  "ischia-bucket-hat-black": { price: "price_1UmzZtPc80AOEZ95G85Hrd0w", sizes: null }, // Ischia Bucket Hat 890 kr
  "ischia-bucket-hat-walnut": { price: "price_1UmzZyPc80AOEZ953ZORlHKk", sizes: null }, // Ischia Bucket Hat 890 kr
  "procida-crewneck-light-heather": { price: "price_1Un0hlPc80AOEZ954sKcSjHk", sizes: ["S", "M", "L", "XL", "2XL"] }, // Procida Crewneck 1690 kr
  "procida-crewneck-navy": { price: "price_1Un0hpPc80AOEZ955y6feriq", sizes: ["S", "M", "L", "XL", "2XL"] }, // Procida Crewneck 1690 kr
  "procida-crewneck-black": { price: "price_1Un0huPc80AOEZ95IzAztOKQ", sizes: ["S", "M", "L", "XL", "2XL"] }, // Procida Crewneck 1690 kr
  "lerici-cropped-tee-bone": { price: "price_1Un0hyPc80AOEZ954BZ7oJ0S", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Lerici Cropped Tee 1190 kr
  "lerici-cropped-tee-washed-black": { price: "price_1Un0i2Pc80AOEZ95gYBKEAB1", sizes: ["S", "M", "L", "XL", "2XL"] }, // Lerici Cropped Tee 1190 kr
  "camogli-rib-baby-tee-black": { price: "price_1Un0iIPc80AOEZ95ksq4S6kC", sizes: ["XS", "S", "M", "L", "XL"] }, // Camogli Rib Baby Tee 1090 kr
  "sirmione-zip-hoodie-washed-black": { price: "price_1Un0iMPc80AOEZ95FolP0XRG", sizes: ["L", "XL", "2XL"] }, // Sirmione Zip Hoodie 2190 kr
  "sirmione-zip-hoodie-washed-grey": { price: "price_1Un0iRPc80AOEZ95flKQwrw7", sizes: ["S", "M", "L", "XL", "2XL"] }, // Sirmione Zip Hoodie 2190 kr
  "tropea-sweatpant-ivory": { price: "price_1Un0iYPc80AOEZ95mRXtTU1F", sizes: ["S", "M", "L", "XL", "2XL"] }, // Tropea Sweatpant 1590 kr
  "tropea-sweatpant-espresso": { price: "price_1Un0icPc80AOEZ95ezn6B9ag", sizes: ["S", "M", "L", "XL", "2XL"] }, // Tropea Sweatpant 1590 kr
  "tropea-sweatpant-charcoal": { price: "price_1Un0iiPc80AOEZ958D1AwfAG", sizes: ["S", "M", "L", "XL", "2XL"] }, // Tropea Sweatpant 1590 kr
  "gaeta-tote-black": { price: "price_1Un0ioPc80AOEZ95ewLyAq9T", sizes: null }, // Gaeta Tote 990 kr
  "ostuni-tote-oyster": { price: "price_1UpSD8Pc80AOEZ95yEk6eE0c", sizes: null }, // Ostuni Tote 1090 kr
  "ostuni-tote-black": { price: "price_1UpSDBPc80AOEZ95HKaeShn2", sizes: null }, // Ostuni Tote 1090 kr
  "alba-hoodie-black": { price: "price_1UpSDEPc80AOEZ95ySymKqgr", sizes: ["S", "M", "L", "XL", "2XL"] }, // Alba Hoodie 1990 kr
  "alba-hoodie-heather-grey": { price: "price_1UpSDIPc80AOEZ9516UC1S8m", sizes: ["S", "M", "L", "XL", "2XL"] }, // Alba Hoodie 1990 kr
  "matera-hoodie-black": { price: "price_1UpSDOPc80AOEZ95pO5WZMRY", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Matera Hoodie 2190 kr
  "matera-hoodie-off-white": { price: "price_1UpSDRPc80AOEZ9531bNb7qu", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Matera Hoodie 2190 kr
  "lecce-shorts-charcoal": { price: "price_1UpVuzPc80AOEZ95aOc3MysR", sizes: ["S", "M", "L", "XL", "2XL"] }, // Lecce Shorts 1190 kr
  "lecce-shorts-ivory": { price: "price_1UpVv2Pc80AOEZ95WijBn4fm", sizes: ["S", "M", "L", "XL", "2XL"] }, // Lecce Shorts 1190 kr
  "orvieto-crewneck-black": { price: "price_1UpVv5Pc80AOEZ95QWQrFXTW", sizes: ["S", "M", "L", "XL", "2XL"] }, // Orvieto Crewneck 1890 kr
  "orvieto-crewneck-navy": { price: "price_1UpVv8Pc80AOEZ95nkYUhyRY", sizes: ["S", "M", "L", "XL", "2XL"] }, // Orvieto Crewneck 1890 kr
  "spoleto-beanie-black": { price: "price_1UpVvBPc80AOEZ95h9SulmQv", sizes: null }, // Spoleto Ribbed Beanie 790 kr
  "spoleto-beanie-navy": { price: "price_1UpVvEPc80AOEZ95tfIAI3Mz", sizes: null }, // Spoleto Ribbed Beanie 790 kr
  "pienza-tee-natural-raw": { price: "price_1UpkniPc80AOEZ9574EYj6px", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Pienza Scoop Neck Tee 1190 kr
  "pienza-tee-black": { price: "price_1UpknjPc80AOEZ95oCAuPd9a", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Pienza Scoop Neck Tee 1190 kr
  "fiesole-zip-hoodie-natural-raw": { price: "price_1UpknlPc80AOEZ95H63xHZ99", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Fiesole Zip Hoodie 2290 kr
  "fiesole-zip-hoodie-taupe": { price: "price_1UpknnPc80AOEZ95uR1Q3P0c", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Fiesole Zip Hoodie 2290 kr
  "rapallo-tee-black": { price: "price_1UpknoPc80AOEZ95RgnlLxjx", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Rapallo Heavyweight Tee 1490 kr
  "rapallo-tee-navy": { price: "price_1UpknqPc80AOEZ95vAFduRik", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Rapallo Heavyweight Tee 1490 kr
  "chiavari-tee-natural-raw": { price: "price_1UpojJPc80AOEZ951X06Z492", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Chiavari V-Neck Tee 1190 kr
  "chiavari-tee-navy": { price: "price_1UpojMPc80AOEZ95dhWBPrcz", sizes: ["XS", "S", "M", "L", "XL", "2XL"] }, // Chiavari V-Neck Tee 1190 kr
  "cortona-hoodie-navy": { price: "price_1UpojPPc80AOEZ95mm0yhCa3", sizes: ["S", "M", "L", "XL", "2XL"] }, // Cortona Relaxed Hoodie 2190 kr
  "cortona-hoodie-black": { price: "price_1UpojRPc80AOEZ95lqUtnMlK", sizes: ["S", "M", "L", "XL", "2XL"] }, // Cortona Relaxed Hoodie 2190 kr
  "gubbio-crewneck-desert-dust": { price: "price_1UpojWPc80AOEZ95n7LBh3Y5", sizes: ["S", "M", "L", "XL", "2XL"] }, // Gubbio Crewneck 1790 kr
  "gubbio-crewneck-navy": { price: "price_1UpojYPc80AOEZ95Smyhn84M", sizes: ["S", "M", "L", "XL", "2XL"] }, // Gubbio Crewneck 1790 kr
  "mantova-tee-natural-raw": { price: "price_1UpwZ5Pc80AOEZ95f38MMLHC", sizes: ["S", "M", "L", "XL", "2XL"] }, // Mantova Tee 1290 kr
  "mantova-tee-navy": { price: "price_1UpwZ7Pc80AOEZ95vB2kYnWy", sizes: ["S", "M", "L", "XL", "2XL"] }, // Mantova Tee 1290 kr
  "volterra-hoodie-desert-dust": { price: "price_1UpwZAPc80AOEZ95tLrNqtVK", sizes: ["S", "M", "L", "XL", "2XL"] }, // Volterra Hoodie 1990 kr
  "volterra-hoodie-navy": { price: "price_1UpwZCPc80AOEZ95QSpI7LlQ", sizes: ["S", "M", "L", "XL", "2XL"] }, // Volterra Hoodie 1990 kr
  "salo-ribbed-tee-navy": { price: "price_1UpwZFPc80AOEZ95cnYAlsug", sizes: ["M", "L", "XL", "2XL"] }, // Salò Ribbed Tee 1190 kr
  "salo-ribbed-tee-black": { price: "price_1UpwZHPc80AOEZ95SVuJiyeC", sizes: ["M", "L", "XL", "2XL"] }, // Salò Ribbed Tee 1190 kr
  "bergamo-hoodie-black": { price: "price_1UqFWuPc80AOEZ95NznSjsyX", sizes: ["S", "M", "L", "XL", "2XL"] }, // Bergamo Hoodie 2190 kr
  "bergamo-hoodie-navy": { price: "price_1UqFWwPc80AOEZ958DVqqXY8", sizes: ["S", "M", "L", "XL", "2XL"] }, // Bergamo Hoodie 2190 kr
  "treviso-boxy-tee-ivory": { price: "price_1UqFWzPc80AOEZ95HqYE0QAq", sizes: ["S", "M", "L", "XL", "2XL"] }, // Treviso Boxy Tee 1190 kr
  "treviso-boxy-tee-black": { price: "price_1UqFX2Pc80AOEZ95SMJHsVnd", sizes: ["S", "M", "L", "XL", "2XL"] }, // Treviso Boxy Tee 1190 kr
  "parma-long-sleeve-ivory": { price: "price_1UqFX5Pc80AOEZ95BI1wGu9K", sizes: ["S", "M", "L", "XL", "2XL"] }, // Parma Long Sleeve Tee 1590 kr
  "parma-long-sleeve-espresso": { price: "price_1UqFX8Pc80AOEZ95VvN0ZN69", sizes: ["S", "M", "L", "XL", "2XL"] }, // Parma Long Sleeve Tee 1590 kr
  "modena-mock-neck-tee-black": { price: "price_1UqU73Pc80AOEZ95qKCyF9gQ", sizes: ["S", "M", "L", "XL", "2XL"] }, // Modena Mock Neck Tee 1490 kr
  "modena-mock-neck-tee-bone": { price: "price_1UqU79Pc80AOEZ956DNLhMLX", sizes: ["S", "M", "L", "XL", "2XL"] }, // Modena Mock Neck Tee 1490 kr
  "urbino-henley-black": { price: "price_1UqU7EPc80AOEZ95eAnC7PiQ", sizes: ["S", "M", "L", "XL", "2XL"] }, // Urbino Henley 1290 kr
  "urbino-henley-heather-bone": { price: "price_1UqU7JPc80AOEZ95pG6LOO7D", sizes: ["S", "M", "L", "XL", "2XL"] }, // Urbino Henley 1290 kr
  "pavia-long-sleeve-pocket-tee-black": { price: "price_1UqU7PPc80AOEZ954DIVpIlf", sizes: ["S", "M", "L", "XL", "2XL"] }, // Pavia Long Sleeve Pocket Tee 1890 kr
  "pavia-long-sleeve-pocket-tee-bone": { price: "price_1UqU7TPc80AOEZ95Gk4x0zJ9", sizes: ["S", "M", "L", "XL", "2XL"] }, // Pavia Long Sleeve Pocket Tee 1890 kr
  "cremona-tote-black": { price: "price_1UqbVnPc80AOEZ95xneu4oCm", sizes: ["One size"] }, // Cremona Tote 1090 kr
  "cremona-tote-navy": { price: "price_1UqbVqPc80AOEZ95WFrnF2bG", sizes: ["One size"] }, // Cremona Tote 1090 kr
  "vicenza-crewneck-black": { price: "price_1UqbVtPc80AOEZ95ozBQY5xl", sizes: ["S", "M", "L", "XL", "2XL"] }, // Vicenza Crewneck 1890 kr
  "vicenza-crewneck-bone": { price: "price_1UqbVwPc80AOEZ95QpqCqfmW", sizes: ["S", "M", "L", "XL", "2XL"] }, // Vicenza Crewneck 1890 kr
  "trieste-raglan-tee-heather-charcoal": { price: "price_1UqbVzPc80AOEZ95Q9WaoOet", sizes: ["S", "M", "L", "XL", "2XL"] }, // Trieste Raglan Tee 1290 kr
  "trieste-raglan-tee-heather-bone": { price: "price_1UqbW2Pc80AOEZ95SQdRfLZe", sizes: ["S", "M", "L", "XL", "2XL"] }, // Trieste Raglan Tee 1290 kr
  "brescia-beanie-grey": { price: "price_1UqqF4Pc80AOEZ95nDXpjxJh", sizes: ["One size"] }, // Brescia Beanie 790 kr
  "brescia-beanie-black": { price: "price_1UqqF8Pc80AOEZ95yEcIEYlM", sizes: ["One size"] }, // Brescia Beanie 790 kr
  "rimini-crewneck-black": { price: "price_1UqqFBPc80AOEZ95kEQ90TZp", sizes: ["S", "M", "L", "XL", "2XL"] }, // Rimini Crewneck 1790 kr
  "rimini-crewneck-bone": { price: "price_1UqqFEPc80AOEZ953IsbIwOM", sizes: ["S", "M", "L", "XL", "2XL"] }, // Rimini Crewneck 1790 kr
  "aosta-hoodie-black": { price: "price_1UqqFHPc80AOEZ95m3iK8HZW", sizes: ["S", "M", "L", "XL", "2XL"] }, // Aosta Hoodie 1990 kr
  "aosta-hoodie-bone": { price: "price_1UqqFLPc80AOEZ95GxXB5J0m", sizes: ["S", "M", "L", "XL", "2XL"] }, // Aosta Hoodie 1990 kr
  "savona-cap-dark-grey": { price: "price_1Uqy1lPc80AOEZ95xoIGeLiC", sizes: ["One size"] }, // Savona Cap 790 kr
  "savona-cap-black": { price: "price_1Uqy1oPc80AOEZ9551GePtin", sizes: ["One size"] }, // Savona Cap 790 kr
  "arezzo-heavyweight-tee-black": { price: "price_1Uqy1sPc80AOEZ95FykTkKLF", sizes: ["S", "M", "L", "XL", "2XL"] }, // Arezzo Heavyweight Tee 1490 kr
  "arezzo-heavyweight-tee-bone": { price: "price_1Uqy1wPc80AOEZ95HPH2yfpu", sizes: ["S", "M", "L", "XL", "2XL"] }, // Arezzo Heavyweight Tee 1490 kr
  "pistoia-garment-dyed-tee-faded-black": { price: "price_1Uqy20Pc80AOEZ95LYQyV5xX", sizes: ["S", "M", "L", "XL", "2XL"] }, // Pistoia Garment-Dyed Tee 1290 kr
  "pistoia-garment-dyed-tee-faded-cream": { price: "price_1Uqy24Pc80AOEZ95bnDjGZVZ", sizes: ["S", "M", "L", "XL", "2XL"] }, // Pistoia Garment-Dyed Tee 1290 kr
  "viterbo-garment-dyed-cropped-tee-faded-black": { price: "price_1UrCuSPc80AOEZ953GG7xcEP", sizes: ["S", "M", "L", "XL", "2XL"] }, // Viterbo Garment-Dyed Cropped Tee 1290 kr
  "viterbo-garment-dyed-cropped-tee-faded-bone": { price: "price_1UrCuUPc80AOEZ950ITANtEk", sizes: ["S", "M", "L", "XL", "2XL"] }, // Viterbo Garment-Dyed Cropped Tee 1290 kr
  "tivoli-boxy-tee-black": { price: "price_1UrCuXPc80AOEZ95DRkLOasX", sizes: ["S", "M", "L", "XL", "2XL"] }, // Tivoli Boxy Tee 1090 kr
  "tivoli-boxy-tee-creme": { price: "price_1UrCuaPc80AOEZ95zT2Tr9vd", sizes: ["S", "M", "L", "XL", "2XL"] }, // Tivoli Boxy Tee 1090 kr
  "pesaro-zip-hoodie-black": { price: "price_1UrCufPc80AOEZ95n5mVXAzL", sizes: ["S", "M", "L", "XL", "2XL"] }, // Pesaro Zip Hoodie 2090 kr
  "pesaro-zip-hoodie-bone": { price: "price_1UrCuhPc80AOEZ9529XALDZI", sizes: ["S", "M", "L", "XL", "2XL"] }, // Pesaro Zip Hoodie 2090 kr
  "ferrara-polo-collar-crewneck-black": { price: "price_1UrKLCPc80AOEZ95ZONRqNY1", sizes: ["S", "M", "L", "XL", "2XL"] }, // Ferrara Polo Collar Crewneck 2190 kr
  "ferrara-polo-collar-crewneck-cacao": { price: "price_1UrKLGPc80AOEZ95J7t1TqIl", sizes: ["S", "M", "L", "XL", "2XL"] }, // Ferrara Polo Collar Crewneck 2190 kr
  "ravenna-fleece-sweatpant-black": { price: "price_1UrKLIPc80AOEZ95AyIj0pOU", sizes: ["S", "M", "L", "XL", "2XL"] }, // Ravenna Fleece Sweatpant 1690 kr
  "ravenna-fleece-sweatpant-bone": { price: "price_1UrKLLPc80AOEZ957nu9a0WY", sizes: ["S", "M", "L", "XL", "2XL"] }, // Ravenna Fleece Sweatpant 1690 kr
  "sanremo-corduroy-cap-black": { price: "price_1UrKLOPc80AOEZ95PAPHvdo9", sizes: ["One size"] }, // Sanremo Corduroy Cap 890 kr
  "sanremo-corduroy-cap-khaki": { price: "price_1UrKLRPc80AOEZ95rr00c8Qv", sizes: ["One size"] }, // Sanremo Corduroy Cap 890 kr
  "padova-chore-jacket-black": { price: "price_1UrZKzPc80AOEZ95hf9kg01p", sizes: ["S", "M", "L", "XL", "2XL"] }, // Padova Chore Jacket 2890 kr
  "padova-chore-jacket-army": { price: "price_1UrZL2Pc80AOEZ956oJYxinB", sizes: ["S", "M", "L", "XL", "2XL"] }, // Padova Chore Jacket 2890 kr
  "siracusa-organic-rib-tank-black": { price: "price_1UrZL5Pc80AOEZ95pzFHAbzt", sizes: ["XS", "S", "M", "L", "XL"] }, // Siracusa Organic Rib Tank 990 kr
  "siracusa-organic-rib-tank-bone": { price: "price_1UrZL7Pc80AOEZ95iF24HrXM", sizes: ["XS", "S", "M", "L", "XL"] }, // Siracusa Organic Rib Tank 990 kr
  "bologna-organic-jogger-latte": { price: "price_1UrZLAPc80AOEZ95d2yias8l", sizes: ["S", "M", "L", "XL", "2XL"] }, // Bologna Organic Jogger 1790 kr
  "bologna-organic-jogger-natural-raw": { price: "price_1UrZLDPc80AOEZ95w3wl6QtM", sizes: ["S", "M", "L", "XL", "2XL"] }, // Bologna Organic Jogger 1790 kr
  "perugia-straight-trouser-black": { price: "price_1UrglwPc80AOEZ95MAgsSLWw", sizes: ["28", "30", "32", "34", "36", "38"] }, // Perugia Straight Trouser 2190 kr
  "perugia-straight-trouser-army": { price: "price_1UrglxPc80AOEZ95C44msyqG", sizes: ["30", "32", "34", "36"] }, // Perugia Straight Trouser 2190 kr
  "merano-knit-cardigan-black": { price: "price_1UrglzPc80AOEZ95ylOVSWkX", sizes: ["XS", "S", "M", "L", "XL"] }, // Merano Knit Cardigan 2290 kr
  "merano-knit-cardigan-birch": { price: "price_1Urgm0Pc80AOEZ95lyVLe13U", sizes: ["XS", "S", "M", "L", "XL"] }, // Merano Knit Cardigan 2290 kr
  "livorno-pique-polo-black": { price: "price_1Urgm2Pc80AOEZ95Ms5GoG3X", sizes: ["S", "M", "L", "XL", "2XL"] }, // Livorno Pique Polo 1490 kr
  "livorno-pique-polo-white": { price: "price_1Urgm3Pc80AOEZ95PebND9dq", sizes: ["S", "M", "L", "XL", "2XL"] }, // Livorno Pique Polo 1490 kr
};

// Retired slugs (older bags and links) resolve to the current slug.
const RETIRED_SLUGS = Object.fromEntries([
  ["mono" + "gram" + "-cap", "cortina-beanie"],
  ["mono" + "gram" + "-zip-jacket-desert-dust", "verona-zip-jacket-desert-dust"],
  ["mono" + "gram" + "-quarter-zip-desert-dust", "como-quarter-zip-desert-dust"],
  ["mono" + "gram" + "-crewneck-natural-raw", "amalfi-crewneck-natural-raw"],
  ["mono" + "gram" + "-hoodie-natural-raw", "milano-hoodie-natural-raw"],
  ["mono" + "gram" + "-crewneck-latte", "amalfi-crewneck-latte"],
  ["mono" + "gram" + "-hoodie-latte", "milano-hoodie-latte"],
  ["mono" + "gram" + "-crewneck-desert-dust", "amalfi-crewneck-desert-dust"],
  ["mono" + "gram" + "-hoodie-desert-dust", "milano-hoodie-desert-dust"],
  ["mono" + "gram" + "-crewneck-heritage-brown", "amalfi-crewneck-heritage-brown"],
  ["mono" + "gram" + "-hoodie-heritage-brown", "milano-hoodie-heritage-brown"],
]);
const canonicalSlug = (s) => RETIRED_SLUGS[s] || s;
const COUNTRIES = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" ");
const INTEGRATION_ID = "ettore_embedded_qkvmzrta";

const corsFor = (origin) => ({
  "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin",
});
const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsFor(null), "Content-Type": "application/json" } });

function form(obj, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? prefix + "[" + k + "]" : k;
    if (v === undefined || v === null) continue;
    if (typeof v === "object") form(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

// Runs on Cloudflare Workers (checkout-worker/, env set per request by setEnv) and, as the fallback, on Netlify (process.env).
let WORKER_ENV = null;
export const setEnv = (e) => { WORKER_ENV = e; };
const env = () => WORKER_ENV || (globalThis.process && process.env) || {};
// On Workers, sibling workers are reached through service bindings (FULFIL, MAIL): a workers.dev fetch between them is not allowed.
const viaService = (binding, url, init) => { const b = env()[binding]; return b && typeof b.fetch === "function" ? b.fetch(url, init) : fetch(url, init); };
// Sold-out sizes come live from ettore-fulfil (Printify variant availability). If it cannot be reached, use the
// stock sync's data in the live products.json, then this instance's most recent successful result.
const STOCK_API = "https://ettore-fulfil.velvetfasion.workers.dev/availability";
const STOCK_PRODUCTS_URL = "https://ettorehouse.com/products.json";
// Most recent successful stock result (live or products.json) for this function instance.
let lastSuccessfulStock = null;
let stockUnverifiedAlerted = false;
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
async function fetchStockLayer(load, parse, timeoutMs) {
  const ctl = new AbortController();
  let t;
  const timeout = new Promise((_, reject) => {
    t = setTimeout(() => { ctl.abort(); reject(new Error("stock_timeout")); }, timeoutMs);
  });
  try {
    return await Promise.race([
      (async () => {
        const r = await load({ signal: ctl.signal });
        if (!r || !r.ok) return null;
        return parse(await r.json());
      })(),
      timeout,
    ]);
  } catch { return null; } finally { clearTimeout(t); }
}
async function soldOutNow(items = []) {
  const live = await fetchStockLayer(
    (init) => viaService("FULFIL", STOCK_API, init),
    (d) => d && isObject(d.products) ? d.products : null,
    2500,
  );
  if (live) {
    lastSuccessfulStock = live;
    stockUnverifiedAlerted = false;
    return live;
  }
  const site = await fetchStockLayer(
    (init) => fetch(STOCK_PRODUCTS_URL, init),
    (d) => {
      if (!d || !Array.isArray(d.products) || !d.products.length) return null;
      const entries = [];
      for (const p of d.products) {
        if (!p || typeof p.slug !== "string") return null;
        const sizes = p.sold_out_sizes ?? [];
        if (!Array.isArray(sizes) || !sizes.every((s) => typeof s === "string")) return null;
        entries.push([canonicalSlug(p.slug), sizes]);
      }
      return Object.fromEntries(entries);
    },
    2000,
  );
  if (site) {
    lastSuccessfulStock = site;
    stockUnverifiedAlerted = false;
    return site;
  }
  if (lastSuccessfulStock) return lastSuccessfulStock;
  // Don't block all sales if no stock source is available. Send one alert per outage on this instance.
  if (!stockUnverifiedAlerted) {
    stockUnverifiedAlerted = true;
    try {
      await alertOwner("checkout stock could not be verified", {
        Reason: "Live stock and products.json were unavailable, and this function instance has no cached stock result.",
        Action: "Checkout was allowed without verifying stock.",
        Bag: JSON.stringify(items),
      });
    } catch (e) { console.error("alert failed", e?.message); }
  }
  return {};
}
// Server failures email the owner through ettore-mail ("ETTORE ORDER FAILURE: ..."). ALERT_TOKEN is a Netlify env secret.
const ALERT_API = "https://ettore-mail.velvetfasion.workers.dev/api/alert";
async function alertOwner(subject, fields) {
  console.error("[ALERT] " + subject, JSON.stringify(fields));
  const tok = env().ALERT_TOKEN;
  if (!tok) return;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 4000);
  try {
    await viaService("MAIL", ALERT_API, { method: "POST", headers: { authorization: "Bearer " + tok, "content-type": "application/json" }, body: JSON.stringify({ subject, order: true, fields }), signal: ctl.signal });
  } catch (e) { console.error("alert failed", e.message); } finally { clearTimeout(t); }
}
async function stripe(method, path, params) {
  const key = env().STRIPE_SECRET_KEY_ETTORE_LIVE;
  if (!key) throw Object.assign(new Error("not_configured"), { status: 503 });
  const res = await fetch("https://api.stripe.com" + path + (method === "GET" && params ? "?" + form(params) : ""), {
    method,
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/x-www-form-urlencoded",
      "Stripe-Version": "2026-11-18.endive",
    },
    body: method === "POST" ? form(params) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw Object.assign(new Error(data?.error?.message || "stripe_error"), { status: 502, stripeStatus: res.status });
  return data;
}

// Validates a bag from the browser: known slugs, allowed sizes, whole quantities. Same slug+size lines merge.
export function cleanItems(raw) {
  if (!Array.isArray(raw) || !raw.length) return { error: "empty_bag" };
  const merged = new Map();
  for (const x of raw) {
    const slug = canonicalSlug(String(x?.slug || ""));
    const item = CATALOG[slug];
    if (!item) return { error: "unknown_product" };
    let size = "One size";
    if (item.sizes) {
      if (!item.sizes.includes(x.size)) return { error: "invalid_size" };
      size = x.size;
    }
    const qty = Number(x.qty ?? x.quantity ?? 1);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return { error: "invalid_quantity" };
    const k = slug + "|" + size;
    const prev = merged.get(k);
    merged.set(k, { slug, size, qty: Math.min(MAX_QTY, (prev ? prev.qty : 0) + qty) });
  }
  const items = [...merged.values()];
  if (items.length > MAX_LINES) return { error: "bag_too_large" };
  const meta = JSON.stringify(items);
  if (meta.length > 500) return { error: "bag_too_large" };
  return { items, meta };
}

export function lineItems(items) {
  const out = {};
  items.forEach((it, i) => {
    const c = CATALOG[it.slug];
    out[i] = c.price
      ? { price: c.price, quantity: it.qty }
      : { price_data: { currency: "sek", unit_amount: c.sek * 100, product_data: { name: c.name } }, quantity: it.qty };
  });
  return out;
}

// Optional email typed in the bag: it only prefills Stripe Checkout (customer_email). It is never logged, alerted or put in metadata.
const cleanEmail = (v) => { const e = String(v || "").trim().toLowerCase(); return e.length <= 254 && /^[^\s@,;<>"'()]+@[^\s@,;<>"'()]+\.[a-z]{2,}$/.test(e) ? e : null; };
const cleanCode = (c) => String(c || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 40);
// Looks up an active promotion code and its coupon. Returns null when the code does not exist or is inactive.
async function findPromo(code) {
  if (!code) return null;
  const list = await stripe("GET", "/v1/promotion_codes", { code, active: "true", limit: 1 });
  const pc = list?.data?.[0];
  if (!pc) return null;
  let coupon = pc.coupon || pc.promotion?.coupon || null;
  if (typeof coupon === "string") coupon = await stripe("GET", "/v1/coupons/" + coupon);
  if (!coupon || coupon.valid === false) return null;
  return {
    id: pc.id,
    code: pc.code,
    percent_off: coupon.percent_off || null,
    amount_off: coupon.amount_off && String(coupon.currency).toLowerCase() === "sek" ? coupon.amount_off / 100 : null,
    minimum: pc.restrictions?.minimum_amount ? pc.restrictions.minimum_amount / 100 : null,
    first_order: pc.restrictions?.first_time_transaction === true,
  };
}

// The CORS origin is set per request on the way out, so concurrent requests never share state.
export default async (req) => {
  const res = await handle(req);
  const o = req.headers.get("origin");
  if (o && ORIGINS.includes(o)) res.headers.set("Access-Control-Allow-Origin", o);
  return res;
};

async function handle(req) {
  const origin = req.headers.get("origin");
  let bagForAlert = null;
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsFor(origin) });
  if (origin && !ORIGINS.includes(origin)) return json(403, { error: "origin_not_allowed" });
  try {
    if (req.method === "GET") {
      const q = new URL(req.url).searchParams;
      if (q.has("health")) {
        // multi + promo tell the site this backend takes a whole bag and discount codes.
        return json(200, { ready: Boolean(env().STRIPE_SECRET_KEY_ETTORE_LIVE), multi: true, promo: true });
      }
      if (q.has("promo")) {
        const code = cleanCode(q.get("promo"));
        const p = code ? await findPromo(code) : null;
        if (!p) return json(200, { valid: false });
        const { id, ...pub } = p;
        return json(200, { valid: true, ...pub });
      }
      // Session status for the thanks page: status, email, and the amount and currency (for the purchase event).
      const id = q.get("session_id") || "";
      if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(id)) return json(400, { error: "bad_session" });
      let s;
      try { s = await stripe("GET", "/v1/checkout/sessions/" + id); }
      catch (e) { if (e.stripeStatus === 404) return json(404, { error: "unknown_session" }); throw e; } // a wrong or old id is not a server failure
      return json(200, { status: s.status, payment_status: s.payment_status, email: s.customer_details?.email || null, amount: Number.isFinite(s.amount_total) ? s.amount_total : null, currency: s.currency || null });
    }
    if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
    if (!ORIGINS.includes(origin)) return json(403, { error: "origin_not_allowed" });
    let body = {};
    try { body = await req.json(); } catch { return json(400, { error: "bad_json" }); }
    // Bag: { items: [{slug, size, qty}], promo? }. Single piece (older pages): { slug, size }.
    const raw = Array.isArray(body.items) ? body.items : [{ slug: body.slug, size: body.size, qty: 1 }];
    const bag = cleanItems(raw);
    if (bag.error) return json(400, { error: bag.error });
    bagForAlert = bag.meta;
    const sold = await soldOutNow(bag.items);
    const gone = bag.items.find((it) => (sold[it.slug] || []).includes(it.size));
    if (gone) return json(409, { error: "sold_out", slug: gone.slug, size: gone.size });
    const items = bag.items;
    const single = items.length === 1 && items[0].qty === 1;
    const meta = single ? { slug: items[0].slug, size: items[0].size, items: bag.meta } : { items: bag.meta };
    // Opaque reference of a consenting List signup (kept by the site in the visitor's own browser). It only lets the
    // abandoned-checkout reminder find that signup if this session expires unpaid. It never carries an address.
    const lref = /^[a-f0-9]{32}$/.test(String(body.lref || "")) ? String(body.lref) : null;
    const email = cleanEmail(body.email);
    // Campaign tags sent by the site (kept by the visitor's tab in sessionStorage): only the five utm_* values, each
    // reduced to letters, digits, dot, underscore and hyphen, max 80 characters. Anything else is dropped.
    const campaign = {};
    if (body.utm && typeof body.utm === "object" && !Array.isArray(body.utm)) {
      for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
        const v = typeof body.utm[k] === "string" ? body.utm[k].trim().replace(/[^A-Za-z0-9._-]/g, "").slice(0, 80) : "";
        if (v) campaign[k] = v;
      }
      if (campaign.utm_campaign) campaign.campaign = campaign.utm_campaign;
    }
    const params = {
      ui_mode: "embedded_page",
      mode: "payment",
      integration_identifier: INTEGRATION_ID,
      line_items: lineItems(items),
      shipping_address_collection: { allowed_countries: Object.fromEntries(COUNTRIES.map((c, i) => [i, c])) },
      shipping_options: { 0: { shipping_rate_data: {
        type: "fixed_amount", display_name: "Complimentary shipping",
        fixed_amount: { amount: 0, currency: "sek" },
      } } },
      phone_number_collection: { enabled: true },
      billing_address_collection: "auto",
      // Checkout sessions expire after 2 hours (Stripe allows 30 minutes to 24 hours; default 24 hours), so the
      // checkout.session.expired webhook, and the abandoned-checkout email, come sooner.
      expires_at: Math.floor(Date.now() / 1000) + 2 * 60 * 60,
      metadata: { ...meta, ...(lref ? { lref } : {}), ...campaign },
      // On expiry Stripe adds a recovery link that reopens a copy of this bag (promotion codes allowed). The reminder email
      // (ettore-mail, checkout.session.expired) uses it, and only for a consenting List signup.
      after_expiration: { recovery: { enabled: true, allow_promotion_codes: true } },
      payment_intent_data: { metadata: { ...meta, ...campaign }, description: single ? items[0].slug + " / " + items[0].size : "ETTORE bag: " + items.map((i) => i.qty + "x " + i.slug + " / " + i.size).join(", ").slice(0, 900) },
      return_url: siteFor(origin) + "?session_id={CHECKOUT_SESSION_ID}#/thanks",
    };
    if (email) params.customer_email = email;
    // A code applied in the bag is checked again here; otherwise Checkout shows its own code field.
    const promo = body.promo ? await findPromo(cleanCode(body.promo)) : null;
    // A first-order-only code cannot be pre-applied (Stripe needs to know the customer), so it is never put in discounts:
    // the customer enters it in Stripe Checkout, and the bag shows the full total until then.
    if (promo && !promo.first_order) params.discounts = { 0: { promotion_code: promo.id } };
    else params.allow_promotion_codes = true;
    let session;
    try {
      session = await stripe("POST", "/v1/checkout/sessions", params);
    } catch (e) {
      // Stripe can refuse a pre-applied code (for example a first-order-only code, with no customer yet). Checkout must never fail
      // because of a code: retry without the discount and let the customer enter it in Stripe Checkout (allow_promotion_codes).
      if (!params.discounts) throw e;
      delete params.discounts;
      params.allow_promotion_codes = true;
      session = await stripe("POST", "/v1/checkout/sessions", params);
    }
    return json(200, { clientSecret: session.client_secret });
  } catch (e) {
    const status = e.status || 500;
    if (status >= 500) {
      await alertOwner("checkout function failed: " + String(e.message || e).slice(0, 80), {
        Request: req.method + " " + new URL(req.url).search.replace(/session_id=[^&]+/, "session_id=…"), Origin: origin || "", Error: String(e.message || e), Bag: bagForAlert || "", Stack: String(e.stack || "").slice(0, 1500),
      });
    }
    return json(status, { error: e.message === "not_configured" ? "not_configured" : "checkout_unavailable" });
  }
};

export const config = { path: "/api/checkout" };
