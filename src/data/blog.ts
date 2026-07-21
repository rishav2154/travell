import kashmir from "@/assets/kashmir.jpg";
import shimla from "@/assets/shimla.jpg";
import andaman from "@/assets/andaman.jpg";
import bali from "@/assets/bali.jpg";
import thailand from "@/assets/thailand.jpg";
import bhutan from "@/assets/bhutan.jpg";
import nepal from "@/assets/nepal.jpg";
import northeast from "@/assets/northeast.jpg";
import tibet from "@/assets/tibet.jpg";
import india from "@/assets/india.jpg";

/* ============================================================
 * Types
 * ========================================================== */

export type BlogCategory =
    | "Destinations"
    | "Travel Tips"
    | "Food & Culture"
    | "Adventure"
    | "Honeymoon"
    | "Family Travel";

export type BlogPost = {
    slug: string;
    title: string;
    excerpt: string;
    category: BlogCategory;
    author: string;
    authorRole: string;
    date: string;
    readTime: string;
    cover: string;
    tags: string[];
    featured?: boolean;
    content: BlogBlock[];
};

export type BlogBlock =
    | { type: "paragraph"; text: string }
    | { type: "heading"; text: string }
    | { type: "quote"; text: string; cite?: string }
    | { type: "list"; items: string[] }
    | { type: "tip"; text: string };

/* ============================================================
 * Blog posts
 * ========================================================== */

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: "kashmir-in-spring",
        title: "Kashmir in Spring: A Blooming Paradise You Can't Miss",
        excerpt:
            "When the snow melts and the tulips bloom, Kashmir transforms into a painter's dream. Here's how to plan the perfect spring escape to the valley.",
        category: "Destinations",
        author: "Aarav Mehta",
        authorRole: "Senior Travel Curator",
        date: "March 12, 2025",
        readTime: "6 min read",
        cover: kashmir,
        tags: ["Kashmir", "Spring", "Tulips", "Hill Station"],
        featured: true,
        content: [
            { type: "paragraph", text: "There is a moment in Kashmir — usually mid-April — when the valley seems to exhale. The last of the winter snow retreats to the peaks, the almond orchards erupt in pale pink blossom, and the Mughal gardens fill with tulips so vivid they look painted. This is spring in Kashmir, and it is, without exaggeration, one of the most beautiful seasons anywhere in the world." },
            { type: "heading", text: "Why spring is the sweet spot" },
            { type: "paragraph", text: "Most travellers chase Kashmir in summer, when the meadows of Gulmarg and Sonmarg are at their greenest. But spring offers something summer cannot: contrast. You can stand in a field of blooming tulips in Srinagar and look up to see snow still clinging to the Apharwat range. The weather is crisp but comfortable — 15°C to 22°C during the day — and the crowds have not yet arrived." },
            { type: "quote", text: "Kashmir in spring is not a season. It is a slow, deliberate unfolding — and if you are patient, the valley will show you every colour it knows.", cite: "Aarav Mehta" },
            { type: "heading", text: "Where to go" },
            {
                type: "list", items: [
                    "Srinagar — The Mughal gardens (Shalimar, Nishat, Chashme Shahi) host the annual Tulip Festival in early April. Over a million bulbs are planted across Asia's largest tulip garden.",
                    "Gulmarg — The gondola still runs to Phase I; combine spring skiing in the morning with meadow walks in the afternoon.",
                    "Pahalgam — The Lidder Valley is at its most photogenic, with the river swollen and the pine forests impossibly green.",
                    "Sonmarg — The road opens in late spring; the Thajiwas glacier is still accessible on a short pony trek.",
                ]
            },
            { type: "heading", text: "What to pack" },
            { type: "paragraph", text: "Layering is everything. Mornings on the lake are cold enough for a light jacket; afternoons in the gardens are warm enough for a shirt. Bring a windproof outer layer, comfortable walking shoes, and a good camera — you will use it more than you expect." },
            { type: "tip", text: "Book a shikara ride for sunrise, not sunset. The light on Dal Lake at 6 AM is softer, the floating vegetable market is in full swing, and you'll have the water almost to yourself." },
            { type: "heading", text: "The food" },
            { type: "paragraph", text: "Spring is when the Wazwan kitchens come alive. Try the tabakh maz (ribs slow-cooked in ghee), the gushtaba (meatballs in a yoghurt gravy), and — if you can find it — the kahwa, a saffron-infused green tea served with almonds. It is the taste of the valley waking up." },
            { type: "paragraph", text: "Kashmir rewards the traveller who slows down. Don't try to see everything. Pick two bases, stay long enough to watch the light change, and let the valley set your pace. That is the secret to spring in paradise." },
        ],
    },
    {
        slug: "andaman-island-hopping",
        title: "Island Hopping in the Andamans: Beyond Havelock",
        excerpt:
            "Everyone goes to Havelock. Here's how to find the quieter, wilder islands of the Andaman archipelago — and why you should.",
        category: "Destinations",
        author: "Priya Nair",
        authorRole: "Island Specialist",
        date: "February 28, 2025",
        readTime: "5 min read",
        cover: andaman,
        tags: ["Andaman", "Beach", "Islands", "Snorkeling"],
        featured: true,
        content: [
            { type: "paragraph", text: "Radhanagar Beach on Havelock is deservedly famous — it has been called one of the best beaches in Asia. But the Andamans are an archipelago of over 500 islands, and the real magic begins when you step off the well-trodden path." },
            { type: "heading", text: "Neil Island: the slow one" },
            { type: "paragraph", text: "A 90-minute ferry from Port Blair, Neil Island (now Shaheed Dweep) is what Havelock was twenty years ago. No ATMs, no nightlife, just bicycles, coconut groves, and the Natural Bridge — a coral formation you can walk to at low tide. Stay for the sunsets at Bharatpur Beach; they are, quietly, the best in the Andamans." },
            { type: "heading", text: "Long Island: the wild one" },
            { type: "paragraph", text: "Long Island is for travellers who want to earn their beach. The ferry runs twice a week, the road is a single track through dense forest, and the reward is Lalaji Bay — a crescent of white sand backed by mangroves, with snorkelling so clear you can see the reef from the surface." },
            { type: "tip", text: "Ferry schedules in the Andamans change with the weather. Always book your onward ferry the day you arrive on an island, and build a buffer day into your itinerary for delays." },
            { type: "heading", text: "Diglipur: the far north" },
            { type: "paragraph", text: "If you have a week and a sense of adventure, head to Diglipur in North Andaman. It is home to Ross and Smith Islands — two islands connected by a sandbar that appears and disappears with the tide — and to the Saddle Peak trek, the highest point in the archipelago. The drive from Port Blair is long, but the empty beaches at the end are worth every hour." },
            { type: "quote", text: "The Andamans are not a single destination. They are a constellation — and the brightest stars are the ones you have to sail to find." },
            { type: "paragraph", text: "The rule of the Andamans is simple: the harder it is to reach, the more it rewards. Trade the speedboat for the government ferry, the resort for the beach hut, and you will find an Andaman that most travellers never see." },
        ],
    },
    {
        slug: "packing-for-the-himalayas",
        title: "The Himalayan Packing List: What to Carry (and What to Leave)",
        excerpt:
            "A practical, no-nonsense packing guide for Himalayan trips — from Ladakh to Bhutan, built by guides who've been there.",
        category: "Travel Tips",
        author: "Rohan Kapoor",
        authorRole: "Mountain Guide",
        date: "January 15, 2025",
        readTime: "7 min read",
        cover: tibet,
        tags: ["Himalayas", "Packing", "Ladakh", "Trekking"],
        content: [
            { type: "paragraph", text: "The Himalayas are not forgiving of bad packing. The difference between a great trip and a miserable one often comes down to what's in your bag. After a decade of guiding in Ladakh, Spiti, and Bhutan, here is the list I give every traveller." },
            { type: "heading", text: "The layering system" },
            { type: "paragraph", text: "Forget the heavy jacket. The Himalayas work on layers: a moisture-wicking base (merino wool, not cotton), a fleece mid-layer, and a windproof, waterproof shell. You can add or remove layers as the altitude and weather shift — and they will, sometimes within an hour." },
            {
                type: "list", items: [
                    "Base layer: Merino wool t-shirt and long johns (2 sets, so one is always dry)",
                    "Mid layer: A 200-weight fleece or a light puffer",
                    "Shell: A breathable, waterproof jacket with a hood",
                    "Insulation: A down jacket for evenings and high passes — packable, not expedition-weight",
                ]
            },
            { type: "heading", text: "Footwear" },
            { type: "paragraph", text: "Your feet are your engine. Break in your boots before the trip — never arrive with new shoes. For most Himalayan trips, a mid-cut waterproof hiking boot is ideal. Add a pair of lightweight camp shoes (sandals or slip-ons) so you can air your feet at the end of the day." },
            { type: "tip", text: "Carry blister plasters and a small roll of zinc oxide tape. Blisters at altitude heal slowly, and a single hot spot can end a trek. Tape it before it becomes a blister." },
            { type: "heading", text: "The altitude kit" },
            { type: "paragraph", text: "Above 3,000m, your body behaves differently. Carry Diamox (consult your doctor first), electrolyte sachets, and a simple pulse oximeter — it costs less than a dinner and gives you real data on how you're acclimatising. Drink water constantly; dehydration is the most common cause of altitude headaches." },
            { type: "heading", text: "What to leave behind" },
            {
                type: "list", items: [
                    "Cotton — it stays wet and cold. Leave the jeans at home.",
                    "A massive first-aid kit — your guide carries the group kit. Bring personal meds only.",
                    "A full-size tripod — unless you are a serious photographer, a compact gorilla pod is enough.",
                    "More than two pairs of anything — laundry is possible on most routes.",
                ]
            },
            { type: "paragraph", text: "The best Himalayan packers travel light and layer smart. Every item should earn its place in your bag. If you are unsure whether you need it, you probably don't." },
        ],
    },
    {
        slug: "bali-for-honeymooners",
        title: "Bali for Honeymooners: Villas, Sunsets, and Secret Waterfalls",
        excerpt:
            "A romantic's guide to Bali — where to stay, what to skip, and how to find the quiet corners the crowds miss.",
        category: "Honeymoon",
        author: "Sneha Reddy",
        authorRole: "Honeymoon Curator",
        date: "December 8, 2024",
        readTime: "6 min read",
        cover: bali,
        tags: ["Bali", "Honeymoon", "Romance", "Villas"],
        content: [
            { type: "paragraph", text: "Bali is the world's honeymoon capital for a reason — but the Bali most couples experience is not the Bali worth experiencing. Here is how to plan a honeymoon that feels private, intentional, and unforgettable." },
            { type: "heading", text: "Where to stay" },
            { type: "paragraph", text: "Skip Kuta and Seminyak for your first trip. The real romance is in Ubud (for jungle villas and rice-terrace mornings) and Uluwatu (for clifftop sunsets and private beach access). A private pool villa is non-negotiable — it is the single upgrade that transforms a Bali trip from a holiday into a honeymoon." },
            { type: "quote", text: "The best honeymoon souvenir is not a photograph. It is the memory of a morning with no schedule, a pool to yourself, and the sound of the jungle waking up." },
            { type: "heading", text: "The secret waterfalls" },
            { type: "paragraph", text: "Everyone goes to Tegenungan. Instead, drive north to Sekumpul — a cluster of seven falls in a deep valley that requires a short trek to reach. You will likely have it to yourselves. Go early, bring water shoes, and swim in the pool at the base of the tallest fall." },
            { type: "tip", text: "Book a private sunset dinner at a clifftop restaurant in Uluwatu, but go on a Monday or Tuesday. Weekends draw crowds; weekdays give you the view and the quiet." },
            { type: "heading", text: "What to skip" },
            {
                type: "list", items: [
                    "The swing parks near Ubud — they are Instagram factories, not experiences.",
                    "The monkey forest if you are nervous; the monkeys are bold and the photos are rarely worth the stress.",
                    "A packed day trip to Nusa Penida — the roads are rough and the day is long. Stay overnight instead.",
                ]
            },
            { type: "paragraph", text: "Bali's magic is in the slow mornings, the private villas, and the corners you find by accident. Plan less, wander more, and let the island do the work." },
        ],
    },
    {
        slug: "thailand-street-food-guide",
        title: "A Street Food Lover's Guide to Thailand",
        excerpt:
            "From Bangkok's midnight markets to Chiang Mai's northern kitchens — where to eat, what to order, and how to eat like a local.",
        category: "Food & Culture",
        author: "Vikram Singh",
        authorRole: "Food & Travel Writer",
        date: "November 20, 2024",
        readTime: "8 min read",
        cover: thailand,
        tags: ["Thailand", "Street Food", "Bangkok", "Food"],
        content: [
            { type: "paragraph", text: "Thailand is the country that taught the world that the best food is not always in restaurants. It is on carts, at markets, on plastic stools under fluorescent lights — and it is, very often, the best meal you will ever have. Here is how to eat your way through it." },
            { type: "heading", text: "Bangkok: the night markets" },
            { type: "paragraph", text: "Start at Yaowarat, Bangkok's Chinatown, after dark. The street becomes a river of food: wok-fried noodles, grilled river prawns the size of your hand, and the legendary oyster omelette. Follow the smoke — the best stalls are the ones with the longest line of locals." },
            {
                type: "list", items: [
                    "Pad Krapow Moo Saap — minced pork with holy basil, a fried egg, and rice. The national dish of Thailand, eaten daily.",
                    "Khao Soi — northern-style curry noodles, found at its best in Chiang Mai but worth seeking in Bangkok.",
                    "Mango Sticky Rice — the dessert that proves Thai food is sweet as well as spicy.",
                ]
            },
            { type: "heading", text: "Chiang Mai: the northern kitchen" },
            { type: "paragraph", text: "Chiang Mai's food is slower, earthier, and more herb-driven than Bangkok's. The Sunday Walking Street market is a feast, but the real finds are the khao soi stalls in the old city — look for the ones with no English sign and a queue of monks." },
            { type: "tip", text: "If a stall has a long line of locals and no menu in English, you have found the right place. Point, smile, and eat what the person before you ordered." },
            { type: "quote", text: "In Thailand, the best restaurant has no walls. It has a cart, a wok, and a cook who has made the same dish ten thousand times." },
            { type: "heading", text: "The rules of street food" },
            {
                type: "list", items: [
                    "Eat where the locals eat — a long line is a review you can trust.",
                    "Watch the cook — high heat, fresh ingredients, and a clean cart are the signs of a good stall.",
                    "Carry your own tissues and hand sanitiser; napkins are rarely provided.",
                    "Don't be afraid of spice — but learn the phrase 'mai phet' (not spicy) if you need a break.",
                ]
            },
            { type: "paragraph", text: "Thai street food is not just a meal. It is a performance, a culture, and a daily ritual. Eat it slowly, eat it often, and you will understand Thailand in a way no temple tour can teach you." },
        ],
    },
    {
        slug: "family-trip-to-bhutan",
        title: "Taking the Kids to Bhutan: A Family's Guide to the Last Shangri-La",
        excerpt:
            "Bhutan with children is not just possible — it is magical. Here's how to plan a family trip to the kingdom that measures happiness.",
        category: "Family Travel",
        author: "Ananya Das",
        authorRole: "Family Travel Planner",
        date: "October 5, 2024",
        readTime: "6 min read",
        cover: bhutan,
        tags: ["Bhutan", "Family", "Kids", "Culture"],
        content: [
            { type: "paragraph", text: "Bhutan is not the obvious family destination — there are no theme parks, no beach resorts, and the roads are winding. But that is exactly why it works. Bhutan gives children something rare: a country that moves at the pace of a family, not the pace of a crowd." },
            { type: "heading", text: "Is it kid-friendly?" },
            { type: "paragraph", text: "Yes — with planning. The key is to keep drives short (under three hours a day), build in rest afternoons, and choose family-run lodges over large hotels. Bhutanese culture adores children; your kids will be welcomed everywhere, from monasteries to farmhouses." },
            {
                type: "list", items: [
                    "Paro — The Tiger's Nest hike is doable for kids 8+ with a pony ride up and a walk down. Younger kids can enjoy the Paro Dzong and the river.",
                    "Punakha — The valley is warm and low; kids can try archery (the national sport) and visit the suspension bridge.",
                    "Thimphu — The Takin Preserve (Bhutan's strange national animal) is a hit with children, as is the weekend market.",
                ]
            },
            { type: "tip", text: "Pack snacks and a small activity bag for the drives. Bhutan's roads are scenic but slow; a colouring book and a window seat turn a three-hour drive into an adventure." },
            { type: "heading", text: "The food question" },
            { type: "paragraph", text: "Bhutanese food is chilli-forward, but every lodge can prepare milder versions for children. Ema datshi (chilli and cheese) is the national dish — ask for a 'kid version' with almost no chilli. Rice is at every meal, and there is always a simple option of cheese, eggs, or noodles." },
            { type: "quote", text: "Bhutan taught my children that happiness is not a place you go — it is a way you travel." },
            { type: "paragraph", text: "A family trip to Bhutan is not about ticking off sights. It is about the slow mornings, the monastery visits where a monk shows your child how to spin a prayer wheel, and the evenings in a farmhouse kitchen. It is, quietly, one of the best family trips in the world." },
        ],
    },
    {
        slug: "northeast-india-hidden-gems",
        title: "Northeast India: 7 Hidden Gems You Won't Find on Instagram",
        excerpt:
            "The Northeast is India's last frontier of travel. These seven places are still off the radar — and worth the journey.",
        category: "Destinations",
        author: "Kabir Joshi",
        authorRole: "Offbeat Explorer",
        date: "September 18, 2024",
        readTime: "7 min read",
        cover: northeast,
        tags: ["Northeast", "Offbeat", "Meghalaya", "Arunachal"],
        content: [
            { type: "paragraph", text: "The Northeast is the part of India most Indians have never visited — and that is its greatest gift. The roads are long, the permits can be fiddly, and the infrastructure is basic. But the reward is a region that feels like a different country, with living-root bridges, headhunting history, and valleys that the clouds call home." },
            { type: "heading", text: "1. Mawlynnong, Meghalaya" },
            { type: "paragraph", text: "Asia's cleanest village is in the East Khasi Hills. The living-root bridges — grown, not built, over generations — are the headline, but the village itself, with its bamboo dustbins and flower-lined paths, is the real wonder. Climb the Sky View, a bamboo tower, for a view into Bangladesh." },
            { type: "heading", text: "2. Dzukou Valley, Nagaland" },
            { type: "paragraph", text: "The valley of flowers of the Northeast. A two-day trek from Viswema, Dzukou rolls in green hills and seasonal blooms — and in season, a carpet of the Dzukou lily, found nowhere else. Go in June-July for the flowers, carry a tent, and prepare for cold nights." },
            { type: "tip", text: "Inner Line Permits are required for Arunachal Pradesh, Nagaland, and Mizoram. They are now available online — apply at least a week before your trip." },
            { type: "heading", text: "3. Ziro Valley, Arunachal Pradesh" },
            { type: "paragraph", text: "A wide, green valley home to the Apatani tribe, Ziro is rice fields, pine forests, and a way of life that has changed little in centuries. Go during the Ziro Music Festival (September) for music in the fields, or go any other time for the silence." },
            { type: "heading", text: "4. Loktak Lake, Manipur" },
            { type: "paragraph", text: "The largest freshwater lake in the Northeast, Loktak is famous for its phumdis — circular floating islands of vegetation. The Keibul Lamjao National Park, on the lake, is the last refuge of the sangai, the dancing deer. Take a boat at dawn." },
            { type: "quote", text: "The Northeast does not announce itself. You arrive tired from the road, and then the valley opens, and you understand why people came here and never left." },
            { type: "paragraph", text: "The Northeast is not a checklist. It is a slow, patient region that rewards the traveller who comes with time. Pick one state, stay a week, and let the place set the pace. That is the only way to travel here." },
        ],
    },
    {
        slug: "shimla-to-spiti-road-trip",
        title: "Shimla to Spiti: The Road Trip That Changes You",
        excerpt:
            "A complete guide to the Shimla-Spiti circuit — the most dramatic drive in India, with route notes, stops, and survival tips.",
        category: "Adventure",
        author: "Rohan Kapoor",
        authorRole: "Mountain Guide",
        date: "August 22, 2024",
        readTime: "9 min read",
        cover: shimla,
        tags: ["Spiti", "Road Trip", "Adventure", "Himachal"],
        content: [
            { type: "paragraph", text: "There are road trips, and then there is the Shimla-Spiti circuit. It is not the most comfortable drive in India — it may be the least — but it is, without question, the most transformative. You start in the colonial calm of Shimla and end in a high-altitude desert that looks like another planet. Here is how to do it." },
            { type: "heading", text: "The route" },
            { type: "paragraph", text: "The classic circuit runs Shimla → Narkanda → Sarahan → Sangla → Chitkul → Kalpa → Nako → Tabo → Dhankar → Pin Valley → Kaza → Chandratal → Manali. It is roughly 700km and takes 8-10 days at a pace that lets you breathe. Do not rush it — the altitude gains are serious and the roads demand respect." },
            {
                type: "list", items: [
                    "Day 1-2: Shimla to Sangla — the road enters the Baspa Valley; Chitkul is the last village before Tibet.",
                    "Day 3-4: Sangla to Kalpa — the Kinner Kailash views from Kalpa at sunrise are the trip's first big moment.",
                    "Day 5-6: Kalpa to Nako to Tabo — you cross into the rain shadow; the landscape turns desert. The Tabo monastery is 1,000 years old.",
                    "Day 7-8: Tabo to Kaza — via Dhankar (the monastery on a cliff) and the Pin Valley.",
                    "Day 9-10: Kaza to Chandratal to Manali — the Kunzum Pass and the moon lake, then the long descent.",
                ]
            },
            { type: "heading", text: "The altitude" },
            { type: "paragraph", text: "You will sleep above 3,500m on several nights. Acclimatise properly — do not gain more than 500m of sleeping altitude in a day once above 3,000m. Carry Diamox, hydrate constantly, and listen to your body. The mountains do not negotiate." },
            { type: "tip", text: "The road from Kaza to Manali via Kunzum Pass is only open from June to October. Check conditions before you commit — a closed pass means a long detour back through Shimla." },
            { type: "quote", text: "You do not drive Spiti. Spiti drives you — slowly, patiently, and into a version of yourself you did not know existed." },
            { type: "heading", text: "What to carry" },
            {
                type: "list", items: [
                    "A spare fuel can — the last reliable petrol pump before Manali is at Kaza, and it is often dry.",
                    "A basic tool kit and a puncture repair set; mobile mechanics do not exist in Spiti.",
                    "Down jackets, even in July — nights at Chandratal drop below zero.",
                    "Cash — ATMs in Spiti are unreliable; carry enough for fuel, food, and homestays.",
                ]
            },
            { type: "paragraph", text: "The Shimla-Spiti circuit is not a holiday. It is a journey, and it will change the way you see the mountains. Go slow, go prepared, and go with the understanding that the road is the destination — and the destination is yourself." },
        ],
    },
    {
        slug: "nepal-beyond-everest",
        title: "Nepal Beyond Everest: Treks for Every Level",
        excerpt:
            "Everest gets the headlines, but Nepal has a trek for every pace and every budget. Here are five that aren't the base camp.",
        category: "Adventure",
        author: "Kabir Joshi",
        authorRole: "Offbeat Explorer",
        date: "July 10, 2024",
        readTime: "6 min read",
        cover: nepal,
        tags: ["Nepal", "Trekking", "Annapurna", "Adventure"],
        content: [
            { type: "paragraph", text: "Nepal is the trekking capital of the world, and Everest Base Camp is its most famous walk. But the Khumbu is crowded, expensive, and not the only way to see the Himalayas. Here are five treks that offer the same mountains with fewer footsteps." },
            { type: "heading", text: "1. Annapurna Base Camp" },
            { type: "paragraph", text: "The classic alternative to Everest. Shorter (7-10 days), lower (4,130m), and more varied — you walk through rhododendron forests, Gurung villages, and a river gorge before emerging into the Annapurna Sanctuary, a natural amphitheatre of 7,000m peaks. It is the best first trek in Nepal." },
            { type: "heading", text: "2. Ghorepani Poon Hill" },
            { type: "paragraph", text: "A three- to four-day trek that delivers Annapurna sunrise views without the altitude or the time commitment. Poon Hill at dawn, with Dhaulagiri glowing gold to the west, is one of the great mountain moments — and you can do it in a long weekend from Pokhara." },
            { type: "tip", text: "The Annapurna region requires the ACAP permit and the TIMS card. Both are available in Pokhara or Kathmandu; bring passport photos and allow half a day." },
            { type: "heading", text: "3. Mardi Himal" },
            { type: "paragraph", text: "A quieter, newer route that climbs a ridge above Pokhara to a high camp at 4,500m. Five days, fewer crowds, and a view of Machapuchare (the Fish Tail) that feels close enough to touch. The trail is narrow and exposed in places — not for those with a fear of edges." },
            { type: "heading", text: "4. Langtang Valley" },
            { type: "paragraph", text: "The closest high Himalaya to Kathmandu — a week-long trek into a valley of Tamang and Tibetan culture, with peaks on all sides and a glacier at the head. It was devastated by the 2015 earthquake and has rebuilt itself; going there is an act of support as well as adventure." },
            { type: "quote", text: "Nepal does not require you to reach base camp. It requires only that you walk, look up, and remember how small you are." },
            { type: "paragraph", text: "Nepal's magic is not reserved for those who can afford Everest. It is in every valley, every teahouse, and every sunrise over a range you did not know existed. Pick a trek that fits your time and your legs, and the mountains will do the rest." },
        ],
    },
    {
        slug: "india-monsoon-travel",
        title: "Travelling India in the Monsoon: A Love Letter to the Rains",
        excerpt:
            "The monsoon is when India is at its most alive. Here's why the rains are the best time to travel — and where to go.",
        category: "Travel Tips",
        author: "Sneha Reddy",
        authorRole: "Honeymoon Curator",
        date: "June 15, 2024",
        readTime: "5 min read",
        cover: india,
        tags: ["Monsoon", "India", "Travel Tips", "Rain"],
        content: [
            { type: "paragraph", text: "Most travellers run from the Indian monsoon. They are missing the country's most beautiful season. The rains do not ruin India — they reveal it. The dust settles, the rivers fill, the hills turn a green that does not exist in the dry months, and the crowds vanish. Here is how to travel the monsoon right." },
            { type: "heading", text: "Where the monsoon is magic" },
            {
                type: "list", items: [
                    "The Western Ghats — The Sahyadri hills erupt in waterfalls. Malshej Ghat and Lonavala are at their most dramatic.",
                    "Kerala — The backwaters are full, the tea hills of Munnar are impossibly green, and the Ayurveda season begins (monsoon is considered the best time for treatments).",
                    "Meghalaya — The wettest place on earth, Cherrapunji, is at its most spectacular. The living-root bridges are at full flow.",
                    "Rajasthan — The desert blooms. Udaipur's lakes fill, and the Aravallis turn green. It is the most romantic season in the state.",
                ]
            },
            { type: "heading", text: "Where to avoid" },
            { type: "paragraph", text: "The Himalayas are risky in the monsoon — landslides are common in Uttarakhand and Himachal, and trekking routes close. The Northeast is wet and leech-heavy. Beaches in Goa and Kerala are rough; many water sports shut down. Plan around these, not through them." },
            { type: "tip", text: "Pack a lightweight, breathable rain shell — not a heavy raincoat. The monsoon is warm; you will sweat in a heavy coat. A quick-dry umbrella is worth its weight in gold." },
            { type: "quote", text: "The monsoon is not a season to endure. It is a season to travel — slowly, wetly, and with the understanding that the rain is the point." },
            { type: "paragraph", text: "Travelling India in the monsoon is an act of trust. The plans will change, the roads will flood, and you will get wet. But you will also see an India that the dry-season traveller never meets — green, empty, and gloriously alive." },
        ],
    },
];

/* ============================================================
 * Helpers
 * ========================================================== */

export function getPostBySlug(slug: string): BlogPost | undefined {
    return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
    return BLOG_POSTS.filter((p) => p.featured);
}

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
    return BLOG_POSTS.filter((p) => p.category === category);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
    const current = getPostBySlug(slug);
    if (!current) return BLOG_POSTS.slice(0, limit);
    return BLOG_POSTS.filter((p) => p.slug !== slug && p.category === current.category).slice(0, limit);
}

export const BLOG_CATEGORIES: BlogCategory[] = [
    "Destinations",
    "Travel Tips",
    "Food & Culture",
    "Adventure",
    "Honeymoon",
    "Family Travel",
];
