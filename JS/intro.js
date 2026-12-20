(() => {
  "use strict";

  // eye.gif 共 19 格、總長 1.26 秒；更換 GIF 時請同步調整。
  const INTRO_OPENING_DURATION_MS = 1260;
  const INTRO_DIALOGUE = {
    speaker: "我",
    defaultImage: "./image/intro/tachie/tachieA-1.png",
    typingSpeedMs: 45,
    finishButton: {
      // 序章對話結尾按鈕文字，可在此修改。
      text: "拿出員工證",
    },
    lines: [
      {
        text: "以前加班到半夜，是為了別人的專案。現在站在這裡，倒也沒什麼不同",
        image: "./image/game/tachie/tachieA-3.png",
      },
      {
        text: "面試時，那位人事部長一直在笑，從頭笑到尾，連講到「我沒什麼特別的優點」的時候也在笑。",
        image: "./image/game/tachie/tachieA-4.png",
      },
      {
        text: "他提到深夜的學校「有一點不太乾淨」，但只要處理掉任何一個，月底就會多給一點錢。",
        image: "./image/game/tachie/tachieA-1.png",
      },
      {
        text: "今天是我要去藝償學校的第一天，希望一切順利。",
        image: "./image/game/tachie/tachieA-6.png",
      },
    ],
  };

  const speaker = document.querySelector("#intro-speaker");
  const dialogue = document.querySelector("#intro-dialogue");
  const continueHint = document.querySelector("#intro-continue");
  const portrait = document.querySelector("#intro-portrait");
  const portraitImage = document.querySelector("#intro-portrait-image");
  const finishButton = document.querySelector("#intro-finish-button");
  const finishText = document.querySelector("#intro-finish-text");
  const scene = document.querySelector("#intro-dialogue-scene");
  const opening = document.querySelector("#intro-eye-opening");
  const openingImage = document.querySelector("#intro-eye-image");
  const nameCard = document.querySelector("#intro-name-card");
  const nameForm = document.querySelector("#intro-name-form");
  const nameInput = document.querySelector("#traveler-name");
  const nameSubmitButton = nameForm.querySelector('button[type="submit"]');

  let lineIndex = 0;
  let isTyping = false;
  let isOpening = true;
  let typingTimer = 0;

  portraitImage.src =
    INTRO_DIALOGUE.lines[0].image ?? INTRO_DIALOGUE.defaultImage;
  finishText.textContent = INTRO_DIALOGUE.finishButton.text;

  function updateControls() {
    const hasNextLine = lineIndex < INTRO_DIALOGUE.lines.length - 1;
    continueHint.hidden = isTyping || !hasNextLine;
    finishButton.hidden = isTyping || hasNextLine;
  }

  function renderLine() {
    const line = INTRO_DIALOGUE.lines[lineIndex];
    dialogue.textContent = "";
    const imageSource = line.image ?? INTRO_DIALOGUE.defaultImage;
    if (portraitImage.getAttribute("src") !== imageSource) {
      portraitImage.src = imageSource;
    }
    portrait.classList.remove("ending-portrait--speaking");
    void portrait.offsetWidth;
    portrait.classList.add("ending-portrait--speaking");
    isTyping = true;
    updateControls();

    const characters = Array.from(line.text);
    let characterIndex = 0;
    window.startDialogueTypingSound();
    const typeNextCharacter = () => {
      if (characterIndex >= characters.length) {
        typingTimer = 0;
        isTyping = false;
        window.stopDialogueTypingSound();
        updateControls();
        return;
      }
      dialogue.textContent += characters[characterIndex];
      characterIndex += 1;
      typingTimer = window.setTimeout(
        typeNextCharacter,
        INTRO_DIALOGUE.typingSpeedMs,
      );
    };
    typeNextCharacter();
  }

  function advanceDialogue() {
    if (isOpening) return;
    if (isTyping) {
      window.clearTimeout(typingTimer);
      typingTimer = 0;
      dialogue.textContent = INTRO_DIALOGUE.lines[lineIndex].text;
      isTyping = false;
      window.stopDialogueTypingSound();
      updateControls();
      return;
    }
    if (lineIndex >= INTRO_DIALOGUE.lines.length - 1) return;
    lineIndex += 1;
    renderLine();
  }

  document
    .querySelector(".intro-dialogue-panel")
    .addEventListener("click", advanceDialogue);

  finishButton.addEventListener("click", () => {
    scene.hidden = true;
    nameCard.hidden = false;
    nameInput.focus();
  });

  nameInput.addEventListener("input", () => {
    const hasName = Boolean(nameInput.value.trim());
    nameSubmitButton.hidden = !hasName;
    nameSubmitButton.disabled = !hasName;
  });

  nameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const travelerName = nameInput.value.trim();
    if (!travelerName) {
      nameInput.focus();
      return;
    }
    sessionStorage.setItem("travelerName", travelerName);
    window.location.href = `./game.html?traveler=${encodeURIComponent(travelerName)}`;
  });

  function startDialogueAfterOpening() {
    window.setTimeout(() => {
      opening.hidden = true;
      isOpening = false;
      speaker.textContent = INTRO_DIALOGUE.speaker;
      renderLine();
    }, INTRO_OPENING_DURATION_MS);
  }

  openingImage.addEventListener("load", startDialogueAfterOpening, {
    once: true,
  });
  openingImage.addEventListener(
    "error",
    () => {
      console.error("[Light the Void] 序章開場動畫載入失敗。");
      opening.hidden = true;
      isOpening = false;
      speaker.textContent = INTRO_DIALOGUE.speaker;
      renderLine();
    },
    { once: true },
  );
  openingImage.src = openingImage.dataset.src;
})();
