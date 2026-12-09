
// All the site's copy in one place. Edit here and the pages follow.
export const copy = {
  live: {
    eyebrow: "The live menu",
    title: "Mediterranean seafood, pulled fresh when the page opens",
    note: "We pull this section from an open recipe database every time the page opens, and keep only the Mediterranean seafood. If the connection drops, we show a saved copy of the same dishes.",
    loading: "Fetching the dishes…",
    slow: "The network is slow, still fetching…",
    snapshot: "The network did not answer, so this is a saved copy of the dishes, taken {date}.",
    seeDish: "Open the dish",
    ingredientsWord: "ingredients",
    cats: { Seafood: "Seafood" },
    jumpLabel: "Jump to",
    recipeTitle: "The original recipe",
    recipeNote: "This is the recipe as published by the source, in English.",
    areas: { Spanish: "Spanish", Portuguese: "Portuguese", Greek: "Greek", Italian: "Italian", Tunisian: "Tunisian", France: "French", French: "French" },
    notFound: "That dish is not in the live menu right now.",
  },

  meta: { title: "Salt & Lemon | Kitchen and coffee in Alexandria" },

  common: {
    name: "Salt & Lemon",
    nameEn: "Salt & Lemon",
    suffix: "Kitchen & coffee",
    city: "Alexandria, Egypt",
    book: "Book a table",
    bookNow: "Book your table",
    whatsapp: "Message us on WhatsApp",
    call: "Call us",
    skip: "Skip to content",
    langLabel: "العربية",
    themeToDark: "Dark mode",
    themeToLight: "Light mode",
    menu: "Menu",
    openNow: "Open today from 8 am",
  },

  nav: {
    home: "Home",
    menu: "Menu",
    story: "Our story",
    reviews: "Reviews",
    visit: "Visit",
  },

  hero: {
    eyebrow: "Kitchen and coffee",
    title: "A Mediterranean kitchen with a sea mood",
    text: "Salt & Lemon is a kitchen and coffee bar by the sea in Alexandria. Breakfast until noon, charcoal grills, and coffee roasted every week. Everything is made here, and we know where every ingredient comes from.",
    ctaMenu: "See the menu",
    ctaBook: "Book a table",
    ticker: "SALT & LEMON · ALEXANDRIA · SINCE 2014",
    note: "Open until midnight",
    noteSmall: "Breakfast until 1 pm, every day",
    ratingLabel: "Guest rating on Google",
    ratingValue: "4.8",
    stats: [
      { value: "12", label: "years cooking" },
      { value: "4.8", label: "average rating" },
      { value: "8 am", label: "we open daily" }
    ],
  },

  compass: {
    eyebrow: "Flavour compass",
    title: "Find your mood, we will find the plate",
    text: "Drag the marker across the flavour map: every dot is a plate from the menu. Move towards a corner and the plates that match that mood come up, then add whatever you like to your plate.",
    hint: "Drag the marker with your finger, or focus it and use the arrow keys.",
    axes: {
      light: "Light",
      rich: "Rich",
      sweet: "Sweet",
      savoury: "Savoury and hot"
    },
    quickTitle: "Quick picks",
    quickPicks: [
      { key: "light", label: "Light" },
      { key: "rich", label: "Rich" },
      { key: "sweet", label: "Sweet" },
      { key: "hot", label: "Hot" }
    ],
    closestLabel: "Closest plate to your mood",
    matchLabel: "match with your mood",
    addLabel: "Add to my plate",
    addedLabel: "On your plate",
    plateTitle: "Your plate",
    plateCount: (n) => (n === 0 ? "empty" : n === 1 ? "1 plate" : n + " plates"),
    orderIntro: "I would like to order from Salt & Lemon:",
    plateEmpty: "Your plate is empty. Pick a plate from the compass to start.",
    plateNote: "The order goes as a ready WhatsApp message with the plates and the total. No online payment.",
    plateTotal: "Total",
    orderCta: "Send the order on WhatsApp",
    clearCta: "Clear the plate",
    compassLabel: "Flavour map. Drag the marker to pick your mood."
  },

  menu: {
    eyebrow: "The menu",
    title: "The menu",
    note: "This menu is pulled from the source when the page opens: Mediterranean seafood, and every dish has its own page with its ingredients.",
    allergy: "Any allergies? Tell us before you order and we will work around them.",
    ovenNote: "6 am · bread out of the oven",
    openDish: "Details",
    currency: "EGP",
    categories: {
      breakfast: "Breakfast",
      mezze: "Mezze and grill",
      sweets: "Sweets",
      coffee: "Coffee"
    },
    tags: {
      spicy: "Spicy",
      vegan: "Vegan",
      best: "Most ordered",
      sweet: "Sweet",
      new: "New"
    }
  },

  dish: {
    areaLabel: "Kitchen",
    countLabel: "Ingredients",
    ingredientsTitle: "Ingredients",
    stepsTitle: "Method",
    driversTitle: "What put this dish here",
    driversHint: "Its place on the flavour map is scored from these ingredients, not estimated by us.",
    moreTitle: "More from the same menu",
    axes: { light: "light", rich: "rich", sweet: "sweet", hot: "savoury, hot" },
    back: "The whole menu",
    categoryLabel: "Section",
    priceLabel: "Price",
    tagsLabel: "This plate",
    pairTitle: "Goes with",
    pairText: "If you want to build on it, these are the closest plates in the same mood.",
    orderCta: "Order on WhatsApp",
    menuCta: "Back to the menu",
    notFound: "That plate is not on the menu right now."
  },

  story: {
    eyebrow: "Our story",
    title: "A small kitchen, all of it done by hand",
    text: "We started in 2014 with a coffee cart by the sea. Today there is a kitchen, a wood oven, and bread that comes out every morning at six. What has not changed: we buy from the market, we make everything in house, and we know where every ingredient comes from.",
    quote: "A good plate does not need anything strange. It needs a good ingredient, the right salt, and time.",
    quoteBy: "Chef Marwan El Shazly",
    points: [
      { title: "From the market daily", text: "Vegetables and fish bought for the day. Nothing sits in the fridge longer than it should." },
      { title: "Charcoal and wood", text: "Grills over charcoal, pizza in a wood oven at 400 degrees." },
      { title: "Roasted every week", text: "Coffee beans roasted on the roaster inside the room." }
    ],
    roomTitle: "The room by the sea",
    roomText: "A terrace over the sea, a coffee bar inside, and a quiet corner for morning work.",
    shots: [
      "The room at dusk",
      "The coffee bar",
      "A long table for friends",
      "This week's roast",
      "Bread from the oven"
    ]
  },

  reviews: {
    eyebrow: "Guests",
    title: "People who eat here every week",
    items: [
      {
        initial: "S",
        name: "Sara Abdallah",
        role: "Regular",
        text: "The best breakfast in Alexandria, no exaggeration. The shakshuka and the warm bread are something else, and the coffee is dialled in."
      },
      {
        initial: "K",
        name: "Karim Fathy",
        role: "Works from here",
        text: "I sit and work on the terrace in the morning. Good wifi, good quiet, and a flat white better than plenty of specialist places."
      },
      {
        initial: "M",
        name: "Maha El Sharkawy",
        role: "Family lunch",
        text: "We booked a table for eight and service was quick without anyone rushing us. The grills came out hot and everything landed right."
      }
    ],
  },

  visit: {
    eyebrow: "Visit",
    title: "Come by any time",
    text: "We are by the sea in Alexandria. If you are driving, there is parking nearby after 7 pm.",
    addressLabel: "Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Opening hours",
    hours: [
      { days: "Saturday to Thursday", time: "8:00 am to 12:00 am" },
      { days: "Friday", time: "10:00 am to 1:00 am" }
    ],
    kitchenNote: "The kitchen closes at 11:00 pm",
    mapCta: "Open the map",
    bookTitle: "Book your table in a minute",
    bookText: "Pick a day and a party size, and we confirm on WhatsApp the same day.",
    beforeTitle: "Before you book",
    before: [
      "The table is held for 15 minutes after your time.",
      "More than 8 people? Message us on WhatsApp and we will set the table up.",
      "The terrace runs until midnight, and closes if it rains."
    ],
    form: {
      name: "Name",
      namePlaceholder: "e.g. Ahmed Mohamed",
      phone: "Mobile",
      phonePlaceholder: "01xxxxxxxxx",
      day: "Day",
      time: "Time",
      timePlaceholder: "Pick a time",
      guests: "Guests",
      notes: "Notes (optional)",
      notesPlaceholder: "e.g. a table on the terrace",
      submit: "Send the booking request",
      required: "This field is required",
      nameShort: "Please enter your full name (at least 3 characters)",
      phoneInvalid: "Enter a valid Egyptian mobile number, e.g. 01012345678",
      dayPast: "Pick today or a later day",
      whatsappIntro: "I would like to book a table at Salt & Lemon",
      successTitle: "Request received",
      successText: "We will call the number you left to confirm. In a hurry? Send the request on WhatsApp.",
      successWhatsapp: "Send on WhatsApp",
      successReset: "Book another table",
      times: [
        "12:00 pm", "1:00 pm", "2:00 pm", "3:00 pm", "4:00 pm", "5:00 pm",
        "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"
      ]
    }
  },

  footer: {
    blurb: "A Mediterranean kitchen and specialty coffee by the sea in Alexandria. Breakfast, charcoal grills, and bread baked every morning.",
    linksTitle: "Site",
    contactTitle: "Contact",
    hoursTitle: "Hours",
    rights: "All rights reserved.",
    credit: "Designed and developed by {name}",
    demo: "This site is a concept demo, built to show the design and the code rather than a real business: the menu is pulled from TheMealDB, an open recipe database, and filtered to Mediterranean seafood, the photographs come from the original build, and the opening hours are placeholder."
  },

};
