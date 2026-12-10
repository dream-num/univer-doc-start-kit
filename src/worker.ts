import { UniverLicensePlugin } from "@univerjs-pro/license";
import { LocaleType, LogLevel, Univer } from "@univerjs/core";
import { UniverDocsReferenceWorkerPlugin } from "@univerjs-pro/docs-reference/worker";
import { UniverDocsWorkerPlugin } from "@univerjs/docs/worker";

const univer = new Univer({
  locale: LocaleType.EN_US,
  logLevel: LogLevel.VERBOSE,
  locales: {},
});

univer.registerPlugin(UniverLicensePlugin, {
  license: process.env.UNIVER_CLIENT_LICENSE || "your license.txt",
});
univer.registerPlugin(UniverDocsWorkerPlugin);
univer.registerPlugin(UniverDocsReferenceWorkerPlugin);
