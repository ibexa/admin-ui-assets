"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Alert = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Button = require("../Button");
var _Icon = require("../Icon");
var _Translator = require("../../context/Translator");
var _cssClassNames = require("@ids-core/helpers/cssClassNames");
var _Alert = require("./Alert.types");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, "default": e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var ICONS_TYPE_MAP = _defineProperty(_defineProperty(_defineProperty(_defineProperty({}, _Alert.AlertType.Error, 'alert-error'), _Alert.AlertType.Info, 'info-rounded'), _Alert.AlertType.Success, 'check-circle'), _Alert.AlertType.Warning, 'alert-warning');
var ROLES_TYPE_MAP = _defineProperty(_defineProperty(_defineProperty(_defineProperty({}, _Alert.AlertType.Error, _Alert.AlertRole.Alert), _Alert.AlertType.Info, _Alert.AlertRole.Status), _Alert.AlertType.Success, _Alert.AlertRole.Status), _Alert.AlertType.Warning, _Alert.AlertRole.Alert);
var Alert = exports.Alert = function Alert(_ref) {
  var _ref$actions = _ref.actions,
    actions = _ref$actions === void 0 ? null : _ref$actions,
    _ref$children = _ref.children,
    children = _ref$children === void 0 ? null : _ref$children,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$icon = _ref.icon,
    icon = _ref$icon === void 0 ? '' : _ref$icon,
    _ref$iconPath = _ref.iconPath,
    iconPath = _ref$iconPath === void 0 ? '' : _ref$iconPath,
    _ref$isDismissible = _ref.isDismissible,
    isDismissible = _ref$isDismissible === void 0 ? false : _ref$isDismissible,
    onDismiss = _ref.onDismiss,
    role = _ref.role,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? '' : _ref$title,
    type = _ref.type,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? _Alert.AlertVariant.Floating : _ref$variant;
  var Translator = (0, _react.useContext)(_Translator.TranslatorContext);
  var closeLabel = Translator.trans(/*@Desc("Close")*/'ibexa.alert.close-btn.label');
  var componentClassName = (0, _cssClassNames.createCssClassNames)(_defineProperty(_defineProperty(_defineProperty({
    'ids-alert': true
  }, "ids-alert--".concat(type), true), "ids-alert--".concat(variant), true), className, !!className));
  var iconName = icon || ICONS_TYPE_MAP[type];
  var iconProps = iconPath ? {
    path: iconPath
  } : {
    name: iconName
  };
  var handleDismissClick = function handleDismissClick(event) {
    onDismiss === null || onDismiss === void 0 || onDismiss(event);
  };
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: componentClassName,
    role: role !== null && role !== void 0 ? role : ROLES_TYPE_MAP[type]
  }, /*#__PURE__*/_react["default"].createElement(_Icon.Icon, _extends({
    className: "ids-alert__icon",
    size: _Icon.IconSize.Small
  }, iconProps)), /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-alert__content"
  }, title && /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-alert__title"
  }, title), children && /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-alert__description"
  }, children), actions && /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-alert__actions"
  }, actions)), isDismissible && /*#__PURE__*/_react["default"].createElement(_Button.Button, {
    "aria-label": closeLabel,
    className: "ids-alert__close-btn",
    icon: "discard",
    onClick: handleDismissClick,
    size: _Button.ButtonSize.Small,
    type: _Button.ButtonType.TertiaryAlt
  }));
};