const projectId = "407197772";
const blankBackdrop = "797b03bdb8cf6ccfc30c0692d533d998.png";
const introThumbnail = "affc12a4312827476b2dd19bf2c6a2f5.png";
const transparentAssetId = "d156f257eca66bc690dcaf88229cfd4c";
const emptySvg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"/>';
const emptyCostume = {
  assetId: transparentAssetId,
  md5ext: transparentAssetId + ".svg",
  dataFormat: "svg",
  bitmapResolution: 1,
  rotationCenterX: 240,
  rotationCenterY: 180,
};
// Match the green-flag opening while the first animation frame is pending.
const openingFighters = new Map([
  ["Objeto1", { x: 193, y: -140, direction: -90, currentCostume: 0 }],
  ["Objeto2", { x: -200, y: -142, direction: 90, currentCostume: 0 }],
]);
const finalFade = "V%nUIHQe.0i?ab``MweX";
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const stage = document.getElementById("stage");

let player;
let ready = false;
let started = false;
let soundEnabled = false;

function notifySoundChange() {
  window.parent.postMessage("header-animation-audio-changed", window.location.origin);
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error("Could not load the Scratch project.");
  return response.json();
}

function setSound(enabled) {
  soundEnabled = enabled;
  player.audioEngine.inputNode.gain.value = enabled ? 1 : 0;
  notifySoundChange();
}

function startFight() {
  player.start();
  started = true;
}

function shouldPlay() {
  return soundEnabled || !motionPreference.matches;
}

function toggleSound() {
  setSound(!soundEnabled);
  if (!soundEnabled) return;

  player.audioEngine.audioContext.resume().catch(() => {
    setSound(false);
  });
  if (ready && !started) startFight();
}

function prepareOpening(project) {
  const hasOpeningFighters = [...openingFighters.keys()].every(
    name => project.targets.some(target => target.name === name && !target.isStage),
  );

  for (const target of project.targets) {
    if (hasOpeningFighters && !target.isStage) {
      const pose = openingFighters.get(target.name);
      target.visible = Boolean(pose);
      if (pose) Object.assign(target, pose);
    }

    for (const [index, costume] of target.costumes.entries()) {
      if (target.isStage && costume.md5ext === blankBackdrop) {
        target.currentCostume = index;
      }
      if (costume.md5ext === blankBackdrop || costume.md5ext === introThumbnail) {
        Object.assign(costume, emptyCostume);
      }
    }
  }
}

function stopAfterFinalFade(project) {
  // The authored music thread keeps running after the last picture.
  const blocks = project.targets.find(target => target.name === "Objeto11")?.blocks;
  const fade = blocks?.[finalFade];
  if (fade?.opcode !== "control_repeat" || fade.next !== null) return;

  const stop = "portfolio-stop-after-final-fade";
  fade.next = stop;
  blocks[stop] = {
    opcode: "control_stop",
    parent: finalFade,
    next: null,
    fields: { STOP_OPTION: ["all", null] },
    inputs: {},
    shadow: false,
    topLevel: false,
  };
}

function enableReplay() {
  const opening = player.vm.runtime.targets.map(target => ({
    target,
    costume: target.currentCostume,
    visible: target.visible,
    x: target.x,
    y: target.y,
    direction: target.direction,
    size: target.size,
  }));
  let replayFrame = 0;

  player.addEventListener("PROJECT_RUN_STOP", () => {
    if (!started || replayFrame) return;
    replayFrame = requestAnimationFrame(() => {
      replayFrame = 0;
      started = false;
      for (const { target, costume, visible, x, y, direction, size } of opening) {
        target.setCostume(costume);
        if (!target.isStage) {
          target.setXY(x, y);
          target.setDirection(direction);
          target.setSize(size);
          target.setVisible(visible);
        }
      }
      player.renderer.draw();
      if (shouldPlay()) startFight();
    });
  });
}

async function loadFight() {
  try {
    player = new window.Scaffolding.Scaffolding();
    // A small margin at the stage edges keeps the opening sprites' feet in frame.
    player.height = 376;
    stage.style.aspectRatio = `${player.width} / ${player.height}`;
    player.setup();
    player.vm.setCompilerOptions({ enabled: false });
    player.appendTo(stage);

    if (player.audioEngine) {
      window.headerAnimationAudio = {
        get enabled() {
          return soundEnabled;
        },
        toggle: toggleSound,
      };
      setSound(false);
    }

    const { project_token: token } = await fetchJson(
      "https://trampoline.turbowarp.org/api/projects/" + projectId,
    );
    if (typeof token !== "string") throw new Error("The Scratch project is unavailable.");

    const project = await fetchJson(
      "https://projects.scratch.mit.edu/" + projectId + "?token=" + encodeURIComponent(token),
    );
    if (project.extensions?.some(extension => extension !== "pen") ||
        Object.keys(project.extensionURLs ?? {}).length > 0) {
      throw new Error("The Scratch project contains an unsupported extension.");
    }

    prepareOpening(project);
    stopAfterFinalFade(project);

    const storage = player.storage;
    storage.addWebStore(
      [storage.AssetType.ImageVector, storage.AssetType.ImageBitmap, storage.AssetType.Sound],
      asset => asset.assetId === transparentAssetId
        ? "data:image/svg+xml," + encodeURIComponent(emptySvg)
        : "https://assets.scratch.mit.edu/internalapi/asset/" +
          asset.assetId + "." + asset.dataFormat + "/get/",
    );

    await player.loadProject(JSON.stringify(project));
    enableReplay();
    player.renderer.setBackgroundColor(0, 0, 0, 0);
    ready = true;
    player.renderer.draw();
    requestAnimationFrame(() => {
      stage.classList.add("is-ready");
      if (!started && shouldPlay()) {
        startFight();
      }
    });
  } catch (error) {
    if (window.headerAnimationAudio) {
      setSound(false);
      delete window.headerAnimationAudio;
      notifySoundChange();
    }
    console.error(error);
  }
}

loadFight();
