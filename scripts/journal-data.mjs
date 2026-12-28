// Journal articles for ETTORE. Plain text with two link tokens:
//   {{p:<product-slug>|link text}}  -> product page      {{c:<path>|link text}} -> any site path (relative to the site root)
// Every image listed here already exists in the repo; nothing is generated. Built into static pages by scripts/build-seo.mjs.
export const PUBLISHED = "2026-12-11";

export const ARTICLES = [
  {
    slug: "how-to-style-ettore",
    seoTitle: "How to Style the ETTORE Sweatshirt",
    title: "How to Style the ETTORE Sweatshirt",
    desc: "How to Style the ETTORE Sweatshirt: five quiet ways to wear a crewneck or hoodie, from tonal sweatpants to tailored trousers and a zip jacket.",
    lede: "A sweatshirt with one small ETTORE logo on the chest is the easiest piece to wear well, and the easiest to wear badly. These are the rules we use, and five outfits that follow them.",
    hero: { src: "assets/editorial/worn-women-amalfi-crewneck.jpg", w: 1049, h: 1312, alt: "Woman wearing the ETTORE Amalfi Crewneck with a black hat and leather jacket" },
    products: ["amalfi-crewneck-latte", "amalfi-crewneck-natural-raw", "milano-hoodie-latte", "milano-hoodie-desert-dust", "signature-sweatpants-latte", "verona-zip-jacket-desert-dust"],
    related: ["quiet-luxury-essentials-for-men", "how-to-wear-neutral-colours", "how-to-style-ettore-sweatpants", "lyxig-hoodie-dam-och-herr"],
    sections: [
      { h: "Start with the fabric and the fit", p: [
        "A sweatshirt looks expensive when it holds its shape. The {{p:amalfi-crewneck-latte|Amalfi Crewneck}} and the {{p:milano-hoodie-latte|Milano Hoodie}} are cut from brushed organic cotton at 350 g/m², a weight that drapes instead of clinging, with ribbed cuffs and hem that keep the line clean at the wrist and waist. Both have a relaxed medium fit: roomy through the body, never shapeless.",
        "Every piece lists its measurements in centimetres under Size & fit. Lay a sweatshirt you already like flat, measure it, and compare. If you are between two sizes, choose the one that lets the shoulder seam sit at the edge of your shoulder."
      ] },
      { h: "One logo is enough", p: [
        "The ETTORE logo is small and sits on the left chest. Let it be the only statement. Keep the rest of the outfit plain, in colours that sit close to the sweatshirt, and the logo reads as a signature instead of a slogan."
      ] },
      { h: "Five ways to wear it", list: [
        "Tonal and relaxed. Pair the latte crewneck with {{p:signature-sweatpants-latte|Capri Sweatpants in Latte}}, same colour, same family. It looks considered because nothing competes.",
        "Light on dark. Wear {{p:amalfi-crewneck-natural-raw|the Amalfi Crewneck in Natural Raw}} with dark, straight trousers and clean leather trainers. The pale top does the work.",
        "Under a jacket. A crewneck under {{p:verona-zip-jacket-desert-dust|the Verona Zip Jacket}} gives you a soft, structured layer for a cold morning, with the logo just visible at the zip.",
        "Under an overcoat. A hoodie works with a long wool coat if you keep the hood flat and the colours tonal. Choose {{p:milano-hoodie-desert-dust|Desert Dust}} under camel or stone.",
        "Off duty. A hoodie, sweatpants and a beanie in one tonal family. Add {{p:cortina-beanie|the Cortina Beanie}} and you have a complete outfit with no effort."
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
    products: ["verona-zip-jacket-desert-dust", "como-quarter-zip-desert-dust", "wordmark-tee-natural-raw", "signature-sweatpants-latte", "milano-hoodie-heritage-brown", "cortina-beanie"],
    related: ["how-to-wear-neutral-colours", "how-to-style-ettore", "old-money-outfits-for-men", "how-to-style-ettore-quarter-zip", "what-is-quiet-luxury-clothing"],
    sections: [
      { h: "What quiet luxury actually means", p: [
        "Quiet luxury is dressing in a way that rewards a second look. The signs are consistent: a restrained palette, natural fibres, clean construction, and branding so small it is easy to miss. If you can read the logo from across the street, it is not quiet.",
        "For men the easiest way in is a short capsule, six pieces that all go with each other, so that any combination you pull from the wardrobe works."
      ] },
      { h: "The capsule", list: [
        "A structured layer: {{p:verona-zip-jacket-desert-dust|the Verona Zip Jacket in Desert Dust}}. A stand collar, a full-length metal zip and welt pockets in brushed organic cotton and recycled polyester. It replaces a blazer on most days.",
        "A smart knit-style top: {{p:como-quarter-zip-desert-dust|the Como Quarter-Zip}}. The mock neck and quarter zip sit well on their own or under the jacket.",
        "A plain tee: {{p:wordmark-tee-natural-raw|the Positano Tee in Natural Raw}}, 215 g/m² organic cotton in a relaxed fit, with the wordmark small on the chest.",
        "A heavyweight sweatshirt: {{p:milano-hoodie-heritage-brown|the Milano Hoodie in Heritage Brown}}, the darkest tone in the set, for evenings and travel.",
        "Trousers you can live in: {{p:signature-sweatpants-latte|the Capri Sweatpant in Latte}}, brushed organic cotton with a drawcord waist and ribbed cuffs. Worn with the jacket they look intentional, not athletic.",
        "A finishing piece: {{p:cortina-beanie|the Cortina Beanie}} in ivory rib knit for the cold months."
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
    hero: { src: "assets/products/studio/portofino-polo-ivory-front.jpg", w: 1200, h: 1600, alt: "ETTORE Portofino Polo in ivory, front view" },
    products: ["sculpt-shoulder", "curve-quarter-zip", "pleat-trouser", "cortina-beanie", "amalfi-crewneck-natural-raw", "signature-tote-natural"],
    related: ["how-to-wear-neutral-colours", "an-amalfi-and-portofino-summer-wardrobe", "how-to-style-ettore-sweatpants", "what-is-quiet-luxury-clothing"],
    sections: [
      { h: "Less, in better fabric", p: [
        "The women who dress best in quiet luxury own fewer things and wear each one more. The rule is simple: fabric first, cut second, colour third, branding last. Ivory and cocoa are the two tones that make the rest easy, one soft and light, the other deep and grounded."
      ] },
      { h: "The pieces", list: [
        "The ivory polo: {{p:sculpt-shoulder|the Portofino Polo}} in 100% organic cotton piqué, 240 g/m², with a soft ribbed collar, a two-button placket, side slits and the ETTORE logo on the chest. Wear it alone, or under a jacket.",
        "The cocoa layer: {{p:curve-quarter-zip|the Bellagio Quarter-Zip}} in a midweight cotton-blend fleece with a gold-tone zip and a ribbed collar, cuff and hem. It is the piece that makes ivory look richer.",
        "The easy trouser: {{p:pleat-trouser|the Capri Sweatpant in Ivory}}, brushed organic cotton at 350 g/m² with a drawcord waist, side pockets and a back welt pocket. Cut to look as good with a blazer as with trainers.",
        "The crewneck: {{p:amalfi-crewneck-natural-raw|the Amalfi Crewneck in Natural Raw}} with a small gold ETTORE logo on the left chest. The softest everyday top in the set.",
        "The details: {{p:cortina-beanie|the Cortina Beanie}} for cold days and {{p:signature-tote-natural|the Firenze Tote}} in natural organic cotton canvas for everything else."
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
    hero: { src: "assets/products/studio/amalfi-crewneck-natural-raw-ghost.jpg", w: 1200, h: 1600, alt: "The ETTORE Amalfi Crewneck in natural raw, ghost-style front view on white" },
    products: ["amalfi-crewneck-natural-raw", "milano-hoodie-natural-raw", "cortina-beanie", "milano-hoodie-latte"],
    related: ["how-to-style-ettore", "quiet-luxury-essentials-for-women", "how-to-choose-a-heavyweight-hoodie"],
    sections: [
      { h: "Always start with the label", p: [
        "Every ETTORE piece has a care label inside the garment. It is the final word for that fabric, so follow it first. What follows is the general good practice that keeps cotton fleece and knitwear looking new."
      ] },
      { h: "Washing sweatshirts and hoodies", list: [
        "Wash similar colours together, and turn the garment inside out. This protects the surface and the logo.",
        "Use a cool, gentle cycle and a mild detergent. Heat and rough cycles are what make brushed cotton lose its soft face.",
        "Skip fabric softener. It coats the fibres and can leave brushed cotton looking flat.",
        "Zip up zips and untie drawcords first, so they do not snag the fabric."
      ] },
      { h: "Drying", p: [
        "Air drying is kinder than the tumble dryer. Hang a sweatshirt by the shoulders on a broad hanger, or lay it flat; reshape the ribbed cuffs and hem while it is damp. Keep it out of direct sun, which fades colour, especially the soft tones in our collection. If the label allows tumble drying, use a low setting and take the garment out slightly damp."
      ] },
      { h: "Ironing", p: [
        "Brushed cotton rarely needs ironing. If you must, iron on the reverse and do not iron directly on the ETTORE logo."
      ] },
      { h: "Looking after knitwear and the beanie", list: [
        "Wash rib-knit pieces such as {{p:cortina-beanie|the Cortina Beanie}} by hand in cool water, or on the most delicate cycle if the label allows.",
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
        "You have 14 days from receiving your order to change your mind, and a returned piece must be unworn and unwashed. If you are unsure about the size, try it on indoors first and wash it only once you are sure it is the right one. Details are on the {{c:legal/returns/|returns page}}. Then explore the pieces: {{p:amalfi-crewneck-natural-raw|the Amalfi Crewneck}} and {{p:milano-hoodie-natural-raw|the Milano Hoodie}}."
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
    products: ["wordmark-tee-latte", "wordmark-tee-natural-raw", "sculpt-shoulder", "pleat-trouser", "amalfi-crewneck-latte", "signature-tote-natural"],
    related: ["quiet-luxury-essentials-for-women", "how-to-wear-neutral-colours", "what-to-wear-winter-weekend-cortina"],
    sections: [
      { h: "The Riviera palette", p: [
        "Walk along the harbour at Portofino or the stairs of Positano and the palette repeats: sand, cream, stone, a little warm brown. It looks right in strong sun, it hides a day of travel, and everything matches everything. It is also the palette our collection is built on."
      ] },
      { h: "The seven pieces", list: [
        "Two tees: {{p:wordmark-tee-latte|the Positano Tee in Latte}} and {{p:wordmark-tee-natural-raw|in Natural Raw}}. 100% organic cotton in a loose-knit single jersey at 215 g/m², relaxed fit, with a soft ribbed neckline.",
        "A polo for dinner: {{p:sculpt-shoulder|the Portofino Polo in Ivory}}, organic cotton piqué with a ribbed collar and two-button placket. It is the piece that takes a tee-and-trousers day up a notch.",
        "A light bottom of your own: linen or cotton trousers in stone or white.",
        "The evening trouser: {{p:pleat-trouser|the Capri Sweatpant in Ivory}}. It is a heavier brushed cotton, so it suits cool evenings on the coast and the flight home, rather than the hottest hours.",
        "An evening layer: {{p:amalfi-crewneck-latte|the Amalfi Crewneck in Latte}}. When the wind comes off the sea after sunset, you will be glad of it.",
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
    hero: { src: "assets/products/studio/milano-hoodie-desert-dust-front.jpg", w: 1200, h: 1600, alt: "ETTORE Milano Hoodie in desert dust, front view" },
    products: ["milano-hoodie-desert-dust", "amalfi-crewneck-heritage-brown", "amalfi-crewneck-latte", "pleat-trouser", "signature-sweatpants-latte", "cortina-beanie"],
    related: ["quiet-luxury-essentials-for-men", "how-to-style-ettore", "old-money-outfits-for-men", "what-is-quiet-luxury-clothing"],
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
        "A tonal outfit needs a light, a mid and a dark. For example: {{p:pleat-trouser|ivory sweatpants}}, {{p:milano-hoodie-desert-dust|a desert dust hoodie}} and {{p:amalfi-crewneck-heritage-brown|a heritage brown crewneck}} as a layer. The contrast between the depths gives the outfit its shape."
      ] },
      { h: "Rule three: change the texture", p: [
        "When the colours are close, texture does the talking. Mix a smooth jersey with a brushed fleece, a ribbed knit with a plain cotton. The {{p:cortina-beanie|ribbed beanie}} against a brushed sweatshirt is a good example."
      ] },
      { h: "Rule four: one accent, and keep it small", p: [
        "The small gold ETTORE logo on our crewnecks and hoodies is the accent. Add one more at most, such as a gold-tone zip or a metal watch, and stop there."
      ] },
      { h: "Rule five: ground it with the darkest piece", p: [
        "Put the darkest tone lowest or outermost. A brown jacket over ivory, or dark trainers with latte sweatpants such as {{p:signature-sweatpants-latte|the Capri in Latte}}, stops a pale outfit from floating."
      ] },
      { h: "Where to begin", p: [
        "Start with the crewneck in the tone you already wear most, and add one piece a season. {{p:amalfi-crewneck-latte|The Amalfi Crewneck in Latte}} is the easiest to wear with everything. For more outfit ideas, read {{c:journal/how-to-style-ettore/|how to style the ETTORE sweatshirt}}, or browse the {{c:collection/|full collection}}."
      ] }
    ]
  },
  {
    slug: "old-money-outfits-for-men",
    seoTitle: "Old Money Outfits for Men",
    title: "Old money outfits for men: six quiet looks that never date",
    desc: "Old money outfits for men, made simple: the rules behind the look and six quiet outfits built from a zip jacket, quarter-zip, crewneck, tee and sweatpants.",
    lede: "Old money is less a costume than a habit: clothes in soft colours and good cotton, worn until they look like they belong to you. Here are the rules, and six outfits that follow them.",
    hero: { src: "assets/products/gallery/verona-zip-jacket-desert-dust-original.jpg", w: 1200, h: 1600, alt: "The ETTORE Verona Zip Jacket in desert dust, front view" },
    products: ["verona-zip-jacket-desert-dust", "como-quarter-zip-desert-dust", "amalfi-crewneck-heritage-brown", "wordmark-tee-natural-raw", "signature-sweatpants-latte", "milano-hoodie-latte"],
    related: ["quiet-luxury-essentials-for-men", "how-to-wear-neutral-colours", "old-money-klader-dam-och-herr"],
    sections: [
      { h: "What “old money” really looks like", p: [
        "Search for old money outfits and you will find the same few ideas repeated: muted colours, natural fabrics, clothes that fit properly, and nothing that announces a price. It is the same instinct behind quiet luxury, and it is easier to follow than it sounds. You are not copying a uniform. You are removing everything that shouts.",
        "In practice that means three decisions. Choose a narrow palette, choose fabrics that look better as they soften, and choose branding small enough that you have to look for it."
      ] },
      { h: "Rule one: a narrow palette", p: [
        "Old money wardrobes are built on a handful of tones that all sit together: cream, sand, stone, camel, chocolate. Every ETTORE piece lives in that range, in ivory, latte, natural raw, desert dust and heritage brown, so any two pieces from the collection will work together without effort. Our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}} explains how to vary the depth within it."
      ] },
      { h: "Rule two: fabric that ages well", p: [
        "Look at the label before the logo. The {{p:amalfi-crewneck-heritage-brown|Amalfi Crewneck}} is 100% organic cotton, brushed, at 350 g/m², with a ribbed neckline, cuffs and hem. The {{p:verona-zip-jacket-desert-dust|Verona Zip Jacket}} is 85% organic cotton and 15% recycled polyester at 280 g/m², with a mock-neck collar and a full-length metal zip. Heavier cotton hangs rather than clings, and that drape is most of what people read as quality."
      ], fig: { src: "assets/products/studio/amalfi-crewneck-heritage-brown-front.jpg", w: 1200, h: 1600, alt: "The ETTORE Amalfi Crewneck in heritage brown, front view on white" } },
      { h: "Rule three: one small mark, or none", p: [
        "The ETTORE logo is small and sits on the left chest, which is exactly where it should be: noticeable up close, invisible across a room. Do not add a second logo anywhere else in the outfit, whether a belt, a watch face or a bag. Restraint is the point."
      ] },
      { h: "Six outfits", list: [
        "The morning walk: {{p:como-quarter-zip-desert-dust|the Como Quarter-Zip}} in desert dust, stone-coloured chinos of your own and clean white leather trainers.",
        "The long lunch: {{p:wordmark-tee-natural-raw|the Positano Tee in Natural Raw}} under {{p:verona-zip-jacket-desert-dust|the Verona Zip Jacket}}, with dark tailored trousers and suede loafers.",
        "The weekend in town: {{p:amalfi-crewneck-heritage-brown|a heritage brown crewneck}} with a pale shirt collar showing at the neck and mid-grey trousers.",
        "The airport: {{p:milano-hoodie-latte|the Milano Hoodie in Latte}}, {{p:signature-sweatpants-latte|Capri Sweatpants in Latte}} and a plain leather bag. Same colour, two textures, no effort.",
        "The terrace dinner: the zip jacket open over a white shirt, with {{p:signature-sweatpants-latte|latte sweatpants}} swapped for tailored trousers of your own.",
        "The country weekend: a crewneck under a waxed or wool jacket you already own, with brown boots."
      ] },
      { h: "Fit matters more than price", p: [
        "A medium fit is the safest ground. Shoulders should land at the shoulder seam, sleeves should end at the wrist bone and the hem should sit at the belt line. Every product page lists its measurements in centimetres, so measure a favourite piece at home and compare before you order."
      ], fig: { src: "assets/products/studio/capri-sweatpant-latte-ghost.jpg", w: 1200, h: 1600, alt: "ETTORE Capri Sweatpants in latte, ghost-style front view on white" } },
      { h: "Colours to wear, colours to skip", p: [
        "Start with the lightest tone you can wear near your face, such as ivory or natural raw, and add one deeper tone for balance: latte, desert dust or heritage brown. Black works as an anchor in shoes or a belt, but a head-to-toe black outfit is a different look. Skip bright primary colours, large graphics and anything glossy.",
        "If you are unsure, take a photo of the outfit before you leave the house. If the first thing you notice is a single item, simplify. If the first thing you notice is that it all fits together, you are done."
      ] },
      { h: "Shoes, watches and the small things", p: [
        "Old money outfits are finished with plain, well-kept accessories. Choose white or cream leather trainers, suede loafers or brown leather boots, a simple watch on a leather or metal strap, and a belt that matches your shoes. Carry one bag, and let it be leather or natural canvas, such as {{p:signature-tote-natural|the Firenze Tote}}. Keep sunglasses classic and keep jewellery to one ring or none."
      ] },
      { h: "Mistakes to avoid", list: [
        "Mixing three or more colours from different families. Stay in warm neutrals and the outfit will take care of itself.",
        "Wearing everything oversized. Relaxed is good; shapeless is not.",
        "Adding a second statement piece. The outfit should have a quiet centre, not two competing ones.",
        "Letting pieces get tired. Wash them gently, store them folded and replace them when the cuffs or hem lose their shape."
      ] },
      { h: "Keep it simple", p: [
        "Old money is not about owning more. Pick the outfit above that suits your week, buy the one piece it needs, and wear it often. Browse the full range in {{c:collection/men/|the men’s collection}}, and if you are building from scratch, begin with the capsule in {{c:journal/quiet-luxury-essentials-for-men/|quiet luxury essentials for men}}."
      ] }
    ]
  },
  {
    slug: "how-to-style-ettore-quarter-zip",
    seoTitle: "How to Style ETTORE Quarter-Zips",
    title: "How to Style ETTORE Quarter-Zips: five outfits that look polished, not sporty",
    desc: "How to style ETTORE quarter-zips: five outfits that look polished rather than sporty, with tailored trousers, tonal sweatpants, a jacket layer and a tee.",
    lede: "A quarter-zip sits between a sweatshirt and a knit. Worn well it looks sharp and relaxed in one go; worn badly it looks like sportswear. These five outfits keep it on the right side.",
    hero: { src: "assets/products/studio/como-quarter-zip-desert-dust-flat-lay.jpg", w: 1200, h: 1600, alt: "The ETTORE Como Quarter-Zip in desert dust, laid flat on white" },
    products: ["como-quarter-zip-desert-dust", "curve-quarter-zip", "signature-sweatpants-latte", "verona-zip-jacket-desert-dust", "wordmark-tee-natural-raw", "cortina-beanie"],
    related: ["quiet-luxury-essentials-for-men", "how-to-style-ettore"],
    sections: [
      { h: "Why the quarter-zip works", p: [
        "A quarter-zip is a pullover with a short zip at the neck. The mock-neck collar frames the face, the zip lets you adjust the neckline, and the shape is cleaner than a hoodie with none of the fuss of a collared shirt. That is why it appears in so many searches for smart casual outfits: it solves the question of what to wear when a tee is too little and a jacket too much.",
        "ETTORE makes two. {{p:como-quarter-zip-desert-dust|The Como Quarter-Zip}} is 85% organic cotton and 15% recycled polyester, brushed, at 280 g/m², with a mock-neck collar and ribbed cuffs and hem, in a medium fit. {{p:curve-quarter-zip|The Bellagio Quarter-Zip}} is a midweight fleece of 80% cotton and 20% polyester, about 290 g/m², in cocoa, with a gold-tone zip."
      ] },
      { h: "Three rules before the outfits", list: [
        "Zip it to the height of your collarbone, not to the chin. Fully closed it looks like a tracksuit top.",
        "Keep the hem at the belt line. Anything longer reads as a sweatshirt.",
        "Pair it with something that is not also sporty. Tailored trousers or a clean tonal bottom, not shorts and not running shoes."
      ] },
      { h: "Outfit one: the smart-casual default", p: [
        "The Como in desert dust, stone or dark-grey trousers of your own, and white leather trainers. It is a simple formula and it works in most rooms."
      ] },
      { h: "Outfit two: tonal and soft", p: [
        "Wear the Como with {{p:signature-sweatpants-latte|Capri Sweatpants in Latte}}. The two sit in the same warm family, so the eye reads one long line rather than two pieces. Finish with plain trainers and nothing else."
      ], fig: { src: "assets/products/studio/bellagio-quarter-zip-cocoa-flat-lay.jpg", w: 1200, h: 1500, alt: "The ETTORE Bellagio Quarter-Zip in cocoa, laid flat on white" } },
      { h: "Outfit three: the dark anchor", p: [
        "Cocoa is the deepest tone in the range. Wear the Bellagio with sand or ivory trousers for contrast, and keep the bag and shoes in a matching tan or brown. It looks richer than black and softer than navy."
      ] },
      { h: "Outfit four: under a jacket", p: [
        "A quarter-zip layers better than a hoodie because the neckline is flat. Put the Como under {{p:verona-zip-jacket-desert-dust|the Verona Zip Jacket}} for a three-layer outfit in one colour family, or under a coat you already own. Leave the jacket open and let the zip show."
      ] },
      { h: "Outfit five: over a tee", p: [
        "On a mild day, wear {{p:wordmark-tee-natural-raw|the Positano Tee}} under the quarter-zip with the zip open. When the sun comes out you can take the quarter-zip off and tie it over your shoulders, and the outfit still works."
      ] },
      { h: "Fabric, fit and sizing", p: [
        "Both quarter-zips are cut in a medium fit rather than a slim one, so they sit comfortably over a tee without clinging. If you want a clean line at the waist, stay with your usual size; if you prefer a looser, more relaxed shape, size up one. Every product page lists measurements in centimetres, so you can lay a favourite pullover flat, measure it and compare before you order.",
        "Brushed cotton has a soft face that shows pilling where it rubs. Wash it inside out on a cool, gentle cycle and dry it flat. Our {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|care guide}} covers the details."
      ] },
      { h: "When to choose which", list: [
        "Choose the Como in desert dust when you want a pale, easy layer that goes with everything, and when you wear mostly blue, grey or black.",
        "Choose the Bellagio in cocoa when you want depth, or you are building from ivory and sand and need a darker anchor.",
        "Choose either over a collared shirt only if the collar sits flat inside the mock neck; otherwise wear a tee."
      ] },
      { h: "What to avoid", p: [
        "Skip a second logo, a printed T-shirt underneath and bright accessories. In cold weather add {{p:cortina-beanie|the Cortina Beanie}} rather than a cap, which keeps the palette quiet."
      ] },
      { h: "Dressing it up, dressing it down", p: [
        "To dress a quarter-zip up, keep the trousers tailored and the shoes leather, and let the zip sit high. To dress it down, wear it with sweatpants and trainers and push the sleeves to the forearm. The same pullover covers both, which is the real argument for owning one: it earns its place in a small wardrobe because it works on a Monday and on a Sunday."
      ] },
      { h: "Choosing your colour", p: [
        "If you wear mostly blue, grey or black, start with the desert dust. If your wardrobe is already warm, the cocoa is the richer buy. For more ideas, see {{c:journal/how-to-style-ettore/|how to style the ETTORE sweatshirt}} or browse the {{c:collection/tops/|tops}}."
      ] }
    ]
  },
  {
    slug: "how-to-style-ettore-sweatpants",
    seoTitle: "How to Style ETTORE Sweatpants",
    title: "How to Style ETTORE Sweatpants: elevated outfits you can leave the house in",
    desc: "How to style ETTORE sweatpants so they look elevated, not lazy: five outfits with a polo, crewneck, zip jacket and hoodie, plus the fit rules that matter.",
    lede: "Sweatpants only look lazy when everything around them is lazy. Choose heavy cotton, keep the colours tonal and put one considered piece on top, and they become the most comfortable smart outfit you own.",
    hero: { src: "assets/products/studio/capri-sweatpant-ivory-ghost.jpg", w: 1200, h: 1600, alt: "ETTORE Capri Sweatpants in ivory, ghost-style front view on white" },
    products: ["pleat-trouser", "signature-sweatpants-latte", "sculpt-shoulder", "amalfi-crewneck-latte", "verona-zip-jacket-desert-dust", "milano-hoodie-heritage-brown"],
    related: ["how-to-style-ettore", "quiet-luxury-essentials-for-women"],
    sections: [
      { h: "What makes sweatpants look elevated", p: [
        "Three things: fabric, colour and fit. The {{p:signature-sweatpants-latte|Capri Sweatpant}} is 100% organic cotton, brushed, at 350 g/m². That weight matters, because a heavier fabric falls straight instead of clinging to the leg. It has an elasticated drawcord waist, side pockets, a back welt pocket and ribbed cuffs, in a medium fit. The ETTORE wordmark sits high on the left leg, spaced wide and set small.",
        "Colour does the rest. Ivory and latte look intentional because they read as a neutral trouser, not as sportswear. Grey marl is what most people picture when they hear the word sweatpants; avoid it if you want the elevated look."
      ] },
      { h: "Five outfits", list: [
        "Tone on tone, ivory: {{p:pleat-trouser|Capri Sweatpants in Ivory}} with an ivory top and a long camel coat. Nothing competes, so the outfit looks considered.",
        "Polo and sweatpants: {{p:sculpt-shoulder|the Portofino Polo}} tucked loosely into the ivory sweatpants, with leather loafers or minimal sandals. It is the smartest option and works for a long lunch.",
        "Crewneck and sweatpants: {{p:amalfi-crewneck-latte|the Amalfi Crewneck in Latte}} with latte sweatpants, then white trainers. The easiest weekend outfit in the collection.",
        "Jacket on top: {{p:verona-zip-jacket-desert-dust|the Verona Zip Jacket}} over a plain tee with latte sweatpants. The structured collar sharpens the soft trouser.",
        "Dark top, light bottom: {{p:milano-hoodie-heritage-brown|the Milano Hoodie in Heritage Brown}} with ivory sweatpants. The contrast gives the outfit shape, and it is the one to choose when you want a bit more weight."
      ], fig: { src: "assets/products/studio/capri-sweatpant-latte-flat-lay.jpg", w: 1200, h: 1500, alt: "ETTORE Capri Sweatpants in latte, laid flat on white" } },
      { h: "Fit rules that matter", list: [
        "Wear them at the natural waist, with the drawcord tied flat and tucked in.",
        "Let the ribbed cuff sit just above the shoe, or push it up slightly for a cleaner line.",
        "Keep the top either close to the body or cropped to the hip. A long, oversized top over a soft trouser makes the whole outfit look shapeless. Check yourself in a mirror from the side: you want one clean vertical line from shoulder to cuff."
      ] },
      { h: "Shoes and bags", p: [
        "Shoes decide the mood. White leather trainers keep it casual; loafers or a flat leather sandal make it smart. Carry {{c:product/signature-tote-natural/|the Firenze Tote}} or a plain leather bag, and skip anything with a visible second logo."
      ] },
      { h: "Ivory or latte?", p: [
        "Ivory is the lighter, more graphic choice. It looks best with other creams and with one deep tone, and it shows marks sooner, so wear it for dry days and wash it gently. Latte is the practical one: a warm sand that hides a day of travel and sits well with brown, white and stone. If you can have only one pair, choose latte and wear it three ways: with a white tee, with a dark crewneck and with a jacket on top."
      ] },
      { h: "Make them seasonal", p: [
        "In summer, wear them with a tee or a polo and open shoes. In winter, add a crewneck or hoodie and a coat on top, and finish with {{p:cortina-beanie|the Cortina Beanie}}. The 350 g/m² cotton is a substantial fabric, so on the hottest days a lighter trouser of your own will be more comfortable."
      ] },
      { h: "Dressing them up with the right top", p: [
        "The top is where the outfit is won. A polo or a fine tee makes sweatpants look like a deliberate trouser; a heavy graphic hoodie makes them look like loungewear. Keep the top plain and in the same colour family, tuck or half-tuck it, and add one layer that has structure, such as a zip jacket with a collar. With those three decisions made, the sweatpants stop being the subject of the outfit and become the quiet foundation under it."
      ] },
      { h: "Where not to wear them", p: [
        "Be honest about the occasion. They suit travel, errands, lunch, a gallery, a casual dinner and working from home. They are not a replacement for tailoring at the office or a formal event, and nothing in this article will change that."
      ] },
      { h: "Caring for heavy cotton", p: [
        "Wash inside out on a cool, gentle cycle and dry flat, so the brushed surface stays soft. Our {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|care guide}} has the full routine. To see every size and measurement, open the {{c:collection/bottoms/|bottoms collection}}."
      ] }
    ]
  },
  {
    slug: "what-to-wear-winter-weekend-cortina",
    seoTitle: "What to Wear on a Winter Weekend in Cortina",
    title: "What to wear on a winter weekend in Cortina: a quiet mountain capsule",
    desc: "What to wear on a winter weekend in Cortina: a quiet capsule of beanie, crewneck, hoodie, zip jacket and sweatpants, and what to layer over it.",
    lede: "Cortina d’Ampezzo, in the Dolomites, is a place for long walks, long lunches and clean, simple clothes. Here is how to pack for a winter weekend there in six pieces, and what to add from your own wardrobe.",
    hero: { src: "assets/products/studio/cortina-beanie-ivory-front.jpg", w: 1200, h: 1600, alt: "The ETTORE Cortina Beanie in ivory, front view on white" },
    products: ["cortina-beanie", "amalfi-crewneck-natural-raw", "milano-hoodie-desert-dust", "verona-zip-jacket-desert-dust", "signature-sweatpants-latte", "signature-tote-natural"],
    related: ["an-amalfi-and-portofino-summer-wardrobe", "how-to-wear-neutral-colours"],
    sections: [
      { h: "Dress for the mountain, then for the table", p: [
        "A winter weekend in the mountains asks two things of your clothes. Outdoors they have to layer well. Indoors, in a warm restaurant or a hotel lounge, they have to look as though you meant them. Neutral colours do both: against snow, ivory, latte and desert dust look soft and deliberate, and nothing clashes with the stone and timber of an Alpine town."
      ] },
      { h: "The six pieces", list: [
        "The hat: {{p:cortina-beanie|the Cortina Beanie}}, a mid-weight rib knit in ivory with a folded cuff, named for the town. It is 100% acrylic and one size. Pack it in your coat pocket.",
        "The base layer: {{p:amalfi-crewneck-natural-raw|the Amalfi Crewneck in Natural Raw}}, 100% organic cotton, brushed, at 350 g/m². It is soft enough to wear all day and tidy enough for dinner.",
        "The mid layer: {{p:milano-hoodie-desert-dust|the Milano Hoodie in Desert Dust}}, with a double-layered hood, a kangaroo pocket and ribbed cuffs and hem. Wear it under a coat for a long walk.",
        "The smart layer: {{p:verona-zip-jacket-desert-dust|the Verona Zip Jacket}}, a structured full-zip with a mock-neck collar, welt pockets and a metal zip. It replaces a blazer in the evening.",
        "The comfortable trouser: {{p:signature-sweatpants-latte|Capri Sweatpants in Latte}}, brushed organic cotton at 350 g/m², for the hotel, the train and the flight home.",
        "The bag: {{p:signature-tote-natural|the Firenze Tote}}, in natural organic cotton canvas, for a book, a scarf and whatever you pick up in the shops."
      ], fig: { src: "assets/products/studio/cortina-beanie-ivory-flat-lay.jpg", w: 1200, h: 1500, alt: "The ETTORE Cortina Beanie in ivory with its folded cuff, on white" } },
      { h: "What to bring from your own wardrobe", p: [
        "Be realistic about the weather. ETTORE pieces are everyday cotton layers, not technical outerwear. You will want a proper winter coat or ski jacket, waterproof boots with a good grip, gloves, and thermal base layers if you plan to spend hours outside. Our pieces sit comfortably between those, and they are what you wear when you take the coat off."
      ] },
      { h: "Layering, in order", list: [
        "Next to the skin: a thermal or merino base layer of your own, if it is very cold.",
        "Then the crewneck or the hoodie. Choose one, not both.",
        "Then the zip jacket for the evening, or your coat for the day.",
        "Finally the beanie, gloves and scarf."
      ] },
      { h: "Three outfits for the weekend", list: [
        "Saturday walk: hoodie, sweatpants, your coat, boots and the beanie.",
        "Saturday dinner: crewneck, zip jacket open over it, dark tailored trousers of your own and leather shoes.",
        "Sunday travel: the crewneck, sweatpants, the beanie and the tote, with your coat over your arm."
      ] },
      { h: "Why neutrals suit the mountains", p: [
        "Snow is bright and the light is flat on cloudy days, and strong colours can look harsh against it. Soft tones such as ivory, desert dust and latte sit comfortably in that light and photograph well. They also make packing easy: any top works with any bottom, and one jacket serves every outfit. If you only own a few pieces, wear them repeatedly across the weekend; nobody will notice, and you will travel lighter. Pack the beanie last and put it on first when you step outside; it is the smallest item and the one you will reach for most."
      ] },
      { h: "A simple packing list", list: [
        "Five tops: the crewneck, the hoodie, two tees of your own and a thermal layer.",
        "Two bottoms: the sweatpants and one pair of dark trousers or jeans.",
        "Outerwear: your coat, plus the zip jacket for indoors.",
        "Accessories: the beanie, gloves, a scarf and the tote for day trips.",
        "Shoes: waterproof boots for outside and clean leather shoes for the evening."
      ] },
      { h: "Dressing for dinner", p: [
        "Mountain restaurants tend to be warm, so remove the outer layers when you arrive. The crewneck or zip jacket should be something you are happy to be seen in. Keep the palette tonal, choose shoes that are dry and clean, and leave the hat in your pocket at the table."
      ] },
      { h: "Keep the palette small", p: [
        "Everything above sits in one warm family, so you can pack five pieces and make nine outfits. If you want to see how the tones work together, read {{c:journal/how-to-wear-neutral-colours/|how to wear neutral colours}}. For a warmer climate, our {{c:journal/an-amalfi-and-portofino-summer-wardrobe/|Amalfi and Portofino summer capsule}} uses the same palette."
      ] }
    ]
  },

  {
    slug: "old-money-klader-dam-och-herr",
    lang: "sv", published: "2026-12-15",
    seoTitle: "Old money kläder: så bygger du garderoben",
    title: "Old money kläder för dam och herr: så bygger du garderoben",
    desc: "Old money kläder för dam och herr: palett, material och sju plagg för en lugn, tidlös look utan stora logotyper. Exempel i ekologisk bomull.",
    lede: "Old money handlar inte om märken. Det handlar om tyger, snitt och en palett som håller i tio år. Här är grunderna, och en garderob på sju plagg som fungerar för både dam och herr.",
    hero: { src: "assets/products/studio/amalfi-crewneck-natural-raw-front.jpg", w: 1200, h: 1600, alt: "Amalfi Crewneck i natural raw på vit bakgrund" },
    products: ["amalfi-crewneck-natural-raw", "milano-hoodie-latte", "sculpt-shoulder", "como-quarter-zip-desert-dust", "wordmark-tee-natural-raw", "signature-sweatpants-latte"],
    related: ["old-money-outfits-for-men", "quiet-luxury-essentials-for-women", "how-to-wear-neutral-colours", "lyxig-hoodie-dam-och-herr"],
    sections: [
      { h: "Vad old money-stil faktiskt är", p: [
        "Old money är en stil, inte ett märke. Den bygger på att kläderna ska se omsorgsfullt valda ut och hålla i många år, inte på att de ska synas på håll. Det betyder lugna färger, naturmaterial, ett rent snitt och ingen stor logotyp.",
        "Därför fungerar stilen lika bra på dam som på herr. Samma regler gäller: välj färre plagg, välj dem bättre och låt dem passa ihop."
      ] },
      { h: "Paletten: fyra toner räcker långt", fig: { src: "assets/products/studio/amalfi-crewneck-latte-flat-lay.jpg", w: 1200, h: 1600, alt: "Amalfi Crewneck i latte, flat lay på vit bakgrund" }, p: [
        "Håll dig till färger som ligger nära varandra: natural raw, latte, desert dust och heritage brown, med ivory som det ljusa i mitten. Då går allt att kombinera, och outfiten ser genomtänkt ut utan att du behöver tänka på det.",
        "Vill du gå djupare in i färgerna finns vår guide {{c:journal/how-to-wear-neutral-colours/|how to wear neutral colours}} (på engelska)."
      ] },
      { h: "Material före märke", p: [
        "Känn på tyget innan du läser lappen. En tung, borstad bomull faller fint och tål många tvättar. {{p:milano-hoodie-latte|Milano Hoodie}} och {{p:amalfi-crewneck-natural-raw|Amalfi Crewneck}} är gjorda av 100 % ekologisk bomull på 350 g/m², borstad, med ribbade muddar och nederkant. {{p:sculpt-shoulder|Portofino Polo}} är en piké i ekologisk bomull på 240 g/m².",
        "Tyngden spelar roll. Ett plagg som håller formen ser fortfarande välsittande ut efter många tvättar."
      ] },
      { h: "Sju plagg att bygga garderoben på", list: [
        "En sweatshirt: {{p:amalfi-crewneck-natural-raw|Amalfi Crewneck i natural raw}} är grunden. Den fungerar under en jacka, över en skjorta eller helt själv.",
        "En hoodie: {{p:milano-hoodie-latte|Milano Hoodie i latte}} för resor och helger, med dubbel huva, dragsko och kängurulomma.",
        "En polotröja: {{p:sculpt-shoulder|Portofino Polo i ivory}} med ribbad krage och tvåknappslist, i en mjuk piké.",
        "En quarter-zip: {{p:como-quarter-zip-desert-dust|Como Quarter-Zip i desert dust}} med mock-neck och kvartsdragkedja, i borstad ekologisk bomull och återvunnen polyester.",
        "En t-shirt: {{p:wordmark-tee-natural-raw|Positano Tee i natural raw}} i 215 g/m², löst skuren.",
        "Byxor: {{p:signature-sweatpants-latte|Capri Sweatpant i latte}} i borstad ekologisk bomull, med dragsko och ribbade benslut.",
        "En avslutning: {{p:cortina-beanie|Cortina Beanie}} i ribbstickat för kalla dagar, eller {{p:signature-tote-natural|Firenze Tote}} i ekologiskt bomullscanvas."
      ] },
      { h: "Så bär du det: dam", p: [
        "Håll det tonalt. Polon i ivory tillsammans med {{p:pleat-trouser|Capri Sweatpant i ivory}} ger en mjuk, ljus look. Lägg quarter-zippen över axlarna eller bär den under en lång kappa. Skor och väska får gärna vara i läder, i samma varma toner."
      ] },
      { h: "Så bär du det: herr", p: [
        "För herr börjar det med en välsittande sweatshirt eller quarter-zip i desert dust eller natural raw, mörka raka byxor och rena skor. Hoodien fungerar under en lång ullkappa om du håller huvan platt och färgerna nära varandra. Fler idéer finns i {{c:journal/old-money-outfits-for-men/|old money outfits for men}} (på engelska)."
      ] },
      { h: "Logotyper: små eller inga", p: [
        "Old money visar inte vem som har gjort plagget. ETTORE-loggan är liten och sitter på vänstra bröstet, på byxorna som ett diskret ordmärke högt på benet. Den är en signatur, inte en skylt."
      ] },
      { h: "Så tar du hand om plaggen", p: [
        "Följ alltid tvättråden i plagget och tvätta på låg temperatur. Torka plant så behåller tyget formen. Fler tips finns i {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|how to care for knitwear and sweatshirts}} (på engelska)."
      ] },
      { h: "Köp färre, bättre plagg", p: [
        "Alla plagg från ETTORE färdigställs på beställning och skickas fritt inom EU. Du har 14 dagars ångerrätt från att du fått ordern. Börja med ett plagg i en färg du redan bär och bygg ut därifrån. Se hela urvalet i {{c:collection/|kollektionen}}."
      ] }
    ]
  },
  {
    slug: "lyxig-hoodie-dam-och-herr",
    lang: "sv", published: "2026-12-15",
    seoTitle: "Lyxig hoodie: 6 saker att kolla innan du köper",
    title: "Lyxig hoodie för dam och herr: 6 saker att kolla innan du köper",
    desc: "Så hittar du en lyxig hoodie som håller: vikt, material, huva, muddar, passform och färg. Beige hoodie i ekologisk bomull för dam och herr.",
    lede: "En bra hoodie är plagget du bär oftast. Därför lönar det sig att veta vad som skiljer en lyxig hoodie från en vanlig. Här är sex saker att kolla, med Milano Hoodie som exempel.",
    hero: { src: "assets/products/studio/milano-hoodie-latte-front.jpg", w: 1200, h: 1600, alt: "Milano Hoodie i latte på vit bakgrund" },
    products: ["milano-hoodie-latte", "fiesole-zip-hoodie-taupe", "cortona-hoodie-navy", "milano-hoodie-natural-raw", "milano-hoodie-desert-dust", "milano-hoodie-heritage-brown"],
    related: ["how-to-choose-a-heavyweight-hoodie", "old-money-klader-dam-och-herr", "how-to-style-ettore", "how-to-care-for-knitwear-and-sweatshirts"],
    sections: [
      { h: "1. Vikten: gram per kvadratmeter", p: [
        "Tygets tyngd anges i g/m². Som tumregel är en hoodie under 250 g/m² ofta tunn, medan en som ligger kring 350 g/m² är riktigt tung. {{p:milano-hoodie-latte|Milano Hoodie}} väger 350 g/m². Det ger ett tyg som faller mjukt, håller formen och värmer utan att kännas stelt."
      ] },
      { h: "2. Materialet", p: [
        "Välj bomull som är borstad och mjuk mot kroppen. Milano Hoodie är gjord av 100 % ekologisk bomull, borstad. Den är inte blandad med syntet, så den andas och känns naturlig."
      ] },
      { h: "3. Huvan", fig: { src: "assets/products/studio/milano-hoodie-natural-raw-flat-lay.jpg", w: 1200, h: 1600, alt: "Milano Hoodie i natural raw, flat lay på vit bakgrund" }, p: [
        "Huvan avslöjar kvaliteten. Den ska ligga mjukt runt halsen och inte hänga slapp. Milano har dubbel huva med dragsko, så den behåller formen både uppe och nere."
      ] },
      { h: "4. Muddar och nederkant", p: [
        "Ribbade muddar och en ribbad nederkant gör att hoodien sitter rent vid handled och midja. Milano har det, och en stor kängurulomma där händerna får plats."
      ] },
      { h: "5. Passform", p: [
        "Mät en hoodie du redan gillar när den ligger platt och jämför med måtten under Storlek och passform på produktsidan. Är du mellan två storlekar: välj den där axelsömmen hamnar vid kanten av axeln."
      ] },
      { h: "6. Färg och logotyp", p: [
        "Letar du efter en beige hoodie? {{p:milano-hoodie-latte|Latte}} och {{p:milano-hoodie-natural-raw|natural raw}} är våra ljusa, beiga toner. {{p:milano-hoodie-desert-dust|Desert dust}} är en kallare sandton och {{p:milano-hoodie-heritage-brown|heritage brown}} är den mörkaste.",
        "ETTORE-loggan är liten och sitter på vänstra bröstet, i guld. En lyxig hoodie ska inte skylta, och det är just det som gör den enkel att bära både till jeans och till en lång kappa."
      ] },
      { h: "Så bär du den", p: [
        "Föredrar du hellång dragkedja eller avslappnat axelfall finns även {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie i taupe}} (och {{p:fiesole-zip-hoodie-natural-raw|natural raw}}) samt {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie i French Navy}} och {{p:cortona-hoodie-black|svart}} i 350 g/m² borstad ekologisk bomull.",
        "Håll färgerna nära varandra. Latte-hoodien tillsammans med {{p:signature-sweatpants-latte|Capri Sweatpant i latte}} ger en komplett, ton i ton-look som fungerar på resan, hemma och en vanlig fredag. Fler idéer finns i vår engelska guide {{c:journal/how-to-style-ettore/|how to style the ETTORE sweatshirt}}.",
        "Hela urvalet hittar du under {{c:collection/tops/|hoodies, sweatshirts och tees}}. Alla plagg färdigställs på beställning, skickas fritt inom EU och har 14 dagars ångerrätt."
      ] }
    ]
  },
  {
    slug: "how-to-choose-a-heavyweight-hoodie",
    published: "2026-12-15",
    seoTitle: "How to Choose a Heavyweight Hoodie: GSM, Fabric and Fit",
    title: "How to choose a heavyweight hoodie: GSM, fabric and fit",
    desc: "What GSM means, how heavy a heavyweight hoodie should be, and what to check in fabric, hood, ribbing and fit. With 350 g/m² organic cotton examples.",
    lede: "Weight is the first thing to check on a hoodie and the last thing most shops explain. This guide covers what g/m² means, what counts as heavyweight, and the details that separate a hoodie you keep from one you replace.",
    hero: { src: "assets/products/studio/milano-hoodie-desert-dust-front.jpg", w: 1200, h: 1600, alt: "Milano Hoodie in desert dust on a white background" },
    products: ["milano-hoodie-desert-dust", "cortona-hoodie-navy", "fiesole-zip-hoodie-taupe", "matera-hoodie-black", "alba-hoodie-black", "gubbio-crewneck-desert-dust"],
    related: ["lyxig-hoodie-dam-och-herr", "how-to-care-for-knitwear-and-sweatshirts", "how-to-style-ettore", "what-is-quiet-luxury-clothing"],
    sections: [
      { h: "What GSM means", p: [
        "GSM, or g/m², is the weight of one square metre of fabric. It is the simplest way to compare two hoodies that look the same in a photo. A higher number means more fabric in the same area: more warmth, more drape and usually more structure."
      ] },
      { h: "How heavy is heavyweight?", p: [
        "As a rule of thumb, fleece under about 250 g/m² is light, 250 to 300 g/m² is midweight, and around 350 g/m² or more is heavyweight. Weight is not the whole story, because the yarn and the finish matter too, but a heavyweight hoodie holds its line at the shoulder and hem instead of clinging.",
        "The {{p:milano-hoodie-desert-dust|Milano Hoodie}}, the dropped-shoulder {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie}} (in French Navy and {{p:cortona-hoodie-black|Black}}), the full-zip {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie}} (in Taupe and {{p:fiesole-zip-hoodie-natural-raw|Natural Raw}}), and the {{p:matera-hoodie-black|Matera Hoodie}} (also in {{p:matera-hoodie-off-white|Off White}}) are 350 g/m² brushed organic cotton. For a slightly lighter 300 g/m² women’s silhouette, the {{p:alba-hoodie-black|Alba Hoodie in Black}} and {{p:alba-hoodie-heather-grey|Cool Heather Grey}} keep the same clean drape, while the {{p:orvieto-crewneck-black|Orvieto Crewneck}} and {{p:amalfi-crewneck-latte|Amalfi Crewneck}} bring 350 g/m² weight to a classic crew neckline alongside the {{p:signature-sweatpants-latte|Capri Sweatpant}}."
      ] },
      { h: "Fabric: brushed organic cotton", fig: { src: "assets/products/studio/milano-hoodie-heritage-brown-flat-lay.jpg", w: 1200, h: 1600, alt: "Milano Hoodie in heritage brown, flat lay on a white background" }, p: [
        "Brushing raises the surface of the fabric on the inside, which makes a heavy cotton soft instead of stiff. Pure cotton also breathes well, which matters indoors. Organic cotton is grown without synthetic pesticides."
      ] },
      { h: "Five details to check", list: [
        "The hood: it should be double-layered, with a drawcord, so it keeps its shape when it is down. The Milano Hoodie has both.",
        "The rib: cuffs and hem should be ribbed and snug, so the hoodie sits cleanly at the wrist and waist.",
        "The pocket: a kangaroo pocket should be flat and roomy. A bulky one spoils the line.",
        "The logo: on a good hoodie it is small. The ETTORE logo sits on the left chest and nowhere else.",
        "The fit: measure one you already like, lay it flat and compare it with the size chart under Size & fit on the product page."
      ] },
      { h: "Weights across the ETTORE range", p: [
        "For comparison: the {{p:wordmark-tee-latte|Positano Tee}} is 215 g/m², the {{p:sorrento-tee-black|Sorrento Tee}}, the {{p:rapallo-tee-navy|Rapallo Heavyweight Tee}} and the {{p:sculpt-shoulder|Portofino Polo}} are 240 g/m², the {{p:gubbio-crewneck-desert-dust|Gubbio Crewneck}} (in Desert Dust and {{p:gubbio-crewneck-navy|French Navy}}) is 280 g/m², the {{p:como-quarter-zip-desert-dust|Como Quarter-Zip}} and the {{p:verona-zip-jacket-desert-dust|Verona Zip Jacket}} are 280 g/m², the {{p:curve-quarter-zip|Bellagio Quarter-Zip}} is about 290 g/m², and the {{p:signature-tote-natural|Firenze Tote}} canvas is 305 g/m². Hoodies, crewnecks and sweatpants are the heaviest at 350 g/m²."
      ] },
      { h: "Choosing a colour", p: [
        "Light colours such as latte and natural raw show the fabric and the brushed texture best. Desert dust and heritage brown are easier to wear every day. Our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}} shows how they combine."
      ] },
      { h: "Look after it", p: [
        "A heavyweight hoodie lasts when you wash it gently and dry it flat. Our guide to {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|caring for knitwear and sweatshirts}} explains how. You can see every hoodie in {{c:collection/tops/|the tops collection}}; each is finished to order, ships free within the EU and can be returned within 14 days."
      ] }
    ]
  },
  {
    slug: "what-is-quiet-luxury-clothing",
    published: "2026-12-15",
    seoTitle: "What Is Quiet Luxury Clothing? A Guide for Women and Men",
    title: "What is quiet luxury clothing? A guide for women and men",
    desc: "Quiet luxury clothing explained: the palette, fabrics, fit and logo rules, plus a starter wardrobe for women and men in organic cotton.",
    lede: "Quiet luxury is clothing that is expensive to make and cheap to explain: good fabric, a clean cut, a calm colour, and no loud logo. This guide sets out the rules, and a starter wardrobe for women and men.",
    hero: { src: "assets/products/studio/portofino-polo-ivory-front.jpg", w: 1200, h: 1600, alt: "Portofino Polo in ivory on a white background" },
    products: ["sculpt-shoulder", "curve-quarter-zip", "pleat-trouser", "como-quarter-zip-desert-dust", "amalfi-crewneck-natural-raw", "signature-sweatpants-latte"],
    related: ["quiet-luxury-essentials-for-women", "quiet-luxury-essentials-for-men", "old-money-klader-dam-och-herr", "how-to-wear-neutral-colours"],
    sections: [
      { h: "What does quiet luxury mean in clothing?", p: [
        "Quiet luxury is a way of dressing where quality does the talking. The clothes are made from good natural fabric, cut cleanly and kept in a narrow palette, so they look right for years rather than for one season. Branding is small or absent.",
        "It overlaps with old money style, but it is easier to start: you do not need a heritage wardrobe, only fewer and better pieces."
      ] },
      { h: "Five rules", list: [
        "Fabric first. Choose natural fibres with some weight: organic cotton at 240 to 350 g/m², piqué, brushed fleece.",
        "A narrow palette. Ivory, natural raw, latte, desert dust and heritage brown all sit next to each other, so every piece works with every other.",
        "A clean cut. Plain collars, ribbed cuffs, no extra pockets or trims.",
        "A small logo. If you can read it from across the street, it is not quiet. The ETTORE logo is small and sits on the left chest.",
        "Fewer pieces. Buy the one you will wear weekly, not three you will wear once."
      ] },
      { h: "A starter wardrobe for women", p: [
        "Start with the {{p:sculpt-shoulder|Portofino Polo in ivory}}, a soft piqué with a ribbed collar. Add the {{p:curve-quarter-zip|Bellagio Quarter-Zip in cocoa}}, with its gold-tone zip, and the {{p:pleat-trouser|Capri Sweatpant in ivory}}. Three pieces, one palette, and they dress up or down with the same shoes and bag. The {{c:journal/quiet-luxury-essentials-for-women/|quiet luxury essentials for women}} guide builds this into a full capsule."
      ] },
      { h: "A starter wardrobe for men", p: [
        "Start with the {{p:amalfi-crewneck-natural-raw|Amalfi Crewneck in natural raw}}, then add the {{p:como-quarter-zip-desert-dust|Como Quarter-Zip in desert dust}} and the {{p:signature-sweatpants-latte|Capri Sweatpant in latte}}. Our {{c:journal/quiet-luxury-essentials-for-men/|quiet luxury essentials for men}} capsule adds a jacket, a tee and a beanie."
      ] },
      { h: "Is quiet luxury the same as old money?", p: [
        "Not exactly. Old money is a look rooted in inherited, classic dress. Quiet luxury is the principle behind it, and it can be built today with new clothes. If you want the classic version, read {{c:journal/old-money-outfits-for-men/|old money outfits for men}}; in Swedish, {{c:journal/old-money-klader-dam-och-herr/|old money kläder för dam och herr}}."
      ] },
      { h: "Does quiet luxury have to be expensive?", p: [
        "It does not have to be extravagant, but it is not the cheapest end either. You are paying for fabric weight, finish and a cut that does not date. A useful test is cost per wear: a 350 g/m² hoodie worn every week for years costs less per wear than a thin one replaced each season."
      ] },
      { h: "Where to start", p: [
        "Pick one piece in a colour you already wear and build from there. Everything from ETTORE is finished to order, ships free within the EU and can be returned within 14 days. Browse the full {{c:collection/|collection}}."
      ] }
    ]
  },
  {
    slug: "how-to-choose-a-heavyweight-cotton-t-shirt",
    published: "2026-12-22",
    seoTitle: "How to Choose a Heavyweight Cotton T-Shirt: GSM, Boxy vs Classic Fit",
    title: "How to choose a heavyweight cotton T-shirt: GSM, boxy vs classic fit",
    desc: "A guide to heavyweight cotton T-shirts from 200 to 300 g/m²: boxy fit, relaxed fit and cropped silhouettes, plus how to choose the right weight and colour.",
    lede: "A good T-shirt should hold its line from morning to night without twisting, clinging or turning sheer. Weight in g/m², shoulder cut and collar rib decide whether a tee looks considered or disposable.",
    hero: { src: "assets/products/studio/taormina-boxy-tee-sand-front.jpg", w: 1200, h: 1600, alt: "ETTORE Taormina Boxy Tee in sand on a white background" },
    products: ["rapallo-tee-navy", "taormina-boxy-tee-sand", "sorrento-tee-desert-dust", "chiavari-tee-natural-raw", "pienza-tee-natural-raw", "wordmark-tee-natural-raw"],
    related: ["how-to-choose-a-heavyweight-hoodie", "how-to-wear-neutral-colours", "quiet-luxury-essentials-for-men", "quiet-luxury-essentials-for-women"],
    sections: [
      { h: "Why fabric weight (g/m²) matters on a T-shirt", p: [
        "Most high-street T-shirts are knitted at 150 to 170 g/m². They feel soft on the hanger and lose their shape after three washes. Stepping above 210 g/m² changes how the jersey hangs off the shoulder: it drapes cleanly, stays opaque in pale shades, and keeps a crisp neckline.",
        "Across the ETTORE collection, each weight has a clear role: 200 g/m² organic cotton rib for a close fit, 215 g/m² panel-washed organic jersey for an easy everyday drape, 240 g/m² heavyweight jersey for structure without bulk, and 300 g/m² cotton jersey for a sculptural boxy silhouette."
      ] },
      { h: "Boxy fit vs relaxed classic fit", list: [
        "Relaxed everyday drape (215 g/m²): the {{p:wordmark-tee-natural-raw|Positano Tee in Natural Raw}} and {{p:wordmark-tee-latte|Positano Tee in Latte}} use 100% organic cotton single jersey with a panel-washed finish and a brown ETTORE wordmark printed on the chest. Easy under jackets or worn alone.",
        "Dry-handfeel heavyweight organic cotton (240 g/m²): the {{p:rapallo-tee-navy|Rapallo Heavyweight Tee in French Navy}} and {{p:rapallo-tee-black|Black}} bring a crisp, structured drape that holds its shape through repeated wears.",
        "Structured heavyweight classic (240 g/m²): the {{p:sorrento-tee-desert-dust|Sorrento Tee in Desert Dust}}, {{p:sorrento-tee-natural-raw|Natural Raw}} and {{p:sorrento-tee-black|Black}} pair set-in sleeves with a 1×1 rib collar and a small ETTORE logo printed at the left chest. For cooler days, the {{p:varenna-long-sleeve-natural-raw|Varenna Long Sleeve Tee}} brings the same 240 g/m² organic jersey with ribbed cuffs.",
        "Heavyweight boxy fit (300 g/m²): the {{p:taormina-boxy-tee-sand|Taormina Boxy Tee in Sand}} and {{p:taormina-boxy-tee-black|Taormina Boxy Tee in Black}} have dropped shoulders and a wider body that stands slightly away from the torso. It wears almost like a light knit.",
        "Refined organic necklines for women (155 g/m²): the {{p:chiavari-tee-natural-raw|Chiavari V-Neck Tee in Natural Raw}} and {{p:chiavari-tee-navy|French Navy}}, alongside the {{p:pienza-tee-natural-raw|Pienza Scoop Neck Tee in Natural Raw}} and {{p:pienza-tee-black|Black}}, pair ring-spun combed organic cotton with a plain collar and a discreet left-chest ETTORE logo.",
        "Cropped and fitted silhouettes for women: the {{p:lerici-cropped-tee-bone|Lerici Cropped Tee in Bone}} and {{p:lerici-cropped-tee-washed-black|Washed Black}} use 240 g/m² garment-dyed carded cotton with a wide twin-stitched neck, while the {{p:camogli-rib-baby-tee-black|Camogli Rib Baby Tee in Black}} offers a slim 200 g/m² organic cotton rib."
      ] },
      { h: "Collar, seams and quiet branding", p: [
        "Check two details before buying any heavyweight tee: the collar rib and the back neck tape. A firm 1×1 or twin-stitched rib stops the neckline from waving after washing, and back neck tape keeps the shoulders from stretching on a hanger.",
        "Keep the front restrained. Every ETTORE tee carries a small printed ETTORE logo at the left chest (or the subtle wordmark on the Positano Tee) and nothing on the back, so it sits cleanly under an open overshirt, zip jacket or wool coat."
      ] },
      { h: "Building a three-tee rotation", p: [
        "Three weights cover the whole year: one pale natural raw or sand tee for warm weather paired with the {{p:lecce-shorts-charcoal|Lecce Shorts in Charcoal}} or {{p:lecce-shorts-ivory|Ivory}}, one desert dust or latte tee for tonal neutral outfits layered under the {{p:alba-hoodie-black|Alba Hoodie}}, {{p:matera-hoodie-off-white|Matera Hoodie}} or {{p:orvieto-crewneck-navy|Orvieto Crewneck}}, and one black or washed black tee for evenings. Carry daily essentials in the {{p:ostuni-tote-oyster|Ostuni Tote in Oyster}}. See how the tones pair in our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}}."
      ] },
      { h: "Care that preserves the weight", p: [
        "Wash heavyweight cotton at 30 °C, inside out, with similar colours. Reshape while damp and dry flat rather than tumble drying; heat shrinks cotton jersey and weakens the collar rib. Every piece in {{c:collection/tops/|the tops collection}} is finished to order, ships free within the EU and can be returned within 14 days."
      ] }
    ]
  },
  {
    slug: "quiet-luxury-accessories-caps-beanies-and-totes",
    published: "2026-12-22",
    seoTitle: "Quiet Luxury Accessories: Caps, Beanies, Bucket Hats and Canvas Totes",
    title: "Quiet luxury accessories: caps, beanies, bucket hats and canvas totes",
    desc: "Understated accessories that finish an outfit without loud branding: corduroy and organic cotton caps, rib-knit beanies, bucket hats and 305 g/m² canvas totes.",
    lede: "Accessories are where quiet outfits usually break down. One oversized emblem or shiny synthetic fabric undoes the calm of good cotton. Here is how to choose caps, beanies, bucket hats and totes that belong in a restrained wardrobe.",
    hero: { src: "assets/products/studio/bormio-cap-dark-brown-front.jpg", w: 1200, h: 1600, alt: "ETTORE Bormio Corduroy Cap in dark brown on a white background" },
    products: ["ostuni-tote-oyster", "ostuni-tote-black", "spoleto-beanie-black", "spoleto-beanie-navy", "bormio-cap-dark-brown", "stresa-cap-oyster"],
    related: ["what-is-quiet-luxury-clothing", "how-to-wear-neutral-colours", "what-to-wear-winter-weekend-cortina", "an-amalfi-and-portofino-summer-wardrobe"],
    sections: [
      { h: "The rule for understated accessories", p: [
        "Keep texture rich, hardware muted, and the logo small. Matte cotton twill, fine-wale corduroy, tight rib knit and heavy unbleached canvas age well and sit naturally beside brushed fleece and organic jersey. A low-profile crown and a discreet ETTORE logo at the front do more than any loud graphic."
      ] },
      { h: "Caps: corduroy and organic cotton twill", list: [
        "Textured depth: the {{p:bormio-cap-dark-brown|Bormio Corduroy Cap in Dark Brown}} pairs 100% cotton corduroy with an unstructured six-panel crown, a gold-coloured buckle and the ETTORE logo stitched at the front in old-gold thread. It anchors ivory, latte and camel coats.",
        "Clean everyday twill: the {{p:stresa-cap-oyster|Stresa Cap in Oyster}} and {{p:stresa-cap-black|Stresa Cap in Black}} are cut from 271 g/m² organic cotton twill with a low profile, a brass-coloured slider and the ETTORE logo stitched at the front. Oyster lifts dark outerwear; black stays effortless with grey and navy."
      ] },
      { h: "Beanies and bucket hats across seasons", list: [
        "Cold weather: the {{p:cortina-beanie|Cortina Beanie in Ivory}} brightens dark winter coats, while the {{p:spoleto-beanie-black|Spoleto Ribbed Beanie in Black}} and {{p:spoleto-beanie-navy|Navy}} pair a double-layer ribbed knit with a small cream ETTORE logo stitched on the cuff.",
        "Warm weather and travel: the {{p:ischia-bucket-hat-bone|Ischia Bucket Hat in Bone}}, {{p:ischia-bucket-hat-walnut|Walnut}} and {{p:ischia-bucket-hat-black|Black}} use light-to-mid weight 100% cotton with a stitched 5 cm brim, side eyelets and a small ETTORE logo printed at the front. Easy to pack flat for a weekend by the coast."
      ] },
      { h: "Canvas totes that hold their shape", p: [
        "A thin promotional tote collapses the moment you put a book or laptop inside. For an everyday carryall in stock now, the {{p:ostuni-tote-oyster|Ostuni Tote in Oyster}} and {{p:ostuni-tote-black|Ostuni Tote in Black}} use 272 g/m² certified organic cotton 3/1 twill with a 23-litre gusseted silhouette, finished with the ETTORE logo on the front and a small mark on the back. Our heavier 305 g/m² canvas {{p:signature-tote-natural|Firenze Tote in Natural}} and {{p:gaeta-tote-black|Gaeta Tote in Black}} follow the same restrained proportions.",
        "Choose Oyster or Natural alongside ivory, sand and desert dust; choose Black when your wardrobe leans on charcoal, navy and washed black."
      ] },
      { h: "Pairing accessories with the rest of your wardrobe", p: [
        "Match one tone rather than every tone. An oyster cap with natural raw fleece, or a dark brown corduroy cap with a latte crewneck and ivory sweatpants, feels deliberate without looking uniform. Browse every piece in {{c:collection/accessories/|the accessories collection}}—all finished to order with free EU shipping and 14-day returns."
      ] }
    ]
  },
  {
    "slug": "tidlosa-basplagg-ekologisk-bomull",
    "lang": "sv",
    "published": "2026-12-22",
    "seoTitle": "Tidlösa basplagg i tung ekologisk bomull: guide för dam och herr",
    "title": "Tidlösa basplagg i tung ekologisk bomull: så bygger du en avskalad garderob",
    "desc": "Så bygger du en avskalad garderob med tunga basplagg i ekologisk bomull för dam och herr: crewneck, hoodie, T-shirt och shorts som håller formen år efter år.",
    "lede": "En avskalad garderob vilar inte på många plagg, utan på rätt tyngd, lugna färger och en passform som håller sig snygg även efter dussintals tvättar. Här är basplaggen i ekologisk bomull som bär hela veckan.",
    "hero": {
      "src": "assets/products/studio/orvieto-crewneck-navy-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "Orvieto Crewneck i French Navy på vit bakgrund"
    },
    "products": [
      "orvieto-crewneck-navy",
      "orvieto-crewneck-black",
      "matera-hoodie-black",
      "matera-hoodie-off-white",
      "alba-hoodie-black",
      "alba-hoodie-heather-grey",
      "amalfi-crewneck-natural-raw",
      "sorrento-tee-natural-raw",
      "sorrento-tee-black",
      "lecce-shorts-charcoal",
      "lecce-shorts-ivory"
    ],
    "related": [
      "lyxiga-accessoarer-keps-mossa-tygvaska",
      "old-money-klader-dam-och-herr",
      "lyxig-hoodie-dam-och-herr",
      "how-to-choose-a-heavyweight-cotton-t-shirt"
    ],
    "sections": [
      {
        "h": "Varför tygets vikt avgör helhetsintrycket",
        "p": [
          "Skillnaden mellan ett vanligt basplagg och ett som ser skräddat ut syns redan på galgen: vikten i gram per kvadratmeter. Ett tunt tyg tappar snabbt formen runt krage och axlar, medan tung ekologisk bomull faller rakt och lugnt mot kroppen.",
          "För en T-shirt märks det direkt runt 240 g/m². För sweatshirts och hoodies ligger den riktigt stadiga nivån kring 300 till 350 g/m². Du behöver färre lager, och varje plagg kan bäras ensamt utan att se slarvigt ut."
        ]
      },
      {
        "h": "Crewneck: grunden i en lugn vardagsgarderob",
        "p": [
          "En kraftig crewneck är ofta det mest användbara plagget i garderoben. {{p:orvieto-crewneck-navy|Orvieto Crewneck i French Navy}} och {{p:orvieto-crewneck-black|svart}} är sydd i 100 % kammad ekologisk bomull (French terry) på 350 g/m², med nedhasad axel, kraftig 1×1-ribb och ren halsringning utan nacketikett. En liten krämfärgad ETTORE-logotyp är tryckt på vänstra bröstet och ryggen hålls helt ren.",
          "För ett något lättare mellanlager året runt finns {{p:gubbio-crewneck-desert-dust|Gubbio Crewneck i desert dust}} och {{p:gubbio-crewneck-navy|French Navy}} (280 g/m² ekologisk bomull). Föredrar du en tyngre borstad insida i ljusa toner finns {{p:amalfi-crewneck-natural-raw|Amalfi Crewneck i natural raw}} i 350 g/m² ekologisk bomull. Bär den över en vit T-shirt med mörka ullbyxor eller raka jeans, så har du en klädsel som fungerar från morgonmöte till middag."
        ]
      },
      {
        "h": "Hoodien: struktur för dam och herr",
        "fig": {
          "src": "assets/products/studio/matera-hoodie-off-white-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "Matera Hoodie i off white på vit bakgrund"
        },
        "p": [
          "När hoodien har rätt tyngd och rena detaljer slutar den kännas som träningsplagg. {{p:matera-hoodie-black|Matera Hoodie i svart}} och {{p:matera-hoodie-off-white|off white}} väger 350 g/m² i förtvättad ekologisk bomullsblandning med borstad insida, ton-i-ton-snören med metallavslut och en liten tryckt ETTORE-logotyp på vänstra bröstet.",
          "Vill du ha ett mer avslappnat axelfall eller dragkedja finns även {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie i French Navy}} och {{p:cortona-hoodie-black|svart}} samt {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie i taupe}} och {{p:fiesole-zip-hoodie-natural-raw|natural raw}} i 350 g/m² borstad ekologisk bomull.",
          "För dam som vill ha en något nättare längd och mjukare fall är {{p:alba-hoodie-black|Alba Hoodie i svart}} och {{p:alba-hoodie-heather-grey|cool heather grey}} ett självklart val. Den är sydd i 300 g/m² borstad ekologisk bomullsfleece med dubbel huva och ren rygg, enkel att bära under en lång kappa eller till kostymbyxor."
        ]
      },
      {
        "h": "Den tunga T-shirten som tål att bäras ensam",
        "p": [
          "En bra T-shirt ska aldrig bli genomskinlig eller vrida sig i sidsömmen. {{p:rapallo-tee-navy|Rapallo Heavyweight Tee i French Navy}} och {{p:rapallo-tee-black|svart}} (240 g/m² ekologisk bomull) ger en torr, krispig struktur, medan {{p:chiavari-tee-natural-raw|Chiavari V-Neck Tee}} och {{p:pienza-tee-natural-raw|Pienza Scoop Neck Tee}} erbjuder rena dammodeller i 100 % ekologisk kammad bomull. Även {{p:sorrento-tee-natural-raw|Sorrento Tee i natural raw}} och {{p:sorrento-tee-black|svart}} är gjord i 100 % ekologisk bomull på 240 g/m² med avslappnad passform, stadig ribbkrage och en liten tryckt ETTORE-logotyp på vänstra bröstet.",
          "Under vintern fungerar den som ett rent första lager under crewneck eller kavaj; under våren och sommaren bär den hela siluetten på egen hand."
        ]
      },
      {
        "h": "Mjuka shorts för varma dagar och resor",
        "fig": {
          "src": "assets/products/studio/alba-hoodie-heather-grey-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "Alba Hoodie i cool heather grey på vit bakgrund"
        },
        "p": [
          "Även lediga dagar mår bra av samma lugna färgskala. {{p:lecce-shorts-charcoal|Lecce Shorts i charcoal}} och {{p:lecce-shorts-ivory|ivory}} är plagginfärgade bomullsshorts på 220 g/m² med mjuk fleeceinsida, fickor i jersey och en liten tryckt ETTORE-logotyp vid vänstra benslutet. Matcha ivory med natural raw eller svart, och charcoal med grått eller marinblått."
        ]
      },
      {
        "h": "Bygg en kapsel på fem plagg",
        "list": [
          "En mörk crewneck: Orvieto Crewneck i French Navy eller svart för dagar då du vill se klädd men avslappnad ut.",
          "En ljus sweatshirt eller hoodie: Matera Hoodie i off white eller Amalfi Crewneck i natural raw som lättar upp mörka ytterplagg.",
          "En vardagshoodie för lager-på-lager: Alba Hoodie i cool heather grey eller svart under ullkappa eller trenchcoat.",
          "Två tunga T-shirts: Sorrento Tee i natural raw och svart som alltid passar under resten av garderoben.",
          "Ett ledigt sommar- och reseplagg: Lecce Shorts i charcoal eller ivory för helger, flyg och varma dagar."
        ]
      },
      {
        "h": "Färre plagg, bättre skötsel",
        "p": [
          "Alla plagg från ETTORE färdigställs på beställning och skickas med fri frakt inom EU och 14 dagars ångerrätt. Tvätta svalt, undvik torktumlare och låt plaggen torka plant så håller både tyngd och form säsong efter säsong. Utforska hela urvalet i {{c:collection/|kollektionen}} eller läs vår guide om {{c:journal/lyxig-hoodie-dam-och-herr/|hur du väljer en lyxig hoodie}}."
        ]
      }
    ]
  },
  {
    "slug": "lyxiga-accessoarer-keps-mossa-tygvaska",
    "lang": "sv",
    "published": "2026-12-22",
    "seoTitle": "Lyxiga accessoarer: stilren keps, stickad mössa och kraftig tygväska",
    "title": "Lyxiga accessoarer för en avskalad stil: keps, stickad mössa och tygväska",
    "desc": "Guide till avskalade accessoarer för dam och herr: kraftig tygväska i ekologisk bomullstwill, stilren keps, stickad mössa och solhatt utan stora logotyper.",
    "lede": "Accessoarerna är ofta det första ögat fäster vid — och det enklaste sättet att förstöra eller lyfta en avskalad klädsel. Här är hur du väljer tygväska, keps, mössa och bucket hat med lugn proportion och diskret signatur.",
    "hero": {
      "src": "assets/products/studio/ostuni-tote-oyster-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "Ostuni Tote i oyster på vit bakgrund"
    },
    "products": [
      "ostuni-tote-oyster",
      "ostuni-tote-black",
      "spoleto-beanie-black",
      "spoleto-beanie-navy",
      "bormio-cap-dark-brown",
      "stresa-cap-oyster",
      "stresa-cap-black",
      "cortina-beanie",
      "ischia-bucket-hat-bone",
      "ischia-bucket-hat-black",
      "ischia-bucket-hat-walnut"
    ],
    "related": [
      "tidlosa-basplagg-ekologisk-bomull",
      "old-money-klader-dam-och-herr",
      "quiet-luxury-accessories-caps-beanies-and-totes",
      "what-to-wear-winter-weekend-cortina"
    ],
    "sections": [
      {
        "h": "Den kraftiga tygväskan som rymmer hela dagen",
        "p": [
          "En tunn reklamkasse tappar formen så fort du lägger i en dator. En riktig tygväska ska vara vävd i tät twill med plan botten så att den står stadigt och hänger rakt över axeln.",
          "{{p:ostuni-tote-oyster|Ostuni Tote i oyster}} och {{p:ostuni-tote-black|svart}} är sydd i 100 % GOTS- och OCS-certifierad ekologisk bomullstwill (272 g/m²) med 23 liters volym, stabil botten och 63 cm långa axelband som sitter bekvämt även över en tjock kappa. Framsidan bär ETTORE-logotypen och ordmärket tryckt i espressobrunt eller varmt gräddvitt, med en liten tryckt logotyp på baksidan."
        ]
      },
      {
        "h": "Kepsen: låg profil och naturmaterial",
        "fig": {
          "src": "assets/products/studio/bormio-cap-dark-brown-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "Bormio Corduroy Cap i mörkbrun manchester på vit bakgrund"
        },
        "p": [
          "Det som gör en keps tidlös är en ostrukturerad, låg kulle som formar sig naturligt efter huvudet — aldrig en hög, stel front. Materialet gör resten av jobbet.",
          "För höst och vinter ger {{p:bormio-cap-dark-brown|Bormio Corduroy Cap i mörkbrun manchester}} (100 % bomull) en varm textur med guldfärgat metallspänne baktill och en liten broderad ETTORE-logotyp i antikguld. Föredrar du slät bomullstwill året runt är {{p:stresa-cap-oyster|Stresa Cap i oyster}} och {{p:stresa-cap-black|svart}} gjord i 100 % ekologisk bomullstwill på 271 g/m² med mässingsfärgat spänne och en diskret broderad ETTORE-logotyp fram."
        ]
      },
      {
        "h": "Stickad mössa med ren uppvikning",
        "fig": {
          "src": "assets/products/studio/spoleto-beanie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "Spoleto Ribbed Beanie i svart på vit bakgrund"
        },
        "p": [
          "En bra vintermössa ska värma utan att bli bylsig och ha en ribbstickning som ligger tätt mot pannan. {{p:spoleto-beanie-black|Spoleto Ribbed Beanie i svart}} och {{p:spoleto-beanie-navy|marinblått}} är dubbelstickad i mjuk återvunnen garnblandning med formad kulle och en liten krämfärgad ETTORE-logotyp broderad mitt på uppviket.",
          "Vill du istället ljusa upp en mörk vinterrock ger {{p:cortina-beanie|Cortina Beanie i ivory}} en ljus, skarp kontrast i tät dubbelstickad ribb med broderad logotyp på kanten."
        ]
      },
      {
        "h": "Bucket hat för sol och resor",
        "p": [
          "Till sommaren och resan är en ren bomullshatt ett lugnare alternativ till keps. {{p:ischia-bucket-hat-bone|Ischia Bucket Hat i bone}}, {{p:ischia-bucket-hat-black|svart}} och {{p:ischia-bucket-hat-walnut|walnut}} är sydd i 100 % bomull med förstärkt 5 cm brätte, diskreta lufthål i sidan och en liten tryckt ETTORE-logotyp fram. Den är enkel att vika ner i en {{p:ostuni-tote-oyster|Ostuni Tote}} utan att tappa formen."
        ]
      },
      {
        "h": "Så kombinerar du accessoarer utan att det blir för mycket",
        "list": [
          "Håll dig till en enda liten signatur per outfit: matchar du keps och väska, låt resten av kläderna vara enfärgade och lugna.",
          "Upprepa en färg från skorna eller rocken: Bormio Corduroy Cap i mörkbrunt till bruna skinnskor, eller Spoleto Ribbed Beanie i marinblått till en mörk ullrock.",
          "Ljus accessoar på mörk bas: Ostuni Tote i oyster eller Stresa Cap i oyster lyfter en helsvart eller marinblå siluett direkt.",
          "Undvik blänkande detaljer och stora tryck — matta tyger i bomull, manchester och tät ribb åldras bäst."
        ]
      },
      {
        "h": "Se alla accessoarer i lager",
        "p": [
          "Samtliga accessoarer ovan finns i lager, färdigställs på beställning och skickas med fri frakt inom EU och 14 dagars ångerrätt. Utforska hela utbudet under {{c:collection/accessories/|accessoarer}} eller läs vår guide till {{c:journal/tidlosa-basplagg-ekologisk-bomull/|tidlösa basplagg i tung ekologisk bomull}}."
        ]
      }
    ]
  },
  {
    "slug": "heavyweight-organic-zip-hoodies-weight-hardware-fit",
    "published": "2026-12-23",
    "seoTitle": "Heavyweight organic zip hoodies: weight, hardware and fit",
    "title": "Heavyweight Organic Zip Hoodies: Weight, Hardware and Fit",
    "desc": "How to choose a luxury organic cotton zip hoodie: fabric weight in g/m², metal zip hardware, structured hoods and how to layer a full-zip cleanly.",
    "lede": "A full-zip hoodie is harder to get right than a pullover. When the fabric is too light or the zip tape ripples, it reads as gym wear immediately. Here is what separates a quiet, structured organic cotton zip hoodie from an ordinary one.",
    "hero": {
      "src": "assets/products/studio/fiesole-zip-hoodie-taupe-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Fiesole Zip Hoodie in taupe"
    },
    "minutes": 5,
    "products": [
      "fiesole-zip-hoodie-taupe",
      "fiesole-zip-hoodie-natural-raw",
      "cortona-hoodie-navy",
      "cortona-hoodie-black",
      "gubbio-crewneck-desert-dust",
      "rapallo-tee-black",
      "sestriere-sweatpant-black",
      "ostuni-tote-oyster"
    ],
    "related": [
      "how-to-choose-a-heavyweight-hoodie",
      "how-to-choose-a-heavyweight-cotton-t-shirt",
      "what-is-quiet-luxury-clothing",
      "how-to-care-for-knitwear-and-sweatshirts"
    ],
    "sections": [
      {
        "h": "Why 350 g/m² is the sweet spot for a full-zip",
        "p": [
          "Because a full-zip hoodie opens down the centre, the front panels need enough density to hang straight rather than folding inward. Below 280 g/m², the zip track tends to wave after a few washes. Around 350 g/m², brushed organic cotton fleece carries its own weight cleanly — structured enough to wear open like a light jacket, yet soft enough to layer under an overcoat.",
          "The {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie in taupe}} and {{p:fiesole-zip-hoodie-natural-raw|natural raw}} are cut from 350 g/m² brushed fleece (85% organic ring-spun combed cotton, 15% recycled polyester) so the front stays flat and the hood holds a clean arch at the collar."
        ]
      },
      {
        "h": "Hardware: the quiet details you notice up close",
        "p": [
          "Cheap zip hoodies give themselves away at the hardware: shiny plastic teeth, loose pullers and unlined eyelets. Look instead for a brushed metal zip set into tonal tape, metal-tipped drawcords and a double-layered self-fabric hood that sits neatly when worn down.",
          "On the {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie}}, every metal detail is matte and restrained, paired with a small printed ETTORE logo in espresso brown at the left chest so nothing competes with the line of the zip."
        ]
      },
      {
        "h": "Full-zip vs pullover vs mid-weight crewneck",
        "list": [
          "Choose a full-zip like the Fiesole Zip Hoodie when you want an easy top layer over a heavyweight tee for travel, studio days or mild weather.",
          "Choose a relaxed pullover like the Cortona Relaxed Hoodie (100% organic cotton, 350 g/m²) in French navy or black when you want a cleaner, unbroken front under a wool coat.",
          "Choose a 280 g/m² mid-weight sweatshirt like the Gubbio Crewneck in desert dust or French navy when you want the same calm drape without a hood."
        ]
      },
      {
        "h": "Three clean ways to layer a heavyweight zip hoodie",
        "p": [
          "Wear the {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie in taupe}} open over the {{p:rapallo-tee-black|Rapallo Heavyweight Tee in black}} (240 g/m² dry-handfeel organic cotton) with {{p:sestriere-sweatpant-black|Sestriere Sweatpants in black}} for an unforced travel uniform that still looks sharp off the train.",
          "For a lighter tonal look, pair the {{p:fiesole-zip-hoodie-natural-raw|Fiesole Zip Hoodie in natural raw}} with dark navy trousers or tailored wool and carry the {{p:ostuni-tote-oyster|Ostuni Tote in oyster}}. Prefer a pullover silhouette? The {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie in French navy}} and {{p:cortona-hoodie-black|black}} offer the same 350 g/m² weight in pure 100% organic cotton, while the {{p:gubbio-crewneck-desert-dust|Gubbio Crewneck in desert dust}} slips effortlessly under a blazer."
        ]
      },
      {
        "h": "Looking after zip hardware in the wash",
        "p": [
          "Always close the zip completely and turn the hoodie inside out before washing at 30 °C on a gentle cycle. An open metal zip can catch the knit of lighter garments in the drum. Reshape flat on a towel and air dry to keep the zip tape straight and the fleece plush for years. Read our full {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|knitwear and sweatshirt care guide}} or browse all {{c:collection/tops/|organic cotton tops}}."
        ]
      }
    ]
  },
  {
    "slug": "quiet-luxury-dam-tidlosa-basplagg-ekologisk-bomull",
    "lang": "sv",
    "published": "2026-12-23",
    "seoTitle": "Quiet luxury för dam: tidlösa basplagg i ekologisk bomull",
    "title": "Quiet luxury för dam: tidlösa basplagg i ekologisk bomull",
    "desc": "Guide till quiet luxury för dam: hur du bygger en avskalad kapselgarderob i ekologisk bomull med V-ringade och rundringade toppar, tunga hoodies och sköna byxor.",
    "lede": "Quiet luxury handlar inte om att äga mer, utan om att varje basplagg i garderoben har rätt fall, lugn färg och material som håller säsong efter säsong. Här är nyckelplaggen i ekologisk bomull som gör vardagen enkel att klä.",
    "hero": {
      "src": "assets/products/studio/chiavari-tee-natural-raw-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Chiavari V-Neck Tee i natural raw"
    },
    "minutes": 5,
    "products": [
      "chiavari-tee-natural-raw",
      "chiavari-tee-navy",
      "pienza-tee-natural-raw",
      "pienza-tee-black",
      "alba-hoodie-black",
      "alba-hoodie-heather-grey",
      "gubbio-crewneck-navy",
      "pleat-trouser",
      "ostuni-tote-black",
      "spoleto-beanie-navy"
    ],
    "related": [
      "tidlosa-basplagg-ekologisk-bomull",
      "old-money-klader-dam-och-herr",
      "lyxig-hoodie-dam-och-herr",
      "lyxiga-accessoarer-keps-mossa-tygvaska"
    ],
    "sections": [
      {
        "h": "Börja med halsringningen: V-ringat och öppet rundringat",
        "p": [
          "En vanlig miss i en minimalistisk damgarderob är att varje T-shirt har exakt samma höga, täta krage. En mjuk V-ringning eller en öppen rundringning ger genast ett luftigare, mer skräddat uttryck under kavaj, kappa eller stickat.",
          "{{p:chiavari-tee-natural-raw|Chiavari V-Neck Tee i natural raw}} och {{p:chiavari-tee-navy|French navy}} är sydda i 100 % ekologisk kammad bomull (155 g/m²) med ren, mjukt ribbad V-ringning och diskret tryckt ETTORE-logotyp på vänster bröst. Föredrar du rundringning ger {{p:pienza-tee-natural-raw|Pienza Scoop Neck Tee i natural raw}} och {{p:pienza-tee-black|svart}} en mjuk, öppen linje som fungerar lika bra instoppad i kostymbyxor som till mjuka byxor hemma."
        ]
      },
      {
        "h": "Ett tungt mellanlager som håller formen",
        "p": [
          "När T-shirten sitter på plats behöver garderoben ett stadigt lager ovanpå. För en avslappnad siluett som ändå känns klädd är {{p:alba-hoodie-black|Alba Hoodie i svart}} och {{p:alba-hoodie-heather-grey|cool heather grey}} (300 g/m² ekologisk bomullsfleece med sänkt axel och dubbelsydd huva) ett självklart val för dam.",
          "Vill du ha ett renare uttryck utan huva under en ullrock ger {{p:gubbio-crewneck-navy|Gubbio Crewneck i French navy}} (280 g/m² ekologisk bomullsfleece) ett lugnt fall med klassisk isydd ärm och liten tryckt logotyp i gräddvitt."
        ]
      },
      {
        "h": "Byxor och accessoarer som binder ihop helheten",
        "p": [
          "Kombinera mörka överdelar med ljusa byxor för tydlig kontrast: {{p:pleat-trouser|Capri Sweatpant i ivory}} (350 g/m² borstad ekologisk bomull) tillsammans med {{p:chiavari-tee-navy|Chiavari V-Neck Tee i French navy}} eller {{p:alba-hoodie-black|Alba Hoodie i svart}} skapar en lugn, exklusiv helhet på under en minut.",
          "Avsluta med en enda avskalad accessoar — till exempel {{p:ostuni-tote-black|Ostuni Tote i svart}} i kraftig ekologisk bomullstwill (272 g/m²) till vardags, eller {{p:spoleto-beanie-navy|Spoleto Ribbed Beanie i marinblått}} med liten broderad ETTORE-logotyp under kallare dagar."
        ]
      },
      {
        "h": "Fyra tumregler för en kapselgarderob som alltid fungerar",
        "list": [
          "Håll paletten till 3–4 lugna toner (natural raw, ivory, French navy, svart och ljusgrått) så att alla plagg passar med varandra.",
          "Variera tygets vikt: tunn, mjuk 155 g/m² jersey närmast kroppen och 280–350 g/m² borstad fleece som ytter- eller mellanlager.",
          "Välj matta tyger och diskret märkning istället för stora tryck — det är detaljerna och passformen som bär plagget.",
          "Låt varje plagg färdigställas med omtanke och vårda det i 30 °C utan torktumlare så behåller bomullen både färg och struktur."
        ]
      },
      {
        "h": "Utforska damkollektionen",
        "p": [
          "Alla plagg färdigställs på beställning och skickas med fri spårbar frakt inom EU samt 14 dagars ångerrätt. Se hela {{c:collection/women/|damkollektionen}} eller läs vidare i vår guide om {{c:journal/tidlosa-basplagg-ekologisk-bomull/|tidlösa basplagg i tung ekologisk bomull}}."
        ]
      }
    ]
  },
  {
    "slug": "heavyweight-quarter-zip-collar-weight-fit",
    "published": "2026-12-24",
    "seoTitle": "The heavyweight quarter-zip: collar, fabric weight and fit",
    "title": "The Heavyweight Quarter-Zip: Collar Structure, Fabric Weight and Fit",
    "desc": "What separates a refined quarter-zip from sportswear: collar height and structure, brushed cotton fleece weight (237–280 g/m²), zip hardware and how to size it cleanly.",
    "lede": "A quarter-zip sits in the narrow space between knitwear and a sweatshirt. When the collar holds its line and the fleece has real weight, it replaces a blazer over a white tee. Here is what to look for before you choose one.",
    "hero": {
      "src": "assets/products/studio/como-quarter-zip-desert-dust-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Como Quarter-Zip in desert dust"
    },
    "minutes": 5,
    "products": [
      "como-quarter-zip-desert-dust",
      "asolo-quarter-zip-black",
      "asolo-quarter-zip-grey-melange",
      "curve-quarter-zip",
      "verona-zip-jacket-desert-dust",
      "fiesole-zip-hoodie-taupe",
      "fiesole-zip-hoodie-natural-raw"
    ],
    "related": [
      "how-to-style-ettore-quarter-zip",
      "heavyweight-organic-zip-hoodies-weight-hardware-fit",
      "quiet-luxury-essentials-for-men",
      "how-to-care-for-knitwear-and-sweatshirts"
    ],
    "sections": [
      {
        "h": "Why the collar decides everything",
        "p": [
          "The first thing people notice on a quarter-zip is the collar. On a thin fleece, a half-open zip makes the neck fold forward and lose its shape within an hour. A well-cut mock neck or stand collar uses double-layered fabric or dense rib so the two halves frame the collarbone evenly when worn open, and sit cleanly upright when zipped.",
          "Our {{p:como-quarter-zip-desert-dust|Como Quarter-Zip in desert dust}} is cut from 280 g/m² brushed organic cotton (85% organic cotton, 15% recycled polyester) with a neat mock-neck collar that stays composed over a T-shirt or fine shirt. For a deeper, warmer tone, the {{p:curve-quarter-zip|Bellagio Quarter-Zip in cocoa}} pairs the same 280 g/m² cotton-faced fleece with a ribbed collar, twill neck tape and a metal zip."
        ]
      },
      {
        "h": "Fabric weight: 237 g/m² vs 280 g/m² and when to wear each",
        "p": [
          "Weight in grams per square metre (g/m²) tells you how a quarter-zip drapes and how much warmth it carries across seasons:",
          "Around 235–240 g/m² is the sweet spot for indoor wear, travel and layering under an overcoat without bulk. The {{p:asolo-quarter-zip-black|Asolo Quarter-Zip in black}} and {{p:asolo-quarter-zip-grey-melange|Asolo Quarter-Zip in grey melange}} use 237 g/m² cotton-faced fleece with a stand collar, tonal zip and a small tonal-contrast ETTORE logo at the left chest.",
          "At 280 g/m², brushed organic cotton fleece holds its own silhouette as a standalone top layer from autumn through spring. Both the {{p:como-quarter-zip-desert-dust|Como Quarter-Zip}} and the {{p:curve-quarter-zip|Bellagio Quarter-Zip}} sit at 280 g/m² — substantial enough to smooth the line over the shoulders while staying comfortable indoors."
        ]
      },
      {
        "h": "Hardware, seams and quiet branding",
        "list": [
          "Zipper tone: a matching tonal zip (as on the Asolo Quarter-Zip) disappears into the garment for a minimal, monochrome line; a brushed metal zip (as on the Bellagio Quarter-Zip) adds quiet contrast against deep cocoa.",
          "Cuffs and hem: dense 1×1 rib keeps the sleeves neatly seated at the wrist and stops the waist from flaring out.",
          "Restrained mark: one small ETTORE logo at the left chest — crisp and discreet on every piece — with nothing on the back so the silhouette stays uninterrupted."
        ]
      },
      {
        "h": "When to step up to a full-zip layer",
        "p": [
          "If you want the same clean stand-collar architecture with the option to wear the piece completely open, look to the {{p:verona-zip-jacket-desert-dust|Verona Zip Jacket in desert dust}} — cut in the same 280 g/m² brushed organic cotton with welt pockets and a full-length metal zip.",
          "For colder weekends or a heavier outer layer, the {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie in taupe}} and {{p:fiesole-zip-hoodie-natural-raw|natural raw}} step up to 350 g/m² organic brushed fleece with brushed metal hardware and a double-layered hood."
        ]
      },
      {
        "h": "Fit and care notes",
        "p": [
          "A quarter-zip looks sharpest in a medium or slightly relaxed fit where the shoulder seam meets the edge of the shoulder and the hem lands just below the waistband. Check the flat garment measurements in centimetres on each product page before ordering, and wash inside out at 30 °C with the zip closed so the teeth never catch the cotton face. Explore all zip layers in the {{c:collection/tops/|Tops & Knitwear collection}}, or read {{c:journal/how-to-style-ettore-quarter-zip/|five ways to style an ETTORE quarter-zip}}."
        ]
      }
    ]
  },
  {
    "slug": "ekologisk-bomull-och-tygvikt-guide",
    "lang": "sv",
    "published": "2026-12-24",
    "seoTitle": "Ekologisk bomull och tygvikt (g/m²): guide till plagg som håller",
    "title": "Ekologisk bomull och tygvikt: så väljer du plagg som håller formen",
    "desc": "Vad g/m² betyder på T-shirts, crewnecks och hoodies i ekologisk bomull: jämför 155, 180, 240, 280 och 350 g/m² för att välja rätt fall, säsong och livslängd.",
    "lede": "Två bomullsplagg kan se likadana ut på galgen men kännas helt olika efter fem tvättar. Skillnaden sitter i fiberkvaliteten och tygets vikt i gram per kvadratmeter (g/m²). Här är guiden som gör det enkelt att välja rätt.",
    "hero": {
      "src": "assets/products/studio/gubbio-crewneck-desert-dust-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Gubbio Crewneck i desert dust"
    },
    "minutes": 5,
    "products": [
      "rapallo-tee-black",
      "mantova-tee-natural-raw",
      "pienza-tee-natural-raw",
      "chiavari-tee-navy",
      "gubbio-crewneck-desert-dust",
      "orvieto-crewneck-navy",
      "cortona-hoodie-navy",
      "volterra-hoodie-desert-dust",
      "alba-hoodie-black",
      "matera-hoodie-off-white"
    ],
    "related": [
      "quiet-luxury-dam-tidlosa-basplagg-ekologisk-bomull",
      "old-money-klader-dam-och-herr",
      "lyxig-hoodie-dam-och-herr",
      "how-to-care-for-knitwear-and-sweatshirts"
    ],
    "sections": [
      {
        "h": "Vad betyder egentligen g/m²?",
        "p": [
          "Tygvikt mäts i gram per kvadratmeter (g/m² eller GSM). Ju högre siffra, desto tätare stickat eller borstat är tyget. Högre vikt är inte automatiskt bättre i varje läge — en tunn 155 g/m² jersey faller mjukt under kavaj och kofta, medan en 350 g/m² hoodie bär upp sin egen siluett som ytterlager.",
          "När bomullen dessutom är ekologisk och kammad (ring-spun combed) tas de kortaste fibrerna bort innan garnet spinns. Resultatet blir en jämnare yta som noppar mindre och behåller både färg och struktur längre."
        ]
      },
      {
        "h": "T-shirts: 155, 180 eller 240 g/m²",
        "list": [
          "155 g/m² — lätt och följsam för lager på lager. Våra damtoppar {{p:pienza-tee-natural-raw|Pienza Scoop Neck Tee i natural raw}} och {{p:chiavari-tee-navy|Chiavari V-Neck Tee i French navy}} är stickade i 100% kammad ekologisk bomull på 155 g/m², perfekta närmast kroppen eller under en öppen stickad tröja.",
          "180 g/m² — balanserad vardagsvikt året runt. {{p:mantova-tee-natural-raw|Mantova Tee i natural raw}} (180 g/m², förkrympt och mjuktvättad) ger en ren, rak linje utan att kännas vare sig tunn eller stel.",
          "240 g/m² — tung jersey med krispig, torr handkänsla. {{p:rapallo-tee-black|Rapallo Heavyweight Tee i svart}} i 240 g/m² ekologisk bomull har rejäl 1×1-ribb i halsringningen och faller arkitektoniskt på egen hand."
        ]
      },
      {
        "h": "Crewnecks: 280 g/m² mot 350 g/m²",
        "p": [
          "För en klassisk crewneck som fungerar inomhus hela året och glider lätt under kappa är 280 g/m² borstad ekologisk fleece ett tryggt val. {{p:gubbio-crewneck-desert-dust|Gubbio Crewneck i desert dust}} (85% ekologisk bomull, 15% återvunnen polyester) ger mjuk insida och nätt passform vid axel och midja.",
          "Vill du istället ha ett tyngre, mer skulpturalt fall väljer du 350 g/m² French terry. {{p:orvieto-crewneck-navy|Orvieto Crewneck i French navy}} är stickad i 100% ekologisk bomull på 350 g/m² med nedhasade axlar och djup ribb i ärmslut och nederkant."
        ]
      },
      {
        "h": "Hoodies: 280, 300 eller 350 g/m²",
        "p": [
          "En bra hoodie känns direkt i huvan och muddarna. Vid 280 g/m² får du en smidig allround-hoodie som {{p:volterra-hoodie-desert-dust|Volterra Hoodie i desert dust}} med dubbelfodrad huva. Vid 300 g/m² ger {{p:alba-hoodie-black|Alba Hoodie i svart}} en något mer strukturerad, kvinnlig mid-length-siluett.",
          "För maximal tyngd och värme ligger 350 g/m² i topp: både {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie i French navy}} (100% ekologisk bomull, avslappnad passform) och {{p:matera-hoodie-off-white|Matera Hoodie i off white}} (350 g/m² förkrympt borstad fleece med metallavslut på snörena) håller formen år efter år. Samtliga plagg bär en liten, diskret tryckt ETTORE-logotyp på vänster bröst och är helt rena på ryggen."
        ]
      },
      {
        "h": "Så får du ekologisk bomull att hålla formen",
        "list": [
          "Tvätta i 30 °C ut och in med liknande färger så skonas både ytan och den tryckta logotypen.",
          "Undvik torktumlare — plantorka eller hängtorka på bred galge så slipper muddar och axelsömmar dra sig.",
          "Låt plagget vila ett dygn mellan användningarna; naturfibrer rätar ut sig av sig själva i frisk luft."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg hos ETTORE färdigställs på beställning inom EU och levereras med fri spårbar frakt samt 14 dagars ångerrätt. Utforska hela {{c:collection/|kollektionen}}, eller gå direkt till {{c:collection/men/|herr}} och {{c:collection/women/|dam}}."
        ]
      }
    ]
  },
  {
    "slug": "how-to-build-a-neutral-menswear-capsule-wardrobe",
    "published": "2026-12-24",
    "seoTitle": "How to build a neutral menswear capsule wardrobe: five core pieces",
    "title": "How to Build a Neutral Menswear Capsule Wardrobe (Five Core Pieces)",
    "desc": "A neutral menswear capsule wardrobe built from five core pieces in organic cotton: a heavyweight tee, a crewneck, a relaxed hoodie, a zip layer and sweatpants, all in quiet tones.",
    "lede": "A capsule wardrobe is not about owning less for its own sake. It is about choosing a few well-made pieces in colours that agree with each other, so that getting dressed in the morning takes no thought at all. For men, five pieces in neutral tones are enough to begin.",
    "hero": {
      "src": "assets/products/studio/gubbio-crewneck-navy-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Gubbio Crewneck in French navy"
    },
    "minutes": 5,
    "products": [
      "rapallo-tee-black",
      "rapallo-tee-navy",
      "mantova-tee-natural-raw",
      "mantova-tee-navy",
      "gubbio-crewneck-desert-dust",
      "gubbio-crewneck-navy",
      "cortona-hoodie-navy",
      "cortona-hoodie-black",
      "fiesole-zip-hoodie-natural-raw",
      "fiesole-zip-hoodie-taupe",
      "como-quarter-zip-desert-dust",
      "sestriere-sweatpant-black",
      "sestriere-sweatpant-grey-melange",
      "sestriere-sweatpant-navy",
      "ostuni-tote-oyster",
      "ostuni-tote-black"
    ],
    "related": [
      "quiet-luxury-essentials-for-men",
      "old-money-outfits-for-men",
      "how-to-wear-neutral-colours",
      "heavyweight-quarter-zip-collar-weight-fit"
    ],
    "sections": [
      {
        "h": "Start with the colours, not the clothes",
        "p": [
          "The reason a capsule works is simple: every piece goes with every other piece. Neutral colours make that possible. Natural raw, desert dust, taupe, grey melange, French navy and black sit quietly together, so a tee, a crewneck and a pair of sweatpants chosen on different days still read as one wardrobe.",
          "Keep the palette to three or four tones. If you mostly wear dark colours, French navy and black with natural raw as the light note is an easy base. If you prefer warmer shades, desert dust and taupe bring softness without looking styled. Our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}} goes through the combinations in more detail."
        ]
      },
      {
        "h": "One: the T-shirt",
        "p": [
          "Everything starts here, worn on its own or under every layer above it. A good capsule tee has a collar that keeps its shape and a fabric with enough weight to fall straight.",
          "The {{p:rapallo-tee-navy|Rapallo Heavyweight Tee in French navy}} and {{p:rapallo-tee-black|Rapallo Heavyweight Tee in black}} are cut from 240 g/m² organic cotton jersey with a substantial ribbed collar and a relaxed unisex silhouette. For a lighter, softer everyday tee, the {{p:mantova-tee-natural-raw|Mantova Tee in natural raw}} and {{p:mantova-tee-navy|Mantova Tee in French navy}} use fabric-washed 180 g/m² organic cotton with a neat ribbed crew neck."
        ]
      },
      {
        "h": "Two: the crewneck",
        "p": [
          "The crewneck is the piece you reach for most: over a tee at home, under a coat outside, and tidy enough for dinner. Look for a clean collar, set-in or lightly dropped shoulders and ribbing that holds the hem.",
          "The {{p:gubbio-crewneck-desert-dust|Gubbio Crewneck in desert dust}} and {{p:gubbio-crewneck-navy|Gubbio Crewneck in French navy}} are made from 280 g/m² brushed organic cotton fleece with classic set-in sleeves, a weight that works indoors all year and layers easily under outerwear."
        ]
      },
      {
        "h": "Three: the relaxed hoodie",
        "p": [
          "A hoodie earns its place in a capsule when it looks considered rather than sporty: a double-layered hood, tonal drawcords and a fabric heavy enough to hold its line.",
          "The {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie in French navy}} and {{p:cortona-hoodie-black|Cortona Relaxed Hoodie in black}} are cut from 350 g/m² organic cotton brushed fleece with dropped shoulders and wide ribbed cuffs and hem. Wear it with tailored trousers and leather shoes and it reads as relaxed, not casual."
        ]
      },
      {
        "h": "Four: the zip layer",
        "p": [
          "A zip layer gives you a collar and a sense of structure without a jacket. It is the piece that turns the same tee and sweatpants into something you could wear to lunch.",
          "The {{p:fiesole-zip-hoodie-natural-raw|Fiesole Zip Hoodie in natural raw}} and {{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie in taupe}} use 350 g/m² brushed organic cotton fleece with a full-length metal zip and a double-layered hood, so it works as a light outer layer. If you prefer a cleaner neckline, the {{p:como-quarter-zip-desert-dust|Como Quarter-Zip in desert dust}} has a mock-neck collar in 280 g/m² brushed organic cotton. Our guide to the {{c:journal/heavyweight-quarter-zip-collar-weight-fit/|heavyweight quarter-zip}} explains what to look for in the collar and hardware."
        ]
      },
      {
        "h": "Five: the sweatpants",
        "p": [
          "The fifth piece is the one that makes the capsule comfortable. Sweatpants look refined when the fabric is dense, the leg is straight and the waistband sits flat.",
          "The {{p:sestriere-sweatpant-navy|Sestriere Sweatpant in navy}}, {{p:sestriere-sweatpant-black|Sestriere Sweatpant in black}} and {{p:sestriere-sweatpant-grey-melange|Sestriere Sweatpant in grey melange}} are made from tightly knit 288 g/m² cotton-faced fleece with a ribbed waistband, flat drawstrings and cuffed legs, and carry a small ETTORE logo high on the left leg."
        ]
      },
      {
        "h": "How the five pieces work together",
        "list": [
          "Monday: Rapallo Heavyweight Tee with Sestriere Sweatpants in the same dark tone.",
          "Office day without a suit: Mantova Tee under the Como Quarter-Zip, with tailored trousers.",
          "Weekend: Gubbio Crewneck over a tee, with Sestriere Sweatpants and a wool coat.",
          "Travel: Cortona Relaxed Hoodie or Fiesole Zip Hoodie as the layer you keep on.",
          "Add the {{p:ostuni-tote-oyster|Ostuni Tote in oyster}} or {{p:ostuni-tote-black|Ostuni Tote in black}}, in certified organic cotton twill, to carry the day."
        ]
      },
      {
        "h": "Looking after the capsule",
        "p": [
          "Fewer, better pieces last longer when they are cared for. Wash at 30 °C inside out with similar colours, avoid the tumble dryer and let each piece rest between wears. Our guide on {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|caring for knitwear and sweatshirts}} covers the details."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with complimentary tracked shipping within the EU and 14-day returns. Browse the {{c:collection/men/|men's collection}}, or read more about {{c:journal/quiet-luxury-essentials-for-men/|quiet luxury essentials for men}}."
        ]
      }
    ]
  },
  {
    "slug": "herrklader-i-neutrala-farger-fem-basplagg",
    "lang": "sv",
    "published": "2026-12-24",
    "seoTitle": "Herrkläder i neutrala färger: fem basplagg i ekologisk bomull",
    "title": "Herrkläder i neutrala färger: fem basplagg i ekologisk bomull",
    "desc": "Bygg en tidlös herrgarderob med fem basplagg i neutrala färger och ekologisk bomull: tung T-shirt, crewneck, avslappnad hoodie, zip-lager och mjukisbyxor som passar ihop.",
    "lede": "En garderob i neutrala färger handlar inte om att äga lite, utan om att välja få, välgjorda plagg som passar ihop. För herrar räcker fem basplagg i ekologisk bomull för att komma långt: allt går att kombinera, och inget känns daterat nästa säsong.",
    "hero": {
      "src": "assets/products/studio/rapallo-tee-navy-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Rapallo Heavyweight Tee i French navy"
    },
    "minutes": 5,
    "products": [
      "rapallo-tee-navy",
      "rapallo-tee-black",
      "mantova-tee-natural-raw",
      "mantova-tee-navy",
      "gubbio-crewneck-navy",
      "gubbio-crewneck-desert-dust",
      "cortona-hoodie-black",
      "cortona-hoodie-navy",
      "fiesole-zip-hoodie-taupe",
      "fiesole-zip-hoodie-natural-raw",
      "como-quarter-zip-desert-dust",
      "sestriere-sweatpant-grey-melange",
      "sestriere-sweatpant-navy",
      "sestriere-sweatpant-black",
      "ostuni-tote-oyster",
      "ostuni-tote-black"
    ],
    "related": [
      "old-money-klader-dam-och-herr",
      "tidlosa-basplagg-ekologisk-bomull",
      "ekologisk-bomull-och-tygvikt-guide",
      "how-to-build-a-neutral-menswear-capsule-wardrobe"
    ],
    "sections": [
      {
        "h": "Börja med färgerna",
        "p": [
          "Det som gör en kapselgarderob enkel är att varje plagg passar med alla andra. Neutrala färger gör det möjligt. Natural raw, desert dust, taupe, ljusgrått, French navy och svart ligger nära varandra i ton, så en T-shirt, en crewneck och ett par mjukisbyxor som köpts vid olika tillfällen ser ändå ut att höra ihop.",
          "Håll dig till tre eller fyra toner. Klär du dig mest i mörkt är French navy och svart med natural raw som ljus kontrast en trygg grund. Gillar du varmare nyanser ger desert dust och taupe mjukhet utan att se stylat ut."
        ]
      },
      {
        "h": "Ett: T-shirten",
        "p": [
          "Allt börjar här, antingen buren för sig eller under alla lager ovanför. En bra bas-T-shirt har en halsringning som behåller formen och ett tyg med tillräcklig tyngd för att falla rakt.",
          "{{p:rapallo-tee-navy|Rapallo Heavyweight Tee i French navy}} och {{p:rapallo-tee-black|Rapallo Heavyweight Tee i svart}} är gjorda i 240 g/m² ekologisk bomullsjersey med kraftig ribbad halsringning och avslappnad unisex-passform. Vill du ha en lättare vardags-T-shirt är {{p:mantova-tee-natural-raw|Mantova Tee i natural raw}} och {{p:mantova-tee-navy|Mantova Tee i French navy}} gjorda i mjuktvättad ekologisk bomull på 180 g/m² med nätt ribbad rundhals."
        ]
      },
      {
        "h": "Två: crewnecken",
        "p": [
          "Crewnecken är plagget man tar fram oftast: över en T-shirt hemma, under kappan ute och prydlig nog för middag. Leta efter en ren halsringning, isydda eller lätt nedhasade axlar och ribb som håller nederkanten.",
          "{{p:gubbio-crewneck-navy|Gubbio Crewneck i French navy}} och {{p:gubbio-crewneck-desert-dust|Gubbio Crewneck i desert dust}} är gjorda i 280 g/m² borstad ekologisk bomullsfleece med klassiska isydda ärmar, en vikt som fungerar inomhus året runt och lätt går under ytterkläder."
        ]
      },
      {
        "h": "Tre: den avslappnade hoodien",
        "p": [
          "En hoodie hör hemma i en tidlös garderob när den ser genomtänkt ut snarare än sportig: dubbelfodrad huva, ton i ton-snören och ett tyg som är tungt nog att hålla linjen.",
          "{{p:cortona-hoodie-black|Cortona Relaxed Hoodie i svart}} och {{p:cortona-hoodie-navy|Cortona Relaxed Hoodie i French navy}} är gjorda i 350 g/m² borstad ekologisk bomullsfleece med nedhasade axlar och bred ribb i ärmslut och nederkant. Med kostymbyxor och läderskor blir den avslappnad, inte slarvig."
        ]
      },
      {
        "h": "Fyra: ziplagret",
        "p": [
          "Ett lager med dragkedja ger krage och struktur utan kavaj. Det är plagget som gör samma T-shirt och mjukisbyxor till något du kan bära till lunch.",
          "{{p:fiesole-zip-hoodie-taupe|Fiesole Zip Hoodie i taupe}} och {{p:fiesole-zip-hoodie-natural-raw|Fiesole Zip Hoodie i natural raw}} är gjorda i 350 g/m² borstad ekologisk bomullsfleece med hellång metalldragkedja och dubbelfodrad huva, så den fungerar som ett lätt ytterplagg. Föredrar du en renare halsringning har {{p:como-quarter-zip-desert-dust|Como Quarter-Zip i desert dust}} en ståkrage i 280 g/m² borstad ekologisk bomull."
        ]
      },
      {
        "h": "Fem: mjukisbyxorna",
        "p": [
          "Det femte plagget är det som gör garderoben bekväm. Mjukisbyxor ser eleganta ut när tyget är tätt, benet rakt och midjan ligger plant.",
          "{{p:sestriere-sweatpant-grey-melange|Sestriere Sweatpant i grey melange}}, {{p:sestriere-sweatpant-navy|Sestriere Sweatpant i navy}} och {{p:sestriere-sweatpant-black|Sestriere Sweatpant i svart}} är gjorda i tätt stickad fleece på 288 g/m² med ribbad midja, platta snören och muddar vid bensluten, och har en liten ETTORE-logotyp högt på vänster ben."
        ]
      },
      {
        "h": "Så kombinerar du de fem plaggen",
        "list": [
          "Vardag: Rapallo Heavyweight Tee med Sestriere Sweatpant i samma mörka ton.",
          "Kontorsdag utan kostym: Mantova Tee under Como Quarter-Zip, med kostymbyxor.",
          "Helg: Gubbio Crewneck över en T-shirt, med Sestriere Sweatpant och en ullkappa.",
          "Resa: Cortona Relaxed Hoodie eller Fiesole Zip Hoodie som lagret du behåller på.",
          "Lägg till {{p:ostuni-tote-oyster|Ostuni Tote i oyster}} eller {{p:ostuni-tote-black|Ostuni Tote i svart}}, i certifierad ekologisk bomullstwill, för att bära med dig dagen."
        ]
      },
      {
        "h": "Skötsel som får plaggen att hålla",
        "p": [
          "Färre, bättre plagg håller längre när de vårdas rätt. Tvätta i 30 °C ut och in med liknande färger, undvik torktumlare och låt varje plagg vila mellan användningarna. Läs mer i vår guide om {{c:journal/ekologisk-bomull-och-tygvikt-guide/|ekologisk bomull och tygvikt}}."
        ]
      },
      {
        "h": "Utforska herrkollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se hela {{c:collection/men/|herrkollektionen}} eller läs vidare om {{c:journal/old-money-klader-dam-och-herr/|old money-kläder för dam och herr}}."
        ]
      }
    ]
  },
  {
    "slug": "how-to-layer-a-boxy-tee-long-sleeve-and-hoodie",
    "published": "2026-12-24",
    "seoTitle": "How to layer a boxy tee, long sleeve and hoodie in neutrals",
    "title": "How to Layer a Boxy Tee, Long Sleeve and Hoodie: A Three-Layer Neutral Uniform",
    "desc": "A practical guide to layering a boxy tee, a relaxed long sleeve tee and an organic cotton hoodie in ivory, espresso, black and French navy, finished with sweatpants or a polo.",
    "lede": "Three layers, chosen well, do more for a winter wardrobe than a rail of single pieces. A boxy tee at the base, a relaxed long sleeve over it and a clean hoodie on top give you warmth you can adjust through the day, in colours that already agree with one another.",
    "hero": {
      "src": "assets/products/studio/parma-long-sleeve-espresso-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Parma Long Sleeve Tee in espresso, front view on white"
    },
    "minutes": 5,
    "products": [
      "treviso-boxy-tee-ivory",
      "treviso-boxy-tee-black",
      "parma-long-sleeve-ivory",
      "parma-long-sleeve-espresso",
      "bergamo-hoodie-black",
      "bergamo-hoodie-navy",
      "pleat-trouser",
      "tropea-sweatpant-espresso",
      "sculpt-shoulder"
    ],
    "related": [
      "how-to-wear-neutral-colours",
      "how-to-build-a-neutral-menswear-capsule-wardrobe",
      "how-to-choose-a-heavyweight-cotton-t-shirt",
      "how-to-choose-a-heavyweight-hoodie"
    ],
    "sections": [
      {
        "h": "Why three layers work",
        "p": [
          "Layering is less about adding bulk and more about controlling weight. Each layer should be a little heavier, or at least a little roomier, than the one beneath it, so the outfit keeps a clean line from the collar down.",
          "A tee, a long sleeve and a hoodie follow that order naturally. The tee sits close at the neck, the long sleeve adds warmth along the arms, and the hoodie finishes the silhouette with a hood and a little more structure. Worn together they suit a cold morning; as the day warms, the hoodie comes off and the look still holds."
        ]
      },
      {
        "h": "Layer one: the boxy tee",
        "fig": {
          "src": "assets/products/studio/treviso-boxy-tee-ivory-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Treviso Boxy Tee in ivory, front view on white"
        },
        "p": [
          "The base layer should have a collar that keeps its shape, because it is the part that shows at the neckline of everything above it. A boxy cut gives a little room through the body, which keeps the layers above from pulling.",
          "The {{p:treviso-boxy-tee-ivory|Treviso Boxy Tee in ivory}} and {{p:treviso-boxy-tee-black|Treviso Boxy Tee in black}} are women's boxy tees in 207 g/m² garment-dyed cotton, with a relaxed, slightly cropped body, dropped shoulders and a ribbed crew neck. In ivory, the collar reads as a soft light line under darker layers; in black, it disappears neatly beneath a black hoodie."
        ]
      },
      {
        "h": "Layer two: the relaxed long sleeve",
        "p": [
          "The middle layer is the one you will wear most often on its own, so it should look finished without anything over it. A relaxed fit leaves space for the tee underneath without looking loose.",
          "The {{p:parma-long-sleeve-ivory|Parma Long Sleeve Tee in ivory}} and {{p:parma-long-sleeve-espresso|Parma Long Sleeve Tee in espresso}} use the same 207 g/m² garment-dyed cotton as the Treviso, in a classic, relaxed fit with ribbed cuffs and a ribbed crew neck. Espresso is the warm anchor of the palette: it sits easily with ivory, black and French navy."
        ]
      },
      {
        "h": "Layer three: the hoodie",
        "fig": {
          "src": "assets/products/studio/bergamo-hoodie-navy-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Bergamo Hoodie in French navy, front view on white"
        },
        "p": [
          "The top layer sets the tone of the outfit. A hoodie with side pockets rather than a front pouch keeps the front flat and uncluttered, which matters when there are already two layers beneath it.",
          "The {{p:bergamo-hoodie-black|Bergamo Hoodie in black}} and {{p:bergamo-hoodie-navy|Bergamo Hoodie in French navy}} are made from 280 g/m² brushed fleece of organic cotton and recycled polyester, with a regular unisex fit, set-in sleeves, a double-layered hood with flat drawcords and slanted side seam pockets. The weight is enough for winter under a coat, and light enough to wear indoors."
        ]
      },
      {
        "h": "Choosing the colours",
        "p": [
          "Keep the three layers within a narrow range. Tonal dressing, where each layer is close in colour to the next, looks the most considered. Contrast works too, as long as it is deliberate: one light layer against two dark ones, never three competing shades.",
          "Our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}} covers the wider palette."
        ],
        "list": [
          "Light and warm: Treviso Boxy Tee in ivory under Parma Long Sleeve Tee in ivory, with Bergamo Hoodie in French navy on top.",
          "Deep and tonal: Treviso Boxy Tee in black under Parma Long Sleeve Tee in espresso, with Bergamo Hoodie in black.",
          "Soft contrast: Treviso Boxy Tee in ivory under Parma Long Sleeve Tee in espresso, with Bergamo Hoodie in French navy.",
          "Two layers for milder days: Parma Long Sleeve Tee in ivory with Bergamo Hoodie in black, the ivory collar showing at the neck."
        ]
      },
      {
        "h": "Finishing the look below",
        "p": [
          "The lower half should be as quiet as the layers above. Sweatpants in the same family of colours keep the outfit relaxed and coherent.",
          "The {{p:pleat-trouser|Capri Sweatpant in ivory}}, in brushed organic cotton at 350 g/m², pairs naturally with the ivory tee and long sleeve. For the darker combinations, the {{p:tropea-sweatpant-espresso|Tropea Sweatpant in espresso}} continues the warm brown tone of the Parma Long Sleeve Tee."
        ]
      },
      {
        "h": "A collar instead of a tee",
        "p": [
          "When the day calls for something sharper, swap the boxy tee for a polo and keep the long sleeve or hoodie as the outer layer. The {{p:sculpt-shoulder|Portofino Polo in ivory}}, in 240 g/m² organic cotton piqué with a ribbed collar, shows a neat collar above the neckline of a hoodie and works under a coat."
        ]
      },
      {
        "h": "Fit and proportion",
        "list": [
          "Let the collar of the base layer sit flat and visible; if it bunches, the layer above is too tight at the neck.",
          "The Treviso Boxy Tee is slightly cropped, so it pairs best with high or mid-rise sweatpants.",
          "Keep sleeves in order: the long sleeve cuff should extend to or just past the hoodie cuff, never disappear inside it.",
          "Take your usual size in all three pieces; the Treviso can be sized down for a closer fit."
        ]
      },
      {
        "h": "Care for layered cotton",
        "p": [
          "Wash each piece at 30 °C inside out with similar colours, and dry flat or on a hanger away from direct heat. Garment-dyed cotton keeps its depth of colour longer when it is washed less often and aired between wears. More detail is in our guide to {{c:journal/how-to-care-for-knitwear-and-sweatshirts/|caring for knitwear and sweatshirts}}."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with complimentary tracked shipping within the EU and 14-day returns. Browse the {{c:collection/|full collection}}, or read how to build {{c:journal/how-to-build-a-neutral-menswear-capsule-wardrobe/|a neutral menswear capsule wardrobe}}."
        ]
      }
    ]
  },
  {
    "slug": "lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie",
    "lang": "sv",
    "published": "2026-12-24",
    "seoTitle": "Lager på lager: T-shirt, långärmad och hoodie",
    "title": "Lager på lager i neutrala färger: T-shirt, långärmad och hoodie",
    "desc": "En guide till att klä sig lager på lager med en boxig T-shirt, en långärmad T-shirt och en hoodie i ekologiska och neutrala toner, med rätt passform och proportioner.",
    "lede": "Att klä sig lager på lager handlar om balans: varje lager ska ligga lugnt över det under, och färgerna ska höra ihop. Med en boxig T-shirt innerst, en långärmad T-shirt i mitten och en hoodie ytterst får du värme som går att anpassa under dagen, utan att siluetten blir tung.",
    "hero": {
      "src": "assets/products/studio/treviso-boxy-tee-ivory-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Treviso Boxy Tee i ivory, framifrån mot vit bakgrund"
    },
    "minutes": 5,
    "products": [
      "treviso-boxy-tee-ivory",
      "treviso-boxy-tee-black",
      "parma-long-sleeve-ivory",
      "parma-long-sleeve-espresso",
      "bergamo-hoodie-black",
      "bergamo-hoodie-navy",
      "amalfi-crewneck-latte",
      "milano-hoodie-latte"
    ],
    "related": [
      "herrklader-i-neutrala-farger-fem-basplagg",
      "ekologisk-bomull-och-tygvikt-guide",
      "lyxig-hoodie-dam-och-herr",
      "quiet-luxury-dam-tidlosa-basplagg-ekologisk-bomull"
    ],
    "sections": [
      {
        "h": "Börja med ordningen på lagren",
        "p": [
          "Den enklaste regeln är att gå från lätt till tyngre. Det innersta lagret ska vara tunt och ha en krage som håller formen, eftersom det är den som syns i halsen. Mellanlagret ger värme längs armarna, och det yttersta lagret avslutar siluetten.",
          "När varje lager är något rymligare än det under slipper tyget strama, och plaggen faller rakt."
        ]
      },
      {
        "h": "Lager ett: den boxiga T-shirten",
        "p": [
          "{{p:treviso-boxy-tee-ivory|Treviso Boxy Tee i ivory}} och {{p:treviso-boxy-tee-black|Treviso Boxy Tee i svart}} är boxiga T-shirts för dam i garment-dyed bomull på 207 g/m², med en avslappnad, något kortare kropp, nedhasade axlar och ribbad rundhals. Ivory ger en mjuk, ljus linje i halsen under mörkare lager, medan svart försvinner diskret under en svart hoodie."
        ]
      },
      {
        "h": "Lager två: den långärmade T-shirten",
        "fig": {
          "src": "assets/products/studio/parma-long-sleeve-ivory-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Parma Long Sleeve Tee i ivory, framifrån mot vit bakgrund"
        },
        "p": [
          "Mellanlagret bärs ofta för sig självt, så det ska se färdigt ut även utan något över. {{p:parma-long-sleeve-ivory|Parma Long Sleeve Tee i ivory}} och {{p:parma-long-sleeve-espresso|Parma Long Sleeve Tee i espresso}} är gjorda i samma garment-dyed bomull på 207 g/m², med klassisk, avslappnad passform, ribbade muddar och ribbad rundhals. Espresso är palettens varma ankare och fungerar lika bra med ivory som med svart och marinblått."
        ]
      },
      {
        "h": "Lager tre: hoodien",
        "fig": {
          "src": "assets/products/studio/bergamo-hoodie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Bergamo Hoodie i svart, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:bergamo-hoodie-black|Bergamo Hoodie i svart}} och {{p:bergamo-hoodie-navy|Bergamo Hoodie i marinblått}} är gjorda i borstad fleece på 280 g/m² av ekologisk bomull och återvunnen polyester, med normal unisexpassform, dubblerad huva med platta snören och snedställda sidfickor i sömmen i stället för magficka. Den släta framsidan håller helheten ren när det redan finns två lager under.",
          "Vill du ha en tyngre känsla är {{p:milano-hoodie-latte|Milano Hoodie i latte}}, i borstad ekologisk bomull på 350 g/m² med dubblerad huva, ett varmare ytterlager i en ljus, mjuk ton."
        ]
      },
      {
        "h": "Crewnecken som lugnt mellanlager",
        "p": [
          "En crewneck kan ersätta den långärmade T-shirten när det är kallare. {{p:amalfi-crewneck-latte|Amalfi Crewneck i latte}}, i borstad ekologisk bomull på 350 g/m² med ribbad hals, muddar och nederkant, bärs över en T-shirt och under en kappa, och latte ligger nära ivory i ton."
        ]
      },
      {
        "h": "Färger som hör ihop",
        "list": [
          "Ljust och varmt: Treviso Boxy Tee i ivory under Parma Long Sleeve Tee i ivory, med Bergamo Hoodie i marinblått överst.",
          "Mörkt och ton i ton: Treviso Boxy Tee i svart under Parma Long Sleeve Tee i espresso, med Bergamo Hoodie i svart.",
          "Mjuk kontrast: Treviso Boxy Tee i ivory under Parma Long Sleeve Tee i espresso, med Bergamo Hoodie i marinblått.",
          "Ljusa neutrala toner: Amalfi Crewneck i latte över Treviso Boxy Tee i ivory, med Milano Hoodie i latte när det blir kallt."
        ]
      },
      {
        "h": "Passform och proportioner",
        "list": [
          "Låt kragen på det innersta lagret ligga plant och synas; om den veckar sig är lagret ovanför för trångt i halsen.",
          "Treviso Boxy Tee är något kortare och passar därför bäst med byxor i hög eller mellanhög midja.",
          "Håll ordning på ärmarna: mudden på den långärmade T-shirten ska nå fram till eller strax förbi hoodiens mudd.",
          "Välj din vanliga storlek i alla tre plaggen; Treviso kan tas en storlek mindre för en närmare passform."
        ]
      },
      {
        "h": "Skötsel",
        "p": [
          "Tvätta plaggen i 30 °C ut och in med liknande färger och låt dem torka plant eller på galge. Garment-dyed bomull behåller sin djupa färg längre om den tvättas mer sällan och vädras mellan användningarna. Läs mer i vår guide om {{c:journal/ekologisk-bomull-och-tygvikt-guide/|ekologisk bomull och tygvikt}}."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se hela {{c:collection/|kollektionen}} eller läs om {{c:journal/herrklader-i-neutrala-farger-fem-basplagg/|herrkläder i neutrala färger}}."
        ]
      }
    ]
  },
  {
    "slug": "mock-neck-henley-and-polo-elevated-necklines-for-minimalist-wardrobes",
    "lang": "en",
    "published": "2026-12-25",
    "seoTitle": "Mock Neck, Henley and Polo: Elevated Necklines",
    "title": "Mock Neck, Henley and Polo: Elevated Necklines for Minimalist Wardrobes",
    "desc": "How to dress up a neutral wardrobe without a blazer: mock neck, henley, polo and quarter-zip necklines in quiet tones, paired with relaxed sweatpants.",
    "lede": "A blazer is not the only way to make a simple outfit look considered. Often the difference sits at the neckline. A collar that stands, a placket with a few buttons or a quarter zip gives a plain top a finished line, so the rest of the outfit can stay relaxed and neutral.",
    "hero": {
      "src": "assets/products/studio/modena-mock-neck-tee-bone-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Modena Mock Neck Tee in Bone, front view on white"
    },
    "products": [
      "modena-mock-neck-tee-bone",
      "modena-mock-neck-tee-black",
      "urbino-henley-heather-bone",
      "urbino-henley-black",
      "sculpt-shoulder",
      "como-quarter-zip-desert-dust",
      "pavia-long-sleeve-pocket-tee-bone",
      "pavia-long-sleeve-pocket-tee-black",
      "signature-sweatpants-latte",
      "tropea-sweatpant-ivory",
      "tropea-sweatpant-espresso"
    ],
    "related": [
      "how-to-layer-a-boxy-tee-long-sleeve-and-hoodie",
      "how-to-build-a-neutral-menswear-capsule-wardrobe",
      "how-to-style-ettore-quarter-zip",
      "how-to-wear-neutral-colours"
    ],
    "sections": [
      {
        "h": "Why the neckline does the work",
        "p": [
          "On a plain crew-neck tee, the eye travels straight down to the hem. A higher or structured neckline stops it at the collar, which frames the face and gives the top a clear shape. That is why a mock neck or a polo can look dressed even with soft trousers and flat shoes.",
          "The rule is simple: the more relaxed the rest of the outfit, the cleaner the neckline should be. Keep colours close, let the fabric hold its form, and leave the collar as the one detail that speaks."
        ]
      },
      {
        "h": "The mock neck: the most formal of the relaxed tops",
        "fig": {
          "src": "assets/products/studio/modena-mock-neck-tee-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Modena Mock Neck Tee in Black, front view on white"
        },
        "p": [
          "A short, ribbed collar that stands just above the base of the neck reads almost like a fine knit. {{p:modena-mock-neck-tee-bone|The Modena Mock Neck Tee in Bone}} and {{p:modena-mock-neck-tee-black|Black}} are cut from 220 g/m² cotton piqué with a relaxed unisex fit and a taped neck, so the collar keeps its line through the day. A discreet ETTORE logo is printed at the left chest.",
          "Wear Bone with ivory or latte trousers for a soft, tonal look, or Black with charcoal when you want something sharper. Either way, the collar does what a shirt collar would, without the stiffness."
        ]
      },
      {
        "h": "The henley: softer, with a little ease",
        "fig": {
          "src": "assets/products/studio/urbino-henley-heather-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Urbino Henley in Heather Bone, front view on white"
        },
        "p": [
          "A henley has no collar, but the slim button placket gives the neckline structure. {{p:urbino-henley-heather-bone|The Urbino Henley in Heather Bone}} and {{p:urbino-henley-black|Black}} are made from a 156 g/m² cotton blend with a relaxed unisex fit and dyed-to-match buttons, so the placket stays quiet.",
          "Keep the buttons closed for a neat line, or open the top one at home or on a warm day. Heather Bone is a warm, pale neutral that sits easily next to ivory, latte and bone."
        ]
      },
      {
        "h": "The polo: a collar for lunch and dinner",
        "fig": {
          "src": "assets/products/studio/portofino-polo-ivory-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Portofino Polo in Ivory, front view on white"
        },
        "p": [
          "{{p:sculpt-shoulder|The Portofino Polo}} is a women's polo in 240 g/m² organic cotton piqué, panel-washed for a soft, settled hand, with a ribbed collar, ribbed cuffs and a clean two-button placket. In Ivory, it moves easily from a long lunch to an evening out.",
          "Leave the top button open and let the collar lie flat. With tailored trousers it replaces a blouse; with sweatpants it keeps a relaxed outfit from looking unfinished."
        ]
      },
      {
        "h": "The quarter-zip: a neckline with a layer built in",
        "fig": {
          "src": "assets/products/studio/como-quarter-zip-desert-dust-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Como Quarter-Zip in Desert Dust, front view on white"
        },
        "p": [
          "When the weather cools, {{p:como-quarter-zip-desert-dust|the Como Quarter-Zip in Desert Dust}} brings the same idea in a warmer cloth: 280 g/m² brushed organic cotton with a neat mock-neck collar and a quarter zip. Closed, the collar stands cleanly; opened a little, it shows the neckline of the tee beneath.",
          "Desert Dust is a warm neutral that pairs naturally with Bone, Heather Bone and Ivory."
        ]
      },
      {
        "h": "The long-sleeve pocket tee: weight instead of a collar",
        "fig": {
          "src": "assets/products/studio/pavia-long-sleeve-pocket-tee-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Pavia Long Sleeve Pocket Tee in Bone, front view on white"
        },
        "p": [
          "Not every elevated top needs a collar. {{p:pavia-long-sleeve-pocket-tee-bone|The Pavia Long Sleeve Pocket Tee in Bone}} and {{p:pavia-long-sleeve-pocket-tee-black|Black}} are 305 g/m² super heavyweight cotton with an oversized fit, rolled-forward drop shoulders and a wide ribbed collar. The weight gives the tee a substantial drape, and the left chest pocket carries a small printed ETTORE logo.",
          "Because the fit is oversized, take your usual size, or size down for a closer line. It works well under the Como Quarter-Zip when the collar of the tee stays flat."
        ]
      },
      {
        "h": "Pairing with sweatpants",
        "p": [
          "The contrast between a structured neckline and a soft trouser is what makes this way of dressing work. {{p:signature-sweatpants-latte|The Capri Sweatpant in Latte}}, in 350 g/m² brushed organic cotton with an easy drawcord waist and ribbed cuffs, holds a straight line. {{p:tropea-sweatpant-ivory|The Tropea Sweatpant in Ivory}} and {{p:tropea-sweatpant-espresso|Espresso}} are lighter, garment-dyed cotton fleece with a relaxed fit and a washed colour.",
          "Tuck the drawcord inside the waistband, and choose a sweatpant that falls straight rather than bunching at the ankle."
        ],
        "list": [
          "Modena Mock Neck Tee in Bone with the Capri Sweatpant in Latte: warm, tonal and quietly formal.",
          "Urbino Henley in Heather Bone with the Tropea Sweatpant in Ivory: soft and light, for daytime.",
          "Portofino Polo in Ivory with the Tropea Sweatpant in Espresso: a pale collar against a deep brown.",
          "Modena Mock Neck Tee in Black with the Tropea Sweatpant in Espresso, and the Como Quarter-Zip over the Pavia Long Sleeve Pocket Tee when it turns cold."
        ]
      },
      {
        "h": "A few finishing notes",
        "list": [
          "Keep jewellery minimal, or leave it off; the neckline is already the detail.",
          "Choose shoes with a clean shape, such as plain leather loafers or simple leather trainers.",
          "Stay within one colour family where you can. Our guide to {{c:journal/how-to-wear-neutral-colours/|wearing neutral colours}} covers the combinations.",
          "Wash cotton tops inside out at 30 °C and dry them flat so collars and plackets keep their shape."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with complimentary tracked shipping within the EU and 14 days to change your mind. See the full {{c:collection/|collection}}, or read about {{c:journal/how-to-layer-a-boxy-tee-long-sleeve-and-hoodie/|layering a boxy tee, long sleeve and hoodie}}."
        ]
      }
    ]
  },
  {
    "slug": "henley-mock-neck-och-pike-sa-lyfter-du-en-minimalistisk-garderob",
    "lang": "sv",
    "published": "2026-12-25",
    "seoTitle": "Henley, mock neck och piké: minimalistisk garderob",
    "title": "Henley, mock neck och piké: så lyfter du en minimalistisk garderob",
    "desc": "Så klär du upp en neutral garderob utan kavaj: henley, mock neck, piké och half zip i lugna toner, tillsammans med avslappnade sweatpants.",
    "lede": "En kavaj är inte det enda sättet att få en enkel klädsel att se genomtänkt ut. Ofta avgörs helheten vid halsen. En krage som står upp, en knappslå eller en half zip ger en enkel överdel en färdig linje, så att resten av klädseln kan förbli avslappnad och neutral.",
    "hero": {
      "src": "assets/products/studio/urbino-henley-heather-bone-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Urbino Henley i heather bone, framifrån mot vit bakgrund"
    },
    "products": [
      "urbino-henley-heather-bone",
      "urbino-henley-black",
      "modena-mock-neck-tee-bone",
      "modena-mock-neck-tee-black",
      "sculpt-shoulder",
      "como-quarter-zip-desert-dust",
      "pavia-long-sleeve-pocket-tee-bone",
      "pavia-long-sleeve-pocket-tee-black",
      "signature-sweatpants-latte",
      "tropea-sweatpant-ivory"
    ],
    "related": [
      "lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie",
      "herrklader-i-neutrala-farger-fem-basplagg",
      "tidlosa-basplagg-ekologisk-bomull",
      "mock-neck-henley-and-polo-elevated-necklines-for-minimalist-wardrobes"
    ],
    "sections": [
      {
        "h": "Därför gör halsringningen skillnad",
        "p": [
          "På en enkel T-shirt med rund hals vandrar blicken rakt ner mot nederkanten. En högre eller mer strukturerad halsringning stoppar blicken vid kragen, ramar in ansiktet och ger överdelen en tydlig form. Därför kan en pikétröja eller en tröja med mock neck se klädd ut även till mjuka byxor och platta skor.",
          "Regeln är enkel: ju mer avslappnad resten av klädseln är, desto renare bör halsringningen vara. Håll färgerna nära varandra och låt kragen vara den enda detaljen som syns."
        ]
      },
      {
        "h": "Henley: mjuk, med lite struktur",
        "p": [
          "En henley saknar krage, men den smala knappslån ger halsen stadga. {{p:urbino-henley-heather-bone|Urbino Henley i heather bone}} och {{p:urbino-henley-black|svart}} är gjorda i en bomullsblandning på 156 g/m² med avslappnad unisexpassform och knappar i samma ton som tyget, så att slån hålls diskret.",
          "Låt knapparna vara knäppta för en ren linje. Heather bone är en varm, ljus neutral ton som passar fint intill ivory, latte och bone."
        ]
      },
      {
        "h": "Mock neck: den mest formella av de avslappnade överdelarna",
        "fig": {
          "src": "assets/products/studio/modena-mock-neck-tee-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Modena Mock Neck Tee i bone, framifrån mot vit bakgrund"
        },
        "p": [
          "En kort, ribbad krage som står strax över halsens bas påminner om en finstickad tröja. {{p:modena-mock-neck-tee-bone|Modena Mock Neck Tee i bone}} och {{p:modena-mock-neck-tee-black|svart}} är gjorda i bomullspiké på 220 g/m² med avslappnad unisexpassform och förstärkt hals, så att kragen behåller sin linje under dagen. En diskret ETTORE-logotyp är tryckt på vänstra bröstet.",
          "Bär bone med byxor i ivory eller latte för en mjuk, ton i ton-look, eller svart med charcoal när du vill ha något skarpare."
        ]
      },
      {
        "h": "Piké: en krage för lunch och middag",
        "fig": {
          "src": "assets/products/studio/portofino-polo-ivory-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Portofino Polo i ivory, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:sculpt-shoulder|Portofino Polo}} är en pikétröja för dam i ekologisk bomullspiké på 240 g/m², tvättad för en mjuk och lugn känsla, med ribbad krage, ribbade ärmslut och en ren knappslå med två knappar. I ivory fungerar den lika bra till en lång lunch som till kvällen.",
          "Låt den översta knappen vara öppen och kragen ligga plant. Till sweatpants hindrar den en avslappnad klädsel från att se ofärdig ut."
        ]
      },
      {
        "h": "Half zip: en halsringning med ett lager inbyggt",
        "fig": {
          "src": "assets/products/studio/como-quarter-zip-desert-dust-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Como Quarter-Zip i desert dust, framifrån mot vit bakgrund"
        },
        "p": [
          "När det blir svalare ger {{p:como-quarter-zip-desert-dust|Como Quarter-Zip i desert dust}} samma idé i ett varmare tyg: borstad ekologisk bomull på 280 g/m² med en nätt krage och half zip. Stängd står kragen rent; lite öppnad visar den halsen på T-shirten under.",
          "Desert dust är en varm neutral ton som passar naturligt med bone, heather bone och ivory."
        ]
      },
      {
        "h": "Långärmad fick-T-shirt: tyngd i stället för krage",
        "fig": {
          "src": "assets/products/studio/pavia-long-sleeve-pocket-tee-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Pavia Long Sleeve Pocket Tee i bone, framifrån mot vit bakgrund"
        },
        "p": [
          "Alla uppklädda överdelar behöver inte en krage. {{p:pavia-long-sleeve-pocket-tee-bone|Pavia Long Sleeve Pocket Tee i bone}} och {{p:pavia-long-sleeve-pocket-tee-black|svart}} är gjorda i extra tung bomull på 305 g/m² med oversized passform, framåtflyttade nedhasade axlar och bred ribbad hals. Tyngden ger T-shirten ett stadigt fall, och bröstfickan bär en liten tryckt ETTORE-logotyp.",
          "Eftersom passformen är oversized väljer du din vanliga storlek, eller en storlek mindre för en närmare linje."
        ]
      },
      {
        "h": "Kombinera med sweatpants",
        "p": [
          "Kontrasten mellan en strukturerad halsringning och en mjuk byxa är det som får den här klädstilen att fungera. {{p:signature-sweatpants-latte|Capri Sweatpant i latte}}, i borstad ekologisk bomull på 350 g/m² med dragsko i midjan och ribbade benslut, håller en rak linje. {{p:tropea-sweatpant-ivory|Tropea Sweatpant i ivory}} är en lättare, garment-dyed sweatpant i bomullsfleece med avslappnad passform.",
          "Stoppa in dragskon i midjan och välj en sweatpant som faller rakt i stället för att vecka sig vid ankeln."
        ],
        "list": [
          "Modena Mock Neck Tee i bone med Capri Sweatpant i latte: varmt, ton i ton och stillsamt formellt.",
          "Urbino Henley i heather bone med Tropea Sweatpant i ivory: mjukt och ljust för dagen.",
          "Portofino Polo i ivory med mörka byxor: en ljus krage mot en djupare ton.",
          "Modena Mock Neck Tee i svart med Como Quarter-Zip över Pavia Long Sleeve Pocket Tee när det blir kallt."
        ]
      },
      {
        "h": "Några avslutande råd",
        "list": [
          "Håll smyckena minimala eller hoppa över dem; halsringningen är redan detaljen.",
          "Välj skor med ren form, som enkla loafers i läder eller stilrena lädersneakers.",
          "Håll dig inom en färgfamilj när det går.",
          "Tvätta bomullsplagg ut och in i 30 °C och låt dem torka plant, så behåller kragar och knappslåar formen."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se hela {{c:collection/|kollektionen}} eller läs om {{c:journal/lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie/|lager på lager i neutrala färger}}."
        ]
      }
    ]
  },
  {
    "slug": "quiet-luxury-womens-sweatshirt-fit-proportions-and-everyday-totes",
    "published": "2026-12-25",
    "seoTitle": "Women's Sweatshirt Proportions and Everyday Totes",
    "title": "Women's Sweatshirt Proportions and Everyday Canvas Totes",
    "desc": "A practical guide to boxy, slightly cropped women's sweatshirt proportions, and how to pair them with heavyweight organic cotton canvas totes for everyday wear.",
    "lede": "A sweatshirt looks considered when its proportions are deliberate. Where the hem falls, how wide the shoulder sits and how full the sleeve is decide whether a relaxed piece reads as easy or unfinished. A well-made tote completes the same idea: one quiet shape, carried every day.",
    "hero": {
      "src": "assets/products/studio/vicenza-crewneck-bone-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Vicenza Crewneck in Bone, front view on white"
    },
    "products": [
      "vicenza-crewneck-bone",
      "vicenza-crewneck-black",
      "alba-hoodie-black",
      "amalfi-crewneck-latte",
      "salo-ribbed-tee-navy",
      "cremona-tote-navy",
      "cremona-tote-black",
      "ostuni-tote-oyster",
      "signature-tote-natural"
    ],
    "related": [
      "quiet-luxury-essentials-for-women",
      "quiet-luxury-accessories-caps-beanies-and-totes",
      "how-to-style-ettore",
      "boxig-sweatshirt-dam-och-tygvaska-i-kraftig-ekologisk-bomull"
    ],
    "sections": [
      {
        "h": "Why proportion matters more than decoration",
        "p": [
          "In a quiet wardrobe, the cut does the work that ornament does elsewhere. A boxy body gives ease through the torso, a slightly cropped hem keeps the line short and neat, and a dropped shoulder softens the outline. Together they make a sweatshirt look chosen rather than simply comfortable.",
          "The balance to watch is length against width. A wide body that also runs long can overwhelm; a shorter hem lets the width feel intentional. The pieces below show three different answers, from cropped to mid-length to relaxed."
        ]
      },
      {
        "h": "Boxy and slightly cropped: the Vicenza Crewneck",
        "fig": {
          "src": "assets/products/studio/vicenza-crewneck-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Vicenza Crewneck in Black, front view on white"
        },
        "p": [
          "The {{p:vicenza-crewneck-bone|Vicenza Crewneck in bone}} and {{p:vicenza-crewneck-black|black}} is a women's fleece crewneck with a boxy, slightly cropped fit, dropped shoulders and balloon sleeves gathered into ribbed cuffs. The neckline, cuffs and hem are finished in 1×1 rib, and a discreet ETTORE logo is printed at the left chest.",
          "Because the hem sits a little higher, the crewneck pairs naturally with high-waisted trousers, where a narrow band of the waistband or a clean line at the hip keeps the proportions balanced. Take your usual size; the boxy cut already gives room."
        ]
      },
      {
        "h": "Mid-length: the Alba Hoodie",
        "fig": {
          "src": "assets/products/studio/alba-hoodie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Alba Hoodie in Black, front view on white"
        },
        "p": [
          "When you want coverage without bulk, the {{p:alba-hoodie-black|Alba Hoodie in black}} offers a women's mid-length cut in 300 g/m² brushed organic cotton fleece, with dropped shoulders and a double-layered hood with a tonal drawcord. It is clean on the back.",
          "A mid-length hem works well over straight or wide trousers. Keep the drawcord tucked into the hood so the neckline stays calm."
        ]
      },
      {
        "h": "Relaxed: the Amalfi Crewneck",
        "fig": {
          "src": "assets/products/studio/amalfi-crewneck-latte-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Amalfi Crewneck in Latte, front view on white"
        },
        "p": [
          "The {{p:amalfi-crewneck-latte|Amalfi Crewneck in latte}} is cut in heavy, brushed organic cotton at 350 g/m², with a relaxed, easy fall and ribbed neckline, cuffs and hem. It is a unisex piece, and on a smaller frame the relaxed fit gives the same generous ease.",
          "Wear it with slim or straight trousers so the fuller body is balanced below, or over a shirt with the collar showing."
        ]
      },
      {
        "h": "A lighter layer underneath: the Salò Ribbed Tee",
        "fig": {
          "src": "assets/products/studio/salo-ribbed-tee-navy-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Salò Ribbed Tee in French Navy, front view on white"
        },
        "p": [
          "Under an open layer, or on its own in milder weather, the {{p:salo-ribbed-tee-navy|Salò Ribbed Tee in French navy}} is a women's medium-fit T-shirt in 180 g/m² organic combed cotton, with a fine ribbed crew neck. Its closer line is a useful contrast to a boxy sweatshirt worn over the shoulders."
        ]
      },
      {
        "h": "The everyday tote: heavyweight organic canvas",
        "fig": {
          "src": "assets/products/studio/cremona-tote-navy-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Cremona Tote in French Navy, front view on white"
        },
        "p": [
          "A tote should hold its shape the way a good sweatshirt holds its line. The {{p:cremona-tote-navy|Cremona Tote in French navy}} and {{p:cremona-tote-black|black}} is made from 340 g/m² OCS-certified organic cotton canvas, about 38 × 42 cm, with long self-fabric handles and a discreet ETTORE logo printed at the centre of the front. The weight of the canvas lets it stand rather than collapse.",
          "French navy is an easy companion to black, bone and ivory, and it gives a neutral outfit one deep, quiet colour."
        ]
      },
      {
        "h": "Two further totes for the day",
        "p": [
          "The {{p:ostuni-tote-oyster|Ostuni Tote in oyster}} is a structured 23-litre carryall in 272 g/m² organic cotton twill, with a flat gusseted base and long straps that sit comfortably on the shoulder. It is the roomiest of the three.",
          "The {{p:signature-tote-natural|Firenze Tote in natural}} is a sturdy tote in 305 g/m² organic cotton canvas, about 32 × 37 × 18 cm, with long web handles. It is soft enough to fold away when it is not in use."
        ],
        "list": [
          "Vicenza Crewneck in bone with the Ostuni Tote in oyster: light, warm neutrals for daytime.",
          "Vicenza Crewneck in black with the Cremona Tote in French navy: deep tones, clean lines.",
          "Alba Hoodie in black with the Firenze Tote in natural: a soft contrast of dark and natural.",
          "Amalfi Crewneck in latte with the Cremona Tote in black: relaxed volume above, structure in the hand."
        ]
      },
      {
        "h": "A few closing notes",
        "list": [
          "Let one proportion lead: if the sweatshirt is boxy, keep the trouser line clean.",
          "Stay within one or two colour families.",
          "Choose a tote whose canvas is heavy enough to keep its shape when full.",
          "Wash cotton pieces inside out at 30 °C and dry them flat to keep ribs and hems in shape."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with complimentary tracked shipping within the EU and 14 days to change your mind. See the {{c:collection/women/|women's collection}} or read about {{c:journal/quiet-luxury-accessories-caps-beanies-and-totes/|quiet luxury accessories}}."
        ]
      }
    ]
  },
  {
    "slug": "boxig-sweatshirt-dam-och-tygvaska-i-kraftig-ekologisk-bomull",
    "lang": "sv",
    "published": "2026-12-25",
    "seoTitle": "Boxig sweatshirt dam och tygväska i ekologisk bomull",
    "title": "Boxig sweatshirt dam och tygväska i kraftig ekologisk bomull",
    "desc": "En stillsam guide till boxiga, lätt croppade sweatshirts för dam och kraftiga tygväskor i ekologisk bomull, och hur du kombinerar dem till vardags.",
    "lede": "En sweatshirt ser genomtänkt ut när proportionerna är medvetna. Var nederkanten slutar, hur bred axeln är och hur fyllig ärmen faller avgör om ett avslappnat plagg känns ledigt eller ofärdigt. En välgjord tygväska fullbordar samma tanke: en lugn form som följer med varje dag.",
    "hero": {
      "src": "assets/products/studio/vicenza-crewneck-black-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Vicenza Crewneck i svart, framifrån mot vit bakgrund"
    },
    "products": [
      "vicenza-crewneck-black",
      "vicenza-crewneck-bone",
      "cremona-tote-navy",
      "cremona-tote-black",
      "alba-hoodie-black",
      "amalfi-crewneck-latte",
      "ostuni-tote-oyster"
    ],
    "related": [
      "quiet-luxury-dam-tidlosa-basplagg-ekologisk-bomull",
      "lyxiga-accessoarer-keps-mossa-tygvaska",
      "quiet-luxury-womens-sweatshirt-fit-proportions-and-everyday-totes"
    ],
    "sections": [
      {
        "h": "Därför betyder proportionerna mer än detaljerna",
        "p": [
          "I en stillsam garderob gör passformen det arbete som utsmyckning gör på andra håll. En boxig kropp ger ledighet över bålen, en lätt croppad nederkant håller linjen kort och prydlig, och en nedhasad axel mjukar upp siluetten. Tillsammans får de en sweatshirt att se vald ut, inte bara bekväm.",
          "Balansen att hålla ögonen på är längd mot vidd. En bred modell som också är lång kan ta över; en kortare nederkant gör att vidden känns avsiktlig."
        ]
      },
      {
        "h": "Boxig och lätt croppad: Vicenza Crewneck",
        "fig": {
          "src": "assets/products/studio/vicenza-crewneck-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Vicenza Crewneck i bone, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:vicenza-crewneck-black|Vicenza Crewneck i svart}} och {{p:vicenza-crewneck-bone|bone}} är en sweatshirt för dam i fleece med boxig, lätt croppad passform, nedhasade axlar och ballongärmar som samlas i ribbade ärmslut. Halsringning, ärmslut och nederkant är i 1×1-ribb, och en diskret ETTORE-logotyp är tryckt på vänstra bröstet.",
          "Eftersom nederkanten slutar lite högre passar crewnecken naturligt till byxor med hög midja, där en ren linje vid höften håller proportionerna i balans. Välj din vanliga storlek; den boxiga passformen ger redan utrymme."
        ]
      },
      {
        "h": "Mellanlång: Alba Hoodie",
        "fig": {
          "src": "assets/products/studio/alba-hoodie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Alba Hoodie i svart, framifrån mot vit bakgrund"
        },
        "p": [
          "När du vill ha täckning utan tyngd ger {{p:alba-hoodie-black|Alba Hoodie i svart}} en mellanlång dammodell i borstad ekologisk bomullsfleece på 300 g/m², med nedhasade axlar och dubbel huva med dragsko i samma ton. Ryggen är helt ren.",
          "En mellanlång nederkant fungerar fint över raka eller vida byxor. Låt dragskon ligga inne i huvan så att halsen hålls lugn."
        ]
      },
      {
        "h": "Avslappnad: Amalfi Crewneck",
        "fig": {
          "src": "assets/products/studio/amalfi-crewneck-latte-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Amalfi Crewneck i latte, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:amalfi-crewneck-latte|Amalfi Crewneck i latte}} är gjord i tung, borstad ekologisk bomull på 350 g/m², med ett avslappnat och ledigt fall och ribbad hals, ärmslut och nederkant. Det är ett unisex-plagg, och på en mindre kropp ger den avslappnade passformen samma generösa ledighet.",
          "Bär den med smala eller raka byxor så att den fylligare överdelen balanseras nedtill."
        ]
      },
      {
        "h": "Tygväskan för varje dag: kraftig ekologisk canvas",
        "fig": {
          "src": "assets/products/studio/cremona-tote-navy-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Cremona Tote i french navy, framifrån mot vit bakgrund"
        },
        "p": [
          "En tygväska bör hålla formen på samma sätt som en bra sweatshirt håller sin linje. {{p:cremona-tote-navy|Cremona Tote i french navy}} och {{p:cremona-tote-black|svart}} är gjord i OCS-certifierad ekologisk bomullscanvas på 340 g/m², cirka 38 × 42 cm, med långa handtag i samma tyg och en diskret ETTORE-logotyp tryckt mitt på framsidan. Tyngden i väven gör att väskan står stadigt i stället för att sjunka ihop.",
          "French navy är en enkel följeslagare till svart, bone och ivory och ger en neutral klädsel en djup, stillsam färg."
        ]
      },
      {
        "h": "Ostuni Tote: rymlig och strukturerad",
        "fig": {
          "src": "assets/products/studio/ostuni-tote-oyster-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Ostuni Tote i oyster, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:ostuni-tote-oyster|Ostuni Tote i oyster}} är en strukturerad väska på 23 liter i ekologisk bomullstwill på 272 g/m², med plan botten med sidokilar och långa handtag som vilar bekvämt på axeln."
        ],
        "list": [
          "Vicenza Crewneck i bone med Ostuni Tote i oyster: ljusa, varma neutrala toner för dagen.",
          "Vicenza Crewneck i svart med Cremona Tote i french navy: djupa toner och rena linjer.",
          "Alba Hoodie i svart med Cremona Tote i svart: ton i ton, lugnt och samlat.",
          "Amalfi Crewneck i latte med Cremona Tote i svart: avslappnad volym upptill, stadga i handen."
        ]
      },
      {
        "h": "Några avslutande råd",
        "list": [
          "Låt en proportion leda: är sweatshirten boxig, håll byxans linje ren.",
          "Håll dig inom en eller två färgfamiljer.",
          "Välj en tygväska vars väv är tillräckligt kraftig för att hålla formen när den är full.",
          "Tvätta bomullsplagg ut och in i 30 °C och låt dem torka plant, så behåller ribb och nederkanter formen."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se {{c:collection/women/|damkollektionen}} eller läs om {{c:journal/lyxiga-accessoarer-keps-mossa-tygvaska/|tidlösa accessoarer}}."
        ]
      }
    ]
  },
  {
    "slug": "drawcord-free-hoodies-and-lightweight-fleece-for-year-round-layering",
    "published": "2026-12-26",
    "seoTitle": "Drawcord-Free Hoodies and Lightweight Fleece",
    "title": "Drawcord-Free Hoodies and Lightweight Fleece for Year-Round Layering",
    "desc": "A practical guide to drawcord-free hoodies, lightweight transitional fleece and understated knit accessories for layering through every season.",
    "lede": "A hoodie does not need weight or hardware to look considered. A clean hood without drawcords, a lighter fleece that sits flat under a coat, and one quiet knit accessory are often all it takes to carry the same piece from early spring to late autumn, and through mild winter days indoors.",
    "hero": {
      "src": "assets/products/studio/aosta-hoodie-bone-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Aosta Hoodie in Bone with a drawcord-free hood, front view on white"
    },
    "products": [
      "aosta-hoodie-bone",
      "aosta-hoodie-black",
      "rimini-crewneck-bone",
      "rimini-crewneck-black",
      "brescia-beanie-grey",
      "brescia-beanie-black",
      "bergamo-hoodie-black",
      "bergamo-hoodie-navy",
      "sestriere-sweatpant-black",
      "sestriere-sweatpant-grey-melange",
      "sestriere-sweatpant-navy"
    ],
    "related": [
      "how-to-choose-a-heavyweight-hoodie",
      "how-to-layer-a-boxy-tee-long-sleeve-and-hoodie",
      "quiet-luxury-accessories-caps-beanies-and-totes",
      "hoodie-utan-dragsko-och-latt-fleece-for-arets-alla-sasonger"
    ],
    "sections": [
      {
        "h": "Why a drawcord-free hood looks calmer",
        "p": [
          "Drawcords are practical, but they add lines, knots and movement around the face. A hood finished without them falls in one smooth shape and keeps the neckline quiet, which is why it sits so easily under an overcoat or a tailored jacket.",
          "The difference is most visible in profile. Without cords, the hood reads as part of the garment rather than a detail added to it. It is a small decision, but it changes how relaxed the whole outfit feels."
        ]
      },
      {
        "h": "The Aosta Hoodie: lightweight fleece, clean hood",
        "fig": {
          "src": "assets/products/studio/aosta-hoodie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Aosta Hoodie in Black, front view on white"
        },
        "p": [
          "The {{p:aosta-hoodie-bone|Aosta Hoodie in bone}} and {{p:aosta-hoodie-black|black}} is a unisex hoodie in lightweight 3-end fleece, 258 g/m², made from 70% combed ring-spun cotton and 30% recycled polyester. The hood is unlined and drawcord-free, the fit is relaxed with dropped shoulders, and a front pouch pocket, ribbed cuffs and a ribbed hem finish the shape.",
          "A discreet ETTORE logo is printed at the left chest, in espresso-brown on bone and in cream on black, and the back is plain. The lighter weight makes it easy to wear on its own in spring and autumn, or as a middle layer when the temperature drops. Take your usual size."
        ]
      },
      {
        "h": "The Rimini Crewneck: the same fleece without a hood",
        "fig": {
          "src": "assets/products/studio/rimini-crewneck-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Rimini Crewneck in Bone, front view on white"
        },
        "p": [
          "For days when a hood is more than you need, the {{p:rimini-crewneck-bone|Rimini Crewneck in bone}} and {{p:rimini-crewneck-black|black}} uses the same lightweight 258 g/m² fleece, with a relaxed unisex fit, dropped shoulders and a ribbed collar, cuffs and hem. The same discreet ETTORE logo is printed at the left chest.",
          "Because the fabric is lighter than a heavyweight sweatshirt, the crewneck layers under a jacket without adding bulk at the shoulders, and it works on its own through the warmer months. Worn with matching sweatpants, it becomes a tonal set that looks deliberate without effort."
        ]
      },
      {
        "h": "When you want more weight: the Bergamo Hoodie",
        "fig": {
          "src": "assets/products/studio/bergamo-hoodie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Bergamo Hoodie in Black, front view on white"
        },
        "p": [
          "Lightweight fleece is not the answer for every day. When you want a little more substance, the {{p:bergamo-hoodie-black|Bergamo Hoodie in black}} and {{p:bergamo-hoodie-navy|French navy}} is a mid-weight unisex hoodie in 280 g/m² brushed fleece of 80% organic cotton and 20% recycled polyester, with a regular fit, set-in sleeves and slanted side seam pockets instead of a front pouch.",
          "Its double-layered hood has flat drawcords. Keep them tucked or hanging evenly, and the line stays neat. Choosing between the Aosta and the Bergamo comes down to the season and the layers around it: lighter for transitional months and indoor wear, mid-weight for colder days."
        ]
      },
      {
        "h": "The base: Sestriere Sweatpant",
        "fig": {
          "src": "assets/products/studio/sestriere-sweatpant-grey-melange-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Sestriere Sweatpant in Grey Melange, front view on white"
        },
        "p": [
          "A lighter top pairs well with a sweatpant that holds its shape. The {{p:sestriere-sweatpant-black|Sestriere Sweatpant in black}}, {{p:sestriere-sweatpant-grey-melange|grey melange}} and {{p:sestriere-sweatpant-navy|navy}} is a heavyweight fleece sweatpant, 288 g/m², with a dense cotton face, a soft brushed inside, a ribbed waistband and cuffed legs.",
          "Match black with black for a single column of colour, or pair bone with grey melange for a softer contrast. Navy sits naturally beside both black and bone."
        ]
      },
      {
        "h": "An understated knit: the Brescia Beanie",
        "fig": {
          "src": "assets/products/studio/brescia-beanie-grey-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Brescia Beanie in Grey, front view on white"
        },
        "p": [
          "One accessory is enough. The {{p:brescia-beanie-grey|Brescia Beanie in grey}} and {{p:brescia-beanie-black|black}} is a cuffed knit beanie in a soft, breathable blend of 60% cotton and 40% acrylic, with a small cream ETTORE logo at the centre of the cuff. One size fits most.",
          "Grey is the natural companion to grey melange and to bone; black keeps a dark outfit tonal. Wear the cuff folded once, sitting just above the ears, and let it be the only accessory."
        ]
      },
      {
        "h": "Layering through the year",
        "list": [
          "Spring. The Rimini Crewneck in bone with the Sestriere Sweatpant in grey melange, sleeves pushed back once.",
          "Summer evenings. The Aosta Hoodie in bone over a plain tee, worn open at the neck with the hood down.",
          "Autumn. The Aosta Hoodie in black with the Sestriere Sweatpant in black and the Brescia Beanie in black, tonal from head to toe.",
          "Mild winter days. The Bergamo Hoodie in French navy under a wool coat, with the Sestriere Sweatpant in navy.",
          "Travel. Lightweight fleece folds flat and layers easily, so one hoodie covers a cool morning and a warm afternoon."
        ]
      },
      {
        "h": "A few closing notes",
        "list": [
          "Let the hood lie flat. A drawcord-free hood needs no adjustment to look finished.",
          "Keep to one or two colour families across the outfit.",
          "Choose lighter fleece when the piece will sit under other layers.",
          "Wash fleece inside out at 30 °C and dry it flat, so the ribs and the hood keep their shape."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with free tracked shipping within the EU and 14 days to change your mind. See {{c:collection/|the collection}}, or read our guide to {{c:journal/how-to-layer-a-boxy-tee-long-sleeve-and-hoodie/|layering a tee, a long sleeve and a hoodie}}."
        ]
      }
    ]
  },
  {
    "slug": "hoodie-utan-dragsko-och-latt-fleece-for-arets-alla-sasonger",
    "lang": "sv",
    "published": "2026-12-26",
    "seoTitle": "Hoodie utan dragsko och lätt fleece för alla säsonger",
    "title": "Hoodie utan dragsko och lätt fleece för årets alla säsonger",
    "desc": "En stillsam guide till hoodies utan dragsko, lätt fleece för övergångssäsongerna och diskreta stickade accessoarer för lager på lager året runt.",
    "lede": "En hoodie behöver varken tyngd eller detaljer för att se genomtänkt ut. En ren huva utan dragsko, en lättare fleece som ligger slätt under kappan och en enda diskret stickad accessoar räcker ofta för att samma plagg ska fungera från tidig vår till sen höst, och under milda vinterdagar inomhus.",
    "hero": {
      "src": "assets/products/studio/aosta-hoodie-black-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Aosta Hoodie i svart med huva utan dragsko, framifrån mot vit bakgrund"
    },
    "products": [
      "aosta-hoodie-black",
      "aosta-hoodie-bone",
      "rimini-crewneck-black",
      "rimini-crewneck-bone",
      "brescia-beanie-grey",
      "brescia-beanie-black",
      "bergamo-hoodie-black",
      "bergamo-hoodie-navy",
      "sestriere-sweatpant-black",
      "sestriere-sweatpant-grey-melange",
      "sestriere-sweatpant-navy"
    ],
    "related": [
      "lyxig-hoodie-dam-och-herr",
      "lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie",
      "lyxiga-accessoarer-keps-mossa-tygvaska",
      "drawcord-free-hoodies-and-lightweight-fleece-for-year-round-layering"
    ],
    "sections": [
      {
        "h": "Därför ser en huva utan dragsko lugnare ut",
        "p": [
          "Dragskor är praktiska, men de ger linjer, knutar och rörelse runt ansiktet. En huva som är sydd utan dem faller i en enda mjuk form och håller halsen lugn, och därför fungerar den så väl under en kappa eller en skräddad jacka.",
          "Skillnaden syns tydligast från sidan. Utan snören blir huvan en del av plagget snarare än en detalj som lagts till. Det är ett litet val, men det förändrar hur avslappnad hela klädseln känns."
        ]
      },
      {
        "h": "Aosta Hoodie: lätt fleece och ren huva",
        "fig": {
          "src": "assets/products/studio/aosta-hoodie-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Aosta Hoodie i bone, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:aosta-hoodie-black|Aosta Hoodie i svart}} och {{p:aosta-hoodie-bone|bone}} är en unisex-hoodie i lätt 3-trådig fleece på 258 g/m², gjord av 70 % kammad ringspunnen bomull och 30 % återvunnen polyester. Huvan är ofodrad och saknar dragsko, passformen är avslappnad med nedhasade axlar, och en magficka framtill, ribbade ärmslut och ribbad nederkant avslutar formen.",
          "En diskret ETTORE-logotyp är tryckt på vänstra bröstet, i krämvitt på svart och i espressobrunt på bone, och ryggen är helt ren. Den lättare vikten gör den enkel att bära för sig själv under vår och höst, eller som mellanlager när det blir kallare. Välj din vanliga storlek."
        ]
      },
      {
        "h": "Rimini Crewneck: samma fleece utan huva",
        "fig": {
          "src": "assets/products/studio/rimini-crewneck-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Rimini Crewneck i svart, framifrån mot vit bakgrund"
        },
        "p": [
          "Dagar då en huva är mer än du behöver finns {{p:rimini-crewneck-black|Rimini Crewneck i svart}} och {{p:rimini-crewneck-bone|bone}} i samma lätta fleece på 258 g/m², med avslappnad unisex-passform, nedhasade axlar och ribbad hals, ärmslut och nederkant. Samma diskreta ETTORE-logotyp är tryckt på vänstra bröstet.",
          "Eftersom tyget är lättare än i en kraftig sweatshirt går crewnecken att bära under en jacka utan att det bygger på vid axlarna, och den fungerar för sig själv under de varmare månaderna. Tillsammans med matchande sweatpants blir den ett set ton i ton som ser medvetet ut utan ansträngning."
        ]
      },
      {
        "h": "När du vill ha mer tyngd: Bergamo Hoodie",
        "fig": {
          "src": "assets/products/studio/bergamo-hoodie-navy-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Bergamo Hoodie i french navy, framifrån mot vit bakgrund"
        },
        "p": [
          "Lätt fleece är inte svaret varje dag. När du vill ha lite mer stadga är {{p:bergamo-hoodie-black|Bergamo Hoodie i svart}} och {{p:bergamo-hoodie-navy|french navy}} en medeltung unisex-hoodie i borstad fleece på 280 g/m² av 80 % ekologisk bomull och 20 % återvunnen polyester, med rak passform, isydda ärmar och snedställda sidofickor i sömmen i stället för magficka.",
          "Den dubbla huvan har platta dragskor. Låt dem vara instoppade eller hänga jämnt, så hålls linjen prydlig. Valet mellan Aosta och Bergamo handlar om säsong och om lagren runt omkring: lättare för övergångsmånaderna och inomhus, medeltung för kallare dagar."
        ]
      },
      {
        "h": "Basen: Sestriere Sweatpant",
        "fig": {
          "src": "assets/products/studio/sestriere-sweatpant-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Sestriere Sweatpant i svart, framifrån mot vit bakgrund"
        },
        "p": [
          "En lättare överdel passar bra till sweatpants som håller formen. {{p:sestriere-sweatpant-black|Sestriere Sweatpant i svart}}, {{p:sestriere-sweatpant-grey-melange|gråmelerad}} och {{p:sestriere-sweatpant-navy|marinblå}} är kraftiga sweatpants i fleece på 288 g/m², med tät bomullsyta, mjukt borstad insida, ribbad midja och muddar vid bensluten.",
          "Matcha svart med svart för en enda sammanhängande färg, eller kombinera bone med gråmelerat för en mjukare kontrast. Marinblått fungerar naturligt bredvid både svart och bone."
        ]
      },
      {
        "h": "En diskret mössa: Brescia Beanie",
        "fig": {
          "src": "assets/products/studio/brescia-beanie-grey-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Brescia Beanie i grått, framifrån mot vit bakgrund"
        },
        "p": [
          "En accessoar räcker. {{p:brescia-beanie-grey|Brescia Beanie i grått}} och {{p:brescia-beanie-black|svart}} är en stickad mössa med uppvikt kant i en mjuk och luftig blandning av 60 % bomull och 40 % akryl, med en liten ETTORE-logotyp i krämvitt mitt på kanten. One size passar de flesta.",
          "Grått är den naturliga följeslagaren till gråmelerat och bone, medan svart håller en mörk klädsel ton i ton. Vik upp kanten en gång, låt mössan sitta strax ovanför öronen och låt den vara den enda accessoaren."
        ]
      },
      {
        "h": "Lager på lager genom året",
        "list": [
          "Vår. Rimini Crewneck i bone med Sestriere Sweatpant i gråmelerat, med ärmarna uppskjutna en gång.",
          "Sommarkvällar. Aosta Hoodie i bone över en enkel t-shirt, med huvan nedfälld.",
          "Höst. Aosta Hoodie i svart med Sestriere Sweatpant i svart och Brescia Beanie i svart, ton i ton från topp till tå.",
          "Milda vinterdagar. Bergamo Hoodie i french navy under en yllekappa, med Sestriere Sweatpant i marinblått.",
          "På resa. Lätt fleece viks platt och är enkel att kombinera i lager, så en hoodie räcker för en sval morgon och en varm eftermiddag."
        ]
      },
      {
        "h": "Några avslutande råd",
        "list": [
          "Låt huvan ligga plant. En huva utan dragsko behöver inte justeras för att se färdig ut.",
          "Håll dig till en eller två färgfamiljer i hela klädseln.",
          "Välj lättare fleece när plagget ska bäras under andra lager.",
          "Tvätta fleece ut och in i 30 °C och låt det torka plant, så behåller ribb och huva formen."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se hela {{c:collection/|kollektionen}} eller läs om {{c:journal/lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie/|lager på lager i neutrala färger}}."
        ]
      }
    ]
  },
  {
    "slug": "heavyweight-vs-garment-dyed-cotton-tees-what-makes-a-t-shirt-hold-its-shape",
    "published": "2026-12-26",
    "seoTitle": "Heavyweight vs Garment-Dyed Cotton Tees",
    "title": "Heavyweight vs Garment-Dyed Cotton Tees: What Makes a T-Shirt Hold Its Shape",
    "desc": "A quiet guide to heavyweight and garment-dyed cotton tees: fabric weight, collar construction, fit and tonal cap pairings, and how to choose the right one.",
    "lede": "A good T-shirt is judged by how it holds its line: a collar that stays flat, shoulders that fall where they should, and a body that keeps its shape after washing. Fabric weight and the way the cotton is dyed decide most of that. This guide compares structured heavyweight jersey with garment-dyed heavyweight cotton, and shows how each pairs with a quiet cotton cap.",
    "hero": {
      "src": "assets/products/studio/arezzo-heavyweight-tee-bone-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Arezzo Heavyweight Tee in Bone, front view on white"
    },
    "products": [
      "arezzo-heavyweight-tee-bone",
      "arezzo-heavyweight-tee-black",
      "pistoia-garment-dyed-tee-faded-cream",
      "pistoia-garment-dyed-tee-faded-black",
      "savona-cap-dark-grey",
      "savona-cap-black",
      "wordmark-tee-natural-raw",
      "wordmark-tee-latte",
      "treviso-boxy-tee-ivory",
      "treviso-boxy-tee-black"
    ],
    "related": [
      "how-to-choose-a-heavyweight-cotton-t-shirt",
      "how-to-layer-a-boxy-tee-long-sleeve-and-hoodie",
      "quiet-luxury-accessories-caps-beanies-and-totes",
      "tung-bomull-och-plaggfargade-t-shirts-sa-hittar-du-ratt-passform"
    ],
    "sections": [
      {
        "h": "What makes a T-shirt hold its shape",
        "p": [
          "Three things decide whether a T-shirt keeps its form: the weight of the fabric, the construction of the collar, and the cut through the shoulders. A heavier jersey resists twisting and clings less, so the body hangs straight. A collar with enough rib, supported by tape at the neck and shoulders, stays round instead of stretching into a wide oval.",
          "Weight is usually given in grams per square metre. Around 200 g/m² is a substantial cotton tee; above 300 g/m² the fabric becomes dense enough to hold a sculpted, oversized line on its own. Neither is better in every case. The choice depends on whether you want structure or softness."
        ]
      },
      {
        "h": "Structured heavyweight jersey: the Arezzo Heavyweight Tee",
        "fig": {
          "src": "assets/products/studio/arezzo-heavyweight-tee-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Arezzo Heavyweight Tee in Black, front view on white"
        },
        "p": [
          "The {{p:arezzo-heavyweight-tee-bone|Arezzo Heavyweight Tee in bone}} and {{p:arezzo-heavyweight-tee-black|black}} is a unisex super heavyweight tee, 305 g/m², in 80% ring-spun cotton and 20% polyester. The fit is oversized, with rolled-forward drop shoulders and side seams, and the collar is a wide 2x2 rib with a taped neck and shoulders.",
          "That density is what gives the tee its architecture. The shoulders sit slightly forward, the sleeves hold a clean edge, and the body falls away from the torso rather than following it. A discreet ETTORE logo is printed at the left chest, in espresso-brown on bone and in cream on black, and the back is plain. It is oversized, so take your usual size, or size down for a closer fit."
        ]
      },
      {
        "h": "Garment-dyed heavyweight cotton: the Pistoia Garment-Dyed Tee",
        "fig": {
          "src": "assets/products/studio/pistoia-garment-dyed-tee-faded-cream-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Pistoia Garment-Dyed Tee in Faded Cream, front view on white"
        },
        "p": [
          "Garment dyeing colours the tee after it has been sewn, rather than dyeing the yarn first. The colour settles unevenly in the seams and along the ribs, which gives a softly faded, lived-in surface, and the fabric relaxes into a gentler hand.",
          "The {{p:pistoia-garment-dyed-tee-faded-black|Pistoia Garment-Dyed Tee in faded black}} and {{p:pistoia-garment-dyed-tee-faded-cream|faded cream}} is a unisex heavyweight tee in 100% cotton, 203 g/m², with a relaxed fit, a wide ribbed collar and a taped neck and shoulders. The same discreet ETTORE logo is printed at the left chest. It is lighter than the Arezzo, so it drapes a little more and feels softer from the first wear, while the taped collar keeps the neckline neat. Take your usual size."
        ]
      },
      {
        "h": "How to choose between them",
        "list": [
          "Choose heavyweight jersey when you want a crisp, structured silhouette that stands slightly away from the body, and an oversized line that keeps its shape.",
          "Choose garment-dyed cotton when you prefer a softer, relaxed fit and a gently faded colour that looks settled rather than new.",
          "Look at the collar. A wide rib with taped neck and shoulders is the detail that keeps a tee looking considered after many washes.",
          "Think about the rest of the outfit. A structured tee suits straight, tailored trousers; a garment-dyed tee sits easily with relaxed denim or soft sweatpants."
        ]
      },
      {
        "h": "Two more cotton tees: Positano and Treviso",
        "fig": {
          "src": "assets/products/studio/treviso-boxy-tee-ivory-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Treviso Boxy Tee in Ivory, front view on white"
        },
        "p": [
          "The {{p:wordmark-tee-natural-raw|Positano Tee in natural raw}} and {{p:wordmark-tee-latte|latte}} is a relaxed tee in 100% organic cotton single jersey, 215 g/m², panel-washed, with a ribbed neckline and a back neck tape. A brown ETTORE wordmark is printed on the chest, a quieter alternative when you want the name rather than the small logo.",
          "For women, the {{p:treviso-boxy-tee-ivory|Treviso Boxy Tee in ivory}} and {{p:treviso-boxy-tee-black|black}} is a garment-dyed tee in 100% ring-spun cotton, 207 g/m², with a relaxed, slightly cropped boxy body, dropped shoulders and a ribbed crew neck. It shows how garment dyeing works in a shorter, wider proportion."
        ]
      },
      {
        "h": "Tonal cap pairings: the Savona Cap",
        "fig": {
          "src": "assets/products/studio/savona-cap-dark-grey-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Savona Cap in Dark Grey, front view on white"
        },
        "p": [
          "A cap finishes a tee outfit best when it stays in the same colour family. The {{p:savona-cap-dark-grey|Savona Cap in dark grey}} and {{p:savona-cap-black|black}} is an unstructured cotton twill dad cap with a low-profile six-panel crown, a curved visor and a self-fabric strap with an antique-brass buckle. A small cream ETTORE logo sits at the centre front. One size, adjustable.",
          "Pair the Arezzo in black or the Pistoia in faded black with the Savona in black for one continuous dark tone. The dark grey Savona softens the Arezzo in bone and sits naturally beside the Pistoia in faded cream, where the contrast stays quiet."
        ]
      },
      {
        "h": "Wearing them well",
        "list": [
          "Keep the collar flat. Do not stretch it when pulling the tee over your head.",
          "Let an oversized tee fall from the shoulder; a half tuck works if the hem is long.",
          "Stay within one or two colour families, and let the cap follow the tee.",
          "Wash cotton tees inside out at 30 °C and dry them flat, so the collar and the shoulders keep their shape."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with free tracked shipping within the EU and 14 days to change your mind. See {{c:collection/tops/|the T-shirts}}, or read our guide to {{c:journal/how-to-choose-a-heavyweight-cotton-t-shirt/|choosing a heavyweight cotton T-shirt}}."
        ]
      }
    ]
  },
  {
    "slug": "tung-bomull-och-plaggfargade-t-shirts-sa-hittar-du-ratt-passform",
    "lang": "sv",
    "published": "2026-12-26",
    "seoTitle": "Tung bomull och plaggfärgade t-shirts",
    "title": "Tung bomull och plaggfärgade t-shirts: så hittar du rätt passform",
    "desc": "En stillsam guide till t-shirts i tung bomull och plaggfärgad bomull: tygets vikt, kragens konstruktion, passform och kepsar i samma färgton.",
    "lede": "En bra t-shirt känns igen på hur den håller linjen: en krage som ligger plant, axlar som faller där de ska och en kropp som behåller formen efter tvätt. Tygets vikt och hur bomullen färgas avgör det mesta. Här jämför vi strukturerad tung jersey med plaggfärgad tung bomull och visar hur båda kan bäras med en diskret keps i bomull.",
    "hero": {
      "src": "assets/products/studio/pistoia-garment-dyed-tee-faded-black-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Pistoia Garment-Dyed Tee i Faded Black, framifrån mot vit bakgrund"
    },
    "products": [
      "arezzo-heavyweight-tee-black",
      "arezzo-heavyweight-tee-bone",
      "pistoia-garment-dyed-tee-faded-black",
      "pistoia-garment-dyed-tee-faded-cream",
      "savona-cap-black",
      "savona-cap-dark-grey",
      "wordmark-tee-natural-raw",
      "wordmark-tee-latte",
      "treviso-boxy-tee-black",
      "treviso-boxy-tee-ivory"
    ],
    "related": [
      "heavyweight-vs-garment-dyed-cotton-tees-what-makes-a-t-shirt-hold-its-shape",
      "lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie",
      "ekologisk-bomull-och-tygvikt-guide",
      "lyxiga-accessoarer-keps-mossa-tygvaska"
    ],
    "sections": [
      {
        "h": "Det som får en t-shirt att hålla formen",
        "p": [
          "Tre saker avgör om en t-shirt behåller sin form: tygets vikt, kragens konstruktion och skärningen över axlarna. En tyngre jersey vrider sig mindre och följer kroppen mindre, så plagget hänger rakt. En krage med tillräckligt bred ribb, förstärkt med band i nacke och axlar, förblir rund i stället för att tänjas ut.",
          "Vikten anges oftast i gram per kvadratmeter. Runt 200 g/m² är en rejäl t-shirt i bomull; över 300 g/m² blir tyget så tätt att det håller en skulpterad, oversized linje av sig självt. Ingen av dem är bäst i alla lägen. Valet beror på om du vill ha struktur eller mjukhet."
        ]
      },
      {
        "h": "Strukturerad tung jersey: Arezzo Heavyweight Tee",
        "fig": {
          "src": "assets/products/studio/arezzo-heavyweight-tee-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Arezzo Heavyweight Tee i Bone, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:arezzo-heavyweight-tee-bone|Arezzo Heavyweight Tee i bone}} och {{p:arezzo-heavyweight-tee-black|svart}} är en unisex-t-shirt i extra tung kvalitet, 305 g/m², av 80 % ringspunnen bomull och 20 % polyester. Passformen är oversized, med axlar som rullar framåt och sidsömmar, och kragen är en bred 2x2-ribb med band i nacke och axlar.",
          "Tätheten ger t-shirten dess arkitektur. Axlarna ligger något framåt, ärmarna håller en ren kant och kroppen faller ut från bålen i stället för att följa den. En diskret ETTORE-logotyp är tryckt på vänster bröst, i espressobrun på bone och i creme på svart, och ryggen är enfärgad. Modellen är oversized, så välj din vanliga storlek eller gå ner en storlek för en tajtare passform."
        ]
      },
      {
        "h": "Plaggfärgad tung bomull: Pistoia Garment-Dyed Tee",
        "fig": {
          "src": "assets/products/studio/pistoia-garment-dyed-tee-faded-cream-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Pistoia Garment-Dyed Tee i Faded Cream, framifrån mot vit bakgrund"
        },
        "p": [
          "Plaggfärgning innebär att t-shirten färgas efter att den sytts, i stället för att garnet färgas först. Färgen lägger sig ojämnt i sömmar och längs ribben, vilket ger en mjukt blekt yta med en använd känsla, och tyget blir följsammare.",
          "{{p:pistoia-garment-dyed-tee-faded-black|Pistoia Garment-Dyed Tee i faded black}} och {{p:pistoia-garment-dyed-tee-faded-cream|faded cream}} är en unisex-t-shirt i tung bomull, 100 % bomull, 203 g/m², med avslappnad passform, bred ribbad krage och band i nacke och axlar. Samma diskreta ETTORE-logotyp är tryckt på vänster bröst. Den är lättare än Arezzo, faller därför lite mjukare och känns mjuk redan från första användningen, medan den förstärkta kragen håller halslinjen prydlig. Välj din vanliga storlek."
        ]
      },
      {
        "h": "Så väljer du mellan dem",
        "list": [
          "Välj tung jersey när du vill ha en krispig, strukturerad silhuett som står något ut från kroppen och en oversized linje som behåller formen.",
          "Välj plaggfärgad bomull när du föredrar en mjukare, avslappnad passform och en lätt blekt färg som ser inarbetad ut snarare än ny.",
          "Titta på kragen. En bred ribb med band i nacke och axlar är detaljen som får en t-shirt att se genomtänkt ut efter många tvättar.",
          "Tänk på resten av klädseln. En strukturerad t-shirt passar till raka, skräddade byxor; en plaggfärgad t-shirt fungerar fint med avslappnade jeans eller mjuka sweatpants."
        ]
      },
      {
        "h": "Två t-shirts till i bomull: Positano och Treviso",
        "fig": {
          "src": "assets/products/studio/positano-tee-natural-raw-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Positano Tee i Natural Raw, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:wordmark-tee-natural-raw|Positano Tee i natural raw}} och {{p:wordmark-tee-latte|latte}} är en avslappnad t-shirt i 100 % ekologisk bomullsjersey, 215 g/m², paneltvättad, med ribbad halsringning och band i nacken. En brun ETTORE-ordmärkning är tryckt på bröstet, ett stillsammare alternativ när du vill ha namnet snarare än den lilla logotypen.",
          "För damer är {{p:treviso-boxy-tee-ivory|Treviso Boxy Tee i ivory}} och {{p:treviso-boxy-tee-black|svart}} en plaggfärgad t-shirt i 100 % ringspunnen bomull, 207 g/m², med en avslappnad, något kort boxig kropp, nedhasade axlar och ribbad rund hals. Den visar hur plaggfärgning fungerar i en kortare och bredare proportion."
        ]
      },
      {
        "h": "Kepsar i samma färgton: Savona Cap",
        "fig": {
          "src": "assets/products/studio/savona-cap-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Savona Cap i Black, framifrån mot vit bakgrund"
        },
        "p": [
          "En keps fulländar en t-shirtklädsel bäst när den håller sig inom samma färgfamilj. {{p:savona-cap-dark-grey|Savona Cap i mörkgrått}} och {{p:savona-cap-black|svart}} är en ostrukturerad dad cap i bomullstwill med låg sexpanelad krona, böjd skärm och ett band i samma tyg med spänne i antik mässing. En liten ETTORE-logotyp i creme sitter mitt fram. En storlek, justerbar.",
          "Bär Arezzo i svart eller Pistoia i faded black med Savona i svart för en sammanhängande mörk ton. Savona i mörkgrått mjukar upp Arezzo i bone och ligger naturligt intill Pistoia i faded cream, där kontrasten förblir lågmäld."
        ]
      },
      {
        "h": "Så bär du dem",
        "list": [
          "Låt kragen ligga plant. Tänj inte ut den när du drar t-shirten över huvudet.",
          "Låt en oversized t-shirt falla från axeln; en halv instoppning fungerar om fållen är lång.",
          "Håll dig till en eller två färgfamiljer och låt kepsen följa t-shirten.",
          "Tvätta bomulls-t-shirts ut och in i 30 °C och låt dem torka plant, så behåller krage och axlar formen."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se {{c:collection/tops/|t-shirtarna}} eller läs om {{c:journal/ekologisk-bomull-och-tygvikt-guide/|ekologisk bomull och tygets vikt}}."
        ]
      }
    ]
  },
  {
    "slug": "cropped-and-boxy-tees-with-clean-zip-hoodies-effortless-everyday-layering",
    "published": "2026-12-27",
    "seoTitle": "Cropped and Boxy Tees with Clean Zip Hoodies",
    "title": "Cropped and Boxy Tees with Clean Zip Hoodies: Effortless Everyday Layering",
    "desc": "A quiet guide to cropped and boxy cotton tees layered under drawcord-free zip hoodies and structured outerwear, in bone, creme and faded black.",
    "lede": "A cropped or boxy tee changes the proportions of everything worn over it. The shorter hem leaves room for a relaxed layer above, and a zip hoodie without a drawcord keeps that layer clean. This guide shows how to combine the two, and how a structured zip jacket or a boxy crewneck completes the look in neutral tones.",
    "hero": {
      "src": "assets/products/studio/viterbo-garment-dyed-cropped-tee-faded-bone-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Viterbo Garment-Dyed Cropped Tee in Faded Bone, front view on white"
    },
    "products": [
      "viterbo-garment-dyed-cropped-tee-faded-bone",
      "viterbo-garment-dyed-cropped-tee-faded-black",
      "tivoli-boxy-tee-creme",
      "tivoli-boxy-tee-black",
      "pesaro-zip-hoodie-bone",
      "pesaro-zip-hoodie-black",
      "verona-zip-jacket-desert-dust",
      "vicenza-crewneck-bone",
      "vicenza-crewneck-black"
    ],
    "related": [
      "heavyweight-vs-garment-dyed-cotton-tees-what-makes-a-t-shirt-hold-its-shape",
      "drawcord-free-hoodies-and-lightweight-fleece-for-year-round-layering",
      "how-to-layer-a-boxy-tee-long-sleeve-and-hoodie",
      "croppad-och-boxig-t-shirt-med-zip-hoodie-enkla-lager-i-neutrala-toner"
    ],
    "sections": [
      {
        "h": "Why a shorter tee layers well",
        "p": [
          "A long tee bunches under a sweatshirt or jacket and shows below the hem in uneven folds. A cropped or boxy tee ends higher, around the hip, so the layer above falls straight and the line between the two pieces stays deliberate. The wider body also balances a relaxed hoodie, because both pieces share the same easy volume.",
          "The effect is quiet rather than revealing. With a high-waisted trouser or a straight jean, the cropped hem meets the waistband, and the outfit reads as proportion rather than exposure."
        ]
      },
      {
        "h": "Garment-dyed and structured: the Viterbo Garment-Dyed Cropped Tee",
        "fig": {
          "src": "assets/products/studio/viterbo-garment-dyed-cropped-tee-faded-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Viterbo Garment-Dyed Cropped Tee in Faded Black, front view on white"
        },
        "p": [
          "The {{p:viterbo-garment-dyed-cropped-tee-faded-bone|Viterbo Garment-Dyed Cropped Tee in faded bone}} and {{p:viterbo-garment-dyed-cropped-tee-faded-black|faded black}} is a women's cropped tee in 100% garment-dyed heavyweight cotton, 203 g/m². The fit is boxy and cropped, with rolled-forward shoulders, and the ribbed collar is supported by a taped neck and shoulders.",
          "Garment dyeing gives the cotton a soft, gently faded surface, so the tee sits naturally beside washed fleece and brushed outerwear. A discreet ETTORE logo is printed at the left chest, in espresso-brown on faded bone and in cream on faded black, and the back is plain."
        ]
      },
      {
        "h": "Soft and relaxed: the Tivoli Boxy Tee",
        "fig": {
          "src": "assets/products/studio/tivoli-boxy-tee-creme-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Tivoli Boxy Tee in Creme, front view on white"
        },
        "p": [
          "The {{p:tivoli-boxy-tee-creme|Tivoli Boxy Tee in creme}} and {{p:tivoli-boxy-tee-black|black}} is a women's boxy tee in 100% ring-spun cotton fine jersey, 153 g/m². The body is relaxed and slightly cropped at mid-length, with a ribbed collar and a taped neck and shoulders.",
          "The lighter jersey drapes more softly than heavyweight cotton, which makes it easy to wear under a zip hoodie without adding bulk. Choose Viterbo when you want structure and a clearly cropped line, and Tivoli when you prefer a softer, slightly longer boxy cut."
        ]
      },
      {
        "h": "A clean second layer: the Pesaro Zip Hoodie",
        "fig": {
          "src": "assets/products/studio/pesaro-zip-hoodie-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Pesaro Zip Hoodie in Bone, front view on white"
        },
        "p": [
          "The {{p:pesaro-zip-hoodie-bone|Pesaro Zip Hoodie in bone}} and {{p:pesaro-zip-hoodie-black|black}} is a unisex full-zip hoodie in lightweight 3-end fleece, 258 g/m², of 70% combed ring-spun cotton and 30% recycled polyester. The fit is relaxed with dropped shoulders, the full zip matches the fabric, and the unlined hood has no drawcord.",
          "Without a drawcord, the hood lies flat against the back and the neckline stays uninterrupted. Left open, the zip frames the tee beneath and shows a narrow column of its colour. Closed to the collar, the hoodie becomes a clean, simple top in its own right. A discreet ETTORE logo is printed at the left chest."
        ]
      },
      {
        "h": "Structured outerwear: the Verona Zip Jacket",
        "fig": {
          "src": "assets/products/studio/verona-zip-jacket-desert-dust-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Verona Zip Jacket in Desert Dust, front view on white"
        },
        "p": [
          "For cooler days, the {{p:verona-zip-jacket-desert-dust|Verona Zip Jacket in desert dust}} adds a firmer outer layer. It is a medium-fit zip-through in 85% organic cotton and 15% recycled polyester, brushed inside, 280 g/m², with a stand collar, a full-length metal zip, welt pockets and ribbed cuffs and hem.",
          "Worn over a cropped tee, with or without the zip hoodie in between, the stand collar keeps the neckline neat. Desert dust is a warm neutral that sits easily with faded bone, creme and black."
        ]
      },
      {
        "h": "An alternative layer: the Vicenza Crewneck",
        "fig": {
          "src": "assets/products/studio/vicenza-crewneck-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Vicenza Crewneck in Bone, front view on white"
        },
        "p": [
          "When a zip is not needed, the {{p:vicenza-crewneck-bone|Vicenza Crewneck in bone}} and {{p:vicenza-crewneck-black|black}} offers the same relaxed ease. It is a women's crewneck in lightweight fleece of 70% combed ring-spun cotton and 30% recycled polyester, with a boxy, slightly cropped fit, dropped shoulders and balloon sleeves with ribbed cuffs.",
          "Because the crewneck is itself slightly cropped, it pairs naturally with a cropped tee and a high waist, keeping the proportions short and balanced from shoulder to hem."
        ]
      },
      {
        "h": "Neutral combinations that work",
        "list": [
          "Tonal light. Viterbo in faded bone under Pesaro in bone, with the zip open. The two light tones differ just enough to show the layers.",
          "Soft contrast. Tivoli in creme under Pesaro in black, left open, so the pale tee shows as a narrow line down the front.",
          "All dark. Viterbo or Tivoli in faded black or black under Pesaro in black, finished with the Verona Zip Jacket for structure.",
          "Warm neutral. Tivoli in creme with the Vicenza Crewneck in bone, and the Verona Zip Jacket in desert dust over the top on colder mornings."
        ]
      },
      {
        "h": "A few closing notes",
        "list": [
          "Let the cropped hem meet the waistband of a high-waisted trouser or jean.",
          "Leave the zip hoodie open or close it fully; a half-open zip looks less considered.",
          "Keep the hood flat. A hood without a drawcord needs no adjustment.",
          "Stay within one or two colour families across the outfit.",
          "Wash cotton and fleece inside out at 30 °C and dry flat, so collars, ribs and the hood keep their shape."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order, with free tracked shipping within the EU and 14 days to change your mind. See the {{c:collection/women/|women's collection}} or read about {{c:journal/drawcord-free-hoodies-and-lightweight-fleece-for-year-round-layering/|drawcord-free hoodies and lightweight fleece}}."
        ]
      }
    ]
  },
  {
    "slug": "croppad-och-boxig-t-shirt-med-zip-hoodie-enkla-lager-i-neutrala-toner",
    "lang": "sv",
    "published": "2026-12-27",
    "seoTitle": "Croppad och boxig t-shirt med zip-hoodie",
    "title": "Croppad och boxig t-shirt med zip-hoodie: enkla lager i neutrala toner",
    "desc": "En stillsam guide till croppade och boxiga t-shirts i bomull under zip-hoodies utan dragsko och strukturerade ytterplagg, i bone, creme och faded black.",
    "lede": "En croppad eller boxig t-shirt förändrar proportionerna i allt som bärs över den. Den kortare fållen ger plats åt ett avslappnat lager ovanpå, och en zip-hoodie utan dragsko håller det lagret rent. Här visar vi hur de två kombineras, och hur en strukturerad zip-jacka eller en boxig crewneck fulländar klädseln i neutrala toner.",
    "hero": {
      "src": "assets/products/studio/tivoli-boxy-tee-creme-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Tivoli Boxy Tee i Creme, framifrån mot vit bakgrund"
    },
    "products": [
      "viterbo-garment-dyed-cropped-tee-faded-bone",
      "viterbo-garment-dyed-cropped-tee-faded-black",
      "tivoli-boxy-tee-creme",
      "tivoli-boxy-tee-black",
      "pesaro-zip-hoodie-bone",
      "pesaro-zip-hoodie-black",
      "verona-zip-jacket-desert-dust",
      "vicenza-crewneck-bone",
      "vicenza-crewneck-black"
    ],
    "related": [
      "tung-bomull-och-plaggfargade-t-shirts-sa-hittar-du-ratt-passform",
      "hoodie-utan-dragsko-och-latt-fleece-for-arets-alla-sasonger",
      "lager-pa-lager-i-neutrala-farger-t-shirt-langarmad-och-hoodie",
      "cropped-and-boxy-tees-with-clean-zip-hoodies-effortless-everyday-layering"
    ],
    "sections": [
      {
        "h": "Varför en kortare t-shirt fungerar i lager",
        "p": [
          "En lång t-shirt korvar sig under en sweatshirt eller jacka och sticker fram under fållen i ojämna veck. En croppad eller boxig t-shirt slutar högre upp, kring höften, så att lagret ovanpå faller rakt och övergången mellan plaggen blir medveten. Den vidare kroppen balanserar också en avslappnad hoodie, eftersom båda plaggen har samma lediga volym.",
          "Effekten är stillsam snarare än avslöjande. Med en byxa eller ett par jeans med hög midja möter den croppade fållen linningen, och klädseln läses som proportion snarare än exponering."
        ]
      },
      {
        "h": "Plaggfärgad och strukturerad: Viterbo Garment-Dyed Cropped Tee",
        "fig": {
          "src": "assets/products/studio/viterbo-garment-dyed-cropped-tee-faded-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Viterbo Garment-Dyed Cropped Tee i Faded Bone, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:viterbo-garment-dyed-cropped-tee-faded-bone|Viterbo Garment-Dyed Cropped Tee i faded bone}} och {{p:viterbo-garment-dyed-cropped-tee-faded-black|faded black}} är en croppad t-shirt för dam i 100 % plaggfärgad, tung bomull, 203 g/m². Passformen är boxig och croppad med framåtrullade axlar, och den ribbade kragen stöds av tejp i nacke och axlar.",
          "Plaggfärgningen ger bomullen en mjuk, lätt blekt yta, så att t-shirten naturligt hör ihop med tvättad fleece och borstade ytterplagg. En diskret ETTORE-logotyp är tryckt på vänster bröst, i espressobrun på faded bone och i creme på faded black, och ryggen är enfärgad."
        ]
      },
      {
        "h": "Mjuk och avslappnad: Tivoli Boxy Tee",
        "fig": {
          "src": "assets/products/studio/tivoli-boxy-tee-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Tivoli Boxy Tee i Black, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:tivoli-boxy-tee-creme|Tivoli Boxy Tee i creme}} och {{p:tivoli-boxy-tee-black|svart}} är en boxig t-shirt för dam i fintrikå av 100 % ringspunnen bomull, 153 g/m². Kroppen är avslappnad och lätt croppad i mellanlängd, med ribbad krage och tejp i nacke och axlar.",
          "Den lättare trikån faller mjukare än tung bomull, vilket gör den enkel att bära under en zip-hoodie utan att det blir klumpigt. Välj Viterbo när du vill ha struktur och en tydligt croppad linje, och Tivoli när du föredrar en mjukare, något längre boxig skärning."
        ]
      },
      {
        "h": "Ett rent andra lager: Pesaro Zip Hoodie",
        "fig": {
          "src": "assets/products/studio/pesaro-zip-hoodie-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Pesaro Zip Hoodie i Black, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:pesaro-zip-hoodie-bone|Pesaro Zip Hoodie i bone}} och {{p:pesaro-zip-hoodie-black|svart}} är en zip-hoodie för alla i lätt 3-trådsfleece, 258 g/m², av 70 % kammad ringspunnen bomull och 30 % återvunnen polyester. Passformen är avslappnad med nedhasade axlar, dragkedjan har samma färg som tyget och den ofodrade huvan saknar dragsko.",
          "Utan dragsko ligger huvan plant mot ryggen och halslinjen förblir obruten. Öppen ramar dragkedjan in t-shirten under och visar en smal rand av dess färg. Stängd upp till kragen blir hoodien en ren och enkel överdel i sig. En diskret ETTORE-logotyp är tryckt på vänster bröst."
        ]
      },
      {
        "h": "Strukturerat ytterplagg: Verona Zip Jacket",
        "fig": {
          "src": "assets/products/studio/verona-zip-jacket-desert-dust-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Verona Zip Jacket i Desert Dust, framifrån mot vit bakgrund"
        },
        "p": [
          "Kallare dagar ger {{p:verona-zip-jacket-desert-dust|Verona Zip Jacket i desert dust}} ett fastare yttre lager. Det är en jacka med dragkedja i medium passform, 85 % ekologisk bomull och 15 % återvunnen polyester, borstad insida, 280 g/m², med ståkrage, hellång metalldragkedja, passpoalfickor samt ribbade muddar och fåll.",
          "Över en croppad t-shirt, med eller utan zip-hoodien emellan, håller ståkragen halslinjen prydlig. Desert dust är en varm neutral ton som passar lätt ihop med faded bone, creme och svart."
        ]
      },
      {
        "h": "Ett alternativt lager: Vicenza Crewneck",
        "fig": {
          "src": "assets/products/studio/vicenza-crewneck-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Vicenza Crewneck i Black, framifrån mot vit bakgrund"
        },
        "p": [
          "När ingen dragkedja behövs ger {{p:vicenza-crewneck-bone|Vicenza Crewneck i bone}} och {{p:vicenza-crewneck-black|svart}} samma avslappnade känsla. Det är en crewneck för dam i lätt fleece av 70 % kammad ringspunnen bomull och 30 % återvunnen polyester, med boxig, lätt croppad passform, nedhasade axlar och ballongärmar med ribbade muddar.",
          "Eftersom crewnecken själv är lätt croppad passar den naturligt med en croppad t-shirt och hög midja, och håller proportionerna korta och balanserade från axel till fåll."
        ]
      },
      {
        "h": "Neutrala kombinationer som fungerar",
        "list": [
          "Ton i ton, ljust. Viterbo i faded bone under Pesaro i bone, med öppen dragkedja. De två ljusa tonerna skiljer sig precis tillräckligt för att lagren ska synas.",
          "Mjuk kontrast. Tivoli i creme under Pesaro i svart, öppen, så att den ljusa t-shirten syns som en smal linje framtill.",
          "Helt mörkt. Viterbo eller Tivoli i faded black eller svart under Pesaro i svart, avslutat med Verona Zip Jacket för struktur.",
          "Varm neutral. Tivoli i creme med Vicenza Crewneck i bone och Verona Zip Jacket i desert dust överst på kallare morgnar."
        ]
      },
      {
        "h": "Några avslutande råd",
        "list": [
          "Låt den croppade fållen möta linningen på en byxa eller jeans med hög midja.",
          "Låt zip-hoodien vara öppen eller stäng den helt; en halvöppen dragkedja ser mindre genomtänkt ut.",
          "Låt huvan ligga plant. En huva utan dragsko behöver inte justeras.",
          "Håll dig till en eller två färgfamiljer i hela klädseln.",
          "Tvätta bomull och fleece ut och in i 30 °C och låt torka plant, så behåller kragar, ribb och huva formen."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se {{c:collection/women/|damkollektionen}} eller läs om {{c:journal/hoodie-utan-dragsko-och-latt-fleece-for-arets-alla-sasonger/|hoodie utan dragsko och lätt fleece}}."
        ]
      }
    ]
  },
  {
    "slug": "heavyweight-polo-crewnecks-matching-fleece-sets-and-corduroy-caps",
    "published": "2026-12-27",
    "seoTitle": "Polo-Collar Crewnecks, Fleece Sets and Corduroy Caps",
    "title": "Heavyweight Polo-Collar Crewnecks, Matching Fleece Sets and Corduroy Caps",
    "desc": "How a 440 GSM polo-collar crewneck, a 258 GSM matching fleece sweatpant set and an 8-wale corduroy cap bring structure and texture to everyday dressing.",
    "lede": "Casual dressing looks deliberate when every piece carries its own architecture: a collar that holds a clean line without buttons, fleece trousers cut from the exact fabric as the top above them, and a wide-wale corduroy cap that adds quiet texture. This guide covers how to wear ETTORE's Ferrara Polo Collar Crewneck, Ravenna Fleece Sweatpant and Sanremo Corduroy Cap together and separately.",
    "hero": {
      "src": "assets/products/studio/ferrara-polo-collar-crewneck-cacao-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Ferrara Polo Collar Crewneck in Cacao, front view on white"
    },
    "products": [
      "ferrara-polo-collar-crewneck-cacao",
      "ferrara-polo-collar-crewneck-black",
      "ravenna-fleece-sweatpant-bone",
      "ravenna-fleece-sweatpant-black",
      "sanremo-corduroy-cap-khaki",
      "sanremo-corduroy-cap-black",
      "rimini-crewneck-bone",
      "rimini-crewneck-black",
      "pesaro-zip-hoodie-bone",
      "pesaro-zip-hoodie-black"
    ],
    "sections": [
      {
        "h": "Why fabric weight and texture do the styling",
        "p": [
          "When a wardrobe stays within black, cacao, bone and khaki, visual interest comes from structure and surface rather than pattern. A dense 440 g/m² fleece holds a crisp shoulder and collar all day; a lighter 258 g/m² fleece drapes smoothly down the leg; and 8-wale cotton corduroy introduces soft vertical ribbing that catches natural light without feeling loud.",
          "Combining those three weights gives an outfit quiet depth. Heavy fleece anchors the upper body, midweight matching fleece keeps trousers streamlined, and corduroy finishes the silhouette at the crown."
        ]
      },
      {
        "h": "Structured knitwear without buttons: the Ferrara Polo Collar Crewneck",
        "fig": {
          "src": "assets/products/studio/ferrara-polo-collar-crewneck-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Ferrara Polo Collar Crewneck in Black, front view on white"
        },
        "p": [
          "The {{p:ferrara-polo-collar-crewneck-cacao|Ferrara Polo Collar Crewneck in cacao}} and {{p:ferrara-polo-collar-crewneck-black|black}} bridges the gap between a classic sweatshirt and a tailored knit. Cut from 440 GSM (13 oz) 3-end reactive-dyed heavyweight fleece, it features a structured fold-down polo collar with a clean buttonless placket, ribbed cuffs and hem, and a discreet cream ETTORE logo at the left chest.",
          "A continuous pass-through pocket is concealed inside the side seams rather than stitched across the front, keeping the torso completely uninterrupted. Wear it solo over tailored trousers or dark denim, or let the collar sit neatly above a wool coat."
        ]
      },
      {
        "h": "Matching 258 GSM sets: the Ravenna Fleece Sweatpant",
        "fig": {
          "src": "assets/products/studio/ravenna-fleece-sweatpant-bone-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Ravenna Fleece Sweatpant in Bone, front view on white"
        },
        "p": [
          "The {{p:ravenna-fleece-sweatpant-bone|Ravenna Fleece Sweatpant in bone}} and {{p:ravenna-fleece-sweatpant-black|black}} is cut from 258 GSM (7.6 oz) 3-end ReFlex fleece: 70% combed ring-spun US cotton and 30% recycled polyester. The leg is relaxed through the thigh and tapers cleanly to elasticated ankle cuffs, with side-seam pockets, a tonal drawcord and a discreet ETTORE logo high on the left leg.",
          "Because Ravenna shares the exact 258 GSM fleece and dye lots as the {{p:rimini-crewneck-bone|Rimini Crewneck}} and the {{p:pesaro-zip-hoodie-bone|Pesaro Zip Hoodie}} in both {{p:rimini-crewneck-black|black}} and bone, the pieces form a true head-to-toe set with zero shade drift between top and trouser."
        ]
      },
      {
        "h": "Quiet texture at the crown: the Sanremo Corduroy Cap",
        "fig": {
          "src": "assets/products/studio/sanremo-corduroy-cap-khaki-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Sanremo Corduroy Cap in Khaki, front view on white"
        },
        "p": [
          "The {{p:sanremo-corduroy-cap-khaki|Sanremo Corduroy Cap in khaki}} and {{p:sanremo-corduroy-cap-black|black}} is made from 100% cotton 8-wale Partridge corduroy. Its unstructured six-panel mid-profile crown settles naturally with wear, paired with a flat peak, tonal under-peak and a self-fabric corduroy strap secured by a brushed metal clasp.",
          "Finished with a small ETTORE logo at the centre front — espresso-brown on khaki and cream on black — the cap adds tactile warmth to smooth fleece and heavyweight cotton without competing with the rest of the look."
        ]
      },
      {
        "h": "Four tonal combinations to wear now",
        "list": [
          "Deep cacao and bone. Ferrara Polo Collar Crewneck in cacao over Ravenna Fleece Sweatpant in bone, finished with the Sanremo Corduroy Cap in khaki for a warm earth-and-cream palette.",
          "Monochrome black. Ferrara Polo Collar Crewneck in black with Ravenna Fleece Sweatpant in black and the Sanremo Corduroy Cap in black; three different textures keep an all-black outfit dimensional.",
          "Exact-match light set. Rimini Crewneck in bone with Ravenna Fleece Sweatpant in bone, layered under an open Pesaro Zip Hoodie in bone or black on cooler mornings.",
          "Travel uniform. Pesaro Zip Hoodie in black over a crisp tee, paired with Ravenna Fleece Sweatpant in black and the Sanremo Corduroy Cap in khaki to soften the dark base."
        ]
      },
      {
        "h": "Care and longevity",
        "list": [
          "Wash 440 GSM and 258 GSM fleece inside out at 30 °C on a gentle cycle and dry flat so collars, cuffs and waistbands keep their tension.",
          "Avoid fabric softener on reactive-dyed heavyweight cotton; it coats the fibres and dulls the dry, structured handfeel.",
          "Spot-clean 8-wale cotton corduroy with a soft damp cloth and brush lightly along the wale to keep the nap even."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE garment is finished to order, with free tracked EU delivery and 14-day returns. Browse the {{c:collection/|full collection}} or read our guide to {{c:journal/cropped-and-boxy-tees-with-clean-zip-hoodies-effortless-everyday-layering/|cropped and boxy tees layered with clean zip hoodies}}."
        ]
      }
    ],
    "related": [
      "cropped-and-boxy-tees-with-clean-zip-hoodies-effortless-everyday-layering",
      "how-to-style-ettore-sweatpants",
      "how-to-wear-neutral-colours"
    ]
  },
  {
    "slug": "tung-polokrage-crewneck-matchande-fleece-set-och-manchesterkeps",
    "lang": "sv",
    "published": "2026-12-27",
    "seoTitle": "Polokrage-crewneck, matchande fleece-set och manchesterkeps",
    "title": "Tung polokrage-crewneck, matchande fleece-set och manchesterkeps: struktur i vardagen",
    "desc": "Så skapar en 440 g/m² crewneck med polokrage, matchande 258 g/m² fleecebyxor och en 8-wale manchesterkeps djup och balans i svart, cacao, bone och khaki.",
    "lede": "Avslappnad klädsel känns genomtänkt när varje plagg har egen arkitektur: en krage som håller linjen utan knappar, fleecebyxor i exakt samma tyg som tröjan ovanpå och en keps i bredspårig manchester som tillför textur. Här går vi igenom hur ETTOREs Ferrara Polo Collar Crewneck, Ravenna Fleece Sweatpant och Sanremo Corduroy Cap bärs tillsammans och var för sig.",
    "hero": {
      "src": "assets/products/studio/ferrara-polo-collar-crewneck-black-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Ferrara Polo Collar Crewneck i Black, framifrån mot vit bakgrund"
    },
    "products": [
      "ferrara-polo-collar-crewneck-black",
      "ferrara-polo-collar-crewneck-cacao",
      "ravenna-fleece-sweatpant-black",
      "ravenna-fleece-sweatpant-bone",
      "sanremo-corduroy-cap-black",
      "sanremo-corduroy-cap-khaki",
      "rimini-crewneck-black",
      "rimini-crewneck-bone",
      "pesaro-zip-hoodie-black",
      "pesaro-zip-hoodie-bone"
    ],
    "sections": [
      {
        "h": "När tygvikt och yta gör jobbet",
        "p": [
          "I en palett av svart, cacao, bone och khaki kommer uttrycket från material och fall snarare än mönster. En kraftig fleece på 440 g/m² håller axel och krage på plats hela dagen, en smidigare fleece på 258 g/m² ger ett mjukt fall längs benet, och 8-wale bomullsmanchester skapar en lugn vertikal struktur som fångar ljuset.",
          "Genom att kombinera dessa tre kvaliteter får en enkel vardagsklädsel tydlig tyngd och balans, utan att kännas överarbetad."
        ]
      },
      {
        "h": "Struktur utan knappar: Ferrara Polo Collar Crewneck",
        "fig": {
          "src": "assets/products/studio/ferrara-polo-collar-crewneck-cacao-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Ferrara Polo Collar Crewneck i Cacao, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:ferrara-polo-collar-crewneck-cacao|Ferrara Polo Collar Crewneck i cacao}} och {{p:ferrara-polo-collar-crewneck-black|svart}} förenar känslan av en tung sweatshirt med linjerna hos en polotröja. Den är sydd i 440 g/m² (13 oz) reaktivfärgad 3-trådsfleece med nedvikt polokrage, ren knapplös knäppning, ribbade muddar och en diskret krämfärgad ETTORE-logotyp på vänster bröst.",
          "En dold genomgående ficka ligger infälld i sidsömmarna i stället för utanpå magen, så att fronten förblir helt slät. Bär den direkt till raka byxor eller låt kragen vila snyggt över en ullrock."
        ]
      },
      {
        "h": "Exakt matchat fleece-set: Ravenna Fleece Sweatpant",
        "fig": {
          "src": "assets/products/studio/ravenna-fleece-sweatpant-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Ravenna Fleece Sweatpant i Black, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:ravenna-fleece-sweatpant-black|Ravenna Fleece Sweatpant i svart}} och {{p:ravenna-fleece-sweatpant-bone|bone}} är sydd i 258 g/m² (7,6 oz) 3-tråds ReFlex-fleece av 70 % kammad ringspunnen bomull och 30 % återvunnen polyester. Passformen är avslappnad över låret med lätt avsmalnande ben mot elastiska benslut, sidofickor, ton-i-ton-dragsko och en diskret ETTORE-logotyp högt på vänster ben.",
          "Eftersom Ravenna använder exakt samma 258 g/m² fleece och färgbad som {{p:rimini-crewneck-black|Rimini Crewneck}} och {{p:pesaro-zip-hoodie-black|Pesaro Zip Hoodie}} i både svart och {{p:rimini-crewneck-bone|bone}}, får du ett helt enhetligt set utan nyansskillnad mellan överdel och byxa."
        ]
      },
      {
        "h": "Bredspårig textur: Sanremo Corduroy Cap",
        "fig": {
          "src": "assets/products/studio/sanremo-corduroy-cap-black-front.jpg",
          "w": 1200,
          "h": 1600,
          "alt": "ETTORE Sanremo Corduroy Cap i Black, framifrån mot vit bakgrund"
        },
        "p": [
          "{{p:sanremo-corduroy-cap-black|Sanremo Corduroy Cap i svart}} och {{p:sanremo-corduroy-cap-khaki|khaki}} är gjord i 100 % bomull, 8-wale Partridge-manchester. Den ostrukturerade sex-panelskonstruktionen formar sig mjukt efter huvudet, med rak skärm, matchande undersida och ett justerbart band i samma manchester med borstat metallspänne.",
          "Med en liten ETTORE-logotyp mitt fram — krämfärgad på svart och espressobrun på khaki — bryter kepsen av släta fleeceytor med en varm, taktil finish."
        ]
      },
      {
        "h": "Fyra tonala kombinationer för vardag och resa",
        "list": [
          "Cacao och bone. Ferrara Polo Collar Crewneck i cacao med Ravenna Fleece Sweatpant i bone och Sanremo Corduroy Cap i khaki för en mjuk jordtonad helhet.",
          "Helt i svart med skilda ytor. Ferrara Polo Collar Crewneck i svart, Ravenna Fleece Sweatpant i svart och Sanremo Corduroy Cap i svart — tung fleece, smidig fleece och manchester håller helheten levande.",
          "Ljust helset. Rimini Crewneck i bone tillsammans med Ravenna Fleece Sweatpant i bone, kompletterat med en öppen Pesaro Zip Hoodie i bone eller svart.",
          "Reseklädsel. Pesaro Zip Hoodie i svart över en ren t-shirt, med Ravenna Fleece Sweatpant i svart och Sanremo Corduroy Cap i khaki som mjuk kontrast."
        ]
      },
      {
        "h": "Skötsel som bevarar formen",
        "list": [
          "Tvätta både 440 g/m² och 258 g/m² fleece ut och in i 30 °C på skonsamt program och låt torka plant, så behåller krage, muddar och midja sin spänst.",
          "Undvik sköljmedel på tung reaktivfärgad bomullsfleece för att bevara den torra, strukturerade ytan.",
          "Torka av manchesterkepsen punktvis med en lätt fuktad trasa och borsta försiktigt längs spåren."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se {{c:collection/|hela kollektionen}} eller läs vår guide om {{c:journal/croppad-och-boxig-t-shirt-med-zip-hoodie-enkla-lager-i-neutrala-toner/|croppad och boxig t-shirt med zip-hoodie}}."
        ]
      }
    ],
    "related": [
      "croppad-och-boxig-t-shirt-med-zip-hoodie-enkla-lager-i-neutrala-toner",
      "lyxig-hoodie-dam-och-herr",
      "tidlosa-basplagg-ekologisk-bomull"
    ]
  },
  {
    "slug": "chore-jackets-organic-rib-tanks-and-heavyweight-fleece-joggers",
    "published": "2026-12-28",
    "seoTitle": "Chore Jackets, Organic Rib Tanks and Fleece Joggers",
    "title": "How to Style a Cotton Drill Chore Jacket with Organic Rib Tanks and Fleece Joggers",
    "desc": "How a washed cotton drill chore jacket, a structured 2x2 organic rib tank and a 350 GSM brushed fleece jogger create an effortless three-layer uniform.",
    "lede": "The quietest way to elevate everyday dressing is contrast in hand-feel rather than contrast in colour. Pairing crisp washed cotton drill over a close-fitting ribbed organic base layer and substantial brushed fleece trousers creates proportion, structure and ease in three considered pieces. This guide explores how to wear ETTORE's Padova Chore Jacket, Siracusa Organic Rib Tank and Bologna Organic Jogger together and across the wider wardrobe.",
    "hero": {
      "src": "assets/products/studio/padova-chore-jacket-army-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Padova Chore Jacket in Army, front view on white"
    },
    "products": [
      "padova-chore-jacket-army",
      "padova-chore-jacket-black",
      "siracusa-organic-rib-tank-bone",
      "siracusa-organic-rib-tank-black",
      "bologna-organic-jogger-latte",
      "bologna-organic-jogger-natural-raw",
      "amalfi-crewneck-latte",
      "amalfi-crewneck-natural-raw",
      "tropea-sweatpant-espresso",
      "ravenna-fleece-sweatpant-bone"
    ],
    "sections": [
      {
        "h": "Why three distinct cotton textures work together",
        "p": [
          "When an outfit stays within muted neutrals — army olive, black, warm bone, latte and undyed natural raw — fabric architecture carries the look. A heavyweight washed drill outer layer holds a clean shoulder and collar line, a 2x2 ribbed knit sits smoothly against the body without bulk, and 350 GSM brushed fleece adds weight and clean drape from the hip to the ankle.",
          "Each piece in this capsule is cut to stand alone and to layer without fighting for space, finished only with a discreet ETTORE logo."
        ]
      },
      {
        "h": "Structured outerwear with ease: the Padova Chore Jacket",
        "p": [
          "Cut from heavyweight washed 100% cotton drill, the {{p:padova-chore-jacket-army|Padova Chore Jacket in Army}} and {{p:padova-chore-jacket-black|Padova Chore Jacket in Black}} translate traditional workwear utility into quiet Italian tailoring. A pointed shirt collar, straight relaxed cuffs, four generous patch pockets and matte natural corozo buttons give the jacket presence whether worn buttoned as an overshirt or left open over knitwear.",
          "The washed drill softens immediately at the seams while retaining enough body to frame relaxed trousers cleanly."
        ]
      },
      {
        "h": "The refined foundation: the Siracusa Organic Rib Tank",
        "p": [
          "Designed for women who want a base layer that holds its line wash after wash, the {{p:siracusa-organic-rib-tank-bone|Siracusa Organic Rib Tank in Bone}} and {{p:siracusa-organic-rib-tank-black|Siracusa Organic Rib Tank in Black}} are knitted from structured 2x2 ribbed organic cotton with wide self-fabric binding at the neckline and armholes.",
          "Because the rib lies flat without clinging or twisting, it slips effortlessly beneath an open chore jacket, a heavyweight crewneck or a zip layer, and reads equally composed worn solo in warmer interiors."
        ]
      },
      {
        "h": "Substantial 350 GSM drape: the Bologna Organic Jogger",
        "p": [
          "Most joggers lose their silhouette after a few wears because the fleece is too light. The {{p:bologna-organic-jogger-latte|Bologna Organic Jogger in Latte}} and {{p:bologna-organic-jogger-natural-raw|Bologna Organic Jogger in Natural Raw}} use 350 GSM brushed 3-end fleece in 80% organic combed ring-spun cotton and 20% recycled polyester for a smooth outer face and structured tapered leg.",
          "Dyed-to-match flat drawcords, clean side-seam pockets, a rear patch pocket and neat ribbed cuffs keep the finish quiet enough to pair with tailored outerwear, leather loafers or minimal trainers."
        ]
      },
      {
        "h": "Four tonal combinations to wear now",
        "list": [
          "Earth and bone. Padova Chore Jacket in Army worn open over the Siracusa Organic Rib Tank in Bone and Bologna Organic Jogger in Natural Raw for a calm, sunlit palette.",
          "Warm monochrome. Bologna Organic Jogger in Latte paired with the {{p:amalfi-crewneck-latte|Amalfi Crewneck in Latte}}, anchored by the Padova Chore Jacket in Black when heading outdoors.",
          "Evening minimal. Padova Chore Jacket in Black buttoned halfway over the Siracusa Organic Rib Tank in Black and {{p:ravenna-fleece-sweatpant-bone|Ravenna Fleece Sweatpant in Bone}} for crisp light-and-dark contrast.",
          "Olive and espresso. Padova Chore Jacket in Army paired with the {{p:tropea-sweatpant-espresso|Tropea Sweatpant in Espresso}} and a light base layer for grounded weekend utility."
        ]
      },
      {
        "h": "Care and longevity",
        "list": [
          "Wash the Padova Chore Jacket cold on a gentle cycle with buttons fastened and hang to dry; the washed cotton drill develops a softer hand without losing its collar structure.",
          "Wash the Siracusa Organic Rib Tank and 350 GSM Bologna Organic Jogger inside out at 30 °C and reshape while damp so the 2x2 rib and ankle cuffs keep their recovery.",
          "Skip fabric softener on organic brushed fleece and heavy cotton drill to preserve breathability and crisp surface texture."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order with free tracked EU shipping and 14-day returns. Browse the {{c:collection/|full collection}} or read our previous guide on {{c:journal/heavyweight-polo-crewnecks-matching-fleece-sets-and-corduroy-caps/|heavyweight polo-collar crewnecks, matching fleece sets and corduroy caps}}."
        ]
      }
    ],
    "related": [
      "heavyweight-polo-crewnecks-matching-fleece-sets-and-corduroy-caps",
      "how-to-style-ettore-sweatpants",
      "how-to-wear-neutral-colours"
    ]
  },
  {
    "slug": "chore-jacket-ekologiskt-ribblinne-och-tunga-fleecejoggers",
    "lang": "sv",
    "published": "2026-12-28",
    "seoTitle": "Chore jacket, ekologiskt ribblinne och fleecejoggers",
    "title": "Chore jacket i bomullstwill, ekologiskt ribblinne och tunga fleecejoggers",
    "desc": "Så bygger du en avskalad vardagsuniform med en tvättad chore jacket i kraftig bomull, ett 2x2-ribbat ekologiskt linne och 350 g/m² borstade fleecejoggers.",
    "lede": "Det mest effektfulla sättet att lyfta vardagsplagg är kontrast i materialkänsla snarare än i färg. En tvättad chore jacket i kraftig bomullstwill över ett strukturerat ekologiskt ribblinne och borstade fleecejoggers i 350 g/m² ger både tydlig siluett och avslappnad komfort. I den här guiden visar vi hur du bär ETTOREs Padova Chore Jacket, Siracusa Organic Rib Tank och Bologna Organic Jogger tillsammans och var för sig.",
    "hero": {
      "src": "assets/products/studio/padova-chore-jacket-black-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Padova Chore Jacket i Black, framifrån mot vit bakgrund"
    },
    "products": [
      "padova-chore-jacket-black",
      "padova-chore-jacket-army",
      "siracusa-organic-rib-tank-black",
      "siracusa-organic-rib-tank-bone",
      "bologna-organic-jogger-latte",
      "bologna-organic-jogger-natural-raw",
      "amalfi-crewneck-latte",
      "amalfi-crewneck-natural-raw",
      "tropea-sweatpant-espresso",
      "ravenna-fleece-sweatpant-bone"
    ],
    "sections": [
      {
        "h": "Därför fungerar tre olika bomullsstrukturer i samma outfit",
        "p": [
          "När färgskalan hålls lugn och tonal — svart, dämpad army-oliv, varm bone, latte och ofärgad natural raw — är det tygernas fall och yta som skapar uttrycket. Kraftig tvättad bomullstwill ger struktur kring axlar och krage, 2x2-ribbad ekologisk bomull ligger slätt närmast kroppen utan att bylsa sig, och tung borstad fleece ger tyngd från höft till ankel.",
          "Varje plagg är utformat för att fungera lika väl ensamt som i lager, med endast en diskret ETTORE-logotyp."
        ]
      },
      {
        "h": "Strukturerat ytterplagg med lätthet: Padova Chore Jacket",
        "p": [
          "{{p:padova-chore-jacket-black|Padova Chore Jacket i svart}} och {{p:padova-chore-jacket-army|Padova Chore Jacket i army}} är sydda i kraftig tvättad 100 % bomullstwill med klassisk skjortkrage, raka ärmslut, fyra rymliga utanpåfickor och matta knappar i naturlig corozo.",
          "Den tvättade ytan gör jackan följsam redan från första användningen samtidigt som tyngden håller linjerna rena, både knäppt som overshirt och öppen över stickat eller ribbat baslager."
        ]
      },
      {
        "h": "Det rena baslagret: Siracusa Organic Rib Tank",
        "p": [
          "För dam är {{p:siracusa-organic-rib-tank-black|Siracusa Organic Rib Tank i svart}} och {{p:siracusa-organic-rib-tank-bone|Siracusa Organic Rib Tank i bone}} stickade i strukturerad 2x2-ribbad ekologisk bomull med bred kantning i eget tyg kring halsringning och ärmhål.",
          "Linnet är förtvättat för att behålla formen tvätt efter tvätt och fungerar lika naturligt under en öppen chore jacket eller crewneck som buret för sig självt."
        ]
      },
      {
        "h": "Tung 350 g/m²-fleece med rent fall: Bologna Organic Jogger",
        "p": [
          "{{p:bologna-organic-jogger-latte|Bologna Organic Jogger i latte}} och {{p:bologna-organic-jogger-natural-raw|Bologna Organic Jogger i natural raw}} är sydda i 350 g/m² borstad tretrådsfleece av 80 % ekologisk kammad ringspunnen bomull och 20 % återvunnen polyester.",
          "Med färgmatchade platta dragskor, diskreta sidfickor, bakficka och strama ribbmuddar vid ankeln får byxan ett rent, avsmalnande fall som matchar lika bra med ytterjacka som med mjukare fleece."
        ]
      },
      {
        "h": "Fyra tonala kombinationer för vardag och resa",
        "list": [
          "Svart och naturvitt. Padova Chore Jacket i svart buren öppen över Siracusa Organic Rib Tank i svart och Bologna Organic Jogger i natural raw för en skarp, avskalad kontrast.",
          "Jordtonat lager på lager. Padova Chore Jacket i army över Siracusa Organic Rib Tank i bone och Bologna Organic Jogger i latte för en varm, sammanhållen helhet.",
          "Helset i latte. Bologna Organic Jogger i latte tillsammans med {{p:amalfi-crewneck-latte|Amalfi Crewneck i latte}}, kompletterad med Padova Chore Jacket i svart som ytterplagg.",
          "Oliv och espresso. Padova Chore Jacket i army ihop med {{p:tropea-sweatpant-espresso|Tropea Sweatpant i espresso}} för en dämpad vardagsuniform."
        ]
      },
      {
        "h": "Skötsel som bevarar form och yta",
        "list": [
          "Tvätta Padova Chore Jacket kallt på skonsamt program med knapparna knäppta och låt hängtorka så bevarar krage och fickor sin skarpa form.",
          "Tvätta Siracusa Organic Rib Tank och Bologna Organic Jogger ut och in i 30 °C och sträck lätt i fuktigt tillstånd så håller 2x2-ribban och ankelmuddarna spänsten.",
          "Undvik sköljmedel på både tung bomullstwill och borstad ekologisk fleece för att behålla tygernas naturliga struktur."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning, med fri spårbar frakt inom EU och 14 dagars ångerrätt. Se {{c:collection/|hela kollektionen}} eller läs vår föregående guide om {{c:journal/tung-polokrage-crewneck-matchande-fleece-set-och-manchesterkeps/|tung polokrage-crewneck, matchande fleece-set och manchesterkeps}}."
        ]
      }
    ],
    "related": [
      "tung-polokrage-crewneck-matchande-fleece-set-och-manchesterkeps",
      "tidlosa-basplagg-ekologisk-bomull",
      "lyxig-hoodie-dam-och-herr"
    ]
  },
  {
    "slug": "straight-cotton-twill-trousers-fine-knit-cardigans-and-pique-polos",
    "lang": "en",
    "published": "2026-12-28",
    "seoTitle": "Straight Twill Trousers, Knit Cardigans and Pique Polos",
    "title": "How to Style Straight Cotton Twill Trousers, Fine-Knit Cardigans and Pique Polos",
    "desc": "A quiet luxury guide to pairing tailored straight-leg cotton twill trousers with a fine-gauge open-front knit cardigan and a crisp combed cotton pique polo.",
    "lede": "A well-edited wardrobe relies on pieces that sit neatly between casual fleece and formal tailoring. Structured cotton twill trousers, a fine-gauge open-front knit cardigan and a combed cotton pique polo bring clean lines, breathable texture and effortless versatility from morning meetings to late dinners. Here is how to wear ETTORE's Perugia Straight Trouser, Merano Knit Cardigan and Livorno Pique Polo together and across the rest of your wardrobe.",
    "hero": {
      "src": "assets/products/studio/perugia-straight-trouser-army-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Perugia Straight Trouser in Army, front view on white background"
    },
    "products": [
      "perugia-straight-trouser-black",
      "perugia-straight-trouser-army",
      "merano-knit-cardigan-black",
      "merano-knit-cardigan-birch",
      "livorno-pique-polo-black",
      "livorno-pique-polo-white",
      "padova-chore-jacket-army",
      "padova-chore-jacket-black",
      "siracusa-organic-rib-tank-bone",
      "bormio-cap-dark-brown"
    ],
    "sections": [
      {
        "h": "Why tailored twill, fine knitwear and pique belong together",
        "p": [
          "Most casual wardrobes lean heavily on jersey and fleece, which feel relaxed but can lose structure when an occasion calls for a sharper line. Introducing three distinct weaves — matte heavyweight cotton twill, fine-gauge cotton-blend knitwear and breathable combed cotton pique — creates immediate visual depth without relying on loud colour or overt branding.",
          "Each silhouette is anchored by restrained proportions and a single discreet ETTORE logo, so the pieces transition smoothly between workdays, travel and quiet weekends."
        ]
      },
      {
        "h": "Perugia Straight Trouser: structured cotton twill from hip to ankle",
        "p": [
          "A good straight-leg trouser should hold a clean vertical line without clinging at the calf or pooling heavily over the shoe. The {{p:perugia-straight-trouser-black|Perugia Straight Trouser in Black}} and {{p:perugia-straight-trouser-army|Perugia Straight Trouser in Army}} are cut from structured heavyweight cotton twill with a smooth matte finish, a tailored waistband with belt loops, a tonal button, a YKK zip fly, slanted side pockets and neat back jet pockets.",
          "Finished with a small cream ETTORE logo at the upper left leg, Perugia pairs just as naturally with a crisp polo and leather loafers as it does with an open chore jacket and minimal trainers."
        ]
      },
      {
        "h": "Merano Knit Cardigan: fine-gauge drape for women",
        "p": [
          "An open-front cardigan earns its place when the knit has enough recovery to keep its collar line and pocket edges crisp all day. The women's {{p:merano-knit-cardigan-birch|Merano Knit Cardigan in Birch}} and {{p:merano-knit-cardigan-black|Merano Knit Cardigan in Black}} are knitted in a refined cotton, nylon and spandex fine-gauge blend with fully-fashioned armholes, a clean ribbed placket, two structured square patch pockets and wide ribbed cuffs and hem.",
          "Wear Merano draped over a fitted rib tank for tonal warmth or layered over a collared polo when you want a softly tailored silhouette with zero bulk. A small ETTORE logo sits discreetly at the left chest."
        ]
      },
      {
        "h": "Livorno Pique Polo: crisp combed cotton structure",
        "p": [
          "Pique cotton is defined by its subtle honeycomb weave, which lets air circulate while giving the collar and placket crisp architectural body. The {{p:livorno-pique-polo-white|Livorno Pique Polo in White}} and {{p:livorno-pique-polo-black|Livorno Pique Polo in Black}} are made from preshrunk combed cotton pique with a structured knit collar, a two-button tonal placket, subtle side hem splits and double-needle stitched hems.",
          "A small ETTORE logo at the left chest — espresso brown on White and cream on Black — keeps the front composed whether worn tucked into straight twill trousers or loose over relaxed bottoms."
        ]
      },
      {
        "h": "Four tonal combinations to wear now",
        "list": [
          "Olive and crisp white. Perugia Straight Trouser in Army paired with the Livorno Pique Polo in White and topped with the {{p:padova-chore-jacket-army|Padova Chore Jacket in Army}} for a grounded tonal uniform.",
          "Warm birch and black. Merano Knit Cardigan in Birch layered over the {{p:siracusa-organic-rib-tank-bone|Siracusa Organic Rib Tank in Bone}} and Perugia Straight Trouser in Black for calm contrast.",
          "All-black precision. Livorno Pique Polo in Black worn tucked into the Perugia Straight Trouser in Black, finished with the Merano Knit Cardigan in Black or {{p:padova-chore-jacket-black|Padova Chore Jacket in Black}}.",
          "Weekend olive. Perugia Straight Trouser in Army with the Livorno Pique Polo in Black and the {{p:bormio-cap-dark-brown|Bormio Corduroy Cap in Dark Brown}} for relaxed daytime structure."
        ]
      },
      {
        "h": "Care and longevity",
        "list": [
          "Wash the Perugia Straight Trouser inside out at 30 °C with the zip fastened and hang from the waistband so the heavyweight cotton twill dries with a straight, crisp fall.",
          "Wash the Merano Knit Cardigan on a cool gentle cycle inside a mesh laundry bag and dry flat on a towel to preserve the fine-gauge knit and square pocket lines.",
          "Wash the Livorno Pique Polo cold with buttons closed, reshape the knit collar while damp and air dry away from direct heat so the combed cotton pique retains its breathability."
        ]
      },
      {
        "h": "Explore the collection",
        "p": [
          "Every ETTORE piece is finished to order with free tracked EU shipping and 14-day returns. Browse the {{c:collection/|full collection}} or read our previous guide on {{c:journal/chore-jackets-organic-rib-tanks-and-heavyweight-fleece-joggers/|cotton drill chore jackets, organic rib tanks and heavyweight fleece joggers}}."
        ]
      }
    ],
    "related": [
      "chore-jackets-organic-rib-tanks-and-heavyweight-fleece-joggers",
      "mock-neck-henley-and-polo-elevated-necklines-for-minimalist-wardrobes",
      "how-to-wear-neutral-colours"
    ]
  },
  {
    "slug": "raka-bomullstwillbyxor-finstickad-kofta-och-piketshirt",
    "lang": "sv",
    "published": "2026-12-28",
    "seoTitle": "Raka bomullstwillbyxor, finstickad kofta och pikétröja",
    "title": "Raka bomullstwillbyxor, finstickad kofta och pikétröja: skräddad vardagsgarderob",
    "desc": "Så kombinerar du raka byxor i kraftig bomullstwill med en finstickad öppen kofta för dam och en klassisk pikétröja i kammad bomullspiké i dämpade nyanser.",
    "lede": "En genomtänkt garderob bygger på plagg som balanserar precis mellan avslappnad fleece och formell skrädderi. Raka byxor i strukturerad bomullstwill, en finstickad öppen kofta och en krispig pikétröja i kammad bomull ger rena linjer och naturlig struktur från morgonmöte till sen middag. I den här guiden visar vi hur du bär ETTOREs Perugia Straight Trouser, Merano Knit Cardigan och Livorno Pique Polo tillsammans och i resten av garderoben.",
    "hero": {
      "src": "assets/products/studio/merano-knit-cardigan-birch-front.jpg",
      "w": 1200,
      "h": 1600,
      "alt": "ETTORE Merano Knit Cardigan i Birch, framifrån mot vit bakgrund"
    },
    "products": [
      "perugia-straight-trouser-black",
      "perugia-straight-trouser-army",
      "merano-knit-cardigan-black",
      "merano-knit-cardigan-birch",
      "livorno-pique-polo-black",
      "livorno-pique-polo-white",
      "padova-chore-jacket-army",
      "padova-chore-jacket-black",
      "siracusa-organic-rib-tank-bone",
      "bormio-cap-dark-brown"
    ],
    "sections": [
      {
        "h": "Varför strukturerad twill, finstickat och piké lyfter helheten",
        "p": [
          "När vardagsgarderoben enbart består av mjuk jersey och fleece saknas ofta den skärpa som gör en outfit klädd utan att kännas stel. Genom att kombinera tre tydliga materialstrukturer — matt kraftig bomullstwill, finstickad bomullsblandning och luftig bomullspiké — skapas djup och elegans i helt dämpade toner.",
          "Varje siluett har återhållsamma proportioner och en diskret ETTORE-logga, vilket gör plaggen lika självklara på kontoret som på resan eller helgen."
        ]
      },
      {
        "h": "Perugia Straight Trouser: rak siluett i kraftig bomullstwill",
        "p": [
          "En välsydd rak byxa ska falla rent från höft till ankel utan att strama över vaden. {{p:perugia-straight-trouser-black|Perugia Straight Trouser i Black}} och {{p:perugia-straight-trouser-army|Perugia Straight Trouser i Army}} är sydda i strukturerad kraftig bomullstwill med matt finish, linning med hällor, ton-i-ton-knapp, YKK-dragkedja, snedställda sidfickor och nätta passpoalfickor bak.",
          "Med en liten krämfärgad ETTORE-logga upptill på vänster ben fungerar Perugia lika väl med piké och loafers som med en öppen chore jacket och minimalistiska sneakers."
        ]
      },
      {
        "h": "Merano Knit Cardigan: finstickad kofta med skarpt fall",
        "p": [
          "En öppen kofta ser som bäst ut när stickningen har tillräcklig spänst för att hålla framkant och fickor raka hela dagen. Damkoftan {{p:merano-knit-cardigan-birch|Merano Knit Cardigan i Birch}} och {{p:merano-knit-cardigan-black|Merano Knit Cardigan i Black}} är finstickade i en följsam blandning av bomull, nylon och elastan med formstickade ärmhål, ribbad framkant, två fyrkantiga påsydda framfickor samt breda ribbade muddar och nederkant.",
          "Bär Merano över ett ribbat linne för mjuk ton-i-ton-värme eller över en pikékrage när du vill ha en mjukt skräddad siluett utan tyngd. En diskret ETTORE-logga sitter på vänster bröst."
        ]
      },
      {
        "h": "Livorno Pique Polo: kammad bomullspiké med krispig krage",
        "p": [
          "Bomullspiké kännetecknas av sin lätta våffelstruktur som andas samtidigt som kragen och knappslån behåller sin form. {{p:livorno-pique-polo-white|Livorno Pique Polo i White}} och {{p:livorno-pique-polo-black|Livorno Pique Polo i Black}} är gjorda i förkrympt kammad bomullspiké med strukturerad stickad krage, två tonade knappar, små sprund i sidorna och dubbelsydda fållar.",
          "En liten ETTORE-logga på vänster bröst — espressobrun på White och krämfärgad på Black — håller uttrycket lugnt både instoppad i twillbyxor och buren löst."
        ]
      },
      {
        "h": "Fyra tonala kombinationer att bära nu",
        "list": [
          "Olivgrönt och krispigt vitt. Perugia Straight Trouser i Army tillsammans med Livorno Pique Polo i White och {{p:padova-chore-jacket-army|Padova Chore Jacket i Army}} för en lugn, sammanhållen siluett.",
          "Varm björkton och svart. Merano Knit Cardigan i Birch över {{p:siracusa-organic-rib-tank-bone|Siracusa Organic Rib Tank i Bone}} och Perugia Straight Trouser i Black.",
          "Helt i svart. Livorno Pique Polo i Black instoppad i Perugia Straight Trouser i Black, kompletterad med Merano Knit Cardigan i Black eller {{p:padova-chore-jacket-black|Padova Chore Jacket i Black}}.",
          "Avslappnad vardag. Perugia Straight Trouser i Army med Livorno Pique Polo i Black och {{p:bormio-cap-dark-brown|Bormio Corduroy Cap i Dark Brown}}."
        ]
      },
      {
        "h": "Skötsel som bevarar passformen",
        "list": [
          "Tvätta Perugia Straight Trouser ut och in i 30 °C med stängd dragkedja och hängtorka från linningen så behåller bomullstwillen sitt raka fall.",
          "Tvätta Merano Knit Cardigan på skonsamt kallt program i tvättpåse och plantorka på handduk så håller det finstickade plagget och fickorna formen.",
          "Tvätta Livorno Pique Polo kallt med knäppta knappar, forma kragen lätt i fuktigt tillstånd och lufttorka bort från direkt värme."
        ]
      },
      {
        "h": "Utforska kollektionen",
        "p": [
          "Varje plagg från ETTORE färdigställs på beställning med fri spårbar frakt inom EU och 14 dagars ångerrätt. Utforska {{c:collection/|hela kollektionen}} eller läs vår tidigare guide om {{c:journal/chore-jacket-ekologiskt-ribblinne-och-tunga-fleecejoggers/|chore jacket i bomullstwill, ekologiskt ribblinne och tunga fleecejoggers}}."
        ]
      }
    ],
    "related": [
      "chore-jacket-ekologiskt-ribblinne-och-tunga-fleecejoggers",
      "henley-mock-neck-och-pike-sa-lyfter-du-en-minimalistisk-garderob",
      "tidlosa-basplagg-ekologisk-bomull"
    ]
  }
];
