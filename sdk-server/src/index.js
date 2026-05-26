const axios = require("axios");

const VALID_LEVELS = ["INFO", "WARN", "ERROR"];
const DEFAULT_BASE_URL = "http://localhost:5000";

let _config = {
  apiKey: null,
  appName: null,
  baseUrl: DEFAULT_BASE_URL,
  initialized: false,
};



const assertInitialized = () => {
  if (!_config.initialized) {
    throw new Error(
      "[logflow] SDK not initialized. Call logflow.init(apiKey, appName) first.",
    );
  }
};

const normalizeUrl = (url) => url.replace(/\/+$/, "");


const init = (apiKey, appName, options = {}) => {
  if (!apiKey || typeof apiKey !== "string" || !apiKey.trim()) {
    throw new Error("[logflow] init() requires a valid API key.");
  }
  if (!appName || typeof appName !== "string" || !appName.trim()) {
    throw new Error("[logflow] init() requires a valid application name.");
  }

  _config = {
    apiKey: apiKey.trim(),
    appName: appName.trim(),
    baseUrl: normalizeUrl(options.baseUrl || DEFAULT_BASE_URL),
    initialized: true,
  };
};


const log = async (message, level, options = {}) => {
  assertInitialized();

  if (!message || typeof message !== "string" || !message.trim()) {
    throw new Error("[logflow] log() requires a non-empty message string.");
  }

  const normalizedLevel =
    typeof level === "string" ? level.toUpperCase() : level;
  if (!VALID_LEVELS.includes(normalizedLevel)) {
    throw new Error(
      `[logflow] Invalid level '${level}'. Must be one of: ${VALID_LEVELS.join(", ")}.`,
    );
  }

  const url = `${_config.baseUrl}/api/applications/${_config.appName}/logs`;

  try {
    const response = await axios.post(
      url,
      { message: message.trim(), level: normalizedLevel },
      {
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": _config.apiKey,
        },
        timeout: 5000,
      },
    );
    return response.data;
  } catch (error) {
    const reason =
      error.response?.data?.message || error.message || "Unknown error";
    const warning = `[logflow] Failed to send log: ${reason}`;

    if (options.throwOnError) {
      throw new Error(warning);
    }

  
    console.warn(warning);
    return null;
  }
};


const info = (message, options) => log(message, "INFO", options);
const warn = (message, options) => log(message, "WARN", options);
const error = (message, options) => log(message, "ERROR", options);

module.exports = { init, log, info, warn, error };
