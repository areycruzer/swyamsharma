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

function toggleSound() {
  setSound(!soundEnabled);
  if (!soundEnabled) return;

  player.audioEngine.audioContext.resume().catch(() => {
    setSound(false);
  });
  if (ready && !started) startFight();
}

async function loadFight() {
  try {
    player = new window.Scaffolding.Scaffolding();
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

    for (const target of project.targets) {
      for (const costume of target.costumes) {
        if (costume.md5ext === blankBackdrop || costume.md5ext === introThumbnail) {
          Object.assign(costume, emptyCostume);
        }
      }
    }

    const storage = player.storage;
    storage.addWebStore(
      [storage.AssetType.ImageVector, storage.AssetType.ImageBitmap, storage.AssetType.Sound],
      asset => asset.assetId === transparentAssetId
        ? "data:image/svg+xml," + encodeURIComponent(emptySvg)
        : "https://assets.scratch.mit.edu/internalapi/asset/" +
          asset.assetId + "." + asset.dataFormat + "/get/",
    );

    await player.loadProject(JSON.stringify(project));
    player.renderer.setBackgroundColor(0, 0, 0, 0);
    ready = true;
    if (soundEnabled || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      startFight();
    }
    player.renderer.draw();
    requestAnimationFrame(() => stage.classList.add("is-ready"));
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
