"use strict";

(function () {

    const EXTENSION_VERSION = "0.2.1";

    function init() {

        const versionElement =
            document.querySelector(".version");

        if (versionElement) {
            versionElement.textContent =
                `v${EXTENSION_VERSION}`;
        }

        console.log(
            "[MeduX] Popup initialized."
        );
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init
        );

    } else {

        init();

    }

})();