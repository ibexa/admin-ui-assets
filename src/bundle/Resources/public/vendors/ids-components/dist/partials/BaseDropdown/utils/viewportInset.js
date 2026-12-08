"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getViewportInsetTop = void 0;
var getViewportInsetTop = exports.getViewportInsetTop = function getViewportInsetTop(element) {
  var insetTop = parseFloat(window.getComputedStyle(element).getPropertyValue('--ids-dropdown-viewport-inset-top'));
  return Number.isNaN(insetTop) ? 0 : insetTop;
};