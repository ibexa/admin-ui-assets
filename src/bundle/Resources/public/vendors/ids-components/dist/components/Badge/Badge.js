"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Badge = void 0;
var _react = _interopRequireDefault(require("react"));
var _idsCore = require("@ids-core");
var _Badge = require("./Badge.types");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var MAX_BADGE_VALUE = 99;
var THRESHOLD = _defineProperty(_defineProperty({}, _Badge.BadgeSize.Medium, 100), _Badge.BadgeSize.Small, 10);
var STRING_THRESHOLD = _defineProperty(_defineProperty({}, _Badge.BadgeSize.Medium, 3), _Badge.BadgeSize.Small, 2);
var Badge = exports.Badge = function Badge(_ref) {
  var _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$maxValue = _ref.maxValue,
    maxValue = _ref$maxValue === void 0 ? MAX_BADGE_VALUE : _ref$maxValue,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? _Badge.BadgeSize.Medium : _ref$size,
    value = _ref.value,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? _Badge.BadgeVariant.String : _ref$variant;
  var isStretched = variant === _Badge.BadgeVariant.Number ? parseInt(value, 10) >= THRESHOLD[size] : value.length >= STRING_THRESHOLD[size];
  var componentClassName = (0, _idsCore.createCssClassNames)(_defineProperty(_defineProperty(_defineProperty({
    'ids-badge': true
  }, "ids-badge--".concat(size), true), 'ids-badge--stretched', isStretched), className, !!className));
  var formatBadgeValue = function formatBadgeValue(badgeValue) {
    if (variant === _Badge.BadgeVariant.String) {
      return badgeValue;
    }
    var numericValue = parseInt(badgeValue, 10);
    return numericValue > maxValue ? "".concat(maxValue, "+") : numericValue.toString();
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: componentClassName
  }, formatBadgeValue(value));
};