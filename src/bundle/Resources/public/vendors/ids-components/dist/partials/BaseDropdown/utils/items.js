"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.isDropdownItemGroup = exports.flattenDropdownItems = exports.filterDropdownEntries = void 0;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var isDropdownItemGroup = exports.isDropdownItemGroup = function isDropdownItemGroup(entry) {
  return 'items' in entry && Array.isArray(entry.items);
};
var _flattenDropdownItems = exports.flattenDropdownItems = function flattenDropdownItems(entries) {
  return entries.flatMap(function (entry) {
    return isDropdownItemGroup(entry) ? _flattenDropdownItems(entry.items) : [entry];
  });
};
var _filterDropdownEntries = exports.filterDropdownEntries = function filterDropdownEntries(entries, searchTerm, filterFunction) {
  if (!searchTerm) {
    return entries;
  }
  return entries.reduce(function (filteredEntries, entry) {
    if (isDropdownItemGroup(entry)) {
      var matchingEntries = _filterDropdownEntries(entry.items, searchTerm, filterFunction);
      if (matchingEntries.length > 0) {
        filteredEntries.push(_objectSpread(_objectSpread({}, entry), {}, {
          items: matchingEntries
        }));
      }
      return filteredEntries;
    }
    if (filterFunction(entry, searchTerm)) {
      filteredEntries.push(entry);
    }
    return filteredEntries;
  }, []);
};