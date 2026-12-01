import process from 'node:process';globalThis._importMeta_={url:import.meta.url,env:process.env};import { tmpdir } from 'node:os';
import { defineEventHandler, handleCacheHeaders, splitCookiesString, createEvent, fetchWithEvent, isEvent, eventHandler, setHeaders, getResponseHeader, createError, sendRedirect, proxyRequest, getRequestHeader, setResponseHeaders, setResponseStatus, send, getRequestHeaders, setResponseHeader, appendResponseHeader, getRequestURL, getResponseStatus, useSession, removeResponseHeader, getQuery as getQuery$1, getRequestWebStream, createApp, createRouter as createRouter$1, toNodeListener, lazyEventHandler, getRouterParam, readBody, readValidatedBody, setHeader, readMultipartFormData, getRequestIP, getResponseStatusText } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/h3/dist/index.mjs';
import { Server } from 'node:http';
import { resolve, join, dirname, extname, sep } from 'node:path';
import crypto$1 from 'node:crypto';
import { parentPort, threadId } from 'node:worker_threads';
import { escapeHtml } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@vue/shared/dist/shared.cjs.js';
import viteNodeEntry_mjs from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@nuxt/vite-builder/dist/vite-node-entry.mjs';
import { viteNodeFetch } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@nuxt/vite-builder/dist/vite-node.mjs';
import { eq, and, desc, count, or, like } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/drizzle-orm/index.js';
import { z } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/zod/index.js';
import { mkdir, writeFile, rename, unlink, readFile } from 'node:fs/promises';
import { sectionDePage, valeursParDefaut, pageParDefaut, pageEditable } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site//data/pagesEditables.js';
import { createRenderer, getRequestDependencies, getPreloadLinks, getPrefetchLinks } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import { parseURL, withQuery, getQuery, withoutBase, joinURL, withTrailingSlash, joinRelativeURL, decodePath, withLeadingSlash, withoutTrailingSlash, encodePath } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/ufo/dist/index.mjs';
import { renderToString } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/vue/server-renderer/index.mjs';
import destr, { destr as destr$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/destr/dist/index.mjs';
import { createHooks as createHooks$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/hookable/dist/index.mjs';
import { createFetch, Headers as Headers$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/ofetch/dist/node.mjs';
import { fetchNodeRequestHandler, callNodeRequestHandler } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/node-mock-http/dist/index.mjs';
import { createStorage, prefixStorage } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unstorage/dist/index.mjs';
import unstorage_47drivers_47fs from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unstorage/drivers/fs.mjs';
import fsDriver from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unstorage/drivers/fs-lite.mjs';
import lruCache from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unstorage/drivers/lru-cache.mjs';
import { digest, hash as hash$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/ohash/dist/index.mjs';
import { klona } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/klona/dist/index.mjs';
import defu, { defuFn, defu as defu$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/defu/dist/defu.mjs';
import { snakeCase } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/scule/dist/index.mjs';
import { getContext } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unctx/dist/index.mjs';
import { toRouteMatcher, createRouter } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/radix3/dist/index.mjs';
import consola, { consola as consola$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/consola/dist/index.mjs';
import { ErrorParser } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/youch-core/build/index.js';
import { Youch } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/youch/build/index.js';
import { SourceMapConsumer } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/source-map/source-map.js';
import { AsyncLocalStorage } from 'node:async_hooks';
import { stringify, uneval } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/devalue/index.js';
import { captureRawStackTrace, parseRawStackTrace } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/errx/dist/index.mjs';
import { isVNode, isRef, toValue } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/vue/index.mjs';
import { mkdirSync, promises } from 'node:fs';
import { createClient } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@libsql/client/lib-esm/node.js';
import { drizzle } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/drizzle-orm/libsql/index.js';
import { sqliteTable, text, integer } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/drizzle-orm/sqlite-core/index.js';
import { Hash } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@adonisjs/hash/build/index.js';
import { Scrypt } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@adonisjs/hash/build/src/drivers/scrypt.js';
import _wH6JrtIxmaSoA8lCPWFnE9z4lQeXW6H5z3l5aymEQw from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/@nuxt/vite-builder/dist/fix-stacktrace.mjs';
import { fileURLToPath } from 'node:url';
import { dirname as dirname$1, resolve as resolve$1 } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/pathe/dist/index.mjs';
import { createHooks } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/nuxt-auth-utils/node_modules/hookable/dist/index.mjs';
import { createHead as createHead$1, propsToString, renderSSRHead } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unhead/dist/server.mjs';
import { DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unhead/dist/plugins.mjs';
import { walkResolver } from 'file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/node_modules/unhead/dist/utils.mjs';

const serverAssets = [{"baseName":"server","dir":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/server/assets"}];

const assets$1 = createStorage();

for (const asset of serverAssets) {
  assets$1.mount(asset.baseName, unstorage_47drivers_47fs({ base: asset.dir, ignore: (asset?.ignore || []) }));
}

// @ts-check


/**
 * @param {string} item
 */
function normalizeFsKey (item) {
  const safe = item.replace(/[^\w.-]/g, '_');
  const prefix = safe.slice(0, 20);
  const hash = crypto$1.createHash('sha256').update(item).digest('hex');
  return `${prefix}-${hash}`
}

/**
 * Write `value` to `path` atomically so a concurrent reader never observes a
 * truncated file: the payload is written to a unique sibling and renamed over
 * the destination, which is a single filesystem operation.
 * @param {string} path
 * @param {string} value
 */
async function atomicWrite (path, value) {
  await mkdir(dirname(path), { recursive: true });
  const tmp = `${path}.${crypto$1.randomBytes(8).toString('hex')}.tmp`;
  try {
    await writeFile(tmp, value, 'utf8');
    await rename(tmp, path);
  } catch (error) {
    await unlink(tmp).catch(() => {});
    throw error
  }
}

/**
 * @param {{ base?: string }} opts
 * @returns {import('unstorage').Driver} An unstorage driver that uses both LRU cache and file system, with LRU as the primary and file system as the fallback.
 */
function cacheDriver (opts) {
  const fs = fsDriver({ base: opts.base });
  const lru = lruCache({ max: 1000 });
  const base = resolve(opts.base || '.');

  return {
    ...fs, // fall back to file system - only the bottom three methods are used in renderer
    async setItem (key, value, opts) {
      await atomicWrite(join(base, normalizeFsKey(key)), value);
      await lru.setItem?.(key, value, opts);
    },
    async hasItem (key, opts) {
      return await lru.hasItem(key, opts) || await fs.hasItem(normalizeFsKey(key), opts)
    },
    async getItem (key, opts) {
      return await lru.getItem(key, opts) || await fs.getItem(normalizeFsKey(key), opts)
    },
  }
}

const storage = createStorage({});

storage.mount('/assets', assets$1);

storage.mount('root', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site","watchOptions":{"ignored":[null]}}));
storage.mount('src', unstorage_47drivers_47fs({"driver":"fs","readOnly":true,"base":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/server","watchOptions":{"ignored":[null]}}));
storage.mount('cache:nuxt:payload', cacheDriver({"base":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/.nuxt/cache/nuxt/payload"}));
storage.mount('build', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/.nuxt"}));
storage.mount('cache', unstorage_47drivers_47fs({"driver":"fs","readOnly":false,"base":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/.nuxt/cache"}));
storage.mount('data', unstorage_47drivers_47fs({"driver":"fs","base":"/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/.data/kv"}));

function useStorage(base = "") {
  return base ? prefixStorage(storage, base) : storage;
}

const Hasher = /* @__PURE__ */ (() => {
  class Hasher2 {
    buff = "";
    #context = /* @__PURE__ */ new Map();
    write(str) {
      this.buff += str;
    }
    dispatch(value) {
      const type = value === null ? "null" : typeof value;
      return this[type](value);
    }
    object(object) {
      if (object && typeof object.toJSON === "function") {
        return this.object(object.toJSON());
      }
      const objString = Object.prototype.toString.call(object);
      let objType = "";
      const objectLength = objString.length;
      objType = objectLength < 10 ? "unknown:[" + objString + "]" : objString.slice(8, objectLength - 1);
      objType = objType.toLowerCase();
      let objectNumber = null;
      if ((objectNumber = this.#context.get(object)) === void 0) {
        this.#context.set(object, this.#context.size);
      } else {
        return this.dispatch("[CIRCULAR:" + objectNumber + "]");
      }
      if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(object)) {
        this.write("buffer:");
        return this.write(object.toString("utf8"));
      }
      if (objType !== "object" && objType !== "function" && objType !== "asyncfunction") {
        if (this[objType]) {
          this[objType](object);
        } else {
          this.unknown(object, objType);
        }
      } else {
        const keys = Object.keys(object).sort();
        const extraKeys = [];
        this.write("object:" + (keys.length + extraKeys.length) + ":");
        const dispatchForKey = (key) => {
          this.dispatch(key);
          this.write(":");
          this.dispatch(object[key]);
          this.write(",");
        };
        for (const key of keys) {
          dispatchForKey(key);
        }
        for (const key of extraKeys) {
          dispatchForKey(key);
        }
      }
    }
    array(arr, unordered) {
      unordered = unordered === void 0 ? false : unordered;
      this.write("array:" + arr.length + ":");
      if (!unordered || arr.length <= 1) {
        for (const entry of arr) {
          this.dispatch(entry);
        }
        return;
      }
      const contextAdditions = /* @__PURE__ */ new Map();
      const entries = arr.map((entry) => {
        const hasher = new Hasher2();
        hasher.dispatch(entry);
        for (const [key, value] of hasher.#context) {
          contextAdditions.set(key, value);
        }
        return hasher.toString();
      });
      this.#context = contextAdditions;
      entries.sort();
      return this.array(entries, false);
    }
    date(date) {
      return this.write("date:" + date.toJSON());
    }
    symbol(sym) {
      return this.write("symbol:" + sym.toString());
    }
    unknown(value, type) {
      this.write(type);
      if (!value) {
        return;
      }
      this.write(":");
      if (value && typeof value.entries === "function") {
        return this.array(
          [...value.entries()],
          true
          /* ordered */
        );
      }
    }
    error(err) {
      return this.write("error:" + err.toString());
    }
    boolean(bool) {
      return this.write("bool:" + bool);
    }
    string(string) {
      this.write("string:" + string.length + ":");
      this.write(string);
    }
    function(fn) {
      this.write("fn:");
      if (isNativeFunction(fn)) {
        this.dispatch("[native]");
      } else {
        this.dispatch(fn.toString());
      }
    }
    number(number) {
      return this.write("number:" + number);
    }
    null() {
      return this.write("Null");
    }
    undefined() {
      return this.write("Undefined");
    }
    regexp(regex) {
      return this.write("regex:" + regex.toString());
    }
    arraybuffer(arr) {
      this.write("arraybuffer:");
      return this.dispatch(new Uint8Array(arr));
    }
    url(url) {
      return this.write("url:" + url.toString());
    }
    map(map) {
      this.write("map:");
      const arr = [...map];
      return this.array(arr, false);
    }
    set(set) {
      this.write("set:");
      const arr = [...set];
      return this.array(arr, false);
    }
    bigint(number) {
      return this.write("bigint:" + number.toString());
    }
  }
  for (const type of [
    "uint8array",
    "uint8clampedarray",
    "unt8array",
    "uint16array",
    "unt16array",
    "uint32array",
    "unt32array",
    "float32array",
    "float64array"
  ]) {
    Hasher2.prototype[type] = function(arr) {
      this.write(type + ":");
      return this.array([...arr], false);
    };
  }
  function isNativeFunction(f) {
    if (typeof f !== "function") {
      return false;
    }
    return Function.prototype.toString.call(f).slice(
      -15
      /* "[native code] }".length */
    ) === "[native code] }";
  }
  return Hasher2;
})();
function serialize(object) {
  const hasher = new Hasher();
  hasher.dispatch(object);
  return hasher.buff;
}
function hash(value) {
  return digest(typeof value === "string" ? value : serialize(value)).replace(/[-_]/g, "").slice(0, 10);
}

function defaultCacheOptions() {
  return {
    name: "_",
    base: "/cache",
    swr: true,
    maxAge: 1
  };
}
const MAX_WRITE_HOLD_MS = 3e4;
function defineCachedFunction(fn, opts = {}) {
  opts = { ...defaultCacheOptions(), ...opts };
  const pending = {};
  const heldUntil = /* @__PURE__ */ new WeakMap();
  const group = opts.group || "nitro/functions";
  const name = opts.name || fn.name || "_";
  const integrity = opts.integrity || hash([fn, opts]);
  const validate = opts.validate || ((entry) => entry.value !== void 0);
  async function get(key, resolver, shouldInvalidateCache, event) {
    const cacheKey = [opts.base, group, name, key + ".json"].filter(Boolean).join(":").replace(/:\/$/, ":index");
    let entry = await useStorage().getItem(cacheKey).catch((error) => {
      console.error(`[cache] Cache read error.`, error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }) || {};
    if (typeof entry !== "object") {
      entry = {};
      const error = new Error("Malformed data read from cache.");
      console.error("[cache]", error);
      useNitroApp().captureError(error, { event, tags: ["cache"] });
    }
    const ttl = (opts.maxAge ?? 0) * 1e3;
    if (ttl) {
      entry.expires = Date.now() + ttl;
    }
    const expired = shouldInvalidateCache || entry.integrity !== integrity || ttl && Date.now() - (entry.mtime || 0) > ttl || validate(entry) === false;
    const _resolve = async () => {
      let isPending = pending[key];
      if (isPending && heldUntil.has(isPending) && (shouldInvalidateCache || Date.now() > heldUntil.get(isPending))) {
        delete pending[key];
        isPending = void 0;
      }
      if (!isPending) {
        if (entry.value !== void 0 && (opts.staleMaxAge || 0) >= 0 && opts.swr === false) {
          entry.value = void 0;
          entry.integrity = void 0;
          entry.mtime = void 0;
          entry.expires = void 0;
        }
        pending[key] = (async () => resolver())();
      }
      const current = pending[key];
      const release = () => {
        if (pending[key] === current) {
          delete pending[key];
        }
      };
      try {
        entry.value = await current;
      } catch (error) {
        if (!isPending) {
          release();
        }
        throw error;
      }
      if (!isPending) {
        let isWriting = false;
        try {
          entry.mtime = Date.now();
          entry.integrity = integrity;
          if (validate(entry) === false) {
            if (opts._removeStaleOnInvalid?.(entry)) {
              const promise = useStorage().removeItem(cacheKey).catch((error) => {
                console.error(`[cache] Cache remove error.`, error);
                useNitroApp().captureError(error, {
                  event,
                  tags: ["cache"]
                });
              });
              if (event?.waitUntil) {
                event.waitUntil(promise);
              }
            }
          } else {
            heldUntil.set(
              current,
              entry.mtime + Math.min(MAX_WRITE_HOLD_MS, ttl || Infinity)
            );
            let setOpts;
            if (opts.maxAge && !opts.swr) {
              setOpts = { ttl: opts.maxAge };
            }
            const promise = useStorage().setItem(cacheKey, entry, setOpts).catch((error) => {
              console.error(`[cache] Cache write error.`, error);
              useNitroApp().captureError(error, { event, tags: ["cache"] });
            }).finally(release);
            isWriting = true;
            if (event?.waitUntil) {
              event.waitUntil(promise);
            }
          }
        } finally {
          if (!isWriting) {
            release();
          }
        }
      }
    };
    const _resolvePromise = expired ? _resolve() : Promise.resolve();
    if (entry.value === void 0) {
      await _resolvePromise;
    } else if (expired && event && event.waitUntil) {
      event.waitUntil(_resolvePromise);
    }
    if (opts.swr && validate(entry) !== false) {
      _resolvePromise.catch((error) => {
        console.error(`[cache] SWR handler error.`, error);
        useNitroApp().captureError(error, { event, tags: ["cache"] });
      });
      return entry;
    }
    return _resolvePromise.then(() => entry);
  }
  return async (...args) => {
    const shouldBypassCache = await opts.shouldBypassCache?.(...args);
    if (shouldBypassCache) {
      return fn(...args);
    }
    const key = await (opts.getKey || getKey)(...args);
    const shouldInvalidateCache = await opts.shouldInvalidateCache?.(...args);
    const entry = await get(
      key,
      () => fn(...args),
      shouldInvalidateCache,
      args[0] && isEvent(args[0]) ? args[0] : void 0
    );
    let value = entry.value;
    if (opts.transform) {
      value = await opts.transform(entry, ...args) || value;
    }
    return value;
  };
}
function cachedFunction(fn, opts = {}) {
  return defineCachedFunction(fn, opts);
}
function getKey(...args) {
  return args.length > 0 ? hash(args) : "";
}
function escapeKey(key) {
  return String(key).replace(/\W/g, "");
}
function defineCachedEventHandler(handler, opts = defaultCacheOptions()) {
  const variableHeaderNames = (opts.varies || []).filter(Boolean).map((h) => h.toLowerCase()).sort();
  const _opts = {
    ...opts,
    getKey: async (event) => {
      const _methodSuffix = event.method === "HEAD" ? ":HEAD" : "";
      const customKey = await opts.getKey?.(event);
      if (customKey) {
        return escapeKey(customKey) + _methodSuffix;
      }
      const _path = event.node.req.originalUrl || event.node.req.url || event.path;
      let _pathname;
      try {
        _pathname = escapeKey(decodeURI(parseURL(_path).pathname)).slice(0, 16) || "index";
      } catch {
        _pathname = "-";
      }
      const _hashedPath = `${_pathname}.${hash(_path)}`;
      const _headers = variableHeaderNames.map((header) => [header, event.node.req.headers[header]]).map(([name, value]) => `${escapeKey(name)}.${hash(value)}`);
      return [_hashedPath, ..._headers].join(":") + _methodSuffix;
    },
    validate: (entry) => {
      if (!entry.value) {
        return false;
      }
      if (entry.value.code >= 400) {
        return false;
      }
      if (entry.value.body === void 0) {
        return false;
      }
      if (entry.value.headers.etag === "undefined" || entry.value.headers["last-modified"] === "undefined") {
        return false;
      }
      if (!isCacheableResponse(entry.value.headers, variableHeaderNames)) {
        return false;
      }
      return true;
    },
    _removeStaleOnInvalid: (entry) => !!entry.value && !isCacheableResponse(entry.value.headers, variableHeaderNames),
    group: opts.group || "nitro/handlers",
    integrity: opts.integrity || hash([handler, opts])
  };
  const _resolveResponse = async (incomingEvent) => {
    const variableHeaders = {};
    for (const header of variableHeaderNames) {
      const value = incomingEvent.node.req.headers[header];
      if (value !== void 0) {
        variableHeaders[header] = value;
      }
    }
    const reqProxy = cloneWithProxy(incomingEvent.node.req, {
      headers: variableHeaders
    });
    const resHeaders = {};
    let _resSendBody;
    const resProxy = cloneWithProxy(incomingEvent.node.res, {
      statusCode: 200,
      writableEnded: false,
      writableFinished: false,
      headersSent: false,
      closed: false,
      getHeader(name) {
        return resHeaders[name];
      },
      setHeader(name, value) {
        resHeaders[name] = value;
        return this;
      },
      getHeaderNames() {
        return Object.keys(resHeaders);
      },
      hasHeader(name) {
        return name in resHeaders;
      },
      removeHeader(name) {
        delete resHeaders[name];
      },
      appendHeader(name, value) {
        const values = [resHeaders[name], value].flat().filter((v) => v !== void 0).map(String);
        resHeaders[name] = values.length === 1 ? values[0] : values;
        return this;
      },
      getHeaders() {
        return resHeaders;
      },
      end(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2();
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return this;
      },
      write(chunk, arg2, arg3) {
        if (typeof chunk === "string") {
          _resSendBody = chunk;
        }
        if (typeof arg2 === "function") {
          arg2(void 0);
        }
        if (typeof arg3 === "function") {
          arg3();
        }
        return true;
      },
      writeHead(statusCode, headers2) {
        this.statusCode = statusCode;
        if (headers2) {
          if (Array.isArray(headers2) || typeof headers2 === "string") {
            throw new TypeError("Raw headers  is not supported.");
          }
          for (const header in headers2) {
            const value = headers2[header];
            if (value !== void 0) {
              this.setHeader(header, value);
            }
          }
        }
        return this;
      }
    });
    const event = createEvent(reqProxy, resProxy);
    event._path = incomingEvent._path;
    event.fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
      fetch: useNitroApp().localFetch
    });
    event.$fetch = (url, fetchOptions) => fetchWithEvent(event, url, fetchOptions, {
      fetch: globalThis.$fetch
    });
    event.waitUntil = incomingEvent.waitUntil;
    event.context = incomingEvent.context;
    event.context.cache = {
      options: _opts
    };
    const body = await handler(event) || _resSendBody;
    const headers = event.node.res.getHeaders();
    headers.etag = String(headers.Etag || headers.etag || `W/"${hash(body)}"`);
    headers["last-modified"] = String(
      headers["Last-Modified"] || headers["last-modified"] || (/* @__PURE__ */ new Date()).toUTCString()
    );
    const cacheControl = [];
    if (!isCacheableResponse(headers, variableHeaderNames)) ; else if (opts.swr) {
      if (opts.maxAge) {
        cacheControl.push(`s-maxage=${opts.maxAge}`);
      }
      if (opts.staleMaxAge) {
        cacheControl.push(`stale-while-revalidate=${opts.staleMaxAge}`);
      } else {
        cacheControl.push("stale-while-revalidate");
      }
    } else if (opts.maxAge) {
      cacheControl.push(`max-age=${opts.maxAge}`);
    }
    if (cacheControl.length > 0) {
      headers["cache-control"] = cacheControl.join(", ");
    }
    const cacheEntry = {
      code: event.node.res.statusCode,
      headers,
      body
    };
    responseOrigins.set(cacheEntry, incomingEvent);
    return cacheEntry;
  };
  const _cachedHandler = cachedFunction(
    // Anonymous wrapper keeps the default cache name (`fn.name` fallback) unchanged
    (event) => _resolveResponse(event),
    _opts
  );
  return defineEventHandler(async (event) => {
    if (event.method !== "GET" && event.method !== "HEAD" || event.node.req.headers.range !== void 0) {
      return handler(event);
    }
    if (opts.headersOnly) {
      if (handleCacheHeaders(event, { maxAge: opts.maxAge })) {
        return;
      }
      return handler(event);
    }
    let response = await _cachedHandler(
      event
    );
    let isCacheable = isCacheableResponse(
      response.headers,
      variableHeaderNames
    );
    if (!isCacheable && responseOrigins.get(response) !== event) {
      response = await _resolveResponse(event);
      isCacheable = isCacheableResponse(response.headers, variableHeaderNames);
    }
    if (event.node.res.headersSent || event.node.res.writableEnded) {
      return response.body;
    }
    const isOrigin = responseOrigins.get(response) === event;
    if (isCacheable && handleCacheHeaders(event, {
      modifiedTime: new Date(response.headers["last-modified"]),
      etag: response.headers.etag,
      maxAge: opts.maxAge
    })) {
      return;
    }
    event.node.res.statusCode = response.code;
    for (const name in response.headers) {
      const value = response.headers[name];
      if (name.toLowerCase() === "set-cookie") {
        if (isOrigin && value !== void 0) {
          event.node.res.appendHeader(
            name,
            splitCookiesString(value)
          );
        }
      } else {
        if (value !== void 0) {
          event.node.res.setHeader(name, value);
        }
      }
    }
    return response.body;
  });
}
const responseOrigins = /* @__PURE__ */ new WeakMap();
function getHeaderValue(headers, name) {
  const values = [];
  for (const key in headers) {
    if (key.toLowerCase() === name) {
      const value = headers[key];
      if (value !== void 0) {
        values.push(Array.isArray(value) ? value.join(", ") : String(value));
      }
    }
  }
  return values.length > 0 ? values.join(", ") : void 0;
}
const VARY_IGNORED_HEADERS = /* @__PURE__ */ new Set(["accept-encoding"]);
function isCacheableResponse(headers, variableHeaderNames) {
  if (getHeaderValue(headers, "set-cookie") !== void 0) {
    return false;
  }
  const cacheControl = getHeaderValue(headers, "cache-control");
  if (cacheControl && /(?:^|[\s,])(?:private|no-store|no-cache)(?:$|[\s,=])/i.test(cacheControl)) {
    return false;
  }
  const vary = getHeaderValue(headers, "vary");
  if (vary) {
    for (const _name of vary.split(",")) {
      const name = _name.trim().toLowerCase();
      if (!name || VARY_IGNORED_HEADERS.has(name)) {
        continue;
      }
      if (name === "*" || !variableHeaderNames.includes(name)) {
        return false;
      }
    }
  }
  return true;
}
function cloneWithProxy(obj, overrides) {
  return new Proxy(obj, {
    get(target, property, receiver) {
      if (property in overrides) {
        return overrides[property];
      }
      return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
      if (property in overrides) {
        overrides[property] = value;
        return true;
      }
      return Reflect.set(target, property, value, receiver);
    }
  });
}
const cachedEventHandler = defineCachedEventHandler;

const inlineAppConfig = {
  "nuxt": {}
};



const appConfig = defuFn(inlineAppConfig);

const envKeys = /* @__PURE__ */ new Map();
const MAX_ENV_KEYS = 5e3;
function toEnvKey(key) {
  let envKey = envKeys.get(key);
  if (envKey === void 0) {
    envKey = snakeCase(key).toUpperCase();
    if (envKeys.size < MAX_ENV_KEYS) {
      envKeys.set(key, envKey);
    }
  }
  return envKey;
}
function getEnv(key, opts) {
  const envKey = toEnvKey(key);
  return destr(
    process.env[opts.prefix + envKey] ?? process.env[opts.altPrefix + envKey]
  );
}
function _isObject(input) {
  return typeof input === "object" && !Array.isArray(input);
}
function applyEnv(obj, opts, parentKey = "") {
  for (const key in obj) {
    const subKey = parentKey ? `${parentKey}_${key}` : key;
    const envValue = getEnv(subKey, opts);
    if (_isObject(obj[key])) {
      if (_isObject(envValue)) {
        obj[key] = { ...obj[key], ...envValue };
        applyEnv(obj[key], opts, subKey);
      } else if (envValue === void 0) {
        applyEnv(obj[key], opts, subKey);
      } else {
        obj[key] = envValue ?? obj[key];
      }
    } else {
      obj[key] = envValue ?? obj[key];
    }
    if (opts.envExpansion && typeof obj[key] === "string") {
      obj[key] = _expandFromEnv(obj[key]);
    }
  }
  return obj;
}
const envExpandRx = /\{\{([^{}]*)\}\}/g;
function _expandFromEnv(value) {
  return value.replace(envExpandRx, (match, key) => {
    return process.env[key] || match;
  });
}

const _inlineRuntimeConfig = {
  "app": {
    "baseURL": "/",
    "buildId": "dev",
    "buildAssetsDir": "/_nuxt/",
    "cdnURL": ""
  },
  "nitro": {
    "envPrefix": "NUXT_",
    "routeRules": {
      "/__nuxt_error": {
        "cache": false
      },
      "/_nuxt/builds/meta/**": {
        "headers": {
          "cache-control": "public, max-age=31536000, immutable"
        }
      },
      "/_nuxt/builds/**": {
        "headers": {
          "cache-control": "public, max-age=1, immutable"
        }
      }
    }
  },
  "public": {
    "auth": {
      "loadStrategy": "server-first"
    }
  },
  "session": {
    "name": "nuxt-session",
    "password": "",
    "cookie": {
      "sameSite": "lax"
    }
  },
  "hash": {
    "scrypt": {}
  },
  "webauthn": {
    "register": {},
    "authenticate": {}
  },
  "oauth": {
    "gitea": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "baseURL": ""
    },
    "box": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "github": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "gitlab": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "baseURL": "https://gitlab.com"
    },
    "spotify": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "google": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "twitch": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "auth0": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "audience": "",
      "redirectURL": ""
    },
    "workos": {
      "clientId": "",
      "clientSecret": "",
      "connectionId": "",
      "screenHint": "",
      "redirectURL": ""
    },
    "microsoft": {
      "clientId": "",
      "clientSecret": "",
      "tenant": "",
      "scope": [],
      "authorizationURL": "",
      "tokenURL": "",
      "userURL": "",
      "redirectURL": ""
    },
    "azureb2c": {
      "clientId": "",
      "policy": "",
      "tenant": "",
      "scope": [],
      "authorizationURL": "",
      "tokenURL": "",
      "userURL": "",
      "redirectURL": ""
    },
    "discord": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "battledotnet": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "cloudflare": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "bluesky": {
      "clientMetadataFilename": "",
      "clientName": "",
      "clientUri": "",
      "logoUri": "",
      "policyUri": "",
      "tosUri": "",
      "scope": [
        "atproto"
      ],
      "grantTypes": [
        "authorization_code"
      ],
      "responseTypes": [
        "code"
      ],
      "applicationType": "web",
      "redirectUris": "",
      "dpopBoundAccessTokens": true,
      "tokenEndpointAuthMethod": "none"
    },
    "keycloak": {
      "clientId": "",
      "clientSecret": "",
      "serverUrl": "",
      "serverUrlInternal": "",
      "realm": "",
      "redirectURL": ""
    },
    "linear": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "linkedin": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "mastodon": {
      "instance": "",
      "clientName": "",
      "redirectURL": ""
    },
    "cognito": {
      "clientId": "",
      "clientSecret": "",
      "region": "",
      "userPoolId": "",
      "redirectURL": ""
    },
    "facebook": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "apiVersion": "v25.0"
    },
    "instagram": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "paypal": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "steam": {
      "apiKey": "",
      "redirectURL": ""
    },
    "x": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "xsuaa": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "redirectURL": ""
    },
    "vk": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "yandex": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "tiktok": {
      "clientKey": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "dropbox": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "polar": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "zitadel": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "redirectURL": ""
    },
    "authentik": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "redirectURL": ""
    },
    "seznam": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "strava": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "hubspot": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "line": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "wechat": {
      "appId": "",
      "appSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "atlassian": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "apple": {
      "teamId": "",
      "keyId": "",
      "privateKey": "",
      "redirectURL": "",
      "clientId": ""
    },
    "kick": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": ""
    },
    "livechat": {
      "clientId": "",
      "clientSecret": ""
    },
    "salesforce": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "baseURL": "",
      "userURL": "",
      "scope": ""
    },
    "slack": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": ""
    },
    "heroku": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": ""
    },
    "roblox": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": ""
    },
    "okta": {
      "clientId": "",
      "clientSecret": "",
      "domain": "",
      "audience": "",
      "scope": [],
      "redirectURL": ""
    },
    "ory": {
      "clientId": "",
      "clientSecret": "",
      "sdkURL": "",
      "redirectURL": "",
      "scope": [],
      "authorizationURL": "",
      "tokenURL": "",
      "userURL": ""
    },
    "shopifyCustomer": {
      "shopDomain": "",
      "clientId": "",
      "redirectURL": "",
      "scope": []
    },
    "oidc": {
      "clientId": "",
      "clientSecret": "",
      "openidConfig": "",
      "redirectURL": "",
      "scope": []
    },
    "osu": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "riotgames": {
      "clientId": "",
      "clientSecret": "",
      "redirectURL": "",
      "scope": []
    },
    "zendesk": {
      "clientId": "",
      "clientSecret": "",
      "subdomain": "",
      "redirectURL": "",
      "marketplaceName": "",
      "marketplaceOrgId": "",
      "marketplaceBotId": "",
      "marketplaceAppId": ""
    }
  }
};
const envOptions = {
  prefix: "NITRO_",
  altPrefix: _inlineRuntimeConfig.nitro.envPrefix ?? process.env.NITRO_ENV_PREFIX ?? "_",
  envExpansion: _inlineRuntimeConfig.nitro.envExpansion ?? process.env.NITRO_ENV_EXPANSION ?? false
};
const _sharedRuntimeConfig = _deepFreeze(
  applyEnv(klona(_inlineRuntimeConfig), envOptions)
);
function useRuntimeConfig(event) {
  if (!event) {
    return _sharedRuntimeConfig;
  }
  if (event.context.nitro.runtimeConfig) {
    return event.context.nitro.runtimeConfig;
  }
  const runtimeConfig = klona(_inlineRuntimeConfig);
  applyEnv(runtimeConfig, envOptions);
  event.context.nitro.runtimeConfig = runtimeConfig;
  return runtimeConfig;
}
_deepFreeze(klona(appConfig));
function _deepFreeze(object) {
  const propNames = Object.getOwnPropertyNames(object);
  for (const name of propNames) {
    const value = object[name];
    if (value && typeof value === "object") {
      _deepFreeze(value);
    }
  }
  return Object.freeze(object);
}
new Proxy(/* @__PURE__ */ Object.create(null), {
  get: (_, prop) => {
    console.warn(
      "Please use `useRuntimeConfig()` instead of accessing config directly."
    );
    const runtimeConfig = useRuntimeConfig();
    if (prop in runtimeConfig) {
      return runtimeConfig[prop];
    }
    return void 0;
  }
});

getContext("nitro-app", {
  asyncContext: false,
  AsyncLocalStorage: void 0
});

const MAX_DECODE_PASSES = 8;
const PERCENT_ESCAPE_RE = /%([\da-f]{2})/gi;
const HAS_PERCENT_ESCAPE_RE = /%[\da-f]{2}/i;
function canonicalizePath(pathname) {
  let path = pathname;
  for (let pass = 0; HAS_PERCENT_ESCAPE_RE.test(path); pass++) {
    if (pass >= MAX_DECODE_PASSES) {
      return void 0;
    }
    path = path.replace(
      PERCENT_ESCAPE_RE,
      (_, hex) => String.fromCharCode(Number.parseInt(hex, 16))
    );
  }
  const segments = [];
  for (const segment of path.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return "/" + segments.join("/");
}
function whatwgPathname(pathname) {
  try {
    return new URL(pathname, "http://_").pathname;
  } catch {
    return void 0;
  }
}
const READINGS = [
  (p) => canonicalizePath(p),
  (p) => {
    const whatwg = whatwgPathname(p);
    return whatwg === void 0 ? void 0 : canonicalizePath(whatwg);
  }
];
function getPathReadings(pathname) {
  return [.../* @__PURE__ */ new Set([pathname, ...READINGS.map((read) => read(pathname))])];
}
function isPathInScope(pathname, base) {
  if (!base || base === "/") {
    return true;
  }
  for (const read of READINGS) {
    const canonicalBase = read(base);
    const canonical = read(pathname);
    if (canonicalBase === void 0 || canonical === void 0) {
      return false;
    }
    if (canonicalBase === "/") {
      continue;
    }
    if (canonical !== canonicalBase && !canonical.startsWith(canonicalBase + "/")) {
      return false;
    }
  }
  return true;
}
function isTargetInScope(target, targetBase) {
  return isPathInScope(
    parseURL(target).pathname || "/",
    parseURL(targetBase).pathname || ""
  );
}
const LEADING_SEPARATORS_RE = (
  // eslint-disable-next-line no-control-regex
  /^(?:[\u0000-\u0020/\\]|%(?:2f|5c|[01][\da-f]|20))+/i
);
function normalizeRedirectPath(path) {
  return path.replace(LEADING_SEPARATORS_RE, "/");
}
function resolveRedirectTarget(path, to, stripBase) {
  if (!to.endsWith("/**")) {
    return path.includes("?") ? withQuery(to, getQuery(path)) : to;
  }
  let targetPath = path;
  if (stripBase) {
    if (!isPathInScope(path.split("?")[0], stripBase)) {
      return void 0;
    }
    targetPath = withoutBase(targetPath, stripBase);
  }
  targetPath = normalizeRedirectPath(targetPath);
  const targetBase = to.slice(0, -3);
  if (targetBase && targetBase !== "/" && !isPathInScope(joinURL("/_", targetPath.split("?")[0]), "/_")) {
    return void 0;
  }
  let target = joinURL(targetBase, targetPath);
  if (!targetBase || targetBase === "/") {
    target = normalizeRedirectPath(target);
    if (!target.startsWith("/")) {
      target = "/" + target;
    }
  }
  if (!isTargetInScope(target, targetBase)) {
    return void 0;
  }
  return target;
}

const config = useRuntimeConfig();
const _routeRulesMatcher = toRouteMatcher(
  createRouter({ routes: config.nitro.routeRules })
);
const _caseInsensitiveMatcher = toRouteMatcher(
  createRouter({
    routes: createCaseInsensitiveRoutes(config.nitro.routeRules)
  })
);
function createCaseInsensitiveRoutes(routeRules = {}) {
  const routes = {};
  for (const [key, rules] of Object.entries(routeRules)) {
    const route = routes[key.toLowerCase()] ||= {};
    for (const rule of ["cache", "isr"]) {
      if (rules[rule] !== void 0 && route[rule] !== false) {
        route[rule] = rules[rule];
      }
    }
  }
  return routes;
}
function createRouteRulesHandler(ctx) {
  return eventHandler((event) => {
    const routeRules = getRouteRules(event);
    if (routeRules.headers) {
      setHeaders(event, routeRules.headers);
      if (Object.keys(routeRules.headers).some(
        (name) => name.toLowerCase() === "cache-control"
      )) {
        event.context._nitro.routeRulesCacheControl = getResponseHeader(
          event,
          "cache-control"
        );
      }
    }
    if (routeRules.redirect) {
      const target = resolveRedirectTarget(
        event.path,
        routeRules.redirect.to,
        routeRules.redirect._redirectStripBase
      );
      if (target === void 0) {
        throw createError({ statusCode: 400 });
      }
      return sendRedirect(event, target, routeRules.redirect.statusCode);
    }
    if (routeRules.proxy) {
      const target = resolveRuleTarget(
        event,
        routeRules.proxy.to,
        routeRules.proxy._proxyStripBase
      );
      return proxyRequest(event, target, {
        fetch: ctx.localFetch,
        ...routeRules.proxy
      });
    }
  });
}
function resolveRuleTarget(event, to, stripBase) {
  if (!to.endsWith("/**")) {
    if (event.path.includes("?")) {
      return withQuery(to, getQuery(event.path));
    }
    return to;
  }
  const targetBase = to.slice(0, -3);
  let targetPath = event.path;
  if (stripBase) {
    if (!isPathInScope(event.path.split("?")[0], stripBase)) {
      throw createError({ statusCode: 400 });
    }
    targetPath = withoutBase(targetPath, stripBase);
  } else if (targetPath.startsWith("//")) {
    targetPath = targetPath.replace(/^\/+/, "/");
  }
  const target = joinURL(targetBase, targetPath);
  if (!isTargetInScope(target, targetBase)) {
    throw createError({ statusCode: 400 });
  }
  return target;
}
function getRouteRulesPath(event) {
  event.context._nitro = event.context._nitro || {};
  if (event.context._nitro.routeRulesPath === void 0) {
    event.context._nitro.routeRulesPath = withoutBase(
      event.path.split("?")[0],
      useRuntimeConfig().app.baseURL
    );
  }
  return event.context._nitro.routeRulesPath;
}
function getRouteRules(event) {
  event.context._nitro = event.context._nitro || {};
  if (!event.context._nitro.routeRules) {
    event.context._nitro.routeRules = getRouteRulesForPath(
      getRouteRulesPath(event)
    );
  }
  return event.context._nitro.routeRules;
}
function getRouteCacheRule(event) {
  const cache = getRouteRules(event).cache;
  if (!cache || isRouteRuleDisabled(getRouteRulesPath(event), "cache")) {
    return void 0;
  }
  return cache;
}
function isRouteRuleDisabled(path, rule) {
  for (const reading of getPathReadings(path)) {
    if (reading === void 0 || getRouteRulesForPath(reading)[rule] === false || _getCaseInsensitiveRules(reading)[rule] === false) {
      return true;
    }
  }
  return false;
}
function _getCaseInsensitiveRules(path) {
  return defu(
    {},
    ..._caseInsensitiveMatcher.matchAll(path.toLowerCase()).reverse()
  );
}
function getRouteRulesForPath(path) {
  return defu({}, ..._routeRulesMatcher.matchAll(path).reverse());
}

function _captureError(error, type) {
  console.error(`[${type}]`, error);
  useNitroApp().captureError(error, { tags: [type] });
}
function trapUnhandledNodeErrors() {
  process.on(
    "unhandledRejection",
    (error) => _captureError(error, "unhandledRejection")
  );
  process.on(
    "uncaughtException",
    (error) => _captureError(error, "uncaughtException")
  );
}
function joinHeaders(value) {
  return Array.isArray(value) ? value.join(", ") : String(value);
}
function normalizeFetchResponse(response) {
  if (!response.headers.has("set-cookie")) {
    return response;
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: normalizeCookieHeaders(response.headers)
  });
}
function normalizeCookieHeader(header = "") {
  return splitCookiesString(joinHeaders(header));
}
function normalizeCookieHeaders(headers) {
  const outgoingHeaders = new Headers();
  for (const [name, header] of headers) {
    if (name === "set-cookie") {
      for (const cookie of normalizeCookieHeader(header)) {
        outgoingHeaders.append("set-cookie", cookie);
      }
    } else {
      outgoingHeaders.set(name, joinHeaders(header));
    }
  }
  return outgoingHeaders;
}

function isJsonRequest(event) {
	
	if (hasReqHeader(event, "accept", "text/html")) {
		return false;
	}
	return hasReqHeader(event, "accept", "application/json") || hasReqHeader(event, "user-agent", "curl/") || hasReqHeader(event, "user-agent", "httpie/") || hasReqHeader(event, "sec-fetch-mode", "cors") || event.path.startsWith("/api/") || event.path.endsWith(".json");
}
function hasReqHeader(event, name, includes) {
	const value = getRequestHeader(event, name);
	return !!(value && typeof value === "string" && value.toLowerCase().includes(includes));
}

const iframeStorageBridge = (nonce) => `
(function () {
  const NONCE = ${JSON.stringify(nonce)};
  const memoryStore = Object.create(null);

  const post = (type, payload) => {
    window.parent.postMessage({ type, nonce: NONCE, ...payload }, '*');
  };

  const isValid = (data) => data && data.nonce === NONCE;

  const mockStorage = {
    getItem(key) {
      return Object.hasOwn(memoryStore, key)
        ? memoryStore[key]
        : null;
    },
    setItem(key, value) {
      const v = String(value);
      memoryStore[key] = v;
      post('storage-set', { key, value: v });
    },
    removeItem(key) {
      delete memoryStore[key];
      post('storage-remove', { key });
    },
    clear() {
      for (const key of Object.keys(memoryStore))
        delete memoryStore[key];
      post('storage-clear', {});
    },
    key(index) {
      const keys = Object.keys(memoryStore);
      return keys[index] ?? null;
    },
    get length() {
      return Object.keys(memoryStore).length;
    }
  };

  const defineLocalStorage = () => {
    try {
      Object.defineProperty(window, 'localStorage', {
        value: mockStorage,
        writable: false,
        configurable: true
      });
    } catch {
      window.localStorage = mockStorage;
    }
  };

  defineLocalStorage();

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!isValid(data) || data.type !== 'storage-sync-data') return;

    const incoming = data.data || {};
    for (const key of Object.keys(incoming))
      memoryStore[key] = incoming[key];

    if (typeof window.initTheme === 'function')
      window.initTheme();
    window.dispatchEvent(new Event('storage-ready'));
  });

  // Clipboard API is unavailable in data: URL iframe, so we use postMessage
  document.addEventListener('DOMContentLoaded', function() {
    window.copyErrorMessage = function(button) {
      post('clipboard-copy', { text: button.dataset.errorText });
      button.classList.add('copied');
      setTimeout(function() { button.classList.remove('copied'); }, 2000);
    };
  });

  post('storage-sync-request', {});
})();
`;
const parentStorageBridge = (nonce) => `
(function () {
  const host = document.querySelector('nuxt-error-overlay');
  if (!host) return;

  const NONCE = ${JSON.stringify(nonce)};
  const isValid = (data) => data && data.nonce === NONCE;

  // Handle clipboard copy from iframe
  window.addEventListener('message', function(e) {
    if (isValid(e.data) && e.data.type === 'clipboard-copy') {
      navigator.clipboard.writeText(e.data.text).catch(function() {});
    }
  });

  const collectLocalStorage = () => {
    const all = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k != null) all[k] = localStorage.getItem(k);
    }
    return all;
  };

  const attachWhenReady = () => {
    const root = host.shadowRoot;
    if (!root)
      return false;
    const iframe = root.getElementById('frame');
    if (!iframe || !iframe.contentWindow)
      return false;

    const handlers = {
      'storage-set': (d) => localStorage.setItem(d.key, d.value),
      'storage-remove': (d) => localStorage.removeItem(d.key),
      'storage-clear': () => localStorage.clear(),
      'storage-sync-request': () => {
        iframe.contentWindow.postMessage({
          type: 'storage-sync-data',
          data: collectLocalStorage(),
          nonce: NONCE
        }, '*');
      }
    };

    window.addEventListener('message', (event) => {
      const data = event.data;
      if (!isValid(data)) return;
      const fn = handlers[data.type];
      if (fn) fn(data);
    });

    return true;
  };

  if (attachWhenReady())
    return;

  const obs = new MutationObserver(() => {
    if (attachWhenReady())
      obs.disconnect();
  });

  obs.observe(host, { childList: true, subtree: true });
})();
`;
const errorCSS = `
:host {
  --preview-width: 240px;
  --preview-height: 180px;
  --base-width: 1200px;
  --base-height: 900px;
  --z-base: 999999998;
  --error-pip-left: auto;
  --error-pip-top: auto;
  --error-pip-right: 5px;
  --error-pip-bottom: 5px;
  --error-pip-origin: bottom right;
  --app-preview-left: auto;
  --app-preview-top: auto;
  --app-preview-right: 5px;
  --app-preview-bottom: 5px;
  all: initial;
  display: contents;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
#frame {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  border: none;
  z-index: var(--z-base);
}
#frame[inert] {
  left: var(--error-pip-left);
  top: var(--error-pip-top);
  right: var(--error-pip-right);
  bottom: var(--error-pip-bottom);
  width: var(--base-width);
  height: var(--base-height);
  transform: scale(calc(240 / 1200));
  transform-origin: var(--error-pip-origin);
  overflow: hidden;
  border-radius: calc(1200 * 8px / 240);
}
#preview {
  position: fixed;
  left: var(--app-preview-left);
  top: var(--app-preview-top);
  right: var(--app-preview-right);
  bottom: var(--app-preview-bottom);
  width: var(--preview-width);
  height: var(--preview-height);
  overflow: hidden;
  border-radius: 6px;
  pointer-events: none;
  z-index: var(--z-base);
  background: white;
  display: none;
}
#preview iframe {
  transform-origin: var(--error-pip-origin);
}
#frame:not([inert]) + #preview {
  display: block;
}
#toggle {
  position: fixed;
  left: var(--app-preview-left);
  top: var(--app-preview-top);
  right: calc(var(--app-preview-right) - 3px);
  bottom: calc(var(--app-preview-bottom) - 3px);
  width: var(--preview-width);
  height: var(--preview-height);
  background: none;
  border: 3px solid #00DC82;
  border-radius: 8px;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.2s, box-shadow 0.2s;
  z-index: calc(var(--z-base) + 1);
  display: flex;
  align-items: center;
  justify-content: center;
}
#toggle:hover,
#toggle:focus {
  opacity: 1;
  box-shadow: 0 0 20px rgba(0, 220, 130, 0.6);
}
#toggle:focus-visible {
  outline: 3px solid #00DC82;
  outline-offset: 0;
  box-shadow: 0 0 24px rgba(0, 220, 130, 0.8);
}
#frame[inert] ~ #toggle {
  left: var(--error-pip-left);
  top: var(--error-pip-top);
  right: calc(var(--error-pip-right) - 3px);
  bottom: calc(var(--error-pip-bottom) - 3px);
  cursor: grab;
}
:host(.dragging) #frame[inert] ~ #toggle {
  cursor: grabbing;
}
#frame:not([inert]) ~ #toggle,
#frame:not([inert]) + #preview {
  cursor: grab;
}
:host(.dragging-preview) #frame:not([inert]) ~ #toggle,
:host(.dragging-preview) #frame:not([inert]) + #preview {
  cursor: grabbing;
}

#pip-close {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.75);
  color: #fff;
  font-size: 16px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  pointer-events: auto;
}
#pip-close:focus-visible {
  outline: 2px solid #00DC82;
  outline-offset: 2px;
}

#pip-restore {
  position: fixed;
  right: 16px;
  bottom: 16px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 2px solid #00DC82;
  background: #111;
  color: #fff;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  z-index: calc(var(--z-base) + 2);
  cursor: grab;
}
#pip-restore:focus-visible {
  outline: 2px solid #00DC82;
  outline-offset: 2px;
}
:host(.dragging-restore) #pip-restore {
  cursor: grabbing;
}

#frame[hidden],
#toggle[hidden],
#preview[hidden],
#pip-restore[hidden],
#pip-close[hidden] {
  display: none !important;
}

@media (prefers-reduced-motion: reduce) {
  #toggle {
    transition: none;
  }
}
`;
function webComponentScript(base64HTML, startMinimized) {
	return `
(function () {
  try {
    // =========================
    // Host + Shadow
    // =========================
    const host = document.querySelector('nuxt-error-overlay');
    if (!host)
      return;
    const shadow = host.attachShadow({ mode: 'open' });

    // =========================
    // DOM helpers
    // =========================
    const el = (tag) => document.createElement(tag);
    const on = (node, type, fn, opts) => node.addEventListener(type, fn, opts);
    const hide = (node, v) => node.toggleAttribute('hidden', !!v);
    const setVar = (name, value) => host.style.setProperty(name, value);
    const unsetVar = (name) => host.style.removeProperty(name);

    // =========================
    // Create DOM
    // =========================
    const style = el('style');
    style.textContent = ${JSON.stringify(errorCSS)};

    const iframe = el('iframe');
    iframe.id = 'frame';
    iframe.src = 'data:text/html;base64,${base64HTML}';
    iframe.title = 'Detailed error stack trace';
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-top-navigation-by-user-activation');

    const preview = el('div');
    preview.id = 'preview';

    const toggle = el('div');
    toggle.id = 'toggle';
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('role', 'button');
    toggle.setAttribute('tabindex', '0');
    toggle.innerHTML = '<span class="sr-only">Toggle detailed error view</span>';

    const liveRegion = el('div');
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.className = 'sr-only';

    const pipCloseButton = el('button');
    pipCloseButton.id = 'pip-close';
    pipCloseButton.setAttribute('type', 'button');
    pipCloseButton.setAttribute('aria-label', 'Hide error preview overlay');
    pipCloseButton.innerHTML = '&times;';
    pipCloseButton.hidden = true;
    toggle.appendChild(pipCloseButton);

    const pipRestoreButton = el('button');
    pipRestoreButton.id = 'pip-restore';
    pipRestoreButton.setAttribute('type', 'button');
    pipRestoreButton.setAttribute('aria-label', 'Show error overlay');
    pipRestoreButton.innerHTML = '<span aria-hidden="true">⟲</span><span>Show error overlay</span>';
    pipRestoreButton.hidden = true;

    // Order matters: #frame + #preview adjacency
    shadow.appendChild(style);
    shadow.appendChild(liveRegion);
    shadow.appendChild(iframe);
    shadow.appendChild(preview);
    shadow.appendChild(toggle);
    shadow.appendChild(pipRestoreButton);

    // =========================
    // Constants / keys
    // =========================
    const POS_KEYS = {
      position: 'nuxt-error-overlay:position',
      hiddenPretty: 'nuxt-error-overlay:error-pip:hidden',
      hiddenPreview: 'nuxt-error-overlay:app-preview:hidden'
    };

    const CSS_VARS = {
      pip: {
        left: '--error-pip-left',
        top: '--error-pip-top',
        right: '--error-pip-right',
        bottom: '--error-pip-bottom'
      },
      preview: {
        left: '--app-preview-left',
        top: '--app-preview-top',
        right: '--app-preview-right',
        bottom: '--app-preview-bottom'
      }
    };

    const MIN_GAP = 5;
    const DRAG_THRESHOLD = 2;

    // =========================
    // Local storage safe access + state
    // =========================
    let storageReady = true;
    let isPrettyHidden = false;
    let isPreviewHidden = false;

    const safeGet = (k) => {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    };

    const safeSet = (k, v) => {
      if (!storageReady) 
        return;
      try {
        localStorage.setItem(k, v);
      } catch {}
    };

    // =========================
    // Sizing helpers
    // =========================
    const vvSize = () => {
      const v = window.visualViewport;
      return v ? { w: v.width, h: v.height } : { w: window.innerWidth, h: window.innerHeight };
    };

    const previewSize = () => {
      const styles = getComputedStyle(host);
      const w = parseFloat(styles.getPropertyValue('--preview-width')) || 240;
      const h = parseFloat(styles.getPropertyValue('--preview-height')) || 180;
      return { w, h };
    };

    const sizeForTarget = (target) => {
      if (!target)
        return previewSize();
      const rect = target.getBoundingClientRect();
      if (rect.width && rect.height)
        return { w: rect.width, h: rect.height };
      return previewSize();
    };

    // =========================
    // Dock model + offset/alignment calculations
    // =========================
    const dock = { edge: null, offset: null, align: null, gap: null };

    const maxOffsetFor = (edge, size) => {
      const vv = vvSize();
      if (edge === 'left' || edge === 'right')
        return Math.max(MIN_GAP, vv.h - size.h - MIN_GAP);
      return Math.max(MIN_GAP, vv.w - size.w - MIN_GAP);
    };

    const clampOffset = (edge, value, size) => {
      const max = maxOffsetFor(edge, size);
      return Math.min(Math.max(value, MIN_GAP), max);
    };

    const updateDockAlignment = (size) => {
      if (!dock.edge || dock.offset == null)
        return;
      const max = maxOffsetFor(dock.edge, size);
      if (dock.offset <= max / 2) {
        dock.align = 'start';
        dock.gap = dock.offset;
      } else {
        dock.align = 'end';
        dock.gap = Math.max(0, max - dock.offset);
      }
    };

    const appliedOffsetFor = (size) => {
      if (!dock.edge || dock.offset == null)
        return null;
      const max = maxOffsetFor(dock.edge, size);

      if (dock.align === 'end' && typeof dock.gap === 'number') {
        return clampOffset(dock.edge, max - dock.gap, size);
      }
      if (dock.align === 'start' && typeof dock.gap === 'number') {
        return clampOffset(dock.edge, dock.gap, size);
      }
      return clampOffset(dock.edge, dock.offset, size);
    };

    const nearestEdgeAt = (x, y) => {
      const { w, h } = vvSize();
      const d = { left: x, right: w - x, top: y, bottom: h - y };
      return Object.keys(d).reduce((a, b) => (d[a] < d[b] ? a : b));
    };

    const cornerDefaultDock = () => {
      const vv = vvSize();
      const size = previewSize();
      const offset = Math.max(MIN_GAP, vv.w - size.w - MIN_GAP);
      return { edge: 'bottom', offset };
    };

    const currentTransformOrigin = () => {
      if (!dock.edge) return null;
      if (dock.edge === 'left' || dock.edge === 'top')
        return 'top left';
      if (dock.edge === 'right')
        return 'top right';
      return 'bottom left';
    };

    // =========================
    // Persist / load dock
    // =========================
    const loadDock = () => {
      const raw = safeGet(POS_KEYS.position);
      if (!raw)
        return;
      try {
        const parsed = JSON.parse(raw);
        const { edge, offset, align, gap } = parsed || {};
        if (!['left', 'right', 'top', 'bottom'].includes(edge))
          return;
        if (typeof offset !== 'number')
          return;

        dock.edge = edge;
        dock.offset = clampOffset(edge, offset, previewSize());
        dock.align = align === 'start' || align === 'end' ? align : null;
        dock.gap = typeof gap === 'number' ? gap : null;

        if (!dock.align || dock.gap == null)
          updateDockAlignment(previewSize());
      } catch {}
    };

    const persistDock = () => {
      if (!dock.edge || dock.offset == null)
        return; 
      safeSet(POS_KEYS.position, JSON.stringify({
        edge: dock.edge,
        offset: dock.offset,
        align: dock.align,
        gap: dock.gap
      }));
    };

    // =========================
    // Apply dock
    // =========================
    const dockToVars = (vars) => ({
      set: (side, v) => host.style.setProperty(vars[side], v),
      clear: (side) => host.style.removeProperty(vars[side])
    });

    const dockToEl = (node) => ({
      set: (side, v) => { node.style[side] = v; },
      clear: (side) => { node.style[side] = ''; }
    });

    const applyDock = (target, size, opts) => {
      if (!dock.edge || dock.offset == null) {
        target.clear('left');
        target.clear('top');
        target.clear('right');
        target.clear('bottom');
        return;
      }

      target.set('left', 'auto');
      target.set('top', 'auto');
      target.set('right', 'auto');
      target.set('bottom', 'auto');

      const applied = appliedOffsetFor(size);

      if (dock.edge === 'left') {
        target.set('left', MIN_GAP + 'px');
        target.set('top', applied + 'px');
      } else if (dock.edge === 'right') {
        target.set('right', MIN_GAP + 'px');
        target.set('top', applied + 'px');
      } else if (dock.edge === 'top') {
        target.set('top', MIN_GAP + 'px');
        target.set('left', applied + 'px');
      } else {
        target.set('bottom', MIN_GAP + 'px');
        target.set('left', applied + 'px');
      }

      if (!opts || opts.persist !== false)
        persistDock();
    };

    const applyDockAll = (opts) => {
      applyDock(dockToVars(CSS_VARS.pip), previewSize(), opts);
      applyDock(dockToVars(CSS_VARS.preview), previewSize(), opts);
      applyDock(dockToEl(pipRestoreButton), sizeForTarget(pipRestoreButton), opts);
    };

    const repaintToDock = () => {
      if (!dock.edge || dock.offset == null)
        return;
      const origin = currentTransformOrigin();
      if (origin)
        setVar('--error-pip-origin', origin);
      else 
        unsetVar('--error-pip-origin');
      applyDockAll({ persist: false });
    };

    // =========================
    // Hidden state + UI
    // =========================
    const loadHidden = () => {
      const rawPretty = safeGet(POS_KEYS.hiddenPretty);
      if (rawPretty != null)
        isPrettyHidden = rawPretty === '1' || rawPretty === 'true';
      const rawPreview = safeGet(POS_KEYS.hiddenPreview);
      if (rawPreview != null)
        isPreviewHidden = rawPreview === '1' || rawPreview === 'true';
    };

    const setPrettyHidden = (v) => {
      isPrettyHidden = !!v;
      safeSet(POS_KEYS.hiddenPretty, isPrettyHidden ? '1' : '0');
      updateUI();
    };

    const setPreviewHidden = (v) => {
      isPreviewHidden = !!v;
      safeSet(POS_KEYS.hiddenPreview, isPreviewHidden ? '1' : '0');
      updateUI();
    };

    const isMinimized = () => iframe.hasAttribute('inert');

    const setMinimized = (v) => {
      if (v) {
        iframe.setAttribute('inert', '');
        toggle.setAttribute('aria-expanded', 'false');
      } else {
        iframe.removeAttribute('inert');
        toggle.setAttribute('aria-expanded', 'true');
      }
    };

    const setRestoreLabel = (kind) => {
      if (kind === 'pretty') {
        pipRestoreButton.innerHTML = '<span aria-hidden="true">⟲</span><span>Show error overlay</span>';
        pipRestoreButton.setAttribute('aria-label', 'Show error overlay');
      } else {
        pipRestoreButton.innerHTML = '<span aria-hidden="true">⟲</span><span>Show error page</span>';
        pipRestoreButton.setAttribute('aria-label', 'Show error page');
      }
    };

    const updateUI = () => {
      const minimized = isMinimized();
      const showPiP = minimized && !isPrettyHidden;
      const showPreview = !minimized && !isPreviewHidden;
      const pipHiddenByUser = minimized && isPrettyHidden;
      const previewHiddenByUser = !minimized && isPreviewHidden;
      const showToggle = minimized ? showPiP : showPreview;
      const showRestore = pipHiddenByUser || previewHiddenByUser;

      hide(iframe, pipHiddenByUser);
      hide(preview, !showPreview);
      hide(toggle, !showToggle);
      hide(pipCloseButton, !showToggle);
      hide(pipRestoreButton, !showRestore);

      pipCloseButton.setAttribute('aria-label', minimized ? 'Hide error overlay' : 'Hide error page preview');

      if (pipHiddenByUser)
        setRestoreLabel('pretty');
      else if (previewHiddenByUser)
        setRestoreLabel('preview');

      host.classList.toggle('pip-hidden', isPrettyHidden);
      host.classList.toggle('preview-hidden', isPreviewHidden);
    };

    // =========================
    // Preview snapshot
    // =========================
    const updatePreview = () => {
      try {
        let previewIframe = preview.querySelector('iframe');
        if (!previewIframe) {
          previewIframe = el('iframe');
          previewIframe.style.cssText = 'width: 1200px; height: 900px; transform: scale(0.2); transform-origin: top left; border: none;';
          previewIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
          preview.appendChild(previewIframe);
        }

        const doctype = document.doctype ? '<!DOCTYPE ' + document.doctype.name + '>' : '';
        const cleanedHTML = document.documentElement.outerHTML
          .replace(/<nuxt-error-overlay[^>]*>.*?<\\/nuxt-error-overlay>/gs, '')
          .replace(/<script[^>]*>.*?<\\/script>/gs, '');

        const iframeDoc = previewIframe.contentDocument || previewIframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(doctype + cleanedHTML);
        iframeDoc.close();
      } catch (err) {
        console.error('Failed to update preview:', err);
      }
    };

    // =========================
    // View toggling
    // =========================
    const toggleView = () => {
      if (isMinimized()) {
        updatePreview();
        setMinimized(false);
        liveRegion.textContent = 'Showing detailed error view';
        setTimeout(() => { 
          try { 
            iframe.contentWindow.focus();
          } catch {}
        }, 100);
      } else {
        setMinimized(true);
        liveRegion.textContent = 'Showing error page';
        repaintToDock();
        void iframe.offsetWidth;
      }
      updateUI();
    };

    // =========================
    // Dragging (unified, rAF throttled)
    // =========================
    let drag = null;
    let rafId = null;
    let suppressToggleClick = false;
    let suppressRestoreClick = false;

    const beginDrag = (e) => {
      if (drag) 
        return;

      if (!dock.edge || dock.offset == null) {
        const def = cornerDefaultDock();
        dock.edge = def.edge;
        dock.offset = def.offset;
        updateDockAlignment(previewSize());
      }

      const isRestoreTarget = e.currentTarget === pipRestoreButton;

      drag = {
        kind: isRestoreTarget ? 'restore' : (isMinimized() ? 'pip' : 'preview'),
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        moved: false,
        target: e.currentTarget
      };

      drag.target.setPointerCapture(e.pointerId);

      if (drag.kind === 'restore')
        host.classList.add('dragging-restore');
      else 
        host.classList.add(drag.kind === 'pip' ? 'dragging' : 'dragging-preview');

      e.preventDefault();
    };

    const moveDrag = (e) => {
      if (!drag || drag.pointerId !== e.pointerId)
        return;

      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      
      const dx = drag.lastX - drag.startX;
      const dy = drag.lastY - drag.startY;

      if (!drag.moved && (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD)) {
        drag.moved = true;
      }

      if (!drag.moved)
        return;
      if (rafId)
        return;

      rafId = requestAnimationFrame(() => {
        rafId = null;

        const edge = nearestEdgeAt(drag.lastX, drag.lastY);
        const size = sizeForTarget(drag.target);

        let offset;
        if (edge === 'left' || edge === 'right') {
          const top = drag.lastY - (size.h / 2);
          offset = clampOffset(edge, Math.round(top), size);
        } else {
          const left = drag.lastX - (size.w / 2);
          offset = clampOffset(edge, Math.round(left), size);
        }

        dock.edge = edge;
        dock.offset = offset;
        updateDockAlignment(size);

        const origin = currentTransformOrigin();
        setVar('--error-pip-origin', origin || 'bottom right');

        applyDockAll({ persist: false });
      });
    };

    const endDrag = (e) => {
      if (!drag || drag.pointerId !== e.pointerId)
        return;

      const endedKind = drag.kind;
      drag.target.releasePointerCapture(e.pointerId);

      if (endedKind === 'restore')
        host.classList.remove('dragging-restore');
      else 
        host.classList.remove(endedKind === 'pip' ? 'dragging' : 'dragging-preview');

      const didMove = drag.moved;
      drag = null;

      if (didMove) {
        persistDock();
        if (endedKind === 'restore')
          suppressRestoreClick = true;
        else 
          suppressToggleClick = true;
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const bindDragTarget = (node) => {
      on(node, 'pointerdown', beginDrag);
      on(node, 'pointermove', moveDrag);
      on(node, 'pointerup', endDrag);
      on(node, 'pointercancel', endDrag);
    };

    bindDragTarget(toggle);
    bindDragTarget(pipRestoreButton);

    // =========================
    // Events (toggle / close / restore)
    // =========================
    on(toggle, 'click', (e) => {
      if (suppressToggleClick) {
        e.preventDefault();
        suppressToggleClick = false;
        return;
      }
      toggleView();
    });

    on(toggle, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleView();
      }
    });

    on(pipCloseButton, 'click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isMinimized())
        setPrettyHidden(true);
      else
        setPreviewHidden(true);
    });

    on(pipCloseButton, 'pointerdown', (e) => {
      e.stopPropagation();
    });

    on(pipRestoreButton, 'click', (e) => {
      if (suppressRestoreClick) {
        e.preventDefault();
        suppressRestoreClick = false;
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      if (isMinimized()) 
        setPrettyHidden(false);
      else 
        setPreviewHidden(false);
    });

    // =========================
    // Lifecycle: load / sync / repaint
    // =========================
    const loadState = () => {
      loadDock();
      loadHidden();

      if (isPrettyHidden && !isMinimized())
        setMinimized(true);

      updateUI();
      repaintToDock();
    };

    loadState();

    on(window, 'storage-ready', () => {
      storageReady = true;
      loadState();
    });

    const onViewportChange = () => repaintToDock();

    on(window, 'resize', onViewportChange);

    if (window.visualViewport) {
      on(window.visualViewport, 'resize', onViewportChange);
      on(window.visualViewport, 'scroll', onViewportChange);
    }

    // initial preview
    setTimeout(updatePreview, 100);

    // initial minimized option
    if (${startMinimized}) {
      setMinimized(true);
      repaintToDock();
      void iframe.offsetWidth;
      updateUI();
    }
  } catch (err) {
    console.error('Failed to initialize Nuxt error overlay:', err);
  }
})();
`;
}
function generateErrorOverlayHTML(html, options) {
	const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
	const errorPage = html.replace("<head>", `<head><script>${iframeStorageBridge(nonce)}<\/script>`);
	const base64HTML = Buffer.from(errorPage, "utf8").toString("base64");
	return `
    <script>${parentStorageBridge(nonce)}<\/script>
    <nuxt-error-overlay></nuxt-error-overlay>
    <script>${webComponentScript(base64HTML, options?.startMinimized ?? false)}<\/script>
  `;
}

const errorHandler$0 = (async function errorhandler(error, event, { defaultHandler }) {
	if (event.handled || isJsonRequest(event)) {
		
		return;
	}
	
	const defaultRes = await defaultHandler(error, event, { json: true });
	
	const status = error.status || error.statusCode || 500;
	if (status === 404 && defaultRes.status === 302) {
		setResponseHeaders(event, defaultRes.headers);
		setResponseStatus(event, defaultRes.status, defaultRes.statusText);
		return send(event, JSON.stringify(defaultRes.body, null, 2));
	}
	if (typeof defaultRes.body !== "string" && Array.isArray(defaultRes.body.stack)) {
		
		defaultRes.body.stack = defaultRes.body.stack.join("\n");
	}
	const errorObject = defaultRes.body;
	
	const url = new URL(errorObject.url);
	errorObject.url = withoutBase(url.pathname, useRuntimeConfig(event).app.baseURL) + url.search + url.hash;
	
	errorObject.message = error.unhandled ? errorObject.message || "Server Error" : error.message || errorObject.message || "Server Error";
	
	errorObject.data ||= error.data;
	errorObject.statusText ||= error.statusText || error.statusMessage;
	delete defaultRes.headers["content-type"];
	delete defaultRes.headers["content-security-policy"];
	setResponseHeaders(event, defaultRes.headers);
	
	const reqHeaders = getRequestHeaders(event);
	
	const isRenderingError = event.path.startsWith("/__nuxt_error") || !!reqHeaders["x-nuxt-error"] || !!event.context.nuxt?.["~rendering-error"];
	if (!isRenderingError) {
		event.context.nuxt ||= {};
		event.context.nuxt["~rendering-error"] = true;
	}
	
	const res = isRenderingError ? null : await useNitroApp().localFetch(withQuery(joinURL(useRuntimeConfig(event).app.baseURL, "/__nuxt_error"), errorObject), {
		headers: {
			...reqHeaders,
			"x-nuxt-error": "true"
		},
		redirect: "manual"
	}).catch(() => null);
	if (event.handled) {
		return;
	}
	
	if (!res) {
		const { template } = await Promise.resolve().then(function () { return error500; });
		{
			
			errorObject.description = errorObject.message;
		}
		setResponseHeader(event, "Content-Type", "text/html;charset=UTF-8");
		return send(event, template(errorObject));
	}
	const html = await res.text();
	for (const [header, value] of res.headers.entries()) {
		if (header === "set-cookie") {
			appendResponseHeader(event, header, value);
			continue;
		}
		setResponseHeader(event, header, value);
	}
	setResponseStatus(event, res.status && res.status !== 200 ? res.status : defaultRes.status, res.statusText || defaultRes.statusText);
	if (!globalThis._importMeta_.test && typeof html === "string") {
		const prettyResponse = await defaultHandler(error, event, { json: false });
		if (typeof prettyResponse.body === "string") {
			return send(event, html.replace("</body>", `${generateErrorOverlayHTML(prettyResponse.body, { startMinimized: 300 <= status && status < 500 })}</body>`));
		}
	}
	return send(event, html);
});

function defineNitroErrorHandler(handler) {
  return handler;
}
function shouldDisableErrorCache(event, statusCode) {
  if (statusCode === 404) {
    return true;
  }
  const cacheControl = getResponseHeader(event, "cache-control");
  return !cacheControl || cacheControl === event.context._nitro?.routeRulesCacheControl;
}

const errorHandler$1 = defineNitroErrorHandler(
  async function defaultNitroErrorHandler(error, event) {
    const res = await defaultHandler(error, event);
    if (!event.node?.res.headersSent) {
      setResponseHeaders(event, res.headers);
    }
    setResponseStatus(event, res.status, res.statusText);
    return send(
      event,
      typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2)
    );
  }
);
async function defaultHandler(error, event, opts) {
  const isSensitive = error.unhandled || error.fatal;
  const statusCode = error.statusCode || 500;
  const statusMessage = error.statusMessage || "Server Error";
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  if (statusCode === 404) {
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      const redirectTo = `${baseURL}${url.pathname.slice(1)}${url.search}`;
      return {
        status: 302,
        statusText: "Found",
        headers: { location: redirectTo },
        body: `Redirecting...`
      };
    }
  }
  await loadStackTrace(error).catch(consola.error);
  const youch = new Youch();
  if (isSensitive && !opts?.silent) {
    const tags = [error.unhandled && "[unhandled]", error.fatal && "[fatal]"].filter(Boolean).join(" ");
    const ansiError = await (await youch.toANSI(error)).replaceAll(process.cwd(), ".");
    consola.error(
      `[request error] ${tags} [${event.method}] ${url}

`,
      ansiError
    );
  }
  const useJSON = opts?.json ?? !getRequestHeader(event, "accept")?.includes("text/html");
  const headers = {
    "content-type": useJSON ? "application/json" : "text/html",
    // Prevent browser from guessing the MIME types of resources.
    "x-content-type-options": "nosniff",
    // Prevent error page from being embedded in an iframe
    "x-frame-options": "DENY",
    // Prevent browsers from sending the Referer header
    "referrer-policy": "no-referrer",
    // Disable the execution of any js
    "content-security-policy": "script-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self';"
  };
  if (shouldDisableErrorCache(event, statusCode)) {
    headers["cache-control"] = "no-cache";
  }
  const body = useJSON ? {
    error: true,
    url,
    statusCode,
    statusMessage,
    message: error.message,
    data: error.data,
    stack: error.stack?.split("\n").map((line) => line.trim())
  } : await youch.toHTML(error, {
    request: {
      url: url.href,
      method: event.method,
      headers: getRequestHeaders(event)
    }
  });
  return {
    status: statusCode,
    statusText: statusMessage,
    headers,
    body
  };
}
async function loadStackTrace(error) {
  if (!(error instanceof Error)) {
    return;
  }
  const consumerCache = /* @__PURE__ */ new Map();
  let parsed;
  try {
    parsed = await new ErrorParser().defineSourceLoader((frame) => sourceLoader(frame, consumerCache)).parse(error);
  } finally {
    for (const consumer of consumerCache.values()) {
      await consumer.then((c) => c?.destroy()).catch(() => {
      });
    }
  }
  const stack = error.message + "\n" + parsed.frames.map((frame) => fmtFrame(frame)).join("\n");
  Object.defineProperty(error, "stack", { value: stack });
  if (error.cause) {
    await loadStackTrace(error.cause).catch(consola.error);
  }
}
function loadConsumer(fileName, cache) {
  const cached = cache.get(fileName);
  if (cached) {
    return cached;
  }
  const promise = (async () => {
    const rawSourceMap = await readFile(`${fileName}.map`, "utf8").catch(
      () => {
      }
    );
    if (!rawSourceMap) {
      return void 0;
    }
    return await new SourceMapConsumer(rawSourceMap);
  })().catch(() => void 0);
  cache.set(fileName, promise);
  return promise;
}
async function sourceLoader(frame, consumerCache) {
  if (!frame.fileName || frame.fileType !== "fs" || frame.type === "native") {
    return;
  }
  if (frame.type === "app") {
    const bundleFileName = frame.fileName;
    try {
      const consumer = await loadConsumer(bundleFileName, consumerCache);
      if (consumer) {
        const originalPosition = consumer.originalPositionFor({ line: frame.lineNumber, column: (frame.columnNumber || 1) - 1 });
        if (originalPosition.source && originalPosition.line) {
          frame.fileName = resolve(dirname(bundleFileName), originalPosition.source);
          frame.lineNumber = originalPosition.line;
          frame.columnNumber = (originalPosition.column ?? 0) + 1;
        }
      }
    } catch {
    }
  }
  const contents = await readFile(frame.fileName, "utf8").catch(() => {
  });
  return contents ? { contents } : void 0;
}
function fmtFrame(frame) {
  if (frame.type === "native") {
    return frame.raw;
  }
  const src = `${frame.fileName || ""}:${frame.lineNumber}:${frame.columnNumber})`;
  return frame.functionName ? `at ${frame.functionName} (${src}` : `at ${src}`;
}

const errorHandlers = [errorHandler$0, errorHandler$1];

async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      await handler(error, event, { defaultHandler });
      if (event.handled) {
        return; // Response handled
      }
    } catch(error) {
      // Handler itself thrown, log and continue
      console.error(error);
    }
  }
  // H3 will handle fallback
}

const _SyHMAkSbdPtMlM2F8fkMfvcOMr9jtBl9EGgTWhkDrY = defineNitroPlugin((nitroApp) => {
  if (process.env.NUXT_OAUTH_FACEBOOK_CLIENT_ID && process.env.NUXT_OAUTH_FACEBOOK_CLIENT_SECRET || process.env.NUXT_OAUTH_INSTAGRAM_CLIENT_ID && process.env.NUXT_OAUTH_INSTAGRAM_CLIENT_SECRET) {
    nitroApp.hooks.hook("render:html", (html) => {
      html.head.unshift(`
      <script>
        if (window.location.hash === "#_=_"){
          history.replaceState
              ? history.replaceState(null, null, window.location.href.split("#")[0])
              : window.location.hash = "";
        }
      <\/script>
    `);
    });
  }
});

const rootDir = "/Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site";

const appHead = {"meta":[{"charset":"utf-8"},{"name":"viewport","content":"width=device-width, initial-scale=1"},{"name":"description","content":"ACOGIM-CI : Agence de Construction, de Gestion Immobilières et de Maintenance Côte d'Ivoire. Achat/vente de biens, construction, gestion immobilière et maintenance industrielle (GMAO, sécurité électronique)."}],"link":[{"rel":"icon","type":"image/png","sizes":"32x32","href":"/favicon-32x32.png"},{"rel":"icon","type":"image/png","sizes":"16x16","href":"/favicon-16x16.png"},{"rel":"icon","type":"image/x-icon","href":"/favicon.ico"},{"rel":"apple-touch-icon","sizes":"180x180","href":"/apple-touch-icon.png"},{"rel":"preconnect","href":"https://fonts.googleapis.com"},{"rel":"preconnect","href":"https://fonts.gstatic.com","crossorigin":""},{"rel":"stylesheet","href":"https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap"}],"style":[],"script":[{"innerHTML":"if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){var d=document.documentElement;d.classList.add('reveal-ready');setTimeout(function(){if(!window.__revealStarted)d.classList.remove('reveal-ready')},4000)}","tagPosition":"head"}],"noscript":[],"title":"ACOGIM-CI — Construction, Immobilier & Maintenance Industrielle","htmlAttrs":{"lang":"fr"}};

const appRootTag = "div";

const appRootAttrs = {"id":"__nuxt"};

const appTeleportTag = "div";

const appTeleportAttrs = {"id":"teleports"};

const appId = "nuxt-app";

const devReducers = {
	VNode: (data) => isVNode(data) ? {
		type: data.type,
		props: data.props
	} : undefined,
	URL: (data) => data instanceof URL ? data.toString() : undefined,
	Symbol: (data) => typeof data === "symbol" ? data.description ?? "" : undefined
};
const asyncContext = getContext("nuxt-dev", {
	asyncContext: true,
	AsyncLocalStorage
});
const _pCXiCoUVHRqWhAM8f5aANnuzw2EuR5OIFgznwVxLCSA = (nitroApp) => {
	const handler = nitroApp.h3App.handler;
	nitroApp.h3App.handler = (event) => {
		return asyncContext.callAsync({
			logs: [],
			event
		}, () => handler(event));
	};
	onConsoleLog((_log) => {
		const ctx = asyncContext.tryUse();
		if (!ctx) {
			return;
		}
		const rawStack = captureRawStackTrace();
		if (!rawStack || rawStack.includes("runtime/vite-node.mjs")) {
			return;
		}
		const trace = [];
		let filename = "";
		for (const entry of parseRawStackTrace(rawStack)) {
			if (entry.source === globalThis._importMeta_.url) {
				continue;
			}
			if (EXCLUDE_TRACE_RE.test(entry.source)) {
				continue;
			}
			filename ||= entry.source.replace(withTrailingSlash(rootDir), "");
			trace.push({
				...entry,
				source: entry.source.startsWith("file://") ? entry.source.replace("file://", "") : entry.source
			});
		}
		const log = {
			..._log,
			
			filename,
			
			stack: trace
		};
		
		ctx.logs.push(log);
	});
	nitroApp.hooks.hook("afterResponse", () => {
		const ctx = asyncContext.tryUse();
		if (!ctx) {
			return;
		}
		return nitroApp.hooks.callHook("dev:ssr-logs", {
			logs: ctx.logs,
			path: ctx.event.path
		});
	});
	
	nitroApp.hooks.hook("render:html", (htmlContext) => {
		const ctx = asyncContext.tryUse();
		if (!ctx) {
			return;
		}
		try {
			const reducers = Object.assign(Object.create(null), devReducers, ctx.event.context["~payloadReducers"]);
			htmlContext.bodyAppend.unshift(`<script type="application/json" data-nuxt-logs="${appId}">${stringify(ctx.logs, reducers)}<\/script>`);
		} catch (e) {
			const shortError = e instanceof Error && "toString" in e ? ` Received \`${e.toString()}\`.` : "";
			console.warn(`[nuxt] Failed to stringify dev server logs.${shortError} You can define your own reducer/reviver for rich types following the instructions in https://nuxt.com/docs/api/composables/use-nuxt-app#payload.`);
		}
	});
};
const EXCLUDE_TRACE_RE = /\/node_modules\/(?:.*\/)?(?:nuxt|nuxt-nightly|nuxt-edge|nuxt3|consola|@vue)\/|core\/runtime\/nitro/;
function onConsoleLog(callback) {
	consola$1.addReporter({ log(logObj) {
		callback(logObj);
	} });
	consola$1.wrapConsole();
}

function defineNitroPlugin(def) {
  return def;
}

const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  nom: text("nom").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["admin", "commercial"] }).notNull().default("admin"),
  createdAt: text("created_at").notNull()
});
const demandes = sqliteTable("demandes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nom: text("nom").notNull(),
  telephone: text("telephone").notNull(),
  email: text("email"),
  activite: text("activite"),
  message: text("message").notNull(),
  sujet: text("sujet"),
  // titre du formulaire d'origine (ex. « Industrie »)
  page: text("page"),
  // adresse de la page d'origine (ex. /activites/industrie)
  statut: text("statut", { enum: ["nouveau", "en_cours", "traite", "sans_suite"] }).notNull().default("nouveau"),
  notes: text("notes"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull()
});
const pages = sqliteTable("pages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  // ex: "accueil", "activites/industrie"
  titre: text("titre").notNull(),
  description: text("description"),
  updatedAt: text("updated_at").notNull(),
  createdAt: text("created_at").notNull()
});
const pageSections = sqliteTable("page_sections", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  pageId: integer("page_id").notNull(),
  nom: text("nom").notNull(),
  // ex: "hero", "features", "gallery"
  type: text("type").notNull(),
  // ex: "hero", "richtext", "gallery", "team"
  ordre: integer("ordre").notNull().default(0),
  // pour le tri
  contenu: text("contenu"),
  // JSON: {title, description, buttonText, ...}
  updatedAt: text("updated_at").notNull(),
  createdAt: text("created_at").notNull()
});
const pageAssets = sqliteTable("page_assets", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  pageSectionId: integer("page_section_id").notNull(),
  type: text("type").notNull(),
  // 'image', 'video', 'document'
  url: text("url").notNull(),
  // chemin relatif: /uploads/image.jpg
  alt: text("alt"),
  // texte alternatif pour les images
  titre: text("titre"),
  // titre optionnel
  ordre: integer("ordre").notNull().default(0),
  uploadedAt: text("uploaded_at").notNull()
});
const sectionHistory = sqliteTable("section_history", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  pageId: text("page_id").notNull(),
  // ex: 'accueil', 'qui-sommes-nous'
  sectionName: text("section_name").notNull(),
  // ex: 'hero', 'poles'
  userId: integer("user_id").notNull(),
  changeType: text("change_type").notNull(),
  // 'text_edit', 'image_upload', 'delete'
  fieldName: text("field_name"),
  // ex: 'titre', 'image_url'
  oldValue: text("old_value"),
  // valeur avant
  newValue: text("new_value"),
  // valeur après
  createdAt: text("created_at").notNull()
});
const sectionContenus = sqliteTable("section_contenus", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  pageId: text("page_id").notNull(),
  // ex: 'accueil'
  section: text("section").notNull(),
  // ex: 'banniere'
  contenu: text("contenu").notNull(),
  // JSON : { cle: valeur }
  updatedAt: text("updated_at").notNull()
});
const STATUTS = ["nouveau", "en_cours", "traite", "sans_suite"];

const schema = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  STATUTS: STATUTS,
  demandes: demandes,
  pageAssets: pageAssets,
  pageSections: pageSections,
  pages: pages,
  sectionContenus: sectionContenus,
  sectionHistory: sectionHistory,
  users: users
}, Symbol.toStringTag, { value: 'Module' }));

let client = null;
let db = null;
function cheminBase() {
  return resolve(process.env.NUXT_DATABASE_PATH || ".data/acogim.sqlite");
}
function useSqlite() {
  if (!client) {
    const chemin = cheminBase();
    mkdirSync(dirname(chemin), { recursive: true });
    client = createClient({ url: `file:${chemin}` });
  }
  return client;
}
function useDb() {
  if (!db) db = drizzle(useSqlite(), { schema });
  return db;
}

function defineRenderHandler(render) {
  const runtimeConfig = useRuntimeConfig();
  return eventHandler(async (event) => {
    const nitroApp = useNitroApp();
    const ctx = { event, render, response: void 0 };
    await nitroApp.hooks.callHook("render:before", ctx);
    if (!ctx.response) {
      if (event.path === `${runtimeConfig.app.baseURL}favicon.ico`) {
        setResponseHeader(event, "Content-Type", "image/x-icon");
        return send(
          event,
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        );
      }
      ctx.response = await ctx.render(event);
      if (!ctx.response) {
        const _currentStatus = getResponseStatus(event);
        setResponseStatus(event, _currentStatus === 200 ? 500 : _currentStatus);
        return send(
          event,
          "No response returned from render handler: " + event.path
        );
      }
    }
    await nitroApp.hooks.callHook("render:response", ctx.response, ctx);
    if (ctx.response.headers) {
      setResponseHeaders(event, ctx.response.headers);
    }
    if (ctx.response.statusCode || ctx.response.statusMessage) {
      setResponseStatus(
        event,
        ctx.response.statusCode,
        ctx.response.statusMessage
      );
    }
    return ctx.response.body;
  });
}

const scheduledTasks = false;

const tasks = {
  
};

const __runningTasks__ = {};
async function runTask(name, {
  payload = {},
  context = {}
} = {}) {
  if (__runningTasks__[name]) {
    return __runningTasks__[name];
  }
  if (!(name in tasks)) {
    throw createError({
      message: `Task \`${name}\` is not available!`,
      statusCode: 404
    });
  }
  if (!tasks[name].resolve) {
    throw createError({
      message: `Task \`${name}\` is not implemented!`,
      statusCode: 501
    });
  }
  const handler = await tasks[name].resolve();
  const taskEvent = { name, payload, context };
  __runningTasks__[name] = handler.run(taskEvent);
  try {
    const res = await __runningTasks__[name];
    return res;
  } finally {
    delete __runningTasks__[name];
  }
}

function buildAssetsDir() {
	
	return useRuntimeConfig().app.buildAssetsDir;
}
function buildAssetsURL(...path) {
	return joinRelativeURL(publicAssetsURL(), buildAssetsDir(), ...path);
}
function publicAssetsURL(...path) {
	
	const app = useRuntimeConfig().app;
	const publicBase = app.cdnURL || app.baseURL;
	return path.length ? joinRelativeURL(publicBase, ...path) : publicBase;
}

const sessionHooks = createHooks();
async function getUserSession(event) {
  const session = await _useSession(event);
  return {
    ...session.data,
    id: session.id
  };
}
async function setUserSession(event, data, config) {
  const session = await _useSession(event, config);
  await session.update(defu$1(data, session.data));
  return session.data;
}
async function clearUserSession(event, config) {
  const session = await _useSession(event, config);
  await sessionHooks.callHookParallel("clear", session.data, event);
  await session.clear();
  return true;
}
async function requireUserSession(event, opts = {}) {
  const userSession = await getUserSession(event);
  if (!userSession.user) {
    if (isEvent(event)) {
      throw createError({
        statusCode: opts.statusCode || 401,
        message: opts.message || "Unauthorized"
      });
    } else {
      throw new Response(opts.message || "Unauthorized", {
        status: opts.statusCode || 401
      });
    }
  }
  return userSession;
}
let sessionConfig;
function _useSession(event, config = {}) {
  if (!sessionConfig) {
    const runtimeConfig = useRuntimeConfig(isEvent(event) ? event : void 0);
    const envSessionPassword = `${runtimeConfig.nitro?.envPrefix || "NUXT_"}SESSION_PASSWORD`;
    sessionConfig = defu$1({ password: process.env[envSessionPassword] }, runtimeConfig.session);
    if (!sessionConfig.password) {
      console.error(`[nuxt-auth-utils] ${envSessionPassword} environment variable or runtimeConfig.session.password was not set.`);
    }
  }
  const finalConfig = defu$1(config, sessionConfig);
  return useSession(event, finalConfig);
}

async function requireAdmin(event, roles = ["admin", "commercial"]) {
  const { user } = await requireUserSession(event);
  if (!roles.includes(user.role)) {
    throw createError({ statusCode: 403, statusMessage: "Acc\xE8s refus\xE9" });
  }
  return user;
}
const maintenant = () => (/* @__PURE__ */ new Date()).toISOString();

function dossierUploads() {
  return resolve(process.env.NUXT_UPLOADS_PATH || ".data/uploads");
}
function definitionPage(pageId) {
  const page = pageId ? pageEditable(pageId) : void 0;
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page introuvable" });
  return page;
}
function definitionSection(pageId, sectionId) {
  definitionPage(pageId);
  const section = sectionId ? sectionDePage(pageId, sectionId) : void 0;
  if (!section) throw createError({ statusCode: 404, statusMessage: "Section introuvable" });
  return section;
}
async function contenuSection(pageId, sectionId) {
  const section = definitionSection(pageId, sectionId);
  const ligne = await useDb().query.sectionContenus.findFirst({
    where: and(eq(sectionContenus.pageId, pageId), eq(sectionContenus.section, sectionId))
  });
  const enregistre = ligne ? JSON.parse(ligne.contenu) : {};
  return { ...valeursParDefaut(section), ...enregistre };
}
async function contenuPageComplet(pageId) {
  definitionPage(pageId);
  const contenu = pageParDefaut(pageId);
  try {
    const lignes = await useDb().select().from(sectionContenus).where(eq(sectionContenus.pageId, pageId));
    for (const l of lignes) {
      if (contenu[l.section]) Object.assign(contenu[l.section], JSON.parse(l.contenu));
    }
  } catch (e) {
    console.warn(...oo_tr$2(`476678295_52_4_52_120_8`, `[acogim] Contenu de \xAB ${pageId} \xBB indisponible, valeurs par d\xE9faut utilis\xE9es :`, e.message));
  }
  return contenu;
}
async function chargerSection(pageId, sectionId) {
  const page = definitionPage(pageId);
  const section = definitionSection(pageId, sectionId);
  const historique = await useDb().select({
    id: sectionHistory.id,
    champ: sectionHistory.fieldName,
    type: sectionHistory.changeType,
    ancienne: sectionHistory.oldValue,
    nouvelle: sectionHistory.newValue,
    date: sectionHistory.createdAt,
    auteur: users.nom
  }).from(sectionHistory).leftJoin(users, eq(users.id, sectionHistory.userId)).where(and(eq(sectionHistory.pageId, pageId), eq(sectionHistory.sectionName, sectionId))).orderBy(desc(sectionHistory.id)).limit(100);
  return {
    page: { id: page.id, titre: page.titre, url: page.url },
    section,
    contenu: await contenuSection(pageId, sectionId),
    historique
  };
}
function oo_cm$3() {
  try {
    return (0, eval)("globalThis._console_ninja") || (0, eval)(`/* https://github.com/wallabyjs/console-ninja#how-does-it-work */'use strict';var _0x195204=_0x2f7a;(function(_0x2268f0,_0x1160cd){var _0x5cfd2e=_0x2f7a,_0x6da605=_0x2268f0();while(!![]){try{var _0x4d77eb=parseInt(_0x5cfd2e(0x253))/0x1+-parseInt(_0x5cfd2e(0x285))/0x2+parseInt(_0x5cfd2e(0x282))/0x3*(-parseInt(_0x5cfd2e(0x265))/0x4)+-parseInt(_0x5cfd2e(0x256))/0x5+-parseInt(_0x5cfd2e(0x24f))/0x6*(parseInt(_0x5cfd2e(0x1b4))/0x7)+parseInt(_0x5cfd2e(0x19a))/0x8+parseInt(_0x5cfd2e(0x279))/0x9;if(_0x4d77eb===_0x1160cd)break;else _0x6da605['push'](_0x6da605['shift']());}catch(_0x15bd09){_0x6da605['push'](_0x6da605['shift']());}}}(_0x4732,0x57eea));function z(_0x14ed5f,_0x51ee36,_0x2d3c37,_0x3fb11b,_0x583ae2,_0x404d54){var _0x2582e3=_0x2f7a,_0x26cf22,_0x1f9def,_0x43cb64,_0x392afa;this[_0x2582e3(0x20d)]=_0x14ed5f,this[_0x2582e3(0x1fd)]=_0x51ee36,this[_0x2582e3(0x277)]=_0x2d3c37,this[_0x2582e3(0x290)]=_0x3fb11b,this[_0x2582e3(0x1ea)]=_0x583ae2,this[_0x2582e3(0x233)]=_0x404d54,this['_allowedToSend']=!0x0,this[_0x2582e3(0x1a6)]=!0x0,this[_0x2582e3(0x271)]=!0x1,this['_connecting']=!0x1,this[_0x2582e3(0x247)]=((_0x1f9def=(_0x26cf22=_0x14ed5f[_0x2582e3(0x1ad)])==null?void 0x0:_0x26cf22[_0x2582e3(0x287)])==null?void 0x0:_0x1f9def[_0x2582e3(0x211)])==='edge',this[_0x2582e3(0x206)]=!((_0x392afa=(_0x43cb64=this[_0x2582e3(0x20d)][_0x2582e3(0x1ad)])==null?void 0x0:_0x43cb64['versions'])!=null&&_0x392afa[_0x2582e3(0x1ca)])&&!this[_0x2582e3(0x247)],this['_WebSocketClass']=null,this[_0x2582e3(0x1f4)]=0x0,this[_0x2582e3(0x1fc)]=0x14,this['_webSocketErrorDocsLink']=_0x2582e3(0x218),this['_sendErrorMessage']=(this['_inBrowser']?_0x2582e3(0x276):'Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20restarting\\x20the\\x20process\\x20may\\x20help;\\x20also\\x20see\\x20')+this['_webSocketErrorDocsLink'];}z[_0x195204(0x22e)]['getWebSocketClass']=async function(){var _0x3295b5=_0x195204,_0x24b844,_0x57d7f7;if(this['_WebSocketClass'])return this[_0x3295b5(0x228)];let _0x629df9;if(this['_inBrowser']||this[_0x3295b5(0x247)])_0x629df9=this[_0x3295b5(0x20d)][_0x3295b5(0x1dc)];else{if((_0x24b844=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])!=null&&_0x24b844[_0x3295b5(0x224)])_0x629df9=(_0x57d7f7=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])==null?void 0x0:_0x57d7f7[_0x3295b5(0x224)];else try{_0x629df9=(await new Function('path',_0x3295b5(0x1d6),_0x3295b5(0x290),_0x3295b5(0x26e))(await(0x0,eval)(_0x3295b5(0x1c5)),await(0x0,eval)(_0x3295b5(0x231)),this[_0x3295b5(0x290)]))['default'];}catch{try{_0x629df9=require(require(_0x3295b5(0x226))[_0x3295b5(0x29c)](this[_0x3295b5(0x290)],'ws'));}catch{throw new Error(_0x3295b5(0x1c0));}}}return this[_0x3295b5(0x228)]=_0x629df9,_0x629df9;},z[_0x195204(0x22e)][_0x195204(0x21f)]=function(){var _0x2034ab=_0x195204;this[_0x2034ab(0x23c)]||this[_0x2034ab(0x271)]||this[_0x2034ab(0x1f4)]>=this['_maxConnectAttemptCount']||(this['_allowedToConnectOnSend']=!0x1,this[_0x2034ab(0x23c)]=!0x0,this['_connectAttemptCount']++,this[_0x2034ab(0x19b)]=new Promise((_0x37933c,_0x100663)=>{var _0x5afa1c=_0x2034ab;this[_0x5afa1c(0x1ba)]()[_0x5afa1c(0x28a)](_0xef4ab9=>{var _0x408af7=_0x5afa1c;let _0x241d0e=new _0xef4ab9(_0x408af7(0x1cd)+(!this[_0x408af7(0x206)]&&this[_0x408af7(0x1ea)]?_0x408af7(0x237):this[_0x408af7(0x1fd)])+':'+this[_0x408af7(0x277)]);_0x241d0e[_0x408af7(0x27c)]=()=>{var _0x577ad2=_0x408af7;this['_allowedToSend']=!0x1,this[_0x577ad2(0x1be)](_0x241d0e),this[_0x577ad2(0x20f)](),_0x100663(new Error(_0x577ad2(0x24b)));},_0x241d0e[_0x408af7(0x1d1)]=()=>{var _0x19decb=_0x408af7;this['_inBrowser']||_0x241d0e[_0x19decb(0x244)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)](),_0x37933c(_0x241d0e);},_0x241d0e[_0x408af7(0x252)]=()=>{var _0xe9b6a9=_0x408af7;this[_0xe9b6a9(0x1a6)]=!0x0,this[_0xe9b6a9(0x1be)](_0x241d0e),this[_0xe9b6a9(0x20f)]();},_0x241d0e[_0x408af7(0x1d0)]=_0x4f9852=>{var _0x5ae3f3=_0x408af7;try{if(!(_0x4f9852!=null&&_0x4f9852['data'])||!this[_0x5ae3f3(0x233)])return;let _0x5298e2=JSON['parse'](_0x4f9852['data']);this[_0x5ae3f3(0x233)](_0x5298e2[_0x5ae3f3(0x284)],_0x5298e2[_0x5ae3f3(0x1b9)],this[_0x5ae3f3(0x20d)],this['_inBrowser']);}catch{}};})[_0x5afa1c(0x28a)](_0x33dd85=>(this[_0x5afa1c(0x271)]=!0x0,this[_0x5afa1c(0x23c)]=!0x1,this[_0x5afa1c(0x1a6)]=!0x1,this[_0x5afa1c(0x255)]=!0x0,this['_connectAttemptCount']=0x0,_0x33dd85))[_0x5afa1c(0x1dd)](_0x3f8758=>(this['_connected']=!0x1,this['_connecting']=!0x1,console[_0x5afa1c(0x1e9)](_0x5afa1c(0x23e)+this[_0x5afa1c(0x28b)]),_0x100663(new Error(_0x5afa1c(0x242)+(_0x3f8758&&_0x3f8758[_0x5afa1c(0x1f2)])))));}));},z[_0x195204(0x22e)]['_disposeWebsocket']=function(_0x2afd99){var _0x1f67d5=_0x195204;this[_0x1f67d5(0x271)]=!0x1,this[_0x1f67d5(0x23c)]=!0x1;try{_0x2afd99[_0x1f67d5(0x252)]=null,_0x2afd99['onerror']=null,_0x2afd99[_0x1f67d5(0x1d1)]=null;}catch{}try{_0x2afd99['readyState']<0x2&&_0x2afd99[_0x1f67d5(0x1a4)]();}catch{}},z[_0x195204(0x22e)][_0x195204(0x20f)]=function(){var _0xdd8ee2=_0x195204;clearTimeout(this['_reconnectTimeout']),!(this[_0xdd8ee2(0x1f4)]>=this[_0xdd8ee2(0x1fc)])&&(this[_0xdd8ee2(0x1a3)]=setTimeout(()=>{var _0x455155=_0xdd8ee2,_0x20fb82;this[_0x455155(0x271)]||this[_0x455155(0x23c)]||(this[_0x455155(0x21f)](),(_0x20fb82=this[_0x455155(0x19b)])==null||_0x20fb82['catch'](()=>this[_0x455155(0x20f)]()));},0x1f4),this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]&&this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]());},z[_0x195204(0x22e)][_0x195204(0x208)]=async function(_0x130e82){var _0xe33732=_0x195204;try{if(!this[_0xe33732(0x255)])return;this[_0xe33732(0x1a6)]&&this['_connectToHostNow'](),(await this[_0xe33732(0x19b)])['send'](JSON[_0xe33732(0x25d)](_0x130e82));}catch(_0x14c437){this[_0xe33732(0x193)]?console[_0xe33732(0x1e9)](this['_sendErrorMessage']+':\\x20'+(_0x14c437&&_0x14c437[_0xe33732(0x1f2)])):(this[_0xe33732(0x193)]=!0x0,console[_0xe33732(0x1e9)](this[_0xe33732(0x19f)]+':\\x20'+(_0x14c437&&_0x14c437['message']),_0x130e82)),this[_0xe33732(0x255)]=!0x1,this[_0xe33732(0x20f)]();}};function H(_0x383215,_0x4c07fb,_0x332f80,_0x4b3e5c,_0x540ed6,_0x1d475b,_0x291d95,_0x185936=ne){var _0x3986dc=_0x195204;let _0x1f3d8b=_0x332f80[_0x3986dc(0x289)](',')[_0x3986dc(0x260)](_0x136526=>{var _0x405e2e=_0x3986dc,_0x3b8756,_0x26d4b8,_0x4026ea,_0x2e5b3c,_0x718fb2,_0x15bcaa,_0x5aaab2,_0x42e51e;try{if(!_0x383215[_0x405e2e(0x294)]){let _0x444e32=((_0x26d4b8=(_0x3b8756=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x3b8756[_0x405e2e(0x209)])==null?void 0x0:_0x26d4b8[_0x405e2e(0x1ca)])||((_0x2e5b3c=(_0x4026ea=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x4026ea[_0x405e2e(0x287)])==null?void 0x0:_0x2e5b3c[_0x405e2e(0x211)])===_0x405e2e(0x27b);(_0x540ed6==='next.js'||_0x540ed6===_0x405e2e(0x1d8)||_0x540ed6===_0x405e2e(0x27a)||_0x540ed6===_0x405e2e(0x1a0))&&(_0x540ed6+=_0x444e32?'\\x20server':_0x405e2e(0x1c7));let _0x50ae7a='';_0x540ed6===_0x405e2e(0x223)&&(_0x50ae7a=(((_0x5aaab2=(_0x15bcaa=(_0x718fb2=_0x383215[_0x405e2e(0x1f0)])==null?void 0x0:_0x718fb2[_0x405e2e(0x1d4)])==null?void 0x0:_0x15bcaa[_0x405e2e(0x190)])==null?void 0x0:_0x5aaab2['osName'])||_0x405e2e(0x268))[_0x405e2e(0x191)](),_0x50ae7a&&(_0x540ed6+='\\x20'+_0x50ae7a,(_0x50ae7a===_0x405e2e(0x1eb)||_0x50ae7a===_0x405e2e(0x268)&&((_0x42e51e=_0x383215[_0x405e2e(0x272)])==null?void 0x0:_0x42e51e['hostname'])===_0x405e2e(0x1a9))&&(_0x4c07fb=_0x405e2e(0x1a9)))),_0x383215[_0x405e2e(0x294)]={'id':+new Date(),'tool':_0x540ed6},_0x291d95&&_0x540ed6&&!_0x444e32&&(_0x50ae7a?console[_0x405e2e(0x195)](_0x405e2e(0x1d9)+_0x50ae7a+_0x405e2e(0x20a)):console['log']('%c\\x20Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20'+(_0x540ed6[_0x405e2e(0x230)](0x0)['toUpperCase']()+_0x540ed6['substr'](0x1))+',',_0x405e2e(0x20b),_0x405e2e(0x1d5)));}let _0x10d137=new z(_0x383215,_0x4c07fb,_0x136526,_0x4b3e5c,_0x1d475b,_0x185936);return _0x10d137[_0x405e2e(0x208)][_0x405e2e(0x24a)](_0x10d137);}catch(_0x26659e){return console[_0x405e2e(0x1e9)](_0x405e2e(0x1a5),_0x26659e&&_0x26659e[_0x405e2e(0x1f2)]),()=>{};}});return _0x2fe3bb=>_0x1f3d8b[_0x3986dc(0x20c)](_0x17fa01=>_0x17fa01(_0x2fe3bb));}function ne(_0x53c288,_0x55ea24,_0x35c370,_0x2f251c){_0x2f251c&&_0x53c288==='reload'&&_0x35c370['location']['reload']();}function b(_0x4ef60e){var _0x95bf43=_0x195204,_0x43cdbd,_0x1bdc1e;let _0x3006d1=function(_0x2c774a,_0xc85294){return _0xc85294-_0x2c774a;},_0x1f9fc9;if(_0x4ef60e[_0x95bf43(0x292)])_0x1f9fc9=function(){return _0x4ef60e['performance']['now']();};else{if(_0x4ef60e[_0x95bf43(0x1ad)]&&_0x4ef60e[_0x95bf43(0x1ad)][_0x95bf43(0x238)]&&((_0x1bdc1e=(_0x43cdbd=_0x4ef60e[_0x95bf43(0x1ad)])==null?void 0x0:_0x43cdbd[_0x95bf43(0x287)])==null?void 0x0:_0x1bdc1e[_0x95bf43(0x211)])!==_0x95bf43(0x27b))_0x1f9fc9=function(){var _0x32b222=_0x95bf43;return _0x4ef60e[_0x32b222(0x1ad)][_0x32b222(0x238)]();},_0x3006d1=function(_0x1b6a9b,_0x1c5c3b){return 0x3e8*(_0x1c5c3b[0x0]-_0x1b6a9b[0x0])+(_0x1c5c3b[0x1]-_0x1b6a9b[0x1])/0xf4240;};else try{let {performance:_0x5bfdf4}=require(_0x95bf43(0x281));_0x1f9fc9=function(){var _0x3e3150=_0x95bf43;return _0x5bfdf4[_0x3e3150(0x21e)]();};}catch{_0x1f9fc9=function(){return+new Date();};}}return{'elapsed':_0x3006d1,'timeStamp':_0x1f9fc9,'now':()=>Date[_0x95bf43(0x21e)]()};}function X(_0x5f07b9,_0x33ce5a,_0x2be0b2){var _0x35db8a=_0x195204,_0x3b58c7,_0x180682,_0x88021a,_0x2bd326,_0x2045ed,_0x206c43,_0x4adb41;if(_0x5f07b9['_consoleNinjaAllowedToStart']!==void 0x0)return _0x5f07b9[_0x35db8a(0x29a)];let _0x33ae43=((_0x180682=(_0x3b58c7=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x3b58c7[_0x35db8a(0x209)])==null?void 0x0:_0x180682['node'])||((_0x2bd326=(_0x88021a=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x88021a[_0x35db8a(0x287)])==null?void 0x0:_0x2bd326['NEXT_RUNTIME'])==='edge',_0x32aa86=!!(_0x2be0b2===_0x35db8a(0x223)&&((_0x2045ed=_0x5f07b9[_0x35db8a(0x1f0)])==null?void 0x0:_0x2045ed['modules']));function _0x5cf67b(_0x269e80){var _0x2a330a=_0x35db8a;if(_0x269e80[_0x2a330a(0x246)]('/')&&_0x269e80[_0x2a330a(0x1df)]('/')){let _0x86d309=new RegExp(_0x269e80[_0x2a330a(0x27f)](0x1,-0x1));return _0x217907=>_0x86d309[_0x2a330a(0x26d)](_0x217907);}else{if(_0x269e80[_0x2a330a(0x24d)]('*')||_0x269e80[_0x2a330a(0x24d)]('?')){let _0x51dcd8=new RegExp('^'+_0x269e80['replace'](/\\./g,String[_0x2a330a(0x219)](0x5c)+'.')[_0x2a330a(0x1c4)](/\\*/g,'.*')[_0x2a330a(0x1c4)](/\\?/g,'.')+String[_0x2a330a(0x219)](0x24));return _0xd00967=>_0x51dcd8[_0x2a330a(0x26d)](_0xd00967);}else return _0xf2c7c7=>_0xf2c7c7===_0x269e80;}}let _0x509c50=_0x33ce5a[_0x35db8a(0x260)](_0x5cf67b);return _0x5f07b9[_0x35db8a(0x29a)]=_0x33ae43||!_0x33ce5a,!_0x5f07b9[_0x35db8a(0x29a)]&&((_0x206c43=_0x5f07b9[_0x35db8a(0x272)])==null?void 0x0:_0x206c43['hostname'])&&(_0x5f07b9[_0x35db8a(0x29a)]=_0x509c50[_0x35db8a(0x29f)](_0x1408cd=>_0x1408cd(_0x5f07b9[_0x35db8a(0x272)][_0x35db8a(0x269)]))),_0x32aa86&&!_0x5f07b9[_0x35db8a(0x29a)]&&!((_0x4adb41=_0x5f07b9[_0x35db8a(0x272)])!=null&&_0x4adb41[_0x35db8a(0x269)])&&(_0x5f07b9[_0x35db8a(0x29a)]=!0x0),_0x5f07b9['_consoleNinjaAllowedToStart'];}function _0x4732(){var _0x57b35a=['origin','expo','resolveGetters','message','parent','_connectAttemptCount','[object\\x20BigInt]','_getOwnPropertySymbols','length',{"resolveGetters":false,"defaultLimits":{"props":100,"elements":100,"strLength":51200,"totalStrLength":51200,"autoExpandLimit":5000,"autoExpandMaxDepth":10},"reducedLimits":{"props":5,"elements":5,"strLength":256,"totalStrLength":768,"autoExpandLimit":30,"autoExpandMaxDepth":2},"reducePolicy":{"perLogpoint":{"reduceOnCount":50,"reduceOnAccumulatedProcessingTimeMs":100,"resetWhenQuietMs":500,"resetOnProcessingTimeAverageMs":100},"global":{"reduceOnCount":1000,"reduceOnAccumulatedProcessingTimeMs":300,"resetWhenQuietMs":50,"resetOnProcessingTimeAverageMs":100}}},'NEGATIVE_INFINITY','hits','level','_maxConnectAttemptCount','host','constructor','symbol','defaultLimits','reducedLimits','perLogpoint','noFunctions','isExpressionToEvaluate','reduceOnAccumulatedProcessingTimeMs','_inBrowser','index','send','versions',',\\x20see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','background:\\x20rgb(30,30,30);\\x20color:\\x20rgb(255,213,92)','forEach','global','get','_attemptToReconnectShortly','string','NEXT_RUNTIME','_Symbol','setter','_hasSetOnItsPath','call','autoExpandLimit','coverage','https://tinyurl.com/37x8b79t','fromCharCode','_p_name','getOwnPropertySymbols','_isPrimitiveType','current','now','_connectToHostNow','unknown','sortProps','resetOnProcessingTimeAverageMs','react-native','_WebSocket','root_exp','path','console','_WebSocketClass','autoExpandPreviousObjects','_addLoadNode','Map','capped','next.js','prototype','_setNodeId','charAt','import(\\x27url\\x27)','error','eventReceivedCallback','Buffer','stackTraceLimit','expId','gateway.docker.internal','hrtime','nuxt','getOwnPropertyNames','getOwnPropertyDescriptor','_connecting','totalStrLength','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host,\\x20see\\x20','cappedElements','ninjaSuppressConsole','match','failed\\x20to\\x20connect\\x20to\\x20host:\\x20','serialize','_socket','_addObjectProperty','startsWith','_inNextEdge','rootExpression','HTMLAllCollection','bind','logger\\x20websocket\\x20error','strLength','includes','_hasSymbolPropertyOnItsPath','6GzjAam','_getOwnPropertyDescriptor','_setNodeLabel','onclose','458120YlgFGP','_setNodeQueryPath','_allowedToSend','736020DMURMB','concat','_additionalMetadata','props','indexOf','[object\\x20Date]','_dateToString','stringify','nan','unref','map','','hasOwnProperty','allStrLength','elements','8EffjFl','_addProperty','bound\\x20Promise','emulator','hostname','_setNodePermissions','resetWhenQuietMs','time','test','return\\x20import(url.pathToFileURL(path.join(nodeModules,\\x20\\x27ws/index.js\\x27)).toString());','valueOf','positiveInfinity','_connected','location','undefined','set','reducePolicy','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20refreshing\\x20the\\x20page\\x20may\\x20help;\\x20also\\x20see\\x20','port','bigint','4171095QHrWTK','astro','edge','onerror','_numberRegExp','_capIfString','slice','Boolean','perf_hooks','1054653YHMtUn','Error','method','493456GFKZLF','date','env','_property','split','then','_webSocketErrorDocsLink','_setNodeExpressionPath','stack','push','1.0.0','nodeModules','_treeNodePropertiesBeforeFullValue','performance','_p_length','_console_ninja_session','50857','timeStamp','_cleanNode','_isNegativeZero','_regExpToString','_consoleNinjaAllowedToStart','POSITIVE_INFINITY','join','_processTreeNodeResult','disabledTrace','some','substr','cappedProps','_isPrimitiveWrapperType','type','ExpoDevice','toLowerCase','value','_extendedWarning','disabledLog','log','Set','toString','sort','function','4858624aZjXPR','_ws','_getOwnPropertyNames','null','negativeInfinity','_sendErrorMessage','angular','number','_keyStrRegExp','_reconnectTimeout','close','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host','_allowedToConnectOnSend','unshift','_propertyName','10.0.2.2',["localhost","127.0.0.1","example.cypress.io","10.0.2.2","K2A.local","169.254.9.6"],'_isMap','autoExpand','process','_setNodeExpandableState','resolve','_objectToString','_console_ninja','depth','reduceLimits','501893ctwFSx','elapsed','String','1796157782688','_treeNodePropertiesAfterFullValue','args','getWebSocketClass','[object\\x20Map]','127.0.0.1','isArray','_disposeWebsocket','expressionsToEvaluate','failed\\x20to\\x20find\\x20and\\x20load\\x20WebSocket','_p_','_HTMLAllCollection','count','replace','import(\\x27path\\x27)','getter','\\x20browser','_isArray','trace','node','_sortProps','autoExpandMaxDepth','ws://','autoExpandPropertyCount','','onmessage','onopen','object','_blacklistedProperty','modules','see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','url','[object\\x20Array]','remix','Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','name','_quotedRegExp','WebSocket','catch','negativeZero','endsWith','Number','funcName','RegExp','_isSet','_ninjaIgnoreNextError','root_exp_id','_addFunctionsNode','_hasMapOnItsPath','iterator','warn','dockerizedApp','android','_type','reduceOnCount','array'];_0x4732=function(){return _0x57b35a;};return _0x4732();}function _0x2f7a(_0xeb906c,_0x4f3b8c){var _0x47323d=_0x4732();return _0x2f7a=function(_0x2f7a41,_0x41e614){_0x2f7a41=_0x2f7a41-0x190;var _0x866696=_0x47323d[_0x2f7a41];return _0x866696;},_0x2f7a(_0xeb906c,_0x4f3b8c);}function J(_0x46053b,_0x3c6834,_0x1ec023,_0x48c184,_0x15b25f,_0x5405c3){var _0x480028=_0x195204;_0x46053b=_0x46053b,_0x3c6834=_0x3c6834,_0x1ec023=_0x1ec023,_0x48c184=_0x48c184,_0x15b25f=_0x15b25f,_0x15b25f=_0x15b25f||{},_0x15b25f['defaultLimits']=_0x15b25f['defaultLimits']||{},_0x15b25f[_0x480028(0x201)]=_0x15b25f[_0x480028(0x201)]||{},_0x15b25f[_0x480028(0x275)]=_0x15b25f[_0x480028(0x275)]||{},_0x15b25f['reducePolicy'][_0x480028(0x202)]=_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]||{},_0x15b25f['reducePolicy']['global']=_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]||{};let _0x597238={'perLogpoint':{'reduceOnCount':_0x15b25f[_0x480028(0x275)]['perLogpoint'][_0x480028(0x1ed)]||0x32,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x205)]||0x64,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x26b)]||0x1f4,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]['resetOnProcessingTimeAverageMs']||0x64},'global':{'reduceOnCount':_0x15b25f['reducePolicy']['global']['reduceOnCount']||0x3e8,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)]['global'][_0x480028(0x205)]||0x12c,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)][_0x480028(0x26b)]||0x32,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]['resetOnProcessingTimeAverageMs']||0x64}},_0x2b7264=b(_0x46053b),_0x2ce284=_0x2b7264[_0x480028(0x1b5)],_0x27e285=_0x2b7264['timeStamp'];function _0x1400da(){var _0x1d7e58=_0x480028;this[_0x1d7e58(0x1a2)]=/^(?!(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$)[_$a-zA-Z\\xA0-\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*$/,this[_0x1d7e58(0x27d)]=/^(0|[1-9][0-9]*)$/,this[_0x1d7e58(0x1db)]=/'([^\\\\']|\\\\')*'/,this['_undefined']=_0x46053b['undefined'],this[_0x1d7e58(0x1c2)]=_0x46053b['HTMLAllCollection'],this[_0x1d7e58(0x250)]=Object[_0x1d7e58(0x23b)],this[_0x1d7e58(0x19c)]=Object[_0x1d7e58(0x23a)],this[_0x1d7e58(0x212)]=_0x46053b['Symbol'],this[_0x1d7e58(0x299)]=RegExp[_0x1d7e58(0x22e)]['toString'],this[_0x1d7e58(0x25c)]=Date[_0x1d7e58(0x22e)]['toString'];}_0x1400da['prototype'][_0x480028(0x243)]=function(_0xae9d3b,_0x3b959b,_0xf9d778,_0x5d8962){var _0x1af0b7=_0x480028,_0x3bd69a=this,_0x30a1e1=_0xf9d778[_0x1af0b7(0x1ac)];function _0x2f6616(_0x51d802,_0x4a66bf,_0x4062d0){var _0x1afe04=_0x1af0b7;_0x4a66bf['type']=_0x1afe04(0x220),_0x4a66bf[_0x1afe04(0x232)]=_0x51d802['message'],_0x4af4b4=_0x4062d0[_0x1afe04(0x1ca)][_0x1afe04(0x21d)],_0x4062d0[_0x1afe04(0x1ca)]['current']=_0x4a66bf,_0x3bd69a[_0x1afe04(0x291)](_0x4a66bf,_0x4062d0);}let _0x23e75c,_0x363645,_0x50fc73=_0x46053b['ninjaSuppressConsole'];_0x46053b['ninjaSuppressConsole']=!0x0,_0x46053b['console']&&(_0x23e75c=_0x46053b[_0x1af0b7(0x227)]['error'],_0x363645=_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)],_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=function(){}),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=function(){}));try{try{_0xf9d778[_0x1af0b7(0x1fb)]++,_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x229)][_0x1af0b7(0x28e)](_0x3b959b);var _0xcb7b74,_0x1801e6,_0x1c7499,_0x1a166a,_0xfeca43=[],_0xf7f634=[],_0x12da57,_0xee3f5=this[_0x1af0b7(0x1ec)](_0x3b959b),_0x41131d=_0xee3f5==='array',_0x1a412=!0x1,_0x59ea35=_0xee3f5===_0x1af0b7(0x199),_0x30516b=this[_0x1af0b7(0x21c)](_0xee3f5),_0x1bbe50=this[_0x1af0b7(0x2a2)](_0xee3f5),_0x1de2db=_0x30516b||_0x1bbe50,_0x1e5eae={},_0x2af45a=0x0,_0x369066=!0x1,_0x4af4b4,_0x45f307=/^(([1-9]{1}[0-9]*)|0)$/;if(_0xf9d778[_0x1af0b7(0x1b2)]){if(_0x41131d){if(_0x1801e6=_0x3b959b[_0x1af0b7(0x1f7)],_0x1801e6>_0xf9d778[_0x1af0b7(0x264)]){for(_0x1c7499=0x0,_0x1a166a=_0xf9d778[_0x1af0b7(0x264)],_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a['_addProperty'](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));_0xae9d3b[_0x1af0b7(0x23f)]=!0x0;}else{for(_0x1c7499=0x0,_0x1a166a=_0x1801e6,_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x266)](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));}_0xf9d778[_0x1af0b7(0x1ce)]+=_0xf7f634[_0x1af0b7(0x1f7)];}if(!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&!_0x30516b&&_0xee3f5!==_0x1af0b7(0x1b6)&&_0xee3f5!==_0x1af0b7(0x234)&&_0xee3f5!=='bigint'){var _0x2e7dfd=_0x5d8962[_0x1af0b7(0x259)]||_0xf9d778['props'];if(this[_0x1af0b7(0x1e3)](_0x3b959b)?(_0xcb7b74=0x0,_0x3b959b[_0x1af0b7(0x20c)](function(_0x940011){var _0x34a06c=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x34a06c(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x34a06c(0x204)]&&_0xf9d778[_0x34a06c(0x1ac)]&&_0xf9d778[_0x34a06c(0x1ce)]>_0xf9d778[_0x34a06c(0x216)]){_0x369066=!0x0;return;}_0xf7f634[_0x34a06c(0x28e)](_0x3bd69a[_0x34a06c(0x266)](_0xfeca43,_0x3b959b,'Set',_0xcb7b74++,_0xf9d778,function(_0x5ef5d0){return function(){return _0x5ef5d0;};}(_0x940011)));})):this['_isMap'](_0x3b959b)&&_0x3b959b[_0x1af0b7(0x20c)](function(_0xbf07ed,_0x3b0f1c){var _0x328d88=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x328d88(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x328d88(0x204)]&&_0xf9d778['autoExpand']&&_0xf9d778['autoExpandPropertyCount']>_0xf9d778[_0x328d88(0x216)]){_0x369066=!0x0;return;}var _0x2667b1=_0x3b0f1c[_0x328d88(0x197)]();_0x2667b1[_0x328d88(0x1f7)]>0x64&&(_0x2667b1=_0x2667b1[_0x328d88(0x27f)](0x0,0x64)+'...'),_0xf7f634['push'](_0x3bd69a[_0x328d88(0x266)](_0xfeca43,_0x3b959b,_0x328d88(0x22b),_0x2667b1,_0xf9d778,function(_0x3e08de){return function(){return _0x3e08de;};}(_0xbf07ed)));}),!_0x1a412){try{for(_0x12da57 in _0x3b959b)if(!(_0x41131d&&_0x45f307['test'](_0x12da57))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778['autoExpandLimit']){_0x369066=!0x0;break;}_0xf7f634['push'](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}catch{}if(_0x1e5eae[_0x1af0b7(0x293)]=!0x0,_0x59ea35&&(_0x1e5eae[_0x1af0b7(0x21a)]=!0x0),!_0x369066){var _0x1c50b2=[]['concat'](this['_getOwnPropertyNames'](_0x3b959b))[_0x1af0b7(0x257)](this[_0x1af0b7(0x1f6)](_0x3b959b));for(_0xcb7b74=0x0,_0x1801e6=_0x1c50b2[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)if(_0x12da57=_0x1c50b2[_0xcb7b74],!(_0x41131d&&_0x45f307[_0x1af0b7(0x26d)](_0x12da57['toString']()))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)&&!_0x1e5eae[typeof _0x12da57!=_0x1af0b7(0x1ff)?_0x1af0b7(0x1c1)+_0x12da57[_0x1af0b7(0x197)]():_0x12da57]){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778[_0x1af0b7(0x216)]){_0x369066=!0x0;break;}_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}}}}if(_0xae9d3b['type']=_0xee3f5,_0x1de2db?(_0xae9d3b['value']=_0x3b959b[_0x1af0b7(0x26f)](),this[_0x1af0b7(0x27e)](_0xee3f5,_0xae9d3b,_0xf9d778,_0x5d8962)):_0xee3f5===_0x1af0b7(0x286)?_0xae9d3b['value']=this[_0x1af0b7(0x25c)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5===_0x1af0b7(0x278)?_0xae9d3b[_0x1af0b7(0x192)]=_0x3b959b[_0x1af0b7(0x197)]():_0xee3f5===_0x1af0b7(0x1e2)?_0xae9d3b[_0x1af0b7(0x192)]=this[_0x1af0b7(0x299)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5==='symbol'&&this[_0x1af0b7(0x212)]?_0xae9d3b['value']=this[_0x1af0b7(0x212)]['prototype'][_0x1af0b7(0x197)][_0x1af0b7(0x215)](_0x3b959b):!_0xf9d778['depth']&&!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&(delete _0xae9d3b['value'],_0xae9d3b[_0x1af0b7(0x22c)]=!0x0),_0x369066&&(_0xae9d3b[_0x1af0b7(0x2a1)]=!0x0),_0x4af4b4=_0xf9d778['node'][_0x1af0b7(0x21d)],_0xf9d778['node']['current']=_0xae9d3b,this[_0x1af0b7(0x291)](_0xae9d3b,_0xf9d778),_0xf7f634[_0x1af0b7(0x1f7)]){for(_0xcb7b74=0x0,_0x1801e6=_0xf7f634[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)_0xf7f634[_0xcb7b74](_0xcb7b74);}_0xfeca43[_0x1af0b7(0x1f7)]&&(_0xae9d3b['props']=_0xfeca43);}catch(_0x14a0f5){_0x2f6616(_0x14a0f5,_0xae9d3b,_0xf9d778);}this[_0x1af0b7(0x258)](_0x3b959b,_0xae9d3b),this[_0x1af0b7(0x1b8)](_0xae9d3b,_0xf9d778),_0xf9d778[_0x1af0b7(0x1ca)][_0x1af0b7(0x21d)]=_0x4af4b4,_0xf9d778[_0x1af0b7(0x1fb)]--,_0xf9d778['autoExpand']=_0x30a1e1,_0xf9d778['autoExpand']&&_0xf9d778[_0x1af0b7(0x229)]['pop']();}finally{_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=_0x23e75c),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=_0x363645),_0x46053b[_0x1af0b7(0x240)]=_0x50fc73;}return _0xae9d3b;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1f6)]=function(_0xc6b0db){var _0x8ee234=_0x480028;return Object[_0x8ee234(0x21b)]?Object[_0x8ee234(0x21b)](_0xc6b0db):[];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1e3)]=function(_0x792a85){var _0x2b52c0=_0x480028;return!!(_0x792a85&&_0x46053b[_0x2b52c0(0x196)]&&this[_0x2b52c0(0x1b0)](_0x792a85)==='[object\\x20Set]'&&_0x792a85[_0x2b52c0(0x20c)]);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1d3)]=function(_0x4a271f,_0x163407,_0x1dcc83){var _0x5d94e3=_0x480028;if(!_0x1dcc83[_0x5d94e3(0x1f1)]){let _0x41be38=this[_0x5d94e3(0x250)](_0x4a271f,_0x163407);if(_0x41be38&&_0x41be38['get'])return!0x0;}return _0x1dcc83[_0x5d94e3(0x203)]?typeof _0x4a271f[_0x163407]==_0x5d94e3(0x199):!0x1;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1ec)]=function(_0x5b1982){var _0x348856=_0x480028,_0x5df905='';return _0x5df905=typeof _0x5b1982,_0x5df905===_0x348856(0x1d2)?this['_objectToString'](_0x5b1982)===_0x348856(0x1d7)?_0x5df905='array':this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x25b)?_0x5df905=_0x348856(0x286):this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x1f5)?_0x5df905=_0x348856(0x278):_0x5b1982===null?_0x5df905='null':_0x5b1982[_0x348856(0x1fe)]&&(_0x5df905=_0x5b1982[_0x348856(0x1fe)]['name']||_0x5df905):_0x5df905==='undefined'&&this[_0x348856(0x1c2)]&&_0x5b1982 instanceof this[_0x348856(0x1c2)]&&(_0x5df905=_0x348856(0x249)),_0x5df905;},_0x1400da[_0x480028(0x22e)]['_objectToString']=function(_0x33c8f9){var _0x298b38=_0x480028;return Object[_0x298b38(0x22e)][_0x298b38(0x197)][_0x298b38(0x215)](_0x33c8f9);},_0x1400da[_0x480028(0x22e)][_0x480028(0x21c)]=function(_0x6e0a99){var _0xdaf6e6=_0x480028;return _0x6e0a99==='boolean'||_0x6e0a99===_0xdaf6e6(0x210)||_0x6e0a99===_0xdaf6e6(0x1a1);},_0x1400da['prototype'][_0x480028(0x2a2)]=function(_0x25c3d1){var _0x4e3637=_0x480028;return _0x25c3d1===_0x4e3637(0x280)||_0x25c3d1===_0x4e3637(0x1b6)||_0x25c3d1===_0x4e3637(0x1e0);},_0x1400da['prototype'][_0x480028(0x266)]=function(_0x2fb8d2,_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7){var _0x4a4c41=this;return function(_0x24016b){var _0x3598e1=_0x2f7a,_0x4409c5=_0x7ffd25['node'][_0x3598e1(0x21d)],_0x213789=_0x7ffd25[_0x3598e1(0x1ca)]['index'],_0x5d95fa=_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)];_0x7ffd25[_0x3598e1(0x1ca)]['parent']=_0x4409c5,_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x207)]=typeof _0x36016c=='number'?_0x36016c:_0x24016b,_0x2fb8d2[_0x3598e1(0x28e)](_0x4a4c41['_property'](_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7)),_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)]=_0x5d95fa,_0x7ffd25['node'][_0x3598e1(0x207)]=_0x213789;};},_0x1400da[_0x480028(0x22e)]['_addObjectProperty']=function(_0x464801,_0x147b19,_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52){var _0x22c5a8=_0x480028,_0x4c6cc6=this;return _0x147b19[typeof _0x172cc8!=_0x22c5a8(0x1ff)?'_p_'+_0x172cc8[_0x22c5a8(0x197)]():_0x172cc8]=!0x0,function(_0x5959d5){var _0x5d34b6=_0x22c5a8,_0x9ec58d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x21d)],_0x5bf31d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)],_0x4c6c2e=_0x395403['node']['parent'];_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x9ec58d,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5959d5,_0x464801[_0x5d34b6(0x28e)](_0x4c6cc6['_property'](_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52)),_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x4c6c2e,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5bf31d;};},_0x1400da[_0x480028(0x22e)][_0x480028(0x288)]=function(_0x11a801,_0x23b867,_0x4ead03,_0x584d23,_0x3da8e5){var _0xefecc7=_0x480028,_0x2b5d31=this;_0x3da8e5||(_0x3da8e5=function(_0x44ce3e,_0x136b77){return _0x44ce3e[_0x136b77];});var _0x179bef=_0x4ead03[_0xefecc7(0x197)](),_0x5d1ccf=_0x584d23[_0xefecc7(0x1bf)]||{},_0x55a6cf=_0x584d23[_0xefecc7(0x1b2)],_0x4bc4ca=_0x584d23[_0xefecc7(0x204)];try{var _0x5c1cad=this[_0xefecc7(0x1ab)](_0x11a801),_0x97fd7f=_0x179bef;_0x5c1cad&&_0x97fd7f[0x0]==='\\x27'&&(_0x97fd7f=_0x97fd7f[_0xefecc7(0x2a0)](0x1,_0x97fd7f['length']-0x2));var _0x508636=_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf['_p_'+_0x97fd7f];_0x508636&&(_0x584d23[_0xefecc7(0x1b2)]=_0x584d23['depth']+0x1),_0x584d23[_0xefecc7(0x204)]=!!_0x508636;var _0x46e697=typeof _0x4ead03==_0xefecc7(0x1ff),_0x3d6921={'name':_0x46e697||_0x5c1cad?_0x179bef:this[_0xefecc7(0x1a8)](_0x179bef)};if(_0x46e697&&(_0x3d6921[_0xefecc7(0x1ff)]=!0x0),!(_0x23b867===_0xefecc7(0x1ee)||_0x23b867===_0xefecc7(0x283))){var _0x2bb9ae=this[_0xefecc7(0x250)](_0x11a801,_0x4ead03);if(_0x2bb9ae&&(_0x2bb9ae[_0xefecc7(0x274)]&&(_0x3d6921[_0xefecc7(0x213)]=!0x0),_0x2bb9ae[_0xefecc7(0x20e)]&&!_0x508636&&!_0x584d23[_0xefecc7(0x1f1)]))return _0x3d6921[_0xefecc7(0x1c6)]=!0x0,this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x289f3d;try{_0x289f3d=_0x3da8e5(_0x11a801,_0x4ead03);}catch(_0x4d65b1){return _0x3d6921={'name':_0x179bef,'type':_0xefecc7(0x220),'error':_0x4d65b1[_0xefecc7(0x1f2)]},this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x80fc0e=this[_0xefecc7(0x1ec)](_0x289f3d),_0x2aa496=this[_0xefecc7(0x21c)](_0x80fc0e);if(_0x3d6921[_0xefecc7(0x2a3)]=_0x80fc0e,_0x2aa496)this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x1f2566=_0xefecc7;_0x3d6921[_0x1f2566(0x192)]=_0x289f3d[_0x1f2566(0x26f)](),!_0x508636&&_0x2b5d31[_0x1f2566(0x27e)](_0x80fc0e,_0x3d6921,_0x584d23,{});});else{var _0x1b75d3=_0x584d23[_0xefecc7(0x1ac)]&&_0x584d23[_0xefecc7(0x1fb)]<_0x584d23[_0xefecc7(0x1cc)]&&_0x584d23[_0xefecc7(0x229)][_0xefecc7(0x25a)](_0x289f3d)<0x0&&_0x80fc0e!==_0xefecc7(0x199)&&_0x584d23[_0xefecc7(0x1ce)]<_0x584d23[_0xefecc7(0x216)];_0x1b75d3||_0x584d23['level']<_0x55a6cf||_0x508636?this[_0xefecc7(0x243)](_0x3d6921,_0x289f3d,_0x584d23,_0x508636||{}):this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x31859a=_0xefecc7;_0x80fc0e===_0x31859a(0x19d)||_0x80fc0e===_0x31859a(0x273)||(delete _0x3d6921['value'],_0x3d6921['capped']=!0x0);});}return _0x3d6921;}finally{_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf,_0x584d23[_0xefecc7(0x1b2)]=_0x55a6cf,_0x584d23['isExpressionToEvaluate']=_0x4bc4ca;}},_0x1400da[_0x480028(0x22e)]['_capIfString']=function(_0x56cfc8,_0x4b73c9,_0x5beda9,_0x5ba5ab){var _0x2dacae=_0x480028,_0x419656=_0x5ba5ab[_0x2dacae(0x24c)]||_0x5beda9[_0x2dacae(0x24c)];if((_0x56cfc8==='string'||_0x56cfc8===_0x2dacae(0x1b6))&&_0x4b73c9[_0x2dacae(0x192)]){let _0x3dd19e=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x1f7)];_0x5beda9['allStrLength']+=_0x3dd19e,_0x5beda9[_0x2dacae(0x263)]>_0x5beda9[_0x2dacae(0x23d)]?(_0x4b73c9[_0x2dacae(0x22c)]='',delete _0x4b73c9[_0x2dacae(0x192)]):_0x3dd19e>_0x419656&&(_0x4b73c9[_0x2dacae(0x22c)]=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x2a0)](0x0,_0x419656),delete _0x4b73c9[_0x2dacae(0x192)]);}},_0x1400da['prototype']['_isMap']=function(_0x5e3502){var _0x1a0c00=_0x480028;return!!(_0x5e3502&&_0x46053b[_0x1a0c00(0x22b)]&&this[_0x1a0c00(0x1b0)](_0x5e3502)===_0x1a0c00(0x1bb)&&_0x5e3502['forEach']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1a8)]=function(_0x21eee5){var _0x10b1b5=_0x480028;if(_0x21eee5['match'](/^\\d+$/))return _0x21eee5;var _0x247b29;try{_0x247b29=JSON['stringify'](''+_0x21eee5);}catch{_0x247b29='\\x22'+this[_0x10b1b5(0x1b0)](_0x21eee5)+'\\x22';}return _0x247b29[_0x10b1b5(0x241)](/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)?_0x247b29=_0x247b29[_0x10b1b5(0x2a0)](0x1,_0x247b29[_0x10b1b5(0x1f7)]-0x2):_0x247b29=_0x247b29[_0x10b1b5(0x1c4)](/'/g,'\\x5c\\x27')[_0x10b1b5(0x1c4)](/\\\\"/g,'\\x22')[_0x10b1b5(0x1c4)](/(^"|"$)/g,'\\x27'),_0x247b29;},_0x1400da[_0x480028(0x22e)]['_processTreeNodeResult']=function(_0x18c46a,_0x2d2c24,_0x46f959,_0x315ae0){var _0x3489c0=_0x480028;this[_0x3489c0(0x291)](_0x18c46a,_0x2d2c24),_0x315ae0&&_0x315ae0(),this['_additionalMetadata'](_0x46f959,_0x18c46a),this[_0x3489c0(0x1b8)](_0x18c46a,_0x2d2c24);},_0x1400da['prototype'][_0x480028(0x291)]=function(_0x2d9a6b,_0x4d2640){var _0x5c1f08=_0x480028;this[_0x5c1f08(0x22f)](_0x2d9a6b,_0x4d2640),this['_setNodeQueryPath'](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x28c)](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x26a)](_0x2d9a6b,_0x4d2640);},_0x1400da[_0x480028(0x22e)][_0x480028(0x22f)]=function(_0x579dda,_0x37f488){},_0x1400da[_0x480028(0x22e)][_0x480028(0x254)]=function(_0x540111,_0x55c721){},_0x1400da[_0x480028(0x22e)]['_setNodeLabel']=function(_0x396e3d,_0x43e43f){},_0x1400da[_0x480028(0x22e)]['_isUndefined']=function(_0x3a8caa){return _0x3a8caa===this['_undefined'];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1b8)]=function(_0x1d9bf2,_0x2d8bc1){var _0x5f155c=_0x480028;this[_0x5f155c(0x251)](_0x1d9bf2,_0x2d8bc1),this['_setNodeExpandableState'](_0x1d9bf2),_0x2d8bc1[_0x5f155c(0x221)]&&this[_0x5f155c(0x1cb)](_0x1d9bf2),this[_0x5f155c(0x1e6)](_0x1d9bf2,_0x2d8bc1),this[_0x5f155c(0x22a)](_0x1d9bf2,_0x2d8bc1),this['_cleanNode'](_0x1d9bf2);},_0x1400da['prototype'][_0x480028(0x258)]=function(_0x459db0,_0x2cb720){var _0x482037=_0x480028;try{_0x459db0&&typeof _0x459db0[_0x482037(0x1f7)]==_0x482037(0x1a1)&&(_0x2cb720[_0x482037(0x1f7)]=_0x459db0['length']);}catch{}if(_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1a1)||_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1e0)){if(isNaN(_0x2cb720[_0x482037(0x192)]))_0x2cb720[_0x482037(0x25e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];else switch(_0x2cb720[_0x482037(0x192)]){case Number[_0x482037(0x29b)]:_0x2cb720[_0x482037(0x270)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case Number[_0x482037(0x1f9)]:_0x2cb720[_0x482037(0x19e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case 0x0:this[_0x482037(0x298)](_0x2cb720[_0x482037(0x192)])&&(_0x2cb720[_0x482037(0x1de)]=!0x0);break;}}else _0x2cb720[_0x482037(0x2a3)]===_0x482037(0x199)&&typeof _0x459db0['name']=='string'&&_0x459db0[_0x482037(0x1da)]&&_0x2cb720[_0x482037(0x1da)]&&_0x459db0[_0x482037(0x1da)]!==_0x2cb720[_0x482037(0x1da)]&&(_0x2cb720[_0x482037(0x1e1)]=_0x459db0['name']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x298)]=function(_0x5be350){var _0x418078=_0x480028;return 0x1/_0x5be350===Number[_0x418078(0x1f9)];},_0x1400da['prototype'][_0x480028(0x1cb)]=function(_0x544bf6){var _0x431e54=_0x480028;!_0x544bf6[_0x431e54(0x259)]||!_0x544bf6[_0x431e54(0x259)][_0x431e54(0x1f7)]||_0x544bf6[_0x431e54(0x2a3)]===_0x431e54(0x1ee)||_0x544bf6[_0x431e54(0x2a3)]==='Map'||_0x544bf6[_0x431e54(0x2a3)]==='Set'||_0x544bf6[_0x431e54(0x259)][_0x431e54(0x198)](function(_0x1bb89c,_0x209369){var _0x51b6e5=_0x431e54,_0x38e890=_0x1bb89c[_0x51b6e5(0x1da)][_0x51b6e5(0x191)](),_0x4322f8=_0x209369[_0x51b6e5(0x1da)]['toLowerCase']();return _0x38e890<_0x4322f8?-0x1:_0x38e890>_0x4322f8?0x1:0x0;});},_0x1400da[_0x480028(0x22e)]['_addFunctionsNode']=function(_0x1dc2dc,_0x18c9c5){var _0xe630b0=_0x480028;if(!(_0x18c9c5['noFunctions']||!_0x1dc2dc[_0xe630b0(0x259)]||!_0x1dc2dc[_0xe630b0(0x259)]['length'])){for(var _0x2c6ae9=[],_0x1e6a8a=[],_0x158590=0x0,_0x331e72=_0x1dc2dc[_0xe630b0(0x259)]['length'];_0x158590<_0x331e72;_0x158590++){var _0x72c9eb=_0x1dc2dc[_0xe630b0(0x259)][_0x158590];_0x72c9eb['type']===_0xe630b0(0x199)?_0x2c6ae9['push'](_0x72c9eb):_0x1e6a8a[_0xe630b0(0x28e)](_0x72c9eb);}if(!(!_0x1e6a8a[_0xe630b0(0x1f7)]||_0x2c6ae9[_0xe630b0(0x1f7)]<=0x1)){_0x1dc2dc[_0xe630b0(0x259)]=_0x1e6a8a;var _0x26cc09={'functionsNode':!0x0,'props':_0x2c6ae9};this['_setNodeId'](_0x26cc09,_0x18c9c5),this['_setNodeLabel'](_0x26cc09,_0x18c9c5),this['_setNodeExpandableState'](_0x26cc09),this[_0xe630b0(0x26a)](_0x26cc09,_0x18c9c5),_0x26cc09['id']+='\\x20f',_0x1dc2dc[_0xe630b0(0x259)][_0xe630b0(0x1a7)](_0x26cc09);}}},_0x1400da[_0x480028(0x22e)][_0x480028(0x22a)]=function(_0x2f4a31,_0x1bc775){},_0x1400da['prototype'][_0x480028(0x1ae)]=function(_0x47f217){},_0x1400da[_0x480028(0x22e)][_0x480028(0x1c8)]=function(_0x15baaf){var _0xe0676b=_0x480028;return Array[_0xe0676b(0x1bd)](_0x15baaf)||typeof _0x15baaf=='object'&&this[_0xe0676b(0x1b0)](_0x15baaf)===_0xe0676b(0x1d7);},_0x1400da['prototype'][_0x480028(0x26a)]=function(_0x213ebd,_0x31ed2b){},_0x1400da[_0x480028(0x22e)][_0x480028(0x297)]=function(_0x308675){var _0x5347ac=_0x480028;delete _0x308675[_0x5347ac(0x24e)],delete _0x308675[_0x5347ac(0x214)],delete _0x308675[_0x5347ac(0x1e7)];},_0x1400da[_0x480028(0x22e)][_0x480028(0x28c)]=function(_0x2b6560,_0x505990){};let _0x51d18e=new _0x1400da(),_0x23ed0f={'props':_0x15b25f[_0x480028(0x200)][_0x480028(0x259)]||0x64,'elements':_0x15b25f[_0x480028(0x200)][_0x480028(0x264)]||0x64,'strLength':_0x15b25f[_0x480028(0x200)][_0x480028(0x24c)]||0x400*0x32,'totalStrLength':_0x15b25f['defaultLimits'][_0x480028(0x23d)]||0x400*0x32,'autoExpandLimit':_0x15b25f[_0x480028(0x200)][_0x480028(0x216)]||0x1388,'autoExpandMaxDepth':_0x15b25f[_0x480028(0x200)]['autoExpandMaxDepth']||0xa},_0x549524={'props':_0x15b25f[_0x480028(0x201)]['props']||0x5,'elements':_0x15b25f[_0x480028(0x201)][_0x480028(0x264)]||0x5,'strLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x24c)]||0x100,'totalStrLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x23d)]||0x100*0x3,'autoExpandLimit':_0x15b25f['reducedLimits'][_0x480028(0x216)]||0x1e,'autoExpandMaxDepth':_0x15b25f['reducedLimits']['autoExpandMaxDepth']||0x2};if(_0x5405c3){let _0x154f80=_0x51d18e[_0x480028(0x243)][_0x480028(0x24a)](_0x51d18e);_0x51d18e[_0x480028(0x243)]=function(_0x3b1a73,_0x1ceaea,_0x2bd099,_0x479901){return _0x154f80(_0x3b1a73,_0x5405c3(_0x1ceaea),_0x2bd099,_0x479901);};}function _0x2d37d0(_0x8fd9ea,_0x1de5ce,_0x5df750,_0x237861,_0x13ca42,_0x15e851){var _0x37940d=_0x480028;let _0x1d7e1a,_0x496f44;try{_0x496f44=_0x27e285(),_0x1d7e1a=_0x1ec023[_0x1de5ce],!_0x1d7e1a||_0x496f44-_0x1d7e1a['ts']>_0x597238[_0x37940d(0x202)]['resetWhenQuietMs']&&_0x1d7e1a[_0x37940d(0x1c3)]&&_0x1d7e1a['time']/_0x1d7e1a[_0x37940d(0x1c3)]<_0x597238['perLogpoint'][_0x37940d(0x222)]?(_0x1ec023[_0x1de5ce]=_0x1d7e1a={'count':0x0,'time':0x0,'ts':_0x496f44},_0x1ec023[_0x37940d(0x1fa)]={}):_0x496f44-_0x1ec023[_0x37940d(0x1fa)]['ts']>_0x597238[_0x37940d(0x20d)][_0x37940d(0x26b)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]/_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]<_0x597238[_0x37940d(0x20d)]['resetOnProcessingTimeAverageMs']&&(_0x1ec023[_0x37940d(0x1fa)]={});let _0x4951a0=[],_0x3e9f7a=_0x1d7e1a[_0x37940d(0x1b3)]||_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]?_0x549524:_0x23ed0f,_0x2738c8=_0x3a29a5=>{var _0x23306f=_0x37940d;let _0x4f1fae={};return _0x4f1fae[_0x23306f(0x259)]=_0x3a29a5[_0x23306f(0x259)],_0x4f1fae[_0x23306f(0x264)]=_0x3a29a5['elements'],_0x4f1fae['strLength']=_0x3a29a5['strLength'],_0x4f1fae[_0x23306f(0x23d)]=_0x3a29a5[_0x23306f(0x23d)],_0x4f1fae[_0x23306f(0x216)]=_0x3a29a5[_0x23306f(0x216)],_0x4f1fae[_0x23306f(0x1cc)]=_0x3a29a5['autoExpandMaxDepth'],_0x4f1fae[_0x23306f(0x221)]=!0x1,_0x4f1fae[_0x23306f(0x203)]=!_0x3c6834,_0x4f1fae[_0x23306f(0x1b2)]=0x1,_0x4f1fae[_0x23306f(0x1fb)]=0x0,_0x4f1fae[_0x23306f(0x236)]=_0x23306f(0x1e5),_0x4f1fae[_0x23306f(0x248)]=_0x23306f(0x225),_0x4f1fae[_0x23306f(0x1ac)]=!0x0,_0x4f1fae[_0x23306f(0x229)]=[],_0x4f1fae[_0x23306f(0x1ce)]=0x0,_0x4f1fae[_0x23306f(0x1f1)]=_0x15b25f[_0x23306f(0x1f1)],_0x4f1fae[_0x23306f(0x263)]=0x0,_0x4f1fae['node']={'current':void 0x0,'parent':void 0x0,'index':0x0},_0x4f1fae;};for(var _0x4b2e97=0x0;_0x4b2e97<_0x13ca42[_0x37940d(0x1f7)];_0x4b2e97++)_0x4951a0[_0x37940d(0x28e)](_0x51d18e['serialize']({'timeNode':_0x8fd9ea===_0x37940d(0x26c)||void 0x0},_0x13ca42[_0x4b2e97],_0x2738c8(_0x3e9f7a),{}));if(_0x8fd9ea===_0x37940d(0x1c9)||_0x8fd9ea===_0x37940d(0x232)){let _0x346c79=Error['stackTraceLimit'];try{Error['stackTraceLimit']=0x1/0x0,_0x4951a0[_0x37940d(0x28e)](_0x51d18e[_0x37940d(0x243)]({'stackNode':!0x0},new Error()[_0x37940d(0x28d)],_0x2738c8(_0x3e9f7a),{'strLength':0x1/0x0}));}finally{Error[_0x37940d(0x235)]=_0x346c79;}}return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':_0x4951a0,'id':_0x1de5ce,'context':_0x15e851}]};}catch(_0x51cc7b){return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':[{'type':_0x37940d(0x220),'error':_0x51cc7b&&_0x51cc7b[_0x37940d(0x1f2)]}],'id':_0x1de5ce,'context':_0x15e851}]};}finally{try{if(_0x1d7e1a&&_0x496f44){let _0xc715a7=_0x27e285();_0x1d7e1a[_0x37940d(0x1c3)]++,_0x1d7e1a['time']+=_0x2ce284(_0x496f44,_0xc715a7),_0x1d7e1a['ts']=_0xc715a7,_0x1ec023[_0x37940d(0x1fa)]['count']++,_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]+=_0x2ce284(_0x496f44,_0xc715a7),_0x1ec023[_0x37940d(0x1fa)]['ts']=_0xc715a7,(_0x1d7e1a[_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x1ed)]||_0x1d7e1a[_0x37940d(0x26c)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x205)])&&(_0x1d7e1a[_0x37940d(0x1b3)]=!0x0),(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x20d)][_0x37940d(0x1ed)]||_0x1ec023['hits'][_0x37940d(0x26c)]>_0x597238[_0x37940d(0x20d)]['reduceOnAccumulatedProcessingTimeMs'])&&(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]=!0x0);}}catch{}}}return _0x2d37d0;}function G(_0x492fe0){var _0x3bdc86=_0x195204;if(_0x492fe0&&typeof _0x492fe0==_0x3bdc86(0x1d2)&&_0x492fe0[_0x3bdc86(0x1fe)])switch(_0x492fe0['constructor'][_0x3bdc86(0x1da)]){case'Promise':return _0x492fe0[_0x3bdc86(0x262)](Symbol[_0x3bdc86(0x1e8)])?Promise[_0x3bdc86(0x1af)]():_0x492fe0;case _0x3bdc86(0x267):return Promise[_0x3bdc86(0x1af)]();}return _0x492fe0;}((_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x541733,_0x2b1aaa,_0x23c2d3,_0x5cba40,_0x54ce1d,_0x52d716,_0x2e9a3f)=>{var _0x4e2cb2=_0x195204;if(_0x46d90b[_0x4e2cb2(0x1b1)])return _0x46d90b[_0x4e2cb2(0x1b1)];let _0x51c83d={'consoleLog':()=>{},'consoleTrace':()=>{},'consoleTime':()=>{},'consoleTimeEnd':()=>{},'autoLog':()=>{},'autoLogMany':()=>{},'autoTraceMany':()=>{},'coverage':()=>{},'autoTrace':()=>{},'autoTime':()=>{},'autoTimeEnd':()=>{}};if(!X(_0x46d90b,_0x23c2d3,_0x944af7))return _0x46d90b[_0x4e2cb2(0x1b1)]=_0x51c83d,_0x46d90b[_0x4e2cb2(0x1b1)];let _0x5de43d=b(_0x46d90b),_0x2cd573=_0x5de43d[_0x4e2cb2(0x1b5)],_0x43ec35=_0x5de43d[_0x4e2cb2(0x296)],_0x23eba4=_0x5de43d[_0x4e2cb2(0x21e)],_0x47a525={'hits':{},'ts':{}},_0x4aa0aa=J(_0x46d90b,_0x5cba40,_0x47a525,_0x541733,_0x2e9a3f,_0x944af7===_0x4e2cb2(0x22d)?G:void 0x0),_0xa0f041=(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5)=>{var _0x22e8d7=_0x4e2cb2;let _0x94c34b=_0x46d90b['_console_ninja'];try{return _0x46d90b[_0x22e8d7(0x1b1)]=_0x51c83d,_0x4aa0aa(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5);}finally{_0x46d90b['_console_ninja']=_0x94c34b;}},_0xd643d8=_0x5ea4d9=>{_0x47a525['ts'][_0x5ea4d9]=_0x43ec35();},_0x3f21e5=(_0xa61487,_0x485802)=>{var _0x51a7f7=_0x4e2cb2;let _0x399121=_0x47a525['ts'][_0x485802];if(delete _0x47a525['ts'][_0x485802],_0x399121){let _0x8835f4=_0x2cd573(_0x399121,_0x43ec35());_0x1e263b(_0xa0f041(_0x51a7f7(0x26c),_0xa61487,_0x23eba4(),_0x2cdd94,[_0x8835f4],_0x485802));}},_0x1b6ca3=_0x49d9c0=>{var _0x218214=_0x4e2cb2,_0x2a722c;return _0x944af7==='next.js'&&_0x46d90b[_0x218214(0x1ef)]&&((_0x2a722c=_0x49d9c0==null?void 0x0:_0x49d9c0[_0x218214(0x1b9)])==null?void 0x0:_0x2a722c[_0x218214(0x1f7)])&&(_0x49d9c0[_0x218214(0x1b9)][0x0][_0x218214(0x1ef)]=_0x46d90b[_0x218214(0x1ef)]),_0x49d9c0;};_0x46d90b[_0x4e2cb2(0x1b1)]={'consoleLog':(_0x4cbee9,_0x56a708)=>{var _0x231c1a=_0x4e2cb2;_0x46d90b[_0x231c1a(0x227)][_0x231c1a(0x195)]['name']!==_0x231c1a(0x194)&&_0x1e263b(_0xa0f041(_0x231c1a(0x195),_0x4cbee9,_0x23eba4(),_0x2cdd94,_0x56a708));},'consoleTrace':(_0x1096c3,_0x970cf8)=>{var _0x87f197=_0x4e2cb2,_0x2e0797,_0x58e377;_0x46d90b[_0x87f197(0x227)][_0x87f197(0x195)]['name']!==_0x87f197(0x29e)&&((_0x58e377=(_0x2e0797=_0x46d90b[_0x87f197(0x1ad)])==null?void 0x0:_0x2e0797[_0x87f197(0x209)])!=null&&_0x58e377['node']&&(_0x46d90b['_ninjaIgnoreNextError']=!0x0),_0x1e263b(_0x1b6ca3(_0xa0f041(_0x87f197(0x1c9),_0x1096c3,_0x23eba4(),_0x2cdd94,_0x970cf8))));},'consoleError':(_0xf9c7a3,_0x2c33a5)=>{var _0x285f3a=_0x4e2cb2;_0x46d90b[_0x285f3a(0x1e4)]=!0x0,_0x1e263b(_0x1b6ca3(_0xa0f041('error',_0xf9c7a3,_0x23eba4(),_0x2cdd94,_0x2c33a5)));},'consoleTime':_0x49fcdc=>{_0xd643d8(_0x49fcdc);},'consoleTimeEnd':(_0x505a0f,_0x1f60c4)=>{_0x3f21e5(_0x1f60c4,_0x505a0f);},'autoLog':(_0x5c35cd,_0x5ac416)=>{var _0x5789f2=_0x4e2cb2;_0x1e263b(_0xa0f041(_0x5789f2(0x195),_0x5ac416,_0x23eba4(),_0x2cdd94,[_0x5c35cd]));},'autoLogMany':(_0x115ddb,_0x27f653)=>{_0x1e263b(_0xa0f041('log',_0x115ddb,_0x23eba4(),_0x2cdd94,_0x27f653));},'autoTrace':(_0x19e9d3,_0x214c77)=>{var _0x35920e=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x35920e(0x1c9),_0x214c77,_0x23eba4(),_0x2cdd94,[_0x19e9d3])));},'autoTraceMany':(_0x3bf161,_0x40768a)=>{var _0x104e74=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x104e74(0x1c9),_0x3bf161,_0x23eba4(),_0x2cdd94,_0x40768a)));},'autoTime':(_0x5113a9,_0x24fcdd,_0xa5feee)=>{_0xd643d8(_0xa5feee);},'autoTimeEnd':(_0x35645f,_0x3a39d6,_0x1f90b8)=>{_0x3f21e5(_0x3a39d6,_0x1f90b8);},'coverage':_0xc6a019=>{var _0x4a0e3e=_0x4e2cb2;_0x1e263b({'method':_0x4a0e3e(0x217),'version':_0x541733,'args':[{'id':_0xc6a019}]});}};let _0x1e263b=H(_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x54ce1d,_0x52d716),_0x2cdd94=_0x46d90b[_0x4e2cb2(0x294)];return _0x46d90b[_0x4e2cb2(0x1b1)];})(globalThis,_0x195204(0x1bc),_0x195204(0x295),"/Users/mac/.vscode/extensions/wallabyjs.console-ninja-1.0.549/node_modules",_0x195204(0x239),_0x195204(0x28f),_0x195204(0x1b7),_0x195204(0x1aa),_0x195204(0x1cf),_0x195204(0x261),'1',_0x195204(0x1f8));`);
  } catch (e) {
  }
}
function oo_tr$2(i, ...v) {
  try {
    oo_cm$3().consoleTrace(i, v);
  } catch (e) {
  }
  return v;
}

let _hash;
function getHash() {
  if (!_hash) {
    const options = useRuntimeConfig().hash?.scrypt;
    const scrypt = new Scrypt(options);
    _hash = new Hash(scrypt);
  }
  return _hash;
}
async function hashPassword(password) {
  return await getHash().make(password);
}
async function verifyPassword(hashedPassword, plainPassword) {
  return await getHash().verify(hashedPassword, plainPassword);
}

const _0BBZse_P99o_YiQxpxirqHP7PpYzpYiMP_GabF62SnQ = defineNitroPlugin(async () => {
  const sql = useSqlite();
  await sql.batch([
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      nom TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS demandes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      telephone TEXT NOT NULL,
      email TEXT,
      activite TEXT,
      message TEXT NOT NULL,
      sujet TEXT,
      page TEXT,
      statut TEXT NOT NULL DEFAULT 'nouveau',
      notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS demandes_statut ON demandes (statut)`,
    `CREATE INDEX IF NOT EXISTS demandes_created ON demandes (created_at)`,
    `CREATE TABLE IF NOT EXISTS pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      titre TEXT NOT NULL,
      description TEXT,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS page_sections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id INTEGER NOT NULL,
      nom TEXT NOT NULL,
      type TEXT NOT NULL,
      ordre INTEGER NOT NULL DEFAULT 0,
      contenu TEXT,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS page_assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_section_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      url TEXT NOT NULL,
      alt TEXT,
      titre TEXT,
      ordre INTEGER NOT NULL DEFAULT 0,
      uploaded_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS page_sections_page_id ON page_sections (page_id)`,
    `CREATE INDEX IF NOT EXISTS page_assets_section_id ON page_assets (page_section_id)`,
    `CREATE TABLE IF NOT EXISTS section_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id TEXT NOT NULL,
      section_name TEXT NOT NULL,
      user_id INTEGER NOT NULL,
      change_type TEXT NOT NULL,
      field_name TEXT,
      old_value TEXT,
      new_value TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS section_history_page ON section_history (page_id, section_name)`,
    `CREATE TABLE IF NOT EXISTS section_contenus (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id TEXT NOT NULL,
      section TEXT NOT NULL,
      contenu TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE UNIQUE INDEX IF NOT EXISTS section_contenus_unique ON section_contenus (page_id, section)`
  ], "write");
  console.info(...oo_tr$1(`2355650970_86_2_86_62_9`, `[acogim] Base SQLite pr\xEAte : ${cheminBase()}`));
  {
    const db = useDb();
    const [{ total }] = await db.select({ total: count() }).from(users);
    if (total === 0) {
      const passwordHash = await hashPassword("root1234");
      await db.insert(users).values({
        nom: "Test",
        email: "test@test.com",
        passwordHash,
        role: "admin",
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      console.info(...oo_tr$1(`2355650970_102_6_102_80_9`, "[acogim] \u{1F464} Compte de test cr\xE9\xE9 : test@test.com / root1234"));
    }
  }
});
function oo_cm$2() {
  try {
    return (0, eval)("globalThis._console_ninja") || (0, eval)(`/* https://github.com/wallabyjs/console-ninja#how-does-it-work */'use strict';var _0x195204=_0x2f7a;(function(_0x2268f0,_0x1160cd){var _0x5cfd2e=_0x2f7a,_0x6da605=_0x2268f0();while(!![]){try{var _0x4d77eb=parseInt(_0x5cfd2e(0x253))/0x1+-parseInt(_0x5cfd2e(0x285))/0x2+parseInt(_0x5cfd2e(0x282))/0x3*(-parseInt(_0x5cfd2e(0x265))/0x4)+-parseInt(_0x5cfd2e(0x256))/0x5+-parseInt(_0x5cfd2e(0x24f))/0x6*(parseInt(_0x5cfd2e(0x1b4))/0x7)+parseInt(_0x5cfd2e(0x19a))/0x8+parseInt(_0x5cfd2e(0x279))/0x9;if(_0x4d77eb===_0x1160cd)break;else _0x6da605['push'](_0x6da605['shift']());}catch(_0x15bd09){_0x6da605['push'](_0x6da605['shift']());}}}(_0x4732,0x57eea));function z(_0x14ed5f,_0x51ee36,_0x2d3c37,_0x3fb11b,_0x583ae2,_0x404d54){var _0x2582e3=_0x2f7a,_0x26cf22,_0x1f9def,_0x43cb64,_0x392afa;this[_0x2582e3(0x20d)]=_0x14ed5f,this[_0x2582e3(0x1fd)]=_0x51ee36,this[_0x2582e3(0x277)]=_0x2d3c37,this[_0x2582e3(0x290)]=_0x3fb11b,this[_0x2582e3(0x1ea)]=_0x583ae2,this[_0x2582e3(0x233)]=_0x404d54,this['_allowedToSend']=!0x0,this[_0x2582e3(0x1a6)]=!0x0,this[_0x2582e3(0x271)]=!0x1,this['_connecting']=!0x1,this[_0x2582e3(0x247)]=((_0x1f9def=(_0x26cf22=_0x14ed5f[_0x2582e3(0x1ad)])==null?void 0x0:_0x26cf22[_0x2582e3(0x287)])==null?void 0x0:_0x1f9def[_0x2582e3(0x211)])==='edge',this[_0x2582e3(0x206)]=!((_0x392afa=(_0x43cb64=this[_0x2582e3(0x20d)][_0x2582e3(0x1ad)])==null?void 0x0:_0x43cb64['versions'])!=null&&_0x392afa[_0x2582e3(0x1ca)])&&!this[_0x2582e3(0x247)],this['_WebSocketClass']=null,this[_0x2582e3(0x1f4)]=0x0,this[_0x2582e3(0x1fc)]=0x14,this['_webSocketErrorDocsLink']=_0x2582e3(0x218),this['_sendErrorMessage']=(this['_inBrowser']?_0x2582e3(0x276):'Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20restarting\\x20the\\x20process\\x20may\\x20help;\\x20also\\x20see\\x20')+this['_webSocketErrorDocsLink'];}z[_0x195204(0x22e)]['getWebSocketClass']=async function(){var _0x3295b5=_0x195204,_0x24b844,_0x57d7f7;if(this['_WebSocketClass'])return this[_0x3295b5(0x228)];let _0x629df9;if(this['_inBrowser']||this[_0x3295b5(0x247)])_0x629df9=this[_0x3295b5(0x20d)][_0x3295b5(0x1dc)];else{if((_0x24b844=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])!=null&&_0x24b844[_0x3295b5(0x224)])_0x629df9=(_0x57d7f7=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])==null?void 0x0:_0x57d7f7[_0x3295b5(0x224)];else try{_0x629df9=(await new Function('path',_0x3295b5(0x1d6),_0x3295b5(0x290),_0x3295b5(0x26e))(await(0x0,eval)(_0x3295b5(0x1c5)),await(0x0,eval)(_0x3295b5(0x231)),this[_0x3295b5(0x290)]))['default'];}catch{try{_0x629df9=require(require(_0x3295b5(0x226))[_0x3295b5(0x29c)](this[_0x3295b5(0x290)],'ws'));}catch{throw new Error(_0x3295b5(0x1c0));}}}return this[_0x3295b5(0x228)]=_0x629df9,_0x629df9;},z[_0x195204(0x22e)][_0x195204(0x21f)]=function(){var _0x2034ab=_0x195204;this[_0x2034ab(0x23c)]||this[_0x2034ab(0x271)]||this[_0x2034ab(0x1f4)]>=this['_maxConnectAttemptCount']||(this['_allowedToConnectOnSend']=!0x1,this[_0x2034ab(0x23c)]=!0x0,this['_connectAttemptCount']++,this[_0x2034ab(0x19b)]=new Promise((_0x37933c,_0x100663)=>{var _0x5afa1c=_0x2034ab;this[_0x5afa1c(0x1ba)]()[_0x5afa1c(0x28a)](_0xef4ab9=>{var _0x408af7=_0x5afa1c;let _0x241d0e=new _0xef4ab9(_0x408af7(0x1cd)+(!this[_0x408af7(0x206)]&&this[_0x408af7(0x1ea)]?_0x408af7(0x237):this[_0x408af7(0x1fd)])+':'+this[_0x408af7(0x277)]);_0x241d0e[_0x408af7(0x27c)]=()=>{var _0x577ad2=_0x408af7;this['_allowedToSend']=!0x1,this[_0x577ad2(0x1be)](_0x241d0e),this[_0x577ad2(0x20f)](),_0x100663(new Error(_0x577ad2(0x24b)));},_0x241d0e[_0x408af7(0x1d1)]=()=>{var _0x19decb=_0x408af7;this['_inBrowser']||_0x241d0e[_0x19decb(0x244)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)](),_0x37933c(_0x241d0e);},_0x241d0e[_0x408af7(0x252)]=()=>{var _0xe9b6a9=_0x408af7;this[_0xe9b6a9(0x1a6)]=!0x0,this[_0xe9b6a9(0x1be)](_0x241d0e),this[_0xe9b6a9(0x20f)]();},_0x241d0e[_0x408af7(0x1d0)]=_0x4f9852=>{var _0x5ae3f3=_0x408af7;try{if(!(_0x4f9852!=null&&_0x4f9852['data'])||!this[_0x5ae3f3(0x233)])return;let _0x5298e2=JSON['parse'](_0x4f9852['data']);this[_0x5ae3f3(0x233)](_0x5298e2[_0x5ae3f3(0x284)],_0x5298e2[_0x5ae3f3(0x1b9)],this[_0x5ae3f3(0x20d)],this['_inBrowser']);}catch{}};})[_0x5afa1c(0x28a)](_0x33dd85=>(this[_0x5afa1c(0x271)]=!0x0,this[_0x5afa1c(0x23c)]=!0x1,this[_0x5afa1c(0x1a6)]=!0x1,this[_0x5afa1c(0x255)]=!0x0,this['_connectAttemptCount']=0x0,_0x33dd85))[_0x5afa1c(0x1dd)](_0x3f8758=>(this['_connected']=!0x1,this['_connecting']=!0x1,console[_0x5afa1c(0x1e9)](_0x5afa1c(0x23e)+this[_0x5afa1c(0x28b)]),_0x100663(new Error(_0x5afa1c(0x242)+(_0x3f8758&&_0x3f8758[_0x5afa1c(0x1f2)])))));}));},z[_0x195204(0x22e)]['_disposeWebsocket']=function(_0x2afd99){var _0x1f67d5=_0x195204;this[_0x1f67d5(0x271)]=!0x1,this[_0x1f67d5(0x23c)]=!0x1;try{_0x2afd99[_0x1f67d5(0x252)]=null,_0x2afd99['onerror']=null,_0x2afd99[_0x1f67d5(0x1d1)]=null;}catch{}try{_0x2afd99['readyState']<0x2&&_0x2afd99[_0x1f67d5(0x1a4)]();}catch{}},z[_0x195204(0x22e)][_0x195204(0x20f)]=function(){var _0xdd8ee2=_0x195204;clearTimeout(this['_reconnectTimeout']),!(this[_0xdd8ee2(0x1f4)]>=this[_0xdd8ee2(0x1fc)])&&(this[_0xdd8ee2(0x1a3)]=setTimeout(()=>{var _0x455155=_0xdd8ee2,_0x20fb82;this[_0x455155(0x271)]||this[_0x455155(0x23c)]||(this[_0x455155(0x21f)](),(_0x20fb82=this[_0x455155(0x19b)])==null||_0x20fb82['catch'](()=>this[_0x455155(0x20f)]()));},0x1f4),this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]&&this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]());},z[_0x195204(0x22e)][_0x195204(0x208)]=async function(_0x130e82){var _0xe33732=_0x195204;try{if(!this[_0xe33732(0x255)])return;this[_0xe33732(0x1a6)]&&this['_connectToHostNow'](),(await this[_0xe33732(0x19b)])['send'](JSON[_0xe33732(0x25d)](_0x130e82));}catch(_0x14c437){this[_0xe33732(0x193)]?console[_0xe33732(0x1e9)](this['_sendErrorMessage']+':\\x20'+(_0x14c437&&_0x14c437[_0xe33732(0x1f2)])):(this[_0xe33732(0x193)]=!0x0,console[_0xe33732(0x1e9)](this[_0xe33732(0x19f)]+':\\x20'+(_0x14c437&&_0x14c437['message']),_0x130e82)),this[_0xe33732(0x255)]=!0x1,this[_0xe33732(0x20f)]();}};function H(_0x383215,_0x4c07fb,_0x332f80,_0x4b3e5c,_0x540ed6,_0x1d475b,_0x291d95,_0x185936=ne){var _0x3986dc=_0x195204;let _0x1f3d8b=_0x332f80[_0x3986dc(0x289)](',')[_0x3986dc(0x260)](_0x136526=>{var _0x405e2e=_0x3986dc,_0x3b8756,_0x26d4b8,_0x4026ea,_0x2e5b3c,_0x718fb2,_0x15bcaa,_0x5aaab2,_0x42e51e;try{if(!_0x383215[_0x405e2e(0x294)]){let _0x444e32=((_0x26d4b8=(_0x3b8756=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x3b8756[_0x405e2e(0x209)])==null?void 0x0:_0x26d4b8[_0x405e2e(0x1ca)])||((_0x2e5b3c=(_0x4026ea=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x4026ea[_0x405e2e(0x287)])==null?void 0x0:_0x2e5b3c[_0x405e2e(0x211)])===_0x405e2e(0x27b);(_0x540ed6==='next.js'||_0x540ed6===_0x405e2e(0x1d8)||_0x540ed6===_0x405e2e(0x27a)||_0x540ed6===_0x405e2e(0x1a0))&&(_0x540ed6+=_0x444e32?'\\x20server':_0x405e2e(0x1c7));let _0x50ae7a='';_0x540ed6===_0x405e2e(0x223)&&(_0x50ae7a=(((_0x5aaab2=(_0x15bcaa=(_0x718fb2=_0x383215[_0x405e2e(0x1f0)])==null?void 0x0:_0x718fb2[_0x405e2e(0x1d4)])==null?void 0x0:_0x15bcaa[_0x405e2e(0x190)])==null?void 0x0:_0x5aaab2['osName'])||_0x405e2e(0x268))[_0x405e2e(0x191)](),_0x50ae7a&&(_0x540ed6+='\\x20'+_0x50ae7a,(_0x50ae7a===_0x405e2e(0x1eb)||_0x50ae7a===_0x405e2e(0x268)&&((_0x42e51e=_0x383215[_0x405e2e(0x272)])==null?void 0x0:_0x42e51e['hostname'])===_0x405e2e(0x1a9))&&(_0x4c07fb=_0x405e2e(0x1a9)))),_0x383215[_0x405e2e(0x294)]={'id':+new Date(),'tool':_0x540ed6},_0x291d95&&_0x540ed6&&!_0x444e32&&(_0x50ae7a?console[_0x405e2e(0x195)](_0x405e2e(0x1d9)+_0x50ae7a+_0x405e2e(0x20a)):console['log']('%c\\x20Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20'+(_0x540ed6[_0x405e2e(0x230)](0x0)['toUpperCase']()+_0x540ed6['substr'](0x1))+',',_0x405e2e(0x20b),_0x405e2e(0x1d5)));}let _0x10d137=new z(_0x383215,_0x4c07fb,_0x136526,_0x4b3e5c,_0x1d475b,_0x185936);return _0x10d137[_0x405e2e(0x208)][_0x405e2e(0x24a)](_0x10d137);}catch(_0x26659e){return console[_0x405e2e(0x1e9)](_0x405e2e(0x1a5),_0x26659e&&_0x26659e[_0x405e2e(0x1f2)]),()=>{};}});return _0x2fe3bb=>_0x1f3d8b[_0x3986dc(0x20c)](_0x17fa01=>_0x17fa01(_0x2fe3bb));}function ne(_0x53c288,_0x55ea24,_0x35c370,_0x2f251c){_0x2f251c&&_0x53c288==='reload'&&_0x35c370['location']['reload']();}function b(_0x4ef60e){var _0x95bf43=_0x195204,_0x43cdbd,_0x1bdc1e;let _0x3006d1=function(_0x2c774a,_0xc85294){return _0xc85294-_0x2c774a;},_0x1f9fc9;if(_0x4ef60e[_0x95bf43(0x292)])_0x1f9fc9=function(){return _0x4ef60e['performance']['now']();};else{if(_0x4ef60e[_0x95bf43(0x1ad)]&&_0x4ef60e[_0x95bf43(0x1ad)][_0x95bf43(0x238)]&&((_0x1bdc1e=(_0x43cdbd=_0x4ef60e[_0x95bf43(0x1ad)])==null?void 0x0:_0x43cdbd[_0x95bf43(0x287)])==null?void 0x0:_0x1bdc1e[_0x95bf43(0x211)])!==_0x95bf43(0x27b))_0x1f9fc9=function(){var _0x32b222=_0x95bf43;return _0x4ef60e[_0x32b222(0x1ad)][_0x32b222(0x238)]();},_0x3006d1=function(_0x1b6a9b,_0x1c5c3b){return 0x3e8*(_0x1c5c3b[0x0]-_0x1b6a9b[0x0])+(_0x1c5c3b[0x1]-_0x1b6a9b[0x1])/0xf4240;};else try{let {performance:_0x5bfdf4}=require(_0x95bf43(0x281));_0x1f9fc9=function(){var _0x3e3150=_0x95bf43;return _0x5bfdf4[_0x3e3150(0x21e)]();};}catch{_0x1f9fc9=function(){return+new Date();};}}return{'elapsed':_0x3006d1,'timeStamp':_0x1f9fc9,'now':()=>Date[_0x95bf43(0x21e)]()};}function X(_0x5f07b9,_0x33ce5a,_0x2be0b2){var _0x35db8a=_0x195204,_0x3b58c7,_0x180682,_0x88021a,_0x2bd326,_0x2045ed,_0x206c43,_0x4adb41;if(_0x5f07b9['_consoleNinjaAllowedToStart']!==void 0x0)return _0x5f07b9[_0x35db8a(0x29a)];let _0x33ae43=((_0x180682=(_0x3b58c7=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x3b58c7[_0x35db8a(0x209)])==null?void 0x0:_0x180682['node'])||((_0x2bd326=(_0x88021a=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x88021a[_0x35db8a(0x287)])==null?void 0x0:_0x2bd326['NEXT_RUNTIME'])==='edge',_0x32aa86=!!(_0x2be0b2===_0x35db8a(0x223)&&((_0x2045ed=_0x5f07b9[_0x35db8a(0x1f0)])==null?void 0x0:_0x2045ed['modules']));function _0x5cf67b(_0x269e80){var _0x2a330a=_0x35db8a;if(_0x269e80[_0x2a330a(0x246)]('/')&&_0x269e80[_0x2a330a(0x1df)]('/')){let _0x86d309=new RegExp(_0x269e80[_0x2a330a(0x27f)](0x1,-0x1));return _0x217907=>_0x86d309[_0x2a330a(0x26d)](_0x217907);}else{if(_0x269e80[_0x2a330a(0x24d)]('*')||_0x269e80[_0x2a330a(0x24d)]('?')){let _0x51dcd8=new RegExp('^'+_0x269e80['replace'](/\\./g,String[_0x2a330a(0x219)](0x5c)+'.')[_0x2a330a(0x1c4)](/\\*/g,'.*')[_0x2a330a(0x1c4)](/\\?/g,'.')+String[_0x2a330a(0x219)](0x24));return _0xd00967=>_0x51dcd8[_0x2a330a(0x26d)](_0xd00967);}else return _0xf2c7c7=>_0xf2c7c7===_0x269e80;}}let _0x509c50=_0x33ce5a[_0x35db8a(0x260)](_0x5cf67b);return _0x5f07b9[_0x35db8a(0x29a)]=_0x33ae43||!_0x33ce5a,!_0x5f07b9[_0x35db8a(0x29a)]&&((_0x206c43=_0x5f07b9[_0x35db8a(0x272)])==null?void 0x0:_0x206c43['hostname'])&&(_0x5f07b9[_0x35db8a(0x29a)]=_0x509c50[_0x35db8a(0x29f)](_0x1408cd=>_0x1408cd(_0x5f07b9[_0x35db8a(0x272)][_0x35db8a(0x269)]))),_0x32aa86&&!_0x5f07b9[_0x35db8a(0x29a)]&&!((_0x4adb41=_0x5f07b9[_0x35db8a(0x272)])!=null&&_0x4adb41[_0x35db8a(0x269)])&&(_0x5f07b9[_0x35db8a(0x29a)]=!0x0),_0x5f07b9['_consoleNinjaAllowedToStart'];}function _0x4732(){var _0x57b35a=['origin','expo','resolveGetters','message','parent','_connectAttemptCount','[object\\x20BigInt]','_getOwnPropertySymbols','length',{"resolveGetters":false,"defaultLimits":{"props":100,"elements":100,"strLength":51200,"totalStrLength":51200,"autoExpandLimit":5000,"autoExpandMaxDepth":10},"reducedLimits":{"props":5,"elements":5,"strLength":256,"totalStrLength":768,"autoExpandLimit":30,"autoExpandMaxDepth":2},"reducePolicy":{"perLogpoint":{"reduceOnCount":50,"reduceOnAccumulatedProcessingTimeMs":100,"resetWhenQuietMs":500,"resetOnProcessingTimeAverageMs":100},"global":{"reduceOnCount":1000,"reduceOnAccumulatedProcessingTimeMs":300,"resetWhenQuietMs":50,"resetOnProcessingTimeAverageMs":100}}},'NEGATIVE_INFINITY','hits','level','_maxConnectAttemptCount','host','constructor','symbol','defaultLimits','reducedLimits','perLogpoint','noFunctions','isExpressionToEvaluate','reduceOnAccumulatedProcessingTimeMs','_inBrowser','index','send','versions',',\\x20see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','background:\\x20rgb(30,30,30);\\x20color:\\x20rgb(255,213,92)','forEach','global','get','_attemptToReconnectShortly','string','NEXT_RUNTIME','_Symbol','setter','_hasSetOnItsPath','call','autoExpandLimit','coverage','https://tinyurl.com/37x8b79t','fromCharCode','_p_name','getOwnPropertySymbols','_isPrimitiveType','current','now','_connectToHostNow','unknown','sortProps','resetOnProcessingTimeAverageMs','react-native','_WebSocket','root_exp','path','console','_WebSocketClass','autoExpandPreviousObjects','_addLoadNode','Map','capped','next.js','prototype','_setNodeId','charAt','import(\\x27url\\x27)','error','eventReceivedCallback','Buffer','stackTraceLimit','expId','gateway.docker.internal','hrtime','nuxt','getOwnPropertyNames','getOwnPropertyDescriptor','_connecting','totalStrLength','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host,\\x20see\\x20','cappedElements','ninjaSuppressConsole','match','failed\\x20to\\x20connect\\x20to\\x20host:\\x20','serialize','_socket','_addObjectProperty','startsWith','_inNextEdge','rootExpression','HTMLAllCollection','bind','logger\\x20websocket\\x20error','strLength','includes','_hasSymbolPropertyOnItsPath','6GzjAam','_getOwnPropertyDescriptor','_setNodeLabel','onclose','458120YlgFGP','_setNodeQueryPath','_allowedToSend','736020DMURMB','concat','_additionalMetadata','props','indexOf','[object\\x20Date]','_dateToString','stringify','nan','unref','map','','hasOwnProperty','allStrLength','elements','8EffjFl','_addProperty','bound\\x20Promise','emulator','hostname','_setNodePermissions','resetWhenQuietMs','time','test','return\\x20import(url.pathToFileURL(path.join(nodeModules,\\x20\\x27ws/index.js\\x27)).toString());','valueOf','positiveInfinity','_connected','location','undefined','set','reducePolicy','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20refreshing\\x20the\\x20page\\x20may\\x20help;\\x20also\\x20see\\x20','port','bigint','4171095QHrWTK','astro','edge','onerror','_numberRegExp','_capIfString','slice','Boolean','perf_hooks','1054653YHMtUn','Error','method','493456GFKZLF','date','env','_property','split','then','_webSocketErrorDocsLink','_setNodeExpressionPath','stack','push','1.0.0','nodeModules','_treeNodePropertiesBeforeFullValue','performance','_p_length','_console_ninja_session','50857','timeStamp','_cleanNode','_isNegativeZero','_regExpToString','_consoleNinjaAllowedToStart','POSITIVE_INFINITY','join','_processTreeNodeResult','disabledTrace','some','substr','cappedProps','_isPrimitiveWrapperType','type','ExpoDevice','toLowerCase','value','_extendedWarning','disabledLog','log','Set','toString','sort','function','4858624aZjXPR','_ws','_getOwnPropertyNames','null','negativeInfinity','_sendErrorMessage','angular','number','_keyStrRegExp','_reconnectTimeout','close','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host','_allowedToConnectOnSend','unshift','_propertyName','10.0.2.2',["localhost","127.0.0.1","example.cypress.io","10.0.2.2","K2A.local","169.254.9.6"],'_isMap','autoExpand','process','_setNodeExpandableState','resolve','_objectToString','_console_ninja','depth','reduceLimits','501893ctwFSx','elapsed','String','1796157782688','_treeNodePropertiesAfterFullValue','args','getWebSocketClass','[object\\x20Map]','127.0.0.1','isArray','_disposeWebsocket','expressionsToEvaluate','failed\\x20to\\x20find\\x20and\\x20load\\x20WebSocket','_p_','_HTMLAllCollection','count','replace','import(\\x27path\\x27)','getter','\\x20browser','_isArray','trace','node','_sortProps','autoExpandMaxDepth','ws://','autoExpandPropertyCount','','onmessage','onopen','object','_blacklistedProperty','modules','see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','url','[object\\x20Array]','remix','Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','name','_quotedRegExp','WebSocket','catch','negativeZero','endsWith','Number','funcName','RegExp','_isSet','_ninjaIgnoreNextError','root_exp_id','_addFunctionsNode','_hasMapOnItsPath','iterator','warn','dockerizedApp','android','_type','reduceOnCount','array'];_0x4732=function(){return _0x57b35a;};return _0x4732();}function _0x2f7a(_0xeb906c,_0x4f3b8c){var _0x47323d=_0x4732();return _0x2f7a=function(_0x2f7a41,_0x41e614){_0x2f7a41=_0x2f7a41-0x190;var _0x866696=_0x47323d[_0x2f7a41];return _0x866696;},_0x2f7a(_0xeb906c,_0x4f3b8c);}function J(_0x46053b,_0x3c6834,_0x1ec023,_0x48c184,_0x15b25f,_0x5405c3){var _0x480028=_0x195204;_0x46053b=_0x46053b,_0x3c6834=_0x3c6834,_0x1ec023=_0x1ec023,_0x48c184=_0x48c184,_0x15b25f=_0x15b25f,_0x15b25f=_0x15b25f||{},_0x15b25f['defaultLimits']=_0x15b25f['defaultLimits']||{},_0x15b25f[_0x480028(0x201)]=_0x15b25f[_0x480028(0x201)]||{},_0x15b25f[_0x480028(0x275)]=_0x15b25f[_0x480028(0x275)]||{},_0x15b25f['reducePolicy'][_0x480028(0x202)]=_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]||{},_0x15b25f['reducePolicy']['global']=_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]||{};let _0x597238={'perLogpoint':{'reduceOnCount':_0x15b25f[_0x480028(0x275)]['perLogpoint'][_0x480028(0x1ed)]||0x32,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x205)]||0x64,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x26b)]||0x1f4,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]['resetOnProcessingTimeAverageMs']||0x64},'global':{'reduceOnCount':_0x15b25f['reducePolicy']['global']['reduceOnCount']||0x3e8,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)]['global'][_0x480028(0x205)]||0x12c,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)][_0x480028(0x26b)]||0x32,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]['resetOnProcessingTimeAverageMs']||0x64}},_0x2b7264=b(_0x46053b),_0x2ce284=_0x2b7264[_0x480028(0x1b5)],_0x27e285=_0x2b7264['timeStamp'];function _0x1400da(){var _0x1d7e58=_0x480028;this[_0x1d7e58(0x1a2)]=/^(?!(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$)[_$a-zA-Z\\xA0-\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*$/,this[_0x1d7e58(0x27d)]=/^(0|[1-9][0-9]*)$/,this[_0x1d7e58(0x1db)]=/'([^\\\\']|\\\\')*'/,this['_undefined']=_0x46053b['undefined'],this[_0x1d7e58(0x1c2)]=_0x46053b['HTMLAllCollection'],this[_0x1d7e58(0x250)]=Object[_0x1d7e58(0x23b)],this[_0x1d7e58(0x19c)]=Object[_0x1d7e58(0x23a)],this[_0x1d7e58(0x212)]=_0x46053b['Symbol'],this[_0x1d7e58(0x299)]=RegExp[_0x1d7e58(0x22e)]['toString'],this[_0x1d7e58(0x25c)]=Date[_0x1d7e58(0x22e)]['toString'];}_0x1400da['prototype'][_0x480028(0x243)]=function(_0xae9d3b,_0x3b959b,_0xf9d778,_0x5d8962){var _0x1af0b7=_0x480028,_0x3bd69a=this,_0x30a1e1=_0xf9d778[_0x1af0b7(0x1ac)];function _0x2f6616(_0x51d802,_0x4a66bf,_0x4062d0){var _0x1afe04=_0x1af0b7;_0x4a66bf['type']=_0x1afe04(0x220),_0x4a66bf[_0x1afe04(0x232)]=_0x51d802['message'],_0x4af4b4=_0x4062d0[_0x1afe04(0x1ca)][_0x1afe04(0x21d)],_0x4062d0[_0x1afe04(0x1ca)]['current']=_0x4a66bf,_0x3bd69a[_0x1afe04(0x291)](_0x4a66bf,_0x4062d0);}let _0x23e75c,_0x363645,_0x50fc73=_0x46053b['ninjaSuppressConsole'];_0x46053b['ninjaSuppressConsole']=!0x0,_0x46053b['console']&&(_0x23e75c=_0x46053b[_0x1af0b7(0x227)]['error'],_0x363645=_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)],_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=function(){}),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=function(){}));try{try{_0xf9d778[_0x1af0b7(0x1fb)]++,_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x229)][_0x1af0b7(0x28e)](_0x3b959b);var _0xcb7b74,_0x1801e6,_0x1c7499,_0x1a166a,_0xfeca43=[],_0xf7f634=[],_0x12da57,_0xee3f5=this[_0x1af0b7(0x1ec)](_0x3b959b),_0x41131d=_0xee3f5==='array',_0x1a412=!0x1,_0x59ea35=_0xee3f5===_0x1af0b7(0x199),_0x30516b=this[_0x1af0b7(0x21c)](_0xee3f5),_0x1bbe50=this[_0x1af0b7(0x2a2)](_0xee3f5),_0x1de2db=_0x30516b||_0x1bbe50,_0x1e5eae={},_0x2af45a=0x0,_0x369066=!0x1,_0x4af4b4,_0x45f307=/^(([1-9]{1}[0-9]*)|0)$/;if(_0xf9d778[_0x1af0b7(0x1b2)]){if(_0x41131d){if(_0x1801e6=_0x3b959b[_0x1af0b7(0x1f7)],_0x1801e6>_0xf9d778[_0x1af0b7(0x264)]){for(_0x1c7499=0x0,_0x1a166a=_0xf9d778[_0x1af0b7(0x264)],_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a['_addProperty'](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));_0xae9d3b[_0x1af0b7(0x23f)]=!0x0;}else{for(_0x1c7499=0x0,_0x1a166a=_0x1801e6,_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x266)](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));}_0xf9d778[_0x1af0b7(0x1ce)]+=_0xf7f634[_0x1af0b7(0x1f7)];}if(!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&!_0x30516b&&_0xee3f5!==_0x1af0b7(0x1b6)&&_0xee3f5!==_0x1af0b7(0x234)&&_0xee3f5!=='bigint'){var _0x2e7dfd=_0x5d8962[_0x1af0b7(0x259)]||_0xf9d778['props'];if(this[_0x1af0b7(0x1e3)](_0x3b959b)?(_0xcb7b74=0x0,_0x3b959b[_0x1af0b7(0x20c)](function(_0x940011){var _0x34a06c=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x34a06c(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x34a06c(0x204)]&&_0xf9d778[_0x34a06c(0x1ac)]&&_0xf9d778[_0x34a06c(0x1ce)]>_0xf9d778[_0x34a06c(0x216)]){_0x369066=!0x0;return;}_0xf7f634[_0x34a06c(0x28e)](_0x3bd69a[_0x34a06c(0x266)](_0xfeca43,_0x3b959b,'Set',_0xcb7b74++,_0xf9d778,function(_0x5ef5d0){return function(){return _0x5ef5d0;};}(_0x940011)));})):this['_isMap'](_0x3b959b)&&_0x3b959b[_0x1af0b7(0x20c)](function(_0xbf07ed,_0x3b0f1c){var _0x328d88=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x328d88(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x328d88(0x204)]&&_0xf9d778['autoExpand']&&_0xf9d778['autoExpandPropertyCount']>_0xf9d778[_0x328d88(0x216)]){_0x369066=!0x0;return;}var _0x2667b1=_0x3b0f1c[_0x328d88(0x197)]();_0x2667b1[_0x328d88(0x1f7)]>0x64&&(_0x2667b1=_0x2667b1[_0x328d88(0x27f)](0x0,0x64)+'...'),_0xf7f634['push'](_0x3bd69a[_0x328d88(0x266)](_0xfeca43,_0x3b959b,_0x328d88(0x22b),_0x2667b1,_0xf9d778,function(_0x3e08de){return function(){return _0x3e08de;};}(_0xbf07ed)));}),!_0x1a412){try{for(_0x12da57 in _0x3b959b)if(!(_0x41131d&&_0x45f307['test'](_0x12da57))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778['autoExpandLimit']){_0x369066=!0x0;break;}_0xf7f634['push'](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}catch{}if(_0x1e5eae[_0x1af0b7(0x293)]=!0x0,_0x59ea35&&(_0x1e5eae[_0x1af0b7(0x21a)]=!0x0),!_0x369066){var _0x1c50b2=[]['concat'](this['_getOwnPropertyNames'](_0x3b959b))[_0x1af0b7(0x257)](this[_0x1af0b7(0x1f6)](_0x3b959b));for(_0xcb7b74=0x0,_0x1801e6=_0x1c50b2[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)if(_0x12da57=_0x1c50b2[_0xcb7b74],!(_0x41131d&&_0x45f307[_0x1af0b7(0x26d)](_0x12da57['toString']()))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)&&!_0x1e5eae[typeof _0x12da57!=_0x1af0b7(0x1ff)?_0x1af0b7(0x1c1)+_0x12da57[_0x1af0b7(0x197)]():_0x12da57]){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778[_0x1af0b7(0x216)]){_0x369066=!0x0;break;}_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}}}}if(_0xae9d3b['type']=_0xee3f5,_0x1de2db?(_0xae9d3b['value']=_0x3b959b[_0x1af0b7(0x26f)](),this[_0x1af0b7(0x27e)](_0xee3f5,_0xae9d3b,_0xf9d778,_0x5d8962)):_0xee3f5===_0x1af0b7(0x286)?_0xae9d3b['value']=this[_0x1af0b7(0x25c)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5===_0x1af0b7(0x278)?_0xae9d3b[_0x1af0b7(0x192)]=_0x3b959b[_0x1af0b7(0x197)]():_0xee3f5===_0x1af0b7(0x1e2)?_0xae9d3b[_0x1af0b7(0x192)]=this[_0x1af0b7(0x299)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5==='symbol'&&this[_0x1af0b7(0x212)]?_0xae9d3b['value']=this[_0x1af0b7(0x212)]['prototype'][_0x1af0b7(0x197)][_0x1af0b7(0x215)](_0x3b959b):!_0xf9d778['depth']&&!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&(delete _0xae9d3b['value'],_0xae9d3b[_0x1af0b7(0x22c)]=!0x0),_0x369066&&(_0xae9d3b[_0x1af0b7(0x2a1)]=!0x0),_0x4af4b4=_0xf9d778['node'][_0x1af0b7(0x21d)],_0xf9d778['node']['current']=_0xae9d3b,this[_0x1af0b7(0x291)](_0xae9d3b,_0xf9d778),_0xf7f634[_0x1af0b7(0x1f7)]){for(_0xcb7b74=0x0,_0x1801e6=_0xf7f634[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)_0xf7f634[_0xcb7b74](_0xcb7b74);}_0xfeca43[_0x1af0b7(0x1f7)]&&(_0xae9d3b['props']=_0xfeca43);}catch(_0x14a0f5){_0x2f6616(_0x14a0f5,_0xae9d3b,_0xf9d778);}this[_0x1af0b7(0x258)](_0x3b959b,_0xae9d3b),this[_0x1af0b7(0x1b8)](_0xae9d3b,_0xf9d778),_0xf9d778[_0x1af0b7(0x1ca)][_0x1af0b7(0x21d)]=_0x4af4b4,_0xf9d778[_0x1af0b7(0x1fb)]--,_0xf9d778['autoExpand']=_0x30a1e1,_0xf9d778['autoExpand']&&_0xf9d778[_0x1af0b7(0x229)]['pop']();}finally{_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=_0x23e75c),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=_0x363645),_0x46053b[_0x1af0b7(0x240)]=_0x50fc73;}return _0xae9d3b;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1f6)]=function(_0xc6b0db){var _0x8ee234=_0x480028;return Object[_0x8ee234(0x21b)]?Object[_0x8ee234(0x21b)](_0xc6b0db):[];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1e3)]=function(_0x792a85){var _0x2b52c0=_0x480028;return!!(_0x792a85&&_0x46053b[_0x2b52c0(0x196)]&&this[_0x2b52c0(0x1b0)](_0x792a85)==='[object\\x20Set]'&&_0x792a85[_0x2b52c0(0x20c)]);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1d3)]=function(_0x4a271f,_0x163407,_0x1dcc83){var _0x5d94e3=_0x480028;if(!_0x1dcc83[_0x5d94e3(0x1f1)]){let _0x41be38=this[_0x5d94e3(0x250)](_0x4a271f,_0x163407);if(_0x41be38&&_0x41be38['get'])return!0x0;}return _0x1dcc83[_0x5d94e3(0x203)]?typeof _0x4a271f[_0x163407]==_0x5d94e3(0x199):!0x1;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1ec)]=function(_0x5b1982){var _0x348856=_0x480028,_0x5df905='';return _0x5df905=typeof _0x5b1982,_0x5df905===_0x348856(0x1d2)?this['_objectToString'](_0x5b1982)===_0x348856(0x1d7)?_0x5df905='array':this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x25b)?_0x5df905=_0x348856(0x286):this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x1f5)?_0x5df905=_0x348856(0x278):_0x5b1982===null?_0x5df905='null':_0x5b1982[_0x348856(0x1fe)]&&(_0x5df905=_0x5b1982[_0x348856(0x1fe)]['name']||_0x5df905):_0x5df905==='undefined'&&this[_0x348856(0x1c2)]&&_0x5b1982 instanceof this[_0x348856(0x1c2)]&&(_0x5df905=_0x348856(0x249)),_0x5df905;},_0x1400da[_0x480028(0x22e)]['_objectToString']=function(_0x33c8f9){var _0x298b38=_0x480028;return Object[_0x298b38(0x22e)][_0x298b38(0x197)][_0x298b38(0x215)](_0x33c8f9);},_0x1400da[_0x480028(0x22e)][_0x480028(0x21c)]=function(_0x6e0a99){var _0xdaf6e6=_0x480028;return _0x6e0a99==='boolean'||_0x6e0a99===_0xdaf6e6(0x210)||_0x6e0a99===_0xdaf6e6(0x1a1);},_0x1400da['prototype'][_0x480028(0x2a2)]=function(_0x25c3d1){var _0x4e3637=_0x480028;return _0x25c3d1===_0x4e3637(0x280)||_0x25c3d1===_0x4e3637(0x1b6)||_0x25c3d1===_0x4e3637(0x1e0);},_0x1400da['prototype'][_0x480028(0x266)]=function(_0x2fb8d2,_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7){var _0x4a4c41=this;return function(_0x24016b){var _0x3598e1=_0x2f7a,_0x4409c5=_0x7ffd25['node'][_0x3598e1(0x21d)],_0x213789=_0x7ffd25[_0x3598e1(0x1ca)]['index'],_0x5d95fa=_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)];_0x7ffd25[_0x3598e1(0x1ca)]['parent']=_0x4409c5,_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x207)]=typeof _0x36016c=='number'?_0x36016c:_0x24016b,_0x2fb8d2[_0x3598e1(0x28e)](_0x4a4c41['_property'](_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7)),_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)]=_0x5d95fa,_0x7ffd25['node'][_0x3598e1(0x207)]=_0x213789;};},_0x1400da[_0x480028(0x22e)]['_addObjectProperty']=function(_0x464801,_0x147b19,_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52){var _0x22c5a8=_0x480028,_0x4c6cc6=this;return _0x147b19[typeof _0x172cc8!=_0x22c5a8(0x1ff)?'_p_'+_0x172cc8[_0x22c5a8(0x197)]():_0x172cc8]=!0x0,function(_0x5959d5){var _0x5d34b6=_0x22c5a8,_0x9ec58d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x21d)],_0x5bf31d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)],_0x4c6c2e=_0x395403['node']['parent'];_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x9ec58d,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5959d5,_0x464801[_0x5d34b6(0x28e)](_0x4c6cc6['_property'](_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52)),_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x4c6c2e,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5bf31d;};},_0x1400da[_0x480028(0x22e)][_0x480028(0x288)]=function(_0x11a801,_0x23b867,_0x4ead03,_0x584d23,_0x3da8e5){var _0xefecc7=_0x480028,_0x2b5d31=this;_0x3da8e5||(_0x3da8e5=function(_0x44ce3e,_0x136b77){return _0x44ce3e[_0x136b77];});var _0x179bef=_0x4ead03[_0xefecc7(0x197)](),_0x5d1ccf=_0x584d23[_0xefecc7(0x1bf)]||{},_0x55a6cf=_0x584d23[_0xefecc7(0x1b2)],_0x4bc4ca=_0x584d23[_0xefecc7(0x204)];try{var _0x5c1cad=this[_0xefecc7(0x1ab)](_0x11a801),_0x97fd7f=_0x179bef;_0x5c1cad&&_0x97fd7f[0x0]==='\\x27'&&(_0x97fd7f=_0x97fd7f[_0xefecc7(0x2a0)](0x1,_0x97fd7f['length']-0x2));var _0x508636=_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf['_p_'+_0x97fd7f];_0x508636&&(_0x584d23[_0xefecc7(0x1b2)]=_0x584d23['depth']+0x1),_0x584d23[_0xefecc7(0x204)]=!!_0x508636;var _0x46e697=typeof _0x4ead03==_0xefecc7(0x1ff),_0x3d6921={'name':_0x46e697||_0x5c1cad?_0x179bef:this[_0xefecc7(0x1a8)](_0x179bef)};if(_0x46e697&&(_0x3d6921[_0xefecc7(0x1ff)]=!0x0),!(_0x23b867===_0xefecc7(0x1ee)||_0x23b867===_0xefecc7(0x283))){var _0x2bb9ae=this[_0xefecc7(0x250)](_0x11a801,_0x4ead03);if(_0x2bb9ae&&(_0x2bb9ae[_0xefecc7(0x274)]&&(_0x3d6921[_0xefecc7(0x213)]=!0x0),_0x2bb9ae[_0xefecc7(0x20e)]&&!_0x508636&&!_0x584d23[_0xefecc7(0x1f1)]))return _0x3d6921[_0xefecc7(0x1c6)]=!0x0,this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x289f3d;try{_0x289f3d=_0x3da8e5(_0x11a801,_0x4ead03);}catch(_0x4d65b1){return _0x3d6921={'name':_0x179bef,'type':_0xefecc7(0x220),'error':_0x4d65b1[_0xefecc7(0x1f2)]},this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x80fc0e=this[_0xefecc7(0x1ec)](_0x289f3d),_0x2aa496=this[_0xefecc7(0x21c)](_0x80fc0e);if(_0x3d6921[_0xefecc7(0x2a3)]=_0x80fc0e,_0x2aa496)this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x1f2566=_0xefecc7;_0x3d6921[_0x1f2566(0x192)]=_0x289f3d[_0x1f2566(0x26f)](),!_0x508636&&_0x2b5d31[_0x1f2566(0x27e)](_0x80fc0e,_0x3d6921,_0x584d23,{});});else{var _0x1b75d3=_0x584d23[_0xefecc7(0x1ac)]&&_0x584d23[_0xefecc7(0x1fb)]<_0x584d23[_0xefecc7(0x1cc)]&&_0x584d23[_0xefecc7(0x229)][_0xefecc7(0x25a)](_0x289f3d)<0x0&&_0x80fc0e!==_0xefecc7(0x199)&&_0x584d23[_0xefecc7(0x1ce)]<_0x584d23[_0xefecc7(0x216)];_0x1b75d3||_0x584d23['level']<_0x55a6cf||_0x508636?this[_0xefecc7(0x243)](_0x3d6921,_0x289f3d,_0x584d23,_0x508636||{}):this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x31859a=_0xefecc7;_0x80fc0e===_0x31859a(0x19d)||_0x80fc0e===_0x31859a(0x273)||(delete _0x3d6921['value'],_0x3d6921['capped']=!0x0);});}return _0x3d6921;}finally{_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf,_0x584d23[_0xefecc7(0x1b2)]=_0x55a6cf,_0x584d23['isExpressionToEvaluate']=_0x4bc4ca;}},_0x1400da[_0x480028(0x22e)]['_capIfString']=function(_0x56cfc8,_0x4b73c9,_0x5beda9,_0x5ba5ab){var _0x2dacae=_0x480028,_0x419656=_0x5ba5ab[_0x2dacae(0x24c)]||_0x5beda9[_0x2dacae(0x24c)];if((_0x56cfc8==='string'||_0x56cfc8===_0x2dacae(0x1b6))&&_0x4b73c9[_0x2dacae(0x192)]){let _0x3dd19e=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x1f7)];_0x5beda9['allStrLength']+=_0x3dd19e,_0x5beda9[_0x2dacae(0x263)]>_0x5beda9[_0x2dacae(0x23d)]?(_0x4b73c9[_0x2dacae(0x22c)]='',delete _0x4b73c9[_0x2dacae(0x192)]):_0x3dd19e>_0x419656&&(_0x4b73c9[_0x2dacae(0x22c)]=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x2a0)](0x0,_0x419656),delete _0x4b73c9[_0x2dacae(0x192)]);}},_0x1400da['prototype']['_isMap']=function(_0x5e3502){var _0x1a0c00=_0x480028;return!!(_0x5e3502&&_0x46053b[_0x1a0c00(0x22b)]&&this[_0x1a0c00(0x1b0)](_0x5e3502)===_0x1a0c00(0x1bb)&&_0x5e3502['forEach']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1a8)]=function(_0x21eee5){var _0x10b1b5=_0x480028;if(_0x21eee5['match'](/^\\d+$/))return _0x21eee5;var _0x247b29;try{_0x247b29=JSON['stringify'](''+_0x21eee5);}catch{_0x247b29='\\x22'+this[_0x10b1b5(0x1b0)](_0x21eee5)+'\\x22';}return _0x247b29[_0x10b1b5(0x241)](/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)?_0x247b29=_0x247b29[_0x10b1b5(0x2a0)](0x1,_0x247b29[_0x10b1b5(0x1f7)]-0x2):_0x247b29=_0x247b29[_0x10b1b5(0x1c4)](/'/g,'\\x5c\\x27')[_0x10b1b5(0x1c4)](/\\\\"/g,'\\x22')[_0x10b1b5(0x1c4)](/(^"|"$)/g,'\\x27'),_0x247b29;},_0x1400da[_0x480028(0x22e)]['_processTreeNodeResult']=function(_0x18c46a,_0x2d2c24,_0x46f959,_0x315ae0){var _0x3489c0=_0x480028;this[_0x3489c0(0x291)](_0x18c46a,_0x2d2c24),_0x315ae0&&_0x315ae0(),this['_additionalMetadata'](_0x46f959,_0x18c46a),this[_0x3489c0(0x1b8)](_0x18c46a,_0x2d2c24);},_0x1400da['prototype'][_0x480028(0x291)]=function(_0x2d9a6b,_0x4d2640){var _0x5c1f08=_0x480028;this[_0x5c1f08(0x22f)](_0x2d9a6b,_0x4d2640),this['_setNodeQueryPath'](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x28c)](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x26a)](_0x2d9a6b,_0x4d2640);},_0x1400da[_0x480028(0x22e)][_0x480028(0x22f)]=function(_0x579dda,_0x37f488){},_0x1400da[_0x480028(0x22e)][_0x480028(0x254)]=function(_0x540111,_0x55c721){},_0x1400da[_0x480028(0x22e)]['_setNodeLabel']=function(_0x396e3d,_0x43e43f){},_0x1400da[_0x480028(0x22e)]['_isUndefined']=function(_0x3a8caa){return _0x3a8caa===this['_undefined'];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1b8)]=function(_0x1d9bf2,_0x2d8bc1){var _0x5f155c=_0x480028;this[_0x5f155c(0x251)](_0x1d9bf2,_0x2d8bc1),this['_setNodeExpandableState'](_0x1d9bf2),_0x2d8bc1[_0x5f155c(0x221)]&&this[_0x5f155c(0x1cb)](_0x1d9bf2),this[_0x5f155c(0x1e6)](_0x1d9bf2,_0x2d8bc1),this[_0x5f155c(0x22a)](_0x1d9bf2,_0x2d8bc1),this['_cleanNode'](_0x1d9bf2);},_0x1400da['prototype'][_0x480028(0x258)]=function(_0x459db0,_0x2cb720){var _0x482037=_0x480028;try{_0x459db0&&typeof _0x459db0[_0x482037(0x1f7)]==_0x482037(0x1a1)&&(_0x2cb720[_0x482037(0x1f7)]=_0x459db0['length']);}catch{}if(_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1a1)||_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1e0)){if(isNaN(_0x2cb720[_0x482037(0x192)]))_0x2cb720[_0x482037(0x25e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];else switch(_0x2cb720[_0x482037(0x192)]){case Number[_0x482037(0x29b)]:_0x2cb720[_0x482037(0x270)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case Number[_0x482037(0x1f9)]:_0x2cb720[_0x482037(0x19e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case 0x0:this[_0x482037(0x298)](_0x2cb720[_0x482037(0x192)])&&(_0x2cb720[_0x482037(0x1de)]=!0x0);break;}}else _0x2cb720[_0x482037(0x2a3)]===_0x482037(0x199)&&typeof _0x459db0['name']=='string'&&_0x459db0[_0x482037(0x1da)]&&_0x2cb720[_0x482037(0x1da)]&&_0x459db0[_0x482037(0x1da)]!==_0x2cb720[_0x482037(0x1da)]&&(_0x2cb720[_0x482037(0x1e1)]=_0x459db0['name']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x298)]=function(_0x5be350){var _0x418078=_0x480028;return 0x1/_0x5be350===Number[_0x418078(0x1f9)];},_0x1400da['prototype'][_0x480028(0x1cb)]=function(_0x544bf6){var _0x431e54=_0x480028;!_0x544bf6[_0x431e54(0x259)]||!_0x544bf6[_0x431e54(0x259)][_0x431e54(0x1f7)]||_0x544bf6[_0x431e54(0x2a3)]===_0x431e54(0x1ee)||_0x544bf6[_0x431e54(0x2a3)]==='Map'||_0x544bf6[_0x431e54(0x2a3)]==='Set'||_0x544bf6[_0x431e54(0x259)][_0x431e54(0x198)](function(_0x1bb89c,_0x209369){var _0x51b6e5=_0x431e54,_0x38e890=_0x1bb89c[_0x51b6e5(0x1da)][_0x51b6e5(0x191)](),_0x4322f8=_0x209369[_0x51b6e5(0x1da)]['toLowerCase']();return _0x38e890<_0x4322f8?-0x1:_0x38e890>_0x4322f8?0x1:0x0;});},_0x1400da[_0x480028(0x22e)]['_addFunctionsNode']=function(_0x1dc2dc,_0x18c9c5){var _0xe630b0=_0x480028;if(!(_0x18c9c5['noFunctions']||!_0x1dc2dc[_0xe630b0(0x259)]||!_0x1dc2dc[_0xe630b0(0x259)]['length'])){for(var _0x2c6ae9=[],_0x1e6a8a=[],_0x158590=0x0,_0x331e72=_0x1dc2dc[_0xe630b0(0x259)]['length'];_0x158590<_0x331e72;_0x158590++){var _0x72c9eb=_0x1dc2dc[_0xe630b0(0x259)][_0x158590];_0x72c9eb['type']===_0xe630b0(0x199)?_0x2c6ae9['push'](_0x72c9eb):_0x1e6a8a[_0xe630b0(0x28e)](_0x72c9eb);}if(!(!_0x1e6a8a[_0xe630b0(0x1f7)]||_0x2c6ae9[_0xe630b0(0x1f7)]<=0x1)){_0x1dc2dc[_0xe630b0(0x259)]=_0x1e6a8a;var _0x26cc09={'functionsNode':!0x0,'props':_0x2c6ae9};this['_setNodeId'](_0x26cc09,_0x18c9c5),this['_setNodeLabel'](_0x26cc09,_0x18c9c5),this['_setNodeExpandableState'](_0x26cc09),this[_0xe630b0(0x26a)](_0x26cc09,_0x18c9c5),_0x26cc09['id']+='\\x20f',_0x1dc2dc[_0xe630b0(0x259)][_0xe630b0(0x1a7)](_0x26cc09);}}},_0x1400da[_0x480028(0x22e)][_0x480028(0x22a)]=function(_0x2f4a31,_0x1bc775){},_0x1400da['prototype'][_0x480028(0x1ae)]=function(_0x47f217){},_0x1400da[_0x480028(0x22e)][_0x480028(0x1c8)]=function(_0x15baaf){var _0xe0676b=_0x480028;return Array[_0xe0676b(0x1bd)](_0x15baaf)||typeof _0x15baaf=='object'&&this[_0xe0676b(0x1b0)](_0x15baaf)===_0xe0676b(0x1d7);},_0x1400da['prototype'][_0x480028(0x26a)]=function(_0x213ebd,_0x31ed2b){},_0x1400da[_0x480028(0x22e)][_0x480028(0x297)]=function(_0x308675){var _0x5347ac=_0x480028;delete _0x308675[_0x5347ac(0x24e)],delete _0x308675[_0x5347ac(0x214)],delete _0x308675[_0x5347ac(0x1e7)];},_0x1400da[_0x480028(0x22e)][_0x480028(0x28c)]=function(_0x2b6560,_0x505990){};let _0x51d18e=new _0x1400da(),_0x23ed0f={'props':_0x15b25f[_0x480028(0x200)][_0x480028(0x259)]||0x64,'elements':_0x15b25f[_0x480028(0x200)][_0x480028(0x264)]||0x64,'strLength':_0x15b25f[_0x480028(0x200)][_0x480028(0x24c)]||0x400*0x32,'totalStrLength':_0x15b25f['defaultLimits'][_0x480028(0x23d)]||0x400*0x32,'autoExpandLimit':_0x15b25f[_0x480028(0x200)][_0x480028(0x216)]||0x1388,'autoExpandMaxDepth':_0x15b25f[_0x480028(0x200)]['autoExpandMaxDepth']||0xa},_0x549524={'props':_0x15b25f[_0x480028(0x201)]['props']||0x5,'elements':_0x15b25f[_0x480028(0x201)][_0x480028(0x264)]||0x5,'strLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x24c)]||0x100,'totalStrLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x23d)]||0x100*0x3,'autoExpandLimit':_0x15b25f['reducedLimits'][_0x480028(0x216)]||0x1e,'autoExpandMaxDepth':_0x15b25f['reducedLimits']['autoExpandMaxDepth']||0x2};if(_0x5405c3){let _0x154f80=_0x51d18e[_0x480028(0x243)][_0x480028(0x24a)](_0x51d18e);_0x51d18e[_0x480028(0x243)]=function(_0x3b1a73,_0x1ceaea,_0x2bd099,_0x479901){return _0x154f80(_0x3b1a73,_0x5405c3(_0x1ceaea),_0x2bd099,_0x479901);};}function _0x2d37d0(_0x8fd9ea,_0x1de5ce,_0x5df750,_0x237861,_0x13ca42,_0x15e851){var _0x37940d=_0x480028;let _0x1d7e1a,_0x496f44;try{_0x496f44=_0x27e285(),_0x1d7e1a=_0x1ec023[_0x1de5ce],!_0x1d7e1a||_0x496f44-_0x1d7e1a['ts']>_0x597238[_0x37940d(0x202)]['resetWhenQuietMs']&&_0x1d7e1a[_0x37940d(0x1c3)]&&_0x1d7e1a['time']/_0x1d7e1a[_0x37940d(0x1c3)]<_0x597238['perLogpoint'][_0x37940d(0x222)]?(_0x1ec023[_0x1de5ce]=_0x1d7e1a={'count':0x0,'time':0x0,'ts':_0x496f44},_0x1ec023[_0x37940d(0x1fa)]={}):_0x496f44-_0x1ec023[_0x37940d(0x1fa)]['ts']>_0x597238[_0x37940d(0x20d)][_0x37940d(0x26b)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]/_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]<_0x597238[_0x37940d(0x20d)]['resetOnProcessingTimeAverageMs']&&(_0x1ec023[_0x37940d(0x1fa)]={});let _0x4951a0=[],_0x3e9f7a=_0x1d7e1a[_0x37940d(0x1b3)]||_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]?_0x549524:_0x23ed0f,_0x2738c8=_0x3a29a5=>{var _0x23306f=_0x37940d;let _0x4f1fae={};return _0x4f1fae[_0x23306f(0x259)]=_0x3a29a5[_0x23306f(0x259)],_0x4f1fae[_0x23306f(0x264)]=_0x3a29a5['elements'],_0x4f1fae['strLength']=_0x3a29a5['strLength'],_0x4f1fae[_0x23306f(0x23d)]=_0x3a29a5[_0x23306f(0x23d)],_0x4f1fae[_0x23306f(0x216)]=_0x3a29a5[_0x23306f(0x216)],_0x4f1fae[_0x23306f(0x1cc)]=_0x3a29a5['autoExpandMaxDepth'],_0x4f1fae[_0x23306f(0x221)]=!0x1,_0x4f1fae[_0x23306f(0x203)]=!_0x3c6834,_0x4f1fae[_0x23306f(0x1b2)]=0x1,_0x4f1fae[_0x23306f(0x1fb)]=0x0,_0x4f1fae[_0x23306f(0x236)]=_0x23306f(0x1e5),_0x4f1fae[_0x23306f(0x248)]=_0x23306f(0x225),_0x4f1fae[_0x23306f(0x1ac)]=!0x0,_0x4f1fae[_0x23306f(0x229)]=[],_0x4f1fae[_0x23306f(0x1ce)]=0x0,_0x4f1fae[_0x23306f(0x1f1)]=_0x15b25f[_0x23306f(0x1f1)],_0x4f1fae[_0x23306f(0x263)]=0x0,_0x4f1fae['node']={'current':void 0x0,'parent':void 0x0,'index':0x0},_0x4f1fae;};for(var _0x4b2e97=0x0;_0x4b2e97<_0x13ca42[_0x37940d(0x1f7)];_0x4b2e97++)_0x4951a0[_0x37940d(0x28e)](_0x51d18e['serialize']({'timeNode':_0x8fd9ea===_0x37940d(0x26c)||void 0x0},_0x13ca42[_0x4b2e97],_0x2738c8(_0x3e9f7a),{}));if(_0x8fd9ea===_0x37940d(0x1c9)||_0x8fd9ea===_0x37940d(0x232)){let _0x346c79=Error['stackTraceLimit'];try{Error['stackTraceLimit']=0x1/0x0,_0x4951a0[_0x37940d(0x28e)](_0x51d18e[_0x37940d(0x243)]({'stackNode':!0x0},new Error()[_0x37940d(0x28d)],_0x2738c8(_0x3e9f7a),{'strLength':0x1/0x0}));}finally{Error[_0x37940d(0x235)]=_0x346c79;}}return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':_0x4951a0,'id':_0x1de5ce,'context':_0x15e851}]};}catch(_0x51cc7b){return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':[{'type':_0x37940d(0x220),'error':_0x51cc7b&&_0x51cc7b[_0x37940d(0x1f2)]}],'id':_0x1de5ce,'context':_0x15e851}]};}finally{try{if(_0x1d7e1a&&_0x496f44){let _0xc715a7=_0x27e285();_0x1d7e1a[_0x37940d(0x1c3)]++,_0x1d7e1a['time']+=_0x2ce284(_0x496f44,_0xc715a7),_0x1d7e1a['ts']=_0xc715a7,_0x1ec023[_0x37940d(0x1fa)]['count']++,_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]+=_0x2ce284(_0x496f44,_0xc715a7),_0x1ec023[_0x37940d(0x1fa)]['ts']=_0xc715a7,(_0x1d7e1a[_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x1ed)]||_0x1d7e1a[_0x37940d(0x26c)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x205)])&&(_0x1d7e1a[_0x37940d(0x1b3)]=!0x0),(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x20d)][_0x37940d(0x1ed)]||_0x1ec023['hits'][_0x37940d(0x26c)]>_0x597238[_0x37940d(0x20d)]['reduceOnAccumulatedProcessingTimeMs'])&&(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]=!0x0);}}catch{}}}return _0x2d37d0;}function G(_0x492fe0){var _0x3bdc86=_0x195204;if(_0x492fe0&&typeof _0x492fe0==_0x3bdc86(0x1d2)&&_0x492fe0[_0x3bdc86(0x1fe)])switch(_0x492fe0['constructor'][_0x3bdc86(0x1da)]){case'Promise':return _0x492fe0[_0x3bdc86(0x262)](Symbol[_0x3bdc86(0x1e8)])?Promise[_0x3bdc86(0x1af)]():_0x492fe0;case _0x3bdc86(0x267):return Promise[_0x3bdc86(0x1af)]();}return _0x492fe0;}((_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x541733,_0x2b1aaa,_0x23c2d3,_0x5cba40,_0x54ce1d,_0x52d716,_0x2e9a3f)=>{var _0x4e2cb2=_0x195204;if(_0x46d90b[_0x4e2cb2(0x1b1)])return _0x46d90b[_0x4e2cb2(0x1b1)];let _0x51c83d={'consoleLog':()=>{},'consoleTrace':()=>{},'consoleTime':()=>{},'consoleTimeEnd':()=>{},'autoLog':()=>{},'autoLogMany':()=>{},'autoTraceMany':()=>{},'coverage':()=>{},'autoTrace':()=>{},'autoTime':()=>{},'autoTimeEnd':()=>{}};if(!X(_0x46d90b,_0x23c2d3,_0x944af7))return _0x46d90b[_0x4e2cb2(0x1b1)]=_0x51c83d,_0x46d90b[_0x4e2cb2(0x1b1)];let _0x5de43d=b(_0x46d90b),_0x2cd573=_0x5de43d[_0x4e2cb2(0x1b5)],_0x43ec35=_0x5de43d[_0x4e2cb2(0x296)],_0x23eba4=_0x5de43d[_0x4e2cb2(0x21e)],_0x47a525={'hits':{},'ts':{}},_0x4aa0aa=J(_0x46d90b,_0x5cba40,_0x47a525,_0x541733,_0x2e9a3f,_0x944af7===_0x4e2cb2(0x22d)?G:void 0x0),_0xa0f041=(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5)=>{var _0x22e8d7=_0x4e2cb2;let _0x94c34b=_0x46d90b['_console_ninja'];try{return _0x46d90b[_0x22e8d7(0x1b1)]=_0x51c83d,_0x4aa0aa(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5);}finally{_0x46d90b['_console_ninja']=_0x94c34b;}},_0xd643d8=_0x5ea4d9=>{_0x47a525['ts'][_0x5ea4d9]=_0x43ec35();},_0x3f21e5=(_0xa61487,_0x485802)=>{var _0x51a7f7=_0x4e2cb2;let _0x399121=_0x47a525['ts'][_0x485802];if(delete _0x47a525['ts'][_0x485802],_0x399121){let _0x8835f4=_0x2cd573(_0x399121,_0x43ec35());_0x1e263b(_0xa0f041(_0x51a7f7(0x26c),_0xa61487,_0x23eba4(),_0x2cdd94,[_0x8835f4],_0x485802));}},_0x1b6ca3=_0x49d9c0=>{var _0x218214=_0x4e2cb2,_0x2a722c;return _0x944af7==='next.js'&&_0x46d90b[_0x218214(0x1ef)]&&((_0x2a722c=_0x49d9c0==null?void 0x0:_0x49d9c0[_0x218214(0x1b9)])==null?void 0x0:_0x2a722c[_0x218214(0x1f7)])&&(_0x49d9c0[_0x218214(0x1b9)][0x0][_0x218214(0x1ef)]=_0x46d90b[_0x218214(0x1ef)]),_0x49d9c0;};_0x46d90b[_0x4e2cb2(0x1b1)]={'consoleLog':(_0x4cbee9,_0x56a708)=>{var _0x231c1a=_0x4e2cb2;_0x46d90b[_0x231c1a(0x227)][_0x231c1a(0x195)]['name']!==_0x231c1a(0x194)&&_0x1e263b(_0xa0f041(_0x231c1a(0x195),_0x4cbee9,_0x23eba4(),_0x2cdd94,_0x56a708));},'consoleTrace':(_0x1096c3,_0x970cf8)=>{var _0x87f197=_0x4e2cb2,_0x2e0797,_0x58e377;_0x46d90b[_0x87f197(0x227)][_0x87f197(0x195)]['name']!==_0x87f197(0x29e)&&((_0x58e377=(_0x2e0797=_0x46d90b[_0x87f197(0x1ad)])==null?void 0x0:_0x2e0797[_0x87f197(0x209)])!=null&&_0x58e377['node']&&(_0x46d90b['_ninjaIgnoreNextError']=!0x0),_0x1e263b(_0x1b6ca3(_0xa0f041(_0x87f197(0x1c9),_0x1096c3,_0x23eba4(),_0x2cdd94,_0x970cf8))));},'consoleError':(_0xf9c7a3,_0x2c33a5)=>{var _0x285f3a=_0x4e2cb2;_0x46d90b[_0x285f3a(0x1e4)]=!0x0,_0x1e263b(_0x1b6ca3(_0xa0f041('error',_0xf9c7a3,_0x23eba4(),_0x2cdd94,_0x2c33a5)));},'consoleTime':_0x49fcdc=>{_0xd643d8(_0x49fcdc);},'consoleTimeEnd':(_0x505a0f,_0x1f60c4)=>{_0x3f21e5(_0x1f60c4,_0x505a0f);},'autoLog':(_0x5c35cd,_0x5ac416)=>{var _0x5789f2=_0x4e2cb2;_0x1e263b(_0xa0f041(_0x5789f2(0x195),_0x5ac416,_0x23eba4(),_0x2cdd94,[_0x5c35cd]));},'autoLogMany':(_0x115ddb,_0x27f653)=>{_0x1e263b(_0xa0f041('log',_0x115ddb,_0x23eba4(),_0x2cdd94,_0x27f653));},'autoTrace':(_0x19e9d3,_0x214c77)=>{var _0x35920e=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x35920e(0x1c9),_0x214c77,_0x23eba4(),_0x2cdd94,[_0x19e9d3])));},'autoTraceMany':(_0x3bf161,_0x40768a)=>{var _0x104e74=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x104e74(0x1c9),_0x3bf161,_0x23eba4(),_0x2cdd94,_0x40768a)));},'autoTime':(_0x5113a9,_0x24fcdd,_0xa5feee)=>{_0xd643d8(_0xa5feee);},'autoTimeEnd':(_0x35645f,_0x3a39d6,_0x1f90b8)=>{_0x3f21e5(_0x3a39d6,_0x1f90b8);},'coverage':_0xc6a019=>{var _0x4a0e3e=_0x4e2cb2;_0x1e263b({'method':_0x4a0e3e(0x217),'version':_0x541733,'args':[{'id':_0xc6a019}]});}};let _0x1e263b=H(_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x54ce1d,_0x52d716),_0x2cdd94=_0x46d90b[_0x4e2cb2(0x294)];return _0x46d90b[_0x4e2cb2(0x1b1)];})(globalThis,_0x195204(0x1bc),_0x195204(0x295),"/Users/mac/.vscode/extensions/wallabyjs.console-ninja-1.0.549/node_modules",_0x195204(0x239),_0x195204(0x28f),_0x195204(0x1b7),_0x195204(0x1aa),_0x195204(0x1cf),_0x195204(0x261),'1',_0x195204(0x1f8));`);
  } catch (e) {
  }
}
function oo_tr$1(i, ...v) {
  try {
    oo_cm$2().consoleTrace(i, v);
  } catch (e) {
  }
  return v;
}

const plugins = [
  _SyHMAkSbdPtMlM2F8fkMfvcOMr9jtBl9EGgTWhkDrY,
_pCXiCoUVHRqWhAM8f5aANnuzw2EuR5OIFgznwVxLCSA,
_0BBZse_P99o_YiQxpxirqHP7PpYzpYiMP_GabF62SnQ,
_wH6JrtIxmaSoA8lCPWFnE9z4lQeXW6H5z3l5aymEQw
];

const assets = {};

function readAsset (id) {
  const serverDir = dirname$1(fileURLToPath(globalThis._importMeta_.url));
  // Public dirs might be pruned after the build (uploaded to a CDN, sourcemaps
  // stripped), so a manifest entry with no file behind it reads as absent, not broken.
  return promises.readFile(resolve$1(serverDir, assets[id].path)).catch((error) => {
    if (error?.code !== 'ENOENT') { throw error }
  })
}

const publicAssetBases = {"/_nuxt/builds/meta/":{"maxAge":31536000},"/_nuxt/builds/":{"maxAge":1}};

function isPublicAssetURL(id = '') {
  if (assets[id]) {
    return true
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) { return true }
  }
  return false
}

function getAsset (id) {
  return assets[id]
}

const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = { gzip: ".gz", br: ".br" };
const _kxX_gx = eventHandler((event) => {
  if (event.method && !METHODS.has(event.method)) {
    return;
  }
  let id = decodePath(
    withLeadingSlash(withoutTrailingSlash(parseURL(event.path).pathname))
  );
  let asset;
  const encodingHeader = String(
    getRequestHeader(event, "accept-encoding") || ""
  );
  const encodings = [
    ...encodingHeader.split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(),
    ""
  ];
  for (const encoding of encodings) {
    for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
      const _asset = getAsset(_id);
      if (_asset) {
        asset = _asset;
        id = _id;
        break;
      }
    }
  }
  if (!asset) {
    if (isPublicAssetURL(id)) {
      removeResponseHeader(event, "Cache-Control");
      throw createError({ statusCode: 404 });
    }
    return;
  }
  if (asset.encoding !== void 0) {
    appendResponseHeader(event, "Vary", "Accept-Encoding");
  }
  const ifNotMatch = getRequestHeader(event, "if-none-match") === asset.etag;
  if (ifNotMatch) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  const ifModifiedSinceH = getRequestHeader(event, "if-modified-since");
  const mtimeDate = new Date(asset.mtime);
  if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
    setResponseStatus(event, 304, "Not Modified");
    return "";
  }
  if (asset.type && !getResponseHeader(event, "Content-Type")) {
    setResponseHeader(event, "Content-Type", asset.type);
  }
  if (asset.etag && !getResponseHeader(event, "ETag")) {
    setResponseHeader(event, "ETag", asset.etag);
  }
  if (asset.mtime && !getResponseHeader(event, "Last-Modified")) {
    setResponseHeader(event, "Last-Modified", mtimeDate.toUTCString());
  }
  if (asset.encoding && !getResponseHeader(event, "Content-Encoding")) {
    setResponseHeader(event, "Content-Encoding", asset.encoding);
  }
  if (asset.size > 0 && !getResponseHeader(event, "Content-Length")) {
    setResponseHeader(event, "Content-Length", asset.size);
  }
  const data = readAsset(id);
  return typeof data?.then === "function" ? data.then(
    (resolved) => assertAssetData(event, resolved)
  ) : assertAssetData(event, data);
});
function assertAssetData(event, data) {
  if (data === null || data === void 0) {
    removeResponseHeader(event, "Cache-Control");
    throw createError({ statusCode: 404 });
  }
  return data;
}

const _wj2p5R = eventHandler(async (event) => {
  await clearUserSession(event);
  return { loggedOut: true };
});

const _KhS7BA = eventHandler(async (event) => {
  const session = await getUserSession(event);
  if (Object.keys(session).length > 0) {
    await sessionHooks.callHookParallel("fetch", session, event);
  }
  const { secure, ...data } = session;
  return data;
});

const VueResolver = (_, value) => {
  return isRef(value) ? toValue(value) : value;
};

const headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function vueInstall(head) {
  const plugin = {
    install(app) {
      app.config.globalProperties.$unhead = head;
      app.config.globalProperties.$head = head;
      app.provide(headSymbol, head);
    }
  };
  return plugin.install;
}

// @__NO_SIDE_EFFECTS__
function resolveUnrefHeadInput(input) {
  return walkResolver(input, VueResolver);
}

function computeIslandHash(name, serializedProps, context, source) {
  let parsed;
  try {
    parsed = JSON.parse(serializedProps);
  } catch {
    parsed = serializedProps;
  }
  return hash$1([name, parsed, context, source]).replace(/[-_]/g, "");
}

const MAX_ISLAND_BODY_BYTES = 64 * 1024;

const MAX_ISLAND_PROP_DEPTH = 64;

function exceedsMaxDepth(raw, maxDepth = MAX_ISLAND_PROP_DEPTH) {
	let depth = 0;
	let inString = false;
	let escaped = false;
	for (let i = 0; i < raw.length; i++) {
		const ch = raw[i];
		if (inString) {
			if (escaped) {
				escaped = false;
			} else if (ch === "\\") {
				escaped = true;
			} else if (ch === "\"") {
				inString = false;
			}
			continue;
		}
		if (ch === "\"") {
			inString = true;
		} else if (ch === "{" || ch === "[") {
			if (++depth > maxDepth) {
				return true;
			}
		} else if (ch === "}" || ch === "]") {
			if (depth > 0) {
				depth--;
			}
		}
	}
	return false;
}

function exceedsMaxBytes(raw, maxBytes = MAX_ISLAND_BODY_BYTES) {
	return Buffer.byteLength(raw, "utf8") > maxBytes;
}

const NUXT_RUNTIME_PAYLOAD_EXTRACTION = false;

// @__NO_SIDE_EFFECTS__
function createHead(options = {}) {
  const head = createHead$1({
    ...options,
    propResolvers: [VueResolver]
  });
  head.install = vueInstall(head);
  return head;
}

const unheadOptions = {
  disableDefaults: true,
  disableCapoSorting: false,
  plugins: [DeprecationsPlugin, PromisesPlugin, TemplateParamsPlugin, AliasSortingPlugin],
};

function encodeEventPath(path) {
	const queryIndex = path.indexOf("?");
	if (queryIndex === -1) {
		return encodePath(path);
	}
	return encodePath(path.slice(0, queryIndex)) + path.slice(queryIndex);
}
function createSSRContext(event) {
	const url = encodeEventPath(event.path);
	const ssrContext = {
		url,
		event,
		runtimeConfig: useRuntimeConfig(event),
		noSSR: event.context.nuxt?.noSSR || (false),
		head: createHead(unheadOptions),
		error: false,
		nuxt: undefined,
		payload: {},
		["~payloadReducers"]: Object.create(null),
		modules: new Set()
	};
	return ssrContext;
}
function setSSRError(ssrContext, error) {
	ssrContext.error = true;
	ssrContext.payload = { error };
	ssrContext.url = error.url;
}

// @ts-expect-error private property consumed by vite-generated url helpers
globalThis.__buildAssetsURL = buildAssetsURL;
// @ts-expect-error private property consumed by vite-generated url helpers
globalThis.__publicAssetsURL = publicAssetsURL;
const APP_ROOT_OPEN_TAG = `<${appRootTag}${propsToString(appRootAttrs)}>`;
const APP_ROOT_CLOSE_TAG = `</${appRootTag}>`;
// @ts-expect-error file will be produced after app build
const getServerEntry = () => Promise.resolve().then(function () { return server; }).then((r) => r.default || r);
// @ts-expect-error file will be produced after app build
const getClientManifest = () => Promise.resolve().then(function () { return client_manifest$1; }).then((r) => r.default || r).then((r) => typeof r === "function" ? r() : r);

const getSSRRenderer = lazyCachedFunction(async () => {
	
	const createSSRApp = await getServerEntry();
	if (!createSSRApp) {
		throw new Error("Server bundle is not available");
	}
	
	const precomputed = undefined ;
	
	const renderer = createRenderer(createSSRApp, {
		precomputed,
		manifest: await getClientManifest() ,
		renderToString: renderToString$1,
		buildAssetsURL
	});
	async function renderToString$1(input, context) {
		const html = await renderToString(input, context);
		
		
		if (process.env.NUXT_VITE_NODE_OPTIONS) {
			renderer.rendererContext.updateManifest(await getClientManifest());
		}
		return APP_ROOT_OPEN_TAG + html + APP_ROOT_CLOSE_TAG;
	}
	return renderer;
});

const getSPARenderer = lazyCachedFunction(async () => {
	const precomputed = undefined ;
	// @ts-expect-error virtual file
	const spaTemplate = await Promise.resolve().then(function () { return _virtual__spaTemplate; }).then((r) => r.template).catch(() => "").then((r) => {
		{
			return APP_ROOT_OPEN_TAG + r + APP_ROOT_CLOSE_TAG;
		}
	});
	
	const renderer = createRenderer(() => () => {}, {
		precomputed,
		manifest: await getClientManifest() ,
		renderToString: () => spaTemplate,
		buildAssetsURL
	});
	const result = await renderer.renderToString({});
	const renderToString = (ssrContext) => {
		const config = useRuntimeConfig(ssrContext.event);
		ssrContext.modules ||= new Set();
		ssrContext.payload.serverRendered = false;
		ssrContext.config = {
			public: config.public,
			app: config.app
		};
		return Promise.resolve(result);
	};
	return {
		rendererContext: renderer.rendererContext,
		renderToString
	};
});
function lazyCachedFunction(fn) {
	let res = null;
	return () => {
		if (res === null) {
			res = fn().catch((err) => {
				res = null;
				throw err;
			});
		}
		return res;
	};
}
function getRenderer(ssrContext) {
	return ssrContext.noSSR ? getSPARenderer() : getSSRRenderer();
}
// @ts-expect-error file will be produced after app build
const getSSRStyles = lazyCachedFunction(() => Promise.resolve().then(function () { return styles$1; }).then((r) => r.default || r));

async function renderInlineStyles(usedModules) {
	const styleMap = await getSSRStyles();
	const inlinedStyles = new Set();
	for (const mod of usedModules) {
		if (mod in styleMap && styleMap[mod]) {
			for (const style of await styleMap[mod]()) {
				inlinedStyles.add(style);
			}
		}
	}
	return Array.from(inlinedStyles).map((style) => ({ innerHTML: style }));
}

// @ts-expect-error virtual file
const ROOT_NODE_REGEX = new RegExp(`^<${appRootTag}[^>]*>([\\s\\S]*)<\\/${appRootTag}>$`);

function getServerComponentHTML(body) {
	const match = body.match(ROOT_NODE_REGEX);
	return match?.[1] || body;
}
const SSR_SLOT_TELEPORT_MARKER = /^uid=([^;]*);slot=(.*)$/;
const SSR_CLIENT_TELEPORT_MARKER = /^uid=([^;]*);client=(.*)$/;
const SSR_CLIENT_SLOT_MARKER = /^island-slot=([^;]*);(.*)$/;
function getSlotIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.slots).length) {
		return undefined;
	}
	const response = {};
	for (const [name, slot] of Object.entries(ssrContext.islandContext.slots)) {
		response[name] = {
			...slot,
			fallback: ssrContext.teleports?.[`island-fallback=${name}`]
		};
	}
	return response;
}
function getClientIslandResponse(ssrContext) {
	if (!ssrContext.islandContext || !Object.keys(ssrContext.islandContext.components).length) {
		return undefined;
	}
	const response = {};
	for (const [clientUid, component] of Object.entries(ssrContext.islandContext.components)) {
		
		let html = ssrContext.teleports?.[clientUid]?.replaceAll("<!--teleport start anchor-->", "") || "";
		
		if (!html && ssrContext.teleports) {
			for (const [key, value] of Object.entries(ssrContext.teleports)) {
				const [, , componentUid] = key.match(SSR_CLIENT_TELEPORT_MARKER) ?? [];
				if (componentUid === clientUid) {
					html = value.replaceAll("<!--teleport start anchor-->", "");
					break;
				}
			}
		}
		response[clientUid] = {
			...component,
			html,
			slots: getComponentSlotTeleport(clientUid, ssrContext.teleports ?? {})
		};
	}
	return response;
}
function getComponentSlotTeleport(clientUid, teleports) {
	const entries = Object.entries(teleports);
	const slots = {};
	for (const [key, value] of entries) {
		const match = key.match(SSR_CLIENT_SLOT_MARKER);
		if (match) {
			const [, id, slot] = match;
			if (!slot || clientUid !== id) {
				continue;
			}
			slots[slot] = value;
		}
	}
	return slots;
}
function replaceIslandTeleports(ssrContext, html) {
	const { teleports, islandContext } = ssrContext;
	if (islandContext || !teleports) {
		return html;
	}
	for (const key in teleports) {
		const matchClientComp = key.match(SSR_CLIENT_TELEPORT_MARKER);
		if (matchClientComp) {
			const [, uid, clientId] = matchClientComp;
			if (!uid || !clientId) {
				continue;
			}
			html = html.replace(new RegExp(` data-island-uid="${uid}" data-island-component="${clientId}"[^>]*>`), (full) => {
				return full + teleports[key];
			});
			continue;
		}
		const matchSlot = key.match(SSR_SLOT_TELEPORT_MARKER);
		if (matchSlot) {
			const [, uid, slot] = matchSlot;
			if (!uid || !slot) {
				continue;
			}
			html = html.replace(new RegExp(` data-island-uid="${uid}" data-island-slot="${slot}"[^>]*>`), (full) => {
				return full + teleports[key];
			});
		}
	}
	return html;
}

const ISLAND_SUFFIX_RE = /\.json(?:\?.*)?$/;
const handler$1 = defineEventHandler(async (event) => {
	setResponseHeaders(event, {
		"content-type": "application/json;charset=utf-8",
		"x-powered-by": "Nuxt"
	});
	{
		return toResponse(event, await renderIsland(event));
	}
});
function toResponse(event, result) {
	return "raw" in result ? returnIslandResponse(event, result.raw) : result;
}
async function renderIsland(event) {
	const nitroApp = useNitroApp();
	const islandContext = await getIslandContext(event);
	const ssrContext = {
		...createSSRContext(event),
		islandContext,
		noSSR: false,
		url: islandContext.url
	};
	
	const renderer = await getSSRRenderer();
	const renderResult = await renderer.renderToString(ssrContext).catch(async (err) => {
		if (ssrContext["~renderResponse"] && err?.message === "skipping render") {
			return {};
		}
		await ssrContext.nuxt?.hooks.callHook("app:error", err);
		throw err;
	});
	
	
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult
	});
	if (ssrContext["~renderResponse"]) {
		const response = ssrContext["~renderResponse"];
		if (response.statusCode && response.statusCode >= 400) {
			throw createError({
				statusCode: response.statusCode,
				statusMessage: response.statusMessage
			});
		}
		return { raw: response };
	}
	
	if (ssrContext.payload?.error) {
		throw ssrContext.payload.error;
	}
	const inlinedStyles = await renderInlineStyles(ssrContext.modules ?? []);
	if (inlinedStyles.length) {
		ssrContext.head.push({ style: inlinedStyles });
	}
	{
		const { styles } = getRequestDependencies(ssrContext, renderer.rendererContext);
		const link = [];
		for (const resource of Object.values(styles)) {
			
			if ("inline" in getQuery(resource.file)) {
				continue;
			}
			
			
			if (resource.file.includes("scoped") && !resource.file.includes("pages/")) {
				link.push({
					rel: "stylesheet",
					href: renderer.rendererContext.buildAssetsURL(resource.file),
					crossorigin: ""
				});
			}
		}
		if (link.length) {
			ssrContext.head.push({ link }, { mode: "server" });
		}
	}
	const islandHead = {};
	for (const entry of ssrContext.head.entries.values()) {
		
		for (const [key, value] of Object.entries(resolveUnrefHeadInput(entry.input))) {
			const currentValue = islandHead[key];
			if (Array.isArray(currentValue)) {
				currentValue.push(...value);
			} else {
				islandHead[key] = value;
			}
		}
	}
	
	islandHead.link ||= [];
	islandHead.style ||= [];
	const islandResponse = {
		id: islandContext.id,
		head: islandHead,
		html: getServerComponentHTML(renderResult.html),
		components: getClientIslandResponse(ssrContext),
		slots: getSlotIslandResponse(ssrContext)
	};
	await nitroApp.hooks.callHook("render:island", islandResponse, {
		event,
		islandContext
	});
	return islandResponse;
}
function returnIslandResponse(event, response) {
	for (const header in response.headers || {}) {
		setResponseHeader(event, header, response.headers[header]);
	}
	if (response.statusCode) {
		setResponseStatus(event, response.statusCode, response.statusMessage);
	}
	return response.body;
}
const ISLAND_PATH_PREFIX = "/__nuxt_island/";
const VALID_COMPONENT_NAME_RE = /^[a-z][\w.-]*$/i;


async function readGuardedIslandBody(event) {
	const contentLength = Number(getRequestHeader(event, "content-length"));
	if (contentLength > MAX_ISLAND_BODY_BYTES) {
		throw createError({
			statusCode: 413,
			statusMessage: "Island request body too large"
		});
	}
	
	
	let received = 0;
	let raw = "";
	let overflowed = false;
	const stream = getRequestWebStream(event);
	if (stream) {
		const decoder = new TextDecoder();
		const reader = stream.getReader();
		try {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) {
					break;
				}
				received += value.byteLength;
				if (received > MAX_ISLAND_BODY_BYTES) {
					
					
					
					overflowed = true;
					continue;
				}
				raw += decoder.decode(value, { stream: true });
			}
		} finally {
			reader.releaseLock();
		}
		raw += decoder.decode();
	}
	if (overflowed) {
		throw createError({
			statusCode: 413,
			statusMessage: "Island request body too large"
		});
	}
	if (!raw) {
		return {};
	}
	if (exceedsMaxDepth(raw)) {
		throw createError({
			statusCode: 400,
			statusMessage: "Island request body too deeply nested"
		});
	}
	return destr$1(raw) || {};
}
async function getIslandContext(event) {
	let url = event.path || "";
	url.replace(/\?.*$/, "");
	if (!url.startsWith(ISLAND_PATH_PREFIX)) {
		throw createError({
			statusCode: 400,
			statusMessage: "Invalid island request path"
		});
	}
	const componentParts = url.substring(ISLAND_PATH_PREFIX.length).replace(ISLAND_SUFFIX_RE, "").split("_");
	const hashId = componentParts.length > 1 ? componentParts.pop() : undefined;
	const componentName = componentParts.join("_");
	if (!componentName || !VALID_COMPONENT_NAME_RE.test(componentName)) {
		throw createError({
			statusCode: 400,
			statusMessage: "Invalid island component name"
		});
	}
	const rawContext = event.method === "GET" ? getQuery$1(event) : await readGuardedIslandBody(event);
	const serializedProps = typeof rawContext?.props === "string" ? rawContext.props : "{}";
	
	
	if (exceedsMaxBytes(serializedProps)) {
		throw createError({
			statusCode: 413,
			statusMessage: "Island request props too large"
		});
	}
	if (exceedsMaxDepth(serializedProps)) {
		throw createError({
			statusCode: 400,
			statusMessage: "Island request props too deeply nested"
		});
	}
	
	
	const clientContext = {};
	if (rawContext && typeof rawContext === "object") {
		for (const key in rawContext) {
			if (key !== "props") {
				clientContext[key] = rawContext[key];
			}
		}
	}
	const parsed = destr$1(serializedProps);
	if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
		throw createError({
			statusCode: 400,
			statusMessage: "Invalid island request props"
		});
	}
	const parsedProps = parsed;
	
	
	const expectedHash = computeIslandHash(componentName, serializedProps, clientContext, undefined);
	if (!hashId || hashId !== expectedHash) {
		throw createError({
			statusCode: 400,
			statusMessage: "Invalid island request hash"
		});
	}
	return {
		url: typeof rawContext?.url === "string" ? rawContext.url : "/",
		id: hashId,
		name: componentName,
		props: parsedProps,
		slots: {},
		components: {}
	};
}

const _lazy_3CB2D2 = () => Promise.resolve().then(function () { return _page__get$3; });
const _lazy_htbnJx = () => Promise.resolve().then(function () { return _id__delete$5; });
const _lazy_QE3wkv = () => Promise.resolve().then(function () { return _id__get$1; });
const _lazy_ABUnCi = () => Promise.resolve().then(function () { return _id__patch$1; });
const _lazy_DwIJLK = () => Promise.resolve().then(function () { return export_get$1; });
const _lazy_p7yrgD = () => Promise.resolve().then(function () { return index_get$3; });
const _lazy_c_ok0h = () => Promise.resolve().then(function () { return _slug__delete$1; });
const _lazy_5ZomGP = () => Promise.resolve().then(function () { return _slug__patch$1; });
const _lazy_SBd76D = () => Promise.resolve().then(function () { return assets_post$1; });
const _lazy_LAjBck = () => Promise.resolve().then(function () { return _id__delete$3; });
const _lazy_sJzvv5 = () => Promise.resolve().then(function () { return sections_post$1; });
const _lazy_KMcKd1 = () => Promise.resolve().then(function () { return _id__delete$1; });
const _lazy_zOUXDC = () => Promise.resolve().then(function () { return index_post$1; });
const _lazy_5Vkl11 = () => Promise.resolve().then(function () { return _section__get$1; });
const _lazy_wIK0kO = () => Promise.resolve().then(function () { return _section__put$1; });
const _lazy_TMTcHT = () => Promise.resolve().then(function () { return stats_get$1; });
const _lazy_MPAKAT = () => Promise.resolve().then(function () { return login_post$1; });
const _lazy_9NPQfl = () => Promise.resolve().then(function () { return logout_post$1; });
const _lazy_LDFpAk = () => Promise.resolve().then(function () { return setup_get$1; });
const _lazy_bqh87M = () => Promise.resolve().then(function () { return setup_post$1; });
const _lazy_tvuEWa = () => Promise.resolve().then(function () { return _page__get$1; });
const _lazy_qLjRfN = () => Promise.resolve().then(function () { return demandes_post$1; });
const _lazy_R9s7xp = () => Promise.resolve().then(function () { return _slug__get$1; });
const _lazy_zuQca6 = () => Promise.resolve().then(function () { return index_get$1; });
const _lazy_Y1ucJ5 = () => Promise.resolve().then(function () { return ____chemin__get$1; });
const _lazy_vp8K6X = () => Promise.resolve().then(function () { return renderer; });

const handlers = [
  { route: '', handler: _kxX_gx, lazy: false, middleware: true, method: undefined },
  { route: '/api/admin/contenu/:page', handler: _lazy_3CB2D2, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/demandes/:id', handler: _lazy_htbnJx, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/demandes/:id', handler: _lazy_QE3wkv, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/demandes/:id', handler: _lazy_ABUnCi, lazy: true, middleware: false, method: "patch" },
  { route: '/api/admin/demandes/export', handler: _lazy_DwIJLK, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/demandes', handler: _lazy_p7yrgD, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/pages/:slug', handler: _lazy_c_ok0h, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/pages/:slug', handler: _lazy_5ZomGP, lazy: true, middleware: false, method: "patch" },
  { route: '/api/admin/pages/:slug/assets', handler: _lazy_SBd76D, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/pages/:slug/assets/:id', handler: _lazy_LAjBck, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/pages/:slug/sections', handler: _lazy_sJzvv5, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/pages/:slug/sections/:id', handler: _lazy_KMcKd1, lazy: true, middleware: false, method: "delete" },
  { route: '/api/admin/pages', handler: _lazy_zOUXDC, lazy: true, middleware: false, method: "post" },
  { route: '/api/admin/sections/:page/:section', handler: _lazy_5Vkl11, lazy: true, middleware: false, method: "get" },
  { route: '/api/admin/sections/:page/:section', handler: _lazy_wIK0kO, lazy: true, middleware: false, method: "put" },
  { route: '/api/admin/stats', handler: _lazy_TMTcHT, lazy: true, middleware: false, method: "get" },
  { route: '/api/auth/login', handler: _lazy_MPAKAT, lazy: true, middleware: false, method: "post" },
  { route: '/api/auth/logout', handler: _lazy_9NPQfl, lazy: true, middleware: false, method: "post" },
  { route: '/api/auth/setup', handler: _lazy_LDFpAk, lazy: true, middleware: false, method: "get" },
  { route: '/api/auth/setup', handler: _lazy_bqh87M, lazy: true, middleware: false, method: "post" },
  { route: '/api/contenus/:page', handler: _lazy_tvuEWa, lazy: true, middleware: false, method: "get" },
  { route: '/api/demandes', handler: _lazy_qLjRfN, lazy: true, middleware: false, method: "post" },
  { route: '/api/pages/:slug', handler: _lazy_R9s7xp, lazy: true, middleware: false, method: "get" },
  { route: '/api/pages', handler: _lazy_zuQca6, lazy: true, middleware: false, method: "get" },
  { route: '/uploads/**:chemin', handler: _lazy_Y1ucJ5, lazy: true, middleware: false, method: "get" },
  { route: '/__nuxt_error', handler: _lazy_vp8K6X, lazy: true, middleware: false, method: undefined },
  { route: '/api/_auth/session', handler: _wj2p5R, lazy: false, middleware: false, method: "delete" },
  { route: '/api/_auth/session', handler: _KhS7BA, lazy: false, middleware: false, method: "get" },
  { route: '/__nuxt_island/**', handler: handler$1, lazy: false, middleware: false, method: undefined },
  { route: '/**', handler: _lazy_vp8K6X, lazy: true, middleware: false, method: undefined }
];

function createNitroApp() {
  const config = useRuntimeConfig();
  const hooks = createHooks$1();
  const captureError = (error, context = {}) => {
    const promise = hooks.callHookParallel("error", error, context).catch((error_) => {
      console.error("Error while capturing another error", error_);
    });
    if (context.event && isEvent(context.event)) {
      const errors = context.event.context.nitro?.errors;
      if (errors) {
        errors.push({ error, context });
      }
      if (context.event.waitUntil) {
        context.event.waitUntil(promise);
      }
    }
  };
  const h3App = createApp({
    debug: destr(true),
    onError: (error, event) => {
      captureError(error, { event, tags: ["request"] });
      return errorHandler(error, event);
    },
    onRequest: async (event) => {
      event.context.nitro = event.context.nitro || { errors: [] };
      const fetchContext = event.node.req?.__unenv__;
      if (fetchContext?._platform) {
        event.context = {
          _platform: fetchContext?._platform,
          // #3335
          ...fetchContext._platform,
          ...event.context
        };
      }
      if (!event.context.waitUntil && fetchContext?.waitUntil) {
        event.context.waitUntil = fetchContext.waitUntil;
      }
      event.fetch = (req, init) => fetchWithEvent(event, req, init, { fetch: localFetch });
      event.$fetch = (req, init) => fetchWithEvent(event, req, init, {
        fetch: $fetch
      });
      event.waitUntil = (promise) => {
        if (!event.context.nitro._waitUntilPromises) {
          event.context.nitro._waitUntilPromises = [];
        }
        event.context.nitro._waitUntilPromises.push(promise);
        if (event.context.waitUntil) {
          event.context.waitUntil(promise);
        }
      };
      event.captureError = (error, context) => {
        captureError(error, { event, ...context });
      };
      await nitroApp$1.hooks.callHook("request", event).catch((error) => {
        captureError(error, { event, tags: ["request"] });
      });
    },
    onBeforeResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("beforeResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    },
    onAfterResponse: async (event, response) => {
      await nitroApp$1.hooks.callHook("afterResponse", event, response).catch((error) => {
        captureError(error, { event, tags: ["request", "response"] });
      });
    }
  });
  const router = createRouter$1({
    preemptive: true
  });
  const nodeHandler = toNodeListener(h3App);
  const localCall = (aRequest) => callNodeRequestHandler(
    nodeHandler,
    aRequest
  );
  const localFetch = (input, init) => {
    if (!input.toString().startsWith("/")) {
      return globalThis.fetch(input, init);
    }
    return fetchNodeRequestHandler(
      nodeHandler,
      input,
      init
    ).then((response) => normalizeFetchResponse(response));
  };
  const $fetch = createFetch({
    fetch: localFetch,
    Headers: Headers$1,
    defaults: { baseURL: config.app.baseURL }
  });
  globalThis.$fetch = $fetch;
  h3App.use(createRouteRulesHandler({ localFetch }));
  const hasCacheRules = Object.values(config.nitro.routeRules || {}).some(
    (rule) => rule.cache
  );
  for (const h of handlers) {
    let handler = h.lazy ? lazyEventHandler(h.handler) : h.handler;
    if (h.middleware || !h.route) {
      const middlewareBase = (config.app.baseURL + (h.route || "/")).replace(
        /\/+/g,
        "/"
      );
      h3App.use(middlewareBase, handler);
    } else {
      if (hasCacheRules) {
        handler = withRouteRulesCache(handler);
      }
      router.use(h.route, handler, h.method);
    }
  }
  h3App.use(config.app.baseURL, router.handler);
  const app = {
    hooks,
    h3App,
    router,
    localCall,
    localFetch,
    captureError
  };
  return app;
}
function withRouteRulesCache(handler) {
  const cachedHandlers = /* @__PURE__ */ new Map();
  const _handler = eventHandler((event) => {
    const cacheRule = getRouteCacheRule(event);
    if (!cacheRule) {
      return handler(event);
    }
    const key = JSON.stringify(cacheRule);
    let cachedHandler = cachedHandlers.get(key);
    if (!cachedHandler) {
      cachedHandler = cachedEventHandler(handler, {
        group: "nitro/routes",
        ...cacheRule
      });
      cachedHandlers.set(key, cachedHandler);
    }
    return cachedHandler(event);
  });
  if (handler.__resolve__) {
    _handler.__resolve__ = handler.__resolve__;
  }
  if (handler.__websocket__) {
    _handler.__websocket__ = handler.__websocket__;
  }
  return _handler;
}
function runNitroPlugins(nitroApp2) {
  for (const plugin of plugins) {
    try {
      plugin(nitroApp2);
    } catch (error) {
      nitroApp2.captureError(error, { tags: ["plugin"] });
      throw error;
    }
  }
}
const nitroApp$1 = createNitroApp();
function useNitroApp() {
  return nitroApp$1;
}
runNitroPlugins(nitroApp$1);

if (!globalThis.crypto) {
  globalThis.crypto = crypto$1.webcrypto;
}
const { NITRO_NO_UNIX_SOCKET, NITRO_DEV_WORKER_ID } = process.env;
trapUnhandledNodeErrors();
parentPort?.on("message", (msg) => {
  if (msg && msg.event === "shutdown") {
    shutdown();
  }
});
const nitroApp = useNitroApp();
const server$1 = new Server(toNodeListener(nitroApp.h3App));
let listener;
const upgradedSockets = /* @__PURE__ */ new Set();
listen().catch(() => listen(
  true
  /* use random port */
)).catch((error) => {
  console.error("Dev worker failed to listen:", error);
  return shutdown();
});
nitroApp.router.get(
  "/_nitro/tasks",
  defineEventHandler(async (event) => {
    const _tasks = await Promise.all(
      Object.entries(tasks).map(async ([name, task]) => {
        const _task = await task.resolve?.();
        return [name, { description: _task?.meta?.description }];
      })
    );
    return {
      tasks: Object.fromEntries(_tasks),
      scheduledTasks
    };
  })
);
nitroApp.router.use(
  "/_nitro/tasks/:name",
  defineEventHandler(async (event) => {
    const name = getRouterParam(event, "name");
    const payload = {
      ...getQuery$1(event),
      ...await readBody(event).then((r) => r?.payload).catch(() => ({}))
    };
    return await runTask(name, { payload });
  })
);
function listen(useRandomPort = Boolean(
  NITRO_NO_UNIX_SOCKET || process.versions.webcontainer || "Bun" in globalThis && process.platform === "win32"
)) {
  return new Promise((resolve, reject) => {
    try {
      const onListen = () => {
        const address = server$1.address();
        parentPort?.postMessage({
          event: "listen",
          address: typeof address === "string" ? { socketPath: address } : { host: "127.0.0.1", port: address?.port }
        });
        resolve();
      };
      listener = useRandomPort ? server$1.listen(0, "127.0.0.1", onListen) : server$1.listen(getSocketAddress(), onListen);
    } catch (error) {
      reject(error);
    }
  });
}
function getSocketAddress() {
  const socketName = `nitro-worker-${process.pid}-${threadId}-${NITRO_DEV_WORKER_ID}-${Math.round(Math.random() * 1e4)}.sock`;
  if (process.platform === "win32") {
    return join(String.raw`\\.\pipe`, socketName);
  }
  if (process.platform === "linux") {
    const nodeMajor = Number.parseInt(process.versions.node.split(".")[0], 10);
    if (nodeMajor >= 20) {
      return `\0${socketName}`;
    }
  }
  return join(tmpdir(), socketName);
}
async function shutdown() {
  server$1.closeAllConnections?.();
  for (const socket of upgradedSockets) {
    socket.destroy();
  }
  await Promise.all([
    new Promise((resolve) => listener?.close(resolve)),
    nitroApp.hooks.callHook("close").catch(console.error)
  ]);
  parentPort?.postMessage({ event: "exit" });
}

const _messages = {
	"appName": "Nuxt",
	"version": "",
	"status": 500,
	"statusText": "Server error",
	"description": "This page is temporarily unavailable."
};
const template$1 = (messages) => {
	messages = {
		..._messages,
		...messages
	};
	return "<!DOCTYPE html><html lang=\"en\"><head><title>" + escapeHtml(messages.status) + " - " + escapeHtml(messages.statusText) + " | " + escapeHtml(messages.appName) + "</title><meta charset=\"utf-8\"><meta content=\"width=device-width,initial-scale=1,minimum-scale=1\" name=\"viewport\"><style>.spotlight{background:linear-gradient(45deg,#00dc82,#36e4da 50%,#0047e1);filter:blur(20vh)}*,:after,:before{border-color:var(--un-default-border-color,#e5e7eb);border-style:solid;border-width:0;box-sizing:border-box}:after,:before{--un-content:\"\"}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-moz-tab-size:4;tab-size:4;-webkit-tap-highlight-color:transparent}body{line-height:inherit;margin:0}h1{font-size:inherit;font-weight:inherit}h1,p{margin:0}*,:after,:before{--un-rotate:0;--un-rotate-x:0;--un-rotate-y:0;--un-rotate-z:0;--un-scale-x:1;--un-scale-y:1;--un-scale-z:1;--un-skew-x:0;--un-skew-y:0;--un-translate-x:0;--un-translate-y:0;--un-translate-z:0;--un-pan-x: ;--un-pan-y: ;--un-pinch-zoom: ;--un-scroll-snap-strictness:proximity;--un-ordinal: ;--un-slashed-zero: ;--un-numeric-figure: ;--un-numeric-spacing: ;--un-numeric-fraction: ;--un-border-spacing-x:0;--un-border-spacing-y:0;--un-ring-offset-shadow:0 0 transparent;--un-ring-shadow:0 0 transparent;--un-shadow-inset: ;--un-shadow:0 0 transparent;--un-ring-inset: ;--un-ring-offset-width:0px;--un-ring-offset-color:#fff;--un-ring-width:0px;--un-ring-color:rgba(147,197,253,.5);--un-blur: ;--un-brightness: ;--un-contrast: ;--un-drop-shadow: ;--un-grayscale: ;--un-hue-rotate: ;--un-invert: ;--un-saturate: ;--un-sepia: ;--un-backdrop-blur: ;--un-backdrop-brightness: ;--un-backdrop-contrast: ;--un-backdrop-grayscale: ;--un-backdrop-hue-rotate: ;--un-backdrop-invert: ;--un-backdrop-opacity: ;--un-backdrop-saturate: ;--un-backdrop-sepia: }.fixed{position:fixed}.-bottom-1\\/2{bottom:-50%}.left-0{left:0}.right-0{right:0}.grid{display:grid}.mb-16{margin-bottom:4rem}.mb-8{margin-bottom:2rem}.h-1\\/2{height:50%}.max-w-520px{max-width:520px}.min-h-screen{min-height:100vh}.place-content-center{place-content:center}.overflow-hidden{overflow:hidden}.bg-white{--un-bg-opacity:1;background-color:rgb(255 255 255/var(--un-bg-opacity))}.px-8{padding-left:2rem;padding-right:2rem}.text-center{text-align:center}.text-8xl{font-size:6rem;line-height:1}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-black{--un-text-opacity:1;color:rgb(0 0 0/var(--un-text-opacity))}.font-light{font-weight:300}.font-medium{font-weight:500}.leading-tight{line-height:1.25}.font-sans{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}@media(prefers-color-scheme:dark){.dark\\:bg-black{--un-bg-opacity:1;background-color:rgb(0 0 0/var(--un-bg-opacity))}.dark\\:text-white{--un-text-opacity:1;color:rgb(255 255 255/var(--un-text-opacity))}}@media(min-width:640px){.sm\\:px-0{padding-left:0;padding-right:0}.sm\\:text-4xl{font-size:2.25rem;line-height:2.5rem}}</style><script>!function(){const e=document.createElement(\"link\").relList;if(!(e&&e.supports&&e.supports(\"modulepreload\"))){for(const e of document.querySelectorAll('link[rel=\"modulepreload\"]'))r(e);new MutationObserver(e=>{for(const o of e)if(\"childList\"===o.type)for(const e of o.addedNodes)\"LINK\"===e.tagName&&\"modulepreload\"===e.rel&&r(e)}).observe(document,{childList:!0,subtree:!0})}function r(e){if(e.ep)return;e.ep=!0;const r=function(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),\"use-credentials\"===e.crossOrigin?r.credentials=\"include\":\"anonymous\"===e.crossOrigin?r.credentials=\"omit\":r.credentials=\"same-origin\",r}(e);fetch(e.href,r)}}();<\/script></head><body class=\"antialiased bg-white dark:bg-black dark:text-white font-sans grid min-h-screen overflow-hidden place-content-center text-black\"><div class=\"-bottom-1/2 fixed h-1/2 left-0 right-0 spotlight\"></div><div class=\"max-w-520px text-center\"><h1 class=\"font-medium mb-8 sm:text-10xl text-8xl\">" + escapeHtml(messages.status) + "</h1><p class=\"font-light leading-tight mb-16 px-8 sm:px-0 sm:text-4xl text-xl\">" + escapeHtml(messages.description) + "</p></div></body></html>";
};

const error500 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  template: template$1
}, Symbol.toStringTag, { value: 'Module' }));

const server = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: viteNodeEntry_mjs
}, Symbol.toStringTag, { value: 'Module' }));

const client_manifest = () => viteNodeFetch.getManifest();

const client_manifest$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: client_manifest
}, Symbol.toStringTag, { value: 'Module' }));

const template = "";

const _virtual__spaTemplate = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  template: template
}, Symbol.toStringTag, { value: 'Module' }));

const styles = {};

const styles$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: styles
}, Symbol.toStringTag, { value: 'Module' }));

const _page__get$2 = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const pageId = getRouterParam(event, "page");
  try {
    const { projets } = await import('file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/data/projets.js');
    const { chiffres } = await import('file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/data/chiffres.js');
    const { annonces } = await import('file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/data/annonces.js');
    const { histoire, equipe } = await import('file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/data/entreprise.js');
    const { phototheque } = await import('file:///Users/mac/Desktop/Perso/ACOGIM/acogim-ci-site/data/phototheque.js');
    const contenus = {
      "accueil": {
        nom: "Accueil",
        sections: {
          projets: { type: "data", label: "Projets", data: projets },
          chiffres: { type: "data", label: "Chiffres cl\xE9s", data: chiffres },
          annonces: { type: "data", label: "Annonces immobili\xE8res", data: annonces }
        }
      },
      "qui-sommes-nous": {
        nom: "Qui sommes-nous",
        sections: {
          histoire: { type: "data", label: "Historique", data: histoire == null ? void 0 : histoire.etapes },
          equipe: { type: "data", label: "\xC9quipe", data: equipe == null ? void 0 : equipe.membres }
        }
      },
      "realisations": {
        nom: "R\xE9alisations",
        sections: {
          projets: { type: "data", label: "Projets", data: projets }
        }
      },
      "phototheque": {
        nom: "Phototh\xE8que",
        sections: {
          photos: { type: "data", label: "Photos", data: phototheque }
        }
      },
      "immobilier": {
        nom: "Activit\xE9 - Immobilier",
        sections: {
          proprietes: { type: "data", label: "Propri\xE9t\xE9s", data: phototheque == null ? void 0 : phototheque.filter((p) => p.categorie === "Immobilier") }
        }
      },
      "industrie": {
        nom: "Activit\xE9 - Industrie",
        sections: {
          projets: { type: "data", label: "Projets", data: projets == null ? void 0 : projets.filter((p) => p.categorie === "Industrie") }
        }
      },
      "construction": {
        nom: "Activit\xE9 - Construction",
        sections: {
          projets: { type: "data", label: "Projets", data: projets == null ? void 0 : projets.filter((p) => p.categorie === "Construction") }
        }
      }
    };
    const contenu = contenus[pageId];
    if (!contenu) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
    return contenu;
  } catch (err) {
    console.error(...oo_tx(`1916370913_66_4_66_33_11`, "Erreur:", err));
    throw createError({ statusCode: 500, statusMessage: "Erreur lors du chargement" });
  }
});
function oo_cm$1() {
  try {
    return (0, eval)("globalThis._console_ninja") || (0, eval)(`/* https://github.com/wallabyjs/console-ninja#how-does-it-work */'use strict';var _0x195204=_0x2f7a;(function(_0x2268f0,_0x1160cd){var _0x5cfd2e=_0x2f7a,_0x6da605=_0x2268f0();while(!![]){try{var _0x4d77eb=parseInt(_0x5cfd2e(0x253))/0x1+-parseInt(_0x5cfd2e(0x285))/0x2+parseInt(_0x5cfd2e(0x282))/0x3*(-parseInt(_0x5cfd2e(0x265))/0x4)+-parseInt(_0x5cfd2e(0x256))/0x5+-parseInt(_0x5cfd2e(0x24f))/0x6*(parseInt(_0x5cfd2e(0x1b4))/0x7)+parseInt(_0x5cfd2e(0x19a))/0x8+parseInt(_0x5cfd2e(0x279))/0x9;if(_0x4d77eb===_0x1160cd)break;else _0x6da605['push'](_0x6da605['shift']());}catch(_0x15bd09){_0x6da605['push'](_0x6da605['shift']());}}}(_0x4732,0x57eea));function z(_0x14ed5f,_0x51ee36,_0x2d3c37,_0x3fb11b,_0x583ae2,_0x404d54){var _0x2582e3=_0x2f7a,_0x26cf22,_0x1f9def,_0x43cb64,_0x392afa;this[_0x2582e3(0x20d)]=_0x14ed5f,this[_0x2582e3(0x1fd)]=_0x51ee36,this[_0x2582e3(0x277)]=_0x2d3c37,this[_0x2582e3(0x290)]=_0x3fb11b,this[_0x2582e3(0x1ea)]=_0x583ae2,this[_0x2582e3(0x233)]=_0x404d54,this['_allowedToSend']=!0x0,this[_0x2582e3(0x1a6)]=!0x0,this[_0x2582e3(0x271)]=!0x1,this['_connecting']=!0x1,this[_0x2582e3(0x247)]=((_0x1f9def=(_0x26cf22=_0x14ed5f[_0x2582e3(0x1ad)])==null?void 0x0:_0x26cf22[_0x2582e3(0x287)])==null?void 0x0:_0x1f9def[_0x2582e3(0x211)])==='edge',this[_0x2582e3(0x206)]=!((_0x392afa=(_0x43cb64=this[_0x2582e3(0x20d)][_0x2582e3(0x1ad)])==null?void 0x0:_0x43cb64['versions'])!=null&&_0x392afa[_0x2582e3(0x1ca)])&&!this[_0x2582e3(0x247)],this['_WebSocketClass']=null,this[_0x2582e3(0x1f4)]=0x0,this[_0x2582e3(0x1fc)]=0x14,this['_webSocketErrorDocsLink']=_0x2582e3(0x218),this['_sendErrorMessage']=(this['_inBrowser']?_0x2582e3(0x276):'Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20restarting\\x20the\\x20process\\x20may\\x20help;\\x20also\\x20see\\x20')+this['_webSocketErrorDocsLink'];}z[_0x195204(0x22e)]['getWebSocketClass']=async function(){var _0x3295b5=_0x195204,_0x24b844,_0x57d7f7;if(this['_WebSocketClass'])return this[_0x3295b5(0x228)];let _0x629df9;if(this['_inBrowser']||this[_0x3295b5(0x247)])_0x629df9=this[_0x3295b5(0x20d)][_0x3295b5(0x1dc)];else{if((_0x24b844=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])!=null&&_0x24b844[_0x3295b5(0x224)])_0x629df9=(_0x57d7f7=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])==null?void 0x0:_0x57d7f7[_0x3295b5(0x224)];else try{_0x629df9=(await new Function('path',_0x3295b5(0x1d6),_0x3295b5(0x290),_0x3295b5(0x26e))(await(0x0,eval)(_0x3295b5(0x1c5)),await(0x0,eval)(_0x3295b5(0x231)),this[_0x3295b5(0x290)]))['default'];}catch{try{_0x629df9=require(require(_0x3295b5(0x226))[_0x3295b5(0x29c)](this[_0x3295b5(0x290)],'ws'));}catch{throw new Error(_0x3295b5(0x1c0));}}}return this[_0x3295b5(0x228)]=_0x629df9,_0x629df9;},z[_0x195204(0x22e)][_0x195204(0x21f)]=function(){var _0x2034ab=_0x195204;this[_0x2034ab(0x23c)]||this[_0x2034ab(0x271)]||this[_0x2034ab(0x1f4)]>=this['_maxConnectAttemptCount']||(this['_allowedToConnectOnSend']=!0x1,this[_0x2034ab(0x23c)]=!0x0,this['_connectAttemptCount']++,this[_0x2034ab(0x19b)]=new Promise((_0x37933c,_0x100663)=>{var _0x5afa1c=_0x2034ab;this[_0x5afa1c(0x1ba)]()[_0x5afa1c(0x28a)](_0xef4ab9=>{var _0x408af7=_0x5afa1c;let _0x241d0e=new _0xef4ab9(_0x408af7(0x1cd)+(!this[_0x408af7(0x206)]&&this[_0x408af7(0x1ea)]?_0x408af7(0x237):this[_0x408af7(0x1fd)])+':'+this[_0x408af7(0x277)]);_0x241d0e[_0x408af7(0x27c)]=()=>{var _0x577ad2=_0x408af7;this['_allowedToSend']=!0x1,this[_0x577ad2(0x1be)](_0x241d0e),this[_0x577ad2(0x20f)](),_0x100663(new Error(_0x577ad2(0x24b)));},_0x241d0e[_0x408af7(0x1d1)]=()=>{var _0x19decb=_0x408af7;this['_inBrowser']||_0x241d0e[_0x19decb(0x244)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)](),_0x37933c(_0x241d0e);},_0x241d0e[_0x408af7(0x252)]=()=>{var _0xe9b6a9=_0x408af7;this[_0xe9b6a9(0x1a6)]=!0x0,this[_0xe9b6a9(0x1be)](_0x241d0e),this[_0xe9b6a9(0x20f)]();},_0x241d0e[_0x408af7(0x1d0)]=_0x4f9852=>{var _0x5ae3f3=_0x408af7;try{if(!(_0x4f9852!=null&&_0x4f9852['data'])||!this[_0x5ae3f3(0x233)])return;let _0x5298e2=JSON['parse'](_0x4f9852['data']);this[_0x5ae3f3(0x233)](_0x5298e2[_0x5ae3f3(0x284)],_0x5298e2[_0x5ae3f3(0x1b9)],this[_0x5ae3f3(0x20d)],this['_inBrowser']);}catch{}};})[_0x5afa1c(0x28a)](_0x33dd85=>(this[_0x5afa1c(0x271)]=!0x0,this[_0x5afa1c(0x23c)]=!0x1,this[_0x5afa1c(0x1a6)]=!0x1,this[_0x5afa1c(0x255)]=!0x0,this['_connectAttemptCount']=0x0,_0x33dd85))[_0x5afa1c(0x1dd)](_0x3f8758=>(this['_connected']=!0x1,this['_connecting']=!0x1,console[_0x5afa1c(0x1e9)](_0x5afa1c(0x23e)+this[_0x5afa1c(0x28b)]),_0x100663(new Error(_0x5afa1c(0x242)+(_0x3f8758&&_0x3f8758[_0x5afa1c(0x1f2)])))));}));},z[_0x195204(0x22e)]['_disposeWebsocket']=function(_0x2afd99){var _0x1f67d5=_0x195204;this[_0x1f67d5(0x271)]=!0x1,this[_0x1f67d5(0x23c)]=!0x1;try{_0x2afd99[_0x1f67d5(0x252)]=null,_0x2afd99['onerror']=null,_0x2afd99[_0x1f67d5(0x1d1)]=null;}catch{}try{_0x2afd99['readyState']<0x2&&_0x2afd99[_0x1f67d5(0x1a4)]();}catch{}},z[_0x195204(0x22e)][_0x195204(0x20f)]=function(){var _0xdd8ee2=_0x195204;clearTimeout(this['_reconnectTimeout']),!(this[_0xdd8ee2(0x1f4)]>=this[_0xdd8ee2(0x1fc)])&&(this[_0xdd8ee2(0x1a3)]=setTimeout(()=>{var _0x455155=_0xdd8ee2,_0x20fb82;this[_0x455155(0x271)]||this[_0x455155(0x23c)]||(this[_0x455155(0x21f)](),(_0x20fb82=this[_0x455155(0x19b)])==null||_0x20fb82['catch'](()=>this[_0x455155(0x20f)]()));},0x1f4),this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]&&this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]());},z[_0x195204(0x22e)][_0x195204(0x208)]=async function(_0x130e82){var _0xe33732=_0x195204;try{if(!this[_0xe33732(0x255)])return;this[_0xe33732(0x1a6)]&&this['_connectToHostNow'](),(await this[_0xe33732(0x19b)])['send'](JSON[_0xe33732(0x25d)](_0x130e82));}catch(_0x14c437){this[_0xe33732(0x193)]?console[_0xe33732(0x1e9)](this['_sendErrorMessage']+':\\x20'+(_0x14c437&&_0x14c437[_0xe33732(0x1f2)])):(this[_0xe33732(0x193)]=!0x0,console[_0xe33732(0x1e9)](this[_0xe33732(0x19f)]+':\\x20'+(_0x14c437&&_0x14c437['message']),_0x130e82)),this[_0xe33732(0x255)]=!0x1,this[_0xe33732(0x20f)]();}};function H(_0x383215,_0x4c07fb,_0x332f80,_0x4b3e5c,_0x540ed6,_0x1d475b,_0x291d95,_0x185936=ne){var _0x3986dc=_0x195204;let _0x1f3d8b=_0x332f80[_0x3986dc(0x289)](',')[_0x3986dc(0x260)](_0x136526=>{var _0x405e2e=_0x3986dc,_0x3b8756,_0x26d4b8,_0x4026ea,_0x2e5b3c,_0x718fb2,_0x15bcaa,_0x5aaab2,_0x42e51e;try{if(!_0x383215[_0x405e2e(0x294)]){let _0x444e32=((_0x26d4b8=(_0x3b8756=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x3b8756[_0x405e2e(0x209)])==null?void 0x0:_0x26d4b8[_0x405e2e(0x1ca)])||((_0x2e5b3c=(_0x4026ea=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x4026ea[_0x405e2e(0x287)])==null?void 0x0:_0x2e5b3c[_0x405e2e(0x211)])===_0x405e2e(0x27b);(_0x540ed6==='next.js'||_0x540ed6===_0x405e2e(0x1d8)||_0x540ed6===_0x405e2e(0x27a)||_0x540ed6===_0x405e2e(0x1a0))&&(_0x540ed6+=_0x444e32?'\\x20server':_0x405e2e(0x1c7));let _0x50ae7a='';_0x540ed6===_0x405e2e(0x223)&&(_0x50ae7a=(((_0x5aaab2=(_0x15bcaa=(_0x718fb2=_0x383215[_0x405e2e(0x1f0)])==null?void 0x0:_0x718fb2[_0x405e2e(0x1d4)])==null?void 0x0:_0x15bcaa[_0x405e2e(0x190)])==null?void 0x0:_0x5aaab2['osName'])||_0x405e2e(0x268))[_0x405e2e(0x191)](),_0x50ae7a&&(_0x540ed6+='\\x20'+_0x50ae7a,(_0x50ae7a===_0x405e2e(0x1eb)||_0x50ae7a===_0x405e2e(0x268)&&((_0x42e51e=_0x383215[_0x405e2e(0x272)])==null?void 0x0:_0x42e51e['hostname'])===_0x405e2e(0x1a9))&&(_0x4c07fb=_0x405e2e(0x1a9)))),_0x383215[_0x405e2e(0x294)]={'id':+new Date(),'tool':_0x540ed6},_0x291d95&&_0x540ed6&&!_0x444e32&&(_0x50ae7a?console[_0x405e2e(0x195)](_0x405e2e(0x1d9)+_0x50ae7a+_0x405e2e(0x20a)):console['log']('%c\\x20Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20'+(_0x540ed6[_0x405e2e(0x230)](0x0)['toUpperCase']()+_0x540ed6['substr'](0x1))+',',_0x405e2e(0x20b),_0x405e2e(0x1d5)));}let _0x10d137=new z(_0x383215,_0x4c07fb,_0x136526,_0x4b3e5c,_0x1d475b,_0x185936);return _0x10d137[_0x405e2e(0x208)][_0x405e2e(0x24a)](_0x10d137);}catch(_0x26659e){return console[_0x405e2e(0x1e9)](_0x405e2e(0x1a5),_0x26659e&&_0x26659e[_0x405e2e(0x1f2)]),()=>{};}});return _0x2fe3bb=>_0x1f3d8b[_0x3986dc(0x20c)](_0x17fa01=>_0x17fa01(_0x2fe3bb));}function ne(_0x53c288,_0x55ea24,_0x35c370,_0x2f251c){_0x2f251c&&_0x53c288==='reload'&&_0x35c370['location']['reload']();}function b(_0x4ef60e){var _0x95bf43=_0x195204,_0x43cdbd,_0x1bdc1e;let _0x3006d1=function(_0x2c774a,_0xc85294){return _0xc85294-_0x2c774a;},_0x1f9fc9;if(_0x4ef60e[_0x95bf43(0x292)])_0x1f9fc9=function(){return _0x4ef60e['performance']['now']();};else{if(_0x4ef60e[_0x95bf43(0x1ad)]&&_0x4ef60e[_0x95bf43(0x1ad)][_0x95bf43(0x238)]&&((_0x1bdc1e=(_0x43cdbd=_0x4ef60e[_0x95bf43(0x1ad)])==null?void 0x0:_0x43cdbd[_0x95bf43(0x287)])==null?void 0x0:_0x1bdc1e[_0x95bf43(0x211)])!==_0x95bf43(0x27b))_0x1f9fc9=function(){var _0x32b222=_0x95bf43;return _0x4ef60e[_0x32b222(0x1ad)][_0x32b222(0x238)]();},_0x3006d1=function(_0x1b6a9b,_0x1c5c3b){return 0x3e8*(_0x1c5c3b[0x0]-_0x1b6a9b[0x0])+(_0x1c5c3b[0x1]-_0x1b6a9b[0x1])/0xf4240;};else try{let {performance:_0x5bfdf4}=require(_0x95bf43(0x281));_0x1f9fc9=function(){var _0x3e3150=_0x95bf43;return _0x5bfdf4[_0x3e3150(0x21e)]();};}catch{_0x1f9fc9=function(){return+new Date();};}}return{'elapsed':_0x3006d1,'timeStamp':_0x1f9fc9,'now':()=>Date[_0x95bf43(0x21e)]()};}function X(_0x5f07b9,_0x33ce5a,_0x2be0b2){var _0x35db8a=_0x195204,_0x3b58c7,_0x180682,_0x88021a,_0x2bd326,_0x2045ed,_0x206c43,_0x4adb41;if(_0x5f07b9['_consoleNinjaAllowedToStart']!==void 0x0)return _0x5f07b9[_0x35db8a(0x29a)];let _0x33ae43=((_0x180682=(_0x3b58c7=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x3b58c7[_0x35db8a(0x209)])==null?void 0x0:_0x180682['node'])||((_0x2bd326=(_0x88021a=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x88021a[_0x35db8a(0x287)])==null?void 0x0:_0x2bd326['NEXT_RUNTIME'])==='edge',_0x32aa86=!!(_0x2be0b2===_0x35db8a(0x223)&&((_0x2045ed=_0x5f07b9[_0x35db8a(0x1f0)])==null?void 0x0:_0x2045ed['modules']));function _0x5cf67b(_0x269e80){var _0x2a330a=_0x35db8a;if(_0x269e80[_0x2a330a(0x246)]('/')&&_0x269e80[_0x2a330a(0x1df)]('/')){let _0x86d309=new RegExp(_0x269e80[_0x2a330a(0x27f)](0x1,-0x1));return _0x217907=>_0x86d309[_0x2a330a(0x26d)](_0x217907);}else{if(_0x269e80[_0x2a330a(0x24d)]('*')||_0x269e80[_0x2a330a(0x24d)]('?')){let _0x51dcd8=new RegExp('^'+_0x269e80['replace'](/\\./g,String[_0x2a330a(0x219)](0x5c)+'.')[_0x2a330a(0x1c4)](/\\*/g,'.*')[_0x2a330a(0x1c4)](/\\?/g,'.')+String[_0x2a330a(0x219)](0x24));return _0xd00967=>_0x51dcd8[_0x2a330a(0x26d)](_0xd00967);}else return _0xf2c7c7=>_0xf2c7c7===_0x269e80;}}let _0x509c50=_0x33ce5a[_0x35db8a(0x260)](_0x5cf67b);return _0x5f07b9[_0x35db8a(0x29a)]=_0x33ae43||!_0x33ce5a,!_0x5f07b9[_0x35db8a(0x29a)]&&((_0x206c43=_0x5f07b9[_0x35db8a(0x272)])==null?void 0x0:_0x206c43['hostname'])&&(_0x5f07b9[_0x35db8a(0x29a)]=_0x509c50[_0x35db8a(0x29f)](_0x1408cd=>_0x1408cd(_0x5f07b9[_0x35db8a(0x272)][_0x35db8a(0x269)]))),_0x32aa86&&!_0x5f07b9[_0x35db8a(0x29a)]&&!((_0x4adb41=_0x5f07b9[_0x35db8a(0x272)])!=null&&_0x4adb41[_0x35db8a(0x269)])&&(_0x5f07b9[_0x35db8a(0x29a)]=!0x0),_0x5f07b9['_consoleNinjaAllowedToStart'];}function _0x4732(){var _0x57b35a=['origin','expo','resolveGetters','message','parent','_connectAttemptCount','[object\\x20BigInt]','_getOwnPropertySymbols','length',{"resolveGetters":false,"defaultLimits":{"props":100,"elements":100,"strLength":51200,"totalStrLength":51200,"autoExpandLimit":5000,"autoExpandMaxDepth":10},"reducedLimits":{"props":5,"elements":5,"strLength":256,"totalStrLength":768,"autoExpandLimit":30,"autoExpandMaxDepth":2},"reducePolicy":{"perLogpoint":{"reduceOnCount":50,"reduceOnAccumulatedProcessingTimeMs":100,"resetWhenQuietMs":500,"resetOnProcessingTimeAverageMs":100},"global":{"reduceOnCount":1000,"reduceOnAccumulatedProcessingTimeMs":300,"resetWhenQuietMs":50,"resetOnProcessingTimeAverageMs":100}}},'NEGATIVE_INFINITY','hits','level','_maxConnectAttemptCount','host','constructor','symbol','defaultLimits','reducedLimits','perLogpoint','noFunctions','isExpressionToEvaluate','reduceOnAccumulatedProcessingTimeMs','_inBrowser','index','send','versions',',\\x20see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','background:\\x20rgb(30,30,30);\\x20color:\\x20rgb(255,213,92)','forEach','global','get','_attemptToReconnectShortly','string','NEXT_RUNTIME','_Symbol','setter','_hasSetOnItsPath','call','autoExpandLimit','coverage','https://tinyurl.com/37x8b79t','fromCharCode','_p_name','getOwnPropertySymbols','_isPrimitiveType','current','now','_connectToHostNow','unknown','sortProps','resetOnProcessingTimeAverageMs','react-native','_WebSocket','root_exp','path','console','_WebSocketClass','autoExpandPreviousObjects','_addLoadNode','Map','capped','next.js','prototype','_setNodeId','charAt','import(\\x27url\\x27)','error','eventReceivedCallback','Buffer','stackTraceLimit','expId','gateway.docker.internal','hrtime','nuxt','getOwnPropertyNames','getOwnPropertyDescriptor','_connecting','totalStrLength','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host,\\x20see\\x20','cappedElements','ninjaSuppressConsole','match','failed\\x20to\\x20connect\\x20to\\x20host:\\x20','serialize','_socket','_addObjectProperty','startsWith','_inNextEdge','rootExpression','HTMLAllCollection','bind','logger\\x20websocket\\x20error','strLength','includes','_hasSymbolPropertyOnItsPath','6GzjAam','_getOwnPropertyDescriptor','_setNodeLabel','onclose','458120YlgFGP','_setNodeQueryPath','_allowedToSend','736020DMURMB','concat','_additionalMetadata','props','indexOf','[object\\x20Date]','_dateToString','stringify','nan','unref','map','','hasOwnProperty','allStrLength','elements','8EffjFl','_addProperty','bound\\x20Promise','emulator','hostname','_setNodePermissions','resetWhenQuietMs','time','test','return\\x20import(url.pathToFileURL(path.join(nodeModules,\\x20\\x27ws/index.js\\x27)).toString());','valueOf','positiveInfinity','_connected','location','undefined','set','reducePolicy','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20refreshing\\x20the\\x20page\\x20may\\x20help;\\x20also\\x20see\\x20','port','bigint','4171095QHrWTK','astro','edge','onerror','_numberRegExp','_capIfString','slice','Boolean','perf_hooks','1054653YHMtUn','Error','method','493456GFKZLF','date','env','_property','split','then','_webSocketErrorDocsLink','_setNodeExpressionPath','stack','push','1.0.0','nodeModules','_treeNodePropertiesBeforeFullValue','performance','_p_length','_console_ninja_session','50857','timeStamp','_cleanNode','_isNegativeZero','_regExpToString','_consoleNinjaAllowedToStart','POSITIVE_INFINITY','join','_processTreeNodeResult','disabledTrace','some','substr','cappedProps','_isPrimitiveWrapperType','type','ExpoDevice','toLowerCase','value','_extendedWarning','disabledLog','log','Set','toString','sort','function','4858624aZjXPR','_ws','_getOwnPropertyNames','null','negativeInfinity','_sendErrorMessage','angular','number','_keyStrRegExp','_reconnectTimeout','close','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host','_allowedToConnectOnSend','unshift','_propertyName','10.0.2.2',["localhost","127.0.0.1","example.cypress.io","10.0.2.2","K2A.local","169.254.9.6"],'_isMap','autoExpand','process','_setNodeExpandableState','resolve','_objectToString','_console_ninja','depth','reduceLimits','501893ctwFSx','elapsed','String','1796157782688','_treeNodePropertiesAfterFullValue','args','getWebSocketClass','[object\\x20Map]','127.0.0.1','isArray','_disposeWebsocket','expressionsToEvaluate','failed\\x20to\\x20find\\x20and\\x20load\\x20WebSocket','_p_','_HTMLAllCollection','count','replace','import(\\x27path\\x27)','getter','\\x20browser','_isArray','trace','node','_sortProps','autoExpandMaxDepth','ws://','autoExpandPropertyCount','','onmessage','onopen','object','_blacklistedProperty','modules','see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','url','[object\\x20Array]','remix','Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','name','_quotedRegExp','WebSocket','catch','negativeZero','endsWith','Number','funcName','RegExp','_isSet','_ninjaIgnoreNextError','root_exp_id','_addFunctionsNode','_hasMapOnItsPath','iterator','warn','dockerizedApp','android','_type','reduceOnCount','array'];_0x4732=function(){return _0x57b35a;};return _0x4732();}function _0x2f7a(_0xeb906c,_0x4f3b8c){var _0x47323d=_0x4732();return _0x2f7a=function(_0x2f7a41,_0x41e614){_0x2f7a41=_0x2f7a41-0x190;var _0x866696=_0x47323d[_0x2f7a41];return _0x866696;},_0x2f7a(_0xeb906c,_0x4f3b8c);}function J(_0x46053b,_0x3c6834,_0x1ec023,_0x48c184,_0x15b25f,_0x5405c3){var _0x480028=_0x195204;_0x46053b=_0x46053b,_0x3c6834=_0x3c6834,_0x1ec023=_0x1ec023,_0x48c184=_0x48c184,_0x15b25f=_0x15b25f,_0x15b25f=_0x15b25f||{},_0x15b25f['defaultLimits']=_0x15b25f['defaultLimits']||{},_0x15b25f[_0x480028(0x201)]=_0x15b25f[_0x480028(0x201)]||{},_0x15b25f[_0x480028(0x275)]=_0x15b25f[_0x480028(0x275)]||{},_0x15b25f['reducePolicy'][_0x480028(0x202)]=_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]||{},_0x15b25f['reducePolicy']['global']=_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]||{};let _0x597238={'perLogpoint':{'reduceOnCount':_0x15b25f[_0x480028(0x275)]['perLogpoint'][_0x480028(0x1ed)]||0x32,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x205)]||0x64,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x26b)]||0x1f4,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]['resetOnProcessingTimeAverageMs']||0x64},'global':{'reduceOnCount':_0x15b25f['reducePolicy']['global']['reduceOnCount']||0x3e8,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)]['global'][_0x480028(0x205)]||0x12c,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)][_0x480028(0x26b)]||0x32,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]['resetOnProcessingTimeAverageMs']||0x64}},_0x2b7264=b(_0x46053b),_0x2ce284=_0x2b7264[_0x480028(0x1b5)],_0x27e285=_0x2b7264['timeStamp'];function _0x1400da(){var _0x1d7e58=_0x480028;this[_0x1d7e58(0x1a2)]=/^(?!(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$)[_$a-zA-Z\\xA0-\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*$/,this[_0x1d7e58(0x27d)]=/^(0|[1-9][0-9]*)$/,this[_0x1d7e58(0x1db)]=/'([^\\\\']|\\\\')*'/,this['_undefined']=_0x46053b['undefined'],this[_0x1d7e58(0x1c2)]=_0x46053b['HTMLAllCollection'],this[_0x1d7e58(0x250)]=Object[_0x1d7e58(0x23b)],this[_0x1d7e58(0x19c)]=Object[_0x1d7e58(0x23a)],this[_0x1d7e58(0x212)]=_0x46053b['Symbol'],this[_0x1d7e58(0x299)]=RegExp[_0x1d7e58(0x22e)]['toString'],this[_0x1d7e58(0x25c)]=Date[_0x1d7e58(0x22e)]['toString'];}_0x1400da['prototype'][_0x480028(0x243)]=function(_0xae9d3b,_0x3b959b,_0xf9d778,_0x5d8962){var _0x1af0b7=_0x480028,_0x3bd69a=this,_0x30a1e1=_0xf9d778[_0x1af0b7(0x1ac)];function _0x2f6616(_0x51d802,_0x4a66bf,_0x4062d0){var _0x1afe04=_0x1af0b7;_0x4a66bf['type']=_0x1afe04(0x220),_0x4a66bf[_0x1afe04(0x232)]=_0x51d802['message'],_0x4af4b4=_0x4062d0[_0x1afe04(0x1ca)][_0x1afe04(0x21d)],_0x4062d0[_0x1afe04(0x1ca)]['current']=_0x4a66bf,_0x3bd69a[_0x1afe04(0x291)](_0x4a66bf,_0x4062d0);}let _0x23e75c,_0x363645,_0x50fc73=_0x46053b['ninjaSuppressConsole'];_0x46053b['ninjaSuppressConsole']=!0x0,_0x46053b['console']&&(_0x23e75c=_0x46053b[_0x1af0b7(0x227)]['error'],_0x363645=_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)],_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=function(){}),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=function(){}));try{try{_0xf9d778[_0x1af0b7(0x1fb)]++,_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x229)][_0x1af0b7(0x28e)](_0x3b959b);var _0xcb7b74,_0x1801e6,_0x1c7499,_0x1a166a,_0xfeca43=[],_0xf7f634=[],_0x12da57,_0xee3f5=this[_0x1af0b7(0x1ec)](_0x3b959b),_0x41131d=_0xee3f5==='array',_0x1a412=!0x1,_0x59ea35=_0xee3f5===_0x1af0b7(0x199),_0x30516b=this[_0x1af0b7(0x21c)](_0xee3f5),_0x1bbe50=this[_0x1af0b7(0x2a2)](_0xee3f5),_0x1de2db=_0x30516b||_0x1bbe50,_0x1e5eae={},_0x2af45a=0x0,_0x369066=!0x1,_0x4af4b4,_0x45f307=/^(([1-9]{1}[0-9]*)|0)$/;if(_0xf9d778[_0x1af0b7(0x1b2)]){if(_0x41131d){if(_0x1801e6=_0x3b959b[_0x1af0b7(0x1f7)],_0x1801e6>_0xf9d778[_0x1af0b7(0x264)]){for(_0x1c7499=0x0,_0x1a166a=_0xf9d778[_0x1af0b7(0x264)],_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a['_addProperty'](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));_0xae9d3b[_0x1af0b7(0x23f)]=!0x0;}else{for(_0x1c7499=0x0,_0x1a166a=_0x1801e6,_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x266)](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));}_0xf9d778[_0x1af0b7(0x1ce)]+=_0xf7f634[_0x1af0b7(0x1f7)];}if(!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&!_0x30516b&&_0xee3f5!==_0x1af0b7(0x1b6)&&_0xee3f5!==_0x1af0b7(0x234)&&_0xee3f5!=='bigint'){var _0x2e7dfd=_0x5d8962[_0x1af0b7(0x259)]||_0xf9d778['props'];if(this[_0x1af0b7(0x1e3)](_0x3b959b)?(_0xcb7b74=0x0,_0x3b959b[_0x1af0b7(0x20c)](function(_0x940011){var _0x34a06c=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x34a06c(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x34a06c(0x204)]&&_0xf9d778[_0x34a06c(0x1ac)]&&_0xf9d778[_0x34a06c(0x1ce)]>_0xf9d778[_0x34a06c(0x216)]){_0x369066=!0x0;return;}_0xf7f634[_0x34a06c(0x28e)](_0x3bd69a[_0x34a06c(0x266)](_0xfeca43,_0x3b959b,'Set',_0xcb7b74++,_0xf9d778,function(_0x5ef5d0){return function(){return _0x5ef5d0;};}(_0x940011)));})):this['_isMap'](_0x3b959b)&&_0x3b959b[_0x1af0b7(0x20c)](function(_0xbf07ed,_0x3b0f1c){var _0x328d88=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x328d88(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x328d88(0x204)]&&_0xf9d778['autoExpand']&&_0xf9d778['autoExpandPropertyCount']>_0xf9d778[_0x328d88(0x216)]){_0x369066=!0x0;return;}var _0x2667b1=_0x3b0f1c[_0x328d88(0x197)]();_0x2667b1[_0x328d88(0x1f7)]>0x64&&(_0x2667b1=_0x2667b1[_0x328d88(0x27f)](0x0,0x64)+'...'),_0xf7f634['push'](_0x3bd69a[_0x328d88(0x266)](_0xfeca43,_0x3b959b,_0x328d88(0x22b),_0x2667b1,_0xf9d778,function(_0x3e08de){return function(){return _0x3e08de;};}(_0xbf07ed)));}),!_0x1a412){try{for(_0x12da57 in _0x3b959b)if(!(_0x41131d&&_0x45f307['test'](_0x12da57))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778['autoExpandLimit']){_0x369066=!0x0;break;}_0xf7f634['push'](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}catch{}if(_0x1e5eae[_0x1af0b7(0x293)]=!0x0,_0x59ea35&&(_0x1e5eae[_0x1af0b7(0x21a)]=!0x0),!_0x369066){var _0x1c50b2=[]['concat'](this['_getOwnPropertyNames'](_0x3b959b))[_0x1af0b7(0x257)](this[_0x1af0b7(0x1f6)](_0x3b959b));for(_0xcb7b74=0x0,_0x1801e6=_0x1c50b2[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)if(_0x12da57=_0x1c50b2[_0xcb7b74],!(_0x41131d&&_0x45f307[_0x1af0b7(0x26d)](_0x12da57['toString']()))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)&&!_0x1e5eae[typeof _0x12da57!=_0x1af0b7(0x1ff)?_0x1af0b7(0x1c1)+_0x12da57[_0x1af0b7(0x197)]():_0x12da57]){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778[_0x1af0b7(0x216)]){_0x369066=!0x0;break;}_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}}}}if(_0xae9d3b['type']=_0xee3f5,_0x1de2db?(_0xae9d3b['value']=_0x3b959b[_0x1af0b7(0x26f)](),this[_0x1af0b7(0x27e)](_0xee3f5,_0xae9d3b,_0xf9d778,_0x5d8962)):_0xee3f5===_0x1af0b7(0x286)?_0xae9d3b['value']=this[_0x1af0b7(0x25c)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5===_0x1af0b7(0x278)?_0xae9d3b[_0x1af0b7(0x192)]=_0x3b959b[_0x1af0b7(0x197)]():_0xee3f5===_0x1af0b7(0x1e2)?_0xae9d3b[_0x1af0b7(0x192)]=this[_0x1af0b7(0x299)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5==='symbol'&&this[_0x1af0b7(0x212)]?_0xae9d3b['value']=this[_0x1af0b7(0x212)]['prototype'][_0x1af0b7(0x197)][_0x1af0b7(0x215)](_0x3b959b):!_0xf9d778['depth']&&!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&(delete _0xae9d3b['value'],_0xae9d3b[_0x1af0b7(0x22c)]=!0x0),_0x369066&&(_0xae9d3b[_0x1af0b7(0x2a1)]=!0x0),_0x4af4b4=_0xf9d778['node'][_0x1af0b7(0x21d)],_0xf9d778['node']['current']=_0xae9d3b,this[_0x1af0b7(0x291)](_0xae9d3b,_0xf9d778),_0xf7f634[_0x1af0b7(0x1f7)]){for(_0xcb7b74=0x0,_0x1801e6=_0xf7f634[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)_0xf7f634[_0xcb7b74](_0xcb7b74);}_0xfeca43[_0x1af0b7(0x1f7)]&&(_0xae9d3b['props']=_0xfeca43);}catch(_0x14a0f5){_0x2f6616(_0x14a0f5,_0xae9d3b,_0xf9d778);}this[_0x1af0b7(0x258)](_0x3b959b,_0xae9d3b),this[_0x1af0b7(0x1b8)](_0xae9d3b,_0xf9d778),_0xf9d778[_0x1af0b7(0x1ca)][_0x1af0b7(0x21d)]=_0x4af4b4,_0xf9d778[_0x1af0b7(0x1fb)]--,_0xf9d778['autoExpand']=_0x30a1e1,_0xf9d778['autoExpand']&&_0xf9d778[_0x1af0b7(0x229)]['pop']();}finally{_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=_0x23e75c),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=_0x363645),_0x46053b[_0x1af0b7(0x240)]=_0x50fc73;}return _0xae9d3b;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1f6)]=function(_0xc6b0db){var _0x8ee234=_0x480028;return Object[_0x8ee234(0x21b)]?Object[_0x8ee234(0x21b)](_0xc6b0db):[];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1e3)]=function(_0x792a85){var _0x2b52c0=_0x480028;return!!(_0x792a85&&_0x46053b[_0x2b52c0(0x196)]&&this[_0x2b52c0(0x1b0)](_0x792a85)==='[object\\x20Set]'&&_0x792a85[_0x2b52c0(0x20c)]);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1d3)]=function(_0x4a271f,_0x163407,_0x1dcc83){var _0x5d94e3=_0x480028;if(!_0x1dcc83[_0x5d94e3(0x1f1)]){let _0x41be38=this[_0x5d94e3(0x250)](_0x4a271f,_0x163407);if(_0x41be38&&_0x41be38['get'])return!0x0;}return _0x1dcc83[_0x5d94e3(0x203)]?typeof _0x4a271f[_0x163407]==_0x5d94e3(0x199):!0x1;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1ec)]=function(_0x5b1982){var _0x348856=_0x480028,_0x5df905='';return _0x5df905=typeof _0x5b1982,_0x5df905===_0x348856(0x1d2)?this['_objectToString'](_0x5b1982)===_0x348856(0x1d7)?_0x5df905='array':this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x25b)?_0x5df905=_0x348856(0x286):this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x1f5)?_0x5df905=_0x348856(0x278):_0x5b1982===null?_0x5df905='null':_0x5b1982[_0x348856(0x1fe)]&&(_0x5df905=_0x5b1982[_0x348856(0x1fe)]['name']||_0x5df905):_0x5df905==='undefined'&&this[_0x348856(0x1c2)]&&_0x5b1982 instanceof this[_0x348856(0x1c2)]&&(_0x5df905=_0x348856(0x249)),_0x5df905;},_0x1400da[_0x480028(0x22e)]['_objectToString']=function(_0x33c8f9){var _0x298b38=_0x480028;return Object[_0x298b38(0x22e)][_0x298b38(0x197)][_0x298b38(0x215)](_0x33c8f9);},_0x1400da[_0x480028(0x22e)][_0x480028(0x21c)]=function(_0x6e0a99){var _0xdaf6e6=_0x480028;return _0x6e0a99==='boolean'||_0x6e0a99===_0xdaf6e6(0x210)||_0x6e0a99===_0xdaf6e6(0x1a1);},_0x1400da['prototype'][_0x480028(0x2a2)]=function(_0x25c3d1){var _0x4e3637=_0x480028;return _0x25c3d1===_0x4e3637(0x280)||_0x25c3d1===_0x4e3637(0x1b6)||_0x25c3d1===_0x4e3637(0x1e0);},_0x1400da['prototype'][_0x480028(0x266)]=function(_0x2fb8d2,_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7){var _0x4a4c41=this;return function(_0x24016b){var _0x3598e1=_0x2f7a,_0x4409c5=_0x7ffd25['node'][_0x3598e1(0x21d)],_0x213789=_0x7ffd25[_0x3598e1(0x1ca)]['index'],_0x5d95fa=_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)];_0x7ffd25[_0x3598e1(0x1ca)]['parent']=_0x4409c5,_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x207)]=typeof _0x36016c=='number'?_0x36016c:_0x24016b,_0x2fb8d2[_0x3598e1(0x28e)](_0x4a4c41['_property'](_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7)),_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)]=_0x5d95fa,_0x7ffd25['node'][_0x3598e1(0x207)]=_0x213789;};},_0x1400da[_0x480028(0x22e)]['_addObjectProperty']=function(_0x464801,_0x147b19,_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52){var _0x22c5a8=_0x480028,_0x4c6cc6=this;return _0x147b19[typeof _0x172cc8!=_0x22c5a8(0x1ff)?'_p_'+_0x172cc8[_0x22c5a8(0x197)]():_0x172cc8]=!0x0,function(_0x5959d5){var _0x5d34b6=_0x22c5a8,_0x9ec58d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x21d)],_0x5bf31d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)],_0x4c6c2e=_0x395403['node']['parent'];_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x9ec58d,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5959d5,_0x464801[_0x5d34b6(0x28e)](_0x4c6cc6['_property'](_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52)),_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x4c6c2e,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5bf31d;};},_0x1400da[_0x480028(0x22e)][_0x480028(0x288)]=function(_0x11a801,_0x23b867,_0x4ead03,_0x584d23,_0x3da8e5){var _0xefecc7=_0x480028,_0x2b5d31=this;_0x3da8e5||(_0x3da8e5=function(_0x44ce3e,_0x136b77){return _0x44ce3e[_0x136b77];});var _0x179bef=_0x4ead03[_0xefecc7(0x197)](),_0x5d1ccf=_0x584d23[_0xefecc7(0x1bf)]||{},_0x55a6cf=_0x584d23[_0xefecc7(0x1b2)],_0x4bc4ca=_0x584d23[_0xefecc7(0x204)];try{var _0x5c1cad=this[_0xefecc7(0x1ab)](_0x11a801),_0x97fd7f=_0x179bef;_0x5c1cad&&_0x97fd7f[0x0]==='\\x27'&&(_0x97fd7f=_0x97fd7f[_0xefecc7(0x2a0)](0x1,_0x97fd7f['length']-0x2));var _0x508636=_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf['_p_'+_0x97fd7f];_0x508636&&(_0x584d23[_0xefecc7(0x1b2)]=_0x584d23['depth']+0x1),_0x584d23[_0xefecc7(0x204)]=!!_0x508636;var _0x46e697=typeof _0x4ead03==_0xefecc7(0x1ff),_0x3d6921={'name':_0x46e697||_0x5c1cad?_0x179bef:this[_0xefecc7(0x1a8)](_0x179bef)};if(_0x46e697&&(_0x3d6921[_0xefecc7(0x1ff)]=!0x0),!(_0x23b867===_0xefecc7(0x1ee)||_0x23b867===_0xefecc7(0x283))){var _0x2bb9ae=this[_0xefecc7(0x250)](_0x11a801,_0x4ead03);if(_0x2bb9ae&&(_0x2bb9ae[_0xefecc7(0x274)]&&(_0x3d6921[_0xefecc7(0x213)]=!0x0),_0x2bb9ae[_0xefecc7(0x20e)]&&!_0x508636&&!_0x584d23[_0xefecc7(0x1f1)]))return _0x3d6921[_0xefecc7(0x1c6)]=!0x0,this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x289f3d;try{_0x289f3d=_0x3da8e5(_0x11a801,_0x4ead03);}catch(_0x4d65b1){return _0x3d6921={'name':_0x179bef,'type':_0xefecc7(0x220),'error':_0x4d65b1[_0xefecc7(0x1f2)]},this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x80fc0e=this[_0xefecc7(0x1ec)](_0x289f3d),_0x2aa496=this[_0xefecc7(0x21c)](_0x80fc0e);if(_0x3d6921[_0xefecc7(0x2a3)]=_0x80fc0e,_0x2aa496)this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x1f2566=_0xefecc7;_0x3d6921[_0x1f2566(0x192)]=_0x289f3d[_0x1f2566(0x26f)](),!_0x508636&&_0x2b5d31[_0x1f2566(0x27e)](_0x80fc0e,_0x3d6921,_0x584d23,{});});else{var _0x1b75d3=_0x584d23[_0xefecc7(0x1ac)]&&_0x584d23[_0xefecc7(0x1fb)]<_0x584d23[_0xefecc7(0x1cc)]&&_0x584d23[_0xefecc7(0x229)][_0xefecc7(0x25a)](_0x289f3d)<0x0&&_0x80fc0e!==_0xefecc7(0x199)&&_0x584d23[_0xefecc7(0x1ce)]<_0x584d23[_0xefecc7(0x216)];_0x1b75d3||_0x584d23['level']<_0x55a6cf||_0x508636?this[_0xefecc7(0x243)](_0x3d6921,_0x289f3d,_0x584d23,_0x508636||{}):this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x31859a=_0xefecc7;_0x80fc0e===_0x31859a(0x19d)||_0x80fc0e===_0x31859a(0x273)||(delete _0x3d6921['value'],_0x3d6921['capped']=!0x0);});}return _0x3d6921;}finally{_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf,_0x584d23[_0xefecc7(0x1b2)]=_0x55a6cf,_0x584d23['isExpressionToEvaluate']=_0x4bc4ca;}},_0x1400da[_0x480028(0x22e)]['_capIfString']=function(_0x56cfc8,_0x4b73c9,_0x5beda9,_0x5ba5ab){var _0x2dacae=_0x480028,_0x419656=_0x5ba5ab[_0x2dacae(0x24c)]||_0x5beda9[_0x2dacae(0x24c)];if((_0x56cfc8==='string'||_0x56cfc8===_0x2dacae(0x1b6))&&_0x4b73c9[_0x2dacae(0x192)]){let _0x3dd19e=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x1f7)];_0x5beda9['allStrLength']+=_0x3dd19e,_0x5beda9[_0x2dacae(0x263)]>_0x5beda9[_0x2dacae(0x23d)]?(_0x4b73c9[_0x2dacae(0x22c)]='',delete _0x4b73c9[_0x2dacae(0x192)]):_0x3dd19e>_0x419656&&(_0x4b73c9[_0x2dacae(0x22c)]=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x2a0)](0x0,_0x419656),delete _0x4b73c9[_0x2dacae(0x192)]);}},_0x1400da['prototype']['_isMap']=function(_0x5e3502){var _0x1a0c00=_0x480028;return!!(_0x5e3502&&_0x46053b[_0x1a0c00(0x22b)]&&this[_0x1a0c00(0x1b0)](_0x5e3502)===_0x1a0c00(0x1bb)&&_0x5e3502['forEach']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1a8)]=function(_0x21eee5){var _0x10b1b5=_0x480028;if(_0x21eee5['match'](/^\\d+$/))return _0x21eee5;var _0x247b29;try{_0x247b29=JSON['stringify'](''+_0x21eee5);}catch{_0x247b29='\\x22'+this[_0x10b1b5(0x1b0)](_0x21eee5)+'\\x22';}return _0x247b29[_0x10b1b5(0x241)](/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)?_0x247b29=_0x247b29[_0x10b1b5(0x2a0)](0x1,_0x247b29[_0x10b1b5(0x1f7)]-0x2):_0x247b29=_0x247b29[_0x10b1b5(0x1c4)](/'/g,'\\x5c\\x27')[_0x10b1b5(0x1c4)](/\\\\"/g,'\\x22')[_0x10b1b5(0x1c4)](/(^"|"$)/g,'\\x27'),_0x247b29;},_0x1400da[_0x480028(0x22e)]['_processTreeNodeResult']=function(_0x18c46a,_0x2d2c24,_0x46f959,_0x315ae0){var _0x3489c0=_0x480028;this[_0x3489c0(0x291)](_0x18c46a,_0x2d2c24),_0x315ae0&&_0x315ae0(),this['_additionalMetadata'](_0x46f959,_0x18c46a),this[_0x3489c0(0x1b8)](_0x18c46a,_0x2d2c24);},_0x1400da['prototype'][_0x480028(0x291)]=function(_0x2d9a6b,_0x4d2640){var _0x5c1f08=_0x480028;this[_0x5c1f08(0x22f)](_0x2d9a6b,_0x4d2640),this['_setNodeQueryPath'](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x28c)](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x26a)](_0x2d9a6b,_0x4d2640);},_0x1400da[_0x480028(0x22e)][_0x480028(0x22f)]=function(_0x579dda,_0x37f488){},_0x1400da[_0x480028(0x22e)][_0x480028(0x254)]=function(_0x540111,_0x55c721){},_0x1400da[_0x480028(0x22e)]['_setNodeLabel']=function(_0x396e3d,_0x43e43f){},_0x1400da[_0x480028(0x22e)]['_isUndefined']=function(_0x3a8caa){return _0x3a8caa===this['_undefined'];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1b8)]=function(_0x1d9bf2,_0x2d8bc1){var _0x5f155c=_0x480028;this[_0x5f155c(0x251)](_0x1d9bf2,_0x2d8bc1),this['_setNodeExpandableState'](_0x1d9bf2),_0x2d8bc1[_0x5f155c(0x221)]&&this[_0x5f155c(0x1cb)](_0x1d9bf2),this[_0x5f155c(0x1e6)](_0x1d9bf2,_0x2d8bc1),this[_0x5f155c(0x22a)](_0x1d9bf2,_0x2d8bc1),this['_cleanNode'](_0x1d9bf2);},_0x1400da['prototype'][_0x480028(0x258)]=function(_0x459db0,_0x2cb720){var _0x482037=_0x480028;try{_0x459db0&&typeof _0x459db0[_0x482037(0x1f7)]==_0x482037(0x1a1)&&(_0x2cb720[_0x482037(0x1f7)]=_0x459db0['length']);}catch{}if(_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1a1)||_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1e0)){if(isNaN(_0x2cb720[_0x482037(0x192)]))_0x2cb720[_0x482037(0x25e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];else switch(_0x2cb720[_0x482037(0x192)]){case Number[_0x482037(0x29b)]:_0x2cb720[_0x482037(0x270)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case Number[_0x482037(0x1f9)]:_0x2cb720[_0x482037(0x19e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case 0x0:this[_0x482037(0x298)](_0x2cb720[_0x482037(0x192)])&&(_0x2cb720[_0x482037(0x1de)]=!0x0);break;}}else _0x2cb720[_0x482037(0x2a3)]===_0x482037(0x199)&&typeof _0x459db0['name']=='string'&&_0x459db0[_0x482037(0x1da)]&&_0x2cb720[_0x482037(0x1da)]&&_0x459db0[_0x482037(0x1da)]!==_0x2cb720[_0x482037(0x1da)]&&(_0x2cb720[_0x482037(0x1e1)]=_0x459db0['name']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x298)]=function(_0x5be350){var _0x418078=_0x480028;return 0x1/_0x5be350===Number[_0x418078(0x1f9)];},_0x1400da['prototype'][_0x480028(0x1cb)]=function(_0x544bf6){var _0x431e54=_0x480028;!_0x544bf6[_0x431e54(0x259)]||!_0x544bf6[_0x431e54(0x259)][_0x431e54(0x1f7)]||_0x544bf6[_0x431e54(0x2a3)]===_0x431e54(0x1ee)||_0x544bf6[_0x431e54(0x2a3)]==='Map'||_0x544bf6[_0x431e54(0x2a3)]==='Set'||_0x544bf6[_0x431e54(0x259)][_0x431e54(0x198)](function(_0x1bb89c,_0x209369){var _0x51b6e5=_0x431e54,_0x38e890=_0x1bb89c[_0x51b6e5(0x1da)][_0x51b6e5(0x191)](),_0x4322f8=_0x209369[_0x51b6e5(0x1da)]['toLowerCase']();return _0x38e890<_0x4322f8?-0x1:_0x38e890>_0x4322f8?0x1:0x0;});},_0x1400da[_0x480028(0x22e)]['_addFunctionsNode']=function(_0x1dc2dc,_0x18c9c5){var _0xe630b0=_0x480028;if(!(_0x18c9c5['noFunctions']||!_0x1dc2dc[_0xe630b0(0x259)]||!_0x1dc2dc[_0xe630b0(0x259)]['length'])){for(var _0x2c6ae9=[],_0x1e6a8a=[],_0x158590=0x0,_0x331e72=_0x1dc2dc[_0xe630b0(0x259)]['length'];_0x158590<_0x331e72;_0x158590++){var _0x72c9eb=_0x1dc2dc[_0xe630b0(0x259)][_0x158590];_0x72c9eb['type']===_0xe630b0(0x199)?_0x2c6ae9['push'](_0x72c9eb):_0x1e6a8a[_0xe630b0(0x28e)](_0x72c9eb);}if(!(!_0x1e6a8a[_0xe630b0(0x1f7)]||_0x2c6ae9[_0xe630b0(0x1f7)]<=0x1)){_0x1dc2dc[_0xe630b0(0x259)]=_0x1e6a8a;var _0x26cc09={'functionsNode':!0x0,'props':_0x2c6ae9};this['_setNodeId'](_0x26cc09,_0x18c9c5),this['_setNodeLabel'](_0x26cc09,_0x18c9c5),this['_setNodeExpandableState'](_0x26cc09),this[_0xe630b0(0x26a)](_0x26cc09,_0x18c9c5),_0x26cc09['id']+='\\x20f',_0x1dc2dc[_0xe630b0(0x259)][_0xe630b0(0x1a7)](_0x26cc09);}}},_0x1400da[_0x480028(0x22e)][_0x480028(0x22a)]=function(_0x2f4a31,_0x1bc775){},_0x1400da['prototype'][_0x480028(0x1ae)]=function(_0x47f217){},_0x1400da[_0x480028(0x22e)][_0x480028(0x1c8)]=function(_0x15baaf){var _0xe0676b=_0x480028;return Array[_0xe0676b(0x1bd)](_0x15baaf)||typeof _0x15baaf=='object'&&this[_0xe0676b(0x1b0)](_0x15baaf)===_0xe0676b(0x1d7);},_0x1400da['prototype'][_0x480028(0x26a)]=function(_0x213ebd,_0x31ed2b){},_0x1400da[_0x480028(0x22e)][_0x480028(0x297)]=function(_0x308675){var _0x5347ac=_0x480028;delete _0x308675[_0x5347ac(0x24e)],delete _0x308675[_0x5347ac(0x214)],delete _0x308675[_0x5347ac(0x1e7)];},_0x1400da[_0x480028(0x22e)][_0x480028(0x28c)]=function(_0x2b6560,_0x505990){};let _0x51d18e=new _0x1400da(),_0x23ed0f={'props':_0x15b25f[_0x480028(0x200)][_0x480028(0x259)]||0x64,'elements':_0x15b25f[_0x480028(0x200)][_0x480028(0x264)]||0x64,'strLength':_0x15b25f[_0x480028(0x200)][_0x480028(0x24c)]||0x400*0x32,'totalStrLength':_0x15b25f['defaultLimits'][_0x480028(0x23d)]||0x400*0x32,'autoExpandLimit':_0x15b25f[_0x480028(0x200)][_0x480028(0x216)]||0x1388,'autoExpandMaxDepth':_0x15b25f[_0x480028(0x200)]['autoExpandMaxDepth']||0xa},_0x549524={'props':_0x15b25f[_0x480028(0x201)]['props']||0x5,'elements':_0x15b25f[_0x480028(0x201)][_0x480028(0x264)]||0x5,'strLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x24c)]||0x100,'totalStrLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x23d)]||0x100*0x3,'autoExpandLimit':_0x15b25f['reducedLimits'][_0x480028(0x216)]||0x1e,'autoExpandMaxDepth':_0x15b25f['reducedLimits']['autoExpandMaxDepth']||0x2};if(_0x5405c3){let _0x154f80=_0x51d18e[_0x480028(0x243)][_0x480028(0x24a)](_0x51d18e);_0x51d18e[_0x480028(0x243)]=function(_0x3b1a73,_0x1ceaea,_0x2bd099,_0x479901){return _0x154f80(_0x3b1a73,_0x5405c3(_0x1ceaea),_0x2bd099,_0x479901);};}function _0x2d37d0(_0x8fd9ea,_0x1de5ce,_0x5df750,_0x237861,_0x13ca42,_0x15e851){var _0x37940d=_0x480028;let _0x1d7e1a,_0x496f44;try{_0x496f44=_0x27e285(),_0x1d7e1a=_0x1ec023[_0x1de5ce],!_0x1d7e1a||_0x496f44-_0x1d7e1a['ts']>_0x597238[_0x37940d(0x202)]['resetWhenQuietMs']&&_0x1d7e1a[_0x37940d(0x1c3)]&&_0x1d7e1a['time']/_0x1d7e1a[_0x37940d(0x1c3)]<_0x597238['perLogpoint'][_0x37940d(0x222)]?(_0x1ec023[_0x1de5ce]=_0x1d7e1a={'count':0x0,'time':0x0,'ts':_0x496f44},_0x1ec023[_0x37940d(0x1fa)]={}):_0x496f44-_0x1ec023[_0x37940d(0x1fa)]['ts']>_0x597238[_0x37940d(0x20d)][_0x37940d(0x26b)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]/_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]<_0x597238[_0x37940d(0x20d)]['resetOnProcessingTimeAverageMs']&&(_0x1ec023[_0x37940d(0x1fa)]={});let _0x4951a0=[],_0x3e9f7a=_0x1d7e1a[_0x37940d(0x1b3)]||_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]?_0x549524:_0x23ed0f,_0x2738c8=_0x3a29a5=>{var _0x23306f=_0x37940d;let _0x4f1fae={};return _0x4f1fae[_0x23306f(0x259)]=_0x3a29a5[_0x23306f(0x259)],_0x4f1fae[_0x23306f(0x264)]=_0x3a29a5['elements'],_0x4f1fae['strLength']=_0x3a29a5['strLength'],_0x4f1fae[_0x23306f(0x23d)]=_0x3a29a5[_0x23306f(0x23d)],_0x4f1fae[_0x23306f(0x216)]=_0x3a29a5[_0x23306f(0x216)],_0x4f1fae[_0x23306f(0x1cc)]=_0x3a29a5['autoExpandMaxDepth'],_0x4f1fae[_0x23306f(0x221)]=!0x1,_0x4f1fae[_0x23306f(0x203)]=!_0x3c6834,_0x4f1fae[_0x23306f(0x1b2)]=0x1,_0x4f1fae[_0x23306f(0x1fb)]=0x0,_0x4f1fae[_0x23306f(0x236)]=_0x23306f(0x1e5),_0x4f1fae[_0x23306f(0x248)]=_0x23306f(0x225),_0x4f1fae[_0x23306f(0x1ac)]=!0x0,_0x4f1fae[_0x23306f(0x229)]=[],_0x4f1fae[_0x23306f(0x1ce)]=0x0,_0x4f1fae[_0x23306f(0x1f1)]=_0x15b25f[_0x23306f(0x1f1)],_0x4f1fae[_0x23306f(0x263)]=0x0,_0x4f1fae['node']={'current':void 0x0,'parent':void 0x0,'index':0x0},_0x4f1fae;};for(var _0x4b2e97=0x0;_0x4b2e97<_0x13ca42[_0x37940d(0x1f7)];_0x4b2e97++)_0x4951a0[_0x37940d(0x28e)](_0x51d18e['serialize']({'timeNode':_0x8fd9ea===_0x37940d(0x26c)||void 0x0},_0x13ca42[_0x4b2e97],_0x2738c8(_0x3e9f7a),{}));if(_0x8fd9ea===_0x37940d(0x1c9)||_0x8fd9ea===_0x37940d(0x232)){let _0x346c79=Error['stackTraceLimit'];try{Error['stackTraceLimit']=0x1/0x0,_0x4951a0[_0x37940d(0x28e)](_0x51d18e[_0x37940d(0x243)]({'stackNode':!0x0},new Error()[_0x37940d(0x28d)],_0x2738c8(_0x3e9f7a),{'strLength':0x1/0x0}));}finally{Error[_0x37940d(0x235)]=_0x346c79;}}return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':_0x4951a0,'id':_0x1de5ce,'context':_0x15e851}]};}catch(_0x51cc7b){return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':[{'type':_0x37940d(0x220),'error':_0x51cc7b&&_0x51cc7b[_0x37940d(0x1f2)]}],'id':_0x1de5ce,'context':_0x15e851}]};}finally{try{if(_0x1d7e1a&&_0x496f44){let _0xc715a7=_0x27e285();_0x1d7e1a[_0x37940d(0x1c3)]++,_0x1d7e1a['time']+=_0x2ce284(_0x496f44,_0xc715a7),_0x1d7e1a['ts']=_0xc715a7,_0x1ec023[_0x37940d(0x1fa)]['count']++,_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]+=_0x2ce284(_0x496f44,_0xc715a7),_0x1ec023[_0x37940d(0x1fa)]['ts']=_0xc715a7,(_0x1d7e1a[_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x1ed)]||_0x1d7e1a[_0x37940d(0x26c)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x205)])&&(_0x1d7e1a[_0x37940d(0x1b3)]=!0x0),(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x20d)][_0x37940d(0x1ed)]||_0x1ec023['hits'][_0x37940d(0x26c)]>_0x597238[_0x37940d(0x20d)]['reduceOnAccumulatedProcessingTimeMs'])&&(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]=!0x0);}}catch{}}}return _0x2d37d0;}function G(_0x492fe0){var _0x3bdc86=_0x195204;if(_0x492fe0&&typeof _0x492fe0==_0x3bdc86(0x1d2)&&_0x492fe0[_0x3bdc86(0x1fe)])switch(_0x492fe0['constructor'][_0x3bdc86(0x1da)]){case'Promise':return _0x492fe0[_0x3bdc86(0x262)](Symbol[_0x3bdc86(0x1e8)])?Promise[_0x3bdc86(0x1af)]():_0x492fe0;case _0x3bdc86(0x267):return Promise[_0x3bdc86(0x1af)]();}return _0x492fe0;}((_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x541733,_0x2b1aaa,_0x23c2d3,_0x5cba40,_0x54ce1d,_0x52d716,_0x2e9a3f)=>{var _0x4e2cb2=_0x195204;if(_0x46d90b[_0x4e2cb2(0x1b1)])return _0x46d90b[_0x4e2cb2(0x1b1)];let _0x51c83d={'consoleLog':()=>{},'consoleTrace':()=>{},'consoleTime':()=>{},'consoleTimeEnd':()=>{},'autoLog':()=>{},'autoLogMany':()=>{},'autoTraceMany':()=>{},'coverage':()=>{},'autoTrace':()=>{},'autoTime':()=>{},'autoTimeEnd':()=>{}};if(!X(_0x46d90b,_0x23c2d3,_0x944af7))return _0x46d90b[_0x4e2cb2(0x1b1)]=_0x51c83d,_0x46d90b[_0x4e2cb2(0x1b1)];let _0x5de43d=b(_0x46d90b),_0x2cd573=_0x5de43d[_0x4e2cb2(0x1b5)],_0x43ec35=_0x5de43d[_0x4e2cb2(0x296)],_0x23eba4=_0x5de43d[_0x4e2cb2(0x21e)],_0x47a525={'hits':{},'ts':{}},_0x4aa0aa=J(_0x46d90b,_0x5cba40,_0x47a525,_0x541733,_0x2e9a3f,_0x944af7===_0x4e2cb2(0x22d)?G:void 0x0),_0xa0f041=(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5)=>{var _0x22e8d7=_0x4e2cb2;let _0x94c34b=_0x46d90b['_console_ninja'];try{return _0x46d90b[_0x22e8d7(0x1b1)]=_0x51c83d,_0x4aa0aa(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5);}finally{_0x46d90b['_console_ninja']=_0x94c34b;}},_0xd643d8=_0x5ea4d9=>{_0x47a525['ts'][_0x5ea4d9]=_0x43ec35();},_0x3f21e5=(_0xa61487,_0x485802)=>{var _0x51a7f7=_0x4e2cb2;let _0x399121=_0x47a525['ts'][_0x485802];if(delete _0x47a525['ts'][_0x485802],_0x399121){let _0x8835f4=_0x2cd573(_0x399121,_0x43ec35());_0x1e263b(_0xa0f041(_0x51a7f7(0x26c),_0xa61487,_0x23eba4(),_0x2cdd94,[_0x8835f4],_0x485802));}},_0x1b6ca3=_0x49d9c0=>{var _0x218214=_0x4e2cb2,_0x2a722c;return _0x944af7==='next.js'&&_0x46d90b[_0x218214(0x1ef)]&&((_0x2a722c=_0x49d9c0==null?void 0x0:_0x49d9c0[_0x218214(0x1b9)])==null?void 0x0:_0x2a722c[_0x218214(0x1f7)])&&(_0x49d9c0[_0x218214(0x1b9)][0x0][_0x218214(0x1ef)]=_0x46d90b[_0x218214(0x1ef)]),_0x49d9c0;};_0x46d90b[_0x4e2cb2(0x1b1)]={'consoleLog':(_0x4cbee9,_0x56a708)=>{var _0x231c1a=_0x4e2cb2;_0x46d90b[_0x231c1a(0x227)][_0x231c1a(0x195)]['name']!==_0x231c1a(0x194)&&_0x1e263b(_0xa0f041(_0x231c1a(0x195),_0x4cbee9,_0x23eba4(),_0x2cdd94,_0x56a708));},'consoleTrace':(_0x1096c3,_0x970cf8)=>{var _0x87f197=_0x4e2cb2,_0x2e0797,_0x58e377;_0x46d90b[_0x87f197(0x227)][_0x87f197(0x195)]['name']!==_0x87f197(0x29e)&&((_0x58e377=(_0x2e0797=_0x46d90b[_0x87f197(0x1ad)])==null?void 0x0:_0x2e0797[_0x87f197(0x209)])!=null&&_0x58e377['node']&&(_0x46d90b['_ninjaIgnoreNextError']=!0x0),_0x1e263b(_0x1b6ca3(_0xa0f041(_0x87f197(0x1c9),_0x1096c3,_0x23eba4(),_0x2cdd94,_0x970cf8))));},'consoleError':(_0xf9c7a3,_0x2c33a5)=>{var _0x285f3a=_0x4e2cb2;_0x46d90b[_0x285f3a(0x1e4)]=!0x0,_0x1e263b(_0x1b6ca3(_0xa0f041('error',_0xf9c7a3,_0x23eba4(),_0x2cdd94,_0x2c33a5)));},'consoleTime':_0x49fcdc=>{_0xd643d8(_0x49fcdc);},'consoleTimeEnd':(_0x505a0f,_0x1f60c4)=>{_0x3f21e5(_0x1f60c4,_0x505a0f);},'autoLog':(_0x5c35cd,_0x5ac416)=>{var _0x5789f2=_0x4e2cb2;_0x1e263b(_0xa0f041(_0x5789f2(0x195),_0x5ac416,_0x23eba4(),_0x2cdd94,[_0x5c35cd]));},'autoLogMany':(_0x115ddb,_0x27f653)=>{_0x1e263b(_0xa0f041('log',_0x115ddb,_0x23eba4(),_0x2cdd94,_0x27f653));},'autoTrace':(_0x19e9d3,_0x214c77)=>{var _0x35920e=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x35920e(0x1c9),_0x214c77,_0x23eba4(),_0x2cdd94,[_0x19e9d3])));},'autoTraceMany':(_0x3bf161,_0x40768a)=>{var _0x104e74=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x104e74(0x1c9),_0x3bf161,_0x23eba4(),_0x2cdd94,_0x40768a)));},'autoTime':(_0x5113a9,_0x24fcdd,_0xa5feee)=>{_0xd643d8(_0xa5feee);},'autoTimeEnd':(_0x35645f,_0x3a39d6,_0x1f90b8)=>{_0x3f21e5(_0x3a39d6,_0x1f90b8);},'coverage':_0xc6a019=>{var _0x4a0e3e=_0x4e2cb2;_0x1e263b({'method':_0x4a0e3e(0x217),'version':_0x541733,'args':[{'id':_0xc6a019}]});}};let _0x1e263b=H(_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x54ce1d,_0x52d716),_0x2cdd94=_0x46d90b[_0x4e2cb2(0x294)];return _0x46d90b[_0x4e2cb2(0x1b1)];})(globalThis,_0x195204(0x1bc),_0x195204(0x295),"/Users/mac/.vscode/extensions/wallabyjs.console-ninja-1.0.549/node_modules",_0x195204(0x239),_0x195204(0x28f),_0x195204(0x1b7),_0x195204(0x1aa),_0x195204(0x1cf),_0x195204(0x261),'1',_0x195204(0x1f8));`);
  } catch (e) {
  }
}
function oo_tx(i, ...v) {
  try {
    oo_cm$1().consoleError(i, v);
  } catch (e) {
  }
  return v;
}

const _page__get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _page__get$2
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$4 = defineEventHandler(async (event) => {
  await requireAdmin(event, ["admin"]);
  const id = Number(getRouterParam(event, "id"));
  await useDb().delete(demandes).where(eq(demandes.id, id));
  return { ok: true };
});

const _id__delete$5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$4
}, Symbol.toStringTag, { value: 'Module' }));

const _id__get = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  const [demande] = await useDb().select().from(demandes).where(eq(demandes.id, id)).limit(1);
  if (!demande) throw createError({ statusCode: 404, statusMessage: "Demande introuvable" });
  return demande;
});

const _id__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__get
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$7 = z.object({
  statut: z.enum(STATUTS).optional(),
  notes: z.string().max(5e3).optional()
});
const _id__patch = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  const corps = await readValidatedBody(event, Corps$7.parse);
  const [demande] = await useDb().update(demandes).set({ ...corps, updatedAt: maintenant() }).where(eq(demandes.id, id)).returning();
  if (!demande) throw createError({ statusCode: 404, statusMessage: "Demande introuvable" });
  return demande;
});

const _id__patch$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__patch
}, Symbol.toStringTag, { value: 'Module' }));

const LIBELLES = { nouveau: "Nouveau", en_cours: "En cours", traite: "Trait\xE9", sans_suite: "Sans suite" };
const export_get = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const lignes = await useDb().select().from(demandes).orderBy(desc(demandes.createdAt));
  const cellule = (v) => `"${String(v != null ? v : "").replace(/"/g, '""')}"`;
  const entetes = ["Date", "Statut", "Nom", "T\xE9l\xE9phone", "E-mail", "Activit\xE9", "Formulaire", "Page", "Message", "Notes"];
  const csv = [
    entetes.map(cellule).join(";"),
    ...lignes.map((d) => {
      var _a;
      return [
        new Date(d.createdAt).toLocaleString("fr-FR"),
        (_a = LIBELLES[d.statut]) != null ? _a : d.statut,
        d.nom,
        d.telephone,
        d.email,
        d.activite,
        d.sujet,
        d.page,
        d.message,
        d.notes
      ].map(cellule).join(";");
    })
  ].join("\r\n");
  setHeader(event, "Content-Type", "text/csv; charset=utf-8");
  setHeader(event, "Content-Disposition", `attachment; filename="demandes-acogim-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv"`);
  return "\uFEFF" + csv;
});

const export_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: export_get
}, Symbol.toStringTag, { value: 'Module' }));

const index_get$2 = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const { statut, q } = getQuery$1(event);
  const d = demandes;
  const conditions = [];
  if (statut && STATUTS.includes(statut)) conditions.push(eq(d.statut, statut));
  if (q && q.trim()) {
    const motif = `%${q.trim()}%`;
    conditions.push(or(like(d.nom, motif), like(d.telephone, motif), like(d.email, motif), like(d.message, motif), like(d.activite, motif)));
  }
  return useDb().select().from(d).where(conditions.length ? and(...conditions) : void 0).orderBy(desc(d.createdAt)).limit(1e3);
});

const index_get$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get$2
}, Symbol.toStringTag, { value: 'Module' }));

const _slug__delete = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const slug = getRouterParam(event, "slug");
  if (!slug) throw createError({ statusCode: 400, statusMessage: "slug manquant" });
  const db = useDb();
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  const sections = await db.query.pageSections.findMany({
    where: eq(pageSections.pageId, page.id)
  });
  for (const section of sections) {
    await db.delete(pageAssets).where(eq(pageAssets.pageSectionId, section.id));
  }
  await db.delete(pageSections).where(eq(pageSections.pageId, page.id));
  await db.delete(pages).where(eq(pages.slug, slug));
  return { ok: true, message: "Page supprim\xE9e" };
});

const _slug__delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _slug__delete
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$6 = z.object({
  titre: z.string().trim().min(2).max(200).optional(),
  description: z.string().trim().max(500).optional()
});
const _slug__patch = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const slug = getRouterParam(event, "slug");
  if (!slug) throw createError({ statusCode: 400, statusMessage: "slug manquant" });
  const corps = await readValidatedBody(event, Corps$6.parse);
  const db = useDb();
  const [page] = await db.update(pages).set({
    ...corps.titre && { titre: corps.titre },
    ...corps.description !== void 0 && { description: corps.description },
    updatedAt: maintenant()
  }).where(eq(pages.slug, slug)).returning();
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  return { ok: true, page };
});

const _slug__patch$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _slug__patch
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$5 = z.object({
  sectionId: z.number(),
  alt: z.string().trim().optional(),
  titre: z.string().trim().optional(),
  ordre: z.number().default(0)
});
const assets_post = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const slug = getRouterParam(event, "slug");
  if (!slug) throw createError({ statusCode: 400, statusMessage: "slug manquant" });
  const db = useDb();
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  const form = await readMultipartFormData(event);
  if (!form) throw createError({ statusCode: 400, statusMessage: "Pas de fichier" });
  const fileField = form.find((f) => f.name === "file");
  if (!(fileField == null ? void 0 : fileField.data)) throw createError({ statusCode: 400, statusMessage: "Fichier vide" });
  const metaField = form.find((f) => f.name === "meta");
  const meta = metaField ? JSON.parse(metaField.data.toString()) : {};
  const corps = Corps$5.parse(meta);
  const section = await db.query.pageSections.findFirst({
    where: eq(pageSections.id, corps.sectionId)
  });
  if (!section) throw createError({ statusCode: 404, statusMessage: "Section non trouv\xE9e" });
  const uploadsDir = resolve("public/uploads");
  await mkdir(uploadsDir, { recursive: true });
  const timestamp = Date.now();
  const filename = `${timestamp}-${slug.replace(/\//g, "-")}-${Math.random().toString(36).slice(2)}.jpg`;
  const filepath = resolve(uploadsDir, filename);
  const url = `/uploads/${filename}`;
  await writeFile(filepath, fileField.data);
  const [asset] = await db.insert(pageAssets).values({
    pageSectionId: corps.sectionId,
    type: "image",
    url,
    alt: corps.alt || null,
    titre: corps.titre || null,
    ordre: corps.ordre,
    uploadedAt: maintenant()
  }).returning();
  return { ok: true, asset };
});

const assets_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: assets_post
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete$2 = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const slug = getRouterParam(event, "slug");
  const assetId = parseInt(getRouterParam(event, "id") || "0");
  if (!slug || !assetId) throw createError({ statusCode: 400, statusMessage: "Param\xE8tres manquants" });
  const db = useDb();
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  const asset = await db.query.pageAssets.findFirst({
    where: eq(pageAssets.id, assetId)
  });
  if (!asset) throw createError({ statusCode: 404, statusMessage: "Asset non trouv\xE9" });
  if (asset.url.startsWith("/uploads/")) {
    try {
      const filepath = resolve("public", asset.url);
      await unlink(filepath);
    } catch (err) {
      console.warn(...oo_tr(`1800781603_29_6_29_75_8`, `Impossible de supprimer le fichier: ${asset.url}`, err));
    }
  }
  await db.delete(pageAssets).where(eq(pageAssets.id, assetId));
  return { ok: true, message: "Asset supprim\xE9" };
});
function oo_cm() {
  try {
    return (0, eval)("globalThis._console_ninja") || (0, eval)(`/* https://github.com/wallabyjs/console-ninja#how-does-it-work */'use strict';var _0x195204=_0x2f7a;(function(_0x2268f0,_0x1160cd){var _0x5cfd2e=_0x2f7a,_0x6da605=_0x2268f0();while(!![]){try{var _0x4d77eb=parseInt(_0x5cfd2e(0x253))/0x1+-parseInt(_0x5cfd2e(0x285))/0x2+parseInt(_0x5cfd2e(0x282))/0x3*(-parseInt(_0x5cfd2e(0x265))/0x4)+-parseInt(_0x5cfd2e(0x256))/0x5+-parseInt(_0x5cfd2e(0x24f))/0x6*(parseInt(_0x5cfd2e(0x1b4))/0x7)+parseInt(_0x5cfd2e(0x19a))/0x8+parseInt(_0x5cfd2e(0x279))/0x9;if(_0x4d77eb===_0x1160cd)break;else _0x6da605['push'](_0x6da605['shift']());}catch(_0x15bd09){_0x6da605['push'](_0x6da605['shift']());}}}(_0x4732,0x57eea));function z(_0x14ed5f,_0x51ee36,_0x2d3c37,_0x3fb11b,_0x583ae2,_0x404d54){var _0x2582e3=_0x2f7a,_0x26cf22,_0x1f9def,_0x43cb64,_0x392afa;this[_0x2582e3(0x20d)]=_0x14ed5f,this[_0x2582e3(0x1fd)]=_0x51ee36,this[_0x2582e3(0x277)]=_0x2d3c37,this[_0x2582e3(0x290)]=_0x3fb11b,this[_0x2582e3(0x1ea)]=_0x583ae2,this[_0x2582e3(0x233)]=_0x404d54,this['_allowedToSend']=!0x0,this[_0x2582e3(0x1a6)]=!0x0,this[_0x2582e3(0x271)]=!0x1,this['_connecting']=!0x1,this[_0x2582e3(0x247)]=((_0x1f9def=(_0x26cf22=_0x14ed5f[_0x2582e3(0x1ad)])==null?void 0x0:_0x26cf22[_0x2582e3(0x287)])==null?void 0x0:_0x1f9def[_0x2582e3(0x211)])==='edge',this[_0x2582e3(0x206)]=!((_0x392afa=(_0x43cb64=this[_0x2582e3(0x20d)][_0x2582e3(0x1ad)])==null?void 0x0:_0x43cb64['versions'])!=null&&_0x392afa[_0x2582e3(0x1ca)])&&!this[_0x2582e3(0x247)],this['_WebSocketClass']=null,this[_0x2582e3(0x1f4)]=0x0,this[_0x2582e3(0x1fc)]=0x14,this['_webSocketErrorDocsLink']=_0x2582e3(0x218),this['_sendErrorMessage']=(this['_inBrowser']?_0x2582e3(0x276):'Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20restarting\\x20the\\x20process\\x20may\\x20help;\\x20also\\x20see\\x20')+this['_webSocketErrorDocsLink'];}z[_0x195204(0x22e)]['getWebSocketClass']=async function(){var _0x3295b5=_0x195204,_0x24b844,_0x57d7f7;if(this['_WebSocketClass'])return this[_0x3295b5(0x228)];let _0x629df9;if(this['_inBrowser']||this[_0x3295b5(0x247)])_0x629df9=this[_0x3295b5(0x20d)][_0x3295b5(0x1dc)];else{if((_0x24b844=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])!=null&&_0x24b844[_0x3295b5(0x224)])_0x629df9=(_0x57d7f7=this[_0x3295b5(0x20d)][_0x3295b5(0x1ad)])==null?void 0x0:_0x57d7f7[_0x3295b5(0x224)];else try{_0x629df9=(await new Function('path',_0x3295b5(0x1d6),_0x3295b5(0x290),_0x3295b5(0x26e))(await(0x0,eval)(_0x3295b5(0x1c5)),await(0x0,eval)(_0x3295b5(0x231)),this[_0x3295b5(0x290)]))['default'];}catch{try{_0x629df9=require(require(_0x3295b5(0x226))[_0x3295b5(0x29c)](this[_0x3295b5(0x290)],'ws'));}catch{throw new Error(_0x3295b5(0x1c0));}}}return this[_0x3295b5(0x228)]=_0x629df9,_0x629df9;},z[_0x195204(0x22e)][_0x195204(0x21f)]=function(){var _0x2034ab=_0x195204;this[_0x2034ab(0x23c)]||this[_0x2034ab(0x271)]||this[_0x2034ab(0x1f4)]>=this['_maxConnectAttemptCount']||(this['_allowedToConnectOnSend']=!0x1,this[_0x2034ab(0x23c)]=!0x0,this['_connectAttemptCount']++,this[_0x2034ab(0x19b)]=new Promise((_0x37933c,_0x100663)=>{var _0x5afa1c=_0x2034ab;this[_0x5afa1c(0x1ba)]()[_0x5afa1c(0x28a)](_0xef4ab9=>{var _0x408af7=_0x5afa1c;let _0x241d0e=new _0xef4ab9(_0x408af7(0x1cd)+(!this[_0x408af7(0x206)]&&this[_0x408af7(0x1ea)]?_0x408af7(0x237):this[_0x408af7(0x1fd)])+':'+this[_0x408af7(0x277)]);_0x241d0e[_0x408af7(0x27c)]=()=>{var _0x577ad2=_0x408af7;this['_allowedToSend']=!0x1,this[_0x577ad2(0x1be)](_0x241d0e),this[_0x577ad2(0x20f)](),_0x100663(new Error(_0x577ad2(0x24b)));},_0x241d0e[_0x408af7(0x1d1)]=()=>{var _0x19decb=_0x408af7;this['_inBrowser']||_0x241d0e[_0x19decb(0x244)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)]&&_0x241d0e[_0x19decb(0x244)][_0x19decb(0x25f)](),_0x37933c(_0x241d0e);},_0x241d0e[_0x408af7(0x252)]=()=>{var _0xe9b6a9=_0x408af7;this[_0xe9b6a9(0x1a6)]=!0x0,this[_0xe9b6a9(0x1be)](_0x241d0e),this[_0xe9b6a9(0x20f)]();},_0x241d0e[_0x408af7(0x1d0)]=_0x4f9852=>{var _0x5ae3f3=_0x408af7;try{if(!(_0x4f9852!=null&&_0x4f9852['data'])||!this[_0x5ae3f3(0x233)])return;let _0x5298e2=JSON['parse'](_0x4f9852['data']);this[_0x5ae3f3(0x233)](_0x5298e2[_0x5ae3f3(0x284)],_0x5298e2[_0x5ae3f3(0x1b9)],this[_0x5ae3f3(0x20d)],this['_inBrowser']);}catch{}};})[_0x5afa1c(0x28a)](_0x33dd85=>(this[_0x5afa1c(0x271)]=!0x0,this[_0x5afa1c(0x23c)]=!0x1,this[_0x5afa1c(0x1a6)]=!0x1,this[_0x5afa1c(0x255)]=!0x0,this['_connectAttemptCount']=0x0,_0x33dd85))[_0x5afa1c(0x1dd)](_0x3f8758=>(this['_connected']=!0x1,this['_connecting']=!0x1,console[_0x5afa1c(0x1e9)](_0x5afa1c(0x23e)+this[_0x5afa1c(0x28b)]),_0x100663(new Error(_0x5afa1c(0x242)+(_0x3f8758&&_0x3f8758[_0x5afa1c(0x1f2)])))));}));},z[_0x195204(0x22e)]['_disposeWebsocket']=function(_0x2afd99){var _0x1f67d5=_0x195204;this[_0x1f67d5(0x271)]=!0x1,this[_0x1f67d5(0x23c)]=!0x1;try{_0x2afd99[_0x1f67d5(0x252)]=null,_0x2afd99['onerror']=null,_0x2afd99[_0x1f67d5(0x1d1)]=null;}catch{}try{_0x2afd99['readyState']<0x2&&_0x2afd99[_0x1f67d5(0x1a4)]();}catch{}},z[_0x195204(0x22e)][_0x195204(0x20f)]=function(){var _0xdd8ee2=_0x195204;clearTimeout(this['_reconnectTimeout']),!(this[_0xdd8ee2(0x1f4)]>=this[_0xdd8ee2(0x1fc)])&&(this[_0xdd8ee2(0x1a3)]=setTimeout(()=>{var _0x455155=_0xdd8ee2,_0x20fb82;this[_0x455155(0x271)]||this[_0x455155(0x23c)]||(this[_0x455155(0x21f)](),(_0x20fb82=this[_0x455155(0x19b)])==null||_0x20fb82['catch'](()=>this[_0x455155(0x20f)]()));},0x1f4),this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]&&this[_0xdd8ee2(0x1a3)][_0xdd8ee2(0x25f)]());},z[_0x195204(0x22e)][_0x195204(0x208)]=async function(_0x130e82){var _0xe33732=_0x195204;try{if(!this[_0xe33732(0x255)])return;this[_0xe33732(0x1a6)]&&this['_connectToHostNow'](),(await this[_0xe33732(0x19b)])['send'](JSON[_0xe33732(0x25d)](_0x130e82));}catch(_0x14c437){this[_0xe33732(0x193)]?console[_0xe33732(0x1e9)](this['_sendErrorMessage']+':\\x20'+(_0x14c437&&_0x14c437[_0xe33732(0x1f2)])):(this[_0xe33732(0x193)]=!0x0,console[_0xe33732(0x1e9)](this[_0xe33732(0x19f)]+':\\x20'+(_0x14c437&&_0x14c437['message']),_0x130e82)),this[_0xe33732(0x255)]=!0x1,this[_0xe33732(0x20f)]();}};function H(_0x383215,_0x4c07fb,_0x332f80,_0x4b3e5c,_0x540ed6,_0x1d475b,_0x291d95,_0x185936=ne){var _0x3986dc=_0x195204;let _0x1f3d8b=_0x332f80[_0x3986dc(0x289)](',')[_0x3986dc(0x260)](_0x136526=>{var _0x405e2e=_0x3986dc,_0x3b8756,_0x26d4b8,_0x4026ea,_0x2e5b3c,_0x718fb2,_0x15bcaa,_0x5aaab2,_0x42e51e;try{if(!_0x383215[_0x405e2e(0x294)]){let _0x444e32=((_0x26d4b8=(_0x3b8756=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x3b8756[_0x405e2e(0x209)])==null?void 0x0:_0x26d4b8[_0x405e2e(0x1ca)])||((_0x2e5b3c=(_0x4026ea=_0x383215[_0x405e2e(0x1ad)])==null?void 0x0:_0x4026ea[_0x405e2e(0x287)])==null?void 0x0:_0x2e5b3c[_0x405e2e(0x211)])===_0x405e2e(0x27b);(_0x540ed6==='next.js'||_0x540ed6===_0x405e2e(0x1d8)||_0x540ed6===_0x405e2e(0x27a)||_0x540ed6===_0x405e2e(0x1a0))&&(_0x540ed6+=_0x444e32?'\\x20server':_0x405e2e(0x1c7));let _0x50ae7a='';_0x540ed6===_0x405e2e(0x223)&&(_0x50ae7a=(((_0x5aaab2=(_0x15bcaa=(_0x718fb2=_0x383215[_0x405e2e(0x1f0)])==null?void 0x0:_0x718fb2[_0x405e2e(0x1d4)])==null?void 0x0:_0x15bcaa[_0x405e2e(0x190)])==null?void 0x0:_0x5aaab2['osName'])||_0x405e2e(0x268))[_0x405e2e(0x191)](),_0x50ae7a&&(_0x540ed6+='\\x20'+_0x50ae7a,(_0x50ae7a===_0x405e2e(0x1eb)||_0x50ae7a===_0x405e2e(0x268)&&((_0x42e51e=_0x383215[_0x405e2e(0x272)])==null?void 0x0:_0x42e51e['hostname'])===_0x405e2e(0x1a9))&&(_0x4c07fb=_0x405e2e(0x1a9)))),_0x383215[_0x405e2e(0x294)]={'id':+new Date(),'tool':_0x540ed6},_0x291d95&&_0x540ed6&&!_0x444e32&&(_0x50ae7a?console[_0x405e2e(0x195)](_0x405e2e(0x1d9)+_0x50ae7a+_0x405e2e(0x20a)):console['log']('%c\\x20Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20'+(_0x540ed6[_0x405e2e(0x230)](0x0)['toUpperCase']()+_0x540ed6['substr'](0x1))+',',_0x405e2e(0x20b),_0x405e2e(0x1d5)));}let _0x10d137=new z(_0x383215,_0x4c07fb,_0x136526,_0x4b3e5c,_0x1d475b,_0x185936);return _0x10d137[_0x405e2e(0x208)][_0x405e2e(0x24a)](_0x10d137);}catch(_0x26659e){return console[_0x405e2e(0x1e9)](_0x405e2e(0x1a5),_0x26659e&&_0x26659e[_0x405e2e(0x1f2)]),()=>{};}});return _0x2fe3bb=>_0x1f3d8b[_0x3986dc(0x20c)](_0x17fa01=>_0x17fa01(_0x2fe3bb));}function ne(_0x53c288,_0x55ea24,_0x35c370,_0x2f251c){_0x2f251c&&_0x53c288==='reload'&&_0x35c370['location']['reload']();}function b(_0x4ef60e){var _0x95bf43=_0x195204,_0x43cdbd,_0x1bdc1e;let _0x3006d1=function(_0x2c774a,_0xc85294){return _0xc85294-_0x2c774a;},_0x1f9fc9;if(_0x4ef60e[_0x95bf43(0x292)])_0x1f9fc9=function(){return _0x4ef60e['performance']['now']();};else{if(_0x4ef60e[_0x95bf43(0x1ad)]&&_0x4ef60e[_0x95bf43(0x1ad)][_0x95bf43(0x238)]&&((_0x1bdc1e=(_0x43cdbd=_0x4ef60e[_0x95bf43(0x1ad)])==null?void 0x0:_0x43cdbd[_0x95bf43(0x287)])==null?void 0x0:_0x1bdc1e[_0x95bf43(0x211)])!==_0x95bf43(0x27b))_0x1f9fc9=function(){var _0x32b222=_0x95bf43;return _0x4ef60e[_0x32b222(0x1ad)][_0x32b222(0x238)]();},_0x3006d1=function(_0x1b6a9b,_0x1c5c3b){return 0x3e8*(_0x1c5c3b[0x0]-_0x1b6a9b[0x0])+(_0x1c5c3b[0x1]-_0x1b6a9b[0x1])/0xf4240;};else try{let {performance:_0x5bfdf4}=require(_0x95bf43(0x281));_0x1f9fc9=function(){var _0x3e3150=_0x95bf43;return _0x5bfdf4[_0x3e3150(0x21e)]();};}catch{_0x1f9fc9=function(){return+new Date();};}}return{'elapsed':_0x3006d1,'timeStamp':_0x1f9fc9,'now':()=>Date[_0x95bf43(0x21e)]()};}function X(_0x5f07b9,_0x33ce5a,_0x2be0b2){var _0x35db8a=_0x195204,_0x3b58c7,_0x180682,_0x88021a,_0x2bd326,_0x2045ed,_0x206c43,_0x4adb41;if(_0x5f07b9['_consoleNinjaAllowedToStart']!==void 0x0)return _0x5f07b9[_0x35db8a(0x29a)];let _0x33ae43=((_0x180682=(_0x3b58c7=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x3b58c7[_0x35db8a(0x209)])==null?void 0x0:_0x180682['node'])||((_0x2bd326=(_0x88021a=_0x5f07b9[_0x35db8a(0x1ad)])==null?void 0x0:_0x88021a[_0x35db8a(0x287)])==null?void 0x0:_0x2bd326['NEXT_RUNTIME'])==='edge',_0x32aa86=!!(_0x2be0b2===_0x35db8a(0x223)&&((_0x2045ed=_0x5f07b9[_0x35db8a(0x1f0)])==null?void 0x0:_0x2045ed['modules']));function _0x5cf67b(_0x269e80){var _0x2a330a=_0x35db8a;if(_0x269e80[_0x2a330a(0x246)]('/')&&_0x269e80[_0x2a330a(0x1df)]('/')){let _0x86d309=new RegExp(_0x269e80[_0x2a330a(0x27f)](0x1,-0x1));return _0x217907=>_0x86d309[_0x2a330a(0x26d)](_0x217907);}else{if(_0x269e80[_0x2a330a(0x24d)]('*')||_0x269e80[_0x2a330a(0x24d)]('?')){let _0x51dcd8=new RegExp('^'+_0x269e80['replace'](/\\./g,String[_0x2a330a(0x219)](0x5c)+'.')[_0x2a330a(0x1c4)](/\\*/g,'.*')[_0x2a330a(0x1c4)](/\\?/g,'.')+String[_0x2a330a(0x219)](0x24));return _0xd00967=>_0x51dcd8[_0x2a330a(0x26d)](_0xd00967);}else return _0xf2c7c7=>_0xf2c7c7===_0x269e80;}}let _0x509c50=_0x33ce5a[_0x35db8a(0x260)](_0x5cf67b);return _0x5f07b9[_0x35db8a(0x29a)]=_0x33ae43||!_0x33ce5a,!_0x5f07b9[_0x35db8a(0x29a)]&&((_0x206c43=_0x5f07b9[_0x35db8a(0x272)])==null?void 0x0:_0x206c43['hostname'])&&(_0x5f07b9[_0x35db8a(0x29a)]=_0x509c50[_0x35db8a(0x29f)](_0x1408cd=>_0x1408cd(_0x5f07b9[_0x35db8a(0x272)][_0x35db8a(0x269)]))),_0x32aa86&&!_0x5f07b9[_0x35db8a(0x29a)]&&!((_0x4adb41=_0x5f07b9[_0x35db8a(0x272)])!=null&&_0x4adb41[_0x35db8a(0x269)])&&(_0x5f07b9[_0x35db8a(0x29a)]=!0x0),_0x5f07b9['_consoleNinjaAllowedToStart'];}function _0x4732(){var _0x57b35a=['origin','expo','resolveGetters','message','parent','_connectAttemptCount','[object\\x20BigInt]','_getOwnPropertySymbols','length',{"resolveGetters":false,"defaultLimits":{"props":100,"elements":100,"strLength":51200,"totalStrLength":51200,"autoExpandLimit":5000,"autoExpandMaxDepth":10},"reducedLimits":{"props":5,"elements":5,"strLength":256,"totalStrLength":768,"autoExpandLimit":30,"autoExpandMaxDepth":2},"reducePolicy":{"perLogpoint":{"reduceOnCount":50,"reduceOnAccumulatedProcessingTimeMs":100,"resetWhenQuietMs":500,"resetOnProcessingTimeAverageMs":100},"global":{"reduceOnCount":1000,"reduceOnAccumulatedProcessingTimeMs":300,"resetWhenQuietMs":50,"resetOnProcessingTimeAverageMs":100}}},'NEGATIVE_INFINITY','hits','level','_maxConnectAttemptCount','host','constructor','symbol','defaultLimits','reducedLimits','perLogpoint','noFunctions','isExpressionToEvaluate','reduceOnAccumulatedProcessingTimeMs','_inBrowser','index','send','versions',',\\x20see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','background:\\x20rgb(30,30,30);\\x20color:\\x20rgb(255,213,92)','forEach','global','get','_attemptToReconnectShortly','string','NEXT_RUNTIME','_Symbol','setter','_hasSetOnItsPath','call','autoExpandLimit','coverage','https://tinyurl.com/37x8b79t','fromCharCode','_p_name','getOwnPropertySymbols','_isPrimitiveType','current','now','_connectToHostNow','unknown','sortProps','resetOnProcessingTimeAverageMs','react-native','_WebSocket','root_exp','path','console','_WebSocketClass','autoExpandPreviousObjects','_addLoadNode','Map','capped','next.js','prototype','_setNodeId','charAt','import(\\x27url\\x27)','error','eventReceivedCallback','Buffer','stackTraceLimit','expId','gateway.docker.internal','hrtime','nuxt','getOwnPropertyNames','getOwnPropertyDescriptor','_connecting','totalStrLength','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host,\\x20see\\x20','cappedElements','ninjaSuppressConsole','match','failed\\x20to\\x20connect\\x20to\\x20host:\\x20','serialize','_socket','_addObjectProperty','startsWith','_inNextEdge','rootExpression','HTMLAllCollection','bind','logger\\x20websocket\\x20error','strLength','includes','_hasSymbolPropertyOnItsPath','6GzjAam','_getOwnPropertyDescriptor','_setNodeLabel','onclose','458120YlgFGP','_setNodeQueryPath','_allowedToSend','736020DMURMB','concat','_additionalMetadata','props','indexOf','[object\\x20Date]','_dateToString','stringify','nan','unref','map','','hasOwnProperty','allStrLength','elements','8EffjFl','_addProperty','bound\\x20Promise','emulator','hostname','_setNodePermissions','resetWhenQuietMs','time','test','return\\x20import(url.pathToFileURL(path.join(nodeModules,\\x20\\x27ws/index.js\\x27)).toString());','valueOf','positiveInfinity','_connected','location','undefined','set','reducePolicy','Console\\x20Ninja\\x20failed\\x20to\\x20send\\x20logs,\\x20refreshing\\x20the\\x20page\\x20may\\x20help;\\x20also\\x20see\\x20','port','bigint','4171095QHrWTK','astro','edge','onerror','_numberRegExp','_capIfString','slice','Boolean','perf_hooks','1054653YHMtUn','Error','method','493456GFKZLF','date','env','_property','split','then','_webSocketErrorDocsLink','_setNodeExpressionPath','stack','push','1.0.0','nodeModules','_treeNodePropertiesBeforeFullValue','performance','_p_length','_console_ninja_session','50857','timeStamp','_cleanNode','_isNegativeZero','_regExpToString','_consoleNinjaAllowedToStart','POSITIVE_INFINITY','join','_processTreeNodeResult','disabledTrace','some','substr','cappedProps','_isPrimitiveWrapperType','type','ExpoDevice','toLowerCase','value','_extendedWarning','disabledLog','log','Set','toString','sort','function','4858624aZjXPR','_ws','_getOwnPropertyNames','null','negativeInfinity','_sendErrorMessage','angular','number','_keyStrRegExp','_reconnectTimeout','close','logger\\x20failed\\x20to\\x20connect\\x20to\\x20host','_allowedToConnectOnSend','unshift','_propertyName','10.0.2.2',["localhost","127.0.0.1","example.cypress.io","10.0.2.2","K2A.local","169.254.9.6"],'_isMap','autoExpand','process','_setNodeExpandableState','resolve','_objectToString','_console_ninja','depth','reduceLimits','501893ctwFSx','elapsed','String','1796157782688','_treeNodePropertiesAfterFullValue','args','getWebSocketClass','[object\\x20Map]','127.0.0.1','isArray','_disposeWebsocket','expressionsToEvaluate','failed\\x20to\\x20find\\x20and\\x20load\\x20WebSocket','_p_','_HTMLAllCollection','count','replace','import(\\x27path\\x27)','getter','\\x20browser','_isArray','trace','node','_sortProps','autoExpandMaxDepth','ws://','autoExpandPropertyCount','','onmessage','onopen','object','_blacklistedProperty','modules','see\\x20https://tinyurl.com/2vt8jxzw\\x20for\\x20more\\x20info.','url','[object\\x20Array]','remix','Console\\x20Ninja\\x20extension\\x20is\\x20connected\\x20to\\x20','name','_quotedRegExp','WebSocket','catch','negativeZero','endsWith','Number','funcName','RegExp','_isSet','_ninjaIgnoreNextError','root_exp_id','_addFunctionsNode','_hasMapOnItsPath','iterator','warn','dockerizedApp','android','_type','reduceOnCount','array'];_0x4732=function(){return _0x57b35a;};return _0x4732();}function _0x2f7a(_0xeb906c,_0x4f3b8c){var _0x47323d=_0x4732();return _0x2f7a=function(_0x2f7a41,_0x41e614){_0x2f7a41=_0x2f7a41-0x190;var _0x866696=_0x47323d[_0x2f7a41];return _0x866696;},_0x2f7a(_0xeb906c,_0x4f3b8c);}function J(_0x46053b,_0x3c6834,_0x1ec023,_0x48c184,_0x15b25f,_0x5405c3){var _0x480028=_0x195204;_0x46053b=_0x46053b,_0x3c6834=_0x3c6834,_0x1ec023=_0x1ec023,_0x48c184=_0x48c184,_0x15b25f=_0x15b25f,_0x15b25f=_0x15b25f||{},_0x15b25f['defaultLimits']=_0x15b25f['defaultLimits']||{},_0x15b25f[_0x480028(0x201)]=_0x15b25f[_0x480028(0x201)]||{},_0x15b25f[_0x480028(0x275)]=_0x15b25f[_0x480028(0x275)]||{},_0x15b25f['reducePolicy'][_0x480028(0x202)]=_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]||{},_0x15b25f['reducePolicy']['global']=_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]||{};let _0x597238={'perLogpoint':{'reduceOnCount':_0x15b25f[_0x480028(0x275)]['perLogpoint'][_0x480028(0x1ed)]||0x32,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x205)]||0x64,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)][_0x480028(0x26b)]||0x1f4,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x202)]['resetOnProcessingTimeAverageMs']||0x64},'global':{'reduceOnCount':_0x15b25f['reducePolicy']['global']['reduceOnCount']||0x3e8,'reduceOnAccumulatedProcessingTimeMs':_0x15b25f[_0x480028(0x275)]['global'][_0x480028(0x205)]||0x12c,'resetWhenQuietMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)][_0x480028(0x26b)]||0x32,'resetOnProcessingTimeAverageMs':_0x15b25f[_0x480028(0x275)][_0x480028(0x20d)]['resetOnProcessingTimeAverageMs']||0x64}},_0x2b7264=b(_0x46053b),_0x2ce284=_0x2b7264[_0x480028(0x1b5)],_0x27e285=_0x2b7264['timeStamp'];function _0x1400da(){var _0x1d7e58=_0x480028;this[_0x1d7e58(0x1a2)]=/^(?!(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$)[_$a-zA-Z\\xA0-\\uFFFF][_$a-zA-Z0-9\\xA0-\\uFFFF]*$/,this[_0x1d7e58(0x27d)]=/^(0|[1-9][0-9]*)$/,this[_0x1d7e58(0x1db)]=/'([^\\\\']|\\\\')*'/,this['_undefined']=_0x46053b['undefined'],this[_0x1d7e58(0x1c2)]=_0x46053b['HTMLAllCollection'],this[_0x1d7e58(0x250)]=Object[_0x1d7e58(0x23b)],this[_0x1d7e58(0x19c)]=Object[_0x1d7e58(0x23a)],this[_0x1d7e58(0x212)]=_0x46053b['Symbol'],this[_0x1d7e58(0x299)]=RegExp[_0x1d7e58(0x22e)]['toString'],this[_0x1d7e58(0x25c)]=Date[_0x1d7e58(0x22e)]['toString'];}_0x1400da['prototype'][_0x480028(0x243)]=function(_0xae9d3b,_0x3b959b,_0xf9d778,_0x5d8962){var _0x1af0b7=_0x480028,_0x3bd69a=this,_0x30a1e1=_0xf9d778[_0x1af0b7(0x1ac)];function _0x2f6616(_0x51d802,_0x4a66bf,_0x4062d0){var _0x1afe04=_0x1af0b7;_0x4a66bf['type']=_0x1afe04(0x220),_0x4a66bf[_0x1afe04(0x232)]=_0x51d802['message'],_0x4af4b4=_0x4062d0[_0x1afe04(0x1ca)][_0x1afe04(0x21d)],_0x4062d0[_0x1afe04(0x1ca)]['current']=_0x4a66bf,_0x3bd69a[_0x1afe04(0x291)](_0x4a66bf,_0x4062d0);}let _0x23e75c,_0x363645,_0x50fc73=_0x46053b['ninjaSuppressConsole'];_0x46053b['ninjaSuppressConsole']=!0x0,_0x46053b['console']&&(_0x23e75c=_0x46053b[_0x1af0b7(0x227)]['error'],_0x363645=_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)],_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=function(){}),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=function(){}));try{try{_0xf9d778[_0x1af0b7(0x1fb)]++,_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x229)][_0x1af0b7(0x28e)](_0x3b959b);var _0xcb7b74,_0x1801e6,_0x1c7499,_0x1a166a,_0xfeca43=[],_0xf7f634=[],_0x12da57,_0xee3f5=this[_0x1af0b7(0x1ec)](_0x3b959b),_0x41131d=_0xee3f5==='array',_0x1a412=!0x1,_0x59ea35=_0xee3f5===_0x1af0b7(0x199),_0x30516b=this[_0x1af0b7(0x21c)](_0xee3f5),_0x1bbe50=this[_0x1af0b7(0x2a2)](_0xee3f5),_0x1de2db=_0x30516b||_0x1bbe50,_0x1e5eae={},_0x2af45a=0x0,_0x369066=!0x1,_0x4af4b4,_0x45f307=/^(([1-9]{1}[0-9]*)|0)$/;if(_0xf9d778[_0x1af0b7(0x1b2)]){if(_0x41131d){if(_0x1801e6=_0x3b959b[_0x1af0b7(0x1f7)],_0x1801e6>_0xf9d778[_0x1af0b7(0x264)]){for(_0x1c7499=0x0,_0x1a166a=_0xf9d778[_0x1af0b7(0x264)],_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a['_addProperty'](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));_0xae9d3b[_0x1af0b7(0x23f)]=!0x0;}else{for(_0x1c7499=0x0,_0x1a166a=_0x1801e6,_0xcb7b74=_0x1c7499;_0xcb7b74<_0x1a166a;_0xcb7b74++)_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x266)](_0xfeca43,_0x3b959b,_0xee3f5,_0xcb7b74,_0xf9d778));}_0xf9d778[_0x1af0b7(0x1ce)]+=_0xf7f634[_0x1af0b7(0x1f7)];}if(!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&!_0x30516b&&_0xee3f5!==_0x1af0b7(0x1b6)&&_0xee3f5!==_0x1af0b7(0x234)&&_0xee3f5!=='bigint'){var _0x2e7dfd=_0x5d8962[_0x1af0b7(0x259)]||_0xf9d778['props'];if(this[_0x1af0b7(0x1e3)](_0x3b959b)?(_0xcb7b74=0x0,_0x3b959b[_0x1af0b7(0x20c)](function(_0x940011){var _0x34a06c=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x34a06c(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x34a06c(0x204)]&&_0xf9d778[_0x34a06c(0x1ac)]&&_0xf9d778[_0x34a06c(0x1ce)]>_0xf9d778[_0x34a06c(0x216)]){_0x369066=!0x0;return;}_0xf7f634[_0x34a06c(0x28e)](_0x3bd69a[_0x34a06c(0x266)](_0xfeca43,_0x3b959b,'Set',_0xcb7b74++,_0xf9d778,function(_0x5ef5d0){return function(){return _0x5ef5d0;};}(_0x940011)));})):this['_isMap'](_0x3b959b)&&_0x3b959b[_0x1af0b7(0x20c)](function(_0xbf07ed,_0x3b0f1c){var _0x328d88=_0x1af0b7;if(_0x2af45a++,_0xf9d778[_0x328d88(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;return;}if(!_0xf9d778[_0x328d88(0x204)]&&_0xf9d778['autoExpand']&&_0xf9d778['autoExpandPropertyCount']>_0xf9d778[_0x328d88(0x216)]){_0x369066=!0x0;return;}var _0x2667b1=_0x3b0f1c[_0x328d88(0x197)]();_0x2667b1[_0x328d88(0x1f7)]>0x64&&(_0x2667b1=_0x2667b1[_0x328d88(0x27f)](0x0,0x64)+'...'),_0xf7f634['push'](_0x3bd69a[_0x328d88(0x266)](_0xfeca43,_0x3b959b,_0x328d88(0x22b),_0x2667b1,_0xf9d778,function(_0x3e08de){return function(){return _0x3e08de;};}(_0xbf07ed)));}),!_0x1a412){try{for(_0x12da57 in _0x3b959b)if(!(_0x41131d&&_0x45f307['test'](_0x12da57))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778['autoExpandLimit']){_0x369066=!0x0;break;}_0xf7f634['push'](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}catch{}if(_0x1e5eae[_0x1af0b7(0x293)]=!0x0,_0x59ea35&&(_0x1e5eae[_0x1af0b7(0x21a)]=!0x0),!_0x369066){var _0x1c50b2=[]['concat'](this['_getOwnPropertyNames'](_0x3b959b))[_0x1af0b7(0x257)](this[_0x1af0b7(0x1f6)](_0x3b959b));for(_0xcb7b74=0x0,_0x1801e6=_0x1c50b2[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)if(_0x12da57=_0x1c50b2[_0xcb7b74],!(_0x41131d&&_0x45f307[_0x1af0b7(0x26d)](_0x12da57['toString']()))&&!this[_0x1af0b7(0x1d3)](_0x3b959b,_0x12da57,_0xf9d778)&&!_0x1e5eae[typeof _0x12da57!=_0x1af0b7(0x1ff)?_0x1af0b7(0x1c1)+_0x12da57[_0x1af0b7(0x197)]():_0x12da57]){if(_0x2af45a++,_0xf9d778[_0x1af0b7(0x1ce)]++,_0x2af45a>_0x2e7dfd){_0x369066=!0x0;break;}if(!_0xf9d778['isExpressionToEvaluate']&&_0xf9d778[_0x1af0b7(0x1ac)]&&_0xf9d778[_0x1af0b7(0x1ce)]>_0xf9d778[_0x1af0b7(0x216)]){_0x369066=!0x0;break;}_0xf7f634[_0x1af0b7(0x28e)](_0x3bd69a[_0x1af0b7(0x245)](_0xfeca43,_0x1e5eae,_0x3b959b,_0xee3f5,_0x12da57,_0xf9d778));}}}}}if(_0xae9d3b['type']=_0xee3f5,_0x1de2db?(_0xae9d3b['value']=_0x3b959b[_0x1af0b7(0x26f)](),this[_0x1af0b7(0x27e)](_0xee3f5,_0xae9d3b,_0xf9d778,_0x5d8962)):_0xee3f5===_0x1af0b7(0x286)?_0xae9d3b['value']=this[_0x1af0b7(0x25c)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5===_0x1af0b7(0x278)?_0xae9d3b[_0x1af0b7(0x192)]=_0x3b959b[_0x1af0b7(0x197)]():_0xee3f5===_0x1af0b7(0x1e2)?_0xae9d3b[_0x1af0b7(0x192)]=this[_0x1af0b7(0x299)][_0x1af0b7(0x215)](_0x3b959b):_0xee3f5==='symbol'&&this[_0x1af0b7(0x212)]?_0xae9d3b['value']=this[_0x1af0b7(0x212)]['prototype'][_0x1af0b7(0x197)][_0x1af0b7(0x215)](_0x3b959b):!_0xf9d778['depth']&&!(_0xee3f5===_0x1af0b7(0x19d)||_0xee3f5===_0x1af0b7(0x273))&&(delete _0xae9d3b['value'],_0xae9d3b[_0x1af0b7(0x22c)]=!0x0),_0x369066&&(_0xae9d3b[_0x1af0b7(0x2a1)]=!0x0),_0x4af4b4=_0xf9d778['node'][_0x1af0b7(0x21d)],_0xf9d778['node']['current']=_0xae9d3b,this[_0x1af0b7(0x291)](_0xae9d3b,_0xf9d778),_0xf7f634[_0x1af0b7(0x1f7)]){for(_0xcb7b74=0x0,_0x1801e6=_0xf7f634[_0x1af0b7(0x1f7)];_0xcb7b74<_0x1801e6;_0xcb7b74++)_0xf7f634[_0xcb7b74](_0xcb7b74);}_0xfeca43[_0x1af0b7(0x1f7)]&&(_0xae9d3b['props']=_0xfeca43);}catch(_0x14a0f5){_0x2f6616(_0x14a0f5,_0xae9d3b,_0xf9d778);}this[_0x1af0b7(0x258)](_0x3b959b,_0xae9d3b),this[_0x1af0b7(0x1b8)](_0xae9d3b,_0xf9d778),_0xf9d778[_0x1af0b7(0x1ca)][_0x1af0b7(0x21d)]=_0x4af4b4,_0xf9d778[_0x1af0b7(0x1fb)]--,_0xf9d778['autoExpand']=_0x30a1e1,_0xf9d778['autoExpand']&&_0xf9d778[_0x1af0b7(0x229)]['pop']();}finally{_0x23e75c&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x232)]=_0x23e75c),_0x363645&&(_0x46053b[_0x1af0b7(0x227)][_0x1af0b7(0x1e9)]=_0x363645),_0x46053b[_0x1af0b7(0x240)]=_0x50fc73;}return _0xae9d3b;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1f6)]=function(_0xc6b0db){var _0x8ee234=_0x480028;return Object[_0x8ee234(0x21b)]?Object[_0x8ee234(0x21b)](_0xc6b0db):[];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1e3)]=function(_0x792a85){var _0x2b52c0=_0x480028;return!!(_0x792a85&&_0x46053b[_0x2b52c0(0x196)]&&this[_0x2b52c0(0x1b0)](_0x792a85)==='[object\\x20Set]'&&_0x792a85[_0x2b52c0(0x20c)]);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1d3)]=function(_0x4a271f,_0x163407,_0x1dcc83){var _0x5d94e3=_0x480028;if(!_0x1dcc83[_0x5d94e3(0x1f1)]){let _0x41be38=this[_0x5d94e3(0x250)](_0x4a271f,_0x163407);if(_0x41be38&&_0x41be38['get'])return!0x0;}return _0x1dcc83[_0x5d94e3(0x203)]?typeof _0x4a271f[_0x163407]==_0x5d94e3(0x199):!0x1;},_0x1400da[_0x480028(0x22e)][_0x480028(0x1ec)]=function(_0x5b1982){var _0x348856=_0x480028,_0x5df905='';return _0x5df905=typeof _0x5b1982,_0x5df905===_0x348856(0x1d2)?this['_objectToString'](_0x5b1982)===_0x348856(0x1d7)?_0x5df905='array':this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x25b)?_0x5df905=_0x348856(0x286):this[_0x348856(0x1b0)](_0x5b1982)===_0x348856(0x1f5)?_0x5df905=_0x348856(0x278):_0x5b1982===null?_0x5df905='null':_0x5b1982[_0x348856(0x1fe)]&&(_0x5df905=_0x5b1982[_0x348856(0x1fe)]['name']||_0x5df905):_0x5df905==='undefined'&&this[_0x348856(0x1c2)]&&_0x5b1982 instanceof this[_0x348856(0x1c2)]&&(_0x5df905=_0x348856(0x249)),_0x5df905;},_0x1400da[_0x480028(0x22e)]['_objectToString']=function(_0x33c8f9){var _0x298b38=_0x480028;return Object[_0x298b38(0x22e)][_0x298b38(0x197)][_0x298b38(0x215)](_0x33c8f9);},_0x1400da[_0x480028(0x22e)][_0x480028(0x21c)]=function(_0x6e0a99){var _0xdaf6e6=_0x480028;return _0x6e0a99==='boolean'||_0x6e0a99===_0xdaf6e6(0x210)||_0x6e0a99===_0xdaf6e6(0x1a1);},_0x1400da['prototype'][_0x480028(0x2a2)]=function(_0x25c3d1){var _0x4e3637=_0x480028;return _0x25c3d1===_0x4e3637(0x280)||_0x25c3d1===_0x4e3637(0x1b6)||_0x25c3d1===_0x4e3637(0x1e0);},_0x1400da['prototype'][_0x480028(0x266)]=function(_0x2fb8d2,_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7){var _0x4a4c41=this;return function(_0x24016b){var _0x3598e1=_0x2f7a,_0x4409c5=_0x7ffd25['node'][_0x3598e1(0x21d)],_0x213789=_0x7ffd25[_0x3598e1(0x1ca)]['index'],_0x5d95fa=_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)];_0x7ffd25[_0x3598e1(0x1ca)]['parent']=_0x4409c5,_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x207)]=typeof _0x36016c=='number'?_0x36016c:_0x24016b,_0x2fb8d2[_0x3598e1(0x28e)](_0x4a4c41['_property'](_0x284cf7,_0x51f19d,_0x36016c,_0x7ffd25,_0x2a9ce7)),_0x7ffd25[_0x3598e1(0x1ca)][_0x3598e1(0x1f3)]=_0x5d95fa,_0x7ffd25['node'][_0x3598e1(0x207)]=_0x213789;};},_0x1400da[_0x480028(0x22e)]['_addObjectProperty']=function(_0x464801,_0x147b19,_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52){var _0x22c5a8=_0x480028,_0x4c6cc6=this;return _0x147b19[typeof _0x172cc8!=_0x22c5a8(0x1ff)?'_p_'+_0x172cc8[_0x22c5a8(0x197)]():_0x172cc8]=!0x0,function(_0x5959d5){var _0x5d34b6=_0x22c5a8,_0x9ec58d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x21d)],_0x5bf31d=_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)],_0x4c6c2e=_0x395403['node']['parent'];_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x9ec58d,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5959d5,_0x464801[_0x5d34b6(0x28e)](_0x4c6cc6['_property'](_0x21c8c8,_0x440eaa,_0x172cc8,_0x395403,_0x2bed52)),_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x1f3)]=_0x4c6c2e,_0x395403[_0x5d34b6(0x1ca)][_0x5d34b6(0x207)]=_0x5bf31d;};},_0x1400da[_0x480028(0x22e)][_0x480028(0x288)]=function(_0x11a801,_0x23b867,_0x4ead03,_0x584d23,_0x3da8e5){var _0xefecc7=_0x480028,_0x2b5d31=this;_0x3da8e5||(_0x3da8e5=function(_0x44ce3e,_0x136b77){return _0x44ce3e[_0x136b77];});var _0x179bef=_0x4ead03[_0xefecc7(0x197)](),_0x5d1ccf=_0x584d23[_0xefecc7(0x1bf)]||{},_0x55a6cf=_0x584d23[_0xefecc7(0x1b2)],_0x4bc4ca=_0x584d23[_0xefecc7(0x204)];try{var _0x5c1cad=this[_0xefecc7(0x1ab)](_0x11a801),_0x97fd7f=_0x179bef;_0x5c1cad&&_0x97fd7f[0x0]==='\\x27'&&(_0x97fd7f=_0x97fd7f[_0xefecc7(0x2a0)](0x1,_0x97fd7f['length']-0x2));var _0x508636=_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf['_p_'+_0x97fd7f];_0x508636&&(_0x584d23[_0xefecc7(0x1b2)]=_0x584d23['depth']+0x1),_0x584d23[_0xefecc7(0x204)]=!!_0x508636;var _0x46e697=typeof _0x4ead03==_0xefecc7(0x1ff),_0x3d6921={'name':_0x46e697||_0x5c1cad?_0x179bef:this[_0xefecc7(0x1a8)](_0x179bef)};if(_0x46e697&&(_0x3d6921[_0xefecc7(0x1ff)]=!0x0),!(_0x23b867===_0xefecc7(0x1ee)||_0x23b867===_0xefecc7(0x283))){var _0x2bb9ae=this[_0xefecc7(0x250)](_0x11a801,_0x4ead03);if(_0x2bb9ae&&(_0x2bb9ae[_0xefecc7(0x274)]&&(_0x3d6921[_0xefecc7(0x213)]=!0x0),_0x2bb9ae[_0xefecc7(0x20e)]&&!_0x508636&&!_0x584d23[_0xefecc7(0x1f1)]))return _0x3d6921[_0xefecc7(0x1c6)]=!0x0,this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x289f3d;try{_0x289f3d=_0x3da8e5(_0x11a801,_0x4ead03);}catch(_0x4d65b1){return _0x3d6921={'name':_0x179bef,'type':_0xefecc7(0x220),'error':_0x4d65b1[_0xefecc7(0x1f2)]},this[_0xefecc7(0x29d)](_0x3d6921,_0x584d23),_0x3d6921;}var _0x80fc0e=this[_0xefecc7(0x1ec)](_0x289f3d),_0x2aa496=this[_0xefecc7(0x21c)](_0x80fc0e);if(_0x3d6921[_0xefecc7(0x2a3)]=_0x80fc0e,_0x2aa496)this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x1f2566=_0xefecc7;_0x3d6921[_0x1f2566(0x192)]=_0x289f3d[_0x1f2566(0x26f)](),!_0x508636&&_0x2b5d31[_0x1f2566(0x27e)](_0x80fc0e,_0x3d6921,_0x584d23,{});});else{var _0x1b75d3=_0x584d23[_0xefecc7(0x1ac)]&&_0x584d23[_0xefecc7(0x1fb)]<_0x584d23[_0xefecc7(0x1cc)]&&_0x584d23[_0xefecc7(0x229)][_0xefecc7(0x25a)](_0x289f3d)<0x0&&_0x80fc0e!==_0xefecc7(0x199)&&_0x584d23[_0xefecc7(0x1ce)]<_0x584d23[_0xefecc7(0x216)];_0x1b75d3||_0x584d23['level']<_0x55a6cf||_0x508636?this[_0xefecc7(0x243)](_0x3d6921,_0x289f3d,_0x584d23,_0x508636||{}):this['_processTreeNodeResult'](_0x3d6921,_0x584d23,_0x289f3d,function(){var _0x31859a=_0xefecc7;_0x80fc0e===_0x31859a(0x19d)||_0x80fc0e===_0x31859a(0x273)||(delete _0x3d6921['value'],_0x3d6921['capped']=!0x0);});}return _0x3d6921;}finally{_0x584d23[_0xefecc7(0x1bf)]=_0x5d1ccf,_0x584d23[_0xefecc7(0x1b2)]=_0x55a6cf,_0x584d23['isExpressionToEvaluate']=_0x4bc4ca;}},_0x1400da[_0x480028(0x22e)]['_capIfString']=function(_0x56cfc8,_0x4b73c9,_0x5beda9,_0x5ba5ab){var _0x2dacae=_0x480028,_0x419656=_0x5ba5ab[_0x2dacae(0x24c)]||_0x5beda9[_0x2dacae(0x24c)];if((_0x56cfc8==='string'||_0x56cfc8===_0x2dacae(0x1b6))&&_0x4b73c9[_0x2dacae(0x192)]){let _0x3dd19e=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x1f7)];_0x5beda9['allStrLength']+=_0x3dd19e,_0x5beda9[_0x2dacae(0x263)]>_0x5beda9[_0x2dacae(0x23d)]?(_0x4b73c9[_0x2dacae(0x22c)]='',delete _0x4b73c9[_0x2dacae(0x192)]):_0x3dd19e>_0x419656&&(_0x4b73c9[_0x2dacae(0x22c)]=_0x4b73c9[_0x2dacae(0x192)][_0x2dacae(0x2a0)](0x0,_0x419656),delete _0x4b73c9[_0x2dacae(0x192)]);}},_0x1400da['prototype']['_isMap']=function(_0x5e3502){var _0x1a0c00=_0x480028;return!!(_0x5e3502&&_0x46053b[_0x1a0c00(0x22b)]&&this[_0x1a0c00(0x1b0)](_0x5e3502)===_0x1a0c00(0x1bb)&&_0x5e3502['forEach']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x1a8)]=function(_0x21eee5){var _0x10b1b5=_0x480028;if(_0x21eee5['match'](/^\\d+$/))return _0x21eee5;var _0x247b29;try{_0x247b29=JSON['stringify'](''+_0x21eee5);}catch{_0x247b29='\\x22'+this[_0x10b1b5(0x1b0)](_0x21eee5)+'\\x22';}return _0x247b29[_0x10b1b5(0x241)](/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)?_0x247b29=_0x247b29[_0x10b1b5(0x2a0)](0x1,_0x247b29[_0x10b1b5(0x1f7)]-0x2):_0x247b29=_0x247b29[_0x10b1b5(0x1c4)](/'/g,'\\x5c\\x27')[_0x10b1b5(0x1c4)](/\\\\"/g,'\\x22')[_0x10b1b5(0x1c4)](/(^"|"$)/g,'\\x27'),_0x247b29;},_0x1400da[_0x480028(0x22e)]['_processTreeNodeResult']=function(_0x18c46a,_0x2d2c24,_0x46f959,_0x315ae0){var _0x3489c0=_0x480028;this[_0x3489c0(0x291)](_0x18c46a,_0x2d2c24),_0x315ae0&&_0x315ae0(),this['_additionalMetadata'](_0x46f959,_0x18c46a),this[_0x3489c0(0x1b8)](_0x18c46a,_0x2d2c24);},_0x1400da['prototype'][_0x480028(0x291)]=function(_0x2d9a6b,_0x4d2640){var _0x5c1f08=_0x480028;this[_0x5c1f08(0x22f)](_0x2d9a6b,_0x4d2640),this['_setNodeQueryPath'](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x28c)](_0x2d9a6b,_0x4d2640),this[_0x5c1f08(0x26a)](_0x2d9a6b,_0x4d2640);},_0x1400da[_0x480028(0x22e)][_0x480028(0x22f)]=function(_0x579dda,_0x37f488){},_0x1400da[_0x480028(0x22e)][_0x480028(0x254)]=function(_0x540111,_0x55c721){},_0x1400da[_0x480028(0x22e)]['_setNodeLabel']=function(_0x396e3d,_0x43e43f){},_0x1400da[_0x480028(0x22e)]['_isUndefined']=function(_0x3a8caa){return _0x3a8caa===this['_undefined'];},_0x1400da[_0x480028(0x22e)][_0x480028(0x1b8)]=function(_0x1d9bf2,_0x2d8bc1){var _0x5f155c=_0x480028;this[_0x5f155c(0x251)](_0x1d9bf2,_0x2d8bc1),this['_setNodeExpandableState'](_0x1d9bf2),_0x2d8bc1[_0x5f155c(0x221)]&&this[_0x5f155c(0x1cb)](_0x1d9bf2),this[_0x5f155c(0x1e6)](_0x1d9bf2,_0x2d8bc1),this[_0x5f155c(0x22a)](_0x1d9bf2,_0x2d8bc1),this['_cleanNode'](_0x1d9bf2);},_0x1400da['prototype'][_0x480028(0x258)]=function(_0x459db0,_0x2cb720){var _0x482037=_0x480028;try{_0x459db0&&typeof _0x459db0[_0x482037(0x1f7)]==_0x482037(0x1a1)&&(_0x2cb720[_0x482037(0x1f7)]=_0x459db0['length']);}catch{}if(_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1a1)||_0x2cb720[_0x482037(0x2a3)]===_0x482037(0x1e0)){if(isNaN(_0x2cb720[_0x482037(0x192)]))_0x2cb720[_0x482037(0x25e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];else switch(_0x2cb720[_0x482037(0x192)]){case Number[_0x482037(0x29b)]:_0x2cb720[_0x482037(0x270)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case Number[_0x482037(0x1f9)]:_0x2cb720[_0x482037(0x19e)]=!0x0,delete _0x2cb720[_0x482037(0x192)];break;case 0x0:this[_0x482037(0x298)](_0x2cb720[_0x482037(0x192)])&&(_0x2cb720[_0x482037(0x1de)]=!0x0);break;}}else _0x2cb720[_0x482037(0x2a3)]===_0x482037(0x199)&&typeof _0x459db0['name']=='string'&&_0x459db0[_0x482037(0x1da)]&&_0x2cb720[_0x482037(0x1da)]&&_0x459db0[_0x482037(0x1da)]!==_0x2cb720[_0x482037(0x1da)]&&(_0x2cb720[_0x482037(0x1e1)]=_0x459db0['name']);},_0x1400da[_0x480028(0x22e)][_0x480028(0x298)]=function(_0x5be350){var _0x418078=_0x480028;return 0x1/_0x5be350===Number[_0x418078(0x1f9)];},_0x1400da['prototype'][_0x480028(0x1cb)]=function(_0x544bf6){var _0x431e54=_0x480028;!_0x544bf6[_0x431e54(0x259)]||!_0x544bf6[_0x431e54(0x259)][_0x431e54(0x1f7)]||_0x544bf6[_0x431e54(0x2a3)]===_0x431e54(0x1ee)||_0x544bf6[_0x431e54(0x2a3)]==='Map'||_0x544bf6[_0x431e54(0x2a3)]==='Set'||_0x544bf6[_0x431e54(0x259)][_0x431e54(0x198)](function(_0x1bb89c,_0x209369){var _0x51b6e5=_0x431e54,_0x38e890=_0x1bb89c[_0x51b6e5(0x1da)][_0x51b6e5(0x191)](),_0x4322f8=_0x209369[_0x51b6e5(0x1da)]['toLowerCase']();return _0x38e890<_0x4322f8?-0x1:_0x38e890>_0x4322f8?0x1:0x0;});},_0x1400da[_0x480028(0x22e)]['_addFunctionsNode']=function(_0x1dc2dc,_0x18c9c5){var _0xe630b0=_0x480028;if(!(_0x18c9c5['noFunctions']||!_0x1dc2dc[_0xe630b0(0x259)]||!_0x1dc2dc[_0xe630b0(0x259)]['length'])){for(var _0x2c6ae9=[],_0x1e6a8a=[],_0x158590=0x0,_0x331e72=_0x1dc2dc[_0xe630b0(0x259)]['length'];_0x158590<_0x331e72;_0x158590++){var _0x72c9eb=_0x1dc2dc[_0xe630b0(0x259)][_0x158590];_0x72c9eb['type']===_0xe630b0(0x199)?_0x2c6ae9['push'](_0x72c9eb):_0x1e6a8a[_0xe630b0(0x28e)](_0x72c9eb);}if(!(!_0x1e6a8a[_0xe630b0(0x1f7)]||_0x2c6ae9[_0xe630b0(0x1f7)]<=0x1)){_0x1dc2dc[_0xe630b0(0x259)]=_0x1e6a8a;var _0x26cc09={'functionsNode':!0x0,'props':_0x2c6ae9};this['_setNodeId'](_0x26cc09,_0x18c9c5),this['_setNodeLabel'](_0x26cc09,_0x18c9c5),this['_setNodeExpandableState'](_0x26cc09),this[_0xe630b0(0x26a)](_0x26cc09,_0x18c9c5),_0x26cc09['id']+='\\x20f',_0x1dc2dc[_0xe630b0(0x259)][_0xe630b0(0x1a7)](_0x26cc09);}}},_0x1400da[_0x480028(0x22e)][_0x480028(0x22a)]=function(_0x2f4a31,_0x1bc775){},_0x1400da['prototype'][_0x480028(0x1ae)]=function(_0x47f217){},_0x1400da[_0x480028(0x22e)][_0x480028(0x1c8)]=function(_0x15baaf){var _0xe0676b=_0x480028;return Array[_0xe0676b(0x1bd)](_0x15baaf)||typeof _0x15baaf=='object'&&this[_0xe0676b(0x1b0)](_0x15baaf)===_0xe0676b(0x1d7);},_0x1400da['prototype'][_0x480028(0x26a)]=function(_0x213ebd,_0x31ed2b){},_0x1400da[_0x480028(0x22e)][_0x480028(0x297)]=function(_0x308675){var _0x5347ac=_0x480028;delete _0x308675[_0x5347ac(0x24e)],delete _0x308675[_0x5347ac(0x214)],delete _0x308675[_0x5347ac(0x1e7)];},_0x1400da[_0x480028(0x22e)][_0x480028(0x28c)]=function(_0x2b6560,_0x505990){};let _0x51d18e=new _0x1400da(),_0x23ed0f={'props':_0x15b25f[_0x480028(0x200)][_0x480028(0x259)]||0x64,'elements':_0x15b25f[_0x480028(0x200)][_0x480028(0x264)]||0x64,'strLength':_0x15b25f[_0x480028(0x200)][_0x480028(0x24c)]||0x400*0x32,'totalStrLength':_0x15b25f['defaultLimits'][_0x480028(0x23d)]||0x400*0x32,'autoExpandLimit':_0x15b25f[_0x480028(0x200)][_0x480028(0x216)]||0x1388,'autoExpandMaxDepth':_0x15b25f[_0x480028(0x200)]['autoExpandMaxDepth']||0xa},_0x549524={'props':_0x15b25f[_0x480028(0x201)]['props']||0x5,'elements':_0x15b25f[_0x480028(0x201)][_0x480028(0x264)]||0x5,'strLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x24c)]||0x100,'totalStrLength':_0x15b25f[_0x480028(0x201)][_0x480028(0x23d)]||0x100*0x3,'autoExpandLimit':_0x15b25f['reducedLimits'][_0x480028(0x216)]||0x1e,'autoExpandMaxDepth':_0x15b25f['reducedLimits']['autoExpandMaxDepth']||0x2};if(_0x5405c3){let _0x154f80=_0x51d18e[_0x480028(0x243)][_0x480028(0x24a)](_0x51d18e);_0x51d18e[_0x480028(0x243)]=function(_0x3b1a73,_0x1ceaea,_0x2bd099,_0x479901){return _0x154f80(_0x3b1a73,_0x5405c3(_0x1ceaea),_0x2bd099,_0x479901);};}function _0x2d37d0(_0x8fd9ea,_0x1de5ce,_0x5df750,_0x237861,_0x13ca42,_0x15e851){var _0x37940d=_0x480028;let _0x1d7e1a,_0x496f44;try{_0x496f44=_0x27e285(),_0x1d7e1a=_0x1ec023[_0x1de5ce],!_0x1d7e1a||_0x496f44-_0x1d7e1a['ts']>_0x597238[_0x37940d(0x202)]['resetWhenQuietMs']&&_0x1d7e1a[_0x37940d(0x1c3)]&&_0x1d7e1a['time']/_0x1d7e1a[_0x37940d(0x1c3)]<_0x597238['perLogpoint'][_0x37940d(0x222)]?(_0x1ec023[_0x1de5ce]=_0x1d7e1a={'count':0x0,'time':0x0,'ts':_0x496f44},_0x1ec023[_0x37940d(0x1fa)]={}):_0x496f44-_0x1ec023[_0x37940d(0x1fa)]['ts']>_0x597238[_0x37940d(0x20d)][_0x37940d(0x26b)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]&&_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]/_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]<_0x597238[_0x37940d(0x20d)]['resetOnProcessingTimeAverageMs']&&(_0x1ec023[_0x37940d(0x1fa)]={});let _0x4951a0=[],_0x3e9f7a=_0x1d7e1a[_0x37940d(0x1b3)]||_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]?_0x549524:_0x23ed0f,_0x2738c8=_0x3a29a5=>{var _0x23306f=_0x37940d;let _0x4f1fae={};return _0x4f1fae[_0x23306f(0x259)]=_0x3a29a5[_0x23306f(0x259)],_0x4f1fae[_0x23306f(0x264)]=_0x3a29a5['elements'],_0x4f1fae['strLength']=_0x3a29a5['strLength'],_0x4f1fae[_0x23306f(0x23d)]=_0x3a29a5[_0x23306f(0x23d)],_0x4f1fae[_0x23306f(0x216)]=_0x3a29a5[_0x23306f(0x216)],_0x4f1fae[_0x23306f(0x1cc)]=_0x3a29a5['autoExpandMaxDepth'],_0x4f1fae[_0x23306f(0x221)]=!0x1,_0x4f1fae[_0x23306f(0x203)]=!_0x3c6834,_0x4f1fae[_0x23306f(0x1b2)]=0x1,_0x4f1fae[_0x23306f(0x1fb)]=0x0,_0x4f1fae[_0x23306f(0x236)]=_0x23306f(0x1e5),_0x4f1fae[_0x23306f(0x248)]=_0x23306f(0x225),_0x4f1fae[_0x23306f(0x1ac)]=!0x0,_0x4f1fae[_0x23306f(0x229)]=[],_0x4f1fae[_0x23306f(0x1ce)]=0x0,_0x4f1fae[_0x23306f(0x1f1)]=_0x15b25f[_0x23306f(0x1f1)],_0x4f1fae[_0x23306f(0x263)]=0x0,_0x4f1fae['node']={'current':void 0x0,'parent':void 0x0,'index':0x0},_0x4f1fae;};for(var _0x4b2e97=0x0;_0x4b2e97<_0x13ca42[_0x37940d(0x1f7)];_0x4b2e97++)_0x4951a0[_0x37940d(0x28e)](_0x51d18e['serialize']({'timeNode':_0x8fd9ea===_0x37940d(0x26c)||void 0x0},_0x13ca42[_0x4b2e97],_0x2738c8(_0x3e9f7a),{}));if(_0x8fd9ea===_0x37940d(0x1c9)||_0x8fd9ea===_0x37940d(0x232)){let _0x346c79=Error['stackTraceLimit'];try{Error['stackTraceLimit']=0x1/0x0,_0x4951a0[_0x37940d(0x28e)](_0x51d18e[_0x37940d(0x243)]({'stackNode':!0x0},new Error()[_0x37940d(0x28d)],_0x2738c8(_0x3e9f7a),{'strLength':0x1/0x0}));}finally{Error[_0x37940d(0x235)]=_0x346c79;}}return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':_0x4951a0,'id':_0x1de5ce,'context':_0x15e851}]};}catch(_0x51cc7b){return{'method':_0x37940d(0x195),'version':_0x48c184,'args':[{'ts':_0x5df750,'session':_0x237861,'args':[{'type':_0x37940d(0x220),'error':_0x51cc7b&&_0x51cc7b[_0x37940d(0x1f2)]}],'id':_0x1de5ce,'context':_0x15e851}]};}finally{try{if(_0x1d7e1a&&_0x496f44){let _0xc715a7=_0x27e285();_0x1d7e1a[_0x37940d(0x1c3)]++,_0x1d7e1a['time']+=_0x2ce284(_0x496f44,_0xc715a7),_0x1d7e1a['ts']=_0xc715a7,_0x1ec023[_0x37940d(0x1fa)]['count']++,_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x26c)]+=_0x2ce284(_0x496f44,_0xc715a7),_0x1ec023[_0x37940d(0x1fa)]['ts']=_0xc715a7,(_0x1d7e1a[_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x1ed)]||_0x1d7e1a[_0x37940d(0x26c)]>_0x597238[_0x37940d(0x202)][_0x37940d(0x205)])&&(_0x1d7e1a[_0x37940d(0x1b3)]=!0x0),(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1c3)]>_0x597238[_0x37940d(0x20d)][_0x37940d(0x1ed)]||_0x1ec023['hits'][_0x37940d(0x26c)]>_0x597238[_0x37940d(0x20d)]['reduceOnAccumulatedProcessingTimeMs'])&&(_0x1ec023[_0x37940d(0x1fa)][_0x37940d(0x1b3)]=!0x0);}}catch{}}}return _0x2d37d0;}function G(_0x492fe0){var _0x3bdc86=_0x195204;if(_0x492fe0&&typeof _0x492fe0==_0x3bdc86(0x1d2)&&_0x492fe0[_0x3bdc86(0x1fe)])switch(_0x492fe0['constructor'][_0x3bdc86(0x1da)]){case'Promise':return _0x492fe0[_0x3bdc86(0x262)](Symbol[_0x3bdc86(0x1e8)])?Promise[_0x3bdc86(0x1af)]():_0x492fe0;case _0x3bdc86(0x267):return Promise[_0x3bdc86(0x1af)]();}return _0x492fe0;}((_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x541733,_0x2b1aaa,_0x23c2d3,_0x5cba40,_0x54ce1d,_0x52d716,_0x2e9a3f)=>{var _0x4e2cb2=_0x195204;if(_0x46d90b[_0x4e2cb2(0x1b1)])return _0x46d90b[_0x4e2cb2(0x1b1)];let _0x51c83d={'consoleLog':()=>{},'consoleTrace':()=>{},'consoleTime':()=>{},'consoleTimeEnd':()=>{},'autoLog':()=>{},'autoLogMany':()=>{},'autoTraceMany':()=>{},'coverage':()=>{},'autoTrace':()=>{},'autoTime':()=>{},'autoTimeEnd':()=>{}};if(!X(_0x46d90b,_0x23c2d3,_0x944af7))return _0x46d90b[_0x4e2cb2(0x1b1)]=_0x51c83d,_0x46d90b[_0x4e2cb2(0x1b1)];let _0x5de43d=b(_0x46d90b),_0x2cd573=_0x5de43d[_0x4e2cb2(0x1b5)],_0x43ec35=_0x5de43d[_0x4e2cb2(0x296)],_0x23eba4=_0x5de43d[_0x4e2cb2(0x21e)],_0x47a525={'hits':{},'ts':{}},_0x4aa0aa=J(_0x46d90b,_0x5cba40,_0x47a525,_0x541733,_0x2e9a3f,_0x944af7===_0x4e2cb2(0x22d)?G:void 0x0),_0xa0f041=(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5)=>{var _0x22e8d7=_0x4e2cb2;let _0x94c34b=_0x46d90b['_console_ninja'];try{return _0x46d90b[_0x22e8d7(0x1b1)]=_0x51c83d,_0x4aa0aa(_0x123638,_0x35288c,_0x4e7f36,_0x14382a,_0x47cfe0,_0x1f7af5);}finally{_0x46d90b['_console_ninja']=_0x94c34b;}},_0xd643d8=_0x5ea4d9=>{_0x47a525['ts'][_0x5ea4d9]=_0x43ec35();},_0x3f21e5=(_0xa61487,_0x485802)=>{var _0x51a7f7=_0x4e2cb2;let _0x399121=_0x47a525['ts'][_0x485802];if(delete _0x47a525['ts'][_0x485802],_0x399121){let _0x8835f4=_0x2cd573(_0x399121,_0x43ec35());_0x1e263b(_0xa0f041(_0x51a7f7(0x26c),_0xa61487,_0x23eba4(),_0x2cdd94,[_0x8835f4],_0x485802));}},_0x1b6ca3=_0x49d9c0=>{var _0x218214=_0x4e2cb2,_0x2a722c;return _0x944af7==='next.js'&&_0x46d90b[_0x218214(0x1ef)]&&((_0x2a722c=_0x49d9c0==null?void 0x0:_0x49d9c0[_0x218214(0x1b9)])==null?void 0x0:_0x2a722c[_0x218214(0x1f7)])&&(_0x49d9c0[_0x218214(0x1b9)][0x0][_0x218214(0x1ef)]=_0x46d90b[_0x218214(0x1ef)]),_0x49d9c0;};_0x46d90b[_0x4e2cb2(0x1b1)]={'consoleLog':(_0x4cbee9,_0x56a708)=>{var _0x231c1a=_0x4e2cb2;_0x46d90b[_0x231c1a(0x227)][_0x231c1a(0x195)]['name']!==_0x231c1a(0x194)&&_0x1e263b(_0xa0f041(_0x231c1a(0x195),_0x4cbee9,_0x23eba4(),_0x2cdd94,_0x56a708));},'consoleTrace':(_0x1096c3,_0x970cf8)=>{var _0x87f197=_0x4e2cb2,_0x2e0797,_0x58e377;_0x46d90b[_0x87f197(0x227)][_0x87f197(0x195)]['name']!==_0x87f197(0x29e)&&((_0x58e377=(_0x2e0797=_0x46d90b[_0x87f197(0x1ad)])==null?void 0x0:_0x2e0797[_0x87f197(0x209)])!=null&&_0x58e377['node']&&(_0x46d90b['_ninjaIgnoreNextError']=!0x0),_0x1e263b(_0x1b6ca3(_0xa0f041(_0x87f197(0x1c9),_0x1096c3,_0x23eba4(),_0x2cdd94,_0x970cf8))));},'consoleError':(_0xf9c7a3,_0x2c33a5)=>{var _0x285f3a=_0x4e2cb2;_0x46d90b[_0x285f3a(0x1e4)]=!0x0,_0x1e263b(_0x1b6ca3(_0xa0f041('error',_0xf9c7a3,_0x23eba4(),_0x2cdd94,_0x2c33a5)));},'consoleTime':_0x49fcdc=>{_0xd643d8(_0x49fcdc);},'consoleTimeEnd':(_0x505a0f,_0x1f60c4)=>{_0x3f21e5(_0x1f60c4,_0x505a0f);},'autoLog':(_0x5c35cd,_0x5ac416)=>{var _0x5789f2=_0x4e2cb2;_0x1e263b(_0xa0f041(_0x5789f2(0x195),_0x5ac416,_0x23eba4(),_0x2cdd94,[_0x5c35cd]));},'autoLogMany':(_0x115ddb,_0x27f653)=>{_0x1e263b(_0xa0f041('log',_0x115ddb,_0x23eba4(),_0x2cdd94,_0x27f653));},'autoTrace':(_0x19e9d3,_0x214c77)=>{var _0x35920e=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x35920e(0x1c9),_0x214c77,_0x23eba4(),_0x2cdd94,[_0x19e9d3])));},'autoTraceMany':(_0x3bf161,_0x40768a)=>{var _0x104e74=_0x4e2cb2;_0x1e263b(_0x1b6ca3(_0xa0f041(_0x104e74(0x1c9),_0x3bf161,_0x23eba4(),_0x2cdd94,_0x40768a)));},'autoTime':(_0x5113a9,_0x24fcdd,_0xa5feee)=>{_0xd643d8(_0xa5feee);},'autoTimeEnd':(_0x35645f,_0x3a39d6,_0x1f90b8)=>{_0x3f21e5(_0x3a39d6,_0x1f90b8);},'coverage':_0xc6a019=>{var _0x4a0e3e=_0x4e2cb2;_0x1e263b({'method':_0x4a0e3e(0x217),'version':_0x541733,'args':[{'id':_0xc6a019}]});}};let _0x1e263b=H(_0x46d90b,_0xa51ed7,_0x493f9d,_0x31570c,_0x944af7,_0x54ce1d,_0x52d716),_0x2cdd94=_0x46d90b[_0x4e2cb2(0x294)];return _0x46d90b[_0x4e2cb2(0x1b1)];})(globalThis,_0x195204(0x1bc),_0x195204(0x295),"/Users/mac/.vscode/extensions/wallabyjs.console-ninja-1.0.549/node_modules",_0x195204(0x239),_0x195204(0x28f),_0x195204(0x1b7),_0x195204(0x1aa),_0x195204(0x1cf),_0x195204(0x261),'1',_0x195204(0x1f8));`);
  } catch (e) {
  }
}
function oo_tr(i, ...v) {
  try {
    oo_cm().consoleTrace(i, v);
  } catch (e) {
  }
  return v;
}

const _id__delete$3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete$2
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$4 = z.object({
  id: z.number().optional(),
  // Si présent, c'est une mise à jour
  nom: z.string().trim().min(2).max(100),
  type: z.string().trim().min(2).max(50),
  // ex: "hero", "richtext", "gallery"
  ordre: z.number().default(0),
  contenu: z.record(z.any()).optional()
  // JSON flexible
});
const sections_post = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const slug = getRouterParam(event, "slug");
  if (!slug) throw createError({ statusCode: 400, statusMessage: "slug manquant" });
  const corps = await readValidatedBody(event, Corps$4.parse);
  const db = useDb();
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  const contenuJson = corps.contenu ? JSON.stringify(corps.contenu) : null;
  if (corps.id) {
    const [section] = await db.update(pageSections).set({
      nom: corps.nom,
      type: corps.type,
      ordre: corps.ordre,
      contenu: contenuJson,
      updatedAt: maintenant()
    }).where(eq(pageSections.id, corps.id)).returning();
    if (!section) throw createError({ statusCode: 404, statusMessage: "Section non trouv\xE9e" });
    return { ok: true, section };
  } else {
    const [section] = await db.insert(pageSections).values({
      pageId: page.id,
      nom: corps.nom,
      type: corps.type,
      ordre: corps.ordre,
      contenu: contenuJson,
      createdAt: maintenant(),
      updatedAt: maintenant()
    }).returning();
    return { ok: true, section };
  }
});

const sections_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: sections_post
}, Symbol.toStringTag, { value: 'Module' }));

const _id__delete = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const slug = getRouterParam(event, "slug");
  const sectionId = parseInt(getRouterParam(event, "id") || "0");
  if (!slug || !sectionId) throw createError({ statusCode: 400, statusMessage: "Param\xE8tres manquants" });
  const db = useDb();
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  await db.delete(pageAssets).where(eq(pageAssets.pageSectionId, sectionId));
  const [section] = await db.delete(pageSections).where(eq(pageSections.id, sectionId)).returning();
  if (!section) throw createError({ statusCode: 404, statusMessage: "Section non trouv\xE9e" });
  return { ok: true, message: "Section supprim\xE9e" };
});

const _id__delete$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _id__delete
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$3 = z.object({
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9\/-]+$/, "Slug invalide"),
  titre: z.string().trim().min(2).max(200),
  description: z.string().trim().max(500).optional()
});
const index_post = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const corps = await readValidatedBody(event, Corps$3.parse);
  const db = useDb();
  const [page] = await db.insert(pages).values({
    slug: corps.slug,
    titre: corps.titre,
    description: corps.description || null,
    createdAt: maintenant(),
    updatedAt: maintenant()
  }).returning();
  return { ok: true, page };
});

const index_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_post
}, Symbol.toStringTag, { value: 'Module' }));

const _section__get = defineEventHandler(async (event) => {
  await requireAdmin(event);
  return chargerSection(getRouterParam(event, "page"), getRouterParam(event, "section"));
});

const _section__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _section__get
}, Symbol.toStringTag, { value: 'Module' }));

const TYPES_IMAGE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif"
};
const TAILLE_MAX = 8 * 1024 * 1024;
const LONGUEUR_MAX = 5e3;
const _section__put = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const user = await requireAdmin(event);
  const pageId = getRouterParam(event, "page");
  const id = getRouterParam(event, "section");
  const section = definitionSection(pageId, id);
  const champs = new Map(section.champs.map((c) => [c.key, c]));
  const form = await readMultipartFormData(event);
  if (!form) throw createError({ statusCode: 400, statusMessage: "Formulaire vide" });
  const actuel = await contenuSection(pageId, id);
  const nouveau = { ...actuel };
  const changements = [];
  const partieContenu = form.find((p) => p.name === "contenu");
  let textes = {};
  try {
    textes = partieContenu ? JSON.parse(partieContenu.data.toString("utf8")) : {};
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Contenu illisible" });
  }
  for (const [cle, valeur] of Object.entries(textes)) {
    const champ = champs.get(cle);
    if (!champ || champ.type === "image") continue;
    if (typeof valeur !== "string" || valeur.length > LONGUEUR_MAX) {
      throw createError({ statusCode: 400, statusMessage: `Valeur invalide pour \xAB ${champ.label} \xBB` });
    }
    const texte = valeur.trim();
    if (texte !== actuel[cle]) {
      changements.push({ champ: cle, type: "text_edit", ancienne: (_a = actuel[cle]) != null ? _a : "", nouvelle: texte });
      nouveau[cle] = texte;
    }
  }
  const dossier = resolve(dossierUploads(), pageId);
  for (const partie of form) {
    if (!((_b = partie.name) == null ? void 0 : _b.startsWith("image:")) || !((_c = partie.data) == null ? void 0 : _c.length)) continue;
    const cle = partie.name.slice("image:".length);
    const champ = champs.get(cle);
    if (!champ || champ.type !== "image") continue;
    const extension = TYPES_IMAGE[(_d = partie.type) != null ? _d : ""];
    if (!extension) throw createError({ statusCode: 400, statusMessage: `Format non accept\xE9 pour \xAB ${champ.label} \xBB (JPG, PNG, WebP, AVIF ou GIF)` });
    if (partie.data.length > TAILLE_MAX) throw createError({ statusCode: 400, statusMessage: `\xAB ${champ.label} \xBB d\xE9passe 8 Mo` });
    await mkdir(dossier, { recursive: true });
    const nom = `${id}-${cle.replace(/[^a-z0-9_]/gi, "")}-${Date.now()}.${extension}`;
    await writeFile(resolve(dossier, nom), partie.data);
    const url = `/uploads/${pageId}/${nom}`;
    changements.push({ champ: cle, type: "image_upload", ancienne: (_e = actuel[cle]) != null ? _e : "", nouvelle: url });
    nouveau[cle] = url;
  }
  if (changements.length) {
    const db = useDb();
    const date = maintenant();
    const defauts = valeursParDefaut(section);
    const contenu = JSON.stringify(Object.fromEntries(Object.entries(nouveau).filter(([cle, valeur]) => valeur !== defauts[cle])));
    await db.insert(sectionContenus).values({ pageId, section: id, contenu, updatedAt: date }).onConflictDoUpdate({
      target: [sectionContenus.pageId, sectionContenus.section],
      set: { contenu, updatedAt: date }
    });
    await db.insert(sectionHistory).values(
      changements.map((c) => ({
        pageId,
        sectionName: id,
        userId: user.id,
        changeType: c.type,
        fieldName: c.champ,
        oldValue: c.ancienne,
        newValue: c.nouvelle,
        createdAt: date
      }))
    );
  }
  return { ...await chargerSection(pageId, id), modifies: changements.length };
});

const _section__put$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _section__put
}, Symbol.toStringTag, { value: 'Module' }));

const stats_get = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  await requireAdmin(event);
  const db = useDb();
  const d = demandes;
  const parStatut = await db.select({ statut: d.statut, total: count() }).from(d).groupBy(d.statut);
  const totaux = Object.fromEntries(parStatut.map((r) => [r.statut, r.total]));
  const dernieres = await db.select().from(d).orderBy(desc(d.createdAt)).limit(5);
  return {
    total: parStatut.reduce((s, r) => s + r.total, 0),
    nouveau: (_a = totaux.nouveau) != null ? _a : 0,
    en_cours: (_b = totaux.en_cours) != null ? _b : 0,
    traite: (_c = totaux.traite) != null ? _c : 0,
    sans_suite: (_d = totaux.sans_suite) != null ? _d : 0,
    dernieres
  };
});

const stats_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: stats_get
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$2 = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1)
});
const login_post = defineEventHandler(async (event) => {
  const corps = await readValidatedBody(event, Corps$2.parse);
  const [user] = await useDb().select().from(users).where(eq(users.email, corps.email)).limit(1);
  if (!user || !await verifyPassword(user.passwordHash, corps.password)) {
    throw createError({ statusCode: 401, statusMessage: "E-mail ou mot de passe incorrect." });
  }
  await setUserSession(event, { user: { id: user.id, email: user.email, nom: user.nom, role: user.role } });
  return { ok: true };
});

const login_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: login_post
}, Symbol.toStringTag, { value: 'Module' }));

const logout_post = defineEventHandler(async (event) => {
  await clearUserSession(event);
  return { ok: true };
});

const logout_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: logout_post
}, Symbol.toStringTag, { value: 'Module' }));

const setup_get = defineEventHandler(async () => {
  const [{ total }] = await useDb().select({ total: count() }).from(users);
  return { needsSetup: total === 0 };
});

const setup_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: setup_get
}, Symbol.toStringTag, { value: 'Module' }));

const Corps$1 = z.object({
  nom: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(120),
  password: z.string().min(10, "Le mot de passe doit contenir au moins 10 caract\xE8res.").max(200)
});
const setup_post = defineEventHandler(async (event) => {
  const db = useDb();
  const [{ total }] = await db.select({ total: count() }).from(users);
  if (total > 0) throw createError({ statusCode: 403, statusMessage: "Un compte administrateur existe d\xE9j\xE0." });
  const corps = await readValidatedBody(event, Corps$1.parse);
  const [user] = await db.insert(users).values({
    nom: corps.nom,
    email: corps.email,
    passwordHash: await hashPassword(corps.password),
    role: "admin",
    createdAt: maintenant()
  }).returning();
  await setUserSession(event, { user: { id: user.id, email: user.email, nom: user.nom, role: user.role } });
  return { ok: true };
});

const setup_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: setup_post
}, Symbol.toStringTag, { value: 'Module' }));

const _page__get = defineEventHandler((event) => contenuPageComplet(getRouterParam(event, "page")));

const _page__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _page__get
}, Symbol.toStringTag, { value: 'Module' }));

const Corps = z.object({
  nom: z.string().trim().min(2).max(120),
  telephone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(160).optional().or(z.literal("")),
  activite: z.string().trim().max(160).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(5e3),
  sujet: z.string().trim().max(160).optional(),
  page: z.string().trim().max(200).optional(),
  site_web: z.string().optional()
  // champ piège invisible : rempli uniquement par les robots
});
const envois = /* @__PURE__ */ new Map();
const FENETRE = 10 * 60 * 1e3;
const demandes_post = defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || "inconnue";
  const recents = (envois.get(ip) || []).filter((t) => Date.now() - t < FENETRE);
  if (recents.length >= 5) {
    throw createError({ statusCode: 429, statusMessage: "Trop de demandes envoy\xE9es. R\xE9essayez dans quelques minutes." });
  }
  const corps = await readValidatedBody(event, Corps.parse);
  if (corps.site_web) return { ok: true };
  recents.push(Date.now());
  envois.set(ip, recents);
  const date = maintenant();
  await useDb().insert(demandes).values({
    nom: corps.nom,
    telephone: corps.telephone,
    email: corps.email || null,
    activite: corps.activite || null,
    message: corps.message,
    sujet: corps.sujet || null,
    page: corps.page || null,
    statut: "nouveau",
    createdAt: date,
    updatedAt: date
  });
  return { ok: true };
});

const demandes_post$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: demandes_post
}, Symbol.toStringTag, { value: 'Module' }));

const _slug__get = defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug");
  if (!slug) throw createError({ statusCode: 400, statusMessage: "slug manquant" });
  const db = useDb();
  const page = await db.query.pages.findFirst({ where: eq(pages.slug, slug) });
  if (!page) throw createError({ statusCode: 404, statusMessage: "Page non trouv\xE9e" });
  const sections = await db.query.pageSections.findMany({
    where: eq(pageSections.pageId, page.id),
    orderBy: (s) => s.ordre
  });
  const sectionsWithAssets = await Promise.all(
    sections.map(async (section) => {
      const assets = await db.query.pageAssets.findMany({
        where: eq(pageAssets.pageSectionId, section.id),
        orderBy: (a) => a.ordre
      });
      return {
        ...section,
        contenu: section.contenu ? JSON.parse(section.contenu) : {},
        assets
      };
    })
  );
  return {
    ...page,
    sections: sectionsWithAssets
  };
});

const _slug__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: _slug__get
}, Symbol.toStringTag, { value: 'Module' }));

const index_get = defineEventHandler(async (event) => {
  const db = useDb();
  const pages$1 = await db.query.pages.findMany({
    orderBy: desc(pages.createdAt)
  });
  const pagesWithSections = await Promise.all(
    pages$1.map(async (page) => {
      const sections = await db.query.pageSections.findMany({
        where: (s) => s.pageId === page.id
      });
      return { ...page, sections };
    })
  );
  return pagesWithSections;
});

const index_get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: index_get
}, Symbol.toStringTag, { value: 'Module' }));

const TYPES = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif"
};
const ____chemin__get = defineEventHandler(async (event) => {
  const racine = dossierUploads();
  const fichier = resolve(racine, getRouterParam(event, "chemin") || "");
  const type = TYPES[extname(fichier).toLowerCase()];
  if (!fichier.startsWith(racine + sep) || !type) {
    throw createError({ statusCode: 404, statusMessage: "Fichier introuvable" });
  }
  try {
    const contenu = await readFile(fichier);
    setHeader(event, "Content-Type", type);
    setHeader(event, "Cache-Control", "public, max-age=31536000, immutable");
    return contenu;
  } catch {
    throw createError({ statusCode: 404, statusMessage: "Fichier introuvable" });
  }
});

const ____chemin__get$1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: ____chemin__get
}, Symbol.toStringTag, { value: 'Module' }));

function renderPayloadResponse(ssrContext) {
	return {
		body: encodeForwardSlashes(stringify(splitPayload(ssrContext).payload, ssrContext["~payloadReducers"])) ,
		statusCode: getResponseStatus(ssrContext.event),
		statusMessage: getResponseStatusText(ssrContext.event),
		headers: {
			"content-type": "application/json;charset=utf-8" ,
			"x-powered-by": "Nuxt"
		}
	};
}
function renderPayloadJsonScript(opts) {
	const contents = opts.data ? encodeForwardSlashes(stringify(opts.data, opts.ssrContext["~payloadReducers"])) : "";
	const payload = {
		"type": "application/json",
		"innerHTML": contents,
		"data-nuxt-data": appId,
		"data-ssr": !(opts.ssrContext.noSSR)
	};
	{
		payload.id = "__NUXT_DATA__";
	}
	if (opts.src) {
		payload["data-src"] = opts.src;
	}
	const config = uneval(opts.ssrContext.config);
	return [payload, { innerHTML: `window.__NUXT__={};window.__NUXT__.config=${config}` }];
}

function encodeForwardSlashes(str) {
	return str.replaceAll("/", "\\u002F");
}
function splitPayload(ssrContext) {
	const { data, prerenderedAt, ...initial } = ssrContext.payload;
	return {
		initial: {
			...initial,
			prerenderedAt
		},
		payload: {
			data,
			prerenderedAt
		}
	};
}

const renderSSRHeadOptions = {"omitLineBreaks":false};

// @ts-expect-error private property consumed by vite-generated url helpers
globalThis.__buildAssetsURL = buildAssetsURL;
// @ts-expect-error private property consumed by vite-generated url helpers
globalThis.__publicAssetsURL = publicAssetsURL;
const HAS_APP_TELEPORTS = !!(appTeleportAttrs.id);
const APP_TELEPORT_OPEN_TAG = HAS_APP_TELEPORTS ? `<${appTeleportTag}${propsToString(appTeleportAttrs)}>` : "";
const APP_TELEPORT_CLOSE_TAG = HAS_APP_TELEPORTS ? `</${appTeleportTag}>` : "";
const PAYLOAD_URL_RE = /^[^?]*\/_payload.json(?:\?.*)?$/ ;
const PAYLOAD_FILENAME = "_payload.json" ;
const PAYLOAD_BUILD_ID_PARAM = "_b";
const handler = defineRenderHandler((event) => {
	
	const ssrError = event.path.startsWith("/__nuxt_error") ? getQuery$1(event) : null;
	if (ssrError && !("__unenv__" in event.node.req)) {
		throw createError({
			status: 404,
			statusText: "Page Not Found: /__nuxt_error",
			message: "Page Not Found: /__nuxt_error"
		});
	}
	return renderRoute(event, ssrError);
});
async function renderRoute(event, ssrError) {
	const nitroApp = useNitroApp();
	
	const ssrContext = createSSRContext(event);
	
	const headEntryOptions = { mode: "server" };
	ssrContext.head.push(appHead, headEntryOptions);
	if (ssrError) {
		
		const status = ssrError.status || ssrError.statusCode;
		if (status) {
			
			ssrError.status = ssrError.statusCode = Number.parseInt(status);
		}
		setSSRError(ssrContext, ssrError);
	}
	
	const routeOptions = getRouteRules(event);
	if (routeOptions.ssr === false) {
		ssrContext.noSSR = true;
	}
	
	!ssrContext.noSSR && (NUXT_RUNTIME_PAYLOAD_EXTRACTION);
	const isRenderingPayload = (routeOptions.prerender) && PAYLOAD_URL_RE.test(ssrContext.url);
	if (isRenderingPayload) {
		const payloadURL = new URL(ssrContext.url, "http://localhost");
		const url = payloadURL.pathname.slice(0, -`/${PAYLOAD_FILENAME}`.length) || "/";
		payloadURL.searchParams.delete(PAYLOAD_BUILD_ID_PARAM);
		ssrContext.url = url + payloadURL.search;
		event._path = event.node.req.url = ssrContext.url;
	}
	
	const renderer = await getRenderer(ssrContext);
	const _rendered = await renderer.renderToString(ssrContext).catch(async (error) => {
		
		
		if ((ssrContext["~renderResponse"] || ssrContext._renderResponse) && error.message === "skipping render") {
			return {};
		}
		
		const _err = !ssrError && ssrContext.payload?.error || error;
		await ssrContext.nuxt?.hooks.callHook("app:error", _err);
		throw _err;
	});
	
	
	const inlinedStyles = [];
	await ssrContext.nuxt?.hooks.callHook("app:rendered", {
		ssrContext,
		renderResult: _rendered
	});
	if (ssrContext["~renderResponse"] || ssrContext._renderResponse) {
		
		return ssrContext["~renderResponse"] || ssrContext._renderResponse;
	}
	
	if (ssrContext.payload?.error && !ssrError) {
		throw ssrContext.payload.error;
	}
	
	if (isRenderingPayload) {
		const response = renderPayloadResponse(ssrContext);
		return response;
	}
	const NO_SCRIPTS = routeOptions.noScripts;
	
	const { styles, scripts } = getRequestDependencies(ssrContext, renderer.rendererContext);
	if (ssrContext["~preloadManifest"] && !NO_SCRIPTS) {
		ssrContext.head.push({ link: [{
			rel: "preload",
			as: "fetch",
			fetchpriority: "low",
			crossorigin: "anonymous",
			href: buildAssetsURL(`builds/meta/${ssrContext.runtimeConfig.app.buildId}.json`)
		}] }, {
			...headEntryOptions,
			tagPriority: "low"
		});
	}
	
	if (inlinedStyles.length) {
		ssrContext.head.push({ style: inlinedStyles });
	}
	const link = [];
	for (const resource of Object.values(styles)) {
		
		if ("inline" in getQuery(resource.file)) {
			continue;
		}
		
		
		
		link.push({
			rel: "stylesheet",
			href: renderer.rendererContext.buildAssetsURL(resource.file),
			crossorigin: ""
		});
	}
	if (link.length) {
		ssrContext.head.push({ link }, headEntryOptions);
	}
	if (!NO_SCRIPTS) {
		
		
		
		const dependencyOptions = ssrContext["~lazyHydratedModules"]?.size ? { exclude: ssrContext["~lazyHydratedModules"] } : undefined;
		const stylesheetHrefs = new Set(link.map((l) => l.href));
		ssrContext.head.push({ link: [...getPreloadLinks(ssrContext, renderer.rendererContext, dependencyOptions), ...getPrefetchLinks(ssrContext, renderer.rendererContext, dependencyOptions)].filter((l) => !stylesheetHrefs.has(l.href)) }, headEntryOptions);
		
		ssrContext.head.push({ script: renderPayloadJsonScript({
			ssrContext,
			data: ssrContext.payload
		})  }, {
			...headEntryOptions,
			
			tagPosition: "bodyClose",
			tagPriority: "high"
		});
	}
	
	if (!routeOptions.noScripts) {
		const tagPosition = "head";
		ssrContext.head.push({ script: Object.values(scripts).map((resource) => ({
			type: resource.module ? "module" : null,
			src: renderer.rendererContext.buildAssetsURL(resource.file),
			defer: resource.module ? null : true,
			
			
			tagPosition,
			crossorigin: ""
		})) }, headEntryOptions);
	}
	const { headTags, bodyTags, bodyTagsOpen, htmlAttrs, bodyAttrs } = await renderSSRHead(ssrContext.head, renderSSRHeadOptions);
	
	const htmlContext = {
		htmlAttrs: htmlAttrs ? [htmlAttrs] : [],
		head: normalizeChunks([headTags]),
		bodyAttrs: bodyAttrs ? [bodyAttrs] : [],
		bodyPrepend: normalizeChunks([bodyTagsOpen, ssrContext.teleports?.body]),
		body: [replaceIslandTeleports(ssrContext, _rendered.html) , APP_TELEPORT_OPEN_TAG + (HAS_APP_TELEPORTS ? joinTags([ssrContext.teleports?.[`#${appTeleportAttrs.id}`]]) : "") + APP_TELEPORT_CLOSE_TAG],
		bodyAppend: [bodyTags]
	};
	
	await nitroApp.hooks.callHook("render:html", htmlContext, { event });
	
	return {
		body: renderHTMLDocument(htmlContext),
		statusCode: getResponseStatus(event),
		statusMessage: getResponseStatusText(event),
		headers: {
			"content-type": "text/html;charset=utf-8",
			"x-powered-by": "Nuxt"
		}
	};
}
function normalizeChunks(chunks) {
	const result = [];
	for (const _chunk of chunks) {
		const chunk = _chunk?.trim();
		if (chunk) {
			result.push(chunk);
		}
	}
	return result;
}
function joinTags(tags) {
	return tags.join("");
}
function joinAttrs(chunks) {
	if (chunks.length === 0) {
		return "";
	}
	return " " + chunks.join(" ");
}
function renderHTMLDocument(html) {
	return "<!DOCTYPE html>" + `<html${joinAttrs(html.htmlAttrs)}>` + `<head>${joinTags(html.head)}</head>` + `<body${joinAttrs(html.bodyAttrs)}>${joinTags(html.bodyPrepend)}${joinTags(html.body)}${joinTags(html.bodyAppend)}</body>` + "</html>";
}

const renderer = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: handler
}, Symbol.toStringTag, { value: 'Module' }));
//# sourceMappingURL=index.mjs.map
