"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ItemsContainer = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactPopper = require("react-popper");
var _items = require("../../utils/items");
var _ItemsList = require("../ItemsList");
var _Search = require("../Search");
var _Translator = require("../../../../context/Translator");
var _viewportInset = require("../../utils/viewportInset");
var _useKeyEvent = require("../../../../hooks/useKeyEvent");
var _ItemsContainer = require("./ItemsContainer.types");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, "default": e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var VIEWPORT_MARGIN = 16;
var ItemsContainer = exports.ItemsContainer = function ItemsContainer(_ref) {
  var _filteredItems$, _attributes$popper;
  var closeDropdown = _ref.closeDropdown,
    _ref$containerAttribu = _ref.containerAttributes,
    containerAttributes = _ref$containerAttribu === void 0 ? {} : _ref$containerAttribu,
    filterFunction = _ref.filterFunction,
    getItemAttributes = _ref.getItemAttributes,
    getNextFocusableItem = _ref.getNextFocusableItem,
    hasSearch = _ref.hasSearch,
    isItemSelected = _ref.isItemSelected,
    isOpen = _ref.isOpen,
    items = _ref.items,
    maxVisibleItems = _ref.maxVisibleItems,
    _ref$minWidth = _ref.minWidth,
    minWidth = _ref$minWidth === void 0 ? 0 : _ref$minWidth,
    onDropdownItemClick = _ref.onDropdownItemClick,
    referenceElement = _ref.referenceElement,
    renderFooter = _ref.renderFooter,
    renderItem = _ref.renderItem;
  var Translator = (0, _react.useContext)(_Translator.TranslatorContext);
  var groupIdPrefix = (0, _react.useId)();
  var searchRef = (0, _react.useRef)(null);
  var itemsRef = (0, _react.useRef)(null);
  var _useState = (0, _react.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    isTopPlacementForced = _useState2[0],
    setIsTopPlacementForced = _useState2[1];
  var _useState3 = (0, _react.useState)(''),
    _useState4 = _slicedToArray(_useState3, 2),
    searchTerm = _useState4[0],
    setSearchTerm = _useState4[1];
  var _useState5 = (0, _react.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    popperElement = _useState6[0],
    setPopperElement = _useState6[1];
  var _useState7 = (0, _react.useState)(0),
    _useState8 = _slicedToArray(_useState7, 2),
    itemsContainerWidth = _useState8[0],
    setItemsContainerWidth = _useState8[1];
  var _useState9 = (0, _react.useState)(0),
    _useState0 = _slicedToArray(_useState9, 2),
    itemsContainerAvailableWidth = _useState0[0],
    setItemsContainerAvailableWidth = _useState0[1];
  var _useState1 = (0, _react.useState)(0),
    _useState10 = _slicedToArray(_useState1, 2),
    itemsMaxHeight = _useState10[0],
    setItemsMaxHeight = _useState10[1];
  var viewportInsetTop = referenceElement ? (0, _viewportInset.getViewportInsetTop)(referenceElement) : 0;
  var _usePopper = (0, _reactPopper.usePopper)(referenceElement, popperElement, {
      modifiers: [{
        name: 'flip',
        options: {
          padding: {
            top: viewportInsetTop
          }
        }
      }],
      placement: isTopPlacementForced ? 'top-start' : 'bottom-start',
      strategy: 'fixed'
    }),
    styles = _usePopper.styles,
    attributes = _usePopper.attributes;
  var flatItems = (0, _react.useMemo)(function () {
    return (0, _items.flattenDropdownItems)(items);
  }, [items]);
  var hasSearchInput = hasSearch !== null && hasSearch !== void 0 ? hasSearch : flatItems.length > maxVisibleItems;
  var filteredEntries = (0, _react.useMemo)(function () {
    return (0, _items.filterDropdownEntries)(items, searchTerm, filterFunction);
  }, [items, searchTerm, filterFunction]);
  var filteredItems = (0, _react.useMemo)(function () {
    return (0, _items.flattenDropdownItems)(filteredEntries);
  }, [filteredEntries]);
  var hasNoResults = !!searchTerm && filteredItems.length === 0;
  var firstFocusableItemId = hasSearchInput ? undefined : (_filteredItems$ = filteredItems[0]) === null || _filteredItems$ === void 0 ? void 0 : _filteredItems$.id;
  var onItemClick = function onItemClick(item) {
    onDropdownItemClick(item, {
      closeDropdown: closeDropdown
    });
  };
  var itemsContainerStyles = _objectSpread(_objectSpread({}, styles.popper), {}, {
    '--ids-dropdown-available-width': itemsContainerAvailableWidth ? "".concat(itemsContainerAvailableWidth, "px") : undefined,
    minWidth: itemsContainerWidth || minWidth ? "".concat(Math.max(itemsContainerWidth, minWidth), "px") : 'auto'
  });
  var getItemsStyles = function getItemsStyles() {
    var itemsStyles = {
      '--max-visible-items': maxVisibleItems
    };
    if (itemsMaxHeight) {
      itemsStyles.maxHeight = "".concat(itemsMaxHeight, "px");
    }
    return itemsStyles;
  };
  var popperPlacement = ((_attributes$popper = attributes.popper) === null || _attributes$popper === void 0 ? void 0 : _attributes$popper['data-popper-placement']) === 'top-start' ? 'top' : 'bottom';
  var getNaturalItemsHeight = (0, _react.useCallback)(function () {
    if (!itemsRef.current) {
      return 0;
    }
    var itemsStyle = itemsRef.current.style;
    var inlineMaxHeight = itemsStyle.maxHeight;
    itemsStyle.removeProperty('max-height');
    var naturalItemsHeight = itemsRef.current.offsetHeight;
    itemsStyle.maxHeight = inlineMaxHeight;
    return naturalItemsHeight;
  }, []);
  var calculateMaxAvailableItemsHeight = (0, _react.useCallback)(function (availableHeight) {
    if (!isOpen || !popperElement || !itemsRef.current) {
      return 0;
    }
    var _window$getComputedSt = window.getComputedStyle(popperElement),
      itemsMarginTop = _window$getComputedSt.marginTop,
      itemsMarginBottom = _window$getComputedSt.marginBottom;
    var _popperElement$getBou = popperElement.getBoundingClientRect(),
      itemsContainerTop = _popperElement$getBou.top,
      itemsContainerBottom = _popperElement$getBou.bottom;
    var _itemsRef$current$get = itemsRef.current.getBoundingClientRect(),
      itemsTop = _itemsRef$current$get.top,
      itemsBottom = _itemsRef$current$get.bottom;
    var topHeight = parseInt(itemsMarginTop, 10) + (itemsTop - itemsContainerTop);
    var bottomHeight = parseInt(itemsMarginBottom, 10) + (itemsContainerBottom - itemsBottom);
    var calculatedAvailableHeight = availableHeight - topHeight - bottomHeight;
    return calculatedAvailableHeight;
  }, [popperElement, isOpen]);
  var moveActiveFocus = function moveActiveFocus(event, direction) {
    if (isOpen) {
      event.preventDefault();
      var activeElement = window.document.activeElement;
      if (activeElement instanceof HTMLElement && itemsRef.current instanceof HTMLUListElement) {
        var nextElement = getNextFocusableItem(activeElement, direction, {
          itemsList: itemsRef.current,
          search: searchRef.current
        });
        if (nextElement) {
          nextElement.focus();
        }
      }
    }
  };
  (0, _react.useEffect)(function () {
    var clickOutsideHandler = function clickOutsideHandler(event) {
      if (event.target instanceof Node && !(popperElement !== null && popperElement !== void 0 && popperElement.contains(event.target)) && !(referenceElement !== null && referenceElement !== void 0 && referenceElement.contains(event.target))) {
        closeDropdown();
      }
    };
    if (isOpen) {
      var _searchRef$current;
      setSearchTerm('');
      (_searchRef$current = searchRef.current) === null || _searchRef$current === void 0 || _searchRef$current.focus();
      window.document.body.addEventListener('click', clickOutsideHandler);
      return function () {
        window.document.body.removeEventListener('click', clickOutsideHandler);
      };
    }
  }, [isOpen, popperElement, referenceElement]);
  (0, _react.useLayoutEffect)(function () {
    if (isOpen && referenceElement) {
      var _referenceElement$get = referenceElement.getBoundingClientRect(),
        referenceLeft = _referenceElement$get.left;
      var availableWidth = document.documentElement.clientWidth - referenceLeft - VIEWPORT_MARGIN;
      setItemsContainerWidth(referenceElement.offsetWidth);
      setItemsContainerAvailableWidth(availableWidth);
    } else {
      setItemsMaxHeight(0);
    }
  }, [isOpen, referenceElement]);
  (0, _react.useLayoutEffect)(function () {
    if (styles.popper.transform && referenceElement) {
      var getAvailableHeight = function getAvailableHeight() {
        if (popperPlacement === 'bottom') {
          var _window = window,
            windowHeight = _window.innerHeight;
          var _referenceElement$get2 = referenceElement.getBoundingClientRect(),
            dropdownBottom = _referenceElement$get2.bottom;
          return windowHeight - dropdownBottom;
        }
        return referenceElement.getBoundingClientRect().top - viewportInsetTop;
      };
      var availableHeight = getAvailableHeight();
      var availableItemsHeight = calculateMaxAvailableItemsHeight(availableHeight);
      var naturalItemsHeight = getNaturalItemsHeight();
      var originalDropdownFitsInViewport = availableItemsHeight > naturalItemsHeight;
      if (originalDropdownFitsInViewport) {
        setItemsMaxHeight(0);
      } else {
        setItemsMaxHeight(availableItemsHeight);
      }
    }
  }, [styles.popper.transform, popperPlacement, referenceElement, calculateMaxAvailableItemsHeight, filteredItems, getNaturalItemsHeight, viewportInsetTop]);
  (0, _react.useLayoutEffect)(function () {
    if (isOpen && referenceElement) {
      var _referenceElement$get3 = referenceElement.getBoundingClientRect(),
        referenceTop = _referenceElement$get3.top,
        referenceBottom = _referenceElement$get3.bottom;
      var _window2 = window,
        windowHeight = _window2.innerHeight;
      if (referenceBottom < 0 || referenceTop > windowHeight) {
        closeDropdown();
        return;
      }
      var availableSpaceAbove = referenceTop - viewportInsetTop;
      var availableSpaceBelow = windowHeight - referenceBottom;
      var naturalItemsHeight = getNaturalItemsHeight();
      var originalDropdownFitsInViewport = availableSpaceBelow > naturalItemsHeight;
      var moreSpaceAbove = availableSpaceAbove > availableSpaceBelow;
      var showDropdownAbove = moreSpaceAbove && !originalDropdownFitsInViewport;
      setIsTopPlacementForced(showDropdownAbove);
    }
  }, [isOpen, referenceElement, styles.popper.transform, filteredItems, getNaturalItemsHeight, viewportInsetTop]);
  (0, _useKeyEvent.useKeyDown)(['Enter', ' '], function (event) {
    var activeElement = window.document.activeElement;
    if (isOpen && activeElement !== null && activeElement !== void 0 && activeElement.classList.contains('ids-dropdown__item') && activeElement instanceof HTMLElement) {
      event.preventDefault();
      activeElement.click();
    }
  }, popperElement);
  (0, _useKeyEvent.useKeyDown)(['Escape'], function () {
    if (isOpen) {
      closeDropdown();
      referenceElement === null || referenceElement === void 0 || referenceElement.focus();
    }
  }, popperElement);
  (0, _useKeyEvent.useKeyDown)(['ArrowDown', 'Tab'], function (event) {
    moveActiveFocus(event, _ItemsContainer.ItemsContainerMoveActiveFocusDirection.Down);
  }, popperElement);
  (0, _useKeyEvent.useKeyDown)(['ArrowUp'], function (event) {
    moveActiveFocus(event, _ItemsContainer.ItemsContainerMoveActiveFocusDirection.Up);
  }, popperElement);
  if (!isOpen) {
    return null;
  }
  return /*#__PURE__*/_react["default"].createElement("div", _extends({
    className: "ids-dropdown__items-container",
    ref: setPopperElement,
    style: itemsContainerStyles
  }, containerAttributes, attributes.popper), /*#__PURE__*/_react["default"].createElement(_Search.Search, {
    isVisible: hasSearchInput,
    searchRef: searchRef,
    searchTerm: searchTerm,
    setSearchTerm: setSearchTerm
  }), /*#__PURE__*/_react["default"].createElement("ul", {
    className: "ids-dropdown__items",
    ref: itemsRef,
    style: getItemsStyles()
  }, /*#__PURE__*/_react["default"].createElement(_ItemsList.ItemsList, {
    entries: filteredEntries,
    firstFocusableItemId: firstFocusableItemId,
    getItemAttributes: getItemAttributes,
    groupIdPrefix: groupIdPrefix,
    isItemSelected: isItemSelected,
    onItemClick: onItemClick,
    renderItem: renderItem
  })), hasNoResults && /*#__PURE__*/_react["default"].createElement("div", {
    "aria-live": "polite",
    className: "ids-dropdown__no-results"
  }, Translator.trans(/*@Desc("No results found")*/'ids.dropdown.search.no_results')), renderFooter === null || renderFooter === void 0 ? void 0 : renderFooter());
};