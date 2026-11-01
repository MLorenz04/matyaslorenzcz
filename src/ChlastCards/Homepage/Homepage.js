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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
exports.__esModule = true;
var jsx_runtime_1 = require("react/jsx-runtime");
require("./homepage.css");
require("../ChlastCards.css");
var ChlastCards___BET_png_1 = __importDefault(require("./ChlastCards - BET.png"));
var Navbar_1 = __importDefault(require("./Components/Navbar/Navbar"));
function ChlastCardsHomepage() {
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ className: "ChlastCards" }, { children: [(0, jsx_runtime_1.jsx)(Navbar_1["default"], {}), (0, jsx_runtime_1.jsxs)("section", __assign({ className: "ChlastCards__headshot" }, { children: [(0, jsx_runtime_1.jsxs)("div", __assign({ className: "ChlastCards__headshot__content" }, { children: [(0, jsx_runtime_1.jsx)("h1", { children: " ChlastCards " }), (0, jsx_runtime_1.jsx)("h2", { children: " Hra pro opravdov\u00E9 fajn\u0161mekry! " })] })), (0, jsx_runtime_1.jsx)("img", { src: ChlastCards___BET_png_1["default"] })] })), (0, jsx_runtime_1.jsx)("section", __assign({ className: "ChlastCards__section" }, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ className: "ChlastCards__section__content" }, { children: [(0, jsx_runtime_1.jsx)("h2", { children: " Co to je? " }), (0, jsx_runtime_1.jsxs)("p", { children: ["ChlastCards je ", (0, jsx_runtime_1.jsx)("b", { children: "sb\u011Bratelsk\u00E1 karetn\u00ED hra " }), " pro 2 a\u017E nekone\u010Dno hr\u00E1\u010D\u016F vytvo\u0159en\u00E1 na z\u00E1klad\u011B funky fotografi\u00ED ", (0, jsx_runtime_1.jsx)("b", { children: "p\u0159\u00E1tel z m\u00E9ho okruhu" }), " "] }), (0, jsx_runtime_1.jsxs)("p", { children: ["C\u00EDlem hry je z\u016Fstat jako ", (0, jsx_runtime_1.jsx)("b", { children: "posledn\u00ED" }), ", zat\u00EDmco ostatn\u00ED hr\u00E1\u010Di se V\u00E1s sna\u017E\u00ED ", (0, jsx_runtime_1.jsx)("b", { children: "donutit p\u00EDt." }), " To sam\u00E9 plat\u00ED i pro V\u00E1s - vytv\u00E1\u0159ejte ", (0, jsx_runtime_1.jsx)("b", { children: "kombinace" }), ", ", (0, jsx_runtime_1.jsx)("b", { children: "p\u0159ekrucujte texty " }), " karet, vym\u00FD\u0161lejte, jak nejv\u00EDce hru ", (0, jsx_runtime_1.jsx)("b", { children: "ochcat" }), " a sta\u0148te se ", (0, jsx_runtime_1.jsx)("b", { children: "kr\u00E1lem" }), " ChlastCards!"] }), (0, jsx_runtime_1.jsxs)("p", { children: ["ChlastCards vych\u00E1zej\u00ED po ", (0, jsx_runtime_1.jsx)("b", { children: "edic\u00EDch" }), ", kde ka\u017Ed\u00E1 nov\u00E1 edice obsahuje ", (0, jsx_runtime_1.jsx)("b", { children: "nov\u00E9" }), " karty, kter\u00E9 si m\u016F\u017Eete vym\u011B\u0148ovat a spojit do bal\u00ED\u010Dk\u016F."] })] })) }))] })));
}
exports["default"] = ChlastCardsHomepage;
