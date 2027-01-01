import { heroImages } from "@/lib/images";

export type Article = {
  slug: string;
  title: string;
  category: string;
  /** Shown on the blog page and in search results. */
  summary: string;
  date: string;
  image: { src: string; alt: string };
  intro: string;
  sections: { heading: string; text?: string[]; list?: string[] }[];
  service: { label: string; to: string };
};

const date = "2027-01-01";

export const articles: Article[] = [
  {
    slug: "how-to-prepare-your-home-for-fumigation",
    title: "How to Prepare Your Home for Fumigation",
    category: "Fumigation",
    summary:
      "What to cover, move and wash before a fumigation visit, what to do with children and pets, and when it is safe to go back in.",
    date,
    image: heroImages.fumigation,
    intro:
      "Good preparation makes a treatment work better and keeps your family safe. Most of it can be done the evening before the team arrives.",
    sections: [
      {
        heading: "Before the team arrives",
        list: [
          "Put food, baby items, cooking pots, utensils and medicine in sealed containers, or take them out of the rooms being treated.",
          "Empty the cabinets and drawers that will be treated, especially in the kitchen.",
          "Pull beds, sofas and cookers a little away from the wall so the technician can reach behind them.",
          "Sweep, mop and take out the rubbish. Crumbs and grease give pests something to eat other than the bait.",
          "Cover fish tanks and switch off their air pumps, or move them out.",
          "Point out where you have seen pests, droppings or damage.",
        ],
      },
      {
        heading: "Extra steps for bedbugs",
        text: [
          "Bedbugs hide in fabric and joints, so they need more work from you than other pests.",
        ],
        list: [
          "Wash bedding, curtains and clothes in hot water, and dry them on the hottest setting the fabric allows.",
          "Keep clean items in tied plastic bags until the treatment is finished.",
          "Do not move mattresses or furniture to another room. That can spread the bedbugs.",
        ],
      },
      {
        heading: "People and pets",
        text: [
          "Everyone, including pets, should leave while the work is going on. Tell the team in advance if anyone at home is pregnant, has asthma or allergies, is very young or is elderly. The product and the waiting time may need to change.",
          "How long you stay out depends on the product used. Ask the technician for the exact time, follow what the product label says, and do not go back in earlier.",
        ],
      },
      {
        heading: "When you return",
        list: [
          "Open the windows and doors and let fresh air through before you settle in.",
          "Wipe the surfaces where food is prepared, and wash any utensils that were left out.",
          "Do not mop the edges and corners that were treated until the technician says you can, because that removes the product.",
          "Expect to see a few pests for some days. Call the team if the number is not going down.",
        ],
      },
      {
        heading: "If someone feels unwell",
        text: [
          "Move the person into fresh air and get medical help straight away. Take the name of the product with you, so always ask the team to write it down for you.",
        ],
      },
    ],
    service: { label: "See our fumigation services", to: "/fumigation" },
  },
  {
    slug: "signs-of-a-cockroach-problem",
    title: "Signs You May Have a Cockroach Problem",
    category: "Fumigation",
    summary:
      "Five signs of cockroaches in a house or restaurant kitchen, why they keep coming back, and when to call for treatment.",
    date,
    image: heroImages.fumigation,
    intro:
      "Cockroaches hide during the day, so by the time you see one in daylight there are often more behind the cupboards. These are the signs to look for.",
    sections: [
      {
        heading: "Five signs to check for",
        list: [
          "Droppings that look like ground pepper or coffee, usually in drawers, on shelves and along skirting.",
          "A stale, oily smell in closed cupboards.",
          "Small brown egg cases behind the fridge, under the sink or in cardboard boxes.",
          "Pale, papery skins left behind as they grow.",
          "Live cockroaches when you switch on the kitchen light at night, or at any time in the day.",
        ],
      },
      {
        heading: "Where to look",
        text: [
          "Cockroaches like places that are warm, dark and near water. Start behind the fridge and cooker, under the sink, around pipes and inside the cabinet hinges. In apartments they also travel between units through shared pipes and ducts.",
        ],
      },
      {
        heading: "Why they keep coming back",
        text: [
          "A spray from the shop kills the ones you can see. The eggs are protected by their case and hatch later, so the problem seems to return. In a block of flats, they may also be coming from next door.",
        ],
      },
      {
        heading: "What you can do today",
        list: [
          "Wipe up grease and crumbs every night, including under the cooker.",
          "Fix leaking taps and do not leave dishes in water overnight.",
          "Keep food in closed containers and empty the bin daily.",
          "Throw away cardboard boxes you do not need.",
          "Seal gaps around pipes and cabinets.",
        ],
      },
      {
        heading: "When to call for treatment",
        text: [
          "Call when you see them in the daytime, when they return after you have cleaned and sprayed, or when you prepare food for customers. A technician can find the hiding places, choose a suitable product and plan a follow-up visit for eggs that hatch later.",
        ],
      },
    ],
    service: { label: "See cockroach treatment", to: "/services/cockroach-treatment" },
  },
  {
    slug: "what-information-is-needed-for-a-moving-quote",
    title: "What Information Is Needed for a Moving Quote?",
    category: "Moving",
    summary:
      "The details a moving company needs to give you an accurate price, and the questions you should ask before you agree.",
    date,
    image: heroImages.movers,
    intro:
      "Two moves of the same distance can cost very different amounts. The more a moving company knows before the day, the fewer surprises there are on the bill.",
    sections: [
      {
        heading: "Details to have ready",
        list: [
          "Both locations, including the estate or building name.",
          "The size of the house or office, such as a two-bedroom apartment.",
          "The floor at each end, and whether there is a lift you are allowed to use.",
          "Your large, heavy or fragile items, such as a fridge, piano, wardrobe or glass table.",
          "Whether you want help with packing, and who will supply the boxes.",
          "Anything that needs to be taken apart and put back together.",
          "The date you prefer, and whether it can change.",
        ],
      },
      {
        heading: "Access makes a big difference",
        text: [
          "Tell the company if a truck cannot reach the door, if the road is narrow or rough, or if the building only allows moving at certain hours. Many apartment blocks also ask for notice or a gate pass, so speak to the caretaker early.",
        ],
      },
      {
        heading: "Send photos or a short video",
        text: [
          "Walk through each room with your phone and send the video on WhatsApp. It takes a few minutes and helps the company choose the right truck and number of people.",
        ],
      },
      {
        heading: "What to ask before you agree",
        list: [
          "What exactly is included in the price?",
          "What would make the price go up on the day?",
          "How many people and which truck will come?",
          "What happens if something is damaged?",
          "How much is the deposit, and when is the balance due?",
        ],
      },
      {
        heading: "The best time to ask",
        text: [
          "Ask for a quote as soon as you know your date. The end of the month is the busiest time, because that is when most leases begin and end. A date in the middle of the month is usually easier to get.",
        ],
      },
    ],
    service: { label: "See our moving services", to: "/movers" },
  },
  {
    slug: "move-in-cleaning-checklist",
    title: "Move-In Cleaning: What Should Be Done Before Moving In?",
    category: "Cleaning",
    summary:
      "A room-by-room checklist for cleaning a house or apartment before your furniture arrives, and the right order to do it in.",
    date,
    image: heroImages.domestic,
    intro:
      "An empty house is the easiest house to clean. Once the beds and wardrobes are in, some corners may not be reached again for years.",
    sections: [
      {
        heading: "Start with the right order",
        text: [
          "Finish repairs and painting first, because they make dust. If you need fumigation, do it while the house is empty. Ask the technician how long to wait before cleaning, so the treatment is not washed away. Furniture comes last.",
        ],
      },
      {
        heading: "Kitchen",
        list: [
          "Clean inside every cabinet and drawer before you unpack.",
          "Remove grease from the walls, cooker space and extractor.",
          "Scrub the sink and run water to check that it drains well.",
        ],
      },
      {
        heading: "Bathrooms",
        list: [
          "Remove scale and soap marks from tiles, taps and glass.",
          "Disinfect the toilet, sink and shower.",
          "Check the corners and ceiling for mould, and tell the landlord if you find it.",
        ],
      },
      {
        heading: "Bedrooms and living areas",
        list: [
          "Dust from top to bottom: ceiling corners, lights, curtain rails, then shelves and skirting.",
          "Wipe inside the wardrobes.",
          "Clean the windows, frames and tracks.",
          "Wipe switches, sockets and door handles with a cloth that is only slightly damp.",
          "Sweep and mop the floors last, and let them dry fully.",
        ],
      },
      {
        heading: "Before you start, take photos",
        text: [
          "Photograph any stains, cracks or broken fittings on the first day and send them to the landlord or agent. It protects your deposit when you move out.",
        ],
      },
      {
        heading: "How long it takes",
        text: [
          "It depends on the size of the house and how it was left. Leave at least a day between the cleaning and the move, so floors can dry and anything that was missed can be fixed.",
        ],
      },
    ],
    service: { label: "See home cleaning", to: "/cleaning/domestic" },
  },
  {
    slug: "what-does-post-construction-cleaning-include",
    title: "What Does Post-Construction Cleaning Include?",
    category: "Cleaning",
    summary:
      "What happens in each stage of cleaning after building or renovation, what is usually not included, and how to get ready.",
    date,
    image: heroImages.postConstruction,
    intro:
      "Builders leave a site finished, but not ready to live in. Cement dust, paint drops and glue need different tools and more time than normal house cleaning.",
    sections: [
      {
        heading: "Stage one: clear the rubbish",
        text: [
          "Leftover wood, packaging, tiles and bags are removed first, and the floors are swept. Agree in advance who takes the debris away, because heavy building waste is often a separate job.",
        ],
      },
      {
        heading: "Stage two: the deep clean",
        list: [
          "Dust removed from ceilings, walls, lights and ledges.",
          "Paint, cement and glue marks removed from tiles, glass and frames.",
          "Kitchen and wardrobe units cleaned inside and out.",
          "Bathrooms scrubbed and fittings polished.",
          "Floors cleaned with a method that suits the material.",
        ],
      },
      {
        heading: "Stage three: the final touch",
        text: [
          "Fine dust stays in the air and settles again for a day or two. A last wipe of surfaces, glass and floors just before handover makes the difference between clean and ready.",
        ],
      },
      {
        heading: "What is usually not included",
        list: [
          "Removing large amounts of rubble.",
          "Repairing scratches, chips or poor paintwork.",
          "Cleaning the outside of high windows, which needs special access equipment.",
        ],
      },
      {
        heading: "How to get ready",
        list: [
          "Make sure all the building work is finished, including the electrician and painter.",
          "Have water and electricity connected.",
          "Tell the cleaners which materials were used. Acid cleaners can damage marble, terrazzo and some grouts.",
          "Walk through with the cleaning supervisor at the start and again at the end.",
        ],
      },
      {
        heading: "Getting a price",
        text: [
          "The price depends on the floor area, the number of windows and bathrooms, and how much paint and cement needs to be removed. A site visit or clear photos give the most accurate quote.",
        ],
      },
    ],
    service: { label: "See post-construction cleaning", to: "/cleaning/post-construction" },
  },
  {
    slug: "when-does-an-office-need-deep-cleaning",
    title: "When Does an Office Need Deep Cleaning?",
    category: "Facilities",
    summary:
      "How deep cleaning differs from daily office cleaning, the signs that it is due, and how to plan it without stopping work.",
    date,
    image: heroImages.commercial,
    intro:
      "Daily cleaning keeps an office tidy. It does not reach the carpet fibres, the chair fabric or the top of the cabinets. That is what a deep clean is for.",
    sections: [
      {
        heading: "Daily cleaning and deep cleaning",
        text: [
          "Daily cleaning covers bins, desks, floors and washrooms. A deep clean adds carpets and chairs, vents and lights, the space behind and under furniture, kitchen appliances, and tile joints in the washrooms.",
        ],
      },
      {
        heading: "Signs that it is due",
        list: [
          "A smell that returns soon after cleaning.",
          "Carpets and chairs that look grey even after vacuuming.",
          "Dust around vents and on top of cabinets.",
          "Dark lines between the washroom tiles.",
          "Ants or cockroaches near the kitchen area.",
          "Staff sneezing more at work than at home.",
        ],
      },
      {
        heading: "How often is enough?",
        text: [
          "As a starting point, many offices plan a deep clean two to four times a year. You may need it more often if customers visit every day, if many people share the space, or if the office is on a dusty road. A small, quiet office may need it less.",
        ],
      },
      {
        heading: "Good moments to plan one",
        list: [
          "After painting, repairs or a change of layout.",
          "Before an inspection or an important visit.",
          "When you move into or out of an office.",
          "During the December holidays, when the building is quiet.",
        ],
      },
      {
        heading: "Keep the business running",
        text: [
          "Ask for the work to be done on a weekend or one section at a time. Carpets and chairs need time to dry, so plan them for the last working day of the week. Ask staff to clear their desks and lock away papers first.",
        ],
      },
    ],
    service: { label: "See office cleaning", to: "/services/office-cleaning" },
  },
  {
    slug: "why-warehouses-need-scheduled-pest-control",
    title: "Why Warehouses Need Scheduled Pest Control",
    category: "Facilities",
    summary:
      "Why rats and insects choose warehouses, what the damage costs a business, and what a regular pest control plan should contain.",
    date,
    image: heroImages.industrial,
    intro:
      "A warehouse gives pests food, shelter and quiet corners, and its doors stay open for hours. Waiting until stock is damaged is the expensive way to find out.",
    sections: [
      {
        heading: "Why pests choose warehouses",
        list: [
          "Loading doors stay open and gaps are left around shutters.",
          "Pests arrive hidden in pallets, cartons and sacks.",
          "Goods stay in one place for weeks without being moved.",
          "Drains, spills and staff eating areas give them food and water.",
        ],
      },
      {
        heading: "What the damage looks like",
        text: [
          "Rats chew packaging, and they also chew electric cables, which can start a fire. Insects spoil grain, flour and animal feed from the inside. Droppings on goods can mean a rejected delivery, a failed inspection and an unhappy customer.",
        ],
      },
      {
        heading: "Why a schedule works better",
        text: [
          "One treatment kills what is there that day. New pests arrive with the next truck. Regular visits find them while the number is small, and the records show which door or corner keeps causing the trouble.",
        ],
      },
      {
        heading: "What a good plan contains",
        list: [
          "A first inspection, with a map of problem areas.",
          "Numbered bait stations and traps that are checked on every visit.",
          "Products that suit the goods you store, especially food.",
          "A written report after each visit, kept for your auditors.",
          "Advice on gaps, drains and storage that need fixing.",
        ],
      },
      {
        heading: "What your team can do every day",
        list: [
          "Keep goods on pallets and away from the walls, so you can see behind them.",
          "Close the doors when nothing is being loaded.",
          "Clean spills straight away.",
          "Check incoming goods before they go on the shelf.",
          "Use older stock first.",
        ],
      },
    ],
    service: { label: "See rodent control", to: "/services/rodent-control" },
  },
  {
    slug: "industrial-cleaning-vs-office-cleaning",
    title: "How Industrial Cleaning Differs From Office Cleaning",
    category: "Cleaning",
    summary:
      "The difference in dirt, machines, safety and timing between cleaning a factory and cleaning an office, and how to choose.",
    date,
    image: heroImages.industrial,
    intro:
      "Both jobs end with a clean floor, but almost everything before that is different. Knowing which one you need helps you ask for the right quote.",
    sections: [
      {
        heading: "The dirt is different",
        text: [
          "Offices collect dust, spills and fingerprints. Factories, workshops and warehouses collect oil, metal dust, product waste and tyre marks. These need stronger products, used by people who know what each one can damage.",
        ],
      },
      {
        heading: "So are the machines",
        text: [
          "An office team works with vacuum cleaners, mops and cloths. An industrial team may use floor scrubbers, pressure washers and degreasers, and may need ladders or lifts to reach high beams.",
        ],
      },
      {
        heading: "Safety comes first",
        list: [
          "Machines must be switched off and locked before anyone cleans near them.",
          "Cleaners need the right boots, gloves, glasses and masks.",
          "Different cleaning products should never be mixed. Bleach mixed with acid or ammonia makes a poisonous gas.",
          "Wet areas and work at height must be marked and supervised.",
        ],
      },
      {
        heading: "Timing",
        text: [
          "Office cleaning is usually daily, before or after working hours. Industrial cleaning is often planned around production: between shifts, at weekends or during a yearly shutdown.",
        ],
      },
      {
        heading: "Which one do you need?",
        text: [
          "Many businesses need both. A factory may have an office block, a canteen and a production floor, and each needs its own plan. When you ask for a quote, describe every area, the type of dirt, and the hours when cleaners can get in.",
        ],
      },
    ],
    service: { label: "See industrial cleaning", to: "/cleaning/industrial" },
  },
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
