/**
 * Build-time SSR entry. Used ONLY by scripts/prerender-meta.ts — never shipped
 * to the browser.
 *
 * Renders the app's route tree to an HTML string for a given path so the
 * prerenderer can inject real content into <div id="root">, instead of leaving
 * it empty for non-JS crawlers.
 */
import { Suspense } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { AppShell } from "./App";
import AppRoutes from "./AppRoutes";

/**
 * Minimal duck-typed Node writable. Avoids importing "node:stream" so this
 * file still typechecks under the DOM-only client tsconfig.
 */
function createStringSink(onEnd: (html: string) => void) {
  const decoder = new TextDecoder();
  let html = "";
  return {
    write(chunk: unknown) {
      // React streams Uint8Array/Buffer chunks — decode instead of String().
      html +=
        typeof chunk === "string"
          ? chunk
          : decoder.decode(chunk as Uint8Array, { stream: true });
      return true;
    },

    end() {
      // A partially filled React stream buffer may end in NUL padding.
      onEnd((html + decoder.decode()).replace(/\0/g, ""));
    },
    on() {
      /* no-op */
    },
    once() {
      /* no-op */
    },
    emit() {
      return false;
    },
    removeListener() {
      /* no-op */
    },
  };
}

export interface RenderResult {
  /** Markup for <div id="root">. */
  html: string;
  /** Head markup collected from react-helmet-async (title/meta/link/script). */
  head: string;
}

/** Renders one route to static HTML. Rejects if the tree throws. */
export function render(url: string): Promise<RenderResult> {
  return new Promise((resolve, reject) => {
    let settled = false;

    // react-helmet-async fills this object during render.
    const helmetContext: { helmet?: HelmetServerState } = {};

    const collectHead = () => {
      const h = helmetContext.helmet;
      if (!h) return "";
      return [h.script, h.meta, h.link]
        .map((part) => (part ? part.toString() : ""))
        .join("")
        .trim();
    };

    const finish = (html: string) => {
      if (settled) return;
      settled = true;
      resolve({ html, head: collectHead() });
    };

    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      reject(error instanceof Error ? error : new Error(String(error)));
    };

    const sink = createStringSink(finish);

    const { pipe, abort } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <AppShell>
          <StaticRouter location={url}>
            {/* Suspense is required for the lazy() route components; onAllReady
                waits for every boundary to resolve before we read the output. */}
            <Suspense fallback={null}>
              <AppRoutes />
            </Suspense>
          </StaticRouter>
        </AppShell>
      </HelmetProvider>,
      {
        onAllReady() {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          pipe(sink as any);
        },
        onError(error) {
          fail(error);
        },
      },
    );

    // Safety valve so a hung render can never stall the whole build.
    setTimeout(() => {
      if (settled) return;
      abort();
      fail(new Error(`Prerender timed out for ${url}`));
    }, 20_000);
  });
}
