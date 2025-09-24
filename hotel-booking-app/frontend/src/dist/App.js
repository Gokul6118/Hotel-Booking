"use strict";
exports.__esModule = true;
var react_1 = require("react");
var react_router_dom_1 = require("react-router-dom");
var HomePage_1 = require("./HomePage");
var HotelDetailsPage_1 = require("./HotelDetailsPage");
var HotelMap_1 = require("./HotelMap"); // ✅ Match your component name
var App = function () {
    return (react_1["default"].createElement(react_router_dom_1.BrowserRouter, null,
        react_1["default"].createElement("div", { className: "bg-gray-100 min-h-screen" },
            react_1["default"].createElement("header", { className: "bg-white shadow" },
                react_1["default"].createElement("div", { className: "container mx-auto px-6 py-4" },
                    react_1["default"].createElement("h1", { className: "text-3xl font-bold text-gray-800" }, "Hotel Booking"))),
            react_1["default"].createElement("main", { className: "container mx-auto px-6 py-6" },
                react_1["default"].createElement(react_router_dom_1.Routes, null,
                    react_1["default"].createElement(react_router_dom_1.Route, { path: "/", element: react_1["default"].createElement(HomePage_1["default"], null) }),
                    react_1["default"].createElement(react_router_dom_1.Route, { path: "/hotel/:id", element: react_1["default"].createElement(HotelDetailsPage_1["default"], null) }),
                    react_1["default"].createElement(react_router_dom_1.Route, { path: "/map", element: react_1["default"].createElement(HotelMap_1["default"], null) }),
                    " ")))));
};
exports["default"] = App;
