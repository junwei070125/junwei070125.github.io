(() => {
  "use strict";

  const DIALOGUE = {
    speakers: {
      player: { name: "玩家", image: "./image/game/tachie/tachieA-5.png" },
      director: { name: "主任", image: "./image/game/tachie/tachieB-7.png" },
    },
    lines: [
      {
        speaker: "player",
        text: "主任,醒醒。",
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
    bossArrivalDurationMs: 1800,
    bossAttackDurationMs: 850,
    bossAttackFlash: {
      color: "rgb(212, 60, 144)",
      opacity: 0.2,
      gradientRange: "15%",
      blinkCount: 2,
      blinkDurationMs: 600,
    },
    playerHitDurationMs: 560,
    bossDefeatDurationMs: 1200,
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
        successToleranceDegrees: 25,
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
        successToleranceDegrees: 25,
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
        successToleranceDegrees: 25,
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
  const targetLayer = document.querySelector("#ending-target-layer");
  const starline = document.querySelector("#ending-starline");
  const hitStar = document.querySelector("#ending-hit-star");
  const hitRing = document.querySelector("#ending-hit-ring");
  const bossHealth = document.querySelector("#ending-boss-health");
  const bossHealthFill = document.querySelector("#ending-boss-health-fill");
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
  const BOSS_HEALTH = CONFIG.bossPatterns.length;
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
  bossImage.style.setProperty(
    "--boss-arrival-duration",
    `${CONFIG.bossArrivalDurationMs}ms`,
  );
  portraitAImage.src = DIALOGUE.speakers.player.image;
  portraitBImage.src = DIALOGUE.speakers.director.image;

  let state = "boss-arrival";
  let pausedFromState = "boss-arrival";
  let dialogueIndex = 0;
  let dialogueTimerId = 0;
  let endingOutroTimerId = 0;
  let endingFadeTimerId = 0;
  let endingFadeRemainingMs = CONFIG.fadeDurationMs;
  let endingFadeTimerStartedAt = 0;
  let pauseReadyTimerId = 0;
  let pauseMenuReplay = 0;
  let isDialogueTyping = false;
  let resumeDialogueTyping = null;
  let bossFrameId = 0;
  let bossAttackFlashTimerId = 0;
  let previousBossFrameTime = 0;
  let bossPatternIndex = 0;
  let bossAngle = 0;
  let bossPhaseElapsedMs = 0;
  let activeBossPattern = null;

  function renderState() {
    const activeState = state === "paused" ? pausedFromState : state;
    instructionsScreen.hidden = activeState !== "instructions";
    bossScreen.hidden = ![
      "boss-arrival",
      "instructions",
      "battle",
      "hit",
      "boss-attack",
      "boss-defeat",
    ].includes(activeState);
    bossPrompt.hidden = ![
      "battle",
      "hit",
      "boss-attack",
      "boss-defeat",
    ].includes(activeState);
    dialogueScene.hidden = activeState !== "dialogue";
    fadeOverlay.hidden = activeState !== "ending-fade";
    finalScreen.hidden = activeState !== "final";
    pauseOverlay.hidden = state !== "paused";
    hud.hidden = ![
      "instructions",
      "boss-arrival",
      "battle",
      "hit",
      "boss-attack",
      "boss-defeat",
      "dialogue",
      "final",
    ].includes(activeState);
    starline.hidden = activeState !== "battle";
    targetLayer.hidden = activeState !== "battle";
    hitStar.hidden = !["hit", "boss-defeat"].includes(activeState);
    hitRing.hidden = !["hit", "boss-defeat"].includes(activeState);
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
      activeState === "boss-arrival",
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
    bossPhaseElapsedMs = 0;
    targetLayer.dataset.stage = String(bossPatternIndex + 1);
    bossPrompt.textContent = "光芒對齊眼睛時，點擊畫面攻擊";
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
            pattern.direction *
              pattern.speedDegreesPerSecond *
              (deltaMs / 1000),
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
            setBossPattern();
            renderState();
          }
        } else if (
          state === "hit" &&
          bossPhaseElapsedMs >= CONFIG.playerHitDurationMs
        ) {
          state = "battle";
          setBossPattern();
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
    state = "battle";
    renderState();
    setBossPattern();
    startBossLoop();
  }

  function attackBoss() {
    if (state !== "battle") return;
    const pattern = CONFIG.bossPatterns[bossPatternIndex];
    const hitTarget = Array.from(targetLayer.children).some((target) =>
      isInSuccessRange(
        bossAngle,
        getTargetAngle(target),
        pattern.successToleranceDegrees,
      ),
    );
    if (!hitTarget) {
      state = "boss-attack";
      bossPhaseElapsedMs = 0;
      flashBossAttack();
      bossPrompt.textContent = "再試一次!";
      renderState();
      return;
    }

    bossPatternIndex += 1;
    state = bossPatternIndex >= BOSS_HEALTH ? "boss-defeat" : "hit";
    bossPhaseElapsedMs = 0;
    updateBossHealth();
    bossPrompt.textContent =
      bossPatternIndex === BOSS_HEALTH ? "Boss 即將被擊敗！" : "命中！";
    hitStar.style.setProperty("--hit-angle", `${bossAngle}deg`);
    hitStar.classList.remove("ending-hit-star--active");
    hitRing.classList.remove("ending-hit-ring--active");
    void hitStar.offsetWidth;
    hitStar.classList.add("ending-hit-star--active");
    hitRing.classList.add("ending-hit-ring--active");
    renderState();
  }

  function beginDialogue() {
    stopBossLoop();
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
      state = "final";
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
        "boss-arrival",
        "instructions",
        "battle",
        "hit",
        "boss-attack",
        "boss-defeat",
        "dialogue",
        "ending-fade",
        "final",
      ].includes(state)
    ) {
      return;
    }
    pausedFromState = state;
    stopBossLoop();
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
    isDialogueTyping = false;
    resumeDialogueTyping = null;
    bossImage.style.setProperty("--boss-attack-offset", "0px");
    bossPrompt.textContent = "判定線進入亮區時，點擊畫面攻擊";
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
  bossImage.addEventListener("animationend", (event) => {
    if (
      event.animationName !== "ending-boss-arrival" ||
      state !== "boss-arrival"
    ) {
      return;
    }
    state = "instructions";
    renderState();
  });
  startButton.addEventListener("click", startBossBattle);
  bossScreen.addEventListener("click", attackBoss);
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
})();
