(() => {
  const buttonSound = new Audio("./audio/button.mp3");
  const menuSound = new Audio("./audio/sticky.mp3");
  const collectionSound = new Audio("./audio/irregular.mp3");
  const doorSound = new Audio("./audio/door.mp3");
  const screamSound = new Audio("./audio/scream.mp3");
  const startSound = new Audio("./audio/start.mp3");
  const typingSound = new Audio("./audio/type.mp3");
  const effectVolume = 0.75;
  const buttonSelector =
    ".action-button, .text-button, .ending-dialogue-finish, .intro-name-form button, .menu-button";
  let isNavigatingToIntro = false;
  let isTypingSoundActive = false;
  let typingSoundAudioContext = null;

  buttonSound.volume = effectVolume;
  menuSound.volume = effectVolume;
  collectionSound.volume = effectVolume;
  doorSound.volume = effectVolume;
  screamSound.volume = effectVolume;
  typingSound.volume = effectVolume;

  function playSound(audio, label, startTime = 0) {
    audio.currentTime = startTime;
    return audio.play().catch((error) => {
      console.error(`[Light the Void] ${label} 音效播放失敗。`, error);
      return false;
    });
  }

  function amplifyTypingSound() {
    try {
      if (!typingSoundAudioContext) {
        const AudioContextConstructor =
          window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
          throw new Error("Web Audio API is not supported.");
        }

        const audioContext = new AudioContextConstructor();
        const gain = audioContext.createGain();
        const source = audioContext.createMediaElementSource(typingSound);
        gain.gain.value = 1.5;
        source.connect(gain);
        gain.connect(audioContext.destination);
        typingSoundAudioContext = audioContext;
      }
      typingSoundAudioContext.resume().catch((error) => {
        console.error("[Light the Void] 對話打字音效增益啟用失敗。", error);
      });
    } catch (error) {
      console.error("[Light the Void] 對話打字音效增益設定失敗。", error);
    }
  }

  function playDialogueTypingSound() {
    amplifyTypingSound();
    return playSound(typingSound, "對話打字", 1);
  }

  typingSound.addEventListener("ended", () => {
    if (isTypingSoundActive) playDialogueTypingSound();
  });

  window.startDialogueTypingSound = () => {
    isTypingSoundActive = true;
    return playDialogueTypingSound();
  };
  window.stopDialogueTypingSound = () => {
    isTypingSoundActive = false;
    typingSound.pause();
    typingSound.currentTime = 0;
  };

  function playButtonSoundUntilHalf() {
    return new Promise((resolve) => {
      let timeoutId = 0;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        window.clearTimeout(timeoutId);
        buttonSound.removeEventListener("ended", finish);
        buttonSound.removeEventListener("error", finish);
        buttonSound.removeEventListener("abort", finish);
        resolve();
      };

      buttonSound.addEventListener("ended", finish);
      buttonSound.addEventListener("error", finish);
      buttonSound.addEventListener("abort", finish);
      playSound(buttonSound, "按鈕").then((started) => {
        if (started === false) {
          finish();
          return;
        }
        if (finished) return;
        const duration = buttonSound.duration;
        const halfwayDelay =
          Number.isFinite(duration) && duration > 0
            ? duration * 500
            : 150;
        timeoutId = window.setTimeout(finish, halfwayDelay);
      });
    });
  }

  window.playButtonSoundUntilHalf = playButtonSoundUntilHalf;

  document.addEventListener(
    "click",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const startLink = event.target.closest(".play-button");
      if (startLink) {
        const isModifiedClick =
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey;
        if (isModifiedClick) {
          playSound(startSound, "首頁開始");
          return;
        }

        event.preventDefault();
        if (isNavigatingToIntro) return;
        isNavigatingToIntro = true;
        playSound(startSound, "首頁開始").then((started) => {
          window.setTimeout(
            () => window.location.assign(startLink.href),
            started === false ? 0 : 200,
          );
        });
        return;
      }

      const button = event.target.closest(buttonSelector);
      if (!button || button.disabled) return;
      if (button.id === "home-button") return;
      playSound(
        button.matches(".menu-button") ? menuSound : buttonSound,
        "按鈕",
      );
    },
    true,
  );

  window.playCollectionSound = (imageNumber) => {
    if (imageNumber === 4) return playSound(doorSound, "物件 4");
    if (imageNumber === 14) return playSound(screamSound, "物件 14");
    return playSound(collectionSound, "收集物件");
  };
})();
