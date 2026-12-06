// Content for the gift landing pages. {card} {play} {site} become live prices (₹99 / ₹149 / ₹299).
// Facts only: no reviews, ratings, customer counts or made-up statistics.
const UPDATED = "2026-12-06";

const SCENES = {
  loveexe: { name: "Love.exe", tag: "Anniversary", bg: "#FFF1EC", alt: "Love.exe scene card: a little pink computer on a desk", short: "They press the heart and a little computer boots up into your story." },
  birthday: { name: "Make a wish", tag: "Birthday", bg: "#FFF5DF", alt: "Make a wish scene card: a birthday cake with candles and gifts", short: "They blow into their phone and the candles really go out. Then three gifts." },
  reasons: { name: "Reasons machine", tag: "Just because", bg: "#FFE9EE", alt: "Reasons machine scene card: a gumball machine full of heart capsules", short: "A coin, a turn of the knob, and a capsule with a reason you love them." },
  sorry: { name: "37 missed calls", tag: "Sorry", bg: "#F1ECFF", alt: "37 missed calls scene card: an old flip phone ringing", short: "A flip phone full of missed calls from you. When they answer: your apology." },
  missyou: { name: "Window seat", tag: "Long distance", bg: "#EAF3FF", alt: "Window seat scene card: a plane window over the clouds", short: "They pull up the window shade and fly over the places that are yours." },
  bemine: { name: "Be mine?", tag: "Proposal", bg: "#FFEFF6", alt: "Be mine scene card: an arcade machine", short: "An arcade game of your memories that ends with your question. No runs away." },
  coupons: { name: "Love coupons", tag: "Any day", bg: "#E9FFF6", alt: "Love coupons scene card: a mint claw machine with capsules", short: "They work a claw machine to win coupons you wrote, redeemable on WhatsApp." },
};

const COMPARE = {
  type: "table", eyebrow: "Compare", h: "Which one <em>should you pick?</em>",
  cols: ["", "Memory card", "Scene card", "Love-story website"],
  rows: [
    ["Price (one time)", "{card}", "{play}", "{site}"],
    ["What it is", "One card with your photos, a song, a video and a note", "A small interactive scene made for one occasion, then your photos, words and letter", "A full page about your relationship with many sections"],
    ["Best for", "A sweet note, a small surprise", "Birthdays, apologies, proposals, anniversaries, long distance", "Anniversaries and big milestones"],
    ["Designs", "18", "7", "4"],
    ["Opens on", "Any phone browser, by link or QR", "Any phone browser, by link or QR", "Any phone browser, by link or QR"],
    ["Try before paying", "Yes, free preview", "Yes, free preview", "Yes, free preview"],
  ],
};

const MORE_ALL = [["All gift ideas", "/gift-ideas"], ["Scene cards", "/scene-card"], ["Last-minute gifts", "/gifts/last-minute"], ["Gifts under ₹200", "/gifts/under-200"], ["Gift for her", "/gifts/girlfriend"], ["Gift for him", "/gifts/boyfriend"], ["Anniversary", "/gifts/anniversary"], ["Birthday", "/gifts/birthday"], ["Saying sorry", "/gifts/sorry"], ["Proposal", "/gifts/proposal"], ["Long distance", "/gifts/long-distance"], ["Valentine's Week", "/gifts/valentines-week"]];
const more = self => MORE_ALL.filter(m => m[1] !== self);

const PAGES = [];

// ---------- Scene card product page ----------
PAGES.push({
  file: "scene-card.html", path: "/scene-card", crumbName: "Scene cards",
  title: "Scene Cards — Interactive Digital Greeting Cards for Couples, ₹149 | GetKeepsake",
  desc: "A scene card is an interactive digital card they play with: blow out real candles, open a reasons machine, answer 37 missed calls or win love coupons from a claw machine. ₹149 once, no app needed.",
  kick: "new · ₹149 scene cards", h1: "A card they can <em>play with.</em>",
  lead: "Seven little worlds, one for each kind of moment. They tap, blow, drag and grab their way through it, then find your photos, your words and a letter. {play} once.",
  cta: ["Make a scene card", "/builder?tpl=birthday"], cta2: ["See all seven", "#scenes"], art: ["birthday", "sorry"],
  answerLabel: "What is a scene card?",
  answer: ["A scene card is an interactive digital greeting card by GetKeepsake. Instead of reading a message, the person plays through a short scene made for one occasion: blowing out birthday candles through their phone's microphone, answering a phone that has 37 missed calls from you, or grabbing love coupons in a claw machine. At the end they see your photos, your message and a letter.", "It costs {play} one time, opens in any phone browser from a link or QR code, and there is no app to install."],
  facts: ["7 scenes: anniversary, birthday, apology, long distance, proposal, love coupons and reasons I love you", "Your name, photos, words and letter go inside every scene", "Sound and vibration on phones that support it", "Preview free before you pay; edit it later from My Account"],
  sections: [
    { type: "scenes", id: "scenes", eyebrow: "The seven scenes", h: "Pick the one that <em>fits the moment</em>", sub: "Tap Try it to play the demo on your phone. Make yours swaps in your names, photos and words.", ids: ["loveexe", "birthday", "reasons", "sorry", "missyou", "bemine", "coupons"] },
    { type: "list", eyebrow: "Inside each scene", h: "What happens <em>when they open it</em>", items: [
      { h: "Love.exe · anniversary", p: "The lights come on, a little computer boots up and zooms into LoveOS. Seven apps hold your photos, songs and notes, a plant grows while they explore, and a printer prints your letter at the end." },
      { h: "Make a wish · birthday", p: "A cake with their name. They blow into the phone and the candles go out (or tap, if they prefer), confetti falls and a music-box Happy Birthday plays. Then three gifts open: your photos, your wishes and your letter." },
      { h: "Reasons machine · just because", p: "They drop a coin and turn the knob. Each capsule holds a reason you love them. The last one is gold and holds your letter, followed by a question with only one answer." },
      { h: "37 missed calls · sorry", p: "An old flip phone keeps ringing and the missed-call count goes up. When they answer, they get your apology, a checklist of promises and the question “Forgive me?”. The No button shrinks every time." },
      { h: "Window seat · long distance", p: "A plane window. They pull the shade up and the places that matter to you two pass by as the plane moves along your route. A paper plane brings your letter and the scene ends on a countdown to when you meet." },
      { h: "Be mine? · proposal", p: "An arcade machine. Insert a coin, Player 2 joins, and your memories play out as levels. The final screen asks your question and the No button runs away. If your question mentions marriage, a ring box opens." },
      { h: "Love coupons · any day", p: "A claw machine. They steer the swinging claw, grab a capsule and win a coupon you wrote, like a long drive or a movie night. Each coupon can be redeemed by sending you a WhatsApp message." },
    ] },
    { type: "list", eyebrow: "How it works", h: "Ready in <em>about 10 minutes</em>", items: [
      { h: "Choose a scene", p: "Open the demo, play it, and pick the one that fits." },
      { h: "Add your story", p: "Their name, your photos, the words in each step and your letter. You see a live preview as you type." },
      { h: "Pay {play} once and share", p: "You get a short link and a QR code. Send the link on WhatsApp or print the QR on a card." },
    ] },
    COMPARE,
  ],
  faq: [
    ["What is a scene card?", "An interactive digital greeting card from GetKeepsake. The person plays through a short scene made for one occasion, then sees your photos, message and letter. It costs {play} one time."],
    ["How much does a scene card cost?", "{play} one time. Designing and previewing are free; you pay only when you want the link."],
    ["Does the recipient need an app?", "No. The scene opens in the phone's browser on iPhone and Android from the link or QR code."],
    ["Does the birthday card really use the microphone?", "Yes. If they allow microphone access, blowing into the phone puts the candles out. If they don't, a tap does the same."],
    ["Can I change it after I pay?", "Yes. Sign in to My Account to edit the photos and words; the same link shows the new version."],
    ["Can I keep it private?", "Yes. You can set a password, and anyone opening the link must type it first."],
    ["Which scene card should I pick?", "Make a wish for a birthday, Love.exe for an anniversary, 37 missed calls to say sorry, Window seat for long distance, Be mine? for a proposal, and Love coupons or Reasons machine for any day."],
  ],
  more: more("/scene-card"),
  product: { "@type": "Product", "@id": "https://getkeepsake.in/scene-card#product", name: "GetKeepsake Scene Card", category: "Digital greeting card", description: "An interactive digital greeting card for couples. Seven scenes: anniversary (Love.exe), birthday (Make a wish), reasons I love you, apology (37 missed calls), long distance (Window seat), proposal (Be mine?) and love coupons. Personalised with names, photos, words and a letter; opens in a phone browser by link or QR code.", brand: { "@type": "Brand", name: "GetKeepsake" }, image: ["https://getkeepsake.in/assets/birthday/showcase-2.webp", "https://getkeepsake.in/assets/sorry/showcase-2.webp", "https://getkeepsake.in/assets/loveexe/showcase-2.webp"], offers: { "@type": "Offer", price: "149", priceCurrency: "INR", availability: "https://schema.org/InStock", url: "https://getkeepsake.in/scene-card", seller: { "@id": "https://getkeepsake.in/#org" } } },
});

// ---------- Gift ideas hub ----------
PAGES.push({
  file: "gift-ideas.html", path: "/gift-ideas", crumbName: "Gift ideas for your partner",
  title: "Gift Ideas for Your Girlfriend or Boyfriend in India — By Occasion, Budget and Time Left | GetKeepsake",
  desc: "Thoughtful gift ideas for your partner: for birthdays, anniversaries, saying sorry, long distance, proposals and Valentine's Week. Ideas that cost nothing, ideas under ₹200, and gifts you can send in 10 minutes.",
  kick: "for your person", h1: "Gift ideas for your partner, <em>sorted by moment.</em>",
  lead: "Whether you have a month or ten minutes, a budget or none, here is what to give the person you love — and when a digital gift is the right call.",
  cta: ["Make a digital gift", "/builder"], cta2: ["Jump to ideas", "#ideas"], art: ["loveexe", "coupons"],
  answerLabel: "The short answer",
  answer: ["The best gift for a girlfriend, boyfriend, wife or husband is one that shows you remember specific things about them: a place, a song, an inside joke, a promise. Price matters far less than detail.", "If you are short on time or living apart, a personalised digital gift works well because it can carry many of those details at once and reach them instantly. GetKeepsake makes three kinds: a memory card for {card}, an interactive scene card for {play} and a love-story website for {site}, all paid once and opened in any phone browser."],
  facts: ["Short on time: a digital gift is ready in about 10 minutes", "Small budget: a handwritten letter, a playlist or a {card} memory card", "Far apart: something they can open anywhere, like a website or a Window seat scene card", "Big milestone: a love-story website of your years together"],
  sections: [
    { type: "list", id: "ideas", itemList: true, eyebrow: "By occasion", h: "Gift ideas for <em>every moment</em>", items: [
      { h: "For their birthday", p: "Send something at exactly 12:00 midnight. A Make a wish scene card lets them blow out the candles through their phone, then opens your photos, wishes and a letter. Pair it with their favourite cake if you can.", link: ["Birthday gift ideas", "/gifts/birthday"] },
      { h: "For your anniversary", p: "Retell your story: the day you met, the trips, the small moments. A love-story website holds all of it with a live “together for” counter; Love.exe turns it into a little computer they explore.", link: ["Anniversary gift ideas", "/gifts/anniversary"] },
      { h: "To say sorry", p: "Apologise first in words, then make it easy for them to come back to you. The 37 missed calls scene card is a playful, honest way to do that.", link: ["Apology gift ideas", "/gifts/sorry"] },
      { h: "For a long-distance partner", p: "Send things that arrive instantly and can be opened again: “open when” letters, a shared playlist, or a Window seat scene card with a countdown to when you meet.", link: ["Long-distance gift ideas", "/gifts/long-distance"] },
      { h: "To propose", p: "Plan the place and the words first. If you want to ask on a video call or build up to the moment, the Be mine? arcade scene ends on your question.", link: ["Proposal gift ideas", "/gifts/proposal"] },
      { h: "For Valentine's Week", p: "Seven days, from Rose Day on 7 February to Valentine's Day on 14 February. Plan one small thing a day instead of one big thing.", link: ["Valentine's Week plan", "/gifts/valentines-week"] },
      { h: "For your wife or husband", p: "Married couples often have the most photos and the least time. A website of your years together or a coupon book of promises lands well.", link: ["Gifts for wife", "/gifts/wife"] },
      { h: "When you forgot", p: "It happens. Pick something you can make well in the time you have, rather than something generic delivered fast.", link: ["Last-minute gift ideas", "/gifts/last-minute"] },
    ] },
    { type: "ideas", eyebrow: "No budget", h: "Ideas that <em>cost nothing</em>", items: [
      { h: "A handwritten letter", p: "Write what you would not say out loud. Mention one specific day you think about often." },
      { h: "A playlist with notes", p: "Ten songs, each with one line about why it reminds you of them." },
      { h: "Recreate your first date", p: "Same place, same order, same seat if you can manage it." },
      { h: "A voice note for later", p: "Record a few minutes they can play on a bad day." },
      { h: "Cook their comfort food", p: "Their mother's recipe, or the street food from where they grew up." },
      { h: "A list of reasons", p: "Twenty-five reasons you love them, each one specific. Put them in a jar, or in a Reasons machine." },
    ] },
    { type: "list", eyebrow: "By budget", h: "Gifts <em>under ₹300</em>", items: [
      { h: "Memory card · {card}", p: "One card with your photos, a song, a video and a private note. Good for a sweet surprise.", link: ["See memory cards", "/memory-card"] },
      { h: "Scene card · {play}", p: "A small interactive scene for one occasion, then your photos, words and letter.", link: ["See scene cards", "/scene-card"] },
      { h: "Love-story website · {site}", p: "A full page about the two of you: timeline, galleries, your song, open-when letters and a together-for counter.", link: ["See websites", "/love-story-website"] },
    ], after: "Looking for more under ₹200? <a href=\"/gifts/under-200\">Romantic gifts under ₹200</a>" },
    { type: "scenes", eyebrow: "Digital gifts", h: "Scene cards for <em>each moment</em>", sub: "Each one is {play}, opens in any phone browser and ends with your photos and letter.", ids: ["birthday", "loveexe", "sorry", "missyou", "bemine", "coupons", "reasons"] },
    COMPARE,
  ],
  faq: [
    ["What is a good gift for my girlfriend?", "Something that shows you remember specific things about her: a letter about a day you both remember, a playlist, or a personalised digital gift with your photos and song. GetKeepsake memory cards start at {card}."],
    ["What can I gift my boyfriend that is not a wallet or a watch?", "Something about the two of you: a love-story website of your photos and inside jokes, a claw-machine coupon card with things you will do together, or a Be mine? arcade card."],
    ["What is a good gift if I have no time?", "A personalised digital gift. A GetKeepsake memory card, scene card or website takes about 10 minutes to make and you can send the link straight away."],
    ["What is a good gift for a long-distance relationship?", "Something they can open anywhere and come back to: open-when letters, a shared playlist, or a digital gift like the Window seat scene card, which ends with a countdown to when you meet."],
    ["Are digital gifts thoughtful?", "They can be, when they carry real detail: your photos, your words, your song. A digital gift card is impersonal; a page about the two of you is not."],
    ["How much do GetKeepsake gifts cost?", "A memory card is {card}, a scene card is {play} and a love-story website is {site}. Each is paid once, and designing and previewing are free."],
  ],
  more: more("/gift-ideas"),
});

// ---------- Last minute ----------
PAGES.push({
  file: "gifts/last-minute.html", path: "/gifts/last-minute", crumbName: "Last-minute gifts",
  title: "Last-Minute Gift for Girlfriend or Boyfriend — Ready in 10 Minutes, Sent Instantly | GetKeepsake",
  desc: "Forgot a birthday or anniversary? Make a personalised digital gift with your photos, song and letter in about 10 minutes and send the link instantly. From ₹99, no delivery wait, works at midnight.",
  kick: "when the clock is ticking", h1: "A last-minute gift that <em>doesn't look last-minute.</em>",
  lead: "No delivery slot, no shop to find open. Make something personal with your own photos and words in about 10 minutes and send it the second it's ready.",
  cta: ["Start now", "/builder"], cta2: ["Quick picks", "#picks"], art: ["birthday", "loveexe"],
  answer: ["The best last-minute gift is a personal one you can make and send immediately. A personalised digital gift, such as a GetKeepsake memory card ({card}), scene card ({play}) or love-story website ({site}), takes about 10 minutes, uses your own photos and words, and is shared as a link or QR code the moment you publish. Nothing has to be delivered, so it works at midnight too."],
  facts: ["About 10 minutes from start to link", "Send on WhatsApp, Instagram or as a printed QR code", "Opens in their phone browser, no app", "Fix a typo later; the same link updates"],
  sections: [
    { type: "list", id: "picks", eyebrow: "Quick picks", h: "What to make <em>with the time you have</em>", items: [
      { h: "10 minutes: a memory card", p: "Three to five photos, one song, a short note. {card}.", link: ["Start a memory card", "/studio"] },
      { h: "15 minutes: a scene card", p: "Pick the scene for the occasion, fill in the steps and your letter. {play}.", link: ["See scene cards", "/scene-card"] },
      { h: "30 minutes: a love-story website", p: "If you have a little more time and a lot of photos, tell the whole story. {site}.", link: ["See website designs", "/love-story-website"] },
    ] },
    { type: "scenes", eyebrow: "By occasion", h: "The right scene, <em>fast</em>", ids: ["birthday", "loveexe", "sorry", "coupons"] },
    { type: "ideas", eyebrow: "Make it land", h: "Tips for a <em>late</em> gift", items: [
      { h: "Don't pretend", p: "A line like “I wanted to make you something, not just buy something” is honest and kind." },
      { h: "Use specific photos", p: "Pick photos only the two of you would understand. That's what makes it feel planned." },
      { h: "Time the send", p: "At 12:00 for a birthday, or right before you see them." },
      { h: "Add a small real thing", p: "Print the QR code and tuck it into flowers, a cake box or a chocolate wrapper." },
    ] },
  ],
  faq: [
    ["What can I gift at the last minute online?", "A personalised digital gift. GetKeepsake memory cards, scene cards and love-story websites take about 10 minutes and are sent as a link."],
    ["Can I send it at midnight?", "Yes. Once you publish, the link works straight away, at any hour."],
    ["How fast can I make one?", "Most people finish a memory card or scene card in about 10 minutes, depending on how many photos and words they add."],
    ["Is there a delivery charge?", "No. These are digital gifts shared by link or QR code, so there is nothing to deliver."],
    ["Can I fix a mistake after sending?", "Yes. Edit it from My Account and the same link shows the corrected version."],
  ],
  more: more("/gifts/last-minute"),
});

// ---------- Sorry ----------
PAGES.push({
  file: "gifts/sorry.html", path: "/gifts/sorry", crumbName: "Gifts to say sorry",
  title: "Sorry Gift for Girlfriend or Boyfriend — A Cute Way to Apologise | GetKeepsake",
  desc: "Want a cute way to say sorry? The 37 missed calls scene card: an old flip phone full of missed calls from you, then your apology, your promises and “Forgive me?”. ₹149, sent as a link.",
  kick: "when you messed up", h1: "A sorry they'll <em>actually pick up.</em>",
  lead: "An apology still has to be real. This just makes it easier for them to answer: a flip phone full of missed calls from you, and when they pick up, everything you want to say.",
  cta: ["Make the sorry card", "/builder?tpl=sorry"], cta2: ["Try the demo", "/templates/sorry"], art: ["sorry", "reasons"],
  answer: ["A good apology gift supports a sincere apology; it doesn't replace one. Say sorry clearly, name what you did, and say what you will do differently. Then a small, personal gesture helps them come back to you.", "GetKeepsake's 37 missed calls scene card ({play}) is made for that moment: a flip phone keeps ringing with missed calls from you, and when they answer they read your apology, a checklist of promises and the question “Forgive me?”."],
  facts: ["Your own words, photos and promises", "A playful ending that lightens the mood", "Sent as a link, opens in any phone browser", "{play} once"],
  sections: [
    { type: "scenes", eyebrow: "Made for apologies", h: "Pick <em>your</em> way to say it", ids: [["sorry", "Sorry"], ["reasons", "Reasons"], ["coupons", "Make it up"]] },
    { type: "list", eyebrow: "How to apologise", h: "Before you <em>send anything</em>", items: [
      { h: "Name what you did", p: "“I'm sorry I cancelled on your birthday dinner” works better than “sorry for everything”." },
      { h: "Don't explain it away", p: "Reasons can come later, if they ask. The first message is about how they felt." },
      { h: "Say what changes", p: "One or two promises you will actually keep. The sorry card has a checklist for them." },
      { h: "Give them time", p: "Send it, then wait. Don't follow up with ten more messages." },
    ] },
    { type: "ideas", eyebrow: "Other ideas", h: "More ways to <em>make up</em>", items: [
      { h: "Love coupons", p: "Promise specific things — a weekend trip, a home-cooked dinner — as coupons they win from a claw machine." },
      { h: "A reasons jar", p: "Remind them why you're worth forgiving, gently, with the Reasons machine." },
      { h: "Their favourite food", p: "Deliver it with a printed QR code to your sorry card on the box." },
      { h: "A letter", p: "Long, honest and handwritten if you can be there in person." },
    ] },
  ],
  faq: [
    ["What is a cute way to say sorry to my girlfriend?", "Apologise sincerely in words, then send something light: the 37 missed calls scene card shows a flip phone full of missed calls from you, then your apology and “Forgive me?”."],
    ["What gift should I give my boyfriend to say sorry?", "Something about the two of you rather than something expensive: an apology scene card, love coupons for plans you will keep, or his favourite food."],
    ["Can I write my own apology in it?", "Yes. Every word in the sorry card is yours: the apology, the promises and the final question."],
    ["How much does the sorry card cost?", "{play} one time. You can design and preview it for free."],
  ],
  more: more("/gifts/sorry"),
});

// ---------- Proposal ----------
PAGES.push({
  file: "gifts/proposal.html", path: "/gifts/proposal", crumbName: "Proposal ideas",
  title: "Unique Proposal Idea — Propose With an Arcade Game of Your Memories | GetKeepsake",
  desc: "A unique way to propose or ask “Will you be mine?”: an arcade game of your memories that ends with your question, where the No button runs away. Opens a ring box if you ask them to marry you. ₹149.",
  kick: "for the big question", h1: "Ask the question <em>in a game they'll never forget.</em>",
  lead: "Insert a coin, Player 2 joins, and your memories play out level by level. The last screen asks your question. The No button runs away.",
  cta: ["Make the proposal card", "/builder?tpl=bemine"], cta2: ["Try the demo", "/templates/bemine"], art: ["bemine", "reasons"],
  answer: ["For a proposal that feels personal, build up to the question with memories only the two of you share. GetKeepsake's Be mine? scene card ({play}) does that as an arcade game: your memories appear as levels, the final screen asks your question, and the No button runs away. If your question mentions marriage, a ring box opens on screen.", "It works for Propose Day, for asking someone out, or as the build-up to a proposal in person."],
  facts: ["Your question, in your words", "Levels made from your photos and memories", "Fireworks when they say yes", "{play} once, opens in any phone browser"],
  sections: [
    { type: "scenes", eyebrow: "For the question", h: "Two ways <em>to ask</em>", ids: [["bemine", "Proposal"], ["reasons", "Ask out"]] },
    { type: "list", eyebrow: "Plan it", h: "How to <em>use it</em>", items: [
      { h: "On a video call", p: "Send the link while you're talking and watch them play it." },
      { h: "Before you ask in person", p: "Send it in the morning; ask them for real that evening." },
      { h: "On Propose Day", p: "Propose Day is 8 February. Send the card that morning.", link: ["Valentine's Week plan", "/gifts/valentines-week"] },
      { h: "Printed on a card", p: "Print the QR code inside a card or tie it to a bouquet." },
    ] },
  ],
  faq: [
    ["What is a unique way to propose?", "Build up to the question with your own memories. The Be mine? scene card turns them into arcade levels and ends on your question."],
    ["Does it work for a marriage proposal?", "Yes. If your question mentions marriage, a ring box opens on screen when they reach it."],
    ["Can they say no?", "They can try, but the No button runs away. It's playful, so use it when you are fairly sure of the answer."],
    ["When is Propose Day?", "Propose Day is 8 February, the second day of Valentine's Week. In 2027 it falls on a Monday."],
  ],
  more: more("/gifts/proposal"),
});

// ---------- Valentine's Week ----------
PAGES.push({
  file: "gifts/valentines-week.html", path: "/gifts/valentines-week", crumbName: "Valentine's Week 2027",
  title: "Valentine's Week 2027 List: Dates and a Gift Idea for Each Day (7–14 Feb) | GetKeepsake",
  desc: "Valentine's Week 2027 dates: Rose Day 7 Feb, Propose Day 8 Feb, Chocolate Day 9 Feb, Teddy Day 10 Feb, Promise Day 11 Feb, Hug Day 12 Feb, Kiss Day 13 Feb, Valentine's Day 14 Feb — with a gift idea for each day.",
  kick: "7 to 14 February", h1: "Valentine's Week 2027, <em>one small thing a day.</em>",
  lead: "Eight days from Rose Day to Valentine's Day. Here are the dates, and a simple idea for each one.",
  cta: ["Plan your week", "/builder?tpl=bemine"], cta2: ["See the dates", "#dates"], art: ["bemine", "coupons"],
  answerLabel: "Valentine's Week 2027 dates",
  answer: ["Valentine's Week 2027 runs from Sunday 7 February to Sunday 14 February: Rose Day (7 Feb), Propose Day (8 Feb), Chocolate Day (9 Feb), Teddy Day (10 Feb), Promise Day (11 Feb), Hug Day (12 Feb), Kiss Day (13 Feb) and Valentine's Day (14 Feb)."],
  sections: [
    { type: "table", id: "dates", eyebrow: "The calendar", h: "Dates and <em>a gift for each day</em>", cols: ["Day", "Date", "Idea"], rows: [
      ["Rose Day", "Sun 7 Feb 2027", "A single rose with a printed QR code to a memory card ({card})"],
      ["Propose Day", "Mon 8 Feb 2027", "Ask with the <a href=\"/gifts/proposal\">Be mine? arcade card</a> ({play})"],
      ["Chocolate Day", "Tue 9 Feb 2027", "Their favourite chocolate, with a QR sticker on the wrapper"],
      ["Teddy Day", "Wed 10 Feb 2027", "A teddy holding a printed card with your QR code"],
      ["Promise Day", "Thu 11 Feb 2027", "<a href=\"/builder?tpl=coupons\">Love coupons</a>: promises they win from a claw machine ({play})"],
      ["Hug Day", "Fri 12 Feb 2027", "A voice note, or the <a href=\"/gifts/long-distance\">Window seat card</a> if you're apart"],
      ["Kiss Day", "Sat 13 Feb 2027", "The <a href=\"/builder?tpl=reasons\">Reasons machine</a>: reasons you love them, one capsule at a time"],
      ["Valentine's Day", "Sun 14 Feb 2027", "A <a href=\"/love-story-website\">love-story website</a> of your whole story ({site})"],
    ] },
    { type: "scenes", eyebrow: "For the week", h: "Scene cards <em>for Valentine's Week</em>", ids: [["bemine", "Propose Day"], ["coupons", "Promise Day"], ["reasons", "Any day"], ["missyou", "Apart"]] },
    { type: "ideas", eyebrow: "Plan ahead", h: "Make it <em>easy on yourself</em>", items: [
      { h: "Make everything on one evening", p: "Design your cards in advance and send one each morning." },
      { h: "Keep it small daily", p: "Seven small things land better than one expensive thing." },
      { h: "Save the big one for the 14th", p: "A website of your story is a good finale." },
      { h: "If you're apart", p: "Everything here can be sent as a link, so distance doesn't matter." },
    ] },
  ],
  faq: [
    ["When does Valentine's Week 2027 start?", "On Sunday 7 February 2027 with Rose Day, and it ends on Sunday 14 February 2027 with Valentine's Day."],
    ["What is the Valentine's Week list?", "Rose Day (7 Feb), Propose Day (8 Feb), Chocolate Day (9 Feb), Teddy Day (10 Feb), Promise Day (11 Feb), Hug Day (12 Feb), Kiss Day (13 Feb) and Valentine's Day (14 Feb)."],
    ["What should I gift on Propose Day?", "Something that leads up to your question. The Be mine? scene card is an arcade game of your memories that ends with it."],
    ["What should I gift on Promise Day?", "Promises they can hold you to: love coupons, such as a long drive or a home-cooked dinner, redeemable on WhatsApp."],
    ["Can I send these if we live in different cities?", "Yes. Every GetKeepsake gift is sent as a link and opens in any phone browser."],
  ],
  more: more("/gifts/valentines-week"),
});

// ---------- Under 200 ----------
PAGES.push({
  file: "gifts/under-200.html", path: "/gifts/under-200", crumbName: "Gifts under ₹200",
  title: "Romantic Gifts Under ₹200 for Girlfriend or Boyfriend (That Don't Feel Cheap) | GetKeepsake",
  desc: "Romantic gift ideas under ₹200: a ₹99 personalised memory card, a ₹149 interactive scene card, plus free ideas like a playlist, a letter or a recreated first date. Personal beats pricey.",
  kick: "small budget, big heart", h1: "Romantic gifts <em>under ₹200.</em>",
  lead: "A small budget isn't the problem; a generic gift is. These cost little and say a lot.",
  cta: ["Make a ₹99 card", "/studio"], cta2: ["See ideas", "#ideas"], art: ["reasons", "coupons"],
  answer: ["Under ₹200, the most romantic gifts are personal ones: a GetKeepsake memory card with your photos, song and note ({card}), an interactive scene card for an occasion ({play}), or something free like a handwritten letter, a playlist with notes or a recreated first date."],
  facts: ["Memory card: {card} one time", "Scene card: {play} one time", "No delivery charges; sent as a link", "Free ideas below"],
  sections: [
    { type: "list", id: "ideas", itemList: true, eyebrow: "Under ₹200", h: "Ideas that <em>feel bigger than they cost</em>", items: [
      { h: "A personalised memory card ({card})", p: "Your photos, a song, a video and a private note on one interactive card.", link: ["Start a memory card", "/studio"] },
      { h: "A scene card ({play})", p: "Blow out candles, open a reasons machine, win love coupons. Pick one for the occasion.", link: ["See scene cards", "/scene-card"] },
      { h: "A playlist with notes (free)", p: "Ten songs with one line each about why it's theirs." },
      { h: "A handwritten letter (free)", p: "Write about one specific day. Hide it somewhere they'll find it." },
      { h: "Recreate your first date (low cost)", p: "Same café, same order. Bring a photo from that day." },
      { h: "Their favourite snack, with a QR (low cost)", p: "Print the QR code to your card and stick it on the packet." },
    ] },
    { type: "scenes", eyebrow: "{play} each", h: "Scene cards <em>under ₹200</em>", ids: ["birthday", "reasons", "coupons", "sorry", "missyou", "bemine", "loveexe"] },
  ],
  faq: [
    ["What can I gift my girlfriend under ₹200?", "A personalised memory card ({card}) or scene card ({play}) with your photos and words, or a free gift like a handwritten letter or playlist."],
    ["What can I gift my boyfriend under ₹200?", "A scene card like Love coupons or Be mine?, a memory card with your photos, or his favourite snack with a QR code to your message."],
    ["Are there any extra charges?", "No. The price is one time, and digital gifts have no delivery fee."],
  ],
  more: more("/gifts/under-200"),
});

// ---------- Wife ----------
PAGES.push({
  file: "gifts/wife.html", path: "/gifts/wife", crumbName: "Gifts for wife",
  title: "Romantic Gift for Wife — A Website of Your Years Together | GetKeepsake",
  desc: "A romantic, personal gift for your wife: a website of your years together with your wedding date, photos, your song and a letter, or an interactive anniversary card. From ₹99, ready the same day.",
  kick: "for your wife", h1: "A gift for your wife, <em>about your life together.</em>",
  lead: "The wedding, the first home, the trips, the ordinary Tuesdays. Put the years on one page and let her scroll through them.",
  cta: ["Make it now", "/builder"], cta2: ["See ideas", "#ideas"], art: ["loveexe", "coupons"],
  answer: ["The most romantic gifts for a wife are usually about your shared life rather than things. A GetKeepsake love-story website ({site}) holds your wedding date, photos from every year, your song and a letter. For a smaller gesture, the Love.exe anniversary scene card or Love coupons ({play}) work well."],
  facts: ["Your wedding date on a calendar with a heart round it", "A live counter of days together", "Your photos, song and letter", "Paid once; edit any time"],
  sections: [
    { type: "ideas", id: "ideas", eyebrow: "Ideas", h: "Ways husbands <em>use it</em>", items: [
      { h: "Wedding anniversary", p: "The Red Letter design marks your wedding date and holds your memories as ticket stubs and polaroids." },
      { h: "Her birthday", p: "Make a wish: she blows out the candles on her phone, then opens your photos and letter." },
      { h: "A thank-you", p: "Love coupons for the things you'll take off her plate: a weekend off, breakfast in bed." },
      { h: "After a hard year", p: "A Reasons machine full of the reasons you're grateful for her." },
    ] },
    { type: "scenes", eyebrow: "Scene cards", h: "Small gifts, <em>big feelings</em>", ids: [["loveexe", "Anniversary"], ["birthday", "Birthday"], ["coupons", "Thank you"], ["reasons", "Any day"]] },
    COMPARE,
  ],
  faq: [
    ["What is a romantic gift for my wife?", "A gift about your life together: a website of your years with your wedding date, photos, song and letter, or an anniversary scene card."],
    ["What can I gift my wife on our anniversary?", "A love-story website ({site}) with your timeline, or the Love.exe scene card ({play})."],
    ["Can I add many photos?", "Yes. The website designs hold photos for many moments, galleries and film strips."],
  ],
  more: more("/gifts/wife"),
});

// ---------- Husband ----------
PAGES.push({
  file: "gifts/husband.html", path: "/gifts/husband", crumbName: "Gifts for husband",
  title: "Unique Gift for Husband — Personal, Playful and Ready Today | GetKeepsake",
  desc: "A unique gift for your husband that isn't a wallet or a watch: an arcade game of your memories, love coupons from a claw machine, or a website of your years together. From ₹99.",
  kick: "for your husband", h1: "A gift for your husband <em>that isn't a wallet.</em>",
  lead: "Men are famously hard to shop for. So skip the shop: give him your story, a game to play and promises to cash in.",
  cta: ["Make it now", "/builder?tpl=coupons"], cta2: ["See ideas", "#ideas"], art: ["coupons", "bemine"],
  answer: ["For a husband who has everything, give something only you can make: GetKeepsake's Love coupons scene card ({play}) lets him win coupons you wrote from a claw machine; Be mine? turns your memories into an arcade game; a love-story website ({site}) holds your years together."],
  facts: ["Playful scenes he actually interacts with", "Coupons he redeems on WhatsApp", "Your photos and letter at the end", "Paid once"],
  sections: [
    { type: "scenes", id: "ideas", eyebrow: "Scene cards", h: "Gifts he'll <em>play with</em>", ids: [["coupons", "Any day"], ["bemine", "Romantic"], ["loveexe", "Anniversary"], ["birthday", "Birthday"]] },
    { type: "ideas", eyebrow: "Ideas", h: "Ways wives <em>use it</em>", items: [
      { h: "His birthday", p: "Make a wish at midnight, then a real cake in the morning." },
      { h: "Your anniversary", p: "A website of your wedding, your home and your trips." },
      { h: "Just because", p: "Love coupons for his favourite things: a match night, a lazy Sunday." },
      { h: "When you're apart", p: "The Window seat card with a countdown to when he's home." },
    ] },
    COMPARE,
  ],
  faq: [
    ["What is a unique gift for my husband?", "Something personal he can interact with: love coupons from a claw machine, an arcade game of your memories or a website of your years together."],
    ["How does he redeem a love coupon?", "Each coupon has a button that opens WhatsApp with a message to you."],
    ["How much does it cost?", "Scene cards are {play} and love-story websites {site}, paid once."],
  ],
  more: more("/gifts/husband"),
});

// ---------- Hinglish ----------
PAGES.push({
  file: "hi/girlfriend-ko-kya-gift-de.html", path: "/hi/girlfriend-ko-kya-gift-de", lang: "hi-Latn", crumbName: "Girlfriend ko kya gift de",
  title: "Girlfriend Ko Kya Gift De? Birthday, Anniversary aur Sorry ke liye Ideas | GetKeepsake",
  desc: "Girlfriend ko kya gift de? Birthday, anniversary, sorry ya long distance ke liye personal gift ideas — ₹99 ka memory card, ₹149 ka scene card aur free ideas bhi.",
  kick: "uske liye kuch khaas", h1: "Girlfriend ko kya gift de? <em>Kuch aisa jo sirf tum de sako.</em>",
  lead: "Mehenga gift zaroori nahi. Zaroori hai ki usme tumhari kahani ho — tumhari photos, tumhara gaana, tumhare words.",
  cta: ["Gift banao", "/builder"], cta2: ["Ideas dekho", "#ideas"], art: ["birthday", "reasons"],
  answerLabel: "Seedha jawab",
  answer: ["Girlfriend ke liye sabse accha gift woh hai jo dikhaye ki tum use kitna jaante ho: ek letter kisi khaas din ke baare mein, ek playlist, ya tumhari photos aur gaane wala personalised digital gift.", "GetKeepsake pe memory card {card} ka hai, interactive scene card {play} ka aur love-story website {site} ki — ek baar payment, aur woh link se kisi bhi phone browser mein khul jaata hai, koi app nahi chahiye."],
  facts: ["Birthday: Make a wish card — woh phone mein phoonk maar ke candles bujhayegi", "Sorry: 37 missed calls card", "Long distance: Window seat card", "Free: letter, playlist, pehli date dobara"],
  sections: [
    { type: "list", id: "ideas", itemList: true, eyebrow: "Occasion ke hisaab se", h: "Har moment ke liye <em>ek idea</em>", items: [
      { h: "Uske birthday pe", p: "Raat 12 baje Make a wish scene card bhejo. Woh phone mein phoonk maregi aur candles sach mein bujh jaayengi, phir tumhari photos aur letter khulega.", link: ["Birthday ideas", "/gifts/birthday"] },
      { h: "Anniversary pe", p: "Tumhari poori kahani ek page pe: pehli mulaqat, trips, chhote moments. Love-story website ya Love.exe card.", link: ["Anniversary ideas", "/gifts/anniversary"] },
      { h: "Sorry bolne ke liye", p: "Pehle dil se sorry bolo. Phir 37 missed calls card bhejo — phone uthate hi tumhara sorry, promises aur “Forgive me?”.", link: ["Sorry gift ideas", "/gifts/sorry"] },
      { h: "Long distance mein", p: "Window seat card: woh plane ki khidki kholegi, tumhari jagahon ke upar se udegi, aur end mein milne tak ka countdown.", link: ["Long distance ideas", "/gifts/long-distance"] },
      { h: "Propose karne ke liye", p: "Be mine? arcade card: tumhari yaadein levels ban jaati hain aur aakhri screen pe tumhara sawaal. No button bhaag jaata hai.", link: ["Proposal ideas", "/gifts/proposal"] },
      { h: "Budget kam hai?", p: "Handwritten letter, notes ke saath playlist, ya {card} ka memory card.", link: ["₹200 se kam ke gifts", "/gifts/under-200"] },
    ] },
    { type: "scenes", eyebrow: "{play} ke scene cards", h: "Ek gift jisse woh <em>khel sake</em>", ids: ["birthday", "sorry", "missyou", "bemine", "coupons", "reasons", "loveexe"] },
  ],
  faq: [
    ["Girlfriend ko birthday pe kya gift de?", "Raat 12 baje ek personal digital gift, jaise Make a wish scene card ({play}), aur subah uska favourite cake."],
    ["Girlfriend ko sorry kaise bole?", "Saaf words mein sorry bolo, kya galat hua woh maano, aur kya badlega woh batao. Phir 37 missed calls card jaisa halka sa gesture."],
    ["Kam budget mein girlfriend ko kya de?", "{card} ka memory card, ya free mein letter aur playlist."],
    ["Kya isko kholne ke liye app chahiye?", "Nahi. Link ya QR code se phone browser mein khul jaata hai."],
  ],
  more: [["Boyfriend ko kya gift de", "/hi/boyfriend-ko-kya-gift-de"], ["All gift ideas", "/gift-ideas"], ["Scene cards", "/scene-card"], ["Gift for her", "/gifts/girlfriend"], ["Last-minute gifts", "/gifts/last-minute"]],
});

PAGES.push({
  file: "hi/boyfriend-ko-kya-gift-de.html", path: "/hi/boyfriend-ko-kya-gift-de", lang: "hi-Latn", crumbName: "Boyfriend ko kya gift de",
  title: "Boyfriend Ko Kya Gift De? Wallet aur Watch se Hatke Ideas | GetKeepsake",
  desc: "Boyfriend ko kya gift de jo wallet ya watch na ho? Love coupons claw machine, arcade game wala proposal card, ya tumhari kahani ki website. ₹99 se shuru.",
  kick: "uske liye kuch hatke", h1: "Boyfriend ko kya gift de? <em>Wallet ke alawa kuch.</em>",
  lead: "Ladkon ke liye gift dhoondhna mushkil hai. Toh dukaan chhodo — usse tumhari kahani do, ek game do aur kuch promises.",
  cta: ["Gift banao", "/builder?tpl=coupons"], cta2: ["Ideas dekho", "#ideas"], art: ["coupons", "bemine"],
  answerLabel: "Seedha jawab",
  answer: ["Boyfriend ke liye sabse yaadgaar gift woh hai jo sirf tum bana sakti ho. GetKeepsake ke Love coupons scene card ({play}) mein woh claw machine se tumhare likhe coupons jeetega — jaise long drive ya movie night — aur WhatsApp pe redeem karega. Be mine? card tumhari yaadon ko arcade game bana deta hai."],
  facts: ["Love coupons: claw machine se coupons", "Be mine?: arcade game wala card", "Birthday: Make a wish", "Website: {site}, poori kahani"],
  sections: [
    { type: "scenes", id: "ideas", eyebrow: "{play} ke scene cards", h: "Gifts jinse woh <em>khelega</em>", ids: ["coupons", "bemine", "birthday", "loveexe", "missyou", "sorry", "reasons"] },
    { type: "ideas", eyebrow: "Aur ideas", h: "Kab kya <em>bhejein</em>", items: [
      { h: "Uske birthday pe", p: "Raat 12 baje Make a wish card, subah cake." },
      { h: "Anniversary pe", p: "Love.exe: ek chhota computer jo tumhari kahani mein boot hota hai." },
      { h: "Jab door ho", p: "Window seat card, milne tak ka countdown ke saath." },
      { h: "Bina budget ke", p: "Ek letter, ek playlist, ya uska favourite khana khud bana ke." },
    ] },
  ],
  faq: [
    ["Boyfriend ko birthday pe kya gift de?", "Raat 12 baje Make a wish scene card, ya Love coupons jinme tum uske favourite plans likh sakti ho."],
    ["Boyfriend ke liye unique gift kya hai?", "Kuch personal jisse woh khel sake: Love coupons claw machine, Be mine? arcade card ya tumhari kahani ki website."],
    ["Kitne ka hai?", "Scene card {play}, memory card {card} aur website {site}, ek baar payment."],
  ],
  more: [["Girlfriend ko kya gift de", "/hi/girlfriend-ko-kya-gift-de"], ["All gift ideas", "/gift-ideas"], ["Scene cards", "/scene-card"], ["Gift for him", "/gifts/boyfriend"], ["Last-minute gifts", "/gifts/last-minute"]],
});

// ---------- About ----------
PAGES.push({
  file: "about.html", path: "/about", crumbName: "About GetKeepsake",
  title: "About GetKeepsake — Personalised Digital Gifts for Couples, Made in Jaipur",
  desc: "GetKeepsake makes personalised digital gifts for couples in India: ₹99 memory cards, ₹149 interactive scene cards and ₹299 love-story websites, opened by link or QR code. Made in Jaipur, Rajasthan.",
  kick: "who we are", h1: "About <em>GetKeepsake</em>",
  lead: "We make small digital gifts that carry big feelings: your photos, your song and your words, turned into something they open on their phone and keep.",
  cta: ["Make a gift", "/builder"], cta2: ["See gift ideas", "/gift-ideas"], art: ["loveexe", "missyou"],
  answerLabel: "GetKeepsake in one paragraph",
  answer: ["GetKeepsake (getkeepsake.in) is an Indian brand that makes personalised digital gifts for couples. Customers design a memory card ({card}), an interactive scene card ({play}) or a love-story website ({site}) with their own photos, music and words, preview it free, pay once, and share it by link, QR code or NFC tag. It opens in any phone browser with no app. GetKeepsake is run by Aravaliroots from Jaipur, Rajasthan."],
  facts: ["Brand: GetKeepsake · website: getkeepsake.in", "Based in: Jaipur, Rajasthan, India", "Run by: Aravaliroots", "Contact: WhatsApp +91 83027 91217", "Instagram: @getkeepsake.in"],
  sections: [
    { type: "list", eyebrow: "What we make", h: "Three kinds of <em>gift</em>", items: [
      { h: "Memory card · {card}", p: "One interactive card with your photos, a song, a video and a private note. 18 designs.", link: ["Memory cards", "/memory-card"] },
      { h: "Scene card · {play}", p: "A small interactive scene for one occasion — blow out the birthday candles, answer 37 missed calls, win love coupons from a claw machine — that ends with your photos and letter. 7 scenes.", link: ["Scene cards", "/scene-card"] },
      { h: "Love-story website · {site}", p: "A full page about your relationship: timeline, galleries, your song, open-when letters and a together-for counter. 4 designs.", link: ["Love-story websites", "/love-story-website"] },
    ] },
    { type: "prose", eyebrow: "Good to know", h: "Not the same as <em>other “Keepsake” apps</em>", paras: [
      "Several unrelated products use the word “keepsake”. GetKeepsake at getkeepsake.in is not connected to My Keepsake, Qeepsake or any other “Keepsake” app or website.",
      "GetKeepsake also runs a separate product for local shops, GetKeepsake for Business, at the getkeepsake.in home page. The digital gifts on this page are for couples and are a different product.",
    ] },
  ],
  faq: [
    ["What is GetKeepsake?", "An Indian brand that makes personalised digital gifts for couples: memory cards ({card}), interactive scene cards ({play}) and love-story websites ({site}), shared by link or QR code."],
    ["Where is GetKeepsake based?", "In Jaipur, Rajasthan, India. It is run by Aravaliroots."],
    ["Is GetKeepsake the same as My Keepsake or Qeepsake?", "No. GetKeepsake (getkeepsake.in) is a separate Indian brand and is not connected to them."],
    ["How do I contact GetKeepsake?", "WhatsApp or call +91 83027 91217, or use the contact page."],
  ],
  more: [["All gift ideas", "/gift-ideas"], ["Scene cards", "/scene-card"], ["Compare love-website makers", "/love-website-makers"], ["Contact", "/contact"]],
  product: { "@type": "Organization", "@id": "https://getkeepsake.in/#org", name: "GetKeepsake", alternateName: ["getkeepsake.in", "GetKeepsake Digital Gifts"], url: "https://getkeepsake.in/", logo: "https://getkeepsake.in/assets/brand/icon-512.png", description: "GetKeepsake makes personalised digital gifts for couples in India — memory cards, interactive scene cards and love-story websites — and separate digital tools for local businesses.", disambiguatingDescription: "Indian digital gifting brand at getkeepsake.in, based in Jaipur; not related to My Keepsake or Qeepsake.", legalName: "Aravaliroots", address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" }, areaServed: "IN", sameAs: ["https://www.instagram.com/getkeepsake.in/", "https://www.instagram.com/getkeepsake.business/"], contactPoint: { "@type": "ContactPoint", telephone: "+91-83027-91217", contactType: "customer support", areaServed: "IN", availableLanguage: ["en", "hi"] } },
});

// ---------- Comparison ----------
PAGES.push({
  file: "love-website-makers.html", path: "/love-website-makers", crumbName: "Love-story website makers in India",
  title: "Love-Story Website Makers in India Compared — Prices and Features (2026) | GetKeepsake",
  desc: "How to choose a personalised love-story website or digital card maker in India, with prices and features of GetKeepsake, Lovlio, GiftPage and InstaMemory as listed on their own sites in December 2026.",
  kick: "an honest comparison", h1: "Love-story website makers in India, <em>compared.</em>",
  lead: "Several Indian sites now turn your photos and words into a gift link. Here is what to check before you pay, and how the main options differ, written by GetKeepsake and checked against each site.",
  cta: ["Try GetKeepsake free", "/builder"], cta2: ["See the table", "#compare"], art: ["loveexe", "reasons"],
  answerLabel: "The short answer",
  answer: ["For a personalised love-story website or digital card in India, the main options include GetKeepsake, Lovlio, GiftPage and InstaMemory. All let you add your own photos and words and share a link that opens in a phone browser. They differ in price model, what is interactive, and how long the link lasts.", "Pick by what matters most: the lowest starting price (InstaMemory from ₹59 on its site), a free starter link (Lovlio and GiftPage offer one), or interactive occasion scenes plus a full website (GetKeepsake: {play} scene cards, {site} websites, {card} memory cards)."],
  facts: ["Prices below are as shown on each company's own home page on 6 December 2026", "Check each site for current prices before buying", "This page is written by GetKeepsake; we have tried to describe others fairly"],
  sections: [
    { type: "list", eyebrow: "Before you pay", h: "Six things to <em>check</em>", items: [
      { h: "Can you preview everything free?", p: "Build the whole thing and walk through it as they will before paying." },
      { h: "How long does the link last?", p: "Some links expire after days or months; some last. Check before an anniversary gift." },
      { h: "Can you edit after paying?", p: "Typos happen. Make sure you can fix them without paying again." },
      { h: "Can you lock it?", p: "A password or passkey keeps personal photos private." },
      { h: "Does it open in WhatsApp's browser?", p: "Most people will tap the link inside WhatsApp, often on a mid-range Android phone." },
      { h: "Is it one payment or credits?", p: "Some sites charge once per gift, some sell credits. Compare the total for what you need." },
    ] },
    { type: "table", id: "compare", eyebrow: "Side by side", h: "The main options <em>at a glance</em>", cols: ["", "GetKeepsake", "Lovlio", "GiftPage", "InstaMemory"],
      rows: [
        ["Starting price (as listed)", "{card} memory card · {play} scene card · {site} website", "₹0 free Valentine link; birthday and anniversary ₹199; up to ₹499", "First gift free on signup; more “hearts” from ₹99", "Gift website from ₹59; QR photo-wall experience from ₹149"],
        ["What you make", "Memory cards, interactive scene cards and full love-story websites", "Occasion websites built in scenes (Valentine, birthday, anniversary, wedding)", "Interactive gift pages from many themed templates", "Gift websites with photos, love letter and music in 6 styles"],
        ["Stand-out feature", "7 playable scenes: blow out candles, 37 missed calls, claw-machine love coupons, arcade proposal", "Seven-day Valentine Week unlock; birthday candles blown out with the phone", "Passkey-locked pages; custom gift links", "Live QR photo wall for events"],
        ["Free preview before paying", "Yes", "Yes, per its site", "Starts with a free gift", "Check its site"],
        ["Payment", "One time per gift", "One time per gift", "Hearts (credits)", "One time"],
        ["Website", "<a href=\"/gifts\">getkeepsake.in</a>", "<a href=\"https://www.lovlio.in/\" rel=\"nofollow noopener\" target=\"_blank\">lovlio.in</a>", "<a href=\"https://giftpage.in/\" rel=\"nofollow noopener\" target=\"_blank\">giftpage.in</a>", "<a href=\"https://www.instamemory.in/\" rel=\"nofollow noopener\" target=\"_blank\">instamemory.in</a>"],
      ], after: "Other makers people mention include WishCupid, Cutiepage and PageOfHeart; we have not listed their details because we could not check them on their own sites for this page." },
    { type: "ideas", eyebrow: "Which to pick", h: "Choose by <em>what you need</em>", items: [
      { h: "Cheapest possible", p: "InstaMemory lists gift websites from ₹59, and Lovlio and GiftPage each offer a free starting gift." },
      { h: "A gift they play with", p: "GetKeepsake scene cards ({play}) are built around one interaction per occasion: <a href=\"/gifts/digital-birthday-card\">blowing out candles</a>, <a href=\"/gifts/sorry\">answering missed calls</a> or <a href=\"/gifts/proposal\">an arcade proposal</a>." },
      { h: "A full website of your story", p: "GetKeepsake's love-story websites ({site}) hold a timeline, galleries, your song, open-when letters and a together-for counter." },
      { h: "Valentine's Week every day", p: "Lovlio sells a seven-day unlock for the week; GetKeepsake has a <a href=\"/gifts/valentines-week\">day-by-day plan</a> using scene cards." },
    ] },
  ],
  faq: [
    ["What is the best website to make a love-story website in India?", "It depends on what you want. InstaMemory lists the lowest starting price, Lovlio and GiftPage offer a free first gift, and GetKeepsake offers interactive scene cards ({play}) and full love-story websites ({site}). All open in a phone browser by link."],
    ["Are these gifts private?", "Most offer a password or passkey. On GetKeepsake you can set a password that must be typed before the gift opens."],
    ["Can I edit after paying?", "On GetKeepsake, yes: sign in to My Account and the same link shows the new version. Check each other site's policy."],
    ["Who wrote this comparison?", "GetKeepsake. Prices and features for other sites were taken from their own home pages on 6 December 2026."],
  ],
  more: [["Scene cards", "/scene-card"], ["Love-story websites", "/love-story-website"], ["Memory cards", "/memory-card"], ["All gift ideas", "/gift-ideas"], ["About GetKeepsake", "/about"]],
});

// ---------- Birthday blow-candles card ----------
PAGES.push({
  file: "gifts/digital-birthday-card.html", path: "/gifts/digital-birthday-card", crumbName: "Digital birthday card",
  title: "Digital Birthday Card They Blow Out — Real Candles on Their Phone, ₹149 | GetKeepsake",
  desc: "An interactive digital birthday card: a cake with their name, and they blow into their phone to put the candles out. Then three gifts open with your photos, wishes and letter. ₹149, sent as a link.",
  kick: "make a wish", h1: "A birthday card they <em>blow out.</em>",
  lead: "A cake with their name on it. They blow into their phone and the candles really go out. Then confetti, a music-box Happy Birthday and three gifts from you.",
  cta: ["Make the birthday card", "/builder?tpl=birthday"], cta2: ["Try the demo", "/templates/birthday"], art: ["birthday", "coupons"],
  answer: ["GetKeepsake's Make a wish card ({play}) is a digital birthday card where the birthday person blows into their phone's microphone to put out the candles on a cake with their name. Then confetti falls, a music-box Happy Birthday plays, and three gifts open: your photos, your wishes and your letter. If they don't allow the microphone, tapping the candles works too. It's sent as a link or QR code and opens in any phone browser."],
  facts: ["Their name and age on the cake", "Blow or tap to put out the candles", "Three gifts: photos, wishes, letter", "Nothing is recorded: the microphone only listens for the blow, on their phone"],
  sections: [
    { type: "scenes", eyebrow: "Birthday", h: "Try it <em>yourself</em>", sub: "Open the demo on your phone and blow.", ids: [["birthday", "Birthday"], ["coupons", "Birthday coupons"], ["reasons", "Reasons"]] },
    { type: "list", eyebrow: "How it works", h: "From you to <em>them</em>", items: [
      { h: "Add their name and your photos", p: "Type their name and age, pick photos, write your wishes and a letter. You see a live preview." },
      { h: "Pay {play} once", p: "You get a short link and a QR code." },
      { h: "Send it at midnight", p: "Send the link on WhatsApp at 12:00, or print the QR on a card for the cake box." },
      { h: "They blow, the candles go out", p: "Their phone asks to use the microphone. It only listens for the blow, nothing is recorded or uploaded, and it switches off after. They can tap instead." },
    ] },
    COMPARE,
  ],
  faq: [
    ["Can you blow out candles on a digital birthday card?", "Yes. In GetKeepsake's Make a wish card the birthday person blows into the phone's microphone and the candles go out. Tapping works too."],
    ["Is the microphone recording?", "No. It only measures the sound level to detect the blow, on their phone. Nothing is recorded or uploaded, and the microphone switches off afterwards."],
    ["Does it work on iPhone and Android?", "Yes, in the phone's browser. If the browser blocks the microphone, they tap the candles instead."],
    ["How much is it?", "{play} one time. You can design and preview it free."],
  ],
  more: more("/gifts/digital-birthday-card"),
});

module.exports = { SCENES, PAGES, UPDATED };
