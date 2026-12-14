(() => {
  "use strict";

  const DIALOGUE = {
    speakers: {
      player: { name: "玩家", image: "./image/game/tachie/tachieA-5.png" },
      director: {
        name: "人事部主任 雲冥",
        image: "./image/game/tachie/tachieB-7.png",
      },
    },
    lines: [
      {
        speaker: "player",
        text: "雲冥,醒醒。",
        images: { player: "./image/game/tachie/tachieA-6.png" },
      },
      {
        speaker: "director",
        text: "......頭好痛......",
        images: { director: "./image/game/tachie/tachieB-7.png" },
      },
      {
        speaker: "player",
        text: "你終於醒了。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "{暱稱}? 你怎麼會......",
        images: { director: "./image/game/tachie/tachieB-7.png" },
      },
      {
        speaker: "player",
        text: "你讓我很失望。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "什麼?",
        images: { director: "./image/game/tachie/tachieB-7.png" },
      },
      {
        speaker: "player",
        text: "從哪裡跌倒從哪裡站起的呀,你說的啊,你怎麼自己也沒辦到。",
        images: { player: "./image/game/tachie/tachieA-7.png" },
      },
      {
        speaker: "director",
        text: "你....?!",
        images: { director: "./image/game/tachie/tachieB-6.png" },
      },
      {
        speaker: "player",
        text: "嗯...我想起來了。你並沒有錯,你已經做的很好了,亂攬責任可不是負責任的意思。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "可是你.....",
        images: { director: "./image/game/tachie/tachieB-6.png" },
      },
      {
        speaker: "player",
        text: "是我自己衝進去的,那是我的選擇。再來一次,我應該也會那麼選擇,你不用替我的選擇承擔代價。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "可是如果我再多做一點......再多做好一點,你是不是就不會.....",
        images: { director: "./image/game/tachie/tachieB-6.png" },
      },
      {
        speaker: "player",
        text: "我知道,我看到你寫的卡片了。",
        images: { player: "./image/game/tachie/tachieA-6.png" },
      },
      {
        speaker: "director",
        text: "......你看到了啊。寫得很難看吧。",
        images: { director: "./image/game/tachie/tachieB-4.png" },
      },
      {
        speaker: "player",
        text: "很難看,字都糊了。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "糊了就糊了,糊了你不也還是把他看完了",
        images: { director: "./image/game/tachie/tachieB-6.png" },
      },
      {
        speaker: "player",
        text: "嗯。看完了。",
        images: { player: "./image/game/tachie/tachieA-6.png" },
      },
      {
        speaker: "director",
        text: "等等,你的手......",
        images: { director: "./image/game/tachie/tachieB-7.png" },
      },
      {
        speaker: "player",
        text: "剛剛受了點傷，力氣用光了。而且我本來,就不該在這裡留這麼久。",
        images: { player: "./image/game/tachie/tachieA-6.png" },
      },
      {
        speaker: "director",
        text: "你又要走了嗎...?",
        images: { director: "./image/game/tachie/tachieB-7.png" },
      },
      {
        speaker: "player",
        text: "你還記得嗎?你說過,以後你走在我旁邊,我就不會摔了。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "......我說過這種話嗎。",
        images: { director: "./image/game/tachie/tachieB-7.png" },
      },
      {
        speaker: "player",
        text: "你小時候說的,我可記得很清楚。所以這麼多年,你一直都在我旁邊。可是我自己跑太快,讓你追不上。",
        images: { player: "./image/game/tachie/tachieA-6.png" },
      },
      {
        speaker: "director",
        text: "你真的很讓人操心。",
        images: { director: "./image/game/tachie/tachieB-5.png" },
      },
      {
        speaker: "player",
        text: "嗯,我知道。所以......",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "player",
        text: "你要好好照顧自己。下班之後,記得回家睡覺。別再讓我失望了,好嗎?",
        images: { player: "./image/game/tachie/tachieA-6.png" },
      },
      {
        speaker: "director",
        text: "......好。",
        images: { director: "./image/game/tachie/tachieB-5.png" },
      },
      {
        speaker: "player",
        text: "謝謝你,大傻子。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "你才傻....",
        images: { director: "./image/game/tachie/tachieB-4.png" },
      },
    ],
  };
  const CONFIG = {
    typingSpeedMs: 45,
    dialogueHoldMs: 2000,
    fadeDurationMs: 1600,
    // Boss 與判定線共用的中心座標，可按素材構圖調整。
    bossCenter: { x: "50%", y: "50%" },
    introBackgroundDurationMs: 5000,
    bossArrivalDurationMs: 1200,
    bossBounceDurationMs: 480,
    bossIntroTransitionDelayMs: 1000,
    bossIntroShakeDurationMs: 700,
    bossIntroShakeLeadMs: 350,
    bossAttackDurationMs: 850,
    bossHitSound: {
      source: "./audio/boss.mp3",
      startingGain: 1.5,
      finalGain: 3.5,
    },
    bossAttackFlash: {
      color: "rgb(212, 60, 144)",
      opacity: 0.4,
      gradientRange: "35%",
      blinkCount: 2,
      blinkDurationMs: 600,
    },
    playerHitDurationMs: 720,
    bossDefeatDurationMs: 1200,
    bossDefeatStarDurationMs: 720,
    // angle 從右方順時針計算；radius 是場景短邊的比例，rotation 是圖示角度。
    bossPatterns: [
      {
        startAngle: 0,
        direction: 1,
        speedDegreesPerSecond: 70,
        targets: [{ angle: 270, radius: 0.4, rotation: 0 }],
        successToleranceDegrees: 25,
      },
      {
        startAngle: 180,
        direction: -1,
        speedDegreesPerSecond: 100,
        targets: [
          { angle: 0, radius: 0.52, rotation: 0 },
          { angle: 180, radius: 0.52, rotation: 180 },
        ],
        successToleranceDegrees: 20,
      },
      {
        startAngle: 55,
        direction: 1,
        speedDegreesPerSecond: 130,
        targetRotation: 180,
        targets: [
          { angle: 0, radius: 0.46, rotation: 0 },
          { angle: 90, radius: 0.46, rotation: 90 },
          { angle: 180, radius: 0.46, rotation: 180 },
        ],
        successToleranceDegrees: 15,
      },
      {
        startAngle: 305,
        direction: -1,
        speedDegreesPerSecond: 160,
        targetRotation: 45,
        targets: [
          { angle: 0, radius: 0.4, rotation: 0 },
          { angle: 90, radius: 0.4, rotation: 90 },
          { angle: 180, radius: 0.4, rotation: 180 },
          { angle: 270, radius: 0.4, rotation: 270 },
        ],
        successToleranceDegrees: 10,
      },
    ],
    layout: {
      portraitA: { left: "4%", bottom: "24%", width: "34%", height: "70%" },
      portraitB: {
        right: "4%",
        bottom: "24%",
        width: "34%",
        height: "70%",
      },
      panel: { left: "7%", bottom: "4%", width: "86%" },
    },
  };
  const dialogueScene = document.querySelector("#ending-dialogue-scene");
  const bossScreen = document.querySelector("#ending-boss-screen");
  const bossScene = document.querySelector("#ending-boss-scene");
  const bossImage = document.querySelector("#ending-boss");
  let introCharacter = document.querySelector("#ending-intro-character");
  const targetLayer = document.querySelector("#ending-target-layer");
  const starline = document.querySelector("#ending-starline");
  const hitStar = document.querySelector("#ending-hit-star");
  const bossDefeatStar = document.querySelector("#ending-boss-defeat-star");
  const hitRing = document.querySelector("#ending-hit-ring");
  const bossHealth = document.querySelector("#ending-boss-health");
  const bossHealthFill = document.querySelector("#ending-boss-health-fill");
  const bossBgm = new Audio("./audio/bossBGM.mp3");
  bossBgm.loop = true;
  bossBgm.preload = "auto";
  const memoryBgm = new Audio("./audio/memory.mp3");
  memoryBgm.loop = true;
  memoryBgm.preload = "auto";
  const MEMORY_BGM_GAIN = 3;
  const bossHitAudio = new Audio(CONFIG.bossHitSound.source);
  bossHitAudio.preload = "auto";
  const bossAttackVignette = document.querySelector(
    "#ending-boss-damage-vignette",
  );
  const bossPrompt = document.querySelector("#ending-boss-prompt");
  const instructionsScreen = document.querySelector(
    "#ending-boss-instructions",
  );
  const startButton = document.querySelector("#ending-boss-start-button");
  const dialoguePanel = document.querySelector("#ending-dialogue-panel");
  const speakerElement = document.querySelector("#ending-speaker");
  const dialogueElement = document.querySelector("#ending-dialogue");
  const continueElement = document.querySelector("#ending-continue");
  const portraitA = document.querySelector("#ending-portrait-a");
  const portraitB = document.querySelector("#ending-portrait-b");
  const portraitAImage = portraitA.querySelector("img");
  const portraitBImage = portraitB.querySelector("img");
  const fadeOverlay = document.querySelector("#ending-fade-overlay");
  const finalScreen = document.querySelector("#final-ending-screen");
  const pauseOverlay = document.querySelector("#pause-overlay");
  const pauseButton = document.querySelector("#ending-pause-button");
  const pauseCard = pauseOverlay.querySelector(".pause-card");
  const pauseMenuArt = pauseOverlay.querySelector(".menu-art");
  const hud = pauseButton.closest(".hud");
  const finalEndingArt = document.querySelector("#final-ending-art");
  const BOSS_HEALTH = CONFIG.bossPatterns.length;
  const bossDefeatStarDelayMs = Math.max(
    CONFIG.bossDefeatDurationMs - CONFIG.bossDefeatStarDurationMs,
    0,
  );
  const bossAttackFlashEffect = CONFIG.bossAttackFlash;
  const bossAttackFlashCycleMs =
    bossAttackFlashEffect.blinkCount > 0
      ? bossAttackFlashEffect.blinkDurationMs / bossAttackFlashEffect.blinkCount
      : bossAttackFlashEffect.blinkDurationMs;

  const travelerName =
    new URLSearchParams(window.location.search).get("traveler")?.trim() ||
    sessionStorage.getItem("travelerName")?.trim();
  if (travelerName) DIALOGUE.speakers.player.name = travelerName;

  Object.assign(portraitA.style, CONFIG.layout.portraitA);
  Object.assign(portraitB.style, CONFIG.layout.portraitB);
  Object.assign(dialoguePanel.style, CONFIG.layout.panel);
  bossScene.style.setProperty("--boss-center-x", CONFIG.bossCenter.x);
  bossScene.style.setProperty("--boss-center-y", CONFIG.bossCenter.y);
  bossAttackVignette.style.setProperty(
    "--health-flash-cycle-duration",
    `${bossAttackFlashCycleMs}ms`,
  );
  bossAttackVignette.style.setProperty(
    "--health-flash-count",
    String(bossAttackFlashEffect.blinkCount),
  );
  bossAttackVignette.style.setProperty(
    "--damage-vignette-color",
    bossAttackFlashEffect.color,
  );
  bossAttackVignette.style.setProperty(
    "--damage-vignette-opacity",
    String(bossAttackFlashEffect.opacity),
  );
  bossAttackVignette.style.setProperty(
    "--damage-vignette-gradient-range",
    bossAttackFlashEffect.gradientRange,
  );
  bossImage.style.setProperty(
    "--boss-defeat-duration",
    `${CONFIG.bossDefeatDurationMs}ms`,
  );
  bossDefeatStar.style.setProperty(
    "--boss-defeat-star-duration",
    `${CONFIG.bossDefeatStarDurationMs}ms`,
  );
  bossDefeatStar.style.setProperty(
    "--boss-defeat-star-delay",
    `${bossDefeatStarDelayMs}ms`,
  );
  bossImage.style.setProperty(
    "--boss-arrival-duration",
    `${CONFIG.bossArrivalDurationMs}ms`,
  );
  bossScene.style.setProperty(
    "--boss-background-duration",
    `${CONFIG.introBackgroundDurationMs}ms`,
  );
  bossImage.style.setProperty(
    "--boss-bounce-duration",
    `${CONFIG.bossBounceDurationMs}ms`,
  );
  bossScene.style.setProperty(
    "--boss-intro-shake-duration",
    `${CONFIG.bossIntroShakeDurationMs}ms`,
  );
  bossScene.style.setProperty(
    "--boss-intro-shake-delay",
    `${Math.max(CONFIG.bossArrivalDurationMs - CONFIG.bossIntroShakeLeadMs, 0)}ms`,
  );
  portraitAImage.src = DIALOGUE.speakers.player.image;
  portraitBImage.src = DIALOGUE.speakers.director.image;

  let state = "background-pan";
  let pausedFromState = "background-pan";
  let dialogueIndex = 0;
  let dialogueTimerId = 0;
  let endingOutroTimerId = 0;
  let endingFadeTimerId = 0;
  let endingFadeRemainingMs = CONFIG.fadeDurationMs;
  let endingFadeTimerStartedAt = 0;
  let pauseReadyTimerId = 0;
  let bossIntroTransitionTimerId = 0;
  let bossIntroTransitionRemainingMs = CONFIG.bossIntroTransitionDelayMs;
  let bossIntroTransitionStartedAt = 0;
  let bossFirstLanding = false;
  let bossIntroBounceComplete = false;
  let introBackgroundStopped = false;
  let introCharacterFrozen = false;
  let pauseMenuReplay = 0;
  let isDialogueTyping = false;
  let resumeDialogueTyping = null;
  let bossFrameId = 0;
  let bossHitAudioContext = null;
  let bossHitAudioGain = null;
  let memoryBgmContext = null;
  let bossAttackFlashTimerId = 0;
  let previousBossFrameTime = 0;
  let bossPatternIndex = 0;
  let bossAngle = 0;
  let bossDirection = 1;
  let bossPhaseElapsedMs = 0;
  let activeBossPattern = null;
  let bossAttackMode = "mouse";
  let arduinoPort = null;
  let arduinoReader = null;
  let arduinoSerialBuffer = "";
  let arduinoAttackArmed = true;

  function updateBossModeUi() {
    // Boss 操作由目前偵測到的裝置自動決定，不再顯示模式選擇控制項。
  }

  function setBossAttackMode(mode) {
    if (!["mouse", "arduino"].includes(mode)) return;
    bossAttackMode = mode;
    arduinoAttackArmed = true;
    updateBossModeUi();
    if (bossAttackMode === "mouse") {
      bossPrompt.textContent =
        activeBossPattern && state === "battle"
          ? "光芒對齊眼睛時，點擊畫面攻擊"
          : "判定線進入亮區時，點擊畫面攻擊";
    } else if (arduinoPort) {
      bossPrompt.textContent = "用手電筒照亮光敏電阻以攻擊";
    } else {
      bossPrompt.textContent = "請先連接 Arduino 光敏電阻";
    }
  }

  function processArduinoSerialLine(rawLine) {
    const line = rawLine.trim().toUpperCase();
    if (!line) return;

    if (["ATTACK", "H", "1", "LIGHT_ON"].includes(line)) {
      if (!arduinoAttackArmed) return;
      arduinoAttackArmed = false;
      updateBossModeUi();
      if (bossAttackMode === "arduino") attackBoss();
      return;
    }

    if (["READY", "L", "0", "LIGHT_OFF"].includes(line)) {
      arduinoAttackArmed = true;
      updateBossModeUi();
    }
  }

  async function openArduinoPort(port) {
    if (!port || arduinoPort === port) return;

    try {
      await port.open({ baudRate: 9600 });
      arduinoPort = port;
      arduinoSerialBuffer = "";
      arduinoAttackArmed = true;
      setBossAttackMode("arduino");

      arduinoReader = arduinoPort.readable.getReader();
      const decoder = new TextDecoder();
      while (arduinoPort === port && arduinoReader) {
        const { value, done } = await arduinoReader.read();
        if (done) break;
        arduinoSerialBuffer += decoder.decode(value, { stream: true });
        const lines = arduinoSerialBuffer.split(/\r?\n/);
        arduinoSerialBuffer = lines.pop() || "";
        lines.forEach(processArduinoSerialLine);
      }
    } catch (error) {
      console.error("[Light the Void] Arduino 自動連線失敗。", error);
      setBossAttackMode("mouse");
    } finally {
      if (arduinoPort === port) {
        if (arduinoReader) {
          try {
            arduinoReader.releaseLock();
          } catch (error) {
            console.error("[Light the Void] Arduino Reader 釋放失敗。", error);
          }
        }
        arduinoReader = null;
        arduinoPort = null;
        arduinoAttackArmed = true;
        setBossAttackMode("mouse");
      }
    }
  }

  async function detectAndConnectArduino() {
    setBossAttackMode("mouse");
    if (!("serial" in navigator) || typeof navigator.serial.getPorts !== "function") {
      return;
    }

    try {
      const ports = await navigator.serial.getPorts();
      if (ports.length > 0) {
        await openArduinoPort(ports[0]);
      }
    } catch (error) {
      console.error("[Light the Void] Arduino 裝置偵測失敗。", error);
      setBossAttackMode("mouse");
    }
  }

  async function connectArduinoFromStartButton() {
    if (!("serial" in navigator)) {
      setBossAttackMode("mouse");
      return;
    }

    if (arduinoPort) {
      setBossAttackMode("arduino");
      return;
    }

    try {
      if (typeof navigator.serial.requestPort !== "function") {
        setBossAttackMode("mouse");
        return;
      }

      const port = await navigator.serial.requestPort();
      openArduinoPort(port);
    } catch (error) {
      if (error?.name !== "NotFoundError") {
        console.error("[Light the Void] 無法連接 Arduino。", error);
      }
      setBossAttackMode("mouse");
    }
  }

  function playBossBgm() {
    bossBgm.play().catch((error) => {
      console.error("[Light the Void] Boss 背景音樂播放失敗。", error);
    });
  }

  function playMemoryBgm() {
    try {
      if (!memoryBgmContext) {
        const AudioContextConstructor =
          window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
          throw new Error("Web Audio API is not supported.");
        }

        const audioContext = new AudioContextConstructor();
        const gain = audioContext.createGain();
        const source = audioContext.createMediaElementSource(memoryBgm);
        gain.gain.value = MEMORY_BGM_GAIN;
        source.connect(gain);
        gain.connect(audioContext.destination);
        memoryBgmContext = audioContext;
      }

      memoryBgmContext.resume().catch((error) => {
        console.error("[Light the Void] 回憶音樂增益啟用失敗。", error);
      });
    } catch (error) {
      console.error("[Light the Void] 回憶音樂增益設定失敗。", error);
    }

    memoryBgm.play().catch((error) => {
      console.error("[Light the Void] 回憶音樂播放失敗。", error);
    });
  }

  function renderState() {
    const activeState = state === "paused" ? pausedFromState : state;
    instructionsScreen.hidden = activeState !== "instructions";
    bossScreen.hidden = ![
      "background-pan",
      "boss-arrival",
      "instructions",
      "battle",
      "hit",
      "boss-attack",
      "boss-defeat",
    ].includes(activeState);
    bossScene.classList.toggle(
      "ending-boss-scene--intro",
      ["background-pan", "boss-arrival"].includes(activeState),
    );
    bossScene.classList.toggle(
      "ending-boss-scene--travel",
      activeState === "background-pan",
    );
    bossScene.classList.toggle(
      "ending-boss-scene--shaking",
      activeState === "boss-arrival",
    );
    introCharacter.hidden = !["background-pan", "boss-arrival"].includes(
      activeState,
    );
    bossPrompt.hidden = ![
      "battle",
      "hit",
      "boss-attack",
      "boss-defeat",
    ].includes(activeState);
    dialogueScene.hidden = activeState !== "dialogue";
    fadeOverlay.hidden = activeState !== "ending-fade";
    finalScreen.hidden = !["final-animation", "final"].includes(activeState);
    finalScreen.classList.toggle(
      "final-ending-screen--animating",
      activeState === "final-animation",
    );
    finalScreen.classList.toggle(
      "final-ending-screen--paused",
      state === "paused" && pausedFromState === "final-animation",
    );
    pauseOverlay.hidden = state !== "paused";
    hud.hidden = ![
      "background-pan",
      "instructions",
      "boss-arrival",
      "battle",
      "hit",
      "boss-attack",
      "boss-defeat",
      "dialogue",
      "final-animation",
      "final",
    ].includes(activeState);
    starline.hidden = activeState !== "battle";
    targetLayer.hidden = activeState !== "battle";
    hitStar.hidden = !["hit", "boss-defeat"].includes(activeState);
    bossDefeatStar.hidden = activeState !== "boss-defeat";
    hitRing.hidden = !["hit", "boss-defeat"].includes(activeState);
    bossDefeatStar.classList.toggle(
      "ending-boss-defeat-star--active",
      activeState === "boss-defeat",
    );
    bossImage.classList.toggle(
      "ending-boss--attacking",
      activeState === "boss-attack",
    );
    bossImage.classList.toggle(
      "ending-boss--defeating",
      activeState === "boss-defeat",
    );
    bossImage.classList.toggle(
      "ending-boss--arriving",
      activeState === "boss-arrival" && !bossFirstLanding,
    );
    bossImage.classList.toggle(
      "ending-boss--bouncing",
      activeState === "boss-arrival" && bossFirstLanding,
    );
    bossScene.classList.toggle("ending-boss-scene--paused", state === "paused");
    if (activeState === "boss-attack") {
      bossImage.style.setProperty(
        "--boss-attack-offset",
        `${bossPhaseOffset()}px`,
      );
    } else if (activeState !== "paused") {
      bossImage.style.setProperty("--boss-attack-offset", "0px");
    }
  }

  function freezeIntroCharacter() {
    if (!introBackgroundStopped || introCharacterFrozen) return;
    if (
      introCharacter instanceof HTMLImageElement &&
      (!introCharacter.complete || introCharacter.naturalWidth === 0)
    ) {
      introCharacter.addEventListener("load", freezeIntroCharacter, {
        once: true,
      });
      return;
    }
    if (!(introCharacter instanceof HTMLImageElement)) return;

    const frozenCharacter = document.createElement("canvas");
    frozenCharacter.id = introCharacter.id;
    frozenCharacter.className = introCharacter.className;
    frozenCharacter.style.cssText = introCharacter.style.cssText;
    frozenCharacter.width = introCharacter.naturalWidth;
    frozenCharacter.height = introCharacter.naturalHeight;
    frozenCharacter.setAttribute("aria-hidden", "true");
    const context = frozenCharacter.getContext("2d");
    if (!context) {
      console.error("[Light the Void] 無法定格結尾進場角色動畫。");
      return;
    }
    context.drawImage(
      introCharacter,
      0,
      0,
      frozenCharacter.width,
      frozenCharacter.height,
    );
    introCharacter.replaceWith(frozenCharacter);
    introCharacter = frozenCharacter;
    introCharacterFrozen = true;
  }

  function clearBossIntroTransition() {
    window.clearTimeout(bossIntroTransitionTimerId);
    bossIntroTransitionTimerId = 0;
    bossIntroTransitionRemainingMs = CONFIG.bossIntroTransitionDelayMs;
    bossIntroTransitionStartedAt = 0;
  }

  function scheduleBossIntroTransition() {
    if (
      bossIntroTransitionTimerId ||
      state !== "boss-arrival" ||
      !bossIntroBounceComplete
    ) {
      return;
    }
    bossIntroTransitionStartedAt = performance.now();
    bossIntroTransitionTimerId = window.setTimeout(() => {
      bossIntroTransitionTimerId = 0;
      bossIntroTransitionStartedAt = 0;
      bossIntroTransitionRemainingMs = CONFIG.bossIntroTransitionDelayMs;
      if (state !== "boss-arrival") return;
      state = "instructions";
      renderState();
    }, bossIntroTransitionRemainingMs);
  }

  function getTargetAngle(target) {
    const targetBounds = target.getBoundingClientRect();
    const bossBounds = bossImage.getBoundingClientRect();
    const deltaX =
      targetBounds.left +
      targetBounds.width / 2 -
      (bossBounds.left + bossBounds.width / 2);
    const deltaY =
      targetBounds.top +
      targetBounds.height / 2 -
      (bossBounds.top + bossBounds.height / 2);
    return normalizeAngle((Math.atan2(deltaY, deltaX) * 180) / Math.PI);
  }

  function updateBossHealth() {
    const remaining = BOSS_HEALTH - bossPatternIndex;
    bossHealthFill.style.width = `${(remaining / BOSS_HEALTH) * 100}%`;
    bossHealth.setAttribute("aria-valuemax", String(BOSS_HEALTH));
    bossHealth.setAttribute("aria-valuenow", String(remaining));
  }

  function normalizeAngle(angle) {
    return ((angle % 360) + 360) % 360;
  }

  function isInSuccessRange(angle, targetAngle, toleranceDegrees) {
    const normalizedAngle = normalizeAngle(angle);
    return [0, 90, 180, 270].some((quarterTurn) => {
      const target = normalizeAngle(targetAngle + quarterTurn);
      const difference = Math.abs(normalizedAngle - target);
      return Math.min(difference, 360 - difference) <= toleranceDegrees;
    });
  }

  function setBossAngle() {
    starline.style.setProperty("--aim-angle", `${bossAngle}deg`);
  }

  function positionBossTargets(pattern) {
    const sceneBounds = bossScene.getBoundingClientRect();
    const bossBounds = bossImage.getBoundingClientRect();
    const centerX =
      ((bossBounds.left + bossBounds.width / 2 - sceneBounds.left) /
        sceneBounds.width) *
      100;
    const centerY =
      ((bossBounds.top + bossBounds.height / 2 - sceneBounds.top) /
        sceneBounds.height) *
      100;
    const radiusScale = Math.min(sceneBounds.width, sceneBounds.height);

    Array.from(targetLayer.children).forEach((target, index) => {
      const { angle, radius } = pattern.targets[index];
      const radiusPx = radiusScale * radius;
      const targetAngle = angle + (pattern.targetRotation || 0);
      const radians = (targetAngle * Math.PI) / 180;
      const x =
        centerX + (Math.cos(radians) * radiusPx * 100) / sceneBounds.width;
      const y =
        centerY + (Math.sin(radians) * radiusPx * 100) / sceneBounds.height;
      target.style.setProperty("--target-x", `${x}%`);
      target.style.setProperty("--target-y", `${y}%`);
    });
  }

  function setBossPattern() {
    const pattern = CONFIG.bossPatterns[bossPatternIndex];
    activeBossPattern = pattern;
    bossAngle = normalizeAngle(pattern.startAngle);
    bossDirection = pattern.direction;
    bossPhaseElapsedMs = 0;
    targetLayer.dataset.stage = String(bossPatternIndex + 1);
    if (bossAttackMode === "arduino") {
      bossPrompt.textContent = arduinoPort
        ? "用手電筒照亮光敏電阻以攻擊"
        : "請先連接 Arduino 光敏電阻";
    } else {
      bossPrompt.textContent = "光芒對齊眼睛時，點擊畫面攻擊";
    }
    targetLayer.replaceChildren(
      ...pattern.targets.map(({ rotation }) => {
        const target = document.createElement("img");
        target.className = "ending-target";
        target.src = "./image/game/light/target.gif";
        target.alt = "";
        target.setAttribute("aria-hidden", "true");
        target.style.setProperty(
          "--target-rotation",
          `${rotation + (pattern.targetRotation || 0)}deg`,
        );
        return target;
      }),
    );
    positionBossTargets(pattern);
    setBossAngle();
  }

  function stopBossLoop() {
    window.cancelAnimationFrame(bossFrameId);
    bossFrameId = 0;
    previousBossFrameTime = 0;
  }

  function flashBossAttack() {
    window.clearTimeout(bossAttackFlashTimerId);
    bossAttackVignette.classList.remove("damage-vignette--flash");
    void bossAttackVignette.offsetWidth;
    bossAttackVignette.classList.add("damage-vignette--flash");
    bossAttackFlashTimerId = window.setTimeout(() => {
      bossAttackFlashTimerId = 0;
      bossAttackVignette.classList.remove("damage-vignette--flash");
    }, bossAttackFlashEffect.blinkDurationMs);
  }

  function playBossHitSound() {
    const stageProgress = bossPatternIndex / Math.max(BOSS_HEALTH - 1, 1);
    const stageGain =
      CONFIG.bossHitSound.startingGain +
      (CONFIG.bossHitSound.finalGain - CONFIG.bossHitSound.startingGain) *
        stageProgress;
    try {
      if (!bossHitAudioContext) {
        const AudioContextConstructor =
          window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
          throw new Error("Web Audio API is not supported.");
        }

        const audioContext = new AudioContextConstructor();
        bossHitAudioGain = audioContext.createGain();
        const source = audioContext.createMediaElementSource(bossHitAudio);
        bossHitAudioGain.gain.value = stageGain;
        source.connect(bossHitAudioGain);
        bossHitAudioGain.connect(audioContext.destination);
        bossHitAudioContext = audioContext;
      } else {
        bossHitAudioGain.gain.setValueAtTime(
          stageGain,
          bossHitAudioContext.currentTime,
        );
      }
      bossHitAudioContext.resume().catch((error) => {
        console.error("[Light the Void] Boss 受擊音效增益啟用失敗。", error);
      });
    } catch (error) {
      console.error("[Light the Void] Boss 受擊音效增益設定失敗。", error);
    }

    bossHitAudio.currentTime = 0;
    bossHitAudio.play().catch((error) => {
      console.error("[Light the Void] Boss 受擊音效播放失敗。", error);
    });
  }

  function startBossLoop() {
    if (bossFrameId) return;
    previousBossFrameTime = 0;
    const update = (timestamp) => {
      bossFrameId = 0;
      if (!["battle", "hit", "boss-attack", "boss-defeat"].includes(state))
        return;
      const deltaMs = previousBossFrameTime
        ? Math.min(timestamp - previousBossFrameTime, 50)
        : 0;
      previousBossFrameTime = timestamp;

      if (state === "battle") {
        const pattern = CONFIG.bossPatterns[bossPatternIndex];
        bossAngle = normalizeAngle(
          bossAngle +
            bossDirection * pattern.speedDegreesPerSecond * (deltaMs / 1000),
        );
        setBossAngle();
      } else {
        bossPhaseElapsedMs += deltaMs;
        if (state === "boss-attack") {
          bossImage.style.setProperty(
            "--boss-attack-offset",
            `${bossPhaseOffset()}px`,
          );
          if (bossPhaseElapsedMs >= CONFIG.bossAttackDurationMs) {
            state = "battle";
            bossImage.style.setProperty("--boss-attack-offset", "0px");
            bossAngle = normalizeAngle(activeBossPattern.startAngle);
            setBossAngle();
            renderState();
          }
        } else if (
          state === "hit" &&
          bossPhaseElapsedMs >= CONFIG.playerHitDurationMs
        ) {
          state = "battle";
          if (targetLayer.childElementCount === 0) setBossPattern();
          renderState();
        } else if (
          state === "boss-defeat" &&
          bossPhaseElapsedMs >= CONFIG.bossDefeatDurationMs
        ) {
          beginDialogue();
          return;
        }
      }

      bossFrameId = window.requestAnimationFrame(update);
    };
    bossFrameId = window.requestAnimationFrame(update);
  }

  function bossPhaseOffset() {
    const progress = Math.min(
      bossPhaseElapsedMs / CONFIG.bossAttackDurationMs,
      1,
    );
    return Math.sin(progress * Math.PI) * bossScene.clientHeight * 0.22;
  }

  function startBossBattle() {
    bossPatternIndex = 0;
    updateBossHealth();
    hitStar.classList.remove("ending-hit-star--active");
    hitRing.classList.remove("ending-hit-ring--active");
    bossBgm.currentTime = 0;
    playBossBgm();
    state = "battle";
    renderState();
    setBossPattern();
    startBossLoop();
  }

  function attackBoss() {
    if (state !== "battle") return;
    const pattern = CONFIG.bossPatterns[bossPatternIndex];
    const targetToRemove = Array.from(targetLayer.children).find((target) =>
      isInSuccessRange(
        bossAngle,
        getTargetAngle(target),
        pattern.successToleranceDegrees,
      ),
    );
    if (!targetToRemove) {
      state = "boss-attack";
      bossPhaseElapsedMs = 0;
      flashBossAttack();
      bossPrompt.textContent = "再試一次!";
      renderState();
      return;
    }

    playBossHitSound();
    targetToRemove.remove();
    bossDirection *= -1;
    const stageCleared = targetLayer.childElementCount === 0;
    if (!stageCleared) {
      bossPrompt.textContent = "命中！";
      renderState();
      return;
    }

    bossPatternIndex += 1;
    updateBossHealth();
    state = bossPatternIndex >= BOSS_HEALTH ? "boss-defeat" : "hit";
    bossPhaseElapsedMs = 0;
    if (state === "boss-defeat") {
      bossPrompt.textContent = "Boss 即將被擊敗！";
    } else {
      bossPrompt.textContent = "階段完成！";
    }
    hitStar.style.setProperty("--hit-angle", `${bossAngle}deg`);
    bossDefeatStar.style.setProperty("--hit-angle", `${bossAngle}deg`);
    hitStar.classList.remove("ending-hit-star--active");
    hitRing.classList.remove("ending-hit-ring--active");
    void hitStar.offsetWidth;
    hitStar.classList.add("ending-hit-star--active");
    hitRing.classList.add("ending-hit-ring--active");
    renderState();
  }

  function beginDialogue() {
    stopBossLoop();
    bossBgm.pause();
    bossBgm.currentTime = 0;
    memoryBgm.currentTime = 0;
    playMemoryBgm();
    state = "dialogue";
    dialogueIndex = 0;
    renderState();
    renderDialogueLine();
  }

  function clearDialogueTimer() {
    window.clearTimeout(dialogueTimerId);
    dialogueTimerId = 0;
    window.stopDialogueTypingSound();
  }

  function clearEndingTimers() {
    window.clearTimeout(endingOutroTimerId);
    window.clearTimeout(endingFadeTimerId);
    endingOutroTimerId = 0;
    endingFadeTimerId = 0;
    endingFadeRemainingMs = CONFIG.fadeDurationMs;
    endingFadeTimerStartedAt = 0;
    fadeOverlay.classList.remove("ending-fade-overlay--active");
    fadeOverlay.hidden = true;
  }

  function getDialogueText(line) {
    return line.text.replace(/\{暱稱\}/g, () => DIALOGUE.speakers.player.name);
  }

  function updateDialogueControls() {
    continueElement.hidden =
      isDialogueTyping || dialogueIndex >= DIALOGUE.lines.length - 1;
  }

  function beginEndingFade() {
    endingOutroTimerId = 0;
    if (state !== "dialogue") return;
    state = "ending-fade";
    renderState();
    endingFadeRemainingMs = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? 1
      : CONFIG.fadeDurationMs;
    window.requestAnimationFrame(() => {
      if (state !== "ending-fade") return;
      fadeOverlay.classList.add("ending-fade-overlay--active");
      scheduleEndingFadeCompletion();
    });
  }

  function scheduleEndingFadeCompletion() {
    endingFadeTimerStartedAt = performance.now();
    endingFadeTimerId = window.setTimeout(() => {
      endingFadeTimerId = 0;
      endingFadeTimerStartedAt = 0;
      if (state !== "ending-fade") return;
      state = "final-animation";
      renderState();
    }, endingFadeRemainingMs);
  }

  function scheduleEndingFade() {
    if (dialogueIndex !== DIALOGUE.lines.length - 1) return;
    window.clearTimeout(endingOutroTimerId);
    endingOutroTimerId = window.setTimeout(
      beginEndingFade,
      CONFIG.dialogueHoldMs,
    );
  }

  function renderDialogueLine() {
    const line = DIALOGUE.lines[dialogueIndex];
    const speaker = DIALOGUE.speakers[line.speaker];
    speakerElement.textContent = speaker.name;
    dialogueElement.textContent = "";
    const speakerImage =
      line.speaker === "player" ? portraitAImage : portraitBImage;
    const imageSource = line.images?.[line.speaker] ?? speaker.image;
    if (speakerImage.getAttribute("src") !== imageSource) {
      speakerImage.src = imageSource;
    }

    const isPlayerSpeaking = line.speaker === "player";
    portraitA.classList.toggle("ending-portrait--dimmed", !isPlayerSpeaking);
    portraitB.classList.toggle("ending-portrait--dimmed", isPlayerSpeaking);
    const activePortrait = isPlayerSpeaking ? portraitA : portraitB;
    portraitA.classList.remove("ending-portrait--speaking");
    portraitB.classList.remove("ending-portrait--speaking");
    void activePortrait.offsetWidth;
    activePortrait.classList.add("ending-portrait--speaking");
    isDialogueTyping = true;
    updateDialogueControls();

    const characters = Array.from(getDialogueText(line));
    let characterIndex = 0;
    const typeNextCharacter = () => {
      if (state !== "dialogue") return;
      if (characterIndex >= characters.length) {
        dialogueTimerId = 0;
        isDialogueTyping = false;
        resumeDialogueTyping = null;
        window.stopDialogueTypingSound();
        updateDialogueControls();
        scheduleEndingFade();
        return;
      }
      dialogueElement.textContent += characters[characterIndex];
      characterIndex += 1;
      dialogueTimerId = window.setTimeout(
        typeNextCharacter,
        CONFIG.typingSpeedMs,
      );
    };
    resumeDialogueTyping = () => {
      window.startDialogueTypingSound();
      typeNextCharacter();
    };
    resumeDialogueTyping();
  }

  function advanceDialogue() {
    if (state !== "dialogue") return;
    if (isDialogueTyping) {
      clearDialogueTimer();
      dialogueElement.textContent = getDialogueText(
        DIALOGUE.lines[dialogueIndex],
      );
      isDialogueTyping = false;
      resumeDialogueTyping = null;
      updateDialogueControls();
      scheduleEndingFade();
      return;
    }
    if (dialogueIndex >= DIALOGUE.lines.length - 1) return;
    dialogueIndex += 1;
    renderDialogueLine();
  }

  function pauseGame() {
    if (
      ![
        "background-pan",
        "boss-arrival",
        "instructions",
        "battle",
        "hit",
        "boss-attack",
        "boss-defeat",
        "dialogue",
        "ending-fade",
        "final-animation",
        "final",
      ].includes(state)
    ) {
      return;
    }
    pausedFromState = state;
    if (pausedFromState === "boss-arrival" && bossIntroTransitionTimerId) {
      window.clearTimeout(bossIntroTransitionTimerId);
      bossIntroTransitionTimerId = 0;
      bossIntroTransitionRemainingMs = Math.max(
        0,
        bossIntroTransitionRemainingMs -
          (performance.now() - bossIntroTransitionStartedAt),
      );
      bossIntroTransitionStartedAt = 0;
    }
    stopBossLoop();
    bossBgm.pause();
    memoryBgm.pause();
    state = "paused";
    if (pausedFromState === "dialogue") {
      clearDialogueTimer();
      if (!isDialogueTyping && dialogueIndex === DIALOGUE.lines.length - 1) {
        window.clearTimeout(endingOutroTimerId);
        endingOutroTimerId = 0;
      }
    } else if (pausedFromState === "ending-fade") {
      window.clearTimeout(endingFadeTimerId);
      endingFadeTimerId = 0;
      endingFadeRemainingMs = Math.max(
        0,
        endingFadeRemainingMs - (performance.now() - endingFadeTimerStartedAt),
      );
      endingFadeTimerStartedAt = 0;
    }
    renderState();
    pauseCard.classList.remove("pause-card--ready");
    pauseMenuReplay += 1;
    pauseMenuArt.src = `./image/game/screen/menubg.gif?replay=${pauseMenuReplay}`;
    window.clearTimeout(pauseReadyTimerId);
    pauseReadyTimerId = window.setTimeout(() => {
      pauseCard.classList.add("pause-card--ready");
      pauseReadyTimerId = 0;
    }, 1700);
  }

  function resumeGame() {
    if (state !== "paused") return;
    window.clearTimeout(pauseReadyTimerId);
    pauseReadyTimerId = 0;
    state = pausedFromState;
    renderState();
    if (["battle", "hit", "boss-attack", "boss-defeat"].includes(state)) {
      playBossBgm();
    } else if (
      ["dialogue", "ending-fade", "final-animation", "final"].includes(state)
    ) {
      playMemoryBgm();
    }
    if (state === "boss-arrival" && bossIntroBounceComplete) {
      scheduleBossIntroTransition();
    } else if (
      ["battle", "hit", "boss-attack", "boss-defeat"].includes(state)
    ) {
      startBossLoop();
    } else if (state === "dialogue" && isDialogueTyping) {
      resumeDialogueTyping?.();
    } else if (
      state === "dialogue" &&
      dialogueIndex === DIALOGUE.lines.length - 1
    ) {
      scheduleEndingFade();
    } else if (state === "ending-fade") {
      fadeOverlay.classList.add("ending-fade-overlay--active");
      scheduleEndingFadeCompletion();
    }
  }

  function restartEndingStage() {
    stopBossLoop();
    bossBgm.pause();
    bossBgm.currentTime = 0;
    memoryBgm.pause();
    memoryBgm.currentTime = 0;
    clearBossIntroTransition();
    clearDialogueTimer();
    clearEndingTimers();
    window.clearTimeout(pauseReadyTimerId);
    pauseReadyTimerId = 0;
    window.clearTimeout(bossAttackFlashTimerId);
    bossAttackFlashTimerId = 0;
    bossAttackVignette.classList.remove("damage-vignette--flash");
    dialogueIndex = 0;
    bossPatternIndex = 0;
    bossAngle = 0;
    bossPhaseElapsedMs = 0;
    bossFirstLanding = false;
    bossIntroBounceComplete = false;
    isDialogueTyping = false;
    resumeDialogueTyping = null;
    bossImage.style.setProperty("--boss-attack-offset", "0px");
    if (bossAttackMode === "arduino") {
      bossPrompt.textContent = arduinoPort
        ? "用手電筒照亮光敏電阻以攻擊"
        : "請先連接 Arduino 光敏電阻";
    } else {
      bossPrompt.textContent = "判定線進入亮區時，點擊畫面攻擊";
    }
    hitStar.classList.remove("ending-hit-star--active");
    hitRing.classList.remove("ending-hit-ring--active");
    updateBossHealth();
    pausedFromState = "instructions";
    state = "instructions";
    renderState();
  }

  function navigateHome() {
    window.playButtonSoundUntilHalf().then(() => {
      window.location.assign("./index.html");
    });
  }

  function returnHome() {
    window.location.assign("./index.html");
  }

  dialoguePanel.addEventListener("click", advanceDialogue);
  bossScene.addEventListener("animationend", (event) => {
    if (
      event.animationName !== "ending-background-drift" ||
      state !== "background-pan"
    ) {
      return;
    }
    introBackgroundStopped = true;
    freezeIntroCharacter();
    state = "boss-arrival";
    renderState();
  });
  bossImage.addEventListener("animationend", (event) => {
    if (state !== "boss-arrival") return;
    if (event.animationName === "ending-boss-arrival" && !bossFirstLanding) {
      bossFirstLanding = true;
      freezeIntroCharacter();
      renderState();
    } else if (
      event.animationName === "ending-boss-bounce" &&
      bossFirstLanding
    ) {
      bossIntroBounceComplete = true;
      scheduleBossIntroTransition();
    }
  });
  startButton.addEventListener("click", async () => {
    startButton.disabled = true;
    await connectArduinoFromStartButton();
    startButton.disabled = false;
    startBossBattle();
  });
  if ("serial" in navigator) {
    navigator.serial.addEventListener("connect", (event) => {
      if (!arduinoPort) openArduinoPort(event.port);
    });
    navigator.serial.addEventListener("disconnect", (event) => {
      if (arduinoPort !== event.port) return;
      arduinoPort = null;
      arduinoReader = null;
      arduinoAttackArmed = true;
      setBossAttackMode("mouse");
    });
  }
  finalEndingArt.addEventListener("animationend", (event) => {
    if (
      event.animationName !== "final-ending-art-pop" ||
      state !== "final-animation"
    ) {
      return;
    }
    state = "final";
    renderState();
  });
  bossScreen.addEventListener("click", (event) => {
    if (bossAttackMode === "arduino") return;
    attackBoss();
  });
  pauseButton.addEventListener("click", pauseGame);
  document
    .querySelector("#resume-button")
    .addEventListener("click", resumeGame);
  document
    .querySelector("#ending-retry-button")
    .addEventListener("click", restartEndingStage);
  document
    .querySelector("#home-button")
    .addEventListener("click", navigateHome);
  document.querySelectorAll("[data-go-home]").forEach((button) => {
    button.addEventListener("click", returnHome);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (state === "paused") {
      resumeGame();
    } else {
      pauseGame();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseGame();
  });
  window.addEventListener("pagehide", () => {
    stopBossLoop();
    clearBossIntroTransition();
    clearDialogueTimer();
    clearEndingTimers();
    window.clearTimeout(pauseReadyTimerId);
    window.clearTimeout(bossAttackFlashTimerId);
  });
  window.addEventListener("resize", () => {
    if (activeBossPattern && targetLayer.childElementCount > 0) {
      positionBossTargets(activeBossPattern);
    }
  });

  renderState();
  updateBossHealth();
  updateBossModeUi();
  detectAndConnectArduino();
})();
