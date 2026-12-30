"use strict";



(function () {
    console.log("ُSCHOOL CLASSES LOADED");

    const BUTTON_ID_MONTHLY = "medux-school-classes-monthly";
    const BUTTON_ID_WEEKLY = "medux-school-classes-weekly";
    const PATH_PAGE = "#/SchoolClasses";
    const btnMonthly = " لیست ماهانه ";
    const btnWeekly = " لیست هفتگی ";

    // -----------------------------------------
    // کلیک
    // -----------------------------------------

    async function handlePrintClickMonthly() {
        const sidaGrid = new SidaGrid();
        const table = await creatingMonthlyShedule(sidaGrid.getArray());
        // printHTML(table, { schoolName: "1", className: "1" });
        printHTML(table);
    }

    async function handlePrintClickWeekly() {
        const sidaGrid = new SidaGrid();
        const table = await creatingWeeklySchedule(sidaGrid.getArray());
        printHTML(table);
    }



    // -----------------------------------------
    // ساخت دکمه
    // -----------------------------------------
    function createBTN() {
        createButton(BUTTON_ID_MONTHLY, btnMonthly, PATH_PAGE, handlePrintClickMonthly)
        createButton(BUTTON_ID_WEEKLY, btnWeekly, PATH_PAGE, handlePrintClickWeekly);
    }

    function removeBTN() {
        removeButton(BUTTON_ID_MONTHLY);
        removeButton(BUTTON_ID_WEEKLY);
    }


    // -----------------------------------------
    // تغییر مسیر
    // -----------------------------------------

    window.addEventListener(
        "hashchange",
        function () {
            if (!isPage(PATH_PAGE)) {
                removeBTN();
                return;
            }
            setTimeout(createBTN, 500);
        }
    );


    // -----------------------------------------
    // MutationObserver
    // -----------------------------------------

    let timer = null;


    const observer =
        new MutationObserver(function () {

            if (!isPage(PATH_PAGE)) {
                removeBTN();
                return;
            }
            clearTimeout(timer);


            timer = setTimeout(createBTN, 200);

        });


    observer.observe(
        document.body,
        {
            childList: true,
            subtree: true
        }
    );


    // -----------------------------------------
    // شروع
    // -----------------------------------------

    function start() {
        createBTN();
        setTimeout(createBTN, 500);
        setTimeout(createBTN, 1500);
        setTimeout(createBTN, 3000);
    }


    if (
        document.readyState === "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            start,
            { once: true }
        );

    } else {
        start();
    }

})();
