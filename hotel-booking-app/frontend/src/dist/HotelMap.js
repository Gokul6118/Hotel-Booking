"use strict";
exports.__esModule = true;
// components/HotelMap.tsx
var react_1 = require("react");
var api_1 = require("@react-google-maps/api");
var containerStyle = {
    width: "100%",
    height: "500px"
};
var center = {
    lat: 20.5937,
    lng: 78.9629
};
var HotelMap = function (_a) {
    var hotels = _a.hotels, onSelectHotel = _a.onSelectHotel;
    return (react_1["default"].createElement(api_1.LoadScript, { googleMapsApiKey: "YAIzaSyCStGPR-hrAZGMKY-YZ9FyC1ceS4hYX-9w" },
        react_1["default"].createElement(api_1.GoogleMap, { mapContainerStyle: containerStyle, center: center, zoom: 5 }, hotels.map(function (hotel) { return (react_1["default"].createElement(api_1.Marker, { key: hotel.id, position: { lat: hotel.latitude, lng: hotel.longitude }, onClick: function () { return onSelectHotel(hotel); } })); }))));
};
exports["default"] = HotelMap;
