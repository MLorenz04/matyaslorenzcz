"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
var jsx_runtime_1 = require("react/jsx-runtime");
require("./BasneSidebar.css");
function BasneSidebar(_a) {
    var basne = _a.basne, outsideBasen = _a.outsideBasen, outsideBasenSetter = _a.outsideBasenSetter;
    return ((0, jsx_runtime_1.jsxs)("section", __assign({ className: "Basne__sidebar", id: "sidebar" }, { children: [(0, jsx_runtime_1.jsx)("h2", __assign({ className: "Basne__sidebar__header" }, { children: " Edice " })), basne.map(function (basen) { return ((0, jsx_runtime_1.jsx)("p", __assign({ className: "Basne__sidebar__link ".concat(outsideBasen.title === basen.title ? "Basne__sidebar__link__selected" : ""), onClick: function () { return outsideBasenSetter(basen); } }, { children: basen.title }))); })] })));
}
exports["default"] = BasneSidebar;
