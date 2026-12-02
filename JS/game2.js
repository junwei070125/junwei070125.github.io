(() => {
  "use strict";

  const CONFIG = {
    // 遊戲邏輯座標基準；寬度會依視窗比例自動調整，通常只需修改高度。
    canvas: { width: 1280, height: 720 },
    // 暫停選單「返回主畫面」的目的地。
    homePath: "./index.html",
    background: {
      // 遊戲開始時背景的水平世界座標。
      startPosition: 0,
      // 背景初始水平速度，單位為畫布像素／秒。
      speed: 300,
      // 每收集一個物件，背景速度增加的數值（畫布像素／秒）。
      speedIncreasePerCollectedItem: 200,
      // 背景終點減速曲線；數值越大，越晚減速。
      endingDecelerationPower: 2,
      // 背景圖片在世界座標中的顯示寬度。
      background3Length: 11264,
      // 前景背景圖片在世界座標中的顯示寬度。
      background4Length: 11264,
      // 背景圖片的顯示高度。
      backgroundHeight: 720,
      // 微調背景終點位置的像素值。
      endPadding: 0,
    },
    spotlight: {
      // 扇形圓心的基準水平座標；實際圓心會隨角色跳躍上下移動。
      x: 300,
      // 扇形圓心的基準垂直座標；實際圓心會加上角色的跳躍位移。
      y: 440,
      // 扇形遮罩的半徑，單位為畫布像素。
      radius: 650,
      // 扇形遮罩的角度，單位為度。
      angleDegrees: 60,
      // 遊戲開始時扇形朝向的角度，0 度為向右。
      initialDirectionDegrees: 0,
    },
    character: {
      // 角色中心的固定水平座標。
      x: 250,
      // 角色站立時中心的垂直座標。
      y: 420,
      // 角色圖片的顯示寬度與高度。
      width: 115,
      height: 150,
      // 角色碰撞圓半徑，單位為畫布像素。
      collisionRadius: 48,
      // 跳躍起始垂直速度；負值代表向上，絕對值越大跳得越高。
      jumpVelocity: -760,
      // 跳躍重力，單位為畫布像素／秒平方；數值越大落下越快。
      gravity: 1700,
      // 角色使用的動畫圖片路徑。
      image: "./image/game/character/character-1.gif",
      opacity: 0.3,
    },
    collectible: {
      // 物件總數，必須與下方 ITEM_POSITIONS 的項目數相同。
      count: 8,
      // 通關所需收集數量。
      target: 5,
      // 物件碰撞圓半徑，單位為畫布像素。
      collisionRadius: 38,
      // 物件圖片依背景縮放比例顯示；實際尺寸由各圖片素材尺寸決定。
      // 物件圖片編號與圖片路徑的對應表。
      images: {
        1: "./image/game/light/light-1.png",
        2: "./image/game/light/light-2.png",
        3: "./image/game/light/light-3.png",
        5: "./image/game/light/light-5.png",
      },
    },
    // 背景底層與扇形遮罩前景使用的圖片路徑。
    background3: "./image/game/background/background-3.png",
    background4: "./image/game/background/background-4.png",
    puzzle: {
      // puzzle-1.png 至 puzzle-4.png 所在資料夾。
      imageDirectory: "./image/game/CG/",
      // 拼圖完成後先顯示的圖片。
      firstImage: "./image/game/CG/pic-1.png",
      // 第一張圖片按鈕點擊後顯示的圖片。
      completeImage: "./image/game/CG/pic-2.png",
      // >>> pic-1 / pic-2 按鈕與圖片的垂直間距（CSS 像素）；可調整此值。
      imageContinueButtonGap: 20,
      // 拼圖目標底圖；尺寸比例作為碎片共用縮放比例的參考。
      targetImage: "./image/game/CG/target.png",
      // 拼圖拖曳到正確位置時的吸附距離，單位為拼圖版面座標。
      snapTolerance: 48,
      // 目標圖在拼圖畫面中最多佔用的寬、高比例；據此算出所有圖共用縮放比例。
      maxWidthRatio: 0.36,
      maxHeightRatio: 0.68,
      // target.png 原始尺寸，僅供圖片載入前計算響應式縮放比例。
      referenceSize: { width: 2480, height: 3100 },
      // 固定比例拼圖版面的座標基準；座標皆相對於這個版面。
      layoutSize: { width: 1280, height: 720 },
      // target.png 置中位置（拼圖版面座標）。
      targetCenter: { x: 640, y: 370 },
      // 每片拼圖的 start 是起始中心座標，target 是正確中心座標（拼圖版面座標）。
      pieces: [
        { id: 1, start: { x: 145, y: 240 }, target: { x: 553, y: 439 } },
        { id: 2, start: { x: 1135, y: 240 }, target: { x: 714, y: 454 } },
        { id: 3, start: { x: 145, y: 515 }, target: { x: 725, y: 297 } },
        { id: 4, start: { x: 1135, y: 515 }, target: { x: 568, y: 263 } },
      ],
    },
    dialogue: {
      // 對話逐字顯示的間隔時間，單位為毫秒。
      typingSpeedMs: 45,
      layout: {
        portraitA: { left: "4%", bottom: "24%", width: "34%", height: "70%" },
        portraitB: {
          right: "4%",
          bottom: "24%",
          width: "34%",
          height: "70%",
        },
        // 對話框相對遊戲畫面的 CSS 位置與寬度。
        panel: { left: "7%", bottom: "4%", width: "86%" },
      },
    },
  };

  // 對話角色名稱與台詞。
  const ENDING_DIALOGUE = {
    speakers: {
      player: { name: "玩家", image: "./image/game/tachie/tachieA-1.png" },
      director: { name: "主任", image: "./image/game/tachie/tachieB-1.PNG" },
    },
    lines: [
      {
        speaker: "player",
        text: "主任,醒醒。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "......頭好痛......",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "你終於醒了。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "{暱稱}?你怎麼會......",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "你讓我很失望。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "什麼?",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "從哪裡跌倒從哪裡站起的呀,你說的啊,你怎麼自己也沒辦到。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "你....?!",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "嗯...我想起來了。你並沒有錯,你已經做的很好了,亂攬責任可不是負責任的意思。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "可是你.....",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "是我自己衝進去的,那是我的選擇。再來一次,我應該也會那麼選擇,你不用替我的選擇承擔代價。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "可是如果我再多做一點......再多做好一點,你是不是就不會.....",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "我知道,我看到你寫的卡片了。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "......你看到了啊。寫得很難看吧。",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "很難看,字都糊了。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "糊了就糊了,糊了你不也還是把他看完了",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "嗯。看完了。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "等等,你的手......",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "剛剛受了點傷，力氣用光了。而且我本來,就不該在這裡留這麼久。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "你又要走了嗎...?",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "你還記得嗎?你說過,以後你走在我旁邊,我就不會摔了。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "......我說過這種話嗎。",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "你小時候說的,我可記得很清楚。所以這麼多年,你一直都在我旁邊。可是我自己跑太快,讓你追不上。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "你真的很讓人操心。",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "嗯,我知道。所以......",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "player",
        text: "你要好好照顧自己。下班之後,記得回家睡覺。別再讓我失望了,好嗎?",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "......好。",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
      {
        speaker: "player",
        text: "謝謝你,大傻子。",
        images: { player: "./image/game/tachie/tachieA-1.png" },
      },
      {
        speaker: "director",
        text: "你才傻....",
        images: { director: "./image/game/tachie/tachieB-1.PNG" },
      },
    ],
  };
  const PRE_ENDING_MESSAGE = "這次 換我去找你。";
  const PRE_ENDING_MESSAGE_DELAY_MS = 2000;
  const ENDING_DIALOGUE_HOLD_MS = 2000;
  const ENDING_FADE_DURATION_MS = 1600;
  const travelerName =
    new URLSearchParams(window.location.search).get("traveler")?.trim() ||
    sessionStorage.getItem("travelerName")?.trim();
  if (travelerName) ENDING_DIALOGUE.speakers.player.name = travelerName;

  // 物件固定背景世界座標；逐項設定 x、y（畫布像素）及使用的 light 圖片編號。
  const ITEM_POSITIONS = [
    { x: 1040, y: 264, imageNumber: 1 },
    { x: 2060, y: 264, imageNumber: 5 },
    { x: 2915, y: 417, imageNumber: 2 },
    { x: 4120, y: 264, imageNumber: 1 },
    { x: 5140, y: 264, imageNumber: 5 },
    { x: 6480, y: 407, imageNumber: 3 },
    { x: 7160, y: 264, imageNumber: 1 },
    { x: 8040, y: 417, imageNumber: 2 },
    // { x: 5940, y: 325, imageNumber: 3 },
    // { x: 6600, y: 305, imageNumber: 1 },
  ];

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const shell = document.querySelector(".game-shell");
  const eidIntroOverlay = document.querySelector("#eid-intro-overlay");
  const eidIntroImage = document.querySelector("#eid-intro-image");
  const characterElement = document.querySelector("#game-character");
  const hud = document.querySelector(".hud");
  const scoreDisplay = document.querySelector("#score-display");
  const introOverlay = document.querySelector("#intro-overlay");
  const pauseOverlay = document.querySelector("#pause-overlay");
  const failureOverlay = document.querySelector("#failure-overlay");
  const puzzleScreen = document.querySelector("#puzzle-screen");
  const puzzleLayout = document.querySelector("#puzzle-layout");
  const puzzleBoard = document.querySelector("#puzzle-board");
  const imageRevealScreen = document.querySelector("#image-reveal-screen");
  const imageRevealLayout = document.querySelector("#image-reveal-layout");
  const revealedImage = document.querySelector("#revealed-image");
  const imageContinueButton = document.querySelector("#image-continue-button");
  const imageContinueText = imageContinueButton.querySelector("span");
  const letterScreen = document.querySelector("#letter-screen");
  const letterContent = document.querySelector("#letter-content");
  const letterContinueButton = document.querySelector(
    "#letter-continue-button",
  );
  const memoryScreen = document.querySelector("#memory-screen");
  const memoryText = document.querySelector("#memory-text");
  const endingInteraction = document.querySelector("#ending-interaction");
  const endingDialogueScene = document.querySelector("#ending-dialogue-scene");
  const endingDialoguePanel = document.querySelector("#ending-dialogue-panel");
  const endingSpeaker = document.querySelector("#ending-speaker");
  const endingDialogue = document.querySelector("#ending-dialogue");
  const endingContinue = document.querySelector("#ending-continue");
  const endingPortraitA = document.querySelector("#ending-portrait-a");
  const endingPortraitB = document.querySelector("#ending-portrait-b");
  const endingPortraitAImage = endingPortraitA.querySelector("img");
  const endingPortraitBImage = endingPortraitB.querySelector("img");
  const endingFadeOverlay = document.querySelector("#ending-fade-overlay");
  const finalEndingScreen = document.querySelector("#final-ending-screen");
  const gameBgm = document.querySelector("#game-bgm");
  const pauseMenuArt = document.querySelector("#pause-overlay .menu-art");
  const pauseMenuCard = pauseMenuArt.closest(".pause-card");
  const missingAssets = new Set();
  const itemImages = new Map();
  const EID_INTRO_DURATION_MS = 2040;

  function finishEidIntro() {
    window.setTimeout(() => {
      eidIntroOverlay.hidden = true;
    }, EID_INTRO_DURATION_MS);
  }

  if (eidIntroImage.complete) {
    if (eidIntroImage.naturalWidth > 0) {
      finishEidIntro();
    } else {
      console.error("[Light the Void] 開場動畫載入失敗。");
      eidIntroOverlay.hidden = true;
    }
  } else {
    eidIntroImage.addEventListener("load", finishEidIntro, { once: true });
    eidIntroImage.addEventListener(
      "error",
      () => {
        console.error("[Light the Void] 開場動畫載入失敗。");
        eidIntroOverlay.hidden = true;
      },
      { once: true },
    );
  }

  if (ITEM_POSITIONS.length !== CONFIG.collectible.count) {
    throw new RangeError(
      `物件座標數量（${ITEM_POSITIONS.length}）必須與 collectible.count（${CONFIG.collectible.count}）一致。`,
    );
  }
  const items = ITEM_POSITIONS.map((position, index) => ({
    id: index + 1,
    ...position,
    collected: false,
  }));
  const puzzlePieces = new Map();

  let background3;
  let background4;
  let puzzleTargetImage;
  let spotlightAngle =
    (CONFIG.spotlight.initialDirectionDegrees * Math.PI) / 180;
  let scrollX = CONFIG.background.startPosition;
  let maxScroll = 0;
  let collectedItemCount = 0;
  let jumpOffset = 0;
  let jumpVelocity = 0;
  let endingApproachElapsed = null;
  let endingApproachStart = 0;
  let endingApproachDuration = 0;
  let animationFrameId = 0;
  let previousFrameTime = 0;
  let state = "intro";
  let isSecondPictureDisplayed = false;
  let pausedFromState = "running";
  let dialogueIndex = 0;
  let dialogueTimerId = 0;
  let endingOutroTimerId = 0;
  let endingFadeTimerId = 0;
  let memoryTypingTimerId = 0;
  let memoryDelayTimerId = 0;
  let isDialogueTyping = false;
  let resumeDialogueTyping = null;
  let pauseMenuReplay = 0;
  let pauseReadyTimerId = 0;
  let letterScrollTimerId = 0;

  function reportMissingAsset(source) {
    if (missingAssets.has(source)) return;
    missingAssets.add(source);
    console.error(
      `[Light the Void] 素材載入失敗：${source}。請確認檔名及路徑。`,
    );
  }

  function loadAsset(source) {
    const image = new Image();
    image.addEventListener("error", () => reportMissingAsset(source), {
      once: true,
    });
    image.src = source;
    return image;
  }

  function getMaxScroll() {
    return Math.max(
      0,
      Math.max(
        CONFIG.background.background3Length,
        CONFIG.background.background4Length,
      ) -
        CONFIG.canvas.width +
        CONFIG.background.endPadding,
    );
  }

  function resizeGame() {
    const bounds = shell.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const width = Math.max(
      1,
      Math.round((bounds.width * CONFIG.canvas.height) / bounds.height),
    );
    if (width !== CONFIG.canvas.width) {
      CONFIG.canvas.width = width;
      canvas.width = width;
      canvas.height = CONFIG.canvas.height;
      maxScroll = getMaxScroll();
      scrollX = Math.min(scrollX, maxScroll);
    }
    if (state === "running") draw();
    if (state === "puzzle" || state === "reveal") updatePuzzleScale();
  }

  function getItemImage(imageNumber) {
    if (itemImages.has(imageNumber)) return itemImages.get(imageNumber);
    const source = CONFIG.collectible.images[imageNumber];
    if (!source) {
      throw new RangeError(`找不到編號 ${imageNumber} 的物件圖片設定。`);
    }
    const image = loadAsset(source);
    itemImages.set(imageNumber, image);
    return image;
  }

  function getItemDimensions(item) {
    const image = getItemImage(item.imageNumber);
    if (!image.complete || image.naturalWidth === 0) return null;
    const backgroundScale = getBackgroundScale();
    return {
      width: image.naturalWidth * backgroundScale.x,
      height: image.naturalHeight * backgroundScale.y,
    };
  }

  function getBackgroundScale() {
    if (
      !background3.complete ||
      background3.naturalWidth === 0 ||
      background3.naturalHeight === 0
    ) {
      return { x: 1, y: 1 };
    }
    return {
      x: CONFIG.background.background3Length / background3.naturalWidth,
      y: CONFIG.background.backgroundHeight / background3.naturalHeight,
    };
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CONFIG.canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * CONFIG.canvas.height,
    };
  }

  function getSpotlightCenter() {
    return {
      x: CONFIG.spotlight.x,
      y: CONFIG.spotlight.y + jumpOffset,
    };
  }

  function isInsideSpotlight(x, y) {
    const center = getSpotlightCenter();
    const dx = x - center.x;
    const dy = y - center.y;
    if (Math.hypot(dx, dy) > CONFIG.spotlight.radius) return false;
    const angle = Math.atan2(dy, dx);
    const difference = Math.atan2(
      Math.sin(angle - spotlightAngle),
      Math.cos(angle - spotlightAngle),
    );
    return (
      Math.abs(difference) <= (CONFIG.spotlight.angleDegrees * Math.PI) / 360
    );
  }

  function isPointInsideRect(x, y, rect) {
    return (
      x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
    );
  }

  function segmentIntersectsRect(start, end, rect) {
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    let minT = 0;
    let maxT = 1;
    const edges = [
      [-deltaX, start.x - rect.left],
      [deltaX, rect.right - start.x],
      [-deltaY, start.y - rect.top],
      [deltaY, rect.bottom - start.y],
    ];

    for (const [direction, distance] of edges) {
      if (direction === 0) {
        if (distance < 0) return false;
        continue;
      }
      const intersection = distance / direction;
      if (direction < 0) minT = Math.max(minT, intersection);
      else maxT = Math.min(maxT, intersection);
      if (minT > maxT) return false;
    }
    return true;
  }

  function isSpotlightOverlappingRect(x, y, width, height) {
    const rect = {
      left: x - width / 2,
      right: x + width / 2,
      top: y - height / 2,
      bottom: y + height / 2,
    };
    const center = getSpotlightCenter();
    if (isPointInsideRect(center.x, center.y, rect)) return true;

    const corners = [
      { x: rect.left, y: rect.top },
      { x: rect.right, y: rect.top },
      { x: rect.left, y: rect.bottom },
      { x: rect.right, y: rect.bottom },
    ];
    if (corners.some((point) => isInsideSpotlight(point.x, point.y))) {
      return true;
    }

    const halfAngle = (CONFIG.spotlight.angleDegrees * Math.PI) / 360;
    const boundaryAngles = [
      spotlightAngle - halfAngle,
      spotlightAngle + halfAngle,
    ];
    const boundaryRays = boundaryAngles.map((angle) => ({
      x: center.x + Math.cos(angle) * CONFIG.spotlight.radius,
      y: center.y + Math.sin(angle) * CONFIG.spotlight.radius,
    }));
    if (boundaryRays.some((end) => segmentIntersectsRect(center, end, rect))) {
      return true;
    }

    const isArcPointInsideRect = (pointX, pointY) =>
      isPointInsideRect(pointX, pointY, rect) &&
      isInsideSpotlight(pointX, pointY);
    for (const edgeX of [rect.left, rect.right]) {
      const offsetX = edgeX - center.x;
      const remainingRadiusSquared =
        CONFIG.spotlight.radius ** 2 - offsetX ** 2;
      if (remainingRadiusSquared < 0) continue;
      const offsetY = Math.sqrt(remainingRadiusSquared);
      if (
        isArcPointInsideRect(edgeX, center.y - offsetY) ||
        isArcPointInsideRect(edgeX, center.y + offsetY)
      ) {
        return true;
      }
    }
    for (const edgeY of [rect.top, rect.bottom]) {
      const offsetY = edgeY - center.y;
      const remainingRadiusSquared =
        CONFIG.spotlight.radius ** 2 - offsetY ** 2;
      if (remainingRadiusSquared < 0) continue;
      const offsetX = Math.sqrt(remainingRadiusSquared);
      if (
        isArcPointInsideRect(center.x - offsetX, edgeY) ||
        isArcPointInsideRect(center.x + offsetX, edgeY)
      ) {
        return true;
      }
    }
    return false;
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
  }

  function clipToSpotlight() {
    const halfAngle = (CONFIG.spotlight.angleDegrees * Math.PI) / 360;
    const center = getSpotlightCenter();
    context.beginPath();
    context.moveTo(center.x, center.y);
    context.arc(
      center.x,
      center.y,
      CONFIG.spotlight.radius,
      spotlightAngle - halfAngle,
      spotlightAngle + halfAngle,
    );
    context.closePath();
    context.clip();
  }

  function drawItems() {
    for (const item of items) {
      if (item.collected) continue;
      const screenX = item.x - scrollX;
      if (screenX < -100 || screenX > CONFIG.canvas.width + 100) continue;
      const image = getItemImage(item.imageNumber);
      const dimensions = getItemDimensions(item);
      if (!dimensions) continue;
      context.drawImage(
        image,
        screenX - dimensions.width / 2,
        item.y - dimensions.height / 2,
        dimensions.width,
        dimensions.height,
      );
    }
  }

  function drawSpotlightLayer() {
    context.save();
    clipToSpotlight();
    paintBackground(
      background4,
      CONFIG.background.background4Length,
      "#172338",
    );
    context.restore();
  }

  function positionCharacter() {
    const collectionProgress = Math.min(
      collectedItemCount / CONFIG.collectible.target,
      1,
    );
    const opacity =
      CONFIG.character.opacity +
      (1 - CONFIG.character.opacity) * collectionProgress;
    characterElement.style.opacity = String(opacity);

    if (state !== "running") {
      characterElement.hidden = true;
      return;
    }
    const y = CONFIG.character.y + jumpOffset;
    characterElement.style.left = `${((CONFIG.character.x - CONFIG.character.width / 2) / CONFIG.canvas.width) * 100}%`;
    characterElement.style.top = `${((y - CONFIG.character.height / 2) / CONFIG.canvas.height) * 100}%`;
    characterElement.style.width = `${(CONFIG.character.width / CONFIG.canvas.width) * 100}%`;
    characterElement.style.height = `${(CONFIG.character.height / CONFIG.canvas.height) * 100}%`;
    characterElement.hidden = false;
  }

  function draw() {
    context.clearRect(0, 0, CONFIG.canvas.width, CONFIG.canvas.height);
    paintBackground(
      background3,
      CONFIG.background.background3Length,
      "#100d20",
    );
    drawItems();
    drawSpotlightLayer();
    positionCharacter();
    scoreDisplay.textContent = `收集光芒 ${collectedItemCount} / ${CONFIG.collectible.target}`;
  }

  function stopAnimationLoop() {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animationFrameId = 0;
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

  function getBackgroundSpeed() {
    return (
      CONFIG.background.speed +
      collectedItemCount * CONFIG.background.speedIncreasePerCollectedItem
    );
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
    const currentSpeed = getBackgroundSpeed();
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
    const approachSpeed = getBackgroundSpeed();
    endingApproachDuration =
      remainingDistance > 0
        ? (CONFIG.background.endingDecelerationPower * remainingDistance) /
          approachSpeed
        : 0;
    endingApproachElapsed = Math.max(0, deltaSeconds - timeUntilApproach);
    advanceEndingApproach(0);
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

  function update(deltaSeconds) {
    updateBackgroundScroll(deltaSeconds);
    if (jumpOffset < 0 || jumpVelocity < 0) {
      jumpVelocity += CONFIG.character.gravity * deltaSeconds;
      jumpOffset += jumpVelocity * deltaSeconds;
      if (jumpOffset >= 0) {
        jumpOffset = 0;
        jumpVelocity = 0;
      }
    }

    const characterY = CONFIG.character.y + jumpOffset;
    for (const item of items) {
      if (item.collected) continue;
      const screenX = item.x - scrollX;
      const dimensions = getItemDimensions(item);
      if (!dimensions) continue;
      const distance = Math.hypot(
        screenX - CONFIG.character.x,
        item.y - characterY,
      );
      const touching =
        distance <=
        CONFIG.character.collisionRadius + CONFIG.collectible.collisionRadius;
      const obscured = isSpotlightOverlappingRect(
        screenX,
        item.y,
        dimensions.width,
        dimensions.height,
      );
      if (touching && !obscured) {
        collectItem(item);
        if (state !== "running") return;
      }
    }

    if (scrollX >= maxScroll && state === "running") finishStageWithFailure();
  }

  function collectItem(item) {
    item.collected = true;
    collectedItemCount += 1;
    window.playCollectionSound(item.imageNumber);
    if (collectedItemCount >= CONFIG.collectible.target) {
      enterPuzzleStage();
    }
  }

  function showOnlyStage(stage) {
    puzzleScreen.hidden = stage !== "puzzle";
    imageRevealScreen.hidden = stage !== "reveal";
    letterScreen.hidden = stage !== "letter";
    memoryScreen.hidden = stage !== "memory";
    endingFadeOverlay.hidden = stage !== "ending-fade";
    finalEndingScreen.hidden = stage !== "final";
    endingInteraction.hidden = stage !== "dialogue";
    endingDialogueScene.hidden = stage !== "dialogue";
    failureOverlay.hidden = stage !== "failure";
    introOverlay.hidden = stage !== "intro";
    pauseOverlay.hidden = stage !== "paused";
    hud.hidden = ["intro", "failure", "memory", "final"].includes(stage);
    const activeStage = stage === "paused" ? pausedFromState : stage;
    scoreDisplay.hidden = [
      "puzzle",
      "reveal",
      "letter",
      "dialogue",
      "final",
    ].includes(activeStage);
  }

  function finishStageWithFailure() {
    stopAnimationLoop();
    state = "failure";
    showOnlyStage("failure");
    draw();
  }

  function enterPuzzleStage() {
    stopAnimationLoop();
    state = "puzzle";
    showOnlyStage("puzzle");
    createPuzzlePieces();
  }

  function startGame() {
    if (state !== "intro") return;
    state = "running";
    if (gameBgm.paused) {
      gameBgm.play().catch((error) => {
        console.error("[Light the Void] 背景音樂播放失敗。", error);
      });
    }
    showOnlyStage("running");
    jumpOffset = 0;
    jumpVelocity = 0;
    draw();
    startAnimationLoop();
  }

  function piecePositionStyle(position) {
    return {
      left: `${(position.x / CONFIG.puzzle.layoutSize.width) * 100}%`,
      top: `${(position.y / CONFIG.puzzle.layoutSize.height) * 100}%`,
    };
  }

  function getPuzzleScale() {
    const layout = state === "reveal" ? imageRevealLayout : puzzleLayout;
    const bounds = layout.getBoundingClientRect();
    const imageWidth =
      puzzleTargetImage?.naturalWidth || CONFIG.puzzle.referenceSize.width;
    const imageHeight =
      puzzleTargetImage?.naturalHeight || CONFIG.puzzle.referenceSize.height;
    return Math.min(
      (bounds.width * CONFIG.puzzle.maxWidthRatio) / imageWidth,
      (bounds.height * CONFIG.puzzle.maxHeightRatio) / imageHeight,
    );
  }

  function updatePuzzleScale() {
    const scale = String(getPuzzleScale());
    puzzleLayout.style.setProperty("--puzzle-scale", scale);
    imageRevealLayout.style.setProperty("--puzzle-scale", scale);
    positionImageContinueButton();
  }

  function positionImageContinueButton() {
    const imageBounds = revealedImage.getBoundingClientRect();
    const screenBounds = imageRevealScreen.getBoundingClientRect();
    if (!imageBounds.width || !screenBounds.width) return;

    imageContinueButton.style.left = `${
      imageBounds.left + imageBounds.width / 2 - screenBounds.left
    }px`;
    imageContinueButton.style.top = `${
      imageBounds.bottom -
      screenBounds.top +
      CONFIG.puzzle.imageContinueButtonGap
    }px`;
  }

  function createPuzzlePieces() {
    puzzleBoard.replaceChildren();
    puzzlePieces.clear();
    const targetImage = document.createElement("img");
    targetImage.className = "puzzle-target";
    targetImage.src = CONFIG.puzzle.targetImage;
    targetImage.alt = "";
    targetImage.setAttribute("aria-hidden", "true");
    targetImage.draggable = false;
    Object.assign(
      targetImage.style,
      piecePositionStyle(CONFIG.puzzle.targetCenter),
    );
    targetImage.addEventListener(
      "error",
      () => reportMissingAsset(targetImage.src),
      { once: true },
    );
    puzzleBoard.append(targetImage);
    updatePuzzleScale();

    for (const pieceConfig of CONFIG.puzzle.pieces) {
      const piece = document.createElement("img");
      piece.className = "puzzle-piece";
      piece.src = `${CONFIG.puzzle.imageDirectory}puzzle-${pieceConfig.id}.png`;
      piece.alt = `拼圖 ${pieceConfig.id}`;
      piece.draggable = false;
      piece.dataset.puzzleId = String(pieceConfig.id);
      Object.assign(piece.style, piecePositionStyle(pieceConfig.start));
      piece.addEventListener("error", () => reportMissingAsset(piece.src), {
        once: true,
      });
      piece.addEventListener("pointerdown", startDraggingPuzzlePiece);
      puzzleBoard.append(piece);
      puzzlePieces.set(pieceConfig.id, {
        element: piece,
        config: pieceConfig,
        position: { ...pieceConfig.start },
        locked: false,
      });
    }
  }

  function startDraggingPuzzlePiece(event) {
    if (state !== "puzzle") return;
    const piece = puzzlePieces.get(
      Number(event.currentTarget.dataset.puzzleId),
    );
    if (!piece || piece.locked) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const startX = event.clientX;
    const startY = event.clientY;
    const startPosition = { ...piece.position };
    const boardRect = puzzleBoard.getBoundingClientRect();
    const scaleX = CONFIG.puzzle.layoutSize.width / boardRect.width;
    const scaleY = CONFIG.puzzle.layoutSize.height / boardRect.height;

    const move = (moveEvent) => {
      piece.position = {
        x: startPosition.x + (moveEvent.clientX - startX) * scaleX,
        y: startPosition.y + (moveEvent.clientY - startY) * scaleY,
      };
      Object.assign(piece.element.style, piecePositionStyle(piece.position));
    };
    const end = () => {
      piece.element.removeEventListener("pointermove", move);
      piece.element.removeEventListener("pointerup", end);
      piece.element.removeEventListener("pointercancel", end);
      const distance = Math.hypot(
        piece.position.x - piece.config.target.x,
        piece.position.y - piece.config.target.y,
      );
      if (distance <= CONFIG.puzzle.snapTolerance) {
        piece.position = { ...piece.config.target };
        piece.locked = true;
        Object.assign(piece.element.style, piecePositionStyle(piece.position));
        if ([...puzzlePieces.values()].every((candidate) => candidate.locked)) {
          completePuzzle();
        }
      }
    };
    event.currentTarget.addEventListener("pointermove", move);
    event.currentTarget.addEventListener("pointerup", end, { once: true });
    event.currentTarget.addEventListener("pointercancel", end, { once: true });
  }

  function completePuzzle() {
    state = "reveal";
    showOnlyStage("reveal");
    isSecondPictureDisplayed = false;
    revealedImage.src = CONFIG.puzzle.firstImage;
    revealedImage.alt = "拼圖完成後顯示的第一張圖片";
    imageContinueText.textContent = "背面好像還有東西?";
    Object.assign(
      revealedImage.style,
      piecePositionStyle(CONFIG.puzzle.targetCenter),
    );
    updatePuzzleScale();
    for (const piece of puzzlePieces.values()) piece.element.hidden = true;
  }

  function advanceImageReveal() {
    if (state !== "reveal") return;
    if (!isSecondPictureDisplayed) {
      isSecondPictureDisplayed = true;
      revealedImage.src = CONFIG.puzzle.completeImage;
      revealedImage.alt = "拼圖完成後顯示的第二張圖片";
      imageContinueText.textContent = "什麼...意思...?";
      positionImageContinueButton();
      return;
    }
    gameBgm.pause();
    state = "letter";
    letterContent.scrollTop = 0;
    showOnlyStage("letter");
  }

  function beginDialogue() {
    state = "dialogue";
    showOnlyStage("dialogue");
    dialogueIndex = 0;
    renderDialogueLine();
  }

  function clearMemoryTimers() {
    window.clearTimeout(memoryTypingTimerId);
    window.clearTimeout(memoryDelayTimerId);
    memoryTypingTimerId = 0;
    memoryDelayTimerId = 0;
    window.stopDialogueTypingSound();
  }

  function beginPreEndingMessage() {
    state = "memory";
    showOnlyStage("memory");
    memoryText.textContent = "";
    const characters = Array.from(PRE_ENDING_MESSAGE);
    let index = 0;
    const typeNextCharacter = () => {
      if (state !== "memory") return;
      if (index >= characters.length) {
        memoryTypingTimerId = 0;
        window.stopDialogueTypingSound();
        memoryDelayTimerId = window.setTimeout(() => {
          memoryDelayTimerId = 0;
          beginDialogue();
        }, PRE_ENDING_MESSAGE_DELAY_MS);
        return;
      }
      memoryText.textContent += characters[index];
      index += 1;
      memoryTypingTimerId = window.setTimeout(
        typeNextCharacter,
        CONFIG.dialogue.typingSpeedMs,
      );
    };
    window.startDialogueTypingSound();
    typeNextCharacter();
  }

  function getDialogueText(line) {
    return line.text
      .replace(/\{n\}/g, () => String(collectedItemCount))
      .replace(/\{暱稱\}/g, () => ENDING_DIALOGUE.speakers.player.name);
  }

  function setDialoguePortraitImage(image, source) {
    if (image.getAttribute("src") !== source) image.src = source;
  }

  function updateDialogueControls() {
    const hasNextLine = dialogueIndex < ENDING_DIALOGUE.lines.length - 1;
    endingContinue.hidden = isDialogueTyping || !hasNextLine;
  }

  function clearDialogueTimer() {
    if (dialogueTimerId) window.clearTimeout(dialogueTimerId);
    dialogueTimerId = 0;
    window.stopDialogueTypingSound();
  }

  function clearEndingTimers() {
    window.clearTimeout(endingOutroTimerId);
    window.clearTimeout(endingFadeTimerId);
    endingOutroTimerId = 0;
    endingFadeTimerId = 0;
    endingFadeOverlay.classList.remove("ending-fade-overlay--active");
    endingFadeOverlay.hidden = true;
  }

  function scheduleEndingFade() {
    if (dialogueIndex !== ENDING_DIALOGUE.lines.length - 1) return;
    window.clearTimeout(endingOutroTimerId);
    endingOutroTimerId = window.setTimeout(
      beginEndingFade,
      ENDING_DIALOGUE_HOLD_MS,
    );
  }

  function beginEndingFade() {
    endingOutroTimerId = 0;
    if (state !== "dialogue") return;

    state = "ending-fade";
    endingFadeOverlay.hidden = false;
    const fadeDuration = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? 1
      : ENDING_FADE_DURATION_MS;
    window.requestAnimationFrame(() => {
      if (state !== "ending-fade") return;
      endingFadeOverlay.classList.add("ending-fade-overlay--active");
      endingFadeTimerId = window.setTimeout(() => {
        endingFadeTimerId = 0;
        if (state !== "ending-fade") return;
        state = "final";
        showOnlyStage("final");
      }, fadeDuration);
    });
  }

  function renderDialogueLine() {
    const line = ENDING_DIALOGUE.lines[dialogueIndex];
    const speaker = ENDING_DIALOGUE.speakers[line.speaker];
    endingSpeaker.textContent = speaker.name;
    endingDialogue.textContent = "";
    setDialoguePortraitImage(
      endingPortraitAImage,
      line.images?.player ?? ENDING_DIALOGUE.speakers.player.image,
    );
    setDialoguePortraitImage(
      endingPortraitBImage,
      line.images?.director ?? ENDING_DIALOGUE.speakers.director.image,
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
    const speakerPortrait = isPlayerSpeaking
      ? endingPortraitA
      : endingPortraitB;
    endingPortraitA.classList.remove("ending-portrait--speaking");
    endingPortraitB.classList.remove("ending-portrait--speaking");
    void speakerPortrait.offsetWidth;
    speakerPortrait.classList.add("ending-portrait--speaking");
    isDialogueTyping = true;
    updateDialogueControls();

    const characters = Array.from(getDialogueText(line));
    let index = 0;
    const typeNextCharacter = () => {
      if (state !== "dialogue") return;
      if (index >= characters.length) {
        dialogueTimerId = 0;
        isDialogueTyping = false;
        resumeDialogueTyping = null;
        window.stopDialogueTypingSound();
        updateDialogueControls();
        scheduleEndingFade();
        return;
      }
      endingDialogue.textContent += characters[index];
      index += 1;
      dialogueTimerId = window.setTimeout(
        typeNextCharacter,
        CONFIG.dialogue.typingSpeedMs,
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
      endingDialogue.textContent = getDialogueText(
        ENDING_DIALOGUE.lines[dialogueIndex],
      );
      isDialogueTyping = false;
      updateDialogueControls();
      scheduleEndingFade();
      return;
    }
    if (dialogueIndex >= ENDING_DIALOGUE.lines.length - 1) return;
    dialogueIndex += 1;
    renderDialogueLine();
  }

  function pauseGame() {
    if (!["running", "puzzle", "reveal", "letter", "dialogue"].includes(state))
      return;
    pausedFromState = state;
    state = "paused";
    stopAnimationLoop();
    if (pausedFromState === "dialogue") {
      clearDialogueTimer();
      if (
        !isDialogueTyping &&
        dialogueIndex === ENDING_DIALOGUE.lines.length - 1
      ) {
        window.clearTimeout(endingOutroTimerId);
        endingOutroTimerId = 0;
      }
    }
    showOnlyStage("paused");
    pauseMenuCard.classList.remove("pause-card--ready");
    pauseMenuReplay += 1;
    pauseMenuArt.src = `./image/game/screen/menubg.gif?replay=${pauseMenuReplay}`;
    window.clearTimeout(pauseReadyTimerId);
    pauseReadyTimerId = window.setTimeout(() => {
      pauseMenuCard.classList.add("pause-card--ready");
      pauseReadyTimerId = 0;
    }, 1700);
  }

  function resumeGame() {
    if (state !== "paused") return;
    window.clearTimeout(pauseReadyTimerId);
    pauseReadyTimerId = 0;
    state = pausedFromState;
    showOnlyStage(state);
    if (state === "running") {
      previousFrameTime = 0;
      startAnimationLoop();
    } else if (state === "dialogue" && isDialogueTyping) {
      resumeDialogueTyping?.();
    } else if (
      state === "dialogue" &&
      dialogueIndex === ENDING_DIALOGUE.lines.length - 1
    ) {
      scheduleEndingFade();
    }
  }

  function restartGame() {
    stopAnimationLoop();
    clearDialogueTimer();
    clearMemoryTimers();
    clearEndingTimers();
    state = "intro";
    pausedFromState = "running";
    scrollX = CONFIG.background.startPosition;
    endingApproachElapsed = null;
    endingApproachStart = 0;
    endingApproachDuration = 0;
    collectedItemCount = 0;
    jumpOffset = 0;
    jumpVelocity = 0;
    dialogueIndex = 0;
    isDialogueTyping = false;
    resumeDialogueTyping = null;
    for (const item of items) item.collected = false;
    for (const piece of puzzlePieces.values()) piece.element.remove();
    puzzlePieces.clear();
    showOnlyStage("intro");
    draw();
  }

  function startJump() {
    if (state !== "running" || jumpOffset < 0) return;
    jumpVelocity = CONFIG.character.jumpVelocity;
  }

  function initializeDialogueLayout() {
    const layout = CONFIG.dialogue.layout;
    Object.assign(endingPortraitA.style, layout.portraitA);
    Object.assign(endingPortraitB.style, layout.portraitB);
    Object.assign(endingDialoguePanel.style, layout.panel);
    endingPortraitAImage.src = ENDING_DIALOGUE.speakers.player.image;
    endingPortraitBImage.src = ENDING_DIALOGUE.speakers.director.image;
  }

  function navigateWithButtonSound(path) {
    window.playButtonSoundUntilHalf().then(() => {
      window.location.href = path;
    });
  }

  canvas.addEventListener("pointermove", (event) => {
    const point = canvasPoint(event);
    const center = getSpotlightCenter();
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    if (dx || dy) spotlightAngle = Math.atan2(dy, dx);
    if (state === "running") draw();
  });
  canvas.addEventListener("pointerdown", startJump);
  document.querySelector("#start-button").addEventListener("click", startGame);
  document.querySelector("#pause-button").addEventListener("click", pauseGame);
  document
    .querySelector("#resume-button")
    .addEventListener("click", resumeGame);
  document
    .querySelector("#pause-retry-button")
    .addEventListener("click", restartGame);
  document.querySelector("#home-button").addEventListener("click", () => {
    navigateWithButtonSound(CONFIG.homePath);
  });
  document
    .querySelector("#retry-button")
    .addEventListener("click", restartGame);
  document.querySelectorAll("[data-go-home]").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = CONFIG.homePath;
    });
  });
  imageContinueButton.addEventListener("click", advanceImageReveal);
  letterContinueButton.addEventListener("click", beginPreEndingMessage);
  endingDialoguePanel.addEventListener("click", advanceDialogue);
  letterContent.addEventListener(
    "scroll",
    () => {
      letterContent.classList.add("letter-content--scrolling");
      window.clearTimeout(letterScrollTimerId);
      letterScrollTimerId = window.setTimeout(() => {
        letterContent.classList.remove("letter-content--scrolling");
        letterScrollTimerId = 0;
      }, 700);
    },
    { passive: true },
  );
  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (["running", "puzzle", "reveal", "letter", "dialogue"].includes(state)) {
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
    clearMemoryTimers();
    clearEndingTimers();
    window.clearTimeout(pauseReadyTimerId);
    window.clearTimeout(letterScrollTimerId);
  });

  background3 = loadAsset(CONFIG.background3);
  background4 = loadAsset(CONFIG.background4);
  puzzleTargetImage = loadAsset(CONFIG.puzzle.targetImage);
  puzzleTargetImage.addEventListener("load", () => {
    if (state === "puzzle" || state === "reveal") updatePuzzleScale();
  });
  const characterSource = characterElement.getAttribute("src");
  characterElement.addEventListener(
    "error",
    () => reportMissingAsset(characterSource),
    {
      once: true,
    },
  );
  document.querySelectorAll("img[src]").forEach((image) => {
    image.addEventListener(
      "error",
      () => reportMissingAsset(image.getAttribute("src")),
      {
        once: true,
      },
    );
  });
  for (const imageNumber of Object.keys(CONFIG.collectible.images)) {
    getItemImage(Number(imageNumber));
  }
  revealedImage.addEventListener("error", (event) =>
    reportMissingAsset(event.currentTarget.getAttribute("src")),
  );
  revealedImage.addEventListener("load", positionImageContinueButton);
  revealedImage.src = CONFIG.puzzle.firstImage;

  maxScroll = getMaxScroll();
  initializeDialogueLayout();
  const gameResizeObserver = new ResizeObserver(resizeGame);
  gameResizeObserver.observe(shell);
  resizeGame();
  document
    .querySelector(".instruction-art")
    .addEventListener("load", (event) => {
      event.currentTarget.style.display = "block";
    });
  document
    .querySelector(".instruction-art")
    .addEventListener("error", (event) => {
      event.currentTarget.style.display = "none";
    });
  draw();
})();
