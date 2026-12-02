(function () {
    "use strict";

    function showMessage(message) {
        var app = document.getElementById("app");

        if (app) {
            app.textContent = message;
        }
    }

    function initializeWidget() {
        showMessage("3DX widget loaded successfully.");
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeWidget
        );
    } else {
        initializeWidget();
    }
})();
