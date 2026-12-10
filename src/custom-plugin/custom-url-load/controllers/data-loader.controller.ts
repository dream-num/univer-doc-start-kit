import { DataLoaderService } from "@univerjs-pro/collaboration-client";
import { ILogService, Inject, RxDisposable } from "@univerjs/core";
import { IURLService } from "../services/url.service";
/**
 * 通过 URL 参数加载协同文档。
 */
export class CollaborationDataLoaderController extends RxDisposable {
  constructor(
    @IURLService private readonly _urlService: IURLService,
    @ILogService private readonly _logService: ILogService,
    @Inject(DataLoaderService) private readonly _dataLoaderService: DataLoaderService,
  ) {
    super();
    const unitId = this._urlService.getParam("unit");
    const type = this._urlService.getParam("type");
    if (!unitId || !type) {
      return;
    }
    this._dataLoaderService.loadUnit(unitId, Number(type)).catch((error: unknown) => {
      this._logService.error("[CollaborationDataLoaderController]", error);
    });
  }
}
