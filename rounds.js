// Edit this file to change the game.
// ans: "R" = REYAL (human-made), "A" = AH-EE (AI-generated)
// img: the question image in /images (.jpg, .jpeg, .png, .webp all work, any case)
// reveal: optional extra image shown after answering (leave "" to reuse img)
window.ROUNDS = [
  {
    img: "images/1.jpg",
    ans: "A",
    note: "This is an AI-generated image of Toji Fushiguro, reimagined how he'd look like in real life. If only he were indeed real.🥺",
    reveal: ""
  },
  {
    img: "images/2.jpg",
    ans: "R",
    note: "This is a fanart of Sugawara Koushi from Haikyuu!!",
    reveal: ""
  },
  {
    img: "images/3.jpg",
    ans: "R",
    note: "This is Kousei Yuki, a Japanese actor who once played as Akaashi Keiji in the stage play Hyper Projection Engeki Haikyuu!! \"Shinka no Natsu\"",
    reveal: ""
  },
  {
    img: "images/4.jpg",
    ans: "R",
    note: "This is Yuukei cosplaying as their favourite character Sugawara Koushi last Cosplay Mania 2026.",
    reveal: ""
  },
  {
    img: "images/5.jpg",
    ans: "A",
    note: "This is a screenshot of an AI-generated video found in TikTok",
    reveal: ""
  }
];

window.SHOW = {
  title: "Kwentuhog: A Bedtime Story",
  venue: "GTJ Blackbox Studio, 6th Floor",
  stories: ["Sleep Buddies", "Sagada", "Deadline", "A Day INA: LIVE!"],
  site: "https://www.actavenue.org",
  // backup source for images if the site host misses them
  repo: "TheAngelSabathiel/KwentuhogGame"
};
