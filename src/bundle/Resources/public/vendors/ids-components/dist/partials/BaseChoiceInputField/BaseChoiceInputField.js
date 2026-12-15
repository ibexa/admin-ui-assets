"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BaseChoiceInputField = void 0;
var _react = _interopRequireDefault(require("react"));
var _ChoiceInputLabel = require("../../components/ChoiceInputLabel");
var _idsCore = require("@ids-core");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var BaseChoiceInputField = exports.BaseChoiceInputField = function BaseChoiceInputField(_ref) {
  var children = _ref.children,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$error = _ref.error,
    error = _ref$error === void 0 ? false : _ref$error,
    id = _ref.id,
    _ref$inputWrapperClas = _ref.inputWrapperClassName,
    inputWrapperClassName = _ref$inputWrapperClas === void 0 ? '' : _ref$inputWrapperClas,
    _ref$labelClassName = _ref.labelClassName,
    labelClassName = _ref$labelClassName === void 0 ? '' : _ref$labelClassName,
    renderInput = _ref.renderInput;
  var componentClassName = (0, _idsCore.createCssClassNames)(_defineProperty({
    'ids-choice-input-field': true,
    'ids-choice-input-field--disabled': disabled,
    'ids-choice-input-field--error': error
  }, className, true));
  var componentInputWrapperClassName = (0, _idsCore.createCssClassNames)(_defineProperty({
    'ids-choice-input-field__input-wrapper': true
  }, inputWrapperClassName, true));
  var componentLabelClassName = (0, _idsCore.createCssClassNames)(_defineProperty({
    'ids-choice-input-field__label': true
  }, labelClassName, true));
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: componentClassName
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: componentInputWrapperClassName
  }, renderInput()), /*#__PURE__*/_react["default"].createElement(_ChoiceInputLabel.ChoiceInputLabel, {
    className: componentLabelClassName,
    htmlFor: id
  }, children));
};