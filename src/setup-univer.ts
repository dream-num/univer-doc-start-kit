import type { IGetUserResponse } from "@univerjs/protocol";
import {
  IAuthzIoService,
  IImageIoService,
  IMentionIOService,
  IUndoRedoService,
  LocaleType,
  LogLevel,
  mergeLocales,
  Univer,
  UniverInstanceType,
  UserManagerService,
} from "@univerjs/core";
import { FUniver } from "@univerjs/core/facade";
import { FetchHTTPImplementation, HTTPService, IHTTPImplementation } from "@univerjs/network";
import { defaultTheme } from "@univerjs/themes";
// design
import DesignEnUS from "@univerjs/design/locale/en-US";
import "@univerjs/design/lib/index.css";
// engine render
import { UniverRenderEnginePlugin } from "@univerjs/engine-render";
// ui
import { UniverUIPlugin } from "@univerjs/ui";
import UIEnUS from "@univerjs/ui/locale/en-US";
import "@univerjs/ui/lib/index.css";
// license
import { UniverLicensePlugin } from "@univerjs-pro/license";
// drawing
import { UniverDrawingPlugin } from "@univerjs/drawing";
import { UniverDrawingUIPlugin } from "@univerjs/drawing-ui";
import DrawingUIEnUS from "@univerjs/drawing-ui/locale/en-US";
import "@univerjs/drawing-ui/lib/index.css";
// docs
import { UniverDocsPlugin, UniverDocsLayoutWorkerPlugin } from "@univerjs/docs";
import { UniverDocsUIPlugin } from "@univerjs/docs-ui";
import DocsUIEnUS from "@univerjs/docs-ui/locale/en-US";
import "@univerjs/docs-ui/lib/index.css";
// docs drawing
import { UniverDocsDrawingPlugin } from "@univerjs/docs-drawing";
import { UniverDocsDrawingUIPlugin } from "@univerjs/docs-drawing-ui";
import DocsDrawingUIEnUS from "@univerjs/docs-drawing-ui/locale/en-US";
import "@univerjs/docs-drawing-ui/lib/index.css";
// docs find replace
import { UniverDocsFindReplacePlugin } from "@univerjs/docs-find-replace";
import DocsFindReplaceEnUS from "@univerjs/docs-find-replace/locale/en-US";
import "@univerjs/docs-find-replace/lib/index.css";
// docs hyper link
import { UniverDocsHyperLinkPlugin } from "@univerjs/docs-hyper-link";
import { UniverDocsHyperLinkUIPlugin } from "@univerjs/docs-hyper-link-ui";
import DocsHyperLinkUIEnUS from "@univerjs/docs-hyper-link-ui/locale/en-US";
import "@univerjs/docs-hyper-link-ui/lib/index.css";
// docs thread comment
import { UniverThreadCommentPlugin } from "@univerjs/thread-comment";
import { UniverThreadCommentUIPlugin } from "@univerjs/thread-comment-ui";
import ThreadCommentUIEnUS from "@univerjs/thread-comment-ui/locale/en-US";
import "@univerjs/thread-comment-ui/lib/index.css";
import { UniverDocsThreadCommentPlugin } from "@univerjs/docs-thread-comment";
import { UniverDocsThreadCommentUIPlugin } from "@univerjs/docs-thread-comment-ui";
import DocsThreadCommentUIEnUS from "@univerjs/docs-thread-comment-ui/locale/en-US";
import "@univerjs/docs-thread-comment-ui/lib/index.css";
import { UniverThreadCommentDataSourcePlugin } from "@univerjs-pro/thread-comment-datasource";
// docs callout
import { UniverDocsCalloutPlugin } from "@univerjs-pro/docs-callout";
import { UniverDocsCalloutUIPlugin } from "@univerjs-pro/docs-callout-ui";
import DocsCalloutUIEnUS from "@univerjs-pro/docs-callout-ui/locale/en-US";
import "@univerjs-pro/docs-callout-ui/lib/index.css";
// docs chart
import { UniverDocsChartPlugin } from "@univerjs-pro/docs-chart";
import { UniverDocsChartUIPlugin } from "@univerjs-pro/docs-chart-ui";
import DocsChartUIEnUS from "@univerjs-pro/docs-chart-ui/locale/en-US";
import "@univerjs-pro/docs-chart-ui/lib/index.css";
// docs code
import { UniverDocsCodePlugin } from "@univerjs-pro/docs-code";
import { UniverDocsCodeUIPlugin } from "@univerjs-pro/docs-code-ui";
import DocsCodeUIEnUS from "@univerjs-pro/docs-code-ui/locale/en-US";
import "@univerjs-pro/docs-code-ui/lib/index.css";
// docs column
import { UniverDocsColumnPlugin } from "@univerjs-pro/docs-column";
import { UniverDocsColumnUIPlugin } from "@univerjs-pro/docs-column-ui";
import DocsColumnUIEnUS from "@univerjs-pro/docs-column-ui/locale/en-US";
import "@univerjs-pro/docs-column-ui/lib/index.css";
// docs latex
import { UniverDocsLatexPlugin } from "@univerjs-pro/docs-latex";
import { UniverDocsLatexUIPlugin } from "@univerjs-pro/docs-latex-ui";
import DocsLatexUIEnUS from "@univerjs-pro/docs-latex-ui/locale/en-US";
import "@univerjs-pro/docs-latex-ui/lib/index.css";
// docs list
import { UniverDocsListPlugin } from "@univerjs-pro/docs-list";
import { UniverDocsListUIPlugin } from "@univerjs-pro/docs-list-ui";
import DocsListUIEnUS from "@univerjs-pro/docs-list-ui/locale/en-US";
import "@univerjs-pro/docs-list-ui/lib/index.css";
// docs quote
import { UniverDocsQuotePlugin } from "@univerjs-pro/docs-quote";
import { UniverDocsQuoteUIPlugin } from "@univerjs-pro/docs-quote-ui";
import DocsQuoteUIEnUS from "@univerjs-pro/docs-quote-ui/locale/en-US";
import "@univerjs-pro/docs-quote-ui/lib/index.css";
// docs shape
import { UniverDocsShapePlugin } from "@univerjs-pro/docs-shape";
import { UniverDocsShapeUIPlugin } from "@univerjs-pro/docs-shape-ui";
import DocsShapeUIEnUS from "@univerjs-pro/docs-shape-ui/locale/en-US";
import "@univerjs-pro/docs-shape-ui/lib/index.css";
// docs table
import { UniverDocsTablePlugin } from "@univerjs-pro/docs-table";
import { UniverDocsTableUIPlugin } from "@univerjs-pro/docs-table-ui";
import DocsTableUIEnUS from "@univerjs-pro/docs-table-ui/locale/en-US";
import "@univerjs-pro/docs-table-ui/lib/index.css";
// docs print
import { UniverDocsPrintPlugin } from "@univerjs-pro/docs-print";
import DocsPrintEnUS from "@univerjs-pro/docs-print/locale/en-US";
import "@univerjs-pro/docs-print/lib/index.css";
// docs exchange client
import { UniverDocsExchangeClientPlugin } from "@univerjs-pro/docs-exchange-client";
// collaboration
import { UniverCollaborationPlugin } from "@univerjs-pro/collaboration";
import {
  ISingleActiveUnitService,
  UniverCollaborationClientPlugin,
} from "@univerjs-pro/collaboration-client";
import {
  BrowserCollaborationSocketService,
  UniverCollaborationClientUIPlugin,
  WebBrowserSingleActiveUnitService,
} from "@univerjs-pro/collaboration-client-ui";
import CollaborationEnUS from "@univerjs-pro/collaboration-client/locale/en-US";
import CollaborationUIEnUS from "@univerjs-pro/collaboration-client-ui/locale/en-US";
import "@univerjs-pro/collaboration-client-ui/lib/index.css";
// docs history
import { UniverDocsHistoryPlugin } from "@univerjs-pro/docs-history";
import { UniverDocsHistoryUIPlugin } from "@univerjs-pro/docs-history-ui";
import DocsHistoryUIEnUS from "@univerjs-pro/docs-history-ui/locale/en-US";
import "@univerjs-pro/docs-history-ui/lib/index.css";

// oxlint-disable-next-line import/default
import workerURL from "./worker.ts?worker&url";
import { CustomUrlLoadPlugin } from "./custom-plugin/custom-url-load/plugin";
import { CustomDocsImportExportPlugin } from "./custom-plugin/custom-import-export/plugin";

// facade imports
import "@univerjs/docs/facade";
import "@univerjs/docs-ui/facade";
import "@univerjs/docs-drawing/facade";
import "@univerjs-pro/docs-drawing-thread-comment/facade";
import "@univerjs/thread-comment/facade";
import "@univerjs/docs-thread-comment/facade";
import "@univerjs-pro/shape-thread-comment/facade";
import "@univerjs-pro/docs-callout/facade";
import "@univerjs-pro/docs-code/facade";
import "@univerjs-pro/docs-list/facade";
import "@univerjs-pro/docs-quote/facade";
import "@univerjs-pro/docs-table/facade";
import "@univerjs-pro/docs-column/facade";
import "@univerjs-pro/docs-latex/facade";
import "@univerjs-pro/engine-shape/facade";
import "@univerjs-pro/docs-shape/facade";
import "@univerjs-pro/engine-chart/facade";
import "@univerjs-pro/chart-ui/facade";
import "@univerjs-pro/docs-chart/facade";
import "@univerjs-pro/exchange-client/facade";
import "@univerjs-pro/docs-exchange-client/facade";
import "@univerjs-pro/collaboration-client/facade";
import "@univerjs-pro/docs-chart-thread-comment/facade";

export async function setupUniver() {
  const host = window.location.host;
  const isSecure = window.location.protocol === "https:";
  const httpProtocol = isSecure ? "https" : "http";
  const wsProtocol = isSecure ? "wss" : "ws";

  const univer = new Univer({
    locale: LocaleType.EN_US,
    locales: {
      [LocaleType.EN_US]: mergeLocales(
        DesignEnUS,
        UIEnUS,
        DrawingUIEnUS,
        DocsUIEnUS,
        DocsDrawingUIEnUS,
        DocsFindReplaceEnUS,
        DocsHyperLinkUIEnUS,
        ThreadCommentUIEnUS,
        DocsThreadCommentUIEnUS,
        DocsCalloutUIEnUS,
        DocsChartUIEnUS,
        DocsCodeUIEnUS,
        DocsColumnUIEnUS,
        DocsLatexUIEnUS,
        DocsListUIEnUS,
        DocsQuoteUIEnUS,
        DocsShapeUIEnUS,
        DocsTableUIEnUS,
        DocsPrintEnUS,
        CollaborationEnUS,
        CollaborationUIEnUS,
        DocsHistoryUIEnUS,
      ),
    },
    override: [
      [IAuthzIoService, null],
      [IUndoRedoService, null],
      [IMentionIOService, null],
    ],
    logLevel: LogLevel.VERBOSE,
    theme: defaultTheme,
  });

  univer.registerPlugin(UniverRenderEnginePlugin);
  univer.registerPlugin(UniverUIPlugin, {
    container: "univer",
    ribbonType: "grid",
  });
  univer.registerPlugin(UniverLicensePlugin, {
    license: process.env.UNIVER_CLIENT_LICENSE || "your license.txt",
  });
  univer.registerPlugin(UniverDrawingPlugin, {
    override: [[IImageIoService, null]],
  });
  univer.registerPlugin(UniverDrawingUIPlugin);
  univer.registerPlugin(UniverDocsPlugin);
  univer.registerPlugin(UniverDocsLayoutWorkerPlugin, {
    workerFactory: () =>
      new Worker(new URL(workerURL, import.meta.url), {
        type: "module",
      }),
  });
  univer.registerPlugin(UniverDocsUIPlugin);
  univer.registerPlugin(UniverDocsDrawingPlugin);
  univer.registerPlugin(UniverDocsDrawingUIPlugin);
  univer.registerPlugin(UniverDocsFindReplacePlugin);
  univer.registerPlugin(UniverDocsHyperLinkPlugin);
  univer.registerPlugin(UniverDocsHyperLinkUIPlugin);
  univer.registerPlugin(UniverThreadCommentPlugin);
  univer.registerPlugin(UniverThreadCommentUIPlugin);
  univer.registerPlugin(UniverDocsThreadCommentPlugin);
  univer.registerPlugin(UniverDocsThreadCommentUIPlugin);
  univer.registerPlugin(UniverDocsCalloutPlugin);
  univer.registerPlugin(UniverDocsCalloutUIPlugin);
  univer.registerPlugin(UniverDocsChartPlugin);
  univer.registerPlugin(UniverDocsChartUIPlugin);
  univer.registerPlugin(UniverDocsCodePlugin);
  univer.registerPlugin(UniverDocsCodeUIPlugin);
  univer.registerPlugin(UniverDocsColumnPlugin);
  univer.registerPlugin(UniverDocsColumnUIPlugin);
  univer.registerPlugin(UniverDocsLatexPlugin);
  univer.registerPlugin(UniverDocsLatexUIPlugin);
  univer.registerPlugin(UniverDocsListPlugin);
  univer.registerPlugin(UniverDocsListUIPlugin);
  univer.registerPlugin(UniverDocsQuotePlugin);
  univer.registerPlugin(UniverDocsQuoteUIPlugin);
  univer.registerPlugin(UniverDocsShapePlugin);
  univer.registerPlugin(UniverDocsShapeUIPlugin);
  univer.registerPlugin(UniverDocsTablePlugin);
  univer.registerPlugin(UniverDocsTableUIPlugin);
  univer.registerPlugin(UniverDocsPrintPlugin);
  univer.registerPlugin(UniverDocsExchangeClientPlugin);
  univer.registerPlugin(CustomDocsImportExportPlugin);
  univer.registerPlugin(UniverCollaborationPlugin);
  univer.registerPlugin(UniverCollaborationClientPlugin, {
    socketService: BrowserCollaborationSocketService,
    enableOfflineEditing: true,
    enableSingleActiveInstanceLock: true,
    enableAuthServer: true,
    override: [
      [IHTTPImplementation, { useClass: FetchHTTPImplementation }],
      [ISingleActiveUnitService, { useClass: WebBrowserSingleActiveUnitService }],
    ],
    snapshotServerUrl: `${httpProtocol}://${host}/universer-api/snapshot`,
    collabSubmitChangesetUrl: `${httpProtocol}://${host}/universer-api/comb`,
    collabWebSocketUrl: `${wsProtocol}://${host}/universer-api/comb/connect`,
    sendChangesetTimeout: 200,
  });
  univer.registerPlugin(UniverCollaborationClientUIPlugin);
  univer.registerPlugin(UniverThreadCommentDataSourcePlugin);
  univer.registerPlugin(UniverDocsHistoryPlugin);
  univer.registerPlugin(UniverDocsHistoryUIPlugin, {
    historyServerUrl: `${httpProtocol}://${host}/universer-api/history`,
    univerContainerId: "univer",
  });

  const injector = univer.__getInjector();
  // Maybe you need to add some headers to the request
  const httpService = injector.get(HTTPService);
  httpService.registerHTTPInterceptor({
    priority: 0,
    interceptor: (request, next) => {
      // If you need to add headers to the request, you can do so here
      // Add your headers here, for example:
      // request.headers.set('Authorization', 'Bearer 123')
      return next(request);
    },
  });

  async function fetchServerUser() {
    const userService = injector.get(UserManagerService);
    const httpService = injector.get(HTTPService);
    const res = await httpService.get<IGetUserResponse>(
      `${httpProtocol}://${host}/universer-api/user`,
    );

    if (res.body.user) {
      userService.setCurrentUser(res.body.user);
    }
  }

  // Built-in URL-based collaborative document loading has been removed.
  // Hosts control user initialization and choose ONE of the loading approaches below.
  const url = new URL(window.location.href);
  const unitId = url.searchParams.get("unit");
  if (unitId) {
    await fetchServerUser().catch(console.error);

    // Option 1: Restore the former URL behavior with the custom plugin.
    univer.registerPlugin(CustomUrlLoadPlugin);

    // Option 2: Load through the Facade API and customize URL behavior in the host.
    // Disable Option 1 before enabling this block.
    // const fDocument = await univerAPI.getCollaboration().loadDocAsync(unitId);
    // if (!fDocument) {
    //     console.error('Failed to load the document');
    //     return;
    // }
  } else {
    const response = await fetch(
      `${httpProtocol}://${host}/universer-api/snapshot/${UniverInstanceType.UNIVER_DOC}/unit/-/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: UniverInstanceType.UNIVER_DOC,
          name: "New Document By Univer",
          creator: "user",
        }),
      },
    );

    if (!response.ok) throw new Error("Failed to create new sheet");

    const data = await response.json();
    if (!data.unitID) throw new Error("create unit failed");
    console.log("Created new unit with ID:", data.unitID);

    // Option 1: Load the newly created sheet by updating the URL and reloading the page.
    url.searchParams.set("unit", data.unitID);
    url.searchParams.set("type", String(UniverInstanceType.UNIVER_DOC));
    window.location.href = url.toString();

    // Option 2: Load the newly created sheet directly without changing the URL.
    // Disable Option 1 before enabling this block.
    // await fetchServerUser().catch(console.error);
    // await univerAPI.getCollaboration().loadDocAsync(data.unitID);
  }

  return {
    univer,
    univerAPI: FUniver.newAPI(univer),
  };
}
