"use strict";

//custom-button.js


(function () {
    console.log("CUSTOM BUTTON LOADED");
    const BUTTON_EX = "medux-extract-students";
    const BUTTON_CART = "medux-entity-card-students";
    const PATH_PAGE = "#/studentSearch";
    const btnEx = " استخراج ";
    const btnCard = " کارت شناسایی ";

    function handleExtractStudents() {
        document.dispatchEvent(
            new CustomEvent(
                toConstantCase(BUTTON_EX)
            )
        );
    }

    async function handleMakeEntityCard() {
        const sidaGrid = new SidaGrid();
        const container = await createStudentCards(sidaGrid.getArray());
        printHTML(container);
    }

    window.addEventListener(
        "hashchange",
        function () {
            setTimeout(createBTN, 500);
        }
    );

    function createBTN() {
        createButton(BUTTON_EX, btnEx, PATH_PAGE, handleExtractStudents);
        createButton(BUTTON_CART, btnCard, PATH_PAGE, handleMakeEntityCard);
    }

    function removeBTN() {
        removeButton(BUTTON_EX);
        removeButton(BUTTON_CART);
    }

    const observer = new MutationObserver(() => {

        if (!isPage(PATH_PAGE)) {
            removeBTN();
            return;
        }

        createBTN();

    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    function start() {

        createBTN();
        setTimeout(createBTN, 500);
        setTimeout(createBTN, 1500);
        setTimeout(createBTN, 3000);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            start
        );

    } else {

        start();

    }

})();
