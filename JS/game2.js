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
    },
  };

  const PRE_ENDING_MESSAGE = "這次 換我去找你。";
  const PRE_ENDING_MESSAGE_DELAY_MS = 2000;
  const MEMORY_AUDIO_FADE_IN_MS = 1800;
  const MEMORY_AUDIO_FADE_OUT_MS = 1400;
  const POST_LETTER_MONOLOGUE = [
    "這個笑得一臉屁孩的小鬼,是我。",
    "我旁邊同樣一臉屁孩樣的,是你。",
    "還記得我那時走路不看路,老是絆倒,膝蓋永遠有一塊傷疤。",
    "你總是一邊笑我笨,一邊把我拉起來,還分我一半餅乾。",
    "我還記得你說,在哪裡摔倒就要在哪裡勇敢站起來....跟我說別哭了,以後就走在你旁邊,這樣就不會再摔了。",
    "那時我們才五歲。",

    "制服皺巴巴的,搭著肩,笑得很難看。",
    "校慶前我搬東西從樓梯摔下去,打了石膏。你氣得三天不理我,卻每天在校門口等我,幫我背書包。",
    "我那時總嫌你囉嗦,但其實我一直都知道,你只是很擔心我。",

    "我穿著警衛制服,你西裝筆挺站在旁邊,你別說還真挺人模人樣的。",
    "你那時每次巡完夜,都會替我留一杯熱茶,但嘴上還是一副欠揍樣:「賞給你了,我們的大警衛。」",

    "XXXX年XX月XX日",
    "吵架了。嗯。",
    "你說我魯莽,嘖...我那是...算了懶得跟你辯。",

    "我知道你是為了我好,嗯",
    "只是當時我也有我的考量,",
    "好啦,是我混帳了,",
    "你也知道的我一直都這麼混帳,",
    "我是想跟你道歉的,",
    "但...來不及了。",

    "那天......",
    "我聽見孩子在裡面哭。我什麼都沒想,腳就自己動了。",
    "我記得的不多了,但我記得你在一片暴鳴聲中喊著我的名字,然後一邊怒吼著什麼我忘了,大概是不要做傻事之類的吧?",
    "還有那緊緊竄住的手,",
    "特別的緊,",
    "恍惚間我好像看到了五歲時的那個混球緊緊牽住我的手,只不過那小混球逆著光,我看不清他的臉,",
    "我也聽不見他的聲音了,他那時是在笑,還是在...哭?",

    "沒事的....我有底的,我會控制好一切,我會把孩子帶出來,",
    "我會.....",
    "...",
    "......",
    ".........",
    "我死了。",
    "我找到孩子把他送了出去,可是我也被困在了裡面。",
    "好吧,或許真如同你說的,我不是個超人,我只是個魯莽的傻子。",
    "...",
    "可是還有個比我還傻的傻子。",
    "他也被「困在」了這裡,",
    "困在了那天,困在了那年,",
    "像個帶罪的囚徒,",
    "日日夜夜無一不再勞役名為愧疚的罪名。",
  ];

  // 新增圖片時新增一筆，指定圖片路徑、起訖台詞及淡入淡出毫秒數。
  const POST_LETTER_MEMORY_IMAGES = [
    {
      src: "./image/game/CG/memory1.png",
      alt: "幼稚園的照片",
      startLine: "這個笑得一臉屁孩的小鬼,是我。",
      endLine: "那時我們才五歲。",
      fadeDurationMs: 650,
    },
    {
      src: "./image/game/CG/memory2.png",
      alt: "高中的照片",
      startLine: "制服皺巴巴的,搭著肩,笑得很難看。",
      endLine: "我那時總嫌你囉嗦,但其實我一直都知道,你只是很擔心我。",
      fadeDurationMs: 650,
    },
    {
      src: "./image/game/CG/memory3.png",
      alt: "工作時期的照片",
      startLine: "我穿著警衛制服,你西裝筆挺站在旁邊,你別說還真挺人模人樣的。",
      endLine:
        "你那時每次巡完夜,都會替我留一杯熱茶,但嘴上還是一副欠揍樣:「賞給你了,我們的大警衛。」",
      fadeDurationMs: 650,
    },
  ].map((image) => {
    const startIndex = POST_LETTER_MONOLOGUE.indexOf(image.startLine);
    const endIndex = POST_LETTER_MONOLOGUE.indexOf(image.endLine);
    if (startIndex < 0 || endIndex < startIndex) {
      throw new RangeError(
        `回憶圖片的起訖台詞無效：${image.startLine} -> ${image.endLine}`,
      );
    }
    if (!Number.isFinite(image.fadeDurationMs) || image.fadeDurationMs < 0) {
      throw new RangeError("回憶圖片的淡入淡出時間必須是非負毫秒數。");
    }
    return { ...image, startIndex, endIndex };
  });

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
  const letterIllustrationLayer = document.querySelector(
    "#letter-illustration-layer",
  );
  const letterIllustrations = Array.from(
    letterIllustrationLayer.querySelectorAll(".letter-illustration"),
    (image) => {
      const marker = letterContent.querySelector(
        `[data-letter-illustration-marker="${image.dataset.letterIllustration}"]`,
      );
      if (!marker) {
        throw new RangeError(
          `找不到信件插圖 ${image.dataset.letterIllustration} 的捲動位置標記。`,
        );
      }
      const illustrationNumber = Number.parseInt(
        image.dataset.letterIllustration,
        10,
      );
      return {
        image,
        marker,
        illustrationNumber: illustrationNumber + 1,
        xPercent: Number.parseFloat(image.dataset.xPercent),
        yPercent: Number.parseFloat(image.dataset.yPercent),
        widthPercent: Number.parseFloat(image.dataset.widthPercent),
        direction: image.dataset.enter === "right" ? 1 : -1,
        group:
          illustrationNumber <= 2
            ? "123"
            : illustrationNumber >= 4 && illustrationNumber <= 6
              ? "567"
              : `single-${illustrationNumber}`,
        centerScrollTop: 0,
      };
    },
  );
  const letterContinueButton = document.querySelector(
    "#letter-continue-button",
  );
  const postLetterDialogueScreen = document.querySelector(
    "#post-letter-dialogue-screen",
  );
  const postLetterMemoryImageElements = [
    document.querySelector("#post-letter-memory-image-a"),
    document.querySelector("#post-letter-memory-image-b"),
  ];
  const postLetterDialoguePanel = document.querySelector(
    "#post-letter-dialogue-panel",
  );
  const postLetterDialogue = document.querySelector("#post-letter-dialogue");
  const postLetterDialogueContinue = document.querySelector(
    "#post-letter-dialogue-continue",
  );
  const postLetterFinishButton = document.querySelector(
    "#post-letter-finish-button",
  );
  const memoryScreen = document.querySelector("#memory-screen");
  const memoryText = document.querySelector("#memory-text");
  const gameBgm = document.querySelector("#game-bgm");
  const memoryAudio = new Audio("./audio/memory.mp3");
  memoryAudio.loop = true;
  memoryAudio.preload = "auto";
  const pauseMenuArt = document.querySelector("#pause-overlay .menu-art");
  const pauseMenuCard = pauseMenuArt.closest(".pause-card");
  const missingAssets = new Set();
  const itemImages = new Map();
  const EID_INTRO_DURATION_MS = 2040;
  // Entry timing fallback only. Prefer data-entry-distance-px on each image.
  // Unit: letterContent.scrollTop pixels.
  const LETTER_ILLUSTRATION_ENTRY_DISTANCE_PX = 380;
  // Initial distance from the resting position; lower it to start closer on-screen.
  const LETTER_ILLUSTRATION_INITIAL_OFFSET_RATIO = 0.95;
  // >>> Move all letter illustrations down together; adjust this ratio to fine-tune.
  const LETTER_ILLUSTRATION_VERTICAL_OFFSET_RATIO = 0.04;
  const LETTER_ILLUSTRATION_OPACITY = 1;
  const MEMORY_AUDIO_GAIN = 3;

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
  let memoryTypingTimerId = 0;
  let memoryDelayTimerId = 0;
  let postLetterTypingTimerId = 0;
  let postLetterLineIndex = 0;
  let isPostLetterTyping = false;
  let postLetterMemoryImageIndex = -1;
  let postLetterMemoryImageSlot = 0;
  let postLetterMemoryImageTransitionToken = 0;
  let pauseMenuReplay = 0;
  let pauseReadyTimerId = 0;
  let letterScrollTimerId = 0;
  let memoryAudioContext = null;
  let memoryAudioStarted = false;
  let memoryAudioPlaybackToken = 0;
  let memoryAudioFadeFrameId = 0;
  let memoryAudioFadeResolve = null;
  let isNavigatingAway = false;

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
    if (state === "letter") {
      updateLetterIllustrationAnchors();
      updateLetterIllustrations();
    }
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
    postLetterDialogueScreen.hidden = stage !== "post-letter-dialogue";
    memoryScreen.hidden = stage !== "memory";
    failureOverlay.hidden = stage !== "failure";
    introOverlay.hidden = stage !== "intro";
    pauseOverlay.hidden = stage !== "paused";
    hud.hidden = [
      "intro",
      "failure",
      "post-letter-dialogue",
      "memory",
    ].includes(stage);
    const activeStage = stage === "paused" ? pausedFromState : stage;
    scoreDisplay.hidden = ["puzzle", "reveal", "letter"].includes(activeStage);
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
    const image = state === "reveal" ? revealedImage : puzzleTargetImage;
    const imageWidth = image?.naturalWidth || CONFIG.puzzle.referenceSize.width;
    const imageHeight =
      image?.naturalHeight || CONFIG.puzzle.referenceSize.height;
    const scale = Math.min(
      (bounds.width * CONFIG.puzzle.maxWidthRatio) / imageWidth,
      (bounds.height * CONFIG.puzzle.maxHeightRatio) / imageHeight,
    );
    if (state !== "reveal") return scale;

    const screenBounds = imageRevealScreen.getBoundingClientRect();
    const buttonHeight = imageContinueButton.getBoundingClientRect().height;
    const gap = CONFIG.puzzle.imageContinueButtonGap;
    const imageCenterX =
      bounds.left +
      (CONFIG.puzzle.targetCenter.x / CONFIG.puzzle.layoutSize.width) *
        bounds.width;
    const imageCenterY =
      bounds.top +
      (CONFIG.puzzle.targetCenter.y / CONFIG.puzzle.layoutSize.height) *
        bounds.height;
    const availableHalfWidth = Math.max(
      0,
      Math.min(
        imageCenterX - screenBounds.left - gap,
        screenBounds.right - imageCenterX - gap,
      ),
    );
    const availableHalfHeight = Math.max(
      0,
      Math.min(
        imageCenterY - screenBounds.top - gap,
        screenBounds.bottom - imageCenterY - buttonHeight - gap * 2,
      ),
    );

    return Math.min(
      scale,
      (availableHalfWidth * 2) / imageWidth,
      (availableHalfHeight * 2) / imageHeight,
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

  function fadeMemoryAudioTo(targetVolume, durationMs) {
    window.cancelAnimationFrame(memoryAudioFadeFrameId);
    memoryAudioFadeFrameId = 0;
    const resolvePreviousFade = memoryAudioFadeResolve;
    memoryAudioFadeResolve = null;
    resolvePreviousFade?.();

    if (durationMs <= 0) {
      memoryAudio.volume = targetVolume;
      return Promise.resolve();
    }

    const startVolume = memoryAudio.volume;
    const startTime = performance.now();
    return new Promise((resolve) => {
      memoryAudioFadeResolve = resolve;
      const updateVolume = (timestamp) => {
        const progress = Math.min((timestamp - startTime) / durationMs, 1);
        memoryAudio.volume =
          startVolume + (targetVolume - startVolume) * progress;
        if (progress >= 1) {
          memoryAudioFadeFrameId = 0;
          memoryAudioFadeResolve = null;
          resolve();
          return;
        }
        memoryAudioFadeFrameId = window.requestAnimationFrame(updateVolume);
      };
      memoryAudioFadeFrameId = window.requestAnimationFrame(updateVolume);
    });
  }

  function configureMemoryAudioAmplification() {
    try {
      if (!memoryAudioContext) {
        const AudioContextConstructor =
          window.AudioContext || window.webkitAudioContext;
        if (!AudioContextConstructor) {
          throw new Error("Web Audio API is not supported.");
        }

        const audioContext = new AudioContextConstructor();
        const gain = audioContext.createGain();
        const source = audioContext.createMediaElementSource(memoryAudio);
        gain.gain.value = MEMORY_AUDIO_GAIN;
        source.connect(gain);
        gain.connect(audioContext.destination);
        memoryAudioContext = audioContext;
      }

      memoryAudioContext.resume().catch((error) => {
        console.error("[Light the Void] 回憶音樂增益啟用失敗。", error);
      });
    } catch (error) {
      console.error("[Light the Void] 回憶音樂增益設定失敗。", error);
    }
  }

  function startMemoryAudio() {
    if (memoryAudioStarted) return;
    memoryAudioStarted = true;
    const playbackToken = ++memoryAudioPlaybackToken;
    memoryAudio.currentTime = 0;
    memoryAudio.volume = 0;
    configureMemoryAudioAmplification();
    memoryAudio
      .play()
      .then(() => {
        if (!memoryAudioStarted || playbackToken !== memoryAudioPlaybackToken) {
          return;
        }
        return fadeMemoryAudioTo(1, MEMORY_AUDIO_FADE_IN_MS);
      })
      .catch((error) => {
        if (playbackToken !== memoryAudioPlaybackToken) return;
        memoryAudioStarted = false;
        console.error("[Light the Void] 回憶音樂播放失敗。", error);
      });
  }

  async function stopMemoryAudioWithFade() {
    if (!memoryAudioStarted) return;
    if (memoryAudio.paused) {
      memoryAudioPlaybackToken += 1;
      memoryAudio.pause();
      memoryAudio.currentTime = 0;
      memoryAudioStarted = false;
      return;
    }
    await fadeMemoryAudioTo(0, MEMORY_AUDIO_FADE_OUT_MS);
    memoryAudio.pause();
    memoryAudio.currentTime = 0;
    memoryAudioStarted = false;
    memoryAudioPlaybackToken += 1;
  }

  function stopMemoryAudioImmediately() {
    window.cancelAnimationFrame(memoryAudioFadeFrameId);
    memoryAudioFadeFrameId = 0;
    memoryAudioFadeResolve = null;
    memoryAudioPlaybackToken += 1;
    memoryAudio.pause();
    memoryAudio.currentTime = 0;
    memoryAudioStarted = false;
  }

  function navigateAfterMemoryAudioFade(destination, minimumDelayMs = 0) {
    if (isNavigatingAway) return;
    isNavigatingAway = true;
    let hasNavigated = false;
    let navigationTimerId = 0;
    const navigate = () => {
      if (hasNavigated) return;
      hasNavigated = true;
      window.clearTimeout(navigationTimerId);
      window.location.assign(destination);
    };

    navigationTimerId = window.setTimeout(
      navigate,
      MEMORY_AUDIO_FADE_OUT_MS + 250,
    );
    Promise.all([
      stopMemoryAudioWithFade(),
      new Promise((resolve) => window.setTimeout(resolve, minimumDelayMs)),
    ]).then(navigate);
  }

  function advanceImageReveal() {
    if (state !== "reveal") return;
    if (!isSecondPictureDisplayed) {
      isSecondPictureDisplayed = true;
      revealedImage.src = CONFIG.puzzle.completeImage;
      revealedImage.alt = "拼圖完成後顯示的第二張圖片";
      imageContinueText.textContent = "閱讀信件";
      positionImageContinueButton();
      return;
    }
    gameBgm.pause();
    startMemoryAudio();
    state = "letter";
    letterContent.scrollTop = 0;
    letterContinueButton.classList.remove("letter-continue-button--visible");
    letterContinueButton.setAttribute("aria-hidden", "true");
    showOnlyStage("letter");
    updateLetterIllustrationAnchors();
    updateLetterIllustrations();
    updateLetterContinueButtonVisibility();
  }

  function updateLetterIllustrationAnchors() {
    const screenBounds = letterScreen.getBoundingClientRect();
    const contentBounds = letterContent.getBoundingClientRect();
    const maxLetterScroll = Math.max(
      0,
      letterContent.scrollHeight - letterContent.clientHeight,
    );
    letterIllustrations.forEach((illustration) => {
      const markerGapPx =
        Number.parseFloat(
          illustration.marker.dataset.markerGapPx,
        ) || 0;
      if (markerGapPx > 0) {
        illustration.marker.style.height = `${markerGapPx}px`;
      }
    });
    const minCenterScroll = Math.min(
      LETTER_ILLUSTRATION_ENTRY_DISTANCE_PX,
      maxLetterScroll,
    );

    letterIllustrations.forEach((illustration) => {
      const centerY = screenBounds.height * 0.6;
      const markerContentTop =
        illustration.marker.getBoundingClientRect().top -
        contentBounds.top +
        letterContent.scrollTop;
      const anchorOffsetPx =
        Number.parseFloat(
          illustration.marker.dataset.anchorOffsetPx,
        ) || 0;
      const markerScreenTop =
        contentBounds.top - screenBounds.top +
        markerContentTop +
        anchorOffsetPx;
      illustration.centerScrollTop = Math.min(
        maxLetterScroll,
        Math.max(minCenterScroll, markerScreenTop - centerY),
      );
    });

  }

  function updateLetterIllustrations() {
    if (state !== "letter") return;

    const scrollTop = letterContent.scrollTop;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    letterIllustrations.forEach((illustration) => {
      const {
        image,
        centerScrollTop,
        direction,
        xPercent,
        yPercent,
        widthPercent,
        illustrationNumber,
      } = illustration;
      const configuredEntryDistance =
        Number.parseFloat(image.dataset.entryDistancePx) ||
        LETTER_ILLUSTRATION_ENTRY_DISTANCE_PX;
      const entryDistance = Math.min(
        configuredEntryDistance,
        Math.max(0, letterContent.scrollHeight - letterContent.clientHeight),
      );
      const imageWidth = image.getBoundingClientRect().width;
      const entryStart = Math.max(0, centerScrollTop - entryDistance);
      const progressWithinEntry =
        (scrollTop - entryStart) / Math.max(centerScrollTop - entryStart, 1);
      const entryProgress = Math.min(1, Math.max(0, progressWithinEntry));
      const offscreenOffset =
        imageWidth * LETTER_ILLUSTRATION_INITIAL_OFFSET_RATIO;
      const xOffset = reducedMotion
        ? 0
        : direction * offscreenOffset * (1 - entryProgress);
      const screenHeight = letterScreen.clientHeight;
      const targetAtEntryOffsetPx = (60 - yPercent) * (screenHeight / 100);
      const verticalOffsetPx =
        screenHeight * LETTER_ILLUSTRATION_VERTICAL_OFFSET_RATIO;
      const yOffset =
        verticalOffsetPx +
        (reducedMotion
          ? 0
          : targetAtEntryOffsetPx -
            Math.max(0, scrollTop - centerScrollTop));

      image.style.setProperty("--letter-x-width", `${widthPercent}%`);
      image.style.width = `${widthPercent}%`;
      image.style.left = `${xPercent}%`;
      image.style.top = `${yPercent}%`;
      image.style.transform = `translate3d(${xOffset}px, ${yOffset}px, 0) translateY(-50%)`;
      const imageOpacity = LETTER_ILLUSTRATION_OPACITY * entryProgress;
      image.style.opacity = String(imageOpacity);
    });
  }

  function updateLetterContinueButtonVisibility() {
    if (
      state !== "letter" ||
      letterContinueButton.classList.contains("letter-continue-button--visible")
    ) {
      return;
    }

    const remainingScroll =
      letterContent.scrollHeight -
      letterContent.clientHeight -
      letterContent.scrollTop;
    if (remainingScroll <= 1) {
      letterContinueButton.classList.add("letter-continue-button--visible");
      letterContinueButton.setAttribute("aria-hidden", "false");
    }
  }

  function clearMemoryTimers() {
    window.clearTimeout(memoryTypingTimerId);
    window.clearTimeout(memoryDelayTimerId);
    window.clearTimeout(postLetterTypingTimerId);
    memoryTypingTimerId = 0;
    memoryDelayTimerId = 0;
    postLetterTypingTimerId = 0;
    isPostLetterTyping = false;
    window.stopDialogueTypingSound();
  }

  function updatePostLetterDialogueControls() {
    const hasNextLine = postLetterLineIndex < POST_LETTER_MONOLOGUE.length - 1;
    postLetterDialogueContinue.hidden = isPostLetterTyping || !hasNextLine;
    postLetterFinishButton.hidden = isPostLetterTyping || hasNextLine;
  }

  function updatePostLetterMemoryImage(lineIndex) {
    const nextImageIndex = POST_LETTER_MEMORY_IMAGES.findIndex(
      (image) => lineIndex >= image.startIndex && lineIndex <= image.endIndex,
    );
    if (nextImageIndex === postLetterMemoryImageIndex) return;

    const previousImage = POST_LETTER_MEMORY_IMAGES[postLetterMemoryImageIndex];
    const nextImage = POST_LETTER_MEMORY_IMAGES[nextImageIndex];
    const transitionToken = ++postLetterMemoryImageTransitionToken;
    if (previousImage) {
      const previousElement =
        postLetterMemoryImageElements[postLetterMemoryImageSlot];
      previousElement.style.setProperty(
        "--post-letter-image-fade-duration",
        `${previousImage.fadeDurationMs}ms`,
      );
      previousElement.style.opacity = "0";
    }

    postLetterMemoryImageIndex = nextImageIndex;
    if (!nextImage) return;

    const nextSlot = 1 - postLetterMemoryImageSlot;
    const nextElement = postLetterMemoryImageElements[nextSlot];
    nextElement.alt = nextImage.alt;
    nextElement.style.setProperty(
      "--post-letter-image-fade-duration",
      `${nextImage.fadeDurationMs}ms`,
    );
    nextElement.style.opacity = "0";
    nextElement.addEventListener(
      "load",
      () => {
        requestAnimationFrame(() => {
          if (transitionToken === postLetterMemoryImageTransitionToken) {
            nextElement.style.opacity = "1";
          }
        });
      },
      { once: true },
    );
    nextElement.addEventListener(
      "error",
      () => reportMissingAsset(nextImage.src),
      { once: true },
    );
    nextElement.src = nextImage.src;
    if (nextElement.complete && nextElement.naturalWidth > 0) {
      requestAnimationFrame(() => {
        if (transitionToken === postLetterMemoryImageTransitionToken) {
          nextElement.style.opacity = "1";
        }
      });
    }
    postLetterMemoryImageSlot = nextSlot;
  }

  function renderPostLetterDialogueLine() {
    updatePostLetterMemoryImage(postLetterLineIndex);
    const line = POST_LETTER_MONOLOGUE[postLetterLineIndex];
    postLetterDialogue.textContent = "";
    isPostLetterTyping = true;
    updatePostLetterDialogueControls();

    const characters = Array.from(line);
    let characterIndex = 0;
    const typeNextCharacter = () => {
      if (characterIndex >= characters.length) {
        postLetterTypingTimerId = 0;
        isPostLetterTyping = false;
        window.stopDialogueTypingSound();
        updatePostLetterDialogueControls();
        return;
      }
      postLetterDialogue.textContent += characters[characterIndex];
      characterIndex += 1;
      postLetterTypingTimerId = window.setTimeout(
        typeNextCharacter,
        CONFIG.dialogue.typingSpeedMs,
      );
    };
    window.startDialogueTypingSound();
    typeNextCharacter();
  }

  function advancePostLetterDialogue() {
    if (state !== "post-letter-dialogue") return;
    if (isPostLetterTyping) {
      window.clearTimeout(postLetterTypingTimerId);
      postLetterTypingTimerId = 0;
      postLetterDialogue.textContent =
        POST_LETTER_MONOLOGUE[postLetterLineIndex];
      isPostLetterTyping = false;
      window.stopDialogueTypingSound();
      updatePostLetterDialogueControls();
      return;
    }
    if (postLetterLineIndex >= POST_LETTER_MONOLOGUE.length - 1) return;
    postLetterLineIndex += 1;
    renderPostLetterDialogueLine();
  }

  function beginPostLetterDialogue() {
    state = "post-letter-dialogue";
    postLetterLineIndex = 0;
    showOnlyStage("post-letter-dialogue");
    renderPostLetterDialogueLine();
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
          const traveler =
            new URLSearchParams(window.location.search)
              .get("traveler")
              ?.trim() || sessionStorage.getItem("travelerName")?.trim();
          const endingUrl = new URL("./ending.html", window.location.href);
          if (traveler) endingUrl.searchParams.set("traveler", traveler);
          navigateAfterMemoryAudioFade(
            endingUrl.href,
            MEMORY_AUDIO_FADE_OUT_MS,
          );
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

  function pauseGame() {
    if (!["running", "puzzle", "reveal", "letter"].includes(state)) return;
    pausedFromState = state;
    state = "paused";
    stopAnimationLoop();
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
    }
  }

  function restartGame() {
    stopAnimationLoop();
    clearMemoryTimers();
    state = "intro";
    pausedFromState = "running";
    scrollX = CONFIG.background.startPosition;
    endingApproachElapsed = null;
    endingApproachStart = 0;
    endingApproachDuration = 0;
    collectedItemCount = 0;
    jumpOffset = 0;
    jumpVelocity = 0;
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

  function navigateWithButtonSound(path) {
    window.playButtonSoundUntilHalf().then(() => {
      navigateAfterMemoryAudioFade(path);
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
      navigateAfterMemoryAudioFade(CONFIG.homePath);
    });
  });
  imageContinueButton.addEventListener("click", advanceImageReveal);
  letterContinueButton.addEventListener("click", beginPostLetterDialogue);
  postLetterDialoguePanel.addEventListener("click", advancePostLetterDialogue);
  postLetterFinishButton.addEventListener("click", beginPreEndingMessage);
  letterContent.addEventListener(
    "scroll",
    () => {
      updateLetterIllustrations();
      updateLetterContinueButtonVisibility();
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
    if (["running", "puzzle", "reveal", "letter"].includes(state)) {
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
    clearMemoryTimers();
    window.clearTimeout(pauseReadyTimerId);
    window.clearTimeout(letterScrollTimerId);
    stopMemoryAudioImmediately();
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
  revealedImage.addEventListener("load", () => {
    if (state === "reveal") updatePuzzleScale();
  });
  revealedImage.src = CONFIG.puzzle.firstImage;

  maxScroll = getMaxScroll();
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
