import channapatnaLathe from '../assets/images/channapatna_lathe_making_1798049484529.jpg';
import channapatnaLacquer from '../assets/images/channapatna_lacquer_detail_1798049485061.jpg';
import mysoreLoom from '../assets/images/mysore_silk_loom_1798049485424.jpg';
import mysoreDetail from '../assets/images/mysore_silk_zari_detail_1798049487211.jpg';
import bidriwareInlay from '../assets/images/bidriware_silver_inlay_1798049485561.jpg';
import bidriwareDetail from '../assets/images/bidriware_detail_soil_1798049486819.jpg';
import jaipurPainting from '../assets/images/jaipur_pottery_painting_1798049486857.jpg';
import jaipurDetail from '../assets/images/jaipur_pottery_detail_1798049485926.jpg';
import madhubaniProcess from '../assets/images/madhubani_painting_process_1798049500937.jpg';
import madhubaniDetail from '../assets/images/madhubani_detail_pigments_1798049504466.jpg';
import kashmirProcess from '../assets/images/kashmir_papier_mache_process_1798049508220.jpg';
import kashmirDetail from '../assets/images/kashmir_papier_mache_detail_1798049505144.jpg';
import pochampallyDyeing from '../assets/images/pochampally_ikat_dyeing_1798049503494.jpg';
import pochampallyDetail from '../assets/images/pochampally_ikat_loom_detail_1798049508365.jpg';
import kondapalliCarving from '../assets/images/kondapalli_toys_carving_1798049508560.jpg';
import kondapalliPainting from '../assets/images/kondapalli_toys_painting_1798049504586.jpg';
import dhokraWax from '../assets/images/dhokra_wax_casting_1798049523627.jpg';
import dhokraDetail from '../assets/images/dhokra_brass_detail_1798049528368.jpg';
import kanchipuramLoom from '../assets/images/kanchipuram_silk_loom_1798049531330.jpg';
import kanchipuramDetail from '../assets/images/kanchipuram_zari_detail_1798049529640.jpg';
import saharanpurProcess from '../assets/images/saharanpur_carving_process_1798049530791.jpg';
import saharanpurDetail from '../assets/images/saharanpur_carving_detail_1798049527911.jpg';
import pashminaSpinning from '../assets/images/pashmina_spinning_loom_1798049528152.jpg';
import pashminaDetail from '../assets/images/pashmina_embroidery_detail_1798049588772.jpg';

const rawCraftFilms = {
  'channapatna-toys': {
    filmTitle: 'The Making of Channapatna Wooden Toys',
    location: 'Channapatna, Karnataka',
    processImage: channapatnaLathe,
    processLabel: 'Lathe turning · Ivory wood',
    detailImage: channapatnaLacquer,
    detailLabel: 'Natural lacquer · Vegetable dyes',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'The Toy Town of Karnataka',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Channapatna, Karnataka',
        narration:
          'Welcome to Channapatna, celebrated across India as the town of wooden toys. For over two centuries, artisan families here have kept a joyful lacquerware tradition vividly alive.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Seasoned Ivory Wood',
        duration: 15,
        imageKey: 'process',
        motion: 'pan-right',
        caption: 'Ivory wood & hand chisels',
        narration:
          'Every toy begins with sustainable, pale ivory wood known locally as aale mara. Properly seasoned so it never cracks, it is soft enough for graceful curves yet strong enough to last.'
      },
      {
        id: '03',
        label: 'The Turning Craft',
        title: 'Shaped on the Lathe',
        duration: 16,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Precision lathe turning',
        narration:
          'Mounting a block onto a traditional spinning lathe, the craftsman guides sharp steel chisels by hand and eye alone. Ribbons of golden wood curl away as playful silhouettes emerge.'
      },
      {
        id: '04',
        label: 'Natural Lacquer',
        title: 'Colour Born from Friction',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Turmeric, kumkum & natural lac',
        narration:
          'Vibrant sticks of resin mixed with organic pigments—turmeric yellow, indigo blue, and deep vermilion—are pressed straight against the spinning wood. Frictional heat melts the lacquer into a mirror-like coat.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Polished with Pandanus Leaf',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Heirloom lacquerware finish',
        narration:
          'A final buff with dried pandanus leaf locks in that unmistakable glossy sheen. Non-toxic, tactile, and brimming with warmth—each Channapatna toy carries a living piece of Karnataka home.'
      }
    ]
  },

  'mysore-silk': {
    filmTitle: 'The Making of a Mysore Silk Saree',
    location: 'Mysuru, Karnataka',
    processImage: mysoreLoom,
    processLabel: 'Handloom weaving · Pure silk',
    detailImage: mysoreDetail,
    detailLabel: 'Gold zari border · Intricate weave',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Woven for Royalty',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Mysuru, Karnataka',
        narration:
          'In the historic royal city of Mysuru, silk weaving is a meditation in grace and restraint. Born under palace patronage, Mysore silk remains prized for its liquid drape and quiet luminosity.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Pure Mulberry Silk & Zari',
        duration: 15,
        imageKey: 'process',
        motion: 'pan-left',
        caption: 'Mulberry filament yarns',
        narration:
          'Only fine, long-staple mulberry silk filaments are selected and twisted into strong warp and weft threads. Alongside them sit gleaming spools of genuine zari, spun with silver and gold.'
      },
      {
        id: '03',
        label: 'At the Loom',
        title: 'Rhythm of the Shuttle',
        duration: 16,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Traditional wooden handloom',
        narration:
          'Tensioned tightly across the loom, thousands of dyed silk strands part with every press of the treadle. Master weavers glide the wooden shuttle smoothly, building density thread by delicate thread.'
      },
      {
        id: '04',
        label: 'Intricate Borders',
        title: 'The Signature Zari Sheen',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Metallic gold zari craftsmanship',
        narration:
          'Where silk body meets border, shimmering metallic zari threads lock tightly into the weave. Subtle mango paisleys, coins, and floral vines catch candlelight with effortless elegance.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Timeless Heirloom Drape',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Heritage Mysuru textile',
        narration:
          'When finally lifted from the loom, the fabric feels cool, feather-light, and unmistakably rich. Every Mysore silk saree is designed to be celebrated today—and treasured for generations.'
      }
    ]
  },

  bidriware: {
    filmTitle: 'The Making of Bidriware',
    location: 'Bidar, Karnataka',
    processImage: bidriwareInlay,
    processLabel: 'Silver inlay · Fine chiselling',
    detailImage: bidriwareDetail,
    detailLabel: 'Matte black alloy · Pure silver',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Silver Against Midnight',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Bidar, Karnataka',
        narration:
          'In the historic Deccan town of Bidar, fire, earth, and pure silver converge in one of India’s most dramatic metal crafts. For centuries, Bidriware has defined poised monochrome luxury.'
      },
      {
        id: '02',
        label: 'The Alloy',
        title: 'Cast in Zinc and Copper',
        duration: 15,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Zinc-copper vessel & tools',
        narration:
          'Each vessel begins as molten zinc alloyed with a trace of copper, cast smoothly inside sand-and-resin moulds. Once cooled, the artisan buffs the raw silver-grey metal until flawless.'
      },
      {
        id: '03',
        label: 'Engraving & Inlay',
        title: 'Carving Light into Metal',
        duration: 17,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Freehand silver wire inlay',
        narration:
          'Delicate botanical motifs are etched into the surface using fine steel points. Pure silver wire is then meticulously hammered into every groove, bonding seamlessly with the metal beneath.'
      },
      {
        id: '04',
        label: 'The Magic Soil',
        title: 'Blackened by Bidar Fort Earth',
        duration: 16,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Traditional mineral patina',
        narration:
          'In a remarkable alchemical finish, the vessel is boiled in mineral-rich soil gathered from the ancient Bidar Fort. The alloy turns deep velvety black—while the inlaid silver stays brilliantly untouched.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Luminous Deccan Contrast',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Bidriware keepsake heirloom',
        narration:
          'Rubbed gently with oil to deepen its matte sheen, the finished vase radiates quiet mastery. Every Bidriware piece captures centuries of Deccan artistry in eternal silver and shadow.'
      }
    ]
  },

  'jaipur-blue-pottery': {
    filmTitle: 'The Making of Jaipur Blue Pottery',
    location: 'Jaipur, Rajasthan',
    processImage: jaipurPainting,
    processLabel: 'Hand-painting · Cobalt motifs',
    detailImage: jaipurDetail,
    detailLabel: 'Quartz body · Glazed crackle finish',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Cobalt Jewels of Rajasthan',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Jaipur, Rajasthan',
        narration:
          'Against the warm sandstone warmth of Jaipur gleams a pottery tradition unlike any other in India. Inspired by Persian blue glazes and royal Mughal gardens, it radiates cool luminous colour.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Crafted Without Ordinary Clay',
        duration: 15,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Ground quartz & mineral blend',
        narration:
          'Remarkably, Jaipur blue pottery contains zero traditional clay. Instead, artisans blend crushed quartz stone, powdered glass, fuller’s earth, and natural gums into a luminous dough.'
      },
      {
        id: '03',
        label: 'Hand Painting',
        title: 'Fine Squirrel-Hair Brushwork',
        duration: 17,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Cobalt & turquoise oxide painting',
        narration:
          'Once sun-dried and smoothed with sandpaper, every vessel becomes a canvas. Using whisper-fine brushes dipped in cobalt, turquoise, and copper oxides, painters draw swirling blossoms freehand.'
      },
      {
        id: '04',
        label: 'The Glaze & Firing',
        title: 'Born Through Low-Temperature Fire',
        duration: 16,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Glass-like glazed sheen',
        narration:
          'Coated in a translucent mineral glaze, the pottery enters the kiln for a careful low-temperature firing. As it cools, colours intensify into dazzling sapphire, sea green, and ivory crackle.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Artistry for Everyday Spaces',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Jaipur blue pottery collection',
        narration:
          'Smooth, luminous, and unmistakably hand-painted, no two pieces ever mirror one another. Each bowl and vase carries a bright breeze of Jaipur’s storied craft legacy into your home.'
      }
    ]
  },

  'madhubani-painting': {
    filmTitle: 'The Making of a Madhubani Painting',
    location: 'Mithila, Bihar',
    processImage: madhubaniProcess,
    processLabel: 'Folk artistry · Bamboo nib',
    detailImage: madhubaniDetail,
    detailLabel: 'Double-line ink · Natural pigments',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Living Folklore of Mithila',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Mithila region, Bihar',
        narration:
          'Born on the mud walls of homes in Bihar’s Mithila region, Madhubani painting has always been a celebration of life, nature, and blessing—passed generously from mothers to daughters.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Handmade Paper & Earth Colours',
        duration: 15,
        imageKey: 'process',
        motion: 'pan-right',
        caption: 'Cotton paper & mineral dyes',
        narration:
          'Artists prepare textured handmade paper, gathering rich natural tones inspired by the earth—turmeric gold, lamp-soot black, indigo blue, and vivid vermilion mixed with natural binders.'
      },
      {
        id: '03',
        label: 'The Linework',
        title: 'Drawn with Bamboo Nibs',
        duration: 17,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Steady freehand storytelling',
        narration:
          'Without sketches or rulers, a fine bamboo twig dips into ink. Confident double outlines bring sacred peacocks, fish, lotuses, and festive processions effortlessly into bloom.'
      },
      {
        id: '04',
        label: 'Intricate Details',
        title: 'No Empty Space Left Behind',
        duration: 16,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Fine geometric hatching & motifs',
        narration:
          'In true Mithila tradition, every tiny corner is lovingly filled with rhythmic cross-hatching, petals, and symbolic borders—turning vibrant colour fields into mesmerizing visual music.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Stories Framed for Generations',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Contemporary folk heirloom',
        narration:
          'Rich with symbolism of abundance and harmony, a finished Madhubani work feels alive with warmth. It transforms any room into a gallery of India’s timeless storytelling soul.'
      }
    ]
  },

  'kashmir-papier-mache': {
    filmTitle: 'The Making of Kashmir Papier-Mâché',
    location: 'Kashmir Valley',
    processImage: kashmirProcess,
    processLabel: 'Fine brushwork · Naqqashi',
    detailImage: kashmirDetail,
    detailLabel: 'Gold leaf · Moulded paper pulp',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Poetry from Paper & Gold',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Srinagar, Kashmir Valley',
        narration:
          'In quiet workshops overlooking Srinagar’s narrow lanes, discarded paper is elevated into jewel-like treasure boxes. Kashmir papier-mâché blends humblest origins with regal miniature art.'
      },
      {
        id: '02',
        label: 'Sakhtasazi',
        title: 'Shaping the Paper Pulp',
        duration: 15,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Raw moulded pulp base',
        narration:
          'First, soaked paper is pounded smooth with natural rice starch and pressed carefully over wooden moulds. After drying in crisp mountain air, the shell is smoothed until feather-light and firm.'
      },
      {
        id: '03',
        label: 'Naqqashi',
        title: 'Miniature Floral Painting',
        duration: 17,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Delicate hand-painted motifs',
        narration:
          'Next, master painters layer glowing chinar leaves, irises, almonds, and songbirds using brushes as thin as a single eyelash. Every stroke demands stillness, breath, and years of devotion.'
      },
      {
        id: '04',
        label: 'Gold & Lacquer',
        title: 'Luminous Jewel-Like Details',
        duration: 16,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Burnished gold & glossy varnish',
        narration:
          'Subtle touches of metallic gold highlight every petal and border. Finally, clear natural varnish seals the surface, gifting deep turquoise and crimson pigments an enduring inner glow.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'A Miniature Garden to Keep',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Kashmiri keepsake box',
        narration:
          'Light in the hand yet astonishing in detail, every Kashmiri papier-mâché box feels like holding a tiny sunlit Mughal garden—crafted patiently to guard your dearest keepsakes.'
      }
    ]
  },

  'pochampally-ikat': {
    filmTitle: 'The Making of Pochampally Ikat',
    location: 'Bhoodan Pochampally, Telangana',
    processImage: pochampallyDyeing,
    processLabel: 'Resist-dyed warp · Yarn setup',
    detailImage: pochampallyDetail,
    detailLabel: 'Interlocking diamond weave',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Patterns Born Before the Loom',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Bhoodan Pochampally, Telangana',
        narration:
          'In Telangana’s weaving village of Bhoodan Pochampally, artistry begins with pure mathematics and memory. Here, intricate geometric designs are dyed onto yarn long before weaving starts.'
      },
      {
        id: '02',
        label: 'Tie & Dye',
        title: 'Resist-Binding Every Thread',
        duration: 16,
        imageKey: 'process',
        motion: 'pan-left',
        caption: 'Dyed silk & cotton yarn bundles',
        narration:
          'Guided by crisp mental blueprints, weavers tightly bind tiny sections of stretched yarn with rubber or cotton strips. Dipped repeatedly in indigo, crimson, and saffron baths, hidden patterns emerge.'
      },
      {
        id: '03',
        label: 'Loom Alignment',
        title: 'Precision by the Millimetre',
        duration: 15,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Combing resist-dyed warp threads',
        narration:
          'Once untied and dried, hundreds of vividly patterned strands are meticulously combed and aligned across the wooden warp. Even a single misplaced millimetre shifts the entire design.'
      },
      {
        id: '04',
        label: 'The Weave',
        title: 'The Signature Feathered Edge',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Double-ikat diamond motifs',
        narration:
          'With every rhythmic pass of the shuttle, resist-dyed weft meets resist-dyed warp. Out of that dance materialize Ikat’s celebrated diamonds—defined by their unmistakable softly feathered edges.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Identical Beauty on Both Sides',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Handloom Pochampally stole',
        narration:
          'Reversible, breathable, and alive with contemporary geometry, a Pochampally Ikat stole pairs ancient handloom genius with effortless modern style.'
      }
    ]
  },

  'kondapalli-toys': {
    filmTitle: 'The Making of Kondapalli Toys',
    location: 'Kondapalli, Andhra Pradesh',
    processImage: kondapalliCarving,
    processLabel: 'Carving · Tella Poniki wood',
    detailImage: kondapalliPainting,
    detailLabel: 'Expressive hand-painted figures',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Village Stories in Wood',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Kondapalli, Andhra Pradesh',
        narration:
          'Near the hills of Vijayawada stands Kondapalli, famed for miniature wooden worlds full of charm. For generations, artisan families have turned village life and folklore into collectible figures.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Lightweight Tella Poniki Wood',
        duration: 15,
        imageKey: 'process',
        motion: 'pan-right',
        caption: 'Soft local Tella Poniki timber',
        narration:
          'Carvers gather Tella Poniki, a uniquely feather-light softwood from nearby hills. Naturally smooth and easy to sculpt, each limb, torso, and wheel is shaped separately with small chisels.'
      },
      {
        id: '03',
        label: 'Carving & Joining',
        title: 'Assembled with Tamarind Paste',
        duration: 16,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Hand-carved figure assembly',
        narration:
          'Delicate individual components are fitted together using a traditional paste made from crushed tamarind seeds and sawdust. Once smoothed with fine clay coats, each figure takes lively posture.'
      },
      {
        id: '04',
        label: 'Hand Painting',
        title: 'Bringing Expressions to Life',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Fine vermilion & emerald detailing',
        narration:
          'Steady brushes dress dancers, farmers, bullock carts, and elephants in luminous vermilion, turmeric, and emerald. The final strokes—tiny arched brows and serene smiles—awaken every character.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Warmth of Rural India',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Collectible Kondapalli bommalu',
        narration:
          'Feather-light yet full of personality, Kondapalli figures celebrate everyday grace and festive joy. Placed on a shelf or gifted with love, they keep Andhra’s storytelling craft shining.'
      }
    ]
  },

  'dhokra-art': {
    filmTitle: 'The Making of Dhokra Brass Art',
    location: 'Chhattisgarh, Central India',
    processImage: dhokraWax,
    processLabel: 'Lost-wax modelling · Beeswax',
    detailImage: dhokraDetail,
    detailLabel: 'Cast brass & broken clay mould',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Four Thousand Years of Fire',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Chhattisgarh, India',
        narration:
          'Dhokra belongs to one of humanity’s oldest unbroken art lineages—lost-wax metal casting, echoing the bronze traditions of ancient India. Every tribal sculpture radiates raw, timeless vitality.'
      },
      {
        id: '02',
        label: 'Clay & Wax',
        title: 'Sculpting with Beeswax Threads',
        duration: 16,
        imageKey: 'process',
        motion: 'pan-right',
        caption: 'Hand-rolled beeswax detailing',
        narration:
          'Over a sun-dried clay core, artisans patiently wind paper-thin threads of softened beeswax and natural resin. Every spiral necklace, bangle, and woven fold is built entirely by hand.'
      },
      {
        id: '03',
        label: 'The Mould',
        title: 'Sealed in River Clay',
        duration: 15,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Preparing for the clay furnace',
        narration:
          'Multiple fine coats of river clay encase the delicate wax sculpture. When heated over glowing embers, the wax melts away—leaving behind a hollow, exquisitely detailed negative cavity.'
      },
      {
        id: '04',
        label: 'Molten Pour',
        title: 'One Mould, One Masterpiece',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Cast brass beside terracotta shell',
        narration:
          'Glowing molten brass rushes into every fragile channel where wax once rested. Once cooled, the clay shell must be broken open forever—ensuring no two Dhokra pieces can ever be duplicated.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Earthy Sculptural Character',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'One-of-a-kind brass heirloom',
        narration:
          'Brushed clean to reveal its warm antique sheen, each Dhokra figurine bears subtle echoes of hand, flame, and earth—an authentic, unrepeatable piece of living tribal heritage.'
      }
    ]
  },

  'kanchipuram-silk': {
    filmTitle: 'The Making of a Kanchipuram Silk Saree',
    location: 'Kanchipuram, Tamil Nadu',
    processImage: kanchipuramLoom,
    processLabel: 'Korvai handloom · Two weavers',
    detailImage: kanchipuramDetail,
    detailLabel: 'Pure zari temple & peacock border',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'The Queen of South Indian Silks',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Kanchipuram, Tamil Nadu',
        narration:
          'In the sacred temple town of Kanchipuram, weaving has always mirrored architecture. For centuries, families have spun celebration and devotion into India’s most regal silk sarees.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Three-Ply Mulberry & Pure Zari',
        duration: 15,
        imageKey: 'process',
        motion: 'pan-left',
        caption: 'Heavyweight silk warp threads',
        narration:
          'Three strands of rich mulberry silk are twisted tightly together, giving Kanchipuram drapes their celebrated strength and lustre. Pure silk core wrapped in silver and dipped in gold creates the zari.'
      },
      {
        id: '03',
        label: 'Korvai Weaving',
        title: 'Harmony of Two Weavers',
        duration: 17,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Synchronized korvai interlocking',
        narration:
          'Seated side by side at a massive wooden loom, two weavers toss three shuttles in effortless rhythm. They interlock vivid contrasting borders directly into the silk body—so strongly they never part.'
      },
      {
        id: '04',
        label: 'Temple Motifs',
        title: 'Sculpted in Gold Thread',
        duration: 16,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Peacock & gopuram zari motifs',
        narration:
          'Inspired by sculpted stone walls of local shrines, majestic peacocks, temple spires, and dancing chariots rise across the border in radiant raised gold and jewel-toned silk.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Built to Become an Heirloom',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Celebrated ceremonial Kanchipuram',
        narration:
          'Luminous, substantial, and woven over weeks of quiet mastery, every Kanchipuram saree gathers family memories with each wear—growing even more precious across generations.'
      }
    ]
  },

  'saharanpur-wood-carving': {
    filmTitle: 'The Making of Saharanpur Wood Carving',
    location: 'Saharanpur, Uttar Pradesh',
    processImage: saharanpurProcess,
    processLabel: 'Relief carving · Steel gouges',
    detailImage: saharanpurDetail,
    detailLabel: 'Pierced jali · Sheesham wood',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Timber Turned to Lace',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Saharanpur, Uttar Pradesh',
        narration:
          'Nestled along the Himalayan foothills, Saharanpur is celebrated worldwide as India’s city of carved wood. Here, patience and razor-sharp chisels transform solid timber into living lace.'
      },
      {
        id: '02',
        label: 'Raw Materials',
        title: 'Dense Seasoned Sheesham Wood',
        duration: 15,
        imageKey: 'process',
        motion: 'pan-right',
        caption: 'Rich-grained Indian rosewood',
        narration:
          'Carvers carefully choose richly grained sheesham and hardwood planks, seasoned naturally so every delicate edge remains crisp and resilient through changing seasons.'
      },
      {
        id: '03',
        label: 'Hand Chiselling',
        title: 'Tapping Vines Out of Grain',
        duration: 16,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Mallet & traditional gouge work',
        narration:
          'Guided by hand-drawn botanical patterns, the artisan selects from dozens of narrow steel gouges. Measured mallet taps coax curling stems, blossoms, and vines steadily into deep sculptural relief.'
      },
      {
        id: '04',
        label: 'Jali Latticework',
        title: 'Light Passing Through Timber',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-left',
        caption: 'Hand-pierced floral jali lid',
        narration:
          'In the most intricate keepsake boxes, wood is completely pierced away to form airy floral jali—allowing golden light to dance playfully across polished dark rosewood interiors.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Tactile Heirloom Warmth',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Hand-finished carved keepsake',
        narration:
          'Sanded smooth and enriched with natural beeswax polish, the grain glows deep amber. Every Saharanpur carving invites your fingertips to trace hours of devotion in solid wood.'
      }
    ]
  },

  'kashmir-pashmina': {
    filmTitle: 'The Making of a Kashmir Pashmina Shawl',
    location: 'Kashmir Valley',
    processImage: pashminaSpinning,
    processLabel: 'Hand-spinning · Wooden yinder',
    detailImage: pashminaDetail,
    detailLabel: 'Sozni needlework · Fine embroidery',
    scenes: [
      {
        id: '01',
        label: 'Origin & Heritage',
        title: 'Soft Gold of the Himalayas',
        duration: 15,
        imageKey: 'hero',
        motion: 'zoom-in',
        caption: 'Kashmir Valley',
        narration:
          'High across Ladakh’s windswept plateaus, Changthangi goats shed a downy winter coat finer than silk. Carried down to the Kashmir Valley, it becomes the world’s most revered shawl.'
      },
      {
        id: '02',
        label: 'Hand Spinning',
        title: 'Whispers on the Wooden Yinder',
        duration: 16,
        imageKey: 'process',
        motion: 'pan-left',
        caption: 'Traditional yinder spinning wheel',
        narration:
          'Too delicate for industrial machines, combed raw fibre is patiently drawn by woman artisans on wooden yinder wheels. Each hair-thin strand demands serenity and extraordinary sensitivity.'
      },
      {
        id: '03',
        label: 'Handloom Weaving',
        title: 'Weightless Warmth Takes Shape',
        duration: 15,
        imageKey: 'process',
        motion: 'detail-push',
        caption: 'Fine hand-spun Pashmina yarn',
        narration:
          'Master weavers gently lace the gossamer yarn across narrow handlooms. Rhythmic wooden passes craft an airy diamond twill—so soft it feels almost like drifting mist upon the shoulders.'
      },
      {
        id: '04',
        label: 'Sozni Embroidery',
        title: 'Painted with Silk & Needle',
        duration: 17,
        imageKey: 'detail',
        motion: 'pan-right',
        caption: 'Hand-stitched paisley motifs',
        narration:
          'Over weeks or even months, needleworkers stitch delicate saffron, sage, and terracotta paisleys using whisper-fine sozni embroidery—blending seamlessly into the velvety surface.'
      },
      {
        id: '05',
        label: 'Finished Craft',
        title: 'Quiet Luxury for a Lifetime',
        duration: 15,
        imageKey: 'hero',
        motion: 'pull-out',
        caption: 'Authentic Kashmiri Pashmina',
        narration:
          'Feather-light yet wonderfully warm, every genuine Pashmina carries the stillness of snow-dusted mornings and hundreds of hours of human touch—destined to be cherished forever.'
      }
    ]
  }
};

export function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getCraftFilm(slug) {
  const raw = rawCraftFilms[slug];
  if (!raw) return null;
  let elapsed = 0;
  const scenes = raw.scenes.map((scene) => {
    const start = elapsed;
    elapsed += scene.duration;
    return { ...scene, start, end: elapsed };
  });
  return {
    ...raw,
    scenes,
    totalDuration: elapsed,
    durationLabel: formatTime(elapsed)
  };
}
