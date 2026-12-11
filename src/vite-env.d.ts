/// <reference types="vite/client" />

import type { Univer } from "@univerjs/core";
import type { FUniver } from "@univerjs/core/facade";

declare global {
  interface Window {
    univer: Univer;
    univerAPI: FUniver;
  }
}
