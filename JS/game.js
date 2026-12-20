(() => {
  "use strict";

  // eye.gif 共 19 格、總長 1.26 秒；更換 GIF 時請同步調整。
  const GAME_OPENING_DURATION_MS = 1260;

  // 遊戲座標以 1280 × 720 為基準；畫布可視寬度會依容器比例調整。
  const CONFIG = {
    canvas: { width: 1280, height: 720 },
    homePath: "./index.html",
    nextGamePath: "./game2.html",
    // 作者檢查工具預設關閉；發布前請保持 false。需要檢查時以 true 開啟並使用 #author-dev。
    developerMode: false,
    background: {
      startPosition: 0,
      speed: 220, // 初始背景速度；調整遊戲一開始的速度（畫布像素／秒）。
      accelerationStartAfterCollectedItems: 5, // 收集達指定數量後開始加速。
      speedIncreaseAtStart: 200, // 開始加速時額外增加的速度（畫布像素／秒）。
      speedIncreaseAtEnd: 800, // 加速至最後物件前的最高額外速度（畫布像素／秒）。
      endingDecelerationPower: 2, // >>> 最後物件後減速：越大越晚減慢，抵達終點時速度仍為 0。
      background1Length: 31744, // 背景圖原始顯示寬度，單位：畫布像素。
      background2Length: 31744, // 第二層實際顯示寬度；兩層共用同一世界位移。
      backgroundHeight: 720, // 背景圖顯示高度，單位：畫布像素。
      endPadding: 0, // 終點位置可微調的像素值；0 表示底層背景右緣到達畫面右緣。
    },
    spotlight: {
      x: 300, // 扇形圓心，單位：畫布像素。
      y: 440,
      radius: 650, // 遮罩半徑，單位：畫布像素。
      angleDegrees: 30, // 固定圓心角。
      initialDirectionDegrees: 0, // 初始朝向畫面右方；滑鼠移動後即時跟隨。
    },
    character: {
      x: 250, // 主角固定畫布位置，不隨背景移動。
      y: 420,
      width: 115, // 顯示寬、高分開調整，單位：畫布像素。
      height: 150,
      collisionRadius: 38, // 主角圓形碰撞半徑，單位：畫布像素。
      walkImage: "./image/game/character/character-1.gif",
      runImage: "./image/game/character/character-2.gif",
    },
    collectible: {
      count: 45,
      image: "./image/game/item/item.png", // 指定素材位置；不以其他素材代替。
      collisionRadius: 22, // 與主角碰撞的半徑，單位：畫布像素。
      clickPadding: 50, // 點擊範圍額外擴大的像素。
      score: 1000, // 每個物件成功收集所得分數。
      collectionEffect: {
        blinkCount: 2, // 收集時物件閃爍次數。
        blinkDurationMs: 600, // 物件閃爍總時間，單位：毫秒。
        popupDurationMs: 1000, // +分數文字顯示時間，單位：毫秒。
        popupFontSize: 44, // +分數文字大小，單位：畫布像素。
        popupOffsetY: 16, // 文字初始位置距物件上緣的距離，單位：畫布像素。
        popupRise: 54, // 文字向上跳出的距離，單位：畫布像素。
        popupColor: "#ffe487",
        popupShadowColor: "#21152d",
        popupShadowBlur: 8,
      },
      milestoneGlow: {
        shadowColor: "#fff2a8",
        shadowBlur: 24,
      },
    },
    jumpscare: {
      displayDurationMs: 300, // 驚嚇圖顯示時間，單位：毫秒。
      opacity: 1, // 驚嚇圖透明度，範圍 0 到 1。
      images: {
        5: "./image/game/jumpscare/worm.gif",
        14: "./image/game/jumpscare/14.png",
      },
    },
    blackScreenFlash: {
      minimumDurationMs: 70,
      maximumDurationMs: 120,
    },
    collectionAlert: {
      fontSize: 96, // 驚嘆號大小，單位：畫布像素。
      positions: {
        // 四個角落的位置，使用畫布座標；可調整 x、y。
        topLeft: { x: 70, y: 200 },
        topRight: { x: 1210, y: 200 },
        bottomLeft: { x: 70, y: 520 },
        bottomRight: { x: 1210, y: 520 },
      },
    },
    player: {
      startingHealth: 3,
      startingScore: 196,
    },
    damageEffect: {
      color: "rgb(212, 60, 144)",
      opacity: 0.2,
      gradientRange: "15%",
      criticalPulseDurationMs: 1800,
      fadeDurationMs: 1200,
    },
    combo: {
      startingValue: 0,
      comboBonusMultiplier: 100, // 結算時每點最高 Combo 額外分數。
    },
    gameMessage: {
      streakSize: 7,
      visibleDurationMs: 8000,
      typingSpeedMs: 45,
      typingDelayMs: 320,
    },
    ending: {
      // >>> character-3 位置：手動調整下方 X/Y（背景世界座標，非畫面座標）。
      characterX: 31300,
      characterY: 440,
      characterWidth: 110,
      characterHeight: 150,
      dialogue: {
        typingSpeedMs: 45,
        // 結局對話版面（相對畫面百分比）：調整立繪、對話框的位置與尺寸。
        layout: {
          // 角色位置固定：player 左側、director 右側。
          portraitA: { left: "4%", bottom: "24%", width: "34%", height: "70%" },
          portraitB: {
            right: "4%",
            bottom: "24%",
            width: "34%",
            height: "70%",
          },
          // 對話框位置與寬度；文字大小及框內位置請調整 CSS/game.css。
          panel: { left: "7%", bottom: "4%", width: "86%" },
          // 結束對話按鈕位置（相對遊戲框右側／底部百分比）；尺寸由 CSS 控制。
          finishButton: { right: "7%", bottom: "29%" },
        },
      },
    },
    assets: {
      background1: "./image/game/background/background-1.png",
      background2: "./image/game/background/background-2.png",
      fullHealth: "./image/game/icon/HP.png",
      emptyHealth: "./image/game/icon/empty.png",
      money: "./image/game/icon/money.png",
      // 以下素材由 HTML 載入並同樣列入失敗檢查。
      ui: [
        "./image/game/screen/howtoplay.gif",
        "./image/game/icon/menu.png",
        "./image/game/screen/menubg.gif",
        "./image/button/button-1.png",
        "./image/button/button-2.png",
        "./image/game/screen/die.gif",
      ],
    },
  };
  // menubg.gif is 36 frames at 60 ms each.
  const PAUSE_BACKGROUND_CYCLE_DURATION_MS = 1700;

  // speaker 決定發言角色；images 以 player/director 覆寫固定左右位置的角色立繪。
  const ENDING_DIALOGUE = {
    portraits: {
      player: {
        name: "玩家",
        image: "./image/game/tachie/tachieA-1.png",
      },
      director: {
        name: "人事部主任",
        image: "./image/game/tachie/tachieB-1.png",
      },
      shadow: {
        name: "???",
        image: "./image/game/tachie/tachieC.PNG",
      },
    },
    lines: [
      {
        speaker: "director",
        text: "{暱稱}，辛苦了。這條走廊，很久沒有這麼安靜。",
      },
      {
        speaker: "player",
        text: "主任，你還沒回去？",
        images: { player: "./image/game/tachie/tachieA-2.png" },
      },
      {
        speaker: "director",
        text: "你今天第一天上班，我總得過來看看不是？",
      },
      {
        speaker: "director",
        text: "新人第一天能處理掉{n}個，真不愧是你呀！",
      },
      {
        speaker: "player",
        text: ".......{n}個？",
      },
      {
        speaker: "director",
        text: "哦，你說這個啊～我剛順便數的。",
      },
      {
        speaker: "director",
        text: "我可是得加倍關心你第一次上崗的狀況呀，畢竟如果{暱稱}遇上了什麼麻煩的話，我可得第一時間趕到不是嗎？",
        images: { director: "./image/game/tachie/tachieB-2.png" },
      },
      {
        speaker: "player",
        text: "謝謝主任，但不太需要。",
        images: { player: "./image/game/tachie/tachieA-5.png" },
      },
      {
        speaker: "director",
        text: "......",
        images: { director: "./image/game/tachie/tachieB-2.png" },
      },
      {
        speaker: "director",
        text: "{暱稱}果然很特別，似乎完全不需要特別指導就可以做的很好，我很滿意哦。",
      },
      {
        speaker: "director",
        text: "對了，明天的班表我排好了，你的名字寫在最上面。",
      },
      {
        speaker: "player",
        text: "……我還沒想好要不要來。",
      },
      {
        speaker: "director",
        text: "沒事，你慢慢想。反正我鑰匙放在警衛室桌上，你可以直接過來拿",
      },
      {
        speaker: "director",
        text: "時間不早了，回去路上小心，有任何問題隨時都可以找我。",
        images: { director: "./image/game/tachie/tachieB-2.png" },
      },
      {
        speaker: "director",
        text: "我一直都在。",
        images: { director: "./image/game/tachie/tachieB-2.png" },
      },
      {
        speaker: "director",
        text: "希望明天能見到你，{暱稱}。",
        images: { director: "./image/game/tachie/tachieB-2.png" },
      },
    ],
  };
  const DEATH_DIALOGUE = {
    portraits: {
      player: {
        name: "玩家",
        image: "./image/game/tachie/tachieA-7.png",
      },
      shadow: {
        name: "???",
        image: "./image/game/tachie/tachieC.PNG",
      },
    },
    lines: [
      {
        speaker: "player",
        text: "我......死了嗎? 可是我還能動，手電筒也還握在手上。",
        images: { player: "./image/game/tachie/tachieA-2.png" },
      },
      {
        speaker: "player",
        text: "......那剛剛的巡邏是夢? 好吧，哪有那麼高薪的工作，早該想到的。",
        images: { player: "./image/game/tachie/tachieA-4.png" },
      },
      {
        speaker: "shadow",
        text: "你醒了。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "你是誰? 這是哪?",
        images: { player: "./image/game/tachie/tachieA-2.png" },
      },
      {
        speaker: "shadow",
        text: "幫你的人。 這裡是你的識海，簡單說，就是你腦袋裡面。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "幫我? 我憑什麼信你?",
        images: { player: "./image/game/tachie/tachieA-7.png" },
      },
      {
        speaker: "shadow",
        text: "不傻嘛，還有警惕心，但我不是來害你的，我只想請你做一件事:去找光。 這裡散落著幾個光源，把它們收集起來。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "光? 我手上就有手電筒了，還要找什麼光?",
        images: { player: "./image/game/tachie/tachieA-7.png" },
      },
      {
        speaker: "shadow",
        text: "那些光不一樣，它們身上有特殊的能量。 記住不要用手電筒照到它，你會看不見，也碰不到。 要把手電筒移開，它才會亮起來。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "......那我收集完以後呢?",
        images: { player: "./image/game/tachie/tachieA-7.png" },
      },
      {
        speaker: "shadow",
        text: "你會知道的。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "又來，每次問到重點你就這樣講，我怎麼知道這不是圈套?",
        images: { player: "./image/game/tachie/tachieA-4.png" },
      },
      {
        speaker: "shadow",
        text: "我不能講，現在還不能說，等你親眼看見，就會明白。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "那我問最後一個。 你要我收集光，對你有什麼好處?",
        images: { player: "./image/game/tachie/tachieA-7.png" },
      },
      {
        speaker: "shadow",
        text: "對我? 沒有好處。 這是為了你。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "......為了我? 我們認識嗎?",
        images: { player: "./image/game/tachie/tachieA-4.png" },
      },
      {
        speaker: "shadow",
        text: "往前走就知道了。",
        images: { shadow: "./image/game/tachie/tachieC.PNG" },
      },
      {
        speaker: "player",
        text: "我明明不認識你，但你講話的感覺，莫名的想讓我相信你。 就是因為這樣，我才更要提防你。",
        images: { player: "./image/game/tachie/tachieA-7.png" },
      },
    ],
  };
  // 對話版本分開管理；每個版本可設定自己的文字及左側圖片，新增物件即可擴充。
  const GAME_MESSAGES = {
    streak: [
      {
        text: "手挺快的嘛,新人",
        image: "./image/game/message/smile.png",
      },
      {
        text: "別得意,後面還長著呢!",
        image: "./image/game/message/blink.png",
      },
      {
        text: "果然沒看走眼",
        image: "./image/game/message/darkside.png",
      },
      {
        text: "你很棒~",
        image: "./image/game/message/blink.png",
      },
      {
        text: "這段可以放進新人訓練教材。",
        image: "./image/game/message/smile.png",
      },
      {
        text: "運氣吧?一定是運氣。",
        image: "./image/game/message/blink.png",
      },
      {
        text: "這麼會點,以前是不是點過很多廣告?",
        image: "./image/game/message/smile.png",
      },
    ],
    miss: [
      {
        text: "點空氣,也算一種運動吧。",
        image: "./image/game/message/darkside.png",
      },
      {
        text: "滑鼠點得這麼用力,牆壁會痛的。",
        image: "./image/game/message/angry.png",
      },
      {
        text: "牆上的眼睛要借你嗎",
        image: "./image/game/message/angry.png",
      },
      {
        text: "辛苦了",
        image: "./image/game/message/angry.png",
      },
      {
        text: "別慌,異常們哪兒也去不了。",
        image: "./image/game/message/smile.png",
      },
      {
        text: "沒抓到也沒關係,我還是看好新人。",
        image: "./image/game/message/blink.png",
      },
    ],
  };
  const travelerName =
    new URLSearchParams(window.location.search).get("traveler")?.trim() ||
    sessionStorage.getItem("travelerName")?.trim();
  if (travelerName) {
    [ENDING_DIALOGUE, DEATH_DIALOGUE].forEach((dialogue) => {
      if (dialogue.portraits.player.name === "玩家") {
        dialogue.portraits.player.name = travelerName;
      }
    });
  }

  // 60 個物件的固定背景世界座標（x、y 單位皆為畫布像素）。
  // imageNumber 是該物件使用的圖片編號；例如改成 12 就會載入 item-12.png。
  const ITEM_POSITIONS = [
    { x: 1380, y: 454, imageNumber: 5 },
    { x: 1812, y: 383, imageNumber: 12 },
    { x: 2064, y: 310, imageNumber: 7 },
    { x: 2507, y: 452, imageNumber: 8 },
    { x: 2913, y: 433, imageNumber: 9 },
    { x: 3345, y: 309, imageNumber: 14 },
    { x: 3818, y: 462, imageNumber: 1 },
    { x: 4112, y: 337, imageNumber: 10 },
    { x: 4931, y: 461, imageNumber: 3 },
    { x: 5603, y: 437, imageNumber: 13 },
    { x: 6398, y: 461, imageNumber: 2 },
    { x: 6777, y: 264, imageNumber: 6 },
    { x: 6930, y: 380, imageNumber: 14 },
    { x: 7676, y: 343, imageNumber: 11 },
    { x: 8127, y: 365, imageNumber: 4 },
    { x: 8593, y: 309, imageNumber: 12 },
    { x: 9017, y: 265, imageNumber: 6 },
    { x: 9571, y: 453, imageNumber: 8 },
    { x: 10253, y: 338, imageNumber: 10 },
    { x: 10956, y: 252, imageNumber: 6 },
    { x: 11363, y: 365, imageNumber: 4 },
    { x: 12307, y: 310, imageNumber: 7 },
    { x: 13135, y: 468, imageNumber: 3 },
    { x: 14177, y: 430, imageNumber: 9 },
    { x: 15034, y: 459, imageNumber: 5 },
    { x: 15480, y: 266, imageNumber: 6 },
    { x: 16145, y: 460, imageNumber: 2 },
    { x: 16658, y: 382, imageNumber: 14 },
    { x: 16978, y: 462, imageNumber: 1 },
    { x: 17758, y: 461, imageNumber: 3 },
    { x: 18450, y: 310, imageNumber: 7 },
    { x: 20484, y: 265, imageNumber: 6 },
    { x: 21117, y: 437, imageNumber: 13 },
    { x: 21984, y: 461, imageNumber: 2 },
    { x: 22743, y: 309, imageNumber: 12 },
    { x: 24061, y: 343, imageNumber: 11 },
    { x: 24418, y: 430, imageNumber: 9 },
    { x: 25256, y: 459, imageNumber: 5 },
    { x: 25641, y: 252, imageNumber: 6 },
    { x: 26457, y: 461, imageNumber: 3 },
    { x: 27090, y: 454, imageNumber: 8 },
    { x: 27635, y: 262, imageNumber: 6 },
    { x: 28515, y: 430, imageNumber: 9 },
    { x: 28945, y: 309, imageNumber: 12 },
    { x: 29710, y: 310, imageNumber: 7 },
    // { x: 30696, y: 252, imageNumber: 6 },
    // { x: 31232, y: 459, imageNumber: 5 },
    // { x: 32205, y: 383, imageNumber: 12 },
    // { x: 32783, y: 262, imageNumber: 6 },
    // { x: 33810, y: 314, imageNumber: 7 },
    // { x: 34300, y: 343, imageNumber: 11 },
    // { x: 35616, y: 462, imageNumber: 1 },
    // { x: 36110, y: 309, imageNumber: 14 },
    // { x: 36408, y: 461, imageNumber: 3 },
    // { x: 37401, y: 462, imageNumber: 1 },
    // { x: 38138, y: 461, imageNumber: 3 },
    // { x: 38752, y: 430, imageNumber: 9 },
    // { x: 39015, y: 365, imageNumber: 4 },
    // { x: 39519, y: 460, imageNumber: 8 },
    // { x: 40046, y: 258, imageNumber: 6 },
  ];

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const shell = document.querySelector(".game-shell");
  const gameBgm = document.querySelector("#game-bgm");
  let gameBgmAudioContext = null;
  let characterElement = document.querySelector("#game-character");
  const healthDisplay = document.querySelector("#health-display");
  const damageVignette = document.querySelector("#damage-vignette");
  const criticalHealthVignette = document.querySelector(
    "#critical-health-vignette",
  );
  const healthFlashEffect = CONFIG.collectible.collectionEffect;
  const healthFlashCycleMs =
    healthFlashEffect.blinkCount > 0
      ? healthFlashEffect.blinkDurationMs / healthFlashEffect.blinkCount
      : healthFlashEffect.blinkDurationMs;
  healthDisplay.style.setProperty(
    "--health-flash-cycle-duration",
    `${healthFlashCycleMs}ms`,
  );
  healthDisplay.style.setProperty(
    "--health-flash-count",
    String(healthFlashEffect.blinkCount),
  );
  [damageVignette, criticalHealthVignette].forEach((vignette) => {
    vignette.style.setProperty(
      "--damage-vignette-color",
      CONFIG.damageEffect.color,
    );
    vignette.style.setProperty(
      "--damage-vignette-opacity",
      String(CONFIG.damageEffect.opacity),
    );
    vignette.style.setProperty(
      "--damage-vignette-gradient-range",
      CONFIG.damageEffect.gradientRange,
    );
  });
  criticalHealthVignette.style.setProperty(
    "--critical-pulse-duration",
    `${CONFIG.damageEffect.criticalPulseDurationMs}ms`,
  );
  criticalHealthVignette.style.setProperty(
    "--critical-fade-duration",
    `${CONFIG.damageEffect.fadeDurationMs}ms`,
  );
  const scoreDisplay = document.querySelector("#score-display");
  const comboDisplay = document.querySelector("#combo-display");
  const comboEffectDisplay = document.querySelector("#combo-effect");
  const comboEffectImages = {
    5: "./image/game/combo/combox5.gif",
    10: "./image/game/combo/combo-x10.gif",
    20: "./image/game/combo/combo-x20.gif",
    30: "./image/game/combo/combo-x30.gif",
    40: "./image/game/combo/combo-x40.gif",
    41: "./image/game/combo/combo-x41.gif",
    42: "./image/game/combo/combo-x42.gif",
    43: "./image/game/combo/combo-x43.gif",
    44: "./image/game/combo/combo-x44.gif",
    45: "./image/game/combo/combo-x45.gif",
  };
  const collectionAlert = document.querySelector("#collection-alert");
  const gameMessage = document.querySelector("#game-message");
  const gameMessagePortrait = document.querySelector("#game-message-portrait");
  const gameMessageText = document.querySelector("#game-message-text");
  const jumpscareOverlay = document.querySelector("#jumpscare-overlay");
  const blackFlashOverlay = document.querySelector("#black-flash-overlay");
  let jumpscareTimerId = null;
  let jumpscareRequestId = 0;
  let blackFlashCyclesRemaining = 0;
  let blackFlashTriggers = [];
  let nextBlackFlashIndex = 0;
  let gameMessageTypingDelayId = 0;
  let gameMessageTypingTimerId = 0;
  let gameMessageDismissTimerId = 0;
  const gameMessageBags = { streak: [], miss: [] };
  const lastGameMessageIndex = { streak: null, miss: null };
  jumpscareOverlay.style.setProperty(
    "--jumpscare-opacity",
    String(CONFIG.jumpscare.opacity),
  );
  jumpscareOverlay.addEventListener("error", () => {
    reportMissingAsset(jumpscareOverlay.getAttribute("src"));
  });
  blackFlashOverlay.addEventListener(
    "animationend",
    handleBlackFlashAnimationEnd,
  );
  const collectionAlertMarkers = [
    ...collectionAlert.querySelectorAll(".collection-alert__marker"),
  ];
  const overlays = {
    intro: document.querySelector("#intro-overlay"),
    pause: document.querySelector("#pause-overlay"),
    failure: document.querySelector("#failure-overlay"),
    result: document.querySelector("#result-overlay"),
  };
  const finalEndingScreen = document.querySelector("#final-ending-screen");
  const finalEndingArt = document.querySelector("#final-ending-art");
  const resultContinueButton = document.querySelector(
    "#result-continue-button",
  );
  const pauseMenuArt = document.querySelector("#pause-overlay .menu-art");
  const pauseMenuCard = pauseMenuArt.closest(".pause-card");
  const pauseMenuArtSource = pauseMenuArt.getAttribute("src");
  const missingAssets = new Set();
  gameMessagePortrait.addEventListener("error", () => {
    reportMissingAsset(gameMessagePortrait.getAttribute("src"));
  });
  const itemImages = new Map();
  function getMaxScroll() {
    return Math.max(
      0,
      Math.max(
        CONFIG.background.background1Length,
        CONFIG.background.background2Length,
      ) -
        CONFIG.canvas.width +
        CONFIG.background.endPadding,
    );
  }
  let maxScroll = getMaxScroll();

  let state = "intro";
  let scrollX = CONFIG.background.startPosition;
  let collectedItemCount = 0;
  let accelerationStartScrollX =
    CONFIG.background.accelerationStartAfterCollectedItems <= 0
      ? CONFIG.background.startPosition
      : null;
  let score = CONFIG.player.startingScore;
  let health = CONFIG.player.startingHealth;
  let currentCombo = CONFIG.combo.startingValue;
  let maxCombo = CONFIG.combo.startingValue;
  let spotlightAngle =
    (CONFIG.spotlight.initialDirectionDegrees * Math.PI) / 180;
  let animationFrameId = 0;
  let pauseIntroTimerId = 0;
  let pauseIntroReplay = 0;
  let pauseIntroLoadHandler = null;
  let pauseIntroErrorHandler = null;
  let previousFrameTime = 0;
  let flashTimerId = 0;
  let dialogueTimerId = 0;
  let deathTimerId = 0;
  let deathReplay = 0;
  let activeDialogue = ENDING_DIALOGUE;
  let dialogueMode = "ending";
  let resumeDialogueTyping = null;
  let dialogueIndex = 0;
  let isDialogueTyping = false;
  let pausedFromState = "running";
  let endingApproachElapsed = null;
  let endingApproachStart = 0;
  let endingApproachDuration = 0;
  let isFlashing = false;
  let healthDisplaySignature = "";
  let developerScroll = null;
  let items = [];

  function layoutCollectionAlert() {
    const scale = shell.clientHeight / CONFIG.canvas.height;
    collectionAlertMarkers.forEach((marker) => {
      const position = CONFIG.collectionAlert.positions[marker.dataset.corner];
      const x = marker.dataset.corner.endsWith("Right")
        ? CONFIG.canvas.width - 70
        : position.x;
      marker.style.left = `${(x / CONFIG.canvas.width) * 100}%`;
      marker.style.top = `${(position.y / CONFIG.canvas.height) * 100}%`;
      marker.style.fontSize = `${CONFIG.collectionAlert.fontSize * scale}px`;
    });
  }

  function resizeGame() {
    const bounds = shell.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    const canvasWidth = Math.max(
      1,
      Math.round((bounds.width * CONFIG.canvas.height) / bounds.height),
    );
    if (canvasWidth !== CONFIG.canvas.width) {
      CONFIG.canvas.width = canvasWidth;
      canvas.width = canvasWidth;
      canvas.height = CONFIG.canvas.height;
      maxScroll = getMaxScroll();
      scrollX = Math.min(scrollX, maxScroll);
    }
    layoutCollectionAlert();
    characterButton.style.width = `${(CONFIG.ending.characterWidth / CONFIG.canvas.width) * 100}%`;
    if (items.length > 0) draw();
  }

  const isDeveloperMode =
    CONFIG.developerMode && window.location.hash === "#author-dev";
  const gameHud = document.querySelector("#game-hud");
  const deathPurpleOverlay = document.querySelector("#death-purple-overlay");
  const endingInteraction = document.querySelector("#ending-interaction");
  const endingDialogueScene = document.querySelector("#ending-dialogue-scene");
  const endingDialoguePanel = document.querySelector("#ending-dialogue-panel");
  const endingSpeaker = document.querySelector("#ending-speaker");
  const endingDialogue = document.querySelector("#ending-dialogue");
  const endingContinue = document.querySelector("#ending-continue");
  const endingFinishButton = document.querySelector("#ending-finish-button");
  const endingPortraitA = document.querySelector("#ending-portrait-a");
  const endingPortraitB = document.querySelector("#ending-portrait-b");
  const endingPortraitAImage = endingPortraitA.querySelector("img");
  const endingPortraitBImage = endingPortraitB.querySelector("img");
  const characterButton = document.querySelector("#character-button");
  characterButton.style.width = `${(CONFIG.ending.characterWidth / CONFIG.canvas.width) * 100}%`;
  characterButton.style.height = `${(CONFIG.ending.characterHeight / CONFIG.canvas.height) * 100}%`;
  const dialogueLayout = CONFIG.ending.dialogue.layout;
  Object.assign(endingPortraitA.style, dialogueLayout.portraitA);
  Object.assign(endingPortraitB.style, dialogueLayout.portraitB);
  Object.assign(endingDialoguePanel.style, dialogueLayout.panel);
  Object.assign(endingFinishButton.style, dialogueLayout.finishButton);
  endingPortraitAImage.src = ENDING_DIALOGUE.portraits.player.image;
  endingPortraitBImage.src = ENDING_DIALOGUE.portraits.director.image;

  function loadAsset(key, source) {
    const image = new Image();
    image.addEventListener("load", () => {
      if (key === "howtoplay") {
        document.querySelector(".instruction-art").style.display = "block";
      }
      draw();
    });
    image.addEventListener("error", () => reportMissingAsset(source));
    image.src = source;
    return image;
  }

  function reportMissingAsset(source) {
    if (missingAssets.has(source)) return;
    missingAssets.add(source);
    console.error(
      `[Light the Void] 素材載入失敗：${source}。請確認檔名及路徑。`,
    );
  }

  const background1 = loadAsset("background1", CONFIG.assets.background1);
  const background2 = loadAsset("background2", CONFIG.assets.background2);
  const fullHealthImage = loadAsset("fullHealth", CONFIG.assets.fullHealth);
  const emptyHealthImage = loadAsset("emptyHealth", CONFIG.assets.emptyHealth);
  const moneyImage = loadAsset("money", CONFIG.assets.money);
  let activeCharacterMode = null;
  CONFIG.assets.ui.forEach((source) => {
    const key = source.split("/").pop().split(".")[0];
    loadAsset(key, source);
  });
  const jumpscareImages = new Map(
    Object.entries(CONFIG.jumpscare.images).map(([imageNumber, source]) => [
      Number(imageNumber),
      loadAsset(`jumpscare-${imageNumber}`, source),
    ]),
  );

  function getItemImage(imageNumber) {
    if (
      !Number.isInteger(imageNumber) ||
      imageNumber < 1 ||
      imageNumber > CONFIG.collectible.count
    ) {
      throw new RangeError(
        `物件圖片編號必須介於 1 到 ${CONFIG.collectible.count}：${imageNumber}`,
      );
    }
    if (itemImages.has(imageNumber)) return itemImages.get(imageNumber);

    const itemDirectory = CONFIG.collectible.image.slice(
      0,
      CONFIG.collectible.image.lastIndexOf("/") + 1,
    );
    const image = loadAsset(
      `item-${imageNumber}`,
      `${itemDirectory}item-${imageNumber}.png`,
    );
    itemImages.set(imageNumber, image);
    return image;
  }

  document.querySelectorAll("img[data-asset-label]").forEach((image) => {
    image.addEventListener("error", () => {
      const source = image.getAttribute("src");
      reportMissingAsset(`${image.dataset.assetLabel}（${source}）`);
    });
    image.addEventListener("load", () => {
      image.style.display = "block";
    });
  });

  function makeItems() {
    return ITEM_POSITIONS.map((position, index) => ({
      id: index + 1,
      x: position.x,
      y: position.y,
      imageNumber: position.imageNumber,
      image: getItemImage(position.imageNumber),
      collected: false,
      collectionEffectElapsedMs: 0,
      touchingCharacter: false,
      offscreenHandled: false,
      missHandled: false,
    }));
  }

  function getItemImageSize(item) {
    if (!item.image.complete || item.image.naturalWidth === 0) {
      return { width: 0, height: 0 };
    }
    const backgroundScale = getBackgroundScale();
    return {
      width: item.image.naturalWidth * backgroundScale.x,
      height: item.image.naturalHeight * backgroundScale.y,
    };
  }

  function getBackgroundScale() {
    if (
      !background2.complete ||
      background2.naturalWidth === 0 ||
      background2.naturalHeight === 0
    ) {
      return { x: 1, y: 1 };
    }
    return {
      x: CONFIG.background.background2Length / background2.naturalWidth,
      y: CONFIG.background.backgroundHeight / background2.naturalHeight,
    };
  }

  function updateHealthDisplay() {
    const hasFullHealthImage =
      fullHealthImage.complete && fullHealthImage.naturalWidth > 0;
    const hasEmptyHealthImage =
      emptyHealthImage.complete && emptyHealthImage.naturalWidth > 0;
    const signature = `${health}:${hasFullHealthImage}:${hasEmptyHealthImage}`;
    if (signature === healthDisplaySignature) return;
    healthDisplaySignature = signature;

    healthDisplay.replaceChildren();
    for (let index = 0; index < CONFIG.player.startingHealth; index += 1) {
      const icon = document.createElement("span");
      const isAlive = index < health;
      icon.className = `health-icon${isAlive ? "" : " health-icon--empty"}`;
      icon.setAttribute("aria-label", isAlive ? "剩餘生命" : "已失去生命");
      const image = isAlive ? fullHealthImage : emptyHealthImage;
      if (
        (isAlive && hasFullHealthImage) ||
        (!isAlive && hasEmptyHealthImage)
      ) {
        const iconImage = document.createElement("img");
        iconImage.src = image.src;
        iconImage.alt = "";
        icon.append(iconImage);
      } else {
        icon.textContent = isAlive ? "♥" : "♡";
      }
      healthDisplay.append(icon);
    }
  }

  function updateHud() {
    updateHealthDisplay();
    healthDisplay.classList.toggle("health-display--flash", isFlashing);
    scoreDisplay.replaceChildren();
    if (moneyImage.complete && moneyImage.naturalWidth > 0) {
      const icon = document.createElement("img");
      icon.src = moneyImage.src;
      icon.alt = "";
      icon.width = 24;
      icon.height = 24;
      icon.style.verticalAlign = "middle";
      scoreDisplay.append(icon, document.createTextNode(` ${score}`));
    } else {
      scoreDisplay.textContent = `✦ ${score}`;
    }
    comboDisplay.textContent = `COMBO ${currentCombo}`;
  }

  function showComboEffect() {
    const image = comboEffectImages[currentCombo];
    if (!image) return;
    comboEffectDisplay.style.backgroundImage = `url("${image}")`;
    comboEffectDisplay.hidden = false;
  }

  function resetComboEffect() {
    comboEffectDisplay.hidden = true;
    comboEffectDisplay.style.backgroundImage = "none";
  }

  function clearGameMessageTimers() {
    window.clearTimeout(gameMessageTypingDelayId);
    window.clearTimeout(gameMessageTypingTimerId);
    window.clearTimeout(gameMessageDismissTimerId);
    gameMessageTypingDelayId = 0;
    gameMessageTypingTimerId = 0;
    gameMessageDismissTimerId = 0;
  }

  function hideGameMessage() {
    clearGameMessageTimers();
    gameMessage.hidden = true;
    gameMessage.classList.remove("game-message--pop", "game-message--typing");
    gameMessageText.textContent = "";
  }

  function getNextGameMessage(type) {
    const messages = GAME_MESSAGES[type];
    const bag = gameMessageBags[type];
    if (bag.length === 0) {
      for (let index = 0; index < messages.length; index += 1) {
        bag.push(index);
      }
      for (let index = bag.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [bag[index], bag[randomIndex]] = [bag[randomIndex], bag[index]];
      }
      if (
        bag.length > 1 &&
        bag[bag.length - 1] === lastGameMessageIndex[type]
      ) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
    }

    const index = bag.pop();
    lastGameMessageIndex[type] = index;
    return messages[index];
  }

  function showGameMessage(type) {
    const message = getNextGameMessage(type);
    clearGameMessageTimers();
    gameMessage.hidden = false;
    gameMessage.classList.remove("game-message--pop", "game-message--typing");
    gameMessageText.textContent = "";
    if (gameMessagePortrait.getAttribute("src") !== message.image) {
      gameMessagePortrait.src = message.image;
    }
    void gameMessage.offsetWidth;
    gameMessage.classList.add("game-message--pop");

    const characters = Array.from(message.text);
    let characterIndex = 0;
    const typeNextCharacter = () => {
      if (characterIndex >= characters.length) {
        gameMessageTypingTimerId = 0;
        return;
      }
      gameMessageText.textContent += characters[characterIndex];
      characterIndex += 1;
      gameMessageTypingTimerId = window.setTimeout(
        typeNextCharacter,
        CONFIG.gameMessage.typingSpeedMs,
      );
    };
    gameMessageTypingDelayId = window.setTimeout(() => {
      gameMessageTypingDelayId = 0;
      gameMessage.classList.add("game-message--typing");
      typeNextCharacter();
    }, CONFIG.gameMessage.typingDelayMs);
    gameMessageDismissTimerId = window.setTimeout(
      hideGameMessage,
      CONFIG.gameMessage.visibleDurationMs,
    );
  }

  function handleMissedItem(item) {
    if (item.missHandled) return;
    item.missHandled = true;
    showGameMessage("miss");
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CONFIG.canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * CONFIG.canvas.height,
    };
  }

  function isInsideSpotlight(x, y) {
    const dx = x - CONFIG.spotlight.x;
    const dy = y - CONFIG.spotlight.y;
    const distance = Math.hypot(dx, dy);
    if (distance > CONFIG.spotlight.radius) return false;
    const angle = Math.atan2(dy, dx);
    const difference = Math.atan2(
      Math.sin(angle - spotlightAngle),
      Math.cos(angle - spotlightAngle),
    );
    return (
      Math.abs(difference) <= (CONFIG.spotlight.angleDegrees * Math.PI) / 360
    );
  }

  function paintBackground(image, length, fallbackColor) {
    if (image.complete && image.naturalWidth > 0) {
      context.drawImage(
        image,
        0,
        0,
        image.naturalWidth,
        image.naturalHeight,
        -scrollX,
        0,
        length,
        CONFIG.background.backgroundHeight,
      );
      return;
    }
    context.fillStyle = fallbackColor;
    context.fillRect(-scrollX, 0, length, CONFIG.canvas.height);
    context.fillStyle = "rgb(223 204 255 / 28%)";
    for (let index = 0; index < 70; index += 1) {
      const worldX = (index * 619 + 97) % length;
      const y = (index * 173 + 49) % CONFIG.canvas.height;
      const x = worldX - scrollX;
      if (x >= -2 && x <= CONFIG.canvas.width + 2) {
        context.fillRect(x, y, index % 4 === 0 ? 2 : 1, 1);
      }
    }
  }

  function clipToSpotlight() {
    const halfAngle = (CONFIG.spotlight.angleDegrees * Math.PI) / 360;
    context.beginPath();
    context.moveTo(CONFIG.spotlight.x, CONFIG.spotlight.y);
    context.arc(
      CONFIG.spotlight.x,
      CONFIG.spotlight.y,
      CONFIG.spotlight.radius,
      spotlightAngle - halfAngle,
      spotlightAngle + halfAngle,
    );
    context.closePath();
    context.clip();
  }

  function drawSpotlightLayer() {
    context.save();
    clipToSpotlight();
    paintBackground(
      background2,
      CONFIG.background.background2Length,
      "#172338",
    );

    items.forEach((item) => {
      if (item.collected) return;
      const screenX = item.x - scrollX;
      const { width, height } = getItemImageSize(item);
      if (width === 0 || height === 0) return;
      if (
        screenX + width / 2 < 0 ||
        screenX - width / 2 > CONFIG.canvas.width ||
        item.y + height / 2 < 0 ||
        item.y - height / 2 > CONFIG.canvas.height
      ) {
        return;
      }
      context.save();
      if (
        CONFIG.background.accelerationStartAfterCollectedItems > 0 &&
        item.id <= CONFIG.background.accelerationStartAfterCollectedItems
      ) {
        context.shadowColor = CONFIG.collectible.milestoneGlow.shadowColor;
        context.shadowBlur = CONFIG.collectible.milestoneGlow.shadowBlur;
      }
      context.drawImage(item.image, screenX - width / 2, item.y - height / 2);
      context.restore();
    });
    context.restore();
  }

  function drawCollectionEffects() {
    const effect = CONFIG.collectible.collectionEffect;
    for (const item of items) {
      if (!item.collected) continue;

      const elapsedMs = item.collectionEffectElapsedMs;
      const screenX = item.x - scrollX;
      const { width, height } = getItemImageSize(item);
      if (
        elapsedMs < effect.blinkDurationMs &&
        effect.blinkDurationMs > 0 &&
        effect.blinkCount > 0 &&
        width > 0 &&
        height > 0
      ) {
        const blinkIntervalMs =
          effect.blinkDurationMs / (effect.blinkCount * 2);
        const isVisible = Math.floor(elapsedMs / blinkIntervalMs) % 2 === 0;
        if (isVisible) {
          context.save();
          clipToSpotlight();
          context.drawImage(
            item.image,
            screenX - width / 2,
            item.y - height / 2,
          );
          context.restore();
        }
      }

      if (elapsedMs >= effect.popupDurationMs || effect.popupDurationMs <= 0) {
        continue;
      }
      const progress = elapsedMs / effect.popupDurationMs;
      const fadeStart = 0.75;
      const opacity =
        progress <= fadeStart ? 1 : (1 - progress) / (1 - fadeStart);
      const textY =
        item.y - height / 2 - effect.popupOffsetY - effect.popupRise * progress;
      const text = `+${CONFIG.collectible.score}`;

      context.save();
      context.globalAlpha = opacity;
      context.font = `bold ${effect.popupFontSize}px "DotGothic16", "Courier New", monospace`;
      context.textAlign = "center";
      context.textBaseline = "bottom";
      context.lineJoin = "round";
      context.lineWidth = Math.max(2, effect.popupFontSize * 0.1);
      context.strokeStyle = effect.popupShadowColor;
      context.shadowColor = effect.popupShadowColor;
      context.shadowBlur = effect.popupShadowBlur;
      context.strokeText(text, screenX, textY);
      context.fillStyle = effect.popupColor;
      context.fillText(text, screenX, textY);
      context.restore();
    }
  }

  function updateCollectionAlert() {
    const milestone = CONFIG.background.accelerationStartAfterCollectedItems;
    collectionAlert.hidden = !(
      milestone > 0 &&
      (state === "running" || state === "paused") &&
      collectedItemCount >= milestone - 1 &&
      collectedItemCount < milestone
    );
  }

  function drawCharacter() {
    if (state !== "running") {
      if (state !== "ending") characterElement.hidden = true;
      activeCharacterMode = null;
      return;
    }

    const mode = maxScroll > 0 && scrollX / maxScroll > 0.5 ? "run" : "walk";
    if (mode !== activeCharacterMode) {
      activeCharacterMode = mode;
      const source = CONFIG.character[`${mode}Image`];
      const nextCharacter = document.createElement("img");
      nextCharacter.id = "game-character";
      nextCharacter.className = "game-character";
      nextCharacter.alt = "";
      nextCharacter.addEventListener(
        "error",
        () => reportMissingAsset(source),
        { once: true },
      );
      characterElement.replaceWith(nextCharacter);
      characterElement = nextCharacter;
      nextCharacter.src = source;
    }
    characterElement.style.left = `${((CONFIG.character.x - CONFIG.character.width / 2) / CONFIG.canvas.width) * 100}%`;
    characterElement.style.top = `${((CONFIG.character.y - CONFIG.character.height / 2) / CONFIG.canvas.height) * 100}%`;
    characterElement.style.width = `${(CONFIG.character.width / CONFIG.canvas.width) * 100}%`;
    characterElement.style.height = `${(CONFIG.character.height / CONFIG.canvas.height) * 100}%`;
    characterElement.hidden = false;
  }

  function freezeCharacterAnimation() {
    if (!(characterElement instanceof HTMLImageElement)) return;
    if (!characterElement.complete || characterElement.naturalWidth === 0) {
      characterElement.addEventListener(
        "load",
        () => {
          if (state === "ending") freezeCharacterAnimation();
        },
        { once: true },
      );
      return;
    }

    const frozenCharacter = document.createElement("canvas");
    frozenCharacter.id = characterElement.id;
    frozenCharacter.className = characterElement.className;
    frozenCharacter.style.cssText = characterElement.style.cssText;
    frozenCharacter.width = characterElement.naturalWidth;
    frozenCharacter.height = characterElement.naturalHeight;
    frozenCharacter
      .getContext("2d")
      .drawImage(
        characterElement,
        0,
        0,
        frozenCharacter.width,
        frozenCharacter.height,
      );
    characterElement.replaceWith(frozenCharacter);
    characterElement = frozenCharacter;
  }

  function resetCharacterAnimation() {
    characterElement.hidden = true;
    activeCharacterMode = null;
  }

  function positionEndingCharacter() {
    const screenX = CONFIG.ending.characterX - scrollX;
    characterButton.style.left = `${((screenX - CONFIG.ending.characterWidth / 2) / CONFIG.canvas.width) * 100}%`;
    characterButton.style.top = `${((CONFIG.ending.characterY - CONFIG.ending.characterHeight / 2) / CONFIG.canvas.height) * 100}%`;
    characterButton.style.pointerEvents = state === "ending" ? "auto" : "none";
  }

  function draw() {
    context.clearRect(0, 0, CONFIG.canvas.width, CONFIG.canvas.height);
    paintBackground(
      background1,
      CONFIG.background.background1Length,
      "#100d20",
    );
    drawSpotlightLayer();
    drawCollectionEffects();
    drawCharacter();
    positionEndingCharacter();
    updateHud();
    updateCollectionAlert();
  }

  function setOverlay(name) {
    Object.entries(overlays).forEach(([key, element]) => {
      element.hidden = key !== name;
    });
  }

  function stopAnimationLoop() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    }
    previousFrameTime = 0;
  }

  function startAnimationLoop() {
    if (animationFrameId || state !== "running") return;
    animationFrameId = requestAnimationFrame(frame);
  }

  function frame(timestamp) {
    animationFrameId = 0;
    if (state !== "running") return;
    if (!previousFrameTime) previousFrameTime = timestamp;
    const deltaSeconds = Math.min((timestamp - previousFrameTime) / 1000, 0.05);
    previousFrameTime = timestamp;
    update(deltaSeconds);
    draw();
    if (state === "running") animationFrameId = requestAnimationFrame(frame);
  }

  function update(deltaSeconds) {
    if (isDeveloperMode && developerScroll !== null) {
      scrollX = developerScroll;
      return;
    }
    updateBackgroundScroll(deltaSeconds);
    triggerScheduledBlackFlash();

    const characterX = CONFIG.character.x;
    const characterY = CONFIG.character.y;
    for (const item of items) {
      if (item.collected) {
        item.collectionEffectElapsedMs += deltaSeconds * 1000;
        continue;
      }

      const screenX = item.x - scrollX;
      const distance = Math.hypot(screenX - characterX, item.y - characterY);
      const backgroundScale = getBackgroundScale();
      const itemCollisionRadius =
        CONFIG.collectible.collisionRadius *
        Math.max(backgroundScale.x, backgroundScale.y);
      const touching =
        distance <= CONFIG.character.collisionRadius + itemCollisionRadius;
      if (touching && !item.touchingCharacter) {
        item.touchingCharacter = true;
        handleMissedItem(item);
        takeDamage();
        if (state !== "running") return;
      } else if (!touching) {
        item.touchingCharacter = false;
      }

      if (
        !item.offscreenHandled &&
        screenX + getItemImageSize(item).width / 2 < 0
      ) {
        item.offscreenHandled = true;
        handleMissedItem(item);
        currentCombo = CONFIG.combo.startingValue;
        resetComboEffect();
      }
    }

    if (health <= 0) {
      finishGame("failure");
      return;
    }
    if (scrollX >= maxScroll) finishGame("ending");
  }

  function getEndingApproachPosition() {
    const finalItem = items.at(-1);
    if (!finalItem) return maxScroll;
    return Math.min(maxScroll, Math.max(0, finalItem.x - CONFIG.character.x));
  }

  function updateBackgroundScroll(deltaSeconds) {
    if (endingApproachElapsed !== null) {
      advanceEndingApproach(deltaSeconds);
      return;
    }

    const approachPosition = getEndingApproachPosition();
    const currentSpeed = getBackgroundSpeed(scrollX, approachPosition);
    const nextScroll = scrollX + currentSpeed * deltaSeconds;
    if (nextScroll < approachPosition) {
      scrollX = nextScroll;
      return;
    }

    const distanceThisFrame = nextScroll - scrollX;
    const timeUntilApproach =
      distanceThisFrame > 0
        ? ((approachPosition - scrollX) / distanceThisFrame) * deltaSeconds
        : 0;
    scrollX = approachPosition;
    endingApproachStart = scrollX;
    const remainingDistance = maxScroll - endingApproachStart;
    const approachSpeed = getBackgroundSpeed(
      endingApproachStart,
      approachPosition,
    );
    endingApproachDuration =
      (CONFIG.background.endingDecelerationPower * remainingDistance) /
      approachSpeed;
    endingApproachElapsed = Math.max(0, deltaSeconds - timeUntilApproach);
    advanceEndingApproach(0);
  }

  function getBackgroundSpeed(position, accelerationEnd) {
    if (accelerationStartScrollX === null) return CONFIG.background.speed;

    const accelerationDistance = accelerationEnd - accelerationStartScrollX;
    const progress =
      accelerationDistance > 0
        ? Math.min(
            1,
            Math.max(
              0,
              (position - accelerationStartScrollX) / accelerationDistance,
            ),
          )
        : 1;
    const speedIncrease =
      CONFIG.background.speedIncreaseAtStart +
      (CONFIG.background.speedIncreaseAtEnd -
        CONFIG.background.speedIncreaseAtStart) *
        progress;
    return CONFIG.background.speed + speedIncrease;
  }

  function advanceEndingApproach(deltaSeconds) {
    endingApproachElapsed = Math.min(
      endingApproachDuration,
      endingApproachElapsed + deltaSeconds,
    );
    const progress =
      endingApproachDuration > 0
        ? endingApproachElapsed / endingApproachDuration
        : 1;
    scrollX =
      endingApproachStart +
      (maxScroll - endingApproachStart) *
        (1 - (1 - progress) ** CONFIG.background.endingDecelerationPower);
  }

  function takeDamage() {
    if (isDeveloperMode) return;
    health = Math.max(0, health - 1);
    currentCombo = CONFIG.combo.startingValue;
    resetComboEffect();
    if (flashTimerId) window.clearTimeout(flashTimerId);
    isFlashing = false;
    healthDisplay.classList.remove("health-display--flash");
    void healthDisplay.offsetWidth;
    isFlashing = true;
    damageVignette.classList.remove("damage-vignette--flash");
    void damageVignette.offsetWidth;
    damageVignette.classList.add("damage-vignette--flash");
    criticalHealthVignette.classList.toggle(
      "critical-health-vignette--active",
      health === 1,
    );
    updateHud();
    flashTimerId = window.setTimeout(() => {
      flashTimerId = 0;
      isFlashing = false;
      damageVignette.classList.remove("damage-vignette--flash");
      updateHud();
    }, healthFlashEffect.blinkDurationMs);
    if (health === 0) finishGame("failure");
  }

  function finishGame(nextState) {
    if (state !== "running") return;
    stopAnimationLoop();
    clearBlackFlash();
    if (nextState === "ending") freezeCharacterAnimation();
    else resetCharacterAnimation();
    state = nextState;
    hideGameMessage();
    damageVignette.classList.remove("damage-vignette--flash");
    criticalHealthVignette.classList.add("critical-health-vignette--fading");
    if (nextState === "failure") {
      beginDeathSequence();
    } else {
      deathPurpleOverlay.classList.remove("death-purple-overlay--active");
      gameHud.classList.remove("hud--death-dialogue");
      endingInteraction.classList.remove("ending-interaction--death");
      setOverlay(null);
      endingInteraction.hidden = false;
      endingDialogueScene.hidden = true;
      endingDialogue.textContent = "";
      endingFinishButton.hidden = true;
      characterButton.hidden = false;
      characterButton.setAttribute("aria-expanded", "false");
      dialogueIndex = 0;
      isDialogueTyping = false;
      dialogueMode = "ending";
      activeDialogue = ENDING_DIALOGUE;
      endingFinishButton.querySelector("span").textContent = "查看分數";
    }
    draw();
  }

  function beginDeathSequence() {
    if (deathTimerId) window.clearTimeout(deathTimerId);
    dialogueMode = "death";
    activeDialogue = DEATH_DIALOGUE;
    dialogueIndex = 0;
    isDialogueTyping = false;
    deathPurpleOverlay.classList.remove("death-purple-overlay--active");
    gameHud.classList.remove("hud--death-dialogue");
    endingInteraction.classList.remove("ending-interaction--death");
    endingInteraction.hidden = true;
    endingDialogueScene.hidden = true;
    const deathArt = document.querySelector("#death-art");
    deathReplay += 1;
    deathArt.src = `./image/game/screen/die.gif?death=${deathReplay}`;
    setOverlay("failure");
    deathTimerId = window.setTimeout(() => {
      deathTimerId = 0;
      beginDeathDialogue();
    }, 3000);
  }

  function beginDeathDialogue() {
    if (state !== "failure") return;
    state = "dialogue";
    setOverlay(null);
    deathPurpleOverlay.classList.add("death-purple-overlay--active");
    gameHud.classList.add("hud--death-dialogue");
    endingInteraction.classList.add("ending-interaction--death");
    endingInteraction.hidden = false;
    characterButton.hidden = true;
    endingDialogueScene.hidden = false;
    endingFinishButton.querySelector("span").textContent = "往前走";
    dialogueIndex = 0;
    resetDialoguePortraits();
    renderEndingDialogue();
  }

  function updateDialogueControls() {
    const hasNextLine = dialogueIndex < activeDialogue.lines.length - 1;
    endingContinue.hidden = isDialogueTyping || !hasNextLine;
    endingFinishButton.hidden = isDialogueTyping || hasNextLine;
  }

  function setDialoguePortraitImage(image, source) {
    if (image.getAttribute("src") !== source) image.src = source;
  }

  function resetDialoguePortraits() {
    setDialoguePortraitImage(
      endingPortraitAImage,
      activeDialogue.portraits.player.image,
    );
    const rightPortrait =
      activeDialogue.portraits.director ?? activeDialogue.portraits.shadow;
    setDialoguePortraitImage(endingPortraitBImage, rightPortrait.image);
  }

  function getEndingDialogueText(line) {
    return line.text
      .replace(/\{n\}/g, () => String(collectedItemCount))
      .replace(/\{暱稱\}/g, () => activeDialogue.portraits.player.name);
  }

  function renderEndingDialogue() {
    const line = activeDialogue.lines[dialogueIndex];
    const speaker = activeDialogue.portraits[line.speaker];
    endingSpeaker.textContent = speaker.name;
    endingDialogue.textContent = "";
    const speakerPortraitImage =
      line.speaker === "player" ? endingPortraitAImage : endingPortraitBImage;
    setDialoguePortraitImage(
      speakerPortraitImage,
      line.images?.[line.speaker] ?? speaker.image,
    );
    const isPlayerSpeaking = line.speaker === "player";
    endingPortraitA.classList.toggle(
      "ending-portrait--dimmed",
      !isPlayerSpeaking,
    );
    endingPortraitB.classList.toggle(
      "ending-portrait--dimmed",
      isPlayerSpeaking,
    );
    const speakerPortrait =
      line.speaker === "player" ? endingPortraitA : endingPortraitB;
    endingPortraitA.classList.remove("ending-portrait--speaking");
    endingPortraitB.classList.remove("ending-portrait--speaking");
    void speakerPortrait.offsetWidth;
    speakerPortrait.classList.add("ending-portrait--speaking");
    isDialogueTyping = true;
    updateDialogueControls();

    const characters = Array.from(getEndingDialogueText(line));
    let characterIndex = 0;
    const typeNextCharacter = () => {
      if (state !== "dialogue") return;
      if (characterIndex >= characters.length) {
        dialogueTimerId = 0;
        isDialogueTyping = false;
        resumeDialogueTyping = null;
        window.stopDialogueTypingSound();
        updateDialogueControls();
        return;
      }
      endingDialogue.textContent += characters[characterIndex];
      characterIndex += 1;
      dialogueTimerId = window.setTimeout(
        typeNextCharacter,
        CONFIG.ending.dialogue.typingSpeedMs,
      );
    };
    resumeDialogueTyping = () => {
      window.startDialogueTypingSound();
      typeNextCharacter();
    };
    resumeDialogueTyping();
  }

  // 結局對話演出：逐字顯示、點擊補完文字，以及切換段落。
  function clearDialogueTimer() {
    if (dialogueTimerId) {
      window.clearTimeout(dialogueTimerId);
      dialogueTimerId = 0;
    }
    window.stopDialogueTypingSound();
  }

  function beginEndingDialogue() {
    if (state !== "ending") return;
    state = "dialogue";
    dialogueMode = "ending";
    activeDialogue = ENDING_DIALOGUE;
    deathPurpleOverlay.classList.remove("death-purple-overlay--active");
    gameHud.classList.remove("hud--death-dialogue");
    endingInteraction.classList.remove("ending-interaction--death");
    endingFinishButton.querySelector("span").textContent = "查看分數";
    characterButton.hidden = true;
    characterButton.setAttribute("aria-expanded", "true");
    endingDialogueScene.hidden = false;
    dialogueIndex = 0;
    resetDialoguePortraits();
    renderEndingDialogue();
    draw();
  }

  function advanceEndingDialogue() {
    if (state !== "dialogue") return;
    if (isDialogueTyping) {
      clearDialogueTimer();
      endingDialogue.textContent = getEndingDialogueText(
        activeDialogue.lines[dialogueIndex],
      );
      isDialogueTyping = false;
      updateDialogueControls();
      return;
    }
    if (dialogueIndex >= activeDialogue.lines.length - 1) return;
    dialogueIndex += 1;
    renderEndingDialogue();
  }

  function beginGame() {
    if (state !== "intro") return;
    startGameBackgroundMusic();
    resetBlackFlashSchedule();
    state = "running";
    endingInteraction.hidden = false;
    setOverlay(null);
    previousFrameTime = 0;
    draw();
    startAnimationLoop();
  }

  function startGameBackgroundMusic() {
    try {
      if (!gameBgmAudioContext) {
        const AudioContextConstructor =
          window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
          throw new Error("Web Audio API is not supported.");
        }

        const audioContext = new AudioContextConstructor();
        const gain = audioContext.createGain();
        const source = audioContext.createMediaElementSource(gameBgm);
        gain.gain.value = 1.5;
        source.connect(gain);
        gain.connect(audioContext.destination);
        gameBgmAudioContext = audioContext;
      }
      gameBgmAudioContext.resume().catch((error) => {
        console.error("[Light the Void] 背景音樂增益啟用失敗。", error);
      });
    } catch (error) {
      console.error("[Light the Void] 背景音樂增益設定失敗。", error);
    }

    gameBgm.play().catch((error) => {
      console.error("[Light the Void] 背景音樂播放失敗。", error);
    });
  }

  function pauseGame() {
    if (state !== "running" && state !== "ending" && state !== "dialogue") {
      return;
    }
    pausedFromState = state;
    state = "paused";
    stopAnimationLoop();
    clearBlackFlash();
    if (pausedFromState === "running") resetCharacterAnimation();
    if (pausedFromState === "dialogue") clearDialogueTimer();
    setOverlay("pause");
    replayPauseBackground();
  }

  function replayPauseBackground() {
    clearPauseIntro();
    pauseMenuCard.classList.remove("pause-card--ready");
    pauseIntroReplay += 1;

    pauseIntroLoadHandler = () => {
      clearPauseIntro();
      pauseIntroTimerId = window.setTimeout(() => {
        pauseMenuCard.classList.add("pause-card--ready");
        pauseIntroTimerId = 0;
      }, PAUSE_BACKGROUND_CYCLE_DURATION_MS);
    };
    pauseIntroErrorHandler = () => {
      clearPauseIntro();
      pauseMenuCard.classList.add("pause-card--ready");
    };

    pauseMenuArt.addEventListener("load", pauseIntroLoadHandler);
    pauseMenuArt.addEventListener("error", pauseIntroErrorHandler);
    pauseMenuArt.src = `${pauseMenuArtSource}?replay=${pauseIntroReplay}`;
  }

  function clearPauseIntro() {
    if (pauseIntroTimerId) {
      window.clearTimeout(pauseIntroTimerId);
      pauseIntroTimerId = 0;
    }
    if (pauseIntroLoadHandler) {
      pauseMenuArt.removeEventListener("load", pauseIntroLoadHandler);
      pauseIntroLoadHandler = null;
    }
    if (pauseIntroErrorHandler) {
      pauseMenuArt.removeEventListener("error", pauseIntroErrorHandler);
      pauseIntroErrorHandler = null;
    }
  }

  function resumeGame() {
    if (state !== "paused") return;
    clearPauseIntro();
    state = pausedFromState;
    setOverlay(null);
    if (state === "running") {
      previousFrameTime = 0;
      startAnimationLoop();
    } else {
      draw();
      if (state === "dialogue" && isDialogueTyping) {
        resumeDialogueTyping?.();
      }
    }
  }

  function restartGame() {
    stopAnimationLoop();
    clearPauseIntro();
    clearDialogueTimer();
    if (deathTimerId) {
      window.clearTimeout(deathTimerId);
      deathTimerId = 0;
    }
    resumeDialogueTyping = null;
    clearBlackFlash();
    if (flashTimerId) {
      window.clearTimeout(flashTimerId);
      flashTimerId = 0;
    }
    state = "intro";
    pausedFromState = "running";
    scrollX = CONFIG.background.startPosition;
    score = CONFIG.player.startingScore;
    health = CONFIG.player.startingHealth;
    currentCombo = CONFIG.combo.startingValue;
    resetComboEffect();
    maxCombo = CONFIG.combo.startingValue;
    isFlashing = false;
    damageVignette.classList.remove("damage-vignette--flash");
    criticalHealthVignette.classList.remove(
      "critical-health-vignette--active",
      "critical-health-vignette--fading",
    );
    collectedItemCount = 0;
    Object.keys(gameMessageBags).forEach((type) => {
      gameMessageBags[type].length = 0;
      lastGameMessageIndex[type] = null;
    });
    hideGameMessage();
    accelerationStartScrollX =
      CONFIG.background.accelerationStartAfterCollectedItems <= 0
        ? CONFIG.background.startPosition
        : null;
    dialogueIndex = 0;
    isDialogueTyping = false;
    endingApproachElapsed = null;
    endingApproachStart = 0;
    endingApproachDuration = 0;
    developerScroll = null;
    items = makeItems();
    endingInteraction.hidden = true;
    endingDialogueScene.hidden = true;
    endingFinishButton.hidden = true;
    finalEndingScreen.hidden = true;
    finalEndingScreen.classList.remove(
      "final-ending-screen--animating",
      "final-ending-screen--paused",
    );
    deathPurpleOverlay.classList.remove("death-purple-overlay--active");
    gameHud.classList.remove("hud--death-dialogue");
    endingInteraction.classList.remove("ending-interaction--death");
    dialogueMode = "ending";
    activeDialogue = ENDING_DIALOGUE;
    endingFinishButton.querySelector("span").textContent = "查看分數";
    characterButton.hidden = false;
    characterButton.setAttribute("aria-expanded", "false");
    document.querySelector("#developer-scroll").value = String(scrollX);
    setOverlay("intro");
    draw();
  }

  function showResult() {
    if (
      state !== "dialogue" ||
      isDialogueTyping ||
      dialogueIndex !== activeDialogue.lines.length - 1
    ) {
      return;
    }
    if (dialogueMode === "death") {
      window.location.href = CONFIG.nextGamePath;
      return;
    }
    const originalScore = score;
    const highestCombo = maxCombo;
    const comboBonus = highestCombo * CONFIG.combo.comboBonusMultiplier;
    const finalScore = originalScore + comboBonus;
    document.querySelector("#result-traveler-name").textContent =
      ENDING_DIALOGUE.portraits.player.name;
    document.querySelector("#result-base-score").textContent =
      String(originalScore);
    document.querySelector("#result-max-combo").textContent =
      String(highestCombo);
    document.querySelector("#result-bonus").textContent = String(comboBonus);
    document.querySelector("#result-total").textContent = String(finalScore);
    state = "result";
    endingInteraction.hidden = true;
    endingDialogueScene.hidden = true;
    finalEndingScreen.hidden = true;
    setOverlay("result");
  }

  function continueToFinalEnding() {
    if (state !== "result") return;
    state = "final";
    setOverlay(null);
    finalEndingScreen.classList.add("final-ending-screen--animating");
    finalEndingScreen.hidden = false;
  }

  function collectAt(point) {
    if (state !== "running" || isDeveloperMode) return;
    for (const item of items) {
      if (item.collected) continue;
      const screenX = item.x - scrollX;
      const { width, height } = getItemImageSize(item);
      if (width === 0 || height === 0) continue;
      const clickPadding =
        CONFIG.collectible.clickPadding *
        Math.max(getBackgroundScale().x, getBackgroundScale().y);
      const halfWidth = width / 2 + clickPadding;
      const halfHeight = height / 2 + clickPadding;
      const insideHitbox =
        Math.abs(point.x - screenX) <= halfWidth &&
        Math.abs(point.y - item.y) <= halfHeight;
      if (!insideHitbox || !isInsideSpotlight(screenX, item.y)) continue;

      item.collected = true;
      window.playCollectionSound(item.imageNumber);
      showJumpscare(item.imageNumber);
      item.collectionEffectElapsedMs = 0;
      item.touchingCharacter = false;
      collectedItemCount += 1;
      if (
        accelerationStartScrollX === null &&
        collectedItemCount >=
          CONFIG.background.accelerationStartAfterCollectedItems
      ) {
        accelerationStartScrollX = scrollX;
      }
      score += CONFIG.collectible.score;
      currentCombo += 1;
      maxCombo = Math.max(maxCombo, currentCombo);
      showComboEffect();
      if (currentCombo % CONFIG.gameMessage.streakSize === 0) {
        showGameMessage("streak");
      }
      draw();
      return;
    }
  }

  function showJumpscare(imageNumber) {
    const image = jumpscareImages.get(imageNumber);
    if (!image) return;

    jumpscareOverlay.hidden = true;
    if (jumpscareTimerId !== null) {
      window.clearTimeout(jumpscareTimerId);
      jumpscareTimerId = null;
    }
    const requestId = ++jumpscareRequestId;
    const displayImage = () => {
      if (requestId !== jumpscareRequestId) return;

      jumpscareOverlay.src = image.getAttribute("src");
      jumpscareOverlay.hidden = false;
      jumpscareOverlay.classList.remove("jumpscare-overlay--pop");
      void jumpscareOverlay.offsetWidth;
      jumpscareOverlay.classList.add("jumpscare-overlay--pop");
      jumpscareTimerId = window.setTimeout(() => {
        jumpscareOverlay.hidden = true;
        jumpscareOverlay.classList.remove("jumpscare-overlay--pop");
        jumpscareTimerId = null;
      }, CONFIG.jumpscare.displayDurationMs);
    };

    if (image.complete && image.naturalWidth > 0) {
      displayImage();
      return;
    }

    const onLoad = () => {
      image.removeEventListener("error", onError);
      displayImage();
    };
    const onError = () => image.removeEventListener("load", onLoad);
    image.addEventListener("load", onLoad, { once: true });
    image.addEventListener("error", onError, { once: true });
  }

  function resetBlackFlashSchedule() {
    const firstTrigger = 0.18 + Math.random() * 0.06;
    const intervals = [0.24, 0.19, 0.13];
    blackFlashTriggers = [firstTrigger];
    intervals.forEach((interval, index) => {
      const variation = index === 0 ? 0.06 : 0.04;
      blackFlashTriggers.push(
        blackFlashTriggers.at(-1) + interval + Math.random() * variation,
      );
    });
    nextBlackFlashIndex = 0;
  }

  function triggerScheduledBlackFlash() {
    if (maxScroll <= 0) return;
    const progress = scrollX / maxScroll;
    while (
      nextBlackFlashIndex < blackFlashTriggers.length &&
      progress >= blackFlashTriggers[nextBlackFlashIndex]
    ) {
      showBlackFlash();
      nextBlackFlashIndex += 1;
    }
  }

  function showBlackFlash() {
    blackFlashCyclesRemaining = 1 + Math.floor(Math.random() * 2);
    startBlackFlashCycle();
  }

  function startBlackFlashCycle() {
    const { minimumDurationMs, maximumDurationMs } = CONFIG.blackScreenFlash;
    const durationMs =
      minimumDurationMs +
      Math.floor(Math.random() * (maximumDurationMs - minimumDurationMs + 1));
    blackFlashOverlay.style.setProperty(
      "--black-flash-duration",
      `${durationMs}ms`,
    );
    blackFlashOverlay.classList.remove("black-flash-overlay--active");
    void blackFlashOverlay.offsetWidth;
    blackFlashOverlay.classList.add("black-flash-overlay--active");
  }

  function handleBlackFlashAnimationEnd(event) {
    if (
      event.animationName !== "black-screen-flicker" ||
      !blackFlashOverlay.classList.contains("black-flash-overlay--active")
    ) {
      return;
    }

    blackFlashCyclesRemaining -= 1;
    if (blackFlashCyclesRemaining > 0) {
      startBlackFlashCycle();
      return;
    }
    blackFlashOverlay.classList.remove("black-flash-overlay--active");
  }

  function clearBlackFlash() {
    blackFlashOverlay.classList.remove("black-flash-overlay--active");
    blackFlashCyclesRemaining = 0;
  }

  canvas.addEventListener("pointermove", (event) => {
    const point = canvasPoint(event);
    const dx = point.x - CONFIG.spotlight.x;
    const dy = point.y - CONFIG.spotlight.y;
    if (dx !== 0 || dy !== 0) spotlightAngle = Math.atan2(dy, dx);
    if (state === "running" || state === "intro" || state === "paused") draw();
  });

  canvas.addEventListener("pointerdown", (event) => {
    if (state !== "running") return;
    collectAt(canvasPoint(event));
  });

  document.querySelector("#start-button").addEventListener("click", beginGame);
  document.querySelector("#pause-button").addEventListener("click", pauseGame);
  document
    .querySelector("#resume-button")
    .addEventListener("click", resumeGame);
  document
    .querySelector("#pause-retry-button")
    .addEventListener("click", restartGame);
  document.querySelector("#home-button").addEventListener("click", () => {
    window.playButtonSoundUntilHalf().then(() => {
      window.location.href = CONFIG.homePath;
    });
  });
  document.querySelectorAll("[data-go-home]").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = CONFIG.homePath;
    });
  });
  resultContinueButton.addEventListener("click", continueToFinalEnding);
  finalEndingArt.addEventListener("animationend", (event) => {
    if (event.animationName !== "final-ending-art-pop" || state !== "final") {
      return;
    }
    finalEndingScreen.classList.remove(
      "final-ending-screen--animating",
      "final-ending-screen--paused",
    );
  });
  characterButton.addEventListener("click", beginEndingDialogue);
  endingDialoguePanel.addEventListener("click", advanceEndingDialogue);
  endingFinishButton.addEventListener("click", showResult);

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (state === "running" || state === "ending" || state === "dialogue") {
      pauseGame();
    } else if (state === "paused") {
      resumeGame();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "running") pauseGame();
  });

  window.addEventListener("pagehide", () => {
    stopAnimationLoop();
    clearDialogueTimer();
    if (deathTimerId) window.clearTimeout(deathTimerId);
    if (flashTimerId) window.clearTimeout(flashTimerId);
    clearPauseIntro();
  });

  if (isDeveloperMode) {
    const panel = document.querySelector("#developer-panel");
    const scaleInput = document.querySelector("#developer-scale");
    const scrollInput = document.querySelector("#developer-scroll");
    const positionOutput = document.querySelector("#developer-position");
    panel.hidden = false;
    scrollInput.max = String(maxScroll);
    scaleInput.addEventListener("input", () => {
      shell.style.width = `${Number(scaleInput.value) * 100}%`;
      shell.style.margin = "auto";
    });
    scrollInput.addEventListener("input", () => {
      developerScroll = Number(scrollInput.value);
      scrollX = developerScroll;
      positionOutput.textContent = `${Math.round(scrollX)} px`;
      draw();
    });
  }

  const gameResizeObserver = new ResizeObserver(resizeGame);
  gameResizeObserver.observe(shell);
  resizeGame();
  items = makeItems();
  updateHud();
  draw();

  const gameOpening = document.querySelector("#game-eye-opening");
  const gameOpeningImage = document.querySelector("#game-eye-image");
  gameOpeningImage.addEventListener(
    "load",
    () => {
      window.setTimeout(() => {
        gameOpening.hidden = true;
      }, GAME_OPENING_DURATION_MS);
    },
    { once: true },
  );
  gameOpeningImage.addEventListener(
    "error",
    () => {
      console.error("[Light the Void] 遊戲開場動畫載入失敗。");
      gameOpening.hidden = true;
    },
    { once: true },
  );
  gameOpeningImage.src = gameOpeningImage.dataset.src;
})();
