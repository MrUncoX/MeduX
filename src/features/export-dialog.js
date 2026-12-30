"use strict";

//export-dialog.js

(function () {

    const DIALOG_ID = "medux-export-dialog";

    const BASIC_FIELDS = [
        {
            key: "firstName",
            label: "نام"
        },
        {
            key: "lastName",
            label: "نام خانوادگی"
        },
        {
            key: "fatherName",
            label: "نام پدر"
        },
        {
            key: "nationalCode",
            label: "کد ملی"
        }
    ];

    const OTHER_FIELDS = [
        {
            key: "id",
            label: "شناسه دانش‌آموز"
        },
        {
            key: "officialMajorId",
            label: "شناسه رسمی رشته"
        },
        {
            key: "danaStudentCode",
            label: "کد دانش‌آموزی دانا"
        },
        {
            key: "nationalCode",
            label: "کد ملی"
        },
        {
            key: "firstName",
            label: "نام"
        },
        {
            key: "lastName",
            label: "نام خانوادگی"
        },
        {
            key: "fatherName",
            label: "نام پدر"
        },
        {
            key: "motherName",
            label: "نام مادر"
        },
        {
            key: "motherLastName",
            label: "نام خانوادگی مادر"
        },
        {
            key: "fatherBirthDate",
            label: "تاریخ تولد پدر"
        },
        {
            key: "motherBirthDate",
            label: "تاریخ تولد مادر"
        },
        {
            key: "otherBirthDate",
            label: "تاریخ تولد سرپرست / شخص دیگر"
        },
        {
            key: "studentMobileGoverment",
            label: "شماره موبایل ثبت‌شده دولتی دانش‌آموز"
        },
        {
            key: "iDno",
            label: "شماره شناسنامه دانش‌آموز"
        },
        {
            key: "issuePlace",
            label: "محل صدور شناسنامه"
        },
        {
            key: "sabtPlaceCode",
            label: "کد محل ثبت"
        },
        {
            key: "birthDate",
            label: "تاریخ تولد"
        },
        {
            key: "birthDate_DateTime",
            label: "تاریخ تولد - تاریخ سیستمی"
        },
        {
            key: "birthPlace",
            label: "محل تولد"
        },
        {
            key: "sexTypeId",
            label: "شناسه جنسیت"
        },
        {
            key: "serialID",
            label: "سریال شناسنامه"
        },
        {
            key: "seriTypeId",
            label: "شناسه نوع سری شناسنامه"
        },
        {
            key: "studentEntityTypeId",
            label: "نوع موجودیت دانش‌آموز"
        },
        {
            key: "fatherIssuePlace",
            label: "محل صدور شناسنامه پدر"
        },
        {
            key: "fatherIDno",
            label: "شماره شناسنامه پدر"
        },
        {
            key: "seriTypeTitle",
            label: "نوع سری شناسنامه"
        },
        {
            key: "radifID",
            label: "ردیف"
        },
        {
            key: "entranceTimeYearTypeId",
            label: "سال ورود"
        },
        {
            key: "stateId",
            label: "شناسه استان"
        },
        {
            key: "regionId",
            label: "شناسه منطقه"
        },
        {
            key: "schoolId",
            label: "شناسه مدرسه"
        },
        {
            key: "stageTypeId",
            label: "شناسه مقطع تحصیلی"
        },
        {
            key: "gradeTypeId",
            label: "شناسه پایه تحصیلی"
        },
        {
            key: "majorId",
            label: "شناسه رشته"
        },
        {
            key: "classRoomId",
            label: "شناسه کلاس"
        },
        {
            key: "timeYearTypeId",
            label: "سال تحصیلی"
        },
        {
            key: "timeDoreTypeId",
            label: "شناسه دوره تحصیلی"
        },
        {
            key: "studentTypeId",
            label: "نوع دانش‌آموز"
        },
        {
            key: "studentStateTypeId",
            label: "وضعیت دانش‌آموز"
        },
        {
            key: "jaheshiRahnamaee",
            label: "جهشی راهنمایی"
        },
        {
            key: "nationalityTypeId",
            label: "شناسه تابعیت"
        },
        {
            key: "ashayerTypeId",
            label: "شناسه وضعیت عشایری"
        },
        {
            key: "religionTypeId",
            label: "شناسه دین"
        },
        {
            key: "mazhabTypeId",
            label: "شناسه مذهب"
        },
        {
            key: "familyStateTypeId",
            label: "شناسه وضعیت تأهل"
        },
        {
            key: "fatherMadrakTypeId",
            label: "مدرک تحصیلی پدر"
        },
        {
            key: "fatherJobTypeId",
            label: "شغل پدر"
        },
        {
            key: "motherMadrakTypeId",
            label: "مدرک تحصیلی مادر"
        },
        {
            key: "motherJobTypeId",
            label: "شغل مادر"
        },
        {
            key: "bodyStateTypeId",
            label: "وضعیت جسمانی"
        },
        {
            key: "leftHand",
            label: "چپ‌دست بودن"
        },
        {
            key: "seekTypeId",
            label: "شناسه وضعیت تحصیلی"
        },
        {
            key: "seekTypeTitle",
            label: "وضعیت تحصیلی"
        },
        {
            key: "nationalityTypeTitle",
            label: "تابعیت"
        },
        {
            key: "soldierStateTypeId",
            label: "وضعیت نظام وظیفه"
        },
        {
            key: "marriageStateTypeId",
            label: "وضعیت تأهل"
        },
        {
            key: "houseStateTypeId",
            label: "وضعیت مسکن"
        },
        {
            key: "homeAddress",
            label: "آدرس منزل"
        },
        {
            key: "homePostalCode",
            label: "کد پستی"
        },
        {
            key: "homeTelephone",
            label: "تلفن منزل"
        },
        {
            key: "fatherMobileNumber",
            label: "شماره موبایل پدر"
        },
        {
            key: "motherMobileNumber",
            label: "شماره موبایل مادر"
        },
        {
            key: "fatherNationalCode",
            label: "کد ملی پدر"
        },
        {
            key: "motherNationalCode",
            label: "کد ملی مادر"
        },
        {
            key: "otherNationalCode",
            label: "کد ملی سرپرست / شخص دیگر"
        },
        {
            key: "studentMobileNumber",
            label: "شماره موبایل دانش‌آموز"
        },
        {
            key: "studentEmailAddress",
            label: "ایمیل دانش‌آموز"
        },
        {
            key: "stateTitle",
            label: "استان"
        },
        {
            key: "regionTitle",
            label: "منطقه"
        },
        {
            key: "schoolTitle",
            label: "نام مدرسه"
        },
        {
            key: "majorTitle",
            label: "رشته / مقطع"
        },
        {
            key: "classRoomTitle",
            label: "نام کلاس"
        },
        {
            key: "diplomaTypeId",
            label: "نوع دیپلم"
        },
        {
            key: "sanjesh",
            label: "اطلاعات سنجش"
        },
        {
            key: "historyId",
            label: "شناسه سابقه"
        },
        {
            key: "path",
            label: "تصویر دانش‌آموز"
        },
        {
            key: "sarparast",
            label: "نوع سرپرستی"
        },
        {
            key: "sarparastFather",
            label: "سرپرست پدر"
        },
        {
            key: "sarparastMother",
            label: "سرپرست مادر"
        },
        {
            key: "sarparastOther",
            label: "سرپرست شخص دیگر"
        },
        {
            key: "defects",
            label: "نقص‌ها / مشکلات ثبت‌شده"
        },
        {
            key: "numberOfDefects",
            label: "تعداد نقص‌ها / مشکلات"
        },
        {
            key: "numberOfDefectsTitle",
            label: "وضعیت نقص‌ها / مشکلات"
        },
        {
            key: "fatherWorkAddress",
            label: "آدرس محل کار پدر"
        },
        {
            key: "motherWorkAddress",
            label: "آدرس محل کار مادر"
        },
        {
            key: "fatherInsuranceNumber",
            label: "شماره بیمه پدر"
        },
        {
            key: "motherInsuranceNumber",
            label: "شماره بیمه مادر"
        },
        {
            key: "dahak",
            label: "دهک اقتصادی"
        },
        {
            key: "fatherNationalityTypeId",
            label: "تابعیت پدر"
        },
        {
            key: "motherNationalityTypeId",
            label: "تابعیت مادر"
        },
        {
            key: "otherNationalityTypeId",
            label: "تابعیت سرپرست / شخص دیگر"
        },
        {
            key: "schoolOwnerName",
            label: "نام مؤسس / صاحب مدرسه"
        },
        {
            key: "dateTimeNow",
            label: "تاریخ جاری سامانه"
        },
        {
            key: "timeYearTypeTitle",
            label: "سال تحصیلی"
        }
    ];

    let selectedFields = [];

    function createDialog() {

        if (document.getElementById(DIALOG_ID)) {
            return;
        }

        selectedFields = BASIC_FIELDS.map(field => ({
            ...field
        }));

        const overlay = document.createElement("div");

        overlay.id = DIALOG_ID;
        overlay.innerHTML = `
            <div class="medux-dialog">

                <div class="medux-dialog-header">

                    <div>
                        <div class="medux-dialog-title">
                            انتخاب اطلاعات برای استخراج
                        </div>

                        <div class="medux-dialog-subtitle">
                            اطلاعات موردنظر خود را انتخاب کنید
                        </div>
                    </div>

                    <button
                        type="button"
                        class="medux-close"
                        data-action="close"
                    >
                        ×
                    </button>

                </div>


                <div class="medux-dialog-body">

                    <div class="medux-section-title">
                        اطلاعات اصلی
                    </div>

                    <div class="medux-search-box">

                        <div
                            class="medux-selected"
                            id="medux-selected"
                        ></div>

                        <input
                            type="text"
                            id="medux-field-search"
                            placeholder="جستجوی فیلد..."
                            autocomplete="off"
                        />

                        <span class="medux-search-icon">
                            🔍
                        </span>

                    </div>


                    <div
                        class="medux-search-results"
                        id="medux-search-results"
                    ></div>

                    <!-- فرمت خروجی -->
                <div class="medux-export-format">
                    <div class="medux-format-title">
                        فرمت خروجی
                    </div>

                    <label class="medux-radio-option">
                        <input
                            type="radio"
                            name="medux-export-format"
                            value="csv"
                            checked
                        >
                        <span>CSV</span>
                    </label>

                    <label class="medux-radio-option">
                        <input
                            type="radio"
                            name="medux-export-format"
                            value="xlsx"
                        >
                        <span>Excel (XLSX)</span>
                    </label>
                </div>

                </div>

                


                <div class="medux-dialog-footer">

                    <button
                        type="button"
                        class="medux-btn medux-btn-cancel"
                        data-action="close"
                    >
                        لغو
                    </button>

                    <button
                        type="button"
                        class="medux-btn medux-btn-primary"
                        data-action="export"
                    >
                        استخراج اطلاعات
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(overlay);

        renderBasicFields();
        renderSelectedFields();
        bindEvents();

        requestAnimationFrame(() => {
            overlay.classList.add("is-visible");
        });
    }


    function renderBasicFields() {

        const container =
            document.getElementById("medux-basic-fields");

        if (!container) {
            return;
        }

        container.innerHTML = "";

        BASIC_FIELDS.forEach(field => {

            const wrapper =
                document.createElement("label");

            wrapper.className =
                "medux-basic-field";

            const checkbox =
                document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.checked =
                selectedFields.some(
                    item => item.key === field.key
                );

            checkbox.dataset.key =
                field.key;

            const text =
                document.createElement("span");

            text.textContent =
                field.label;

            wrapper.appendChild(checkbox);
            wrapper.appendChild(text);

            container.appendChild(wrapper);

        });
    }


    function renderSelectedFields() {

        const container =
            document.getElementById("medux-selected");

        if (!container) {
            return;
        }

        container.innerHTML = "";

        selectedFields.forEach(field => {

            const chip =
                document.createElement("span");

            chip.className =
                "medux-chip";

            chip.innerHTML = `
                <span>${field.label}</span>
                <button
                    type="button"
                    data-remove="${field.key}"
                >
                    ×
                </button>
            `;

            container.appendChild(chip);

        });
    }


    function renderSearchResults(searchText = "") {

        const container =
            document.getElementById(
                "medux-search-results"
            );

        if (!container) {
            return;
        }

        container.innerHTML = "";

        const text =
            searchText.trim().toLowerCase();

        const results =
            OTHER_FIELDS.filter(field => {

                const alreadySelected =
                    selectedFields.some(
                        item => item.key === field.key
                    );

                if (alreadySelected) {
                    return false;
                }

                if (!text) {
                    return true;
                }

                return field.label
                    .toLowerCase()
                    .includes(text);

            });

        if (!results.length) {

            container.innerHTML = `
            <div class="medux-no-result">
                موردی پیدا نشد
            </div>
        `;

            container.classList.add("is-open");

            return;
        }

        results.forEach(field => {

            const item =
                document.createElement("button");

            item.type = "button";

            item.className =
                "medux-search-item";

            item.dataset.key =
                field.key;

            item.textContent =
                field.label;

            container.appendChild(item);

        });

        container.classList.add("is-open");
    }


    function addField(key) {

        const field =
            OTHER_FIELDS.find(
                item => item.key === key
            );

        if (!field) {
            return;
        }

        const exists =
            selectedFields.some(
                item => item.key === key
            );

        if (exists) {
            return;
        }

        selectedFields.push(field);

        renderSelectedFields();

        const search =
            document.getElementById(
                "medux-field-search"
            );

        if (search) {
            search.value = "";
            search.focus();
        }

        renderSearchResults("");
    }


    function removeField(key) {

        selectedFields =
            selectedFields.filter(
                field => field.key !== key
            );

        renderSelectedFields();
        renderBasicFields();

        const search =
            document.getElementById(
                "medux-field-search"
            );

        renderSearchResults(
            search ? search.value : ""
        );
    }


    function closeDialog() {

        const overlay =
            document.getElementById(DIALOG_ID);

        if (!overlay) {
            return;
        }

        overlay.classList.remove("is-visible");

        setTimeout(() => {
            overlay.remove();
        }, 180);
    }


    function bindEvents() {

        const overlay =
            document.getElementById(DIALOG_ID);

        if (!overlay) {
            return;
        }


        overlay.addEventListener(
            "click",
            function (event) {

                const closeButton =
                    event.target.closest(
                        '[data-action="close"]'
                    );

                if (closeButton) {
                    closeDialog();
                    return;
                }


                const exportButton = event.target.closest('[data-action="export"]');

                if (exportButton) {

                    const formatInput = overlay.querySelector(
                        'input[name="medux-export-format"]:checked'
                    );

                    const exportFormat =
                        formatInput
                            ? formatInput.value
                            : "csv";


                    const selectedFieldsData =
                        selectedFields.map(field => ({
                            key: field.key,
                            label: field.label
                        }));


                    const exportConfig = {

                        fields: selectedFieldsData,

                        format: exportFormat

                    };


                    console.log(
                        "[MeduX] تنظیمات استخراج:",
                        exportConfig
                    );


                    document.dispatchEvent(
                        new CustomEvent(
                            "MEDUX_START_EXPORT",
                            {
                                detail:
                                    JSON.stringify(exportConfig)
                            }
                        )
                    );


                    closeDialog();

                    return;
                }

                const removeButton =
                    event.target.closest(
                        "[data-remove]"
                    );

                if (removeButton) {

                    removeField(
                        removeButton.dataset.remove
                    );

                    return;
                }


                const searchItem =
                    event.target.closest(
                        ".medux-search-item"
                    );

                if (searchItem) {

                    addField(
                        searchItem.dataset.key
                    );

                    const search =
                        document.getElementById(
                            "medux-field-search"
                        );

                    if (search) {
                        search.value = "";
                        search.focus();
                    }

                }

            }
        );


        const search =
            document.getElementById(
                "medux-field-search"
            );

        if (search) {

            search.addEventListener(
                "input",
                function () {

                    renderSearchResults(
                        search.value
                    );

                }
            );

        }


        overlay.addEventListener(
            "click",
            function (event) {

                if (
                    event.target === overlay
                ) {
                    closeDialog();
                }

            }
        );


        overlay
            .querySelectorAll(
                ".medux-basic-field input"
            )
            .forEach(checkbox => {

                checkbox.addEventListener(
                    "change",
                    function () {

                        const field =
                            BASIC_FIELDS.find(
                                item =>
                                    item.key ===
                                    checkbox.dataset.key
                            );

                        if (!field) {
                            return;
                        }

                        if (checkbox.checked) {

                            const exists =
                                selectedFields.some(
                                    item =>
                                        item.key ===
                                        field.key
                                );

                            if (!exists) {
                                selectedFields.push(field);
                            }

                        } else {

                            selectedFields =
                                selectedFields.filter(
                                    item =>
                                        item.key !==
                                        field.key
                                );

                        }

                        renderSelectedFields();

                    }
                );

            });


        document.addEventListener(
            "keydown",
            handleEscape,
            { once: true }
        );

    }


    function handleEscape(event) {

        if (event.key !== "Escape") {
            return;
        }

        closeDialog();
    }

    function keepSearchResultsOpen() {

        const container =
            document.getElementById(
                "medux-search-results"
            );

        if (container) {
            container.classList.add("is-open");
        }
    }

    document.addEventListener(
        "MEDUX_EXTRACT_STUDENTS",
        function () {

            console.log(
                "[MeduX] export-dialog event received"
            );

            console.log(
                "[MeduX] current hash:",
                window.location.hash
            );

            createDialog();

        }
    );

    console.log("[MeduX] export-dialog.js loaded");

})();