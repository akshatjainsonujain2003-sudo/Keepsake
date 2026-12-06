/* Keepsake designed website templates (Wildflower, Candlelit, Mixtape, Sunkissed) and the ₹149 scene cards (Love.exe, Make a wish, Reasons machine).
   - KSKit.DEMO[tpl]   : the example content a new website starts with
   - KSKit.FIELDS[tpl] : what the builder lets customers edit
   - KSKit.boot(tpl, render): runs a template with the customer's data (or the demo),
     and re-renders live when the builder sends new data.
   Customer text is only ever set with textContent. Links are checked before use.
   Files in /assets are cached for a year: rename (v6…) when changing. */
(function () {
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const D = n => "/assets/demo/" + n + ".webp", W = n => "/assets/wildflower/" + n + ".webp";
  const P = {
    sunflower: D("sunflower"), lawn: D("lawn"), street: D("street"), gallery: D("gallery"), temple: D("temple"),
    flowers: D("flowers"), hands: D("hands"), selfie: D("selfie"), cafe: D("cafe"), rain: D("rain"),
    car: D("car"), records: D("records"), night: D("night"),
    lakedance: W("lakedance"), lotus: W("lotus"), twirl: W("twirl")
  };
  const DEMO = {
    wildflower: {
      v: 2, tpl: "wildflower", a: "Meera", b: "Aarav", tagline: "Five years, and counting",
      date: "2021-03-12T18:30", place: "a tiny café in Udaipur", note: "us, obviously",
      photos: { hero: P.sunflower, hero2: P.lakedance, calendar: P.cafe, cover: P.flowers, someday: P.street, oval: "", end: P.twirl },
      calnote: "the day you sat across from me", firstDate: "two coffees, gone cold",
      quote: "Somewhere between the first coffee and the last train home, you became my favourite place.",
      song: { url: "", title: "Slow Mornings", cap: "Press play. It's the one from our first drive." },
      countdown: true,
      words: "my person, home, still you, us, every day, always, my favourite, you",
      story: [
        { title: "The beginning", text: "A borrowed table at a crowded café, two coffees going cold, and a conversation neither of us wanted to end.", when: "March 2021", photo: P.gallery },
        { title: "The first trip", text: "Windows down, the wrong turn twice, and the moment we knew we travelled well together.", when: "August 2022", photo: P.car },
        { title: "Our little home", text: "Two keys, one wobbly table, and a balcony just big enough for both of us and too many plants.", when: "December 2024", photo: P.lotus },
        { title: "Still choosing you", text: "Every ordinary evening, every small win, every quiet Sunday. This is the chapter we're writing now.", when: "Today", photo: P.lakedance }
      ],
      momentsIntro: "The glances, the detours, the days we didn't want to end.",
      moments: [
        { photo: P.twirl, cap: "One more spin" }, { photo: P.street, cap: "Walking home the long way" },
        { photo: P.rain, cap: "One umbrella, two people" }, { photo: P.flowers, cap: "Running through the flowers" },
        { photo: P.lawn, cap: "Golden hour, your hand in mine" }
      ],
      love: ["The way you hum when you cook.", "How you always save me the last bite.", "Your terrible jokes. Every single one.", "That you remember my coffee order.", "How safe I feel when you hold my hand.", "You, on a lazy Sunday morning."],
      letterTitle: "Open when you miss me", greeting: "My love,",
      letter: "You make ordinary days feel like a holiday. You remember the small things, you laugh at my worst jokes, and you make every room feel like home.\n\nThank you for five years of choosing me, on the easy days and the hard ones. I'd choose you again, every single time.",
      sign: "Yours, Aarav",
      showSomeday: true, somedayTitle: "Someday, with you",
      someday: [
        { text: "See the northern lights", done: false }, { text: "Learn to make your mum's biryani", done: true },
        { text: "A road trip with no plan", done: true }, { text: "Dance in the rain (on purpose)", done: false },
        { text: "Grow old and annoying together", done: false }
      ]
    },
    candlelit: {
      v: 2, tpl: "candlelit", a: "Meera", b: "Aarav", recipient: "Meera", tagline: "two hearts, one story",
      date: "2021-03-12T18:30", place: "Udaipur", cue: "a letter is waiting for you",
      photos: { hero: P.lawn, storyA: P.cafe, storyB: P.gallery, tv: P.rain, cover: P.flowers, end: P.sunflower },
      greeting: "Dear you,",
      letter: "Five years ago a crowded café gave me the best seat in the house: the one across from you. Since then you've turned rainy days into stories and ordinary evenings into the parts of life I want to keep.\n\nThis page holds a few of them, so you can open it whenever you miss me, and remember that I'd choose you again, every single time.",
      sign: "Always yours, Aarav",
      reasonsTitle: "reasons I love you",
      reasons: ["The way you say my name when you're sleepy.", "You laugh with your whole face.", "You make chai exactly right, every time.", "You believe in me louder than I do.", "Home is wherever you leave your shoes."],
      reasonsEnd: "and a thousand more",
      words: "only you, my love, home, every day, my person, always",
      filmCaption: "you and me, always",
      storyKicker: "chapter one, and every one since",
      story: "Once upon a time, two people reached for the last free table at the same café. Neither of us gave it up, so we shared it, and talked until they stacked the chairs.\n\nThen came the wrong turn, the right umbrella, a hundred late-night drives and more inside jokes than anyone should be allowed. Somehow, it still feels like the beginning.",
      showTv: true,
      reruns: [
        { title: "The wrong turn", note: "Twice. Same day. We still don't talk about it." },
        { title: "The great biryani disaster", note: "The smoke alarm was on your side." },
        { title: "Sunday, 2 a.m.", note: "Maggi on the balcony and the whole city asleep." },
        { title: "You, singing in the car", note: "Every word wrong. Every time perfect." }
      ],
      momentsIntro: "The glances, journeys and quiet little nights that made us, us.",
      moments: [{ photo: P.hands, cap: "your hand" }, { photo: P.car, cap: "wrong turn" }, { photo: P.flowers, cap: "the flower field" }, { photo: P.temple, cap: "temple mornings" }],
      openWhen: [
        { when: "you miss me", msg: "Close your eyes. I'm thinking of you right now, I promise." },
        { when: "you can't sleep", msg: "Count every time I said I love you today. Then add one more." },
        { when: "you need a smile", msg: "Remember the wrong turn? I still laugh about it." },
        { when: "we've had a fight", msg: "I'm already sorry. Let's get chai and start over." }
      ],
      song: { url: "", title: "Slow Mornings", note: "the one from our first drive" }
    },
    birthday: {
      v: 1, tpl: "birthday", a: "Meera", b: "Aarav", age: "25", headline: "Happy birthday, my favourite person",
      moments: [
        { photo: P.selfie, cap: "the best year starts today" }, { photo: P.cafe, cap: "our usual table" },
        { photo: P.lakedance, cap: "dancing like nobody's watching" }, { photo: P.flowers, cap: "you, always blooming" }
      ],
      wishes: ["A year so good you need a second diary.", "Every chai exactly the way you like it.", "Long drives with the windows down.", "Dreams that come true one after another.", "Me, annoying you with love, all year."],
      song: { url: "", title: "" },
      greeting: "Dear Meera,",
      letter: "Happy birthday to the person who makes every ordinary day feel like a celebration. I hope this year is as kind, funny and beautiful as you are.\n\nThank you for being you. Now go eat the whole cake.",
      sign: "Love, Aarav",
      endLine: "Here's to you, today and every day."
    },
    sorry: {
      v: 1, tpl: "sorry", a: "Riya", b: "Arjun", missed: "37", headline: "Pick up? I have something to say",
      apology: "I was wrong, and I'm sorry. I said things I didn't mean because I was tired and stubborn, and you didn't deserve any of it.\n\nYou are the best part of my every day. I'd rather lose every argument than lose a single day with you.",
      promises: ["I'll listen before I reply.", "No more going to sleep angry.", "Your favourite momos, on me, all week."],
      photos: { us: P.selfie }, sign: "Your idiot, Arjun",
      ask: "Forgive me?", yesLine: "Thank you. I love you ♥"
    },
    missyou: {
      v: 1, tpl: "missyou", a: "Meera", b: "Aarav", from: "Bengaluru", to: "Delhi", meet: "2027-02-14T18:00", headline: "Window seat, thinking of you",
      places: [ { photo: P.street, cap: "where we first got lost" }, { photo: P.cafe, cap: "our corner café" }, { photo: P.lakedance, cap: "that evening by the lake" }, { photo: P.night, cap: "city lights, missing you" } ],
      greeting: "Meera,", letter: "Every kilometre between us is just a countdown. I keep a list of everything I want to tell you in person, and it's getting very long.\n\nSee you soon. Save me the window seat.", sign: "Aarav",
      song: { url: "" }, endLine: "Landing soon: coming home to you."
    },
    bemine: {
      v: 1, tpl: "bemine", a: "Ananya", b: "Rohan", headline: "Player 2, ready?",
      levels: [ { title: "Level 1: The first hello", text: "You asked if the seat was taken. It was. I moved my bag anyway.", photo: P.cafe },
        { title: "Level 2: Endless chats", text: "Good night turned into 3 a.m. more times than I can count.", photo: P.night },
        { title: "Level 3: The day I knew", text: "You laughed so hard at my bad joke that I forgot the punchline.", photo: P.selfie } ],
      question: "Will you be mine?", noLines: ["Are you sure?", "Think again ♥", "Wrong button!", "Nope, can't click this", "Try the other one"], yesLine: "Best. Answer. Ever."
    },
    coupons: {
      v: 1, tpl: "coupons", a: "Kavya", b: "Ishaan", headline: "Pick a prize, any prize",
      coupons: [ { title: "Breakfast in bed", note: "Any Sunday. Pancakes included." }, { title: "One long drive", note: "You choose the music. All of it." }, { title: "I do the dishes", note: "For a whole week. No complaining." },
        { title: "Movie night, your pick", note: "Even the sad ones." }, { title: "A 20-minute massage", note: "Redeem after a long day." }, { title: "Yes day", note: "I say yes to everything (reasonable)." } ],
      sign: "Ishaan", endLine: "Valid forever. Redeem with a hug."
    },
    reasons: {
      v: 1, tpl: "reasons", a: "Aisha", b: "Kabir", headline: "For you, Aisha",
      reasons: [
        { text: "You laugh at my jokes even when they're terrible.", photo: P.selfie },
        { text: "You make every chai taste better.", photo: P.cafe },
        { text: "You hold my hand like it's the most natural thing in the world.", photo: P.hands },
        { text: "You believe in me on the days I don't.", photo: "" },
        { text: "Rainy days with you are my favourite days.", photo: P.rain },
        { text: "You're my favourite place to come home to.", photo: P.night }
      ],
      greeting: "Aisha,",
      letter: "I could fill a hundred machines with reasons and still run out of capsules before I ran out of things to love about you.\n\nHappy Valentine's Day. You are my favourite person, every single day.",
      sign: "Yours, Kabir", song: { url: "" },
      endLine: "Will you be my Valentine?"
    },
    loveexe: {
      v: 1, tpl: "loveexe", a: "Riya", b: "Arjun", date: "2024-09-14T19:00",
      headline: "Happy anniversary, my favourite human", sticky: "Ctrl+Z = the day we met", tag: "",
      photos: { p1: P.sunflower, p2: P.cafe, p3: P.night, p4: P.flowers, cover: P.records },
      loginQ: "", loginA: "", loginHint: "",
      moments: [
        { photo: P.cafe, cap: "first_date_FINAL_final2.jpg" }, { photo: P.rain, cap: "one_umbrella_two_people.jpg" },
        { photo: P.car, cap: "wrong_turn_again.jpg" }, { photo: P.flowers, cap: "you_said_no_flowers.jpg" }
      ],
      chat: [
        { me: "is this seat taken?", them: "it is now :)" }, { me: "same time tomorrow?", them: "same time every day" },
        { me: "chai or coffee", them: "chai. obviously. with you." }
      ],
      song: { url: "", title: "Tum Se Hi", note: "our song, on repeat since day one" },
      reasons: ["The way you laugh at your own jokes before the punchline.", "You always save me the last bite.", "You make chai exactly right.", "You believe in me louder than I do.", "Home is wherever you are."],
      greeting: "Hey you,",
      letter: "Two years ago you walked into my life and turned every ordinary day into my favourite day. Thank you for every chai, every sunset and every silly fight we laughed about later.\n\nI'd choose you again, every single time.",
      sign: "Love, Arjun",
      binNote: "We deleted them all.",
      endLine: "Here's to forever, my favourite human."
    },
    sunkissed: {
      v: 1, tpl: "sunkissed", a: "Meera", b: "Aarav", recipient: "Meera", tagline: "a little summer, all for you",
      date: "2021-03-12T18:30", place: "Udaipur", note: "us, by the lake",
      photos: { hero: P.lakedance, hero2: P.twirl, cover: P.flowers, end: P.sunflower },
      words: "sunshine, lemonade days, my person, slow evenings, always you, us",
      countdown: true,
      story: [
        { title: "The beginning", text: "A crowded café, one free table and two people too stubborn to give it up. We talked until they stacked the chairs.", when: "March 2021", photo: P.cafe },
        { title: "The first trip", text: "Windows down, the wrong turn twice, and the moment we knew we travelled well together.", when: "August 2022", photo: P.car },
        { title: "Still choosing you", text: "Every ordinary evening, every small win, every lazy Sunday. This is the chapter we're writing now.", when: "Today", photo: P.lawn }
      ],
      momentsIntro: "every one of them, a little bit of us",
      moments: [
        { photo: P.street, cap: "the long way home" }, { photo: P.rain, cap: "one umbrella" }, { photo: P.hands, cap: "your hand" },
        { photo: P.flowers, cap: "the flower field" }, { photo: P.gallery, cap: "first coffee" }, { photo: P.night, cap: "city lights" }
      ],
      loveTitle: "Little things I love about you",
      love: ["The way you squint when you laugh.", "How you always save me the last bite.", "Your sleepy voice on morning calls.", "That you remember how I take my chai.", "How the whole room gets warmer when you walk in."],
      letterTitle: "Open this on a sunny day", greeting: "Hey you,",
      letter: "If summer had a person, it would be you. You make ordinary days feel like a holiday, and every plan feels better with you in it.\n\nThank you for the long walks, the bad jokes and the quiet evenings. I'd choose you again, every single summer.",
      sign: "Yours, Aarav",
      openWhen: [
        { when: "you miss me", msg: "Close your eyes. I'm thinking of you right now, I promise." },
        { when: "it's raining", msg: "Make chai, put on our song and call me." },
        { when: "you need a smile", msg: "Remember the wrong turn? Twice. Same day." },
        { when: "you can't sleep", msg: "Count every time I said I love you today. Then add one more." }
      ],
      song: { url: "", title: "Slow Mornings", note: "the one from our first drive" },
      endLine: "wish you were here, always"
    },
    mixtape: {
      v: 1, tpl: "mixtape", a: "Meera", b: "Aarav", tagline: "my favourite person",
      date: "2021-03-12T18:30", place: "a tiny café in Udaipur",
      photos: { hero: P.street, hero2: P.selfie, first: P.cafe, cover: P.records, end: P.night },
      words: "my person, 2am talks, home, always you, inside jokes, us",
      firstDate: "two coffees, gone cold", firstNote: "you ordered for me. you got it wrong. i didn't mind one bit.",
      countdown: true,
      filmIntro: "every frame, a little bit of us.",
      moments: [
        { photo: P.twirl, cap: "one more spin" }, { photo: P.car, cap: "the wrong turn" }, { photo: P.rain, cap: "one umbrella" }, { photo: P.hands, cap: "your hand" },
        { photo: P.night, cap: "city lights" }, { photo: P.selfie, cap: "too close, always" }, { photo: P.lawn, cap: "golden hour" }, { photo: P.flowers, cap: "the flower field" }
      ],
      song: { url: "", title: "I think of you in every song", note: "they all belong to you" },
      tracks: ["the one from our first drive", "the one you always sing wrong", "our kitchen dance song", "3am, windows down", "the one that made you cry"],
      love: ["the way you steal my hoodies", "how you laugh at your own jokes first", "your sleepy voice on calls", "that you remember how i take my chai", "the way you hold my hand in crowds", "you, just you"],
      sorry: "i'm sorry. you matter more than being right. let's get chai and start over?",
      openWhen: [
        { when: "you miss me", msg: "close your eyes. i'm thinking of you right now, promise." },
        { when: "you can't sleep", msg: "call me. i don't care what time it is." },
        { when: "you need a laugh", msg: "remember the wrong turn? twice. same day." }
      ],
      greeting: "hey you,",
      letter: "I don't say it enough, so here it is, written down where you can find it whenever you want: you are my favourite person. My favourite voice, my favourite hand to hold, my favourite place to come home to.\n\nThank you for every 2am talk, every bad joke and every ordinary day you made feel like something worth keeping. I'd choose you again, every single time.",
      sign: "yours, always · Aarav"
    }
  };

  // What the builder shows. type: text | area | date | photo | toggle | list(of) | strings
  const PHOTO_LIST = (key, label, max, extra) => ({ key, label, type: "list", max, add: "Add a photo", of: [{ key: "photo", label: "Photo", type: "photo" }, { key: "cap", label: "Caption", type: "text", max: 60 }].concat(extra || []) });
  const FIELDS = {
    wildflower: [
      { group: "The two of you", fields: [
        { key: "a", label: "First name", type: "text", max: 30 }, { key: "b", label: "Second name", type: "text", max: 30 },
        { key: "tagline", label: "Line above your names", type: "text", max: 60 },
        { key: "date", label: "The day it all began (first date, anniversary…)", type: "date" },
        { key: "place", label: "Where it began", type: "text", max: 60 },
        { key: "note", label: "Handwritten note by the photos", type: "text", max: 30 },
        { key: "photos.hero", label: "Main photo", type: "photo" }, { key: "photos.hero2", label: "Polaroid photo", type: "photo" } ] },
      { group: "The day we met & our song", fields: [
        { key: "photos.calendar", label: "Photo beside the calendar", type: "photo" },
        { key: "firstDate", label: "On the ticket: what you did that day", type: "text", max: 40 },
        { key: "calnote", label: "Handwritten line under the calendar", type: "text", max: 50 },
        { key: "photos.oval", label: "Picture in the gold oval (a painted pond shows if empty)", type: "photo" },
        { key: "quote", label: "Quote", type: "area", max: 220 },
        { key: "song.url", label: "Spotify song link", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" },
        { key: "song.title", label: "Song name", type: "text", max: 50 },
        { key: "song.cap", label: "Line under the player", type: "text", max: 90 },
        { key: "photos.cover", label: "Album cover photo", type: "photo" },
        { key: "countdown", label: "Show how long you've been together", type: "toggle" },
        { key: "words", label: "Scrolling words (separate with commas)", type: "text", max: 160 } ] },
      { group: "Our story", fields: [
        { key: "story", label: "Chapters", type: "list", max: 6, add: "Add a chapter", of: [
          { key: "title", label: "Title", type: "text", max: 40 }, { key: "text", label: "What happened", type: "area", max: 300 },
          { key: "when", label: "When", type: "text", max: 30 }, { key: "photo", label: "Photo", type: "photo" } ] } ] },
      { group: "Little moments", fields: [
        { key: "momentsIntro", label: "Intro line", type: "text", max: 120 },
        PHOTO_LIST("moments", "Photos", 10) ] },
      { group: "Things I love about you", fields: [
        { key: "love", label: "Sticky notes", type: "strings", max: 9, item: "Something you love about them", add: "Add a note", itemMax: 90 } ] },
      { group: "The letter", fields: [
        { key: "letterTitle", label: "Heading", type: "text", max: 50 },
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 2000 },
        { key: "sign", label: "Signed", type: "text", max: 40 },
        { key: "photos.end", label: "Photo in the closing gold oval", type: "photo" } ] },
      { group: "Our someday list", fields: [
        { key: "showSomeday", label: "Show this section", type: "toggle" },
        { key: "somedayTitle", label: "Heading", type: "text", max: 40 },
        { key: "someday", label: "Things to do together", type: "list", max: 10, add: "Add a dream", of: [{ key: "text", label: "Something to do together", type: "text", max: 60 }, { key: "done", label: "We've done this", type: "toggle" }] },
        { key: "photos.someday", label: "Photo beside the list", type: "photo" } ] }
    ],
    candlelit: [
      { group: "The two of you", fields: [
        { key: "recipient", label: "Who is it for? (written above the envelope)", type: "text", max: 30 },
        { key: "a", label: "First name", type: "text", max: 30 }, { key: "b", label: "Second name", type: "text", max: 30 },
        { key: "tagline", label: "Line above your names", type: "text", max: 60 },
        { key: "date", label: "The day it all began (first date, anniversary…)", type: "date" },
        { key: "photos.hero", label: "Main photo (under your names)", type: "photo" } ] },
      { group: "The letter", fields: [
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 2000 },
        { key: "sign", label: "Signed", type: "text", max: 40 } ] },
      { group: "Reasons I love you", fields: [
        { key: "reasonsTitle", label: "Heading", type: "text", max: 40 },
        { key: "reasons", label: "Reasons", type: "strings", max: 8, item: "Reason", add: "Add a reason", itemMax: 90 },
        { key: "reasonsEnd", label: "Closing line", type: "text", max: 40 },
        { key: "filmCaption", label: "Big line written three times across the page", type: "text", max: 40 },
        { key: "words", label: "Scrolling words (separate with commas)", type: "text", max: 160 } ] },
      { group: "Our story", fields: [
        { key: "storyKicker", label: "Line above the heading", type: "text", max: 60 },
        { key: "story", label: "Your story (leave a blank line between paragraphs)", type: "area", max: 1500 },
        { key: "photos.storyA", label: "Postage-stamp photo", type: "photo" }, { key: "photos.storyB", label: "Polaroid photo", type: "photo" } ] },
      { group: "Our favourite reruns (optional)", fields: [
        { key: "showTv", label: "Show this section", type: "toggle" },
        { key: "photos.tv", label: "Photo above the tickets", type: "photo" },
        { key: "reruns", label: "Memories you replay", type: "list", max: 8, add: "Add an episode", of: [{ key: "title", label: "Episode title", type: "text", max: 40 }, { key: "note", label: "One line about it", type: "text", max: 90 }] } ] },
      { group: "Moments so far", fields: [
        { key: "momentsIntro", label: "Intro line", type: "text", max: 140 },
        PHOTO_LIST("moments", "Photos on playing cards", 8) ] },
      { group: "Open when…", fields: [
        { key: "openWhen", label: "Envelopes", type: "list", max: 8, add: "Add an envelope", of: [{ key: "when", label: "Open when…", type: "text", max: 30 }, { key: "msg", label: "Note inside", type: "area", max: 200 }] } ] },
      { group: "Song & ending", fields: [
        { key: "song.url", label: "Spotify song link", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" },
        { key: "song.title", label: "Song name", type: "text", max: 50 },
        { key: "song.note", label: "Note about it", type: "text", max: 60 },
        { key: "photos.cover", label: "Album cover photo", type: "photo" },
        { key: "photos.end", label: "Closing stamp photo", type: "photo" } ] }
    ],
    birthday: [
      { group: "The birthday", fields: [
        { key: "a", label: "Whose birthday? (their name, written huge)", type: "text", max: 14 },
        { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "age", label: "Turning (optional, e.g. 25)", type: "text", max: 8 },
        { key: "headline", label: "Line under the cake", type: "text", max: 60 } ] },
      { group: "Gift 1: photos", fields: [ PHOTO_LIST("moments", "Photos (with a little caption)", 8) ] },
      { group: "Gift 2: wishes", fields: [
        { key: "wishes", label: "What you wish for them this year (one per card)", type: "strings", max: 10, item: "Wish", add: "Add a wish", itemMax: 90 } ] },
      { group: "Gift 3: your letter", fields: [
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 1500 },
        { key: "sign", label: "Signed", type: "text", max: 40 },
        { key: "song.url", label: "Spotify song for the letter (optional)", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" } ] },
      { group: "The ending", fields: [
        { key: "endLine", label: "The last line", type: "text", max: 80 } ] }
    ],
    sorry: [
      { group: "The two of you", fields: [
        { key: "a", label: "Who is it for?", type: "text", max: 14 }, { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "missed", label: "Missed calls on the phone", type: "text", max: 4 }, { key: "headline", label: "Line under the phone", type: "text", max: 60 } ] },
      { group: "Your apology", fields: [
        { key: "apology", label: "What you want to say (leave a blank line between paragraphs)", type: "area", max: 1500 },
        { key: "photos.us", label: "A photo of you two", type: "photo" },
        { key: "promises", label: "Promises", type: "strings", max: 6, item: "Promise", add: "Add a promise", itemMax: 80 },
        { key: "sign", label: "Signed", type: "text", max: 40 } ] },
      { group: "The ending", fields: [ { key: "ask", label: "The question", type: "text", max: 40 }, { key: "yesLine", label: "When they say yes", type: "text", max: 60 } ] }
    ],
    missyou: [
      { group: "The two of you", fields: [
        { key: "a", label: "Who is it for?", type: "text", max: 14 }, { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "from", label: "Your city", type: "text", max: 24 }, { key: "to", label: "Their city", type: "text", max: 24 },
        { key: "meet", label: "When you meet next", type: "date" }, { key: "headline", label: "Line under the window", type: "text", max: 60 } ] },
      { group: "Out of the window", fields: [ PHOTO_LIST("places", "Photos (each one a view out of the window)", 8) ] },
      { group: "Your letter", fields: [ { key: "greeting", label: "Greeting", type: "text", max: 40 }, { key: "letter", label: "Your letter", type: "area", max: 1500 }, { key: "sign", label: "Signed", type: "text", max: 40 },
        { key: "song.url", label: "Spotify song (optional)", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" } ] },
      { group: "The ending", fields: [ { key: "endLine", label: "The last line", type: "text", max: 80 } ] }
    ],
    bemine: [
      { group: "The two of you", fields: [
        { key: "a", label: "Who is it for?", type: "text", max: 14 }, { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "headline", label: "Line on the start screen", type: "text", max: 60 } ] },
      { group: "The levels (your story so far)", fields: [
        { key: "levels", label: "Levels", type: "list", max: 6, add: "Add a level", of: [{ key: "title", label: "Level name", type: "text", max: 50 }, { key: "text", label: "What happened", type: "text", max: 140 }, { key: "photo", label: "Photo (optional)", type: "photo" }] } ] },
      { group: "The big question", fields: [
        { key: "question", label: "The question", type: "text", max: 60, placeholder: "Will you be mine? / Will you marry me?" },
        { key: "noLines", label: "What the No button says as it runs away", type: "strings", max: 8, item: "Line", add: "Add a line", itemMax: 40 },
        { key: "yesLine", label: "When they say yes", type: "text", max: 60 } ] }
    ],
    coupons: [
      { group: "The two of you", fields: [
        { key: "a", label: "Who is it for?", type: "text", max: 14 }, { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "headline", label: "Line under the claw machine", type: "text", max: 60 } ] },
      { group: "The prizes", fields: [
        { key: "coupons", label: "Love coupons (one per capsule)", type: "list", max: 10, add: "Add a coupon", of: [{ key: "title", label: "Coupon", type: "text", max: 40 }, { key: "note", label: "Small print", type: "text", max: 80 }] } ] },
      { group: "The ending", fields: [ { key: "sign", label: "Signed", type: "text", max: 40 }, { key: "endLine", label: "The last line", type: "text", max: 80 } ] }
    ],
    reasons: [
      { group: "The two of you", fields: [
        { key: "a", label: "Who is it for? (their name, written huge)", type: "text", max: 14 },
        { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "headline", label: "Line under the machine", type: "text", max: 60 } ] },
      { group: "The capsules", fields: [
        { key: "reasons", label: "Reasons you love them (one per capsule, a photo is optional)", type: "list", max: 12, add: "Add a capsule", of: [{ key: "text", label: "Reason", type: "text", max: 110 }, { key: "photo", label: "Photo (optional)", type: "photo" }] } ] },
      { group: "The last capsule: your letter", fields: [
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 1500 },
        { key: "sign", label: "Signed", type: "text", max: 40 },
        { key: "song.url", label: "Spotify song for the letter (optional)", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" } ] },
      { group: "The ending", fields: [
        { key: "endLine", label: "The big question or last line", type: "text", max: 80 } ] }
    ],
    loveexe: [
      { group: "The two of you", fields: [
        { key: "a", label: "Who is it for? (their name, written huge)", type: "text", max: 14 },
        { key: "b", label: "Your name", type: "text", max: 30 },
        { key: "date", label: "The day it all began (first date, anniversary…)", type: "date" },
        { key: "headline", label: "Line under the computer", type: "text", max: 60 } ] },
      { group: "On the wall", fields: [
        { key: "photos.p1", label: "Polaroid 1", type: "photo" }, { key: "photos.p2", label: "Polaroid 2", type: "photo" },
        { key: "photos.p3", label: "Polaroid 3", type: "photo" }, { key: "photos.p4", label: "Polaroid 4", type: "photo" },
        { key: "sticky", label: "Sticky note", type: "text", max: 40 },
        { key: "tag", label: "Little tag (leave empty to show how long you've been together)", type: "text", max: 16 } ] },
      { group: "Login (optional)", fields: [
        { key: "loginQ", label: "A question only they can answer", type: "text", max: 60, placeholder: "What did I call you first?" },
        { key: "loginA", label: "The answer", type: "text", max: 30 },
        { key: "loginHint", label: "Hint after a wrong try", type: "text", max: 60 } ] },
      { group: "Photos.exe", fields: [ PHOTO_LIST("moments", "Photos (the caption becomes the file name)", 8) ] },
      { group: "Chat.exe", fields: [
        { key: "chat", label: "Your first chats", type: "list", max: 6, add: "Add a message", of: [{ key: "me", label: "What you said", type: "text", max: 80 }, { key: "them", label: "What they said back", type: "text", max: 80 }] } ] },
      { group: "Our song", fields: [
        { key: "song.url", label: "Spotify song link", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" },
        { key: "song.title", label: "Song name", type: "text", max: 50 },
        { key: "song.note", label: "Note about it", type: "text", max: 60 },
        { key: "photos.cover", label: "Photo on the player", type: "photo" } ] },
      { group: "reasons.exe", fields: [
        { key: "reasons", label: "Reasons you love them (each one pops up as an error)", type: "strings", max: 10, item: "Reason", add: "Add a reason", itemMax: 90 } ] },
      { group: "letter.txt", fields: [
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 1500 },
        { key: "sign", label: "Signed", type: "text", max: 40 } ] },
      { group: "The ending", fields: [
        { key: "binNote", label: "Recycle Bin (our fights)", type: "text", max: 50 },
        { key: "endLine", label: "Printed on the paper at the end", type: "text", max: 80 } ] }
    ],
    sunkissed: [
      { group: "The two of you", fields: [
        { key: "recipient", label: "Who is it for? (written on the envelope)", type: "text", max: 30 },
        { key: "a", label: "First name", type: "text", max: 30 }, { key: "b", label: "Second name", type: "text", max: 30 },
        { key: "tagline", label: "Line above your names", type: "text", max: 60 },
        { key: "date", label: "The day it all began (first date, anniversary…)", type: "date" },
        { key: "place", label: "Where it began", type: "text", max: 40 },
        { key: "note", label: "Handwritten note on the main photo", type: "text", max: 30 },
        { key: "photos.hero", label: "Main photo", type: "photo" }, { key: "photos.hero2", label: "Second photo (beside the main one)", type: "photo" },
        { key: "words", label: "Scrolling words (separate with commas)", type: "text", max: 160 } ] },
      { group: "Our story", fields: [
        { key: "story", label: "Chapters", type: "list", max: 6, add: "Add a chapter", of: [
          { key: "title", label: "Title", type: "text", max: 40 }, { key: "text", label: "What happened", type: "area", max: 300 },
          { key: "when", label: "When", type: "text", max: 30 }, { key: "photo", label: "Photo", type: "photo" } ] },
        { key: "countdown", label: "Show how long you've been together", type: "toggle" } ] },
      { group: "Moments", fields: [
        { key: "momentsIntro", label: "Intro line", type: "text", max: 80 },
        PHOTO_LIST("moments", "Photos as postage stamps", 8) ] },
      { group: "Little things I love about you", fields: [
        { key: "loveTitle", label: "Heading", type: "text", max: 50 },
        { key: "love", label: "Things you love", type: "strings", max: 8, item: "Thing", add: "Add one", itemMax: 90 } ] },
      { group: "The letter", fields: [
        { key: "letterTitle", label: "Line above the envelope", type: "text", max: 50 },
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 2000 },
        { key: "sign", label: "Signed", type: "text", max: 40 } ] },
      { group: "Open when…", fields: [
        { key: "openWhen", label: "Envelopes", type: "list", max: 6, add: "Add an envelope", of: [{ key: "when", label: "Open when…", type: "text", max: 30 }, { key: "msg", label: "Note inside", type: "area", max: 200 }] } ] },
      { group: "Song and ending", fields: [
        { key: "song.url", label: "Spotify song link", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" },
        { key: "song.title", label: "Song name", type: "text", max: 50 },
        { key: "song.note", label: "Note about it", type: "text", max: 60 },
        { key: "photos.cover", label: "Photo on the record", type: "photo" },
        { key: "photos.end", label: "Photo on the postcard", type: "photo" },
        { key: "endLine", label: "Line on the postcard", type: "text", max: 50 } ] }
    ],
    mixtape: [
      { group: "The two of you", fields: [
        { key: "a", label: "First name", type: "text", max: 30 }, { key: "b", label: "Second name", type: "text", max: 30 },
        { key: "tagline", label: "On the tag (e.g. my favourite person)", type: "text", max: 40 },
        { key: "date", label: "The day it all began (first date, anniversary…)", type: "date" },
        { key: "place", label: "Where it began", type: "text", max: 60 },
        { key: "photos.hero", label: "Main photo (in the gingham frame)", type: "photo" },
        { key: "photos.hero2", label: "Photo that comes out of the camera", type: "photo" } ] },
      { group: "Where it started", fields: [
        { key: "photos.first", label: "First-date photo", type: "photo" },
        { key: "firstDate", label: "On the ticket: what you did", type: "text", max: 40 },
        { key: "firstNote", label: "Handwritten line", type: "text", max: 140 },
        { key: "words", label: "Words on the red band (separate with commas)", type: "text", max: 160 },
        { key: "countdown", label: "Show how many days you've been together", type: "toggle" } ] },
      { group: "Our film", fields: [
        { key: "filmIntro", label: "Intro line", type: "text", max: 90 },
        PHOTO_LIST("moments", "Photos on the film strips (4 per strip)", 8) ] },
      { group: "Mixtape", fields: [
        { key: "song.url", label: "Spotify song or playlist link", type: "text", max: 300, placeholder: "https://open.spotify.com/track/…" },
        { key: "song.title", label: "Written on the cassette", type: "text", max: 50 },
        { key: "song.note", label: "Second line on the cassette", type: "text", max: 50 },
        { key: "photos.cover", label: "Photo in the middle of the record", type: "photo" },
        { key: "tracks", label: "Tracklist", type: "strings", max: 8, item: "Song", add: "Add a song", itemMax: 60 } ] },
      { group: "Things I love about you", fields: [
        { key: "love", label: "Pinned notes", type: "strings", max: 9, item: "Something you love about them", add: "Add a note", itemMax: 90 } ] },
      { group: "For the hard days", fields: [
        { key: "sorry", label: "Shown when they mend the broken heart", type: "area", max: 300 },
        { key: "openWhen", label: "Open when…", type: "list", max: 6, add: "Add a note", of: [{ key: "when", label: "Open when…", type: "text", max: 30 }, { key: "msg", label: "Note inside", type: "area", max: 200 }] } ] },
      { group: "The letter", fields: [
        { key: "greeting", label: "Greeting", type: "text", max: 40 },
        { key: "letter", label: "Your letter (leave a blank line between paragraphs)", type: "area", max: 2000 },
        { key: "sign", label: "Signed", type: "text", max: 40 },
        { key: "photos.end", label: "Closing photo", type: "photo" } ] }
    ]
  };
  const NAMES = { loveexe: "Love.exe", birthday: "Make a wish", reasons: "Reasons machine", sorry: "37 missed calls", missyou: "Window seat", bemine: "Be mine?", coupons: "Love coupons", wildflower: "Wildflower", candlelit: "Red Letter", mixtape: "Mixtape", sunkissed: "Sunkissed" };
  const HINTS = { loveexe: "A little pink computer that boots up into your story. ₹149", birthday: "They blow out real candles on their phone, then open three gifts. ₹149", reasons: "A vending machine of reasons you love them, one capsule at a time. ₹149", sorry: "An old phone with 37 missed calls from you, and a Forgive me? they can only say yes to. ₹149", missyou: "A plane window, a countdown to when you meet, and your city sliding into view. ₹149", bemine: "Your story as game levels, then the big question with a No button that runs away. ₹149", coupons: "A claw machine full of love coupons they can win and redeem. ₹149", wildflower: "A pressed-flower scrapbook of your story", candlelit: "A wine-red love letter: stamps, playing cards and a heart round your date", mixtape: "Gingham, film strips and a mixtape for your favourite person", sunkissed: "A sunny love story: lemons, pool water and summer letters" };

  // ---------- helpers ----------
  const str = (v, n) => String(v == null ? "" : v).slice(0, n || 4000);
  function img(u) {
    u = String(u || "").trim();
    if (/^\/api\/img\?id=[a-z0-9]{6,16}$/i.test(u) || /^\/assets\/[\w\/-]+\.(webp|png|jpe?g)$/i.test(u) || /^https:\/\/[^\s"'<>()]+$/i.test(u)) return u;
    return "";
  }
  function link(u) { u = String(u || "").trim(); return /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : ""; }
  function spotify(u) {
    const m = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]{10,40})/.exec(String(u || "").trim());
    return m ? { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0`, h: m[1] === "track" ? 152 : 352 } : null;
  }
  function date(v) { const d = new Date(String(v || "")); return isNaN(d) ? new Date("2021-03-12T18:30") : d; }
  // time since the date (or until it, if it's still ahead)
  function since(d, now) {
    let s = Math.floor(((now || Date.now()) - d) / 1000); const ahead = s < 0; s = Math.abs(s);
    const days = Math.floor(s / 86400); s %= 86400;
    return { ahead, days, hours: Math.floor(s / 3600), minutes: Math.floor(s % 3600 / 60), seconds: s % 60 };
  }
  const roman = n => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n] || String(n + 1);
  const paras = t => str(t, 6000).split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  const words = t => str(t, 300).split(",").map(x => x.trim()).filter(Boolean).slice(0, 14);
  const fmt = {
    long: d => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`,
    dots: d => `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`,
    monthYear: d => `${MONTHS[d.getMonth()]} ${d.getFullYear()}`,
    month: d => MONTHS[d.getMonth()]
  };
  function setText(root, sel, v) { root.querySelectorAll(sel).forEach(e => e.textContent = str(v, 4000)); }
  function setImg(el, u) { const s = img(u); if (!el) return; if (s) { el.src = s; el.hidden = false; el.closest(".pic,.pf,figure")?.classList.remove("empty"); } else { el.removeAttribute("src"); el.closest(".pic,.pf,figure")?.classList.add("empty"); } }
  function get(o, path) { return path.split(".").reduce((a, k) => (a == null ? a : a[k]), o); }
  function set(o, path, v) { const ks = path.split("."); let c = o; ks.slice(0, -1).forEach(k => { if (typeof c[k] !== "object" || c[k] == null) c[k] = {}; c = c[k]; }); c[ks[ks.length - 1]] = v; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  // fill any fields missing from older saves with the demo's values
  function withDefaults(tpl, d) {
    const base = clone(DEMO[tpl]);
    const merge = (a, b) => { Object.keys(b || {}).forEach(k => { if (b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) && a[k] && typeof a[k] === "object") merge(a[k], b[k]); else if (b[k] !== undefined) a[k] = b[k]; }); return a; };
    return merge(base, d || {});
  }

  // Run a template: customer data (from /s/:id), else the demo. Live-update from the builder.
  function boot(tpl, render) {
    const preview = /[?&]preview=1/.test(location.search);
    document.documentElement.classList.toggle("ks-preview", preview);
    const first = window.KS_DATA ? withDefaults(tpl, window.KS_DATA) : clone(DEMO[tpl]);
    render(first, true);
    if (window.KS_META && window.KS_META.ownerPreview) {
      const b = document.createElement("div");
      b.style.cssText = "position:sticky;top:0;z-index:200;background:#d6b06a;color:#2a0409;padding:10px 14px;text-align:center;font:600 14px/1.4 system-ui,sans-serif";
      b.append("Preview: only you can see this until it’s activated. ");
      const a = document.createElement("a"); a.href = "/builder?edit=" + encodeURIComponent(window.KS_META.id) + "#publish"; a.textContent = "Activate it"; a.style.color = "#2a0409"; b.append(a);
      document.body.prepend(b);
    }
    // Anyone can report a public keepsake page.
    if (window.KS_META && window.KS_META.id && !preview && !window.KS_META.ownerPreview) {
      const cr = document.querySelector(".credit");
      if (cr) { const r = document.createElement("a"); r.href = "/contact?report=" + encodeURIComponent(window.KS_META.id); r.textContent = "Report"; r.rel = "nofollow"; cr.append(" · ", r); }
    }
    if (preview) window.addEventListener("message", e => {
      if (e.origin !== location.origin || !e.data || e.data.type !== "ks-preview") return;
      render(withDefaults(tpl, e.data.data), false);
    });
  }

  window.KSKit = { DEMO, FIELDS, NAMES, HINTS, PHOTOS: P, img, link, spotify, date, roman, paras, words, fmt, since, str, setText, setImg, get, set, clone, withDefaults, boot };
})();
