"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.InputTextInputStateful = exports.InputTextInput = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Icon = require("../../Icon");
var _BaseInput = require("../../../partials/BaseInput");
var _ClearBtn = require("../../../ui/ClearBtn");
var _Translator = require("../../../context/Translator");
var _idsCore = require("@ids-core");
var _withStateValue = require("../../../hoc/withStateValue");
var _InputTextInput = require("./InputTextInput.types");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, "default": e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
var InputTextInput = exports.InputTextInput = function InputTextInput(_ref) {
  var name = _ref.name,
    _ref$onBlur = _ref.onBlur,
    onBlur = _ref$onBlur === void 0 ? function () {
      return undefined;
    } : _ref$onBlur,
    _ref$onChange = _ref.onChange,
    onChange = _ref$onChange === void 0 ? function () {
      return undefined;
    } : _ref$onChange,
    _ref$onFocus = _ref.onFocus,
    onFocus = _ref$onFocus === void 0 ? function () {
      return undefined;
    } : _ref$onFocus,
    _ref$onInput = _ref.onInput,
    onInput = _ref$onInput === void 0 ? function () {
      return undefined;
    } : _ref$onInput,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$error = _ref.error,
    error = _ref$error === void 0 ? false : _ref$error,
    _ref$extraAria = _ref.extraAria,
    extraAria = _ref$extraAria === void 0 ? {} : _ref$extraAria,
    _ref$extraInputAttrs = _ref.extraInputAttrs,
    extraInputAttrs = _ref$extraInputAttrs === void 0 ? {} : _ref$extraInputAttrs,
    _ref$hasSearchAction = _ref.hasSearchAction,
    hasSearchAction = _ref$hasSearchAction === void 0 ? false : _ref$hasSearchAction,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    id = _ref.id,
    _ref$placeholder = _ref.placeholder,
    placeholder = _ref$placeholder === void 0 ? '' : _ref$placeholder,
    _ref$processActions = _ref.processActions,
    processActions = _ref$processActions === void 0 ? function (actions) {
      return actions;
    } : _ref$processActions,
    _ref$readOnly = _ref.readOnly,
    readOnly = _ref$readOnly === void 0 ? false : _ref$readOnly,
    _ref$ref = _ref.ref,
    ref = _ref$ref === void 0 ? null : _ref$ref,
    _ref$required = _ref.required,
    required = _ref$required === void 0 ? false : _ref$required,
    _ref$searchButtonType = _ref.searchButtonType,
    searchButtonType = _ref$searchButtonType === void 0 ? 'submit' : _ref$searchButtonType,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? _InputTextInput.InputTextInputSize.Medium : _ref$size,
    _ref$title = _ref.title,
    title = _ref$title === void 0 ? '' : _ref$title,
    _ref$type = _ref.type,
    type = _ref$type === void 0 ? 'text' : _ref$type,
    _ref$value = _ref.value,
    value = _ref$value === void 0 ? '' : _ref$value;
  var Translator = (0, _react.useContext)(_Translator.TranslatorContext);
  var actionsRef = (0, _react.useRef)(null);
  var _useState = (0, _react.useState)(0),
    _useState2 = _slicedToArray(_useState, 2),
    sourcePadding = _useState2[0],
    setSourcePadding = _useState2[1];
  var _useState3 = (0, _react.useState)(type),
    _useState4 = _slicedToArray(_useState3, 2),
    resolvedType = _useState4[0],
    setResolvedType = _useState4[1];
  var inputTextClassName = (0, _idsCore.createCssClassNames)(_defineProperty({
    'ids-input-text': true
  }, className, true));
  var showPasswordToggle = type === 'password' && !hasSearchAction;
  var showSearchAction = hasSearchAction && type !== 'password';
  var searchMsg = Translator.trans(/*@Desc("Search")*/'ids.search-button.label');
  var passwordVisibilityMsg = Translator.trans(/*@Desc("Toggle password visibility")*/'ids.show-password.label');
  var componentOnBlur = function componentOnBlur(event) {
    onBlur(event);
  };
  var componentOnChange = function componentOnChange(event) {
    onChange(event.target.value, event);
  };
  var componentOnFocus = function componentOnFocus(event) {
    onFocus(event);
  };
  var componentOnInput = function componentOnInput(event) {
    onInput(event);
  };
  var handleClear = function handleClear() {
    onChange('');
  };
  var handlePasswordToggle = function handlePasswordToggle() {
    setResolvedType(function (currentType) {
      return currentType === 'password' ? 'text' : 'password';
    });
  };
  var renderPasswordToggle = function renderPasswordToggle(isPasswordVisible) {
    return /*#__PURE__*/_react["default"].createElement("button", {
      "aria-label": passwordVisibilityMsg,
      className: "ids-btn ids-btn--tertiary-alt ids-btn--small ids-btn--icon-only ids-input-text__password-toggler",
      disabled: disabled,
      onClick: handlePasswordToggle,
      title: passwordVisibilityMsg,
      type: "button"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "ids-btn__icon"
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: (0, _idsCore.createCssClassNames)({
        'ids-input-text__password-icon': true,
        'ids-input-text__password-icon--show': true
      }),
      hidden: isPasswordVisible
    }, /*#__PURE__*/_react["default"].createElement(_Icon.Icon, {
      name: "visibility",
      size: _Icon.IconSize.TinySmall
    })), /*#__PURE__*/_react["default"].createElement("span", {
      className: (0, _idsCore.createCssClassNames)({
        'ids-input-text__password-icon': true,
        'ids-input-text__password-icon--hide': true
      }),
      hidden: !isPasswordVisible
    }, /*#__PURE__*/_react["default"].createElement(_Icon.Icon, {
      name: "visibility-hidden",
      size: _Icon.IconSize.TinySmall
    }))));
  };
  var renderSearchAction = function renderSearchAction() {
    return /*#__PURE__*/_react["default"].createElement("button", {
      "aria-label": searchMsg,
      className: "ids-btn ids-btn--tertiary-alt ids-btn--small ids-btn--icon-only ids-input-text__search-btn",
      disabled: disabled,
      title: searchMsg,
      type: searchButtonType
    }, /*#__PURE__*/_react["default"].createElement("span", {
      className: "ids-btn__icon"
    }, /*#__PURE__*/_react["default"].createElement(_Icon.Icon, {
      name: "search",
      size: _Icon.IconSize.TinySmall
    })));
  };
  var actions = function () {
    var baseActions = [];
    if (value) {
      baseActions.push({
        component: /*#__PURE__*/_react["default"].createElement(_ClearBtn.ClearBtn, {
          disabled: disabled,
          onClick: handleClear
        }),
        id: 'clear'
      });
    }
    if (showPasswordToggle) {
      var isPasswordVisible = resolvedType !== 'password';
      baseActions.push({
        component: renderPasswordToggle(isPasswordVisible),
        id: 'password-toggle'
      });
    }
    if (showSearchAction) {
      baseActions.push({
        component: renderSearchAction(),
        id: 'search'
      });
    }
    return processActions(baseActions);
  }();
  var renderActions = function renderActions() {
    if (actions.length === 0) {
      return null;
    }
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "ids-input-text__actions",
      ref: actionsRef
    }, actions.map(function (action) {
      return /*#__PURE__*/_react["default"].createElement("div", {
        className: "ids-input-text__action",
        key: action.id
      }, action.component);
    }));
  };
  var updateSourcePadding = function updateSourcePadding() {
    var _actionsRef$current$o, _actionsRef$current;
    var actionsWidth = (_actionsRef$current$o = (_actionsRef$current = actionsRef.current) === null || _actionsRef$current === void 0 ? void 0 : _actionsRef$current.offsetWidth) !== null && _actionsRef$current$o !== void 0 ? _actionsRef$current$o : 0;
    if (actionsWidth === 0) {
      return;
    }
    setSourcePadding(actionsWidth);
  };
  var actionsResizeObserver = (0, _react.useMemo)(function () {
    return new ResizeObserver(function () {
      updateSourcePadding();
    });
  }, []);
  (0, _react.useLayoutEffect)(function () {
    updateSourcePadding();
  }, [actions, value]);
  (0, _react.useEffect)(function () {
    if (actionsRef.current) {
      actionsResizeObserver.observe(actionsRef.current);
    }
    return function () {
      actionsResizeObserver.disconnect();
    };
  }, []);
  (0, _react.useEffect)(function () {
    setResolvedType(type);
  }, [type]);
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: inputTextClassName
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-input-text__source"
  }, /*#__PURE__*/_react["default"].createElement(_BaseInput.BaseInput, {
    disabled: disabled,
    error: error,
    extraInputAttrs: _objectSpread(_objectSpread({
      onBlur: componentOnBlur,
      onChange: componentOnChange,
      onFocus: componentOnFocus,
      onInput: componentOnInput,
      placeholder: placeholder,
      readOnly: readOnly,
      style: {
        paddingRight: "".concat(sourcePadding, "px")
      }
    }, extraAria), extraInputAttrs),
    id: id,
    name: name,
    ref: ref,
    required: required,
    size: size,
    title: title,
    type: resolvedType,
    value: value
  })), renderActions());
};
var InputTextInputStateful = exports.InputTextInputStateful = (0, _withStateValue.withStateValue)(InputTextInput);