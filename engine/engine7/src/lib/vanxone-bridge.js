// Compatibility bridge: fitur port × - vanXone </> wajib berjalan di atas core × - vanXone </>.
import { getDatabase } from "./vanxone-database.js";
import { f as httpRequest } from "./vanxone-http.js";
import { fetchJson, randomInt, md5 } from "./vanxone-utils.js";
import { sendText } from "./vanxone-message.js";
import { vanxoneApiManager } from "./vanxone-apimanager.js";
import config from "../../config.js";

export { getDatabase, httpRequest, fetchJson, randomInt, md5, sendText, vanxoneApiManager, config };

export async function riooJson(url, options = {}) {
  const { method = "GET", headers = {}, body = null, timeout } = options;
  if (timeout) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, {
        method,
        headers,
        body,
        signal: controller.signal,
      });
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }
  return fetchJson(url, options.fetchOptions || {});
}
