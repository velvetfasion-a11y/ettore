// Journal articles for ETTORE. Plain text with two link tokens:
//   {{p:<product-slug>|link text}}  -> product page      {{c:<path>|link text}} -> any site path (relative to the site root)
// Every image listed here already exists in the repo; nothing is generated. Built into static pages by scripts/build-seo.mjs.
export const PUBLISHED = "2026-12-11";

export const ARTICLES = [
  {
    slug: "how-to-style-a-monogram-sweatshirt",
    seoTitle: "How to Style a Monogram Sweatshirt",
    title: "How to style a monogram sweatshirt",
    desc: "How to style a monogram sweatshirt: five quiet ways to wear a crewneck or hoodie, from tonal sweatpants to tailored trousers and a zip jacket.",
    lede: "A sweatshirt with one small monogram on the chest is the easiest piece to wear well, and the easiest to wear badly. These are the rules we use, and five outfits that follow them.",
    hero: { src: "assets/editorial/worn-women-amalfi-crewneck.jpg", w: 1049, h: 1312, alt: "Woman wearing the ETTORE Amalfi Crewneck with a black hat and leather jacket" },
    products: ["monogram-crewneck-latte", "monogram-crewneck-natural-raw", "monogram-hoodie-latte", "monogram-hoodie-desert-dust", "signature-sweatpants-latte", "monogram-zip-jacket-desert-dust"],
    related: ["quiet-luxury-essentials-for-men", "how-to-wear-neutral-colours"],
    sections: [
      { h: "Start with the fabric and the fit", p: [
        "A sweatshirt looks expensive when it holds its shape. The {{p:monogram-crewneck-latte|Amalfi Crewneck}} and the {{p:monogram-hoodie-latte|Milano Hoodie}} are cut from brushed organic cotton at 350 g/m², a weight that drapes instead of clinging, with ribbed cuffs and hem that keep the line clean at the wrist and waist. Both have a relaxed medium fit: roomy through the body, never shapeless.",
        "Every piece lists its measurements in centimetres under Size & fit. Lay a sweatshirt you already like flat, measure it, and compare. If you are between two sizes, choose the one that lets the shoulder seam sit at the edge of your shoulder."
      ] },
      { h: "One monogram is enough", p: [
        "The ETTORE monogram is small and sits on the left chest. Let it be the only statement. Keep the rest of the outfit plain, in colours that sit close to the sweatshirt, and the monogram reads as a signature instead of a slogan."
      ] },
      { h: "Five ways to wear it", list: [
        "Tonal and relaxed. Pair the latte crewneck with {{p:signature-sweatpants-latte|Capri Sweatpants in Latte}}, same colour, same family. It looks considered because nothing competes.",
        "Light on dark. Wear {{p:monogram-crewneck-natural-raw|the Amalfi Crewneck in Natural Raw}} with dark, straight trousers and clean leather trainers. The pale top does the work.",
        "Under a jacket. A crewneck under {{p:monogram-zip-jacket-desert-dust|the Verona Zip Jacket}} gives you a soft, structured layer for a cold morning, with the monogram just visible at the zip.",
        "Under an overcoat. A hoodie works with a long wool coat if you keep the hood flat and the colours tonal. Choose {{p:monogram-hoodie-desert-dust|Desert Dust}} under camel or stone.",
        "Off duty. A hoodie, sweatpants and a beanie in one tonal family. Add {{p:monogram-cap|the Cortina Beanie}} and you have a complete outfit with no effort."
      ] },
      { h: "Choose the colour first", p: [
        "The collection is built on four quiet tones: natural raw, latte, desert dust and heritage brown. If you wear mostly black, navy or grey, start with natural raw or desert dust: they lift a dark wardrobe without clashing. If you already wear warm neutrals, latte and heritage brown go deeper and richer. Our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}} goes through the combinations."
      ] },
      { h: "Finishing touches", p: [
        "Keep accessories matte and simple: a plain watch, a canvas bag such as {{p:signature-tote-natural|the Firenze Tote}}, a beanie in winter. Skip anything with another logo. And look after the piece: a sweatshirt washed gently keeps its shape for years, as we explain in {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|how to care for knitwear and sweatshirts}}."
      ] }
    ]
  },
  {
    slug: "quiet-luxury-essentials-for-men",
    seoTitle: "Quiet Luxury Essentials for Men",
    title: "Quiet luxury essentials for men: a capsule of six",
    desc: "Quiet luxury for men, made simple: six essentials in a quiet palette, from a zip jacket and quarter-zip to a tee, sweatpants and a beanie.",
    lede: "Quiet luxury is not a label on the outside. It is fabric, cut and colour, chosen so carefully that nobody needs to be told. Here is a capsule of six pieces that work together.",
    hero: { src: "assets/looks/look03-desert-dust.jpg", w: 1122, h: 1402, alt: "A man wearing the ETTORE Verona Zip Jacket in desert dust over the Positano Tee in natural raw, with the Capri Sweatpant in ivory" },
    products: ["monogram-zip-jacket-desert-dust", "monogram-quarter-zip-desert-dust", "wordmark-tee-natural-raw", "signature-sweatpants-latte", "monogram-hoodie-heritage-brown", "monogram-cap"],
    related: ["how-to-wear-neutral-colours", "how-to-style-a-monogram-sweatshirt"],
    sections: [
      { h: "What quiet luxury actually means", p: [
        "Quiet luxury is dressing in a way that rewards a second look. The signs are consistent: a restrained palette, natural fibres, clean construction, and branding so small it is easy to miss. If you can read the logo from across the street, it is not quiet.",
        "For men the easiest way in is a short capsule, six pieces that all go with each other, so that any combination you pull from the wardrobe works."
      ] },
      { h: "The capsule", list: [
        "A structured layer: {{p:monogram-zip-jacket-desert-dust|the Verona Zip Jacket in Desert Dust}}. A stand collar, a full-length metal zip and welt pockets in brushed organic cotton and recycled polyester. It replaces a blazer on most days.",
        "A smart knit-style top: {{p:monogram-quarter-zip-desert-dust|the Como Quarter-Zip}}. The mock neck and quarter zip sit well on their own or under the jacket.",
        "A plain tee: {{p:wordmark-tee-natural-raw|the Positano Tee in Natural Raw}}, 215 g/m² organic cotton in a relaxed fit, with the wordmark small on the chest.",
        "A heavyweight sweatshirt: {{p:monogram-hoodie-heritage-brown|the Milano Hoodie in Heritage Brown}}, the darkest tone in the set, for evenings and travel.",
        "Trousers you can live in: {{p:signature-sweatpants-latte|the Capri Sweatpant in Latte}}, brushed organic cotton with a drawcord waist and ribbed cuffs. Worn with the jacket they look intentional, not athletic.",
        "A finishing piece: {{p:monogram-cap|the Cortina Beanie}} in ivory rib knit for the cold months."
      ] },
      { h: "How the pieces work together", p: [
        "Everything sits in one family of warm neutrals, so the layers never fight. The tee under the quarter-zip under the jacket gives you three weights of the same colour story. Add the brown hoodie as the dark anchor and the latte sweatpants as the bridge between them.",
        "Keep shoes clean and plain: white leather trainers or dark suede. Keep the watch simple. Let texture, not pattern, add interest."
      ] },
      { h: "Three outfits from six pieces", list: [
        "Weekday: tee, quarter-zip, sweatpants, trainers.",
        "Weekend: hoodie, sweatpants, beanie.",
        "Evening: tee, zip jacket, dark trousers of your own, clean leather shoes."
      ] },
      { h: "Where to start", p: [
        "If you are buying one piece, buy the jacket: it lifts everything else you own. Browse the full range for men in {{c:collection/men/|the men’s collection}}, and if your wardrobe leans on a different palette, read {{c:journal/how-to-wear-neutral-colours/|how to wear neutral colours}} first."
      ] }
    ]
  },
  {
    slug: "quiet-luxury-essentials-for-women",
    seoTitle: "Quiet Luxury Essentials for Women",
    title: "Quiet luxury essentials for women: building a capsule in ivory and cocoa",
    desc: "A quiet luxury capsule for women: an ivory polo, quarter-zip, sweatpants, beanie and tote, and how to wear them together, day to evening.",
    lede: "A capsule wardrobe in soft ivory and deep cocoa: the pieces to buy once, wear often, and combine without thinking.",
    hero: { src: "assets/products/portofino-polo-ivory-front.jpg", w: 1200, h: 1500, alt: "ETTORE Portofino Polo in ivory, front view" },
    products: ["sculpt-shoulder", "curve-quarter-zip", "pleat-trouser", "monogram-cap", "monogram-crewneck-natural-raw", "signature-tote-natural"],
    related: ["how-to-wear-neutral-colours", "an-amalfi-and-portofino-summer-wardrobe"],
    sections: [
      { h: "Less, in better fabric", p: [
        "The women who dress best in quiet luxury own fewer things and wear each one more. The rule is simple: fabric first, cut second, colour third, branding last. Ivory and cocoa are the two tones that make the rest easy, one soft and light, the other deep and grounded."
      ] },
      { h: "The pieces", list: [
        "The ivory polo: {{p:sculpt-shoulder|the Portofino Polo}} in 100% organic cotton piqué, 240 g/m², with a soft ribbed collar, a two-button placket, side slits and the ETTORE monogram on the chest. Wear it alone, or under a jacket.",
        "The cocoa layer: {{p:curve-quarter-zip|the Bellagio Quarter-Zip}} in a midweight cotton-blend fleece with a gold-tone zip and a ribbed collar, cuff and hem. It is the piece that makes ivory look richer.",
        "The easy trouser: {{p:pleat-trouser|the Capri Sweatpant in Ivory}}, brushed organic cotton at 350 g/m² with a drawcord waist, side pockets and a back welt pocket. Cut to look as good with a blazer as with trainers.",
        "The crewneck: {{p:monogram-crewneck-natural-raw|the Amalfi Crewneck in Natural Raw}} with a small gold monogram on the left chest. The softest everyday top in the set.",
        "The details: {{p:monogram-cap|the Cortina Beanie}} for cold days and {{p:signature-tote-natural|the Firenze Tote}} in natural organic cotton canvas for everything else."
      ] },
      { h: "Day to evening", p: [
        "For the day, wear the ivory polo with the ivory sweatpants, tone on tone, and add the beanie. For the evening, swap the polo for the cocoa quarter-zip, keep the ivory below, and add gold jewellery that echoes the zip. Nothing needs changing but the top.",
        "Tone on tone is the whole trick. Matching an ivory top with ivory trousers looks deliberate and expensive; the difference between the two comes from texture, a fine piqué against a brushed cotton, rather than from colour."
      ] },
      { h: "Care, so it lasts", p: [
        "Pale colours show wear first, so wash them gently, inside out, with similar colours. Our {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|care guide}} covers the details. For the full range, see {{c:collection/women/|the women’s collection}}."
      ] }
    ]
  },
  {
    slug: "how-to-care-for-knitwear-and-sweatshirts",
    seoTitle: "How to Care for Knitwear and Sweatshirts",
    title: "How to care for knitwear, sweatshirts and hoodies",
    desc: "How to care for knitwear, sweatshirts and hoodies: washing, drying, storing and de-pilling, so brushed cotton and rib knit keep their shape.",
    lede: "Good fabric lasts for years if it is washed gently and stored properly. This guide covers brushed cotton sweatshirts and hoodies, and rib-knit beanies.",
    hero: { src: "assets/products/amalfi-crewneck-natural-raw-detail.jpg", w: 1200, h: 1500, alt: "Close-up of the ribbed neckline and gold monogram on the ETTORE Amalfi Crewneck in natural raw" },
    products: ["monogram-crewneck-natural-raw", "monogram-hoodie-natural-raw", "monogram-cap", "monogram-hoodie-latte"],
    related: ["how-to-style-a-monogram-sweatshirt", "quiet-luxury-essentials-for-women"],
    sections: [
      { h: "Always start with the label", p: [
        "Every ETTORE piece has a care label inside the garment. It is the final word for that fabric, so follow it first. What follows is the general good practice that keeps cotton fleece and knitwear looking new."
      ] },
      { h: "Washing sweatshirts and hoodies", list: [
        "Wash similar colours together, and turn the garment inside out. This protects the surface and the monogram.",
        "Use a cool, gentle cycle and a mild detergent. Heat and rough cycles are what make brushed cotton lose its soft face.",
        "Skip fabric softener. It coats the fibres and can leave brushed cotton looking flat.",
        "Zip up zips and untie drawcords first, so they do not snag the fabric."
      ] },
      { h: "Drying", p: [
        "Air drying is kinder than the tumble dryer. Hang a sweatshirt by the shoulders on a broad hanger, or lay it flat; reshape the ribbed cuffs and hem while it is damp. Keep it out of direct sun, which fades colour, especially the soft tones in our collection. If the label allows tumble drying, use a low setting and take the garment out slightly damp."
      ] },
      { h: "Ironing", p: [
        "Brushed cotton rarely needs ironing. If you must, iron on the reverse and do not iron directly on the monogram."
      ] },
      { h: "Looking after knitwear and the beanie", list: [
        "Wash rib-knit pieces such as {{p:monogram-cap|the Cortina Beanie}} by hand in cool water, or on the most delicate cycle if the label allows.",
        "Never wring a knit. Press the water out in a towel and dry flat, reshaping the ribbing with your hands.",
        "Fold knitwear rather than hanging it, as hanging stretches the shoulders and the cuff."
      ] },
      { h: "Pilling", p: [
        "All soft fabrics pill a little where they rub, under the arms or where a bag strap sits. Remove pills gently with a fabric comb or a battery shaver, never by pulling. Washing inside out reduces the problem from the start."
      ] },
      { h: "Storing", p: [
        "Store folded in a drawer or on a shelf, clean and fully dry. Add a cedar block if you like. Avoid plastic covers, which trap moisture."
      ] },
      { h: "One thing before you wash a new piece", p: [
        "You have 14 days from receiving your order to change your mind, and a returned piece must be unworn and unwashed. If you are unsure about the size, try it on indoors first and wash it only once you are sure it is the right one. Details are on the {{c:legal/returns/|returns page}}. Then explore the pieces: {{p:monogram-crewneck-natural-raw|the Amalfi Crewneck}} and {{p:monogram-hoodie-natural-raw|the Milano Hoodie}}."
      ] }
    ]
  },
  {
    slug: "an-amalfi-and-portofino-summer-wardrobe",
    seoTitle: "Amalfi and Portofino Summer Wardrobe",
    title: "An Amalfi and Portofino summer wardrobe: a Riviera capsule in seven pieces",
    desc: "Pack a Riviera summer capsule in seven pieces, inspired by Amalfi and Portofino: tees, a polo, an evening layer and a tote, all in sand and ivory.",
    lede: "The Italian Riviera has a way of dressing that is easy to copy: soft colours, natural cotton, nothing stiff. Here is how to build a summer capsule around it, small enough for a carry-on.",
    hero: { src: "assets/editorial/worn-men-positano-tee.jpg", w: 1086, h: 1357, alt: "Man wearing the ETTORE Positano Tee in latte, in sunlight" },
    products: ["wordmark-tee-latte", "wordmark-tee-natural-raw", "sculpt-shoulder", "pleat-trouser", "monogram-crewneck-latte", "signature-tote-natural"],
    related: ["quiet-luxury-essentials-for-women", "how-to-wear-neutral-colours"],
    sections: [
      { h: "The Riviera palette", p: [
        "Walk along the harbour at Portofino or the stairs of Positano and the palette repeats: sand, cream, stone, a little warm brown. It looks right in strong sun, it hides a day of travel, and everything matches everything. It is also the palette our collection is built on."
      ] },
      { h: "The seven pieces", list: [
        "Two tees: {{p:wordmark-tee-latte|the Positano Tee in Latte}} and {{p:wordmark-tee-natural-raw|in Natural Raw}}. 100% organic cotton in a loose-knit single jersey at 215 g/m², relaxed fit, with a soft ribbed neckline.",
        "A polo for dinner: {{p:sculpt-shoulder|the Portofino Polo in Ivory}}, organic cotton piqué with a ribbed collar and two-button placket. It is the piece that takes a tee-and-trousers day up a notch.",
        "A light bottom of your own: linen or cotton trousers in stone or white.",
        "The evening trouser: {{p:pleat-trouser|the Capri Sweatpant in Ivory}}. It is a heavier brushed cotton, so it suits cool evenings on the coast and the flight home, rather than the hottest hours.",
        "An evening layer: {{p:monogram-crewneck-latte|the Amalfi Crewneck in Latte}}. When the wind comes off the sea after sunset, you will be glad of it.",
        "A bag for the day: {{p:signature-tote-natural|the Firenze Tote}}, natural organic cotton canvas, large enough for a towel, a book and a bottle of water."
      ] },
      { h: "Packing it", p: [
        "Roll the tees and the polo, fold the crewneck flat on top, and put the tote in your carry-on as the personal item. Everything is in the same colour family, so there is no outfit you cannot make, and no laundry emergency: one wash on day four will cover you."
      ] },
      { h: "Wearing it in Sweden", p: [
        "The same capsule works at home from May to September. Swap the sweatpants for your own light trousers on the warmest days, and keep the crewneck for the evening by the water. Browse the full range in {{c:collection/tops/|tops}} and {{c:collection/accessories/|accessories}}, and see how to {{c:journal/how-to-wear-neutral-colours/|wear neutral colours}} for more ideas."
      ] }
    ]
  },
  {
    slug: "how-to-wear-neutral-colours",
    seoTitle: "How to Wear Neutral Colours",
    title: "How to wear neutral colours: latte, ivory, desert dust and heritage brown",
    desc: "How to wear neutral colours well: five simple rules for building tonal outfits in latte, ivory, desert dust and heritage brown.",
    lede: "Neutrals are not boring. They are the quickest way to look put together. Here are five rules for wearing them, using the four tones in our collection.",
    hero: { src: "assets/products/milano-hoodie-desert-dust-front.jpg", w: 1200, h: 1500, alt: "ETTORE Milano Hoodie in desert dust, front view" },
    products: ["monogram-hoodie-desert-dust", "monogram-crewneck-heritage-brown", "monogram-crewneck-latte", "pleat-trouser", "signature-sweatpants-latte", "monogram-cap"],
    related: ["quiet-luxury-essentials-for-men", "how-to-style-a-monogram-sweatshirt"],
    sections: [
      { h: "The four tones", list: [
        "Ivory: a soft, warm white. The lightest tone, and the easiest to wear near the face.",
        "Latte: a milky caramel. Warm, friendly, and flattering on most skin tones.",
        "Desert dust: a pale stone-grey with a touch of sand. The most versatile tone, as it sits between warm and cool.",
        "Heritage brown: a deep chocolate. The anchor that gives a light outfit weight."
      ] },
      { h: "Rule one: stay in one family", p: [
        "Choose pieces whose undertone matches. Warm tones such as ivory, latte and brown go together; mixing them with a cool, blue-grey piece can look muddy. All four colours in the ETTORE collection share the same warm undertone, so any two will work."
      ] },
      { h: "Rule two: vary the depth", p: [
        "A tonal outfit needs a light, a mid and a dark. For example: {{p:pleat-trouser|ivory sweatpants}}, {{p:monogram-hoodie-desert-dust|a desert dust hoodie}} and {{p:monogram-crewneck-heritage-brown|a heritage brown crewneck}} as a layer. The contrast between the depths gives the outfit its shape."
      ] },
      { h: "Rule three: change the texture", p: [
        "When the colours are close, texture does the talking. Mix a smooth jersey with a brushed fleece, a ribbed knit with a plain cotton. The {{p:monogram-cap|ribbed beanie}} against a brushed sweatshirt is a good example."
      ] },
      { h: "Rule four: one accent, and keep it small", p: [
        "The small gold monogram on our crewnecks and hoodies is the accent. Add one more at most, such as a gold-tone zip or a metal watch, and stop there."
      ] },
      { h: "Rule five: ground it with the darkest piece", p: [
        "Put the darkest tone lowest or outermost. A brown jacket over ivory, or dark trainers with latte sweatpants such as {{p:signature-sweatpants-latte|the Capri in Latte}}, stops a pale outfit from floating."
      ] },
      { h: "Where to begin", p: [
        "Start with the crewneck in the tone you already wear most, and add one piece a season. {{p:monogram-crewneck-latte|The Amalfi Crewneck in Latte}} is the easiest to wear with everything. For more outfit ideas, read {{c:journal/how-to-style-a-monogram-sweatshirt/|how to style a monogram sweatshirt}}, or browse the {{c:collection/|full collection}}."
      ] }
    ]
  }
];
