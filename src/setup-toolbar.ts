import type { FUniver } from "@univerjs/core/facade";

import {
  getTheSourceCode,
  goToTheGuide,
  setupCommandsListenerSwitch,
  setupRedo,
  setupUndo,
  setupUploadFileToUnitId,
  setupDownloadFileByUnitId,
  setupUploadFileToSnapshot,
  setupDownloadFileBySnapshot,
  setupVersion,
} from "./api";

export function setupToolbar(univerAPI: FUniver) {
  const $toolbar = document.getElementById("toolbar")!;
  setupCommandsListenerSwitch($toolbar, univerAPI);

  setupUndo($toolbar, univerAPI);
  setupRedo($toolbar, univerAPI);

  goToTheGuide($toolbar, univerAPI);
  getTheSourceCode($toolbar, univerAPI);

  setupUploadFileToUnitId($toolbar, univerAPI);
  setupDownloadFileByUnitId($toolbar, univerAPI);
  setupUploadFileToSnapshot($toolbar, univerAPI);
  setupDownloadFileBySnapshot($toolbar, univerAPI);
  setupVersion($toolbar);
}
