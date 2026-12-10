import { Disposable, Inject } from "@univerjs/core";
import { DirectExportIcon, ExportIcon, FolderIcon } from "@univerjs/icons";
import { IconManager } from "@univerjs/ui";

export class MobileComponentsController extends Disposable {
  constructor(@Inject(IconManager) private readonly _iconManager: IconManager) {
    super();

    this.disposeWithMe(this._iconManager.register({ DirectExportIcon, ExportIcon, FolderIcon }));
  }
}
