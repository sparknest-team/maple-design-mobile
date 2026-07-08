"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  MapleImportResolver: () => MapleImportResolver,
  getResolved: () => getResolved
});
module.exports = __toCommonJS(src_exports);
var import_maple_shared = require("@maple-design/shared-vue");
var varFunctions = [
  "ImagePreview",
  "Snackbar",
  "Picker",
  "ActionSheet",
  "Dialog",
  "Locale",
  "StyleProvider",
  "LoadingBar"
];
var varDirectives = ["Ripple", "Lazy", "Hover"];
function getResolved(name, options) {
  const { importStyle = true, autoImport = false } = options;
  const sideEffects = [];
  if (importStyle) {
    sideEffects.push(`@maple-design/ui-vue/es/${(0, import_maple_shared.kebabCase)(name)}/style/index.mjs`);
  }
  return {
    from: "@maple-design/ui-vue",
    name: autoImport ? name : `_${name}Component`,
    sideEffects
  };
}
function MapleImportResolver(options = {}) {
  return [
    {
      type: "component",
      resolve: (name) => {
        const { autoImport = false } = options;
        if (autoImport && varFunctions.includes(name)) {
          return getResolved(name, options);
        }
        if (name.startsWith("Mp")) {
          return getResolved(name.slice(2), options);
        }
      }
    },
    {
      type: "directive",
      resolve: (name) => {
        const { directives = true } = options;
        if (!directives) {
          return;
        }
        if (!varDirectives.includes(name)) {
          return;
        }
        return getResolved(name, options);
      }
    }
  ];
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MapleImportResolver,
  getResolved
});
