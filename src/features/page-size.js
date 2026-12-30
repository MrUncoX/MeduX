"use strict";

//page-size.js
(function () {

    const EXTRA_SIZES = ["500", "1000"];

    let observerTimer = null;

    function isStudentSearchPage() {
        return window.location.hash === "#/studentSearch";
    }

    function getPageSizeSelect() {

        if (!isStudentSearchPage()) {
            return null;
        }

        return document.querySelector(
            '.k-pager-sizes select[data-role="dropdownlist"]'
        );
    }

    function addOptions() {

        if (!isStudentSearchPage()) {
            return;
        }

        const select = getPageSizeSelect();

        if (!select) {
            return;
        }

        EXTRA_SIZES.forEach(value => {

            if (!select.querySelector(`option[value="${value}"]`)) {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = value;

                select.appendChild(option);

                console.log(
                    `[MeduX] option ${value} اضافه شد`
                );
            }

        });
    }

    function addVisualItems() {

        if (!isStudentSearchPage()) {
            return;
        }

        const lists = document.querySelectorAll(
            ".k-list.k-reset"
        );

        if (!lists.length) {
            return;
        }

        lists.forEach(list => {

            EXTRA_SIZES.forEach(value => {

                const exists = Array.from(
                    list.querySelectorAll("li")
                ).some(li =>
                    li.textContent.trim() === value
                );

                if (exists) {
                    return;
                }

                const li = document.createElement("li");

                li.className = "k-item";
                li.setAttribute("role", "option");
                li.setAttribute("unselectable", "on");
                li.setAttribute("tabindex", "-1");

                li.textContent = value;

                list.appendChild(li);

                console.log(
                    `[MeduX] گزینه نمایشی ${value} اضافه شد`
                );
            });

        });
    }

    function setPageSize(value) {

        if (!isStudentSearchPage()) {
            return;
        }

        const select = getPageSizeSelect();

        if (!select) {
            console.log(
                "[MeduX] select پیدا نشد"
            );
            return;
        }

        console.log(
            `[MeduX] تغییر Page Size به ${value}`
        );

        select.value = value;

        const input = document.querySelector(
            ".k-pager-sizes .k-input"
        );

        if (input) {
            input.textContent = value;
        }

        select.dispatchEvent(
            new Event("change", {
                bubbles: true
            })
        );

        if (window.jQuery) {
            jQuery(select).trigger("change");
        }
    }

    document.addEventListener(
        "click",
        function (event) {

            if (!isStudentSearchPage()) {
                return;
            }

            const li = event.target.closest(
                ".k-list.k-reset li"
            );

            if (!li) {
                return;
            }

            const value = li.textContent.trim();

            if (!EXTRA_SIZES.includes(value)) {
                return;
            }

            console.log(
                `[MeduX] کلیک روی ${value}`
            );

            event.preventDefault();
            event.stopImmediatePropagation();

            setPageSize(value);

        },
        true
    );

    function setup() {

        if (!isStudentSearchPage()) {
            return;
        }

        addOptions();
        addVisualItems();
    }

    const observer = new MutationObserver(() => {

        clearTimeout(observerTimer);

        observerTimer = setTimeout(() => {

            setup();

        }, 100);

    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    window.addEventListener(
        "hashchange",
        function () {

            if (isStudentSearchPage()) {
                setTimeout(setup, 300);
                setTimeout(setup, 1000);
            }

        }
    );

    function start() {

        if (!isStudentSearchPage()) {
            return;
        }

        setup();

        setTimeout(setup, 300);
        setTimeout(setup, 1000);
        setTimeout(setup, 2000);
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