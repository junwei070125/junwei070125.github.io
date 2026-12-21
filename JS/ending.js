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
    // 可按 Boss 素材構圖調整中心位置。
    bossCenter: { x: "50%", y: "50%" },
    introBackgroundDurationMs: 4000,
    bossArrivalDurationMs: 1200,
    bossBounceDurationMs: 480,
    bossIntroTransitionDelayMs: 1000,
    bossIntroShakeDurationMs: 700,
    bossIntroShakeLeadMs: 350,
    bossHitSound: {
      source: "./audio/boss.mp3",
      startingGain: 1.5,
      finalGain: 3.5,
    },
    bossFlashDurationMs: 500,
    bossSplashDurationMs: 900,
    // 依照 bossTargets 的順序設定每次命中使用的動畫，可選 splash.gif 或 splash2.gif。
    bossSplashByStage: [
      "splash2.gif",
      "splash.gif",
      "splash.gif",
      "splash2.gif",
      "splash2.gif",
      "splash.gif",
    ],
    // 依照 bossTargets 的順序設定每階段 splash 動畫的位置。
    splashPositionByStage: [
      { x: 37, y: 40 },
      { x: 58, y: 50 },
      { x: 53, y: 60 },
      { x: 44, y: 69 },
      { x: 39, y: 76 },
      { x: 59, y: 73 },
    ],
    bossFailureDurationMs: 1100,
    bossDefeatDurationMs: 1200,
    player: {
      startingHealth: 3,
      healthFlashDurationMs: 600,
      damageColor: "rgb(212, 60, 144)",
      damageOpacity: 0.2,
      damageGradientRange: "15%",
      criticalPulseDurationMs: 1800,
      criticalFadeDurationMs: 1200,
    },
    light: {
      coverScale: 1.65,
      // rad/s；各階段會在第一階段與最後一階段的值之間等距插值。
      firstStageSpeedRadiansPerSecond: 0.8,
      lastStageSpeedRadiansPerSecond: 1.6,
      // 每階段判定停留時間也會由長至短等距插值，單位為毫秒。
      firstStageWindowDurationMs: 1000,
      lastStageWindowDurationMs: 600,
      snapRadius: 64,
    },
    // 目標座標是遊戲畫面百分比；位置需落在橫向 8 字路徑附近。
    bossTargets: [
      { x: 40, y: 30 },
      { x: 55, y: 40 },
      { x: 50, y: 50 },
      { x: 47, y: 59 },
      { x: 42, y: 66 },
      { x: 56, y: 63 },
    ],
    splashPosition: {
      left: "50%",
      top: "50%",
      width: "48%",
    },
    failureBitePosition: {
      left: "50%",
      top: "50%",
    },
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
  const lightImage = document.querySelector("#ending-light");
  const hitFlash = document.querySelector("#ending-hit-flash");
  const splashImage = document.querySelector("#ending-splash");
  const bloodImage = document.querySelector("#ending-blood");
  const biteImage = document.querySelector("#ending-bite");
  let introCharacter = document.querySelector("#ending-intro-character");
  const bossHealth = document.querySelector("#ending-boss-health");
  const bossHealthFill = document.querySelector("#ending-boss-health-fill");
  const healthDisplay = document.querySelector("#ending-health-display");
  const damageVignette = document.querySelector("#ending-damage-vignette");
  const criticalHealthVignette = document.querySelector(
    "#ending-critical-health-vignette",
  );
  const failureScreen = document.querySelector("#ending-failure-screen");
  const failureRetryButton = document.querySelector(
    "#ending-failure-retry-button",
  );
  const bossBgm = new Audio("./audio/bossBGM.mp3");
  bossBgm.loop = true;
  bossBgm.preload = "auto";
  const memoryBgm = new Audio("./audio/memory.mp3");
  memoryBgm.loop = true;
  memoryBgm.preload = "auto";
  const MEMORY_BGM_GAIN = 3;
  const bossHitAudio = new Audio(CONFIG.bossHitSound.source);
  bossHitAudio.preload = "auto";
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
  const BOSS_HEALTH = CONFIG.bossTargets.length;

  const travelerName =
    new URLSearchParams(window.location.search).get("traveler")?.trim() ||
    sessionStorage.getItem("travelerName")?.trim();
  if (travelerName) DIALOGUE.speakers.player.name = travelerName;

  Object.assign(portraitA.style, CONFIG.layout.portraitA);
  Object.assign(portraitB.style, CONFIG.layout.portraitB);
  Object.assign(dialoguePanel.style, CONFIG.layout.panel);
  bossScene.style.setProperty("--boss-center-x", CONFIG.bossCenter.x);
  bossScene.style.setProperty("--boss-center-y", CONFIG.bossCenter.y);
  [healthDisplay, damageVignette].forEach((element) => {
    element.style.setProperty(
      "--health-flash-cycle-duration",
      `${CONFIG.player.healthFlashDurationMs / 2}ms`,
    );
    element.style.setProperty("--health-flash-count", "2");
    element.style.setProperty(
      "--damage-vignette-color",
      CONFIG.player.damageColor,
    );
    element.style.setProperty(
      "--damage-vignette-opacity",
      String(CONFIG.player.damageOpacity),
    );
    element.style.setProperty(
      "--damage-vignette-gradient-range",
      CONFIG.player.damageGradientRange,
    );
  });
  criticalHealthVignette.style.setProperty(
    "--critical-pulse-duration",
    `${CONFIG.player.criticalPulseDurationMs}ms`,
  );
  criticalHealthVignette.style.setProperty(
    "--critical-fade-duration",
    `${CONFIG.player.criticalFadeDurationMs}ms`,
  );
  bossImage.style.setProperty(
    "--boss-defeat-duration",
    `${CONFIG.bossDefeatDurationMs}ms`,
  );
  Object.assign(splashImage.style, CONFIG.splashPosition);
  Object.assign(biteImage.style, CONFIG.failureBitePosition);
  hitFlash.style.setProperty(
    "--boss-flash-duration",
    `${CONFIG.bossFlashDurationMs}ms`,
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
  let healthFlashTimerId = 0;
  let previousBossFrameTime = 0;
  let bossHitCount = 0;
  let bossPhaseElapsedMs = 0;
  let playerHealth = CONFIG.player.startingHealth;
  let healthDisplaySignature = "";
  let lightPosition = { x: 0, y: 0 };
  let figureEightPhase = 0;
  let targetWindowOpen = false;
  let targetWindowLatched = false;
  let pendingDeath = false;
  let splashReplay = 0;
  let biteReplay = 0;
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
      bossPrompt.textContent = targetWindowOpen ? "趁現在攻擊!!" : "瞄準目標";
    } else if (arduinoPort) {
      bossPrompt.textContent = targetWindowOpen ? "趁現在攻擊!!" : "瞄準目標";
    } else {
      bossPrompt.textContent = "請先連接 Arduino 光敏電阻";
    }
  }

  function setWaitingForTargetPrompt() {
    if (bossAttackMode === "arduino" && !arduinoPort) {
      bossPrompt.textContent = "請先連接 Arduino 光敏電阻";
    } else if (bossAttackMode === "arduino") {
      bossPrompt.textContent = "光芒移動中，停留時觸發 Arduino 攻擊";
    } else {
      bossPrompt.textContent = "光芒移動中，停留時點擊攻擊";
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

  async function readArduinoPort(port, reader) {
    try {
      const decoder = new TextDecoder();
      while (arduinoPort === port && arduinoReader === reader) {
        const { value, done } = await reader.read();
        if (done) break;
        arduinoSerialBuffer += decoder.decode(value, { stream: true });
        const lines = arduinoSerialBuffer.split(/\r?\n/);
        arduinoSerialBuffer = lines.pop() || "";
        lines.forEach(processArduinoSerialLine);
      }
    } catch (error) {
      console.error("[Light the Void] Arduino 連線中斷。", error);
    } finally {
      try {
        reader.releaseLock();
      } catch (error) {
        console.error("[Light the Void] Arduino Reader 釋放失敗。", error);
      }
      if (arduinoReader === reader) arduinoReader = null;
      if (arduinoPort === port) {
        arduinoPort = null;
        arduinoAttackArmed = true;
        setBossAttackMode("mouse");
      }
    }
  }

  async function openArduinoPort(port) {
    if (!port || arduinoPort === port) return;

    try {
      await port.open({ baudRate: 9600 });
      arduinoPort = port;
      arduinoSerialBuffer = "";
      arduinoAttackArmed = true;
      arduinoReader = port.readable.getReader();
      setBossAttackMode("arduino");
      void readArduinoPort(port, arduinoReader);
    } catch (error) {
      console.error("[Light the Void] Arduino 連線失敗。", error);
      setBossAttackMode("mouse");
    }
  }

  async function detectAndConnectArduino() {
    setBossAttackMode("mouse");
    if (
      !("serial" in navigator) ||
      typeof navigator.serial.getPorts !== "function"
    ) {
      return;
    }

    try {
      const ports = await navigator.serial.getPorts();
      if (ports.length === 1) {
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
      await openArduinoPort(port);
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

  async function prepareMemoryBgmAudio() {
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

      await memoryBgmContext.resume();
    } catch (error) {
      console.error("[Light the Void] 回憶音樂增益設定失敗。", error);
    }
  }

  async function playMemoryBgm() {
    await prepareMemoryBgmAudio();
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
      "target-window",
      "hit",
      "splash",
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
      "target-window",
      "hit",
      "splash",
      "boss-attack",
      "boss-defeat",
    ].includes(activeState);
    dialogueScene.hidden = activeState !== "dialogue";
    fadeOverlay.hidden = activeState !== "ending-fade";
    finalScreen.hidden = !["final-animation", "final"].includes(activeState);
    healthDisplay.hidden = ["final-animation", "final"].includes(activeState);
    finalScreen.classList.toggle(
      "final-ending-screen--animating",
      activeState === "final-animation",
    );
    finalScreen.classList.toggle(
      "final-ending-screen--paused",
      state === "paused" && pausedFromState === "final-animation",
    );
    pauseOverlay.hidden = state !== "paused";
    failureScreen.hidden = activeState !== "failure";
    hud.hidden = ![
      "background-pan",
      "instructions",
      "boss-arrival",
      "battle",
      "target-window",
      "hit",
      "splash",
      "boss-attack",
      "boss-defeat",
      "dialogue",
      "final-animation",
      "final",
    ].includes(activeState);
    lightImage.hidden = ![
      "battle",
      "target-window",
      "hit",
      "splash",
      "boss-attack",
      "boss-defeat",
    ].includes(activeState);
    hitFlash.hidden = activeState !== "hit";
    splashImage.hidden = activeState !== "splash";
    biteImage.hidden = activeState !== "boss-attack";
    bossImage.classList.toggle(
      "ending-boss--missed",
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
    hitFlash.classList.toggle("ending-hit-flash--paused", state === "paused");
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

  function updateHealthDisplay() {
    const signature = String(playerHealth);
    if (signature === healthDisplaySignature) return;
    healthDisplaySignature = signature;
    healthDisplay.replaceChildren();
    for (let index = 0; index < CONFIG.player.startingHealth; index += 1) {
      const icon = document.createElement("span");
      const isAlive = index < playerHealth;
      icon.className = `health-icon${isAlive ? "" : " health-icon--empty"}`;
      icon.setAttribute("aria-label", isAlive ? "剩餘生命" : "已失去生命");
      const image = document.createElement("img");
      image.src = `./image/game/icon/${isAlive ? "HP" : "empty"}.png`;
      image.alt = "";
      icon.append(image);
      healthDisplay.append(icon);
    }
  }

  function updateBossHealth() {
    const remaining = BOSS_HEALTH - bossHitCount;
    bossHealthFill.style.width = `${(remaining / BOSS_HEALTH) * 100}%`;
    bossHealth.setAttribute("aria-valuemax", String(BOSS_HEALTH));
    bossHealth.setAttribute("aria-valuenow", String(remaining));
  }

  function getLightGeometry(zoom = 1) {
    const { width: sceneWidth, height: sceneHeight } =
      bossScene.getBoundingClientRect();
    const imageWidth = lightImage.naturalWidth || 2160;
    const imageHeight = lightImage.naturalHeight || 1440;
    const scale =
      Math.max(sceneWidth / imageWidth, sceneHeight / imageHeight) *
      CONFIG.light.coverScale;
    const width = imageWidth * scale;
    const height = imageHeight * scale;
    return {
      width,
      height,
      minX: sceneWidth - (width * zoom) / 2,
      maxX: (width * zoom) / 2,
      minY: sceneHeight - (height * zoom) / 2,
      maxY: (height * zoom) / 2,
    };
  }

  function clamp(value, minimum, maximum) {
    return Math.min(Math.max(value, minimum), maximum);
  }

  function setLightPosition(position) {
    const geometry = getLightGeometry(targetWindowOpen ? 1.1 : 1);
    lightPosition = {
      x: clamp(position.x, geometry.minX, geometry.maxX),
      y: clamp(position.y, geometry.minY, geometry.maxY),
    };
    lightImage.style.width = `${geometry.width}px`;
    lightImage.style.height = `${geometry.height}px`;
    lightImage.style.left = `${lightPosition.x}px`;
    lightImage.style.top = `${lightPosition.y}px`;
    lightImage.style.setProperty(
      "--light-zoom",
      targetWindowOpen ? "1.1" : "1",
    );
  }

  function getTargetPosition(index) {
    const target = CONFIG.bossTargets[index];
    const geometry = getLightGeometry(1.1);
    const { width: sceneWidth, height: sceneHeight } =
      bossScene.getBoundingClientRect();
    return {
      x: clamp((sceneWidth * target.x) / 100, geometry.minX, geometry.maxX),
      y: clamp((sceneHeight * target.y) / 100, geometry.minY, geometry.maxY),
    };
  }

  function getStageProgress() {
    return bossHitCount / Math.max(BOSS_HEALTH - 1, 1);
  }

  function getStageValue(firstStageValue, lastStageValue) {
    return (
      firstStageValue + (lastStageValue - firstStageValue) * getStageProgress()
    );
  }

  function getCurrentWindowDurationMs() {
    return Math.round(
      getStageValue(
        CONFIG.light.firstStageWindowDurationMs,
        CONFIG.light.lastStageWindowDurationMs,
      ),
    );
  }

  function getFigureEightPosition(phase) {
    const geometry = getLightGeometry(1.1);
    const { width: sceneWidth, height: sceneHeight } =
      bossScene.getBoundingClientRect();
    // 8 字路徑：x = 畫面中心 + Rx * sin(phase)，y = 畫面中心 + Ry * sin(2 * phase)。
    // Rx/Ry = min(光圈可移動中心範圍 * 42%, 畫面對應尺寸 * 42%)。
    // X 範圍為 (50 ± Rx / sceneWidth * 100)%；Y 範圍為 (50 ± Ry / sceneHeight * 100)%。
    const radiusX = Math.min(
      (geometry.maxX - geometry.minX) * 0.42,
      sceneWidth * 0.42,
    );
    const radiusY = Math.min(
      (geometry.maxY - geometry.minY) * 0.42,
      sceneHeight * 0.42,
    );
    return {
      x: sceneWidth / 2 + radiusX * Math.sin(phase),
      y: sceneHeight / 2 + radiusY * Math.sin(phase * 2),
    };
  }

  function beginTargetWindow() {
    targetWindowOpen = true;
    targetWindowLatched = true;
    bossPhaseElapsedMs = 0;
    setLightPosition(getTargetPosition(bossHitCount));
    bossPrompt.textContent =
      bossAttackMode === "arduino"
        ? "光芒停留中，現在觸發 Arduino 攻擊！"
        : "光芒停留中，現在點擊畫面攻擊！";
    state = "target-window";
    renderState();
  }

  function stopBossLoop() {
    window.cancelAnimationFrame(bossFrameId);
    bossFrameId = 0;
    previousBossFrameTime = 0;
  }

  function applyPlayerDamage() {
    playerHealth = Math.max(0, playerHealth - 1);
    healthDisplay.classList.remove("health-display--flash");
    damageVignette.classList.remove("damage-vignette--flash");
    void healthDisplay.offsetWidth;
    healthDisplay.classList.add("health-display--flash");
    damageVignette.classList.add("damage-vignette--flash");
    criticalHealthVignette.classList.toggle(
      "critical-health-vignette--active",
      playerHealth === 1,
    );
    criticalHealthVignette.classList.remove("critical-health-vignette--fading");
    updateHealthDisplay();
    if (healthFlashTimerId) window.clearTimeout(healthFlashTimerId);
    healthFlashTimerId = window.setTimeout(() => {
      healthFlashTimerId = 0;
      healthDisplay.classList.remove("health-display--flash");
      damageVignette.classList.remove("damage-vignette--flash");
    }, CONFIG.player.healthFlashDurationMs);
    pendingDeath = playerHealth === 0;
  }

  async function prepareBossHitAudio(stageGain) {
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
      await bossHitAudioContext.resume();
    } catch (error) {
      console.error("[Light the Void] Boss 受擊音效增益設定失敗。", error);
    }
  }

  async function playBossHitSound() {
    const stageProgress = bossHitCount / Math.max(BOSS_HEALTH - 1, 1);
    const stageGain =
      CONFIG.bossHitSound.startingGain +
      (CONFIG.bossHitSound.finalGain - CONFIG.bossHitSound.startingGain) *
        stageProgress;
    await prepareBossHitAudio(stageGain);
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
      if (
        ![
          "battle",
          "target-window",
          "hit",
          "splash",
          "boss-attack",
          "boss-defeat",
        ].includes(state)
      )
        return;
      const deltaMs = previousBossFrameTime
        ? Math.min(timestamp - previousBossFrameTime, 50)
        : 0;
      previousBossFrameTime = timestamp;

      if (state === "battle") {
        figureEightPhase =
          (figureEightPhase +
            getStageValue(
              CONFIG.light.firstStageSpeedRadiansPerSecond,
              CONFIG.light.lastStageSpeedRadiansPerSecond,
            ) *
              (deltaMs / 1000)) %
          (Math.PI * 2);
        const pathPosition = getFigureEightPosition(figureEightPhase);
        setLightPosition(pathPosition);
        const targetPosition = getTargetPosition(bossHitCount);
        const distanceToTarget = Math.hypot(
          pathPosition.x - targetPosition.x,
          pathPosition.y - targetPosition.y,
        );
        if (
          targetWindowLatched &&
          distanceToTarget > CONFIG.light.snapRadius * 1.5
        ) {
          targetWindowLatched = false;
        }
        if (
          !targetWindowLatched &&
          distanceToTarget <= CONFIG.light.snapRadius
        ) {
          beginTargetWindow();
        }
      } else {
        bossPhaseElapsedMs += deltaMs;
        if (
          state === "target-window" &&
          bossPhaseElapsedMs >= getCurrentWindowDurationMs()
        ) {
          targetWindowOpen = false;
          state = "battle";
          setLightPosition(getFigureEightPosition(figureEightPhase));
          setWaitingForTargetPrompt();
          renderState();
        } else if (
          state === "hit" &&
          bossPhaseElapsedMs >= CONFIG.bossFlashDurationMs
        ) {
          state = "splash";
          bossPhaseElapsedMs = 0;
          splashReplay += 1;
          const stageIndex = bossHitCount - 1;
          const splashFile = CONFIG.bossSplashByStage[stageIndex];
          const splashPosition = CONFIG.splashPositionByStage[stageIndex];
          Object.assign(splashImage.style, CONFIG.splashPosition, {
            left: `${splashPosition.x}%`,
            top: `${splashPosition.y}%`,
          });
          splashImage.src = `./image/game/item/${splashFile}?splash=${splashReplay}`;
          bloodImage.src = `./image/game/item/blood${bossHitCount}.GIF?blood=${splashReplay}`;
          bloodImage.hidden = false;
          bloodImage.classList.remove("ending-blood--active");
          void bloodImage.offsetWidth;
          bloodImage.classList.add("ending-blood--active");
          renderState();
        } else if (
          state === "splash" &&
          bossPhaseElapsedMs >= CONFIG.bossSplashDurationMs
        ) {
          if (bossHitCount >= BOSS_HEALTH) {
            state = "boss-defeat";
            bossPhaseElapsedMs = 0;
          } else {
            state = "battle";
            setWaitingForTargetPrompt();
          }
          renderState();
        } else if (
          state === "boss-attack" &&
          bossPhaseElapsedMs >= CONFIG.bossFailureDurationMs
        ) {
          if (pendingDeath) {
            state = "failure";
            bossBgm.pause();
            renderState();
          } else {
            state = "battle";
            setWaitingForTargetPrompt();
            renderState();
          }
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

  function startBossBattle() {
    bossHitCount = 0;
    playerHealth = CONFIG.player.startingHealth;
    healthDisplaySignature = "";
    updateHealthDisplay();
    updateBossHealth();
    targetWindowOpen = false;
    targetWindowLatched = false;
    figureEightPhase = 0;
    pendingDeath = false;
    bossBgm.currentTime = 0;
    playBossBgm();
    setWaitingForTargetPrompt();
    setLightPosition({
      x: bossScene.clientWidth / 2,
      y: bossScene.clientHeight / 2,
    });
    state = "battle";
    renderState();
    startBossLoop();
  }

  function attackBoss() {
    if (!["battle", "target-window"].includes(state)) return;
    if (!targetWindowOpen) {
      missBossAttack();
      return;
    }
    targetWindowOpen = false;
    targetWindowLatched = false;
    setLightPosition(lightPosition);
    void playBossHitSound();
    bossHitCount += 1;
    updateBossHealth();
    bossImage.src = `./image/game/item/boss${bossHitCount}.gif`;
    state = "hit";
    bossPhaseElapsedMs = 0;
    bossPrompt.textContent = "命中！";
    hitFlash.classList.remove("ending-hit-flash--active");
    void hitFlash.offsetWidth;
    hitFlash.classList.add("ending-hit-flash--active");
    renderState();
  }

  function missBossAttack() {
    if (!["battle", "target-window"].includes(state)) return;
    targetWindowOpen = false;
    setLightPosition(lightPosition);
    applyPlayerDamage();
    bossPhaseElapsedMs = 0;
    biteReplay += 1;
    biteImage.src = `./image/game/item/bite.gif?bite=${biteReplay}`;
    bossPrompt.textContent = "攻擊失敗！";
    state = "boss-attack";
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
        "target-window",
        "hit",
        "splash",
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
    if (
      [
        "battle",
        "target-window",
        "hit",
        "splash",
        "boss-attack",
        "boss-defeat",
      ].includes(state)
    ) {
      playBossBgm();
    } else if (
      ["dialogue", "ending-fade", "final-animation", "final"].includes(state)
    ) {
      playMemoryBgm();
    }
    if (state === "boss-arrival" && bossIntroBounceComplete) {
      scheduleBossIntroTransition();
    } else if (
      [
        "battle",
        "target-window",
        "hit",
        "splash",
        "boss-attack",
        "boss-defeat",
      ].includes(state)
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
    window.clearTimeout(healthFlashTimerId);
    healthFlashTimerId = 0;
    healthDisplay.classList.remove("health-display--flash");
    damageVignette.classList.remove("damage-vignette--flash");
    criticalHealthVignette.classList.remove(
      "critical-health-vignette--active",
      "critical-health-vignette--fading",
    );
    dialogueIndex = 0;
    bossHitCount = 0;
    bossPhaseElapsedMs = 0;
    figureEightPhase = 0;
    playerHealth = CONFIG.player.startingHealth;
    healthDisplaySignature = "";
    updateHealthDisplay();
    targetWindowOpen = false;
    targetWindowLatched = false;
    pendingDeath = false;
    bossImage.src = "./image/game/item/boss.gif";
    bloodImage.hidden = true;
    bloodImage.classList.remove("ending-blood--active");
    bossFirstLanding = false;
    bossIntroBounceComplete = false;
    isDialogueTyping = false;
    resumeDialogueTyping = null;
    if (bossAttackMode === "arduino") {
      bossPrompt.textContent = arduinoPort
        ? "光芒停留時，觸發 Arduino 攻擊"
        : "請先連接 Arduino 光敏電阻";
    } else {
      bossPrompt.textContent = "光芒停留時，點擊畫面攻擊";
    }
    hitFlash.classList.remove("ending-hit-flash--active");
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
    bossBgm.currentTime = 0;
    playBossBgm();
    void prepareMemoryBgmAudio();
    void prepareBossHitAudio(CONFIG.bossHitSound.startingGain);
    await connectArduinoFromStartButton();
    startButton.disabled = false;
    startBossBattle();
  });
  if ("serial" in navigator) {
    navigator.serial.addEventListener("connect", async (event) => {
      if (arduinoPort) return;
      try {
        const ports = await navigator.serial.getPorts();
        if (ports.length === 1 && ports[0] === event.port) {
          openArduinoPort(event.port);
        }
      } catch (error) {
        console.error("[Light the Void] Arduino 裝置偵測失敗。", error);
      }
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
  bloodImage.addEventListener("animationend", (event) => {
    if (event.animationName !== "ending-blood-fade") return;
    bloodImage.hidden = true;
    bloodImage.classList.remove("ending-blood--active");
  });
  failureRetryButton.addEventListener("click", restartEndingStage);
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
    window.clearTimeout(healthFlashTimerId);
  });
  window.addEventListener("resize", () => {
    if (["battle", "target-window"].includes(state)) {
      if (targetWindowOpen) {
        setLightPosition(getTargetPosition(bossHitCount));
      } else {
        setLightPosition(getFigureEightPosition(figureEightPhase));
      }
    }
  });

  renderState();
  updateHealthDisplay();
  updateBossHealth();
  updateBossModeUi();
  detectAndConnectArduino();
})();
