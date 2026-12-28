/**
 * Photos and short write-ups for the Nearby Attractions page.
 * Shared by both hotels; each hotel's page supplies its own distances.
 * Places without an `image` show a maroon placeholder panel.
 */

export interface AttractionInfo {
    image?: string;
    /** CSS object-position for the photo inside its 4:3 frame. */
    imagePosition?: string;
    essay: string[];
}

const IMG = "/common/attractions";

export const ATTRACTION_INFO: Record<string, AttractionInfo> = {
    "aruvithura-church": {
        image: `${IMG}/aruvithura-church.webp`,
        essay: [
            "Rising in brilliant white above the town, St. George Forane Church at Aruvithura is one of the most loved pilgrim centres in central Kerala. Its tall Gothic façade, pointed arches and bell towers make it a landmark you can spot long before you reach it.",
            "The church is especially lively during the feast of St. George in April, when devotees arrive from across the state. On a quiet weekday it is a peaceful place to pause, admire the architecture and get a feel for the Syrian Christian heritage of the Meenachil region.",
        ],
    },
    "poonjar-palace": {
        image: `${IMG}/poonjar-palace.webp`,
        essay: [
            "Poonjar Palace was the seat of the Poonjar royal family, who once ruled the hill country around the Meenachil river. Built in traditional Kerala style, the palace is known for its fine woodwork, sloping tiled roofs and quiet inner courtyards.",
            "Inside you can see a collection of heirlooms such as old furniture, lamps, palanquins and artefacts that tell the story of the dynasty. The nearby temple and the old town streets make it a rewarding half-day trip for anyone interested in history.",
        ],
    },
    "nadukani": {
        image: `${IMG}/nadukani.webp`,
        essay: [
            "Nadukani is a hilltop viewpoint on the road towards the high ranges, where the land suddenly falls away to reveal layer after layer of the Western Ghats. On a clear day you can see valleys, plantations and distant ridges stretching to the horizon.",
            "Early mornings and evenings are the best times to visit, when mist drifts through the valleys and the light softens. It is an easy stop on a drive and a favourite with photographers.",
        ],
    },
    "aruvikachal": {
        image: `${IMG}/aruvikachal.webp`,
        essay: [
            "Aruvikachal is the tallest waterfall in Kottayam district, tumbling down a rocky hillside near Pathampuzha in a series of milky white cascades. The surrounding forest and rubber estates keep the area green for most of the year.",
            "The falls are at their fullest during and just after the monsoon. Shallow pools at the base are popular for a refreshing dip, but take care on the wet rocks and follow local advice on water levels.",
        ],
    },
    "marmala-waterfalls": {
        image: `${IMG}/marmala-waterfalls.webp`,
        imagePosition: "65% center",
        essay: [
            "Hidden in the hills near Teekoy, Marmala Waterfalls drops about 60 metres into a deep, clear pool surrounded by forest and rubber plantations. The sound of the falls reaches you well before the water comes into view.",
            "Getting there involves a short trek along estate paths, which adds to the sense of discovery. It is an ideal stop on the way to Vagamon, but swimming in the pool is not advised because it is deep.",
        ],
    },
    "vagamon-meadows": {
        image: `${IMG}/vagamon-meadows.webp`,
        essay: [
            "The rolling meadows of Vagamon are the image most people carry home from the hills: smooth green slopes, wide skies and mist sweeping in from the valleys. Locals call these grassy hills mottakkunnu, meaning bald hills.",
            "It is a lovely place to walk, fly a kite or simply sit and watch the clouds. Visit in the late afternoon for soft golden light and cooler air.",
        ],
    },
    "vagamon-lake": {
        image: `${IMG}/vagamon-lake.webp`,
        essay: [
            "Set between tea-covered hills, the lake at Vagamon offers a calm break from sightseeing. Pedal boats and rowing boats glide across the still water while the slopes around it turn shades of green and gold.",
            "Boating is easy and family-friendly, and the lakeside paths are pleasant for a stroll. Weekday mornings are the quietest time to visit.",
        ],
    },
    "vagamon-adventure-park": {
        image: `${IMG}/vagamon-adventure-park.webp`,
        essay: [
            "Vagamon Adventure Park brings a dose of excitement to the hills, with activities such as zip-lining, rope courses and giant swings set against sweeping hilltop views. Vagamon is also known for paragliding on its open slopes when the season and weather allow.",
            "It is a fun outing for families and groups. Check opening hours and seasonal activities before you go, as some rides depend on the weather.",
        ],
    },
    "kottathavalam": {
        image: `${IMG}/kottathavalam-in-kottayam.webp`,
        essay: [
            "Kottathavalam is a quiet hill village on the way to Vagamon, surrounded by green slopes, small farms and winding roads. It gives a glimpse of everyday life in Kerala's highlands, away from the busier tourist spots.",
            "Local stories link the area to an old royal past, and the hills around it are pleasant for short walks and photographs.",
        ],
    },
    "vazhikkadavu": {
        image: `${IMG}/vazhikkadavu.webp`,
        essay: [
            "Vazhikkadavu sits at the gateway to Vagamon, where the road climbs into rugged hills of rock and grassland. It is the starting point for several of the area's best-known spots, including Kurishumala, Murugan Mala and Thangal Para.",
            "Trekkers love the rough trails and big views here. Wear good shoes, carry water, and plan to set out early before the afternoon mist rolls in.",
        ],
    },
    "ilaveezhapoonchira": {
        image: `${IMG}/ilaveezhapoonchira.webp`,
        essay: [
            "Ilaveezhapoonchira, meaning 'the valley where leaves don't fall', is a wide grassy hollow cradled by three hills. Because there are hardly any trees, the valley stays open and bare, giving uninterrupted views in every direction.",
            "Local legend connects it to the Pandavas of the Mahabharata. Come for sunrise or sunset, when clouds float below the ridges. In the monsoon, part of the valley fills with water and becomes a shallow lake.",
        ],
    },
    "vagamon": {
        image: `${IMG}/vagamon.webp`,
        essay: [
            "Vagamon is one of Kerala's most loved hill stations, about 1,100 metres above sea level on the edge of Kottayam and Idukki districts. Cool air, tea gardens, pine woods and rolling meadows make it a perfect escape from the plains.",
            "Highlights include the grassy meadows, boating on the hilltop lake, the pine forest, and adventure activities such as zip-lining and paragliding. Close by at Vazhikkadavu you can visit Kurishumala, Thangal Para and Murugan Mala, three hills that are sacred to three different faiths.",
        ],
    },
    "illikkal-kallu": {
        image: `${IMG}/illikkal-kallu.webp`,
        imagePosition: "center 35%",
        essay: [
            "Illikkal Kallu is a giant rock rising about 6,000 feet above sea level, one of the highest points in the region. One of its peaks is shaped like a hood, and a narrow ridge locals call 'Narakapalam', or the bridge to hell, runs along its side.",
            "The short climb from the parking area rewards you with sweeping views across the valleys. Clouds often wrap around the rock, which makes it feel even more dramatic. Go early, and take care near the edges on windy days.",
        ],
    },
    "kurishumala": {
        image: `${IMG}/kurishumala.webp`,
        essay: [
            "Kurishumala, the 'hill of the cross', is a Christian pilgrimage hill near Vazhikkadavu. A path lined with the Stations of the Cross leads to the summit, where statues and a large cross look out over the hills.",
            "During Lent and Holy Week thousands of pilgrims climb the hill. At other times it is a calm, breezy walk with excellent views. The Kurisumala Ashram, a monastery known for its simple life and dairy farm, is nearby.",
        ],
    },
    "thangal-para": {
        image: `${IMG}/thangal-para.webp`,
        essay: [
            "Thangal Para is a huge rock near Vagamon associated with Sheikh Fariduddin, a Sufi saint who is believed to have come here from Afghanistan. His dargah, or tomb, is a place of pilgrimage for people of all faiths.",
            "Beyond its spiritual importance, the site has striking rock formations, a small pond and wide views over the valley, especially beautiful when the mist rises.",
        ],
    },
    "murugan-mala": {
        image: `${IMG}/murugan-mala.webp`,
        essay: [
            "Murugan Mala is a green hill near Vagamon with a rock-cut temple dedicated to Lord Murugan. Together with Kurishumala and Thangal Para, it is one of three nearby hills sacred to Hindus, Christians and Muslims.",
            "A gentle trek leads up through grass and rock to the shrine, with lovely views of the surrounding valleys along the way.",
        ],
    },
    "vagamon-pine-forest": {
        image: `${IMG}/vagamon-pine-forest.webp`,
        essay: [
            "The pine forest at Vagamon is a planted woodland of tall, straight pines that feels a world away from the rest of Kerala. Sunlight filters through the high canopy and the ground is covered with soft fallen needles.",
            "It is a peaceful place for a walk and a popular backdrop for photographs and films. Visit early to enjoy it at its quietest.",
        ],
    },
    "kuttikkanam": {
        image: `${IMG}/kuttikkanam.webp`,
        essay: [
            "Kuttikkanam is a small hill station on the road to Thekkady, wrapped in tea estates, pine woods and cool mountain air. It was once a summer retreat for the Travancore royal family.",
            "Visitors can explore the old summer palace, Ammachi Kottaram, wander through the plantations, or simply enjoy the misty views on the scenic drive.",
        ],
    },
    "panchalimedu": {
        image: `${IMG}/panchalimedu.webp`,
        essay: [
            "Panchalimedu is a grassy hilltop near Kuttikkanam named after Panchali, the wife of the Pandavas. Legend says the Pandavas stayed here during their exile, and a small pond and temple are linked to their story.",
            "Today the hill is known for its large crosses, walking trails and sweeping views of misty valleys. It is especially beautiful at sunrise and after the rains, when everything turns bright green.",
        ],
    },
    "parunthumpara": {
        image: `${IMG}/parunthumpara.webp`,
        essay: [
            "Parunthumpara, or 'eagle rock', is a dramatic viewpoint near Kuttikkanam where a rocky outcrop resembles an eagle's head. From the top you look down on deep valleys and rolling hills, often with clouds drifting below you.",
            "It is one of the best sunset spots in the area. A railing-lined walkway makes it easy to reach the edge safely.",
        ],
    },
};
