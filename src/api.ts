import { ExchangeDocType } from "@univerjs-pro/exchange-client";
import { UniverInstanceType } from "@univerjs/core";
import type { FUniver } from "@univerjs/core/facade";

/**
 * @see https://docs.univer.ai/guides/docs
 */
export function setupGetDocumentData($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "get document data";
  $toolbar.appendChild($button);

  $button.addEventListener("click", () => {
    const fDocument = univerAPI.getActiveDocument()!;
    const snapshot = fDocument.save();
    console.log(snapshot);
  });
}

export function setupCommandsListenerSwitch($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "start listening commands";
  $toolbar.appendChild($button);
  const el = $button;
  let listener: any = null;

  $button.addEventListener("click", () => {
    if (!univerAPI) throw new Error("univerAPI is not defined");

    if (listener) {
      listener.dispose();
      listener = null;
      el.innerHTML = "start listening commands";
      return;
    }

    listener = univerAPI.addEvent(univerAPI.Event.CommandExecuted, (event) => {
      const { params, id, type, options } = event;
      console.log("command executed", { params, id, type, options });
    });
    el.innerHTML = "stop listening commands";

    alert(
      'Press "Ctrl + Shift + I" to open the console and do some actions in the Univer Sheets, you will see the commands in the console.',
    );
  });
}

export function setupUndo($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "undo";
  $toolbar.appendChild($button);

  $button.addEventListener("click", async () => {
    await univerAPI.undo();
  });
}

export function setupRedo($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "redo";
  $toolbar.appendChild($button);

  $button.addEventListener("click", async () => {
    await univerAPI.redo();
  });
}

export function getTheSourceCode($toolbar: HTMLElement, _univerAPI: FUniver) {
  const $button = document.createElement("a");
  const githubIcon = document.createElement("img");
  githubIcon.src = "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png";
  githubIcon.style.width = "16px";
  githubIcon.style.height = "16px";
  $button.appendChild(githubIcon);
  $button.appendChild(document.createTextNode("Get the Source Code"));
  $button.style.display = "flex";
  $button.style.alignItems = "center";
  $button.style.gap = "4px";
  $toolbar.appendChild($button);

  $button.addEventListener("click", () => {
    window.open("https://github.com/dream-num/univer-doc-start-kit", "_blank");
  });
}

export function goToTheGuide($toolbar: HTMLElement, _univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "read the guide";
  $toolbar.appendChild($button);

  $button.addEventListener("click", () => {
    window.open("https://docs.univer.ai/guides/docs", "_blank");
  });
}

export function setupVersion($toolbar: HTMLElement) {
  const $button = document.createElement("a");
  // oxlint-disable-next-line node/prefer-global/process
  $button.textContent = `version: ${process.env.UNIVER_VERSION}`;
  $button.href = "https://github.com/dream-num/univer";
  $button.target = "_blank";
  $toolbar.appendChild($button);
}

export function setupUploadFileToUnitId($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "importDocToUnitIdAsync";
  $toolbar.appendChild($button);

  $button.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".docx,.doc";
    input.addEventListener("change", async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const unitId = await univerAPI.importDocToUnitIdAsync(file, {
        docType: ExchangeDocType.TRADITIONAL,
      });

      if (!unitId) return;

      univerAPI.loadServerUnit(unitId, UniverInstanceType.UNIVER_DOC);
    });
    input.click();
  });
}

export function setupDownloadFileByUnitId($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "exportDocByUnitIdAsync";
  $toolbar.appendChild($button);

  $button.addEventListener("click", async () => {
    const fDocument = univerAPI.getActiveDocument()!;
    const unitId = fDocument.getId();
    const file = await univerAPI.exportDocByUnitIdAsync(unitId);
    if (!file) return;
    univerAPI.downloadFile(file, "univer", "docx");
  });
}

export function setupUploadFileToSnapshot($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "importDocToSnapshotAsync";
  $toolbar.appendChild($button);

  $button.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".docx,.doc";
    input.addEventListener("change", async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const snapshot = await univerAPI.importDocToSnapshotAsync(file, {
        docType: ExchangeDocType.TRADITIONAL,
      });

      if (!snapshot) return;

      univerAPI.createDocument(snapshot);
    });
    input.click();
  });
}

export function setupDownloadFileBySnapshot($toolbar: HTMLElement, univerAPI: FUniver) {
  const $button = document.createElement("a");
  $button.textContent = "exportDocBySnapshotAsync";
  $toolbar.appendChild($button);

  $button.addEventListener("click", async () => {
    const fDocument = univerAPI.getActiveDocument()!;
    const snapshot = fDocument.save();
    const file = await univerAPI.exportDocBySnapshotAsync(snapshot);
    if (!file) return;
    univerAPI.downloadFile(file, "univer", "docx");
  });
}
