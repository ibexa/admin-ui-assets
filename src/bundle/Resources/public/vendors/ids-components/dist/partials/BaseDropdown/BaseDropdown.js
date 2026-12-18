"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BaseDropdown = void 0;
var _react = _interopRequireWildcard(require("react"));
var _Expander = require("../../components/Expander");
var _ItemsContainer = require("./components/ItemsContainer");
var _Translator = require("../../context/Translator");
var _idsCore = require("@ids-core");
var _useKeyEvent = require("../../hooks/useKeyEvent");
var _BaseDropdown = require("./BaseDropdown.types");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, "default": e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
var MAX_VISIBLE_ITEMS = 10;
var BaseDropdown = exports.BaseDropdown = function BaseDropdown(_ref) {
  var children = _ref.children,
    _ref$isEmpty = _ref.isEmpty,
    isEmpty = _ref$isEmpty === void 0 ? true : _ref$isEmpty,
    isItemSelected = _ref.isItemSelected,
    items = _ref.items,
    _ref$disabled = _ref.disabled,
    disabled = _ref$disabled === void 0 ? false : _ref$disabled,
    _ref$error = _ref.error,
    error = _ref$error === void 0 ? false : _ref$error,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? _BaseDropdown.DropdownSize.Medium : _ref$size,
    _ref$filterFunction = _ref.filterFunction,
    filterFunction = _ref$filterFunction === void 0 ? function (item, searchTerm) {
      return item.label.toLowerCase().includes(searchTerm.toLowerCase());
    } : _ref$filterFunction,
    _ref$getItemAttribute = _ref.getItemAttributes,
    getItemAttributes = _ref$getItemAttribute === void 0 ? function () {
      return {};
    } : _ref$getItemAttribute,
    _ref$getNextFocusable = _ref.getNextFocusableItem,
    getNextFocusableItem = _ref$getNextFocusable === void 0 ? function () {
      return null;
    } : _ref$getNextFocusable,
    _ref$maxVisibleItems = _ref.maxVisibleItems,
    maxVisibleItems = _ref$maxVisibleItems === void 0 ? MAX_VISIBLE_ITEMS : _ref$maxVisibleItems,
    onDropdownItemClick = _ref.onDropdownItemClick,
    placeholder = _ref.placeholder,
    renderEmptySelectionInfo = _ref.renderEmptySelectionInfo,
    _ref$renderItem = _ref.renderItem,
    renderItem = _ref$renderItem === void 0 ? function (item) {
      return item.label;
    } : _ref$renderItem,
    _ref$renderSelectedIt = _ref.renderSelectedItems,
    renderSelectedItems = _ref$renderSelectedIt === void 0 ? function () {
      return null;
    } : _ref$renderSelectedIt,
    _ref$renderSource = _ref.renderSource,
    renderSource = _ref$renderSource === void 0 ? function () {
      return null;
    } : _ref$renderSource,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className;
  var Translator = (0, _react.useContext)(_Translator.TranslatorContext);
  var _useState = (0, _react.useState)(null),
    _useState2 = _slicedToArray(_useState, 2),
    referenceElement = _useState2[0],
    setReferenceElement = _useState2[1];
  var _useState3 = (0, _react.useState)(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isOpen = _useState4[0],
    setIsOpen = _useState4[1];
  var dropdownClassName = (0, _idsCore.createCssClassNames)(_defineProperty(_defineProperty(_defineProperty(_defineProperty({
    'ids-dropdown': true
  }, "ids-dropdown--".concat(size), true), 'ids-dropdown--disabled', disabled), 'ids-dropdown--error', error), className, !!className));
  var dropdownWidgetClassName = (0, _idsCore.createCssClassNames)({
    'ids-dropdown__widget ids-input': true,
    'ids-input--disabled': disabled,
    'ids-input--error': error
  });
  var toggleDropdown = function toggleDropdown() {
    setIsOpen(!isOpen);
  };
  var renderSelectionInfo = function renderSelectionInfo() {
    if (children) {
      return children;
    }
    if (isEmpty) {
      if (renderEmptySelectionInfo) {
        return renderEmptySelectionInfo();
      }
      var placeholderText = placeholder === undefined ? Translator.trans(/*@Desc("Select an item")*/'ids.dropdown.placeholder') : placeholder.trim() || Translator.trans(/*@Desc("All")*/'ids.dropdown.placeholder.all');
      return /*#__PURE__*/_react["default"].createElement("div", {
        className: "ids-dropdown__placeholder"
      }, placeholderText);
    }
    return /*#__PURE__*/_react["default"].createElement("div", {
      className: "ids-dropdown__selection-info-items"
    }, renderSelectedItems());
  };
  (0, _useKeyEvent.useKeyDown)(['Enter', ' '], function (event) {
    var activeElement = window.document.activeElement;
    if (activeElement === referenceElement) {
      event.preventDefault();
      toggleDropdown();
    }
  }, referenceElement);
  return /*#__PURE__*/_react["default"].createElement("div", {
    className: dropdownClassName
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-dropdown__source"
  }, renderSource()), /*#__PURE__*/_react["default"].createElement("div", {
    className: dropdownWidgetClassName,
    onClick: toggleDropdown,
    ref: setReferenceElement,
    role: "button",
    tabIndex: 0
  }, /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-dropdown__selection-info"
  }, renderSelectionInfo()), /*#__PURE__*/_react["default"].createElement("div", {
    className: "ids-dropdown__expander"
  }, /*#__PURE__*/_react["default"].createElement(_Expander.Expander, {
    isExpanded: isOpen,
    isFocusable: false,
    onClick: toggleDropdown,
    type: _Expander.ExpanderType.Chevron
  }))), /*#__PURE__*/_react["default"].createElement(_ItemsContainer.ItemsContainer, {
    closeDropdown: function closeDropdown() {
      setIsOpen(false);
    },
    filterFunction: filterFunction,
    getItemAttributes: getItemAttributes,
    getNextFocusableItem: getNextFocusableItem,
    isItemSelected: isItemSelected,
    isOpen: isOpen,
    items: items,
    maxVisibleItems: maxVisibleItems,
    onDropdownItemClick: onDropdownItemClick,
    referenceElement: referenceElement,
    renderItem: renderItem
  }));
};