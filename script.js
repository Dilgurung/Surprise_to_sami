const yesButton = document.getElementById("yesBtn");
const noButton = document.getElementById("noBtn");
const actions = document.getElementById("actions");
const nextAction = document.getElementById("nextAction");
const noPopup = document.getElementById("noPopup");
const popupTitle = document.getElementById("popupTitle");
const popupImage = document.getElementById("popupImage");
const popupYesBtn = document.getElementById("popupYesBtn");
const popupNoBtn = document.getElementById("popupNoBtn");
const popupCloseBtn = document.getElementById("popupCloseBtn");

const sweetMessages = [
  "Yay! I can't wait for our date 💖",
  "Best. Valentine. Ever! 💘",
  "You just made my whole day! 🥰",
  "Forever my favorite person 💕",
];

const sadPopupMessages = [
  "The yes button is still waiting in a tiny tuxedo.",
  "Sad cat filed a complaint with the cuddle union.",
  "I brought confetti and now I’m just holding it awkwardly.",
  "The yes button practiced its smile in the mirror.",
  "My heart is buffering... please click yes.",
  "This no made my plushie sigh dramatically.",
  "It’s giving ‘tragic love story’ energy over here.",
  "The cat lit one (1) candle and it’s getting windy.",
  "I was about to send the cutest playlist. It’s paused.",
  "The yes button is doing push-ups, getting ready for you.",
];

const popupNoMessages = [
  "Still no? The cat is writing a breakup poem in lowercase.",
  "No again? The tiny violins just switched to dramatic mode.",
  "Each no adds one sigh to the soundtrack.",
  "The cat just rage-rolled off the couch.",
  "This no hurt my virtual feelings (they’re very fragile).",
  "The yes button is staring at you like ‘really?’",
  "My dramatic cloak just got longer.",
  "The cat is rehearsing its ‘I’m fine’ speech.",
  "Ok but imagine how cute a yes would look.",
  "The candles are flickering in disappointment.",
  "No inside the popup? That’s bold.",
  "The cat just googled ‘how to be less rejected’.",
  "My heart did a little buffering circle.",
  "I’m adding this no to my sad scrapbook.",
  "The yes button is starting a support group.",
  "This no has been filed under ‘ouch’.",
  "Breaking news: the cat is now a poet.",
  "Dramatic gasp. Curtain falls. Still no.",
  "Even the cookies are a bit sad now.",
  "I’ll just be over here, auditioning for a soap opera.",
];

const sadPopupImages = [
  "https://i.pinimg.com/originals/56/a6/14/56a614261d423da1825452363174c685.gif",
  "https://i.pinimg.com/originals/af/09/9f/af099fc9e5c47ffc12b771cd2e09f1a8.gif",
  "https://media.tenor.com/-DY1sCSEXqUAAAAM/sad-cat.gif",
  "https://c.tenor.com/Mp6_zx-W62UAAAAd/tenor.gif",
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ5NzI4c3h1OTc1eGJndnphdjA2ZXB2Mm81bXdjMTd1M3V3NmtyZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Ev477g37MJORyOWfdG/giphy.gif",
  "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmQ0bXB0cnlvemxxaGRsd2I3bTY5ZGt1eXVzMjQybWptNW9tYm1paSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/KsMT02cXvy0AN7j4Md/giphy.gif",
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ3BybnhzMGJ3NWd0ZnhoNTlmYzJxemd3dWcxODQ2a3Z3Y3NhY3A1NCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/sXv0vaA4331Ti/giphy.gif",
];

const defaultImg = "defaultimg";
const yesGifUrl = "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWRlMjdveHV3bGhxeDRzczB4c2w0dWhjNmJpamdhOW1ucTh4Z2JvZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/T70hpBP1L0N7U0jtkq/giphy.gif";

const imageBag = { items: [], last: null };
const sadMessageBag = { items: [], last: null };
const popupNoMessageBag = { items: [], last: null };

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function nextFromBag(source, bag) {
  if (bag.items.length === 0) {
    bag.items = shuffle([...source]);
    if (bag.items[0] === bag.last && bag.items.length > 1) {
      const swapIndex = Math.floor(Math.random() * (bag.items.length - 1)) + 1;
      [bag.items[0], bag.items[swapIndex]] = [bag.items[swapIndex], bag.items[0]];
    }
  }

  const next = bag.items.shift();
  bag.last = next;
  return next;
}

function showPopup(message) {
  popupTitle.textContent = message;
  noPopup.hidden = false;
}

function hidePopup() {
  noPopup.hidden = true;
}

yesButton.addEventListener("click", () => {
  hidePopup();
  actions.hidden = true;
  nextAction.hidden = false;
  const homeGif = document.getElementById(defaultImg);
  homeGif.src = yesGifUrl;
  showImage(defaultImg);
  if (window.audioPlayer && typeof window.audioPlayer.setSource === "function") {
    window.audioPlayer.setSource("happy.mp3");
  }
});

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

const triggerNoPopup = (messages, messageBag) => {
  popupImage.src = nextFromBag(sadPopupImages, imageBag);
  showPopup(nextFromBag(messages, messageBag));
};

noButton.addEventListener("click", () => {
  triggerNoPopup(sadPopupMessages, sadMessageBag);
});
noButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  triggerNoPopup(sadPopupMessages, sadMessageBag);
});

popupYesBtn.addEventListener("click", () => {
  hidePopup();
  actions.hidden = true;
  nextAction.hidden = false;
  const homeGif = document.getElementById(defaultImg);
  homeGif.src = yesGifUrl;
  showImage(defaultImg);
  if (window.audioPlayer && typeof window.audioPlayer.setSource === "function") {
    window.audioPlayer.setSource("happy.mp3");
  }
});

popupNoBtn.addEventListener("click", () => {
  triggerNoPopup(popupNoMessages, popupNoMessageBag);
});

popupCloseBtn.addEventListener("click", () => {
  hidePopup();
});

function showImage(id) {
  const allImages = document.querySelectorAll(".gifs img");
  allImages.forEach((img) => {
    img.hidden = true;
  });
  document.getElementById(id).hidden = false;
}