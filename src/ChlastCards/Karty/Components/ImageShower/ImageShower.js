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
require("./imageShower.css");
function ImageShower(_a) {
    var img = _a.img, setOuterImage = _a.setOuterImage;
    if (img)
        return ((0, jsx_runtime_1.jsx)("div", __assign({ className: "image-shower" }, { children: (0, jsx_runtime_1.jsx)("div", __assign({ className: "image-shower__image", onClick: function () { return setOuterImage(null); } }, { children: (0, jsx_runtime_1.jsx)("img", { src: img, onClick: function (e) { return e.stopPropagation(); } }) })) })));
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, {});
}
exports["default"] = ImageShower;
