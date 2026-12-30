"use strict";


//student-extractor.js

console.log(
    "[MeduX] XLSX:",
    typeof window.XLSX,
    window.XLSX
);

console.log(
    "[MeduX] XLSX utils:",
    window.XLSX?.utils
);


(function () {

    function isStudentSearchPage() {

        return window.location.hash === "#/studentSearch";

    }

    function getGrid() {

        if (!isStudentSearchPage()) {
            return null;
        }

        if (!window.jQuery) {
            return null;
        }

        const gridElement =
            window.jQuery(".main-grid");

        if (!gridElement.length) {
            return null;
        }

        return gridElement.data("kendoGrid") || null;
    }


    // --------------------------------------------------
    // تبدیل مقدار به متن مناسب برای CSV
    // --------------------------------------------------

    function escapeCsvValue(value) {

        if (value === null || value === undefined) {
            return "";
        }

        let text = String(value);

        // اگر شامل " یا , یا خط جدید باشد
        // باید داخل " قرار بگیرد.

        if (
            text.includes('"') ||
            text.includes(",") ||
            text.includes("\n") ||
            text.includes("\r")
        ) {

            text = text.replace(
                /"/g,
                '""'
            );

            return `"${text}"`;
        }

        return text;
    }


    // --------------------------------------------------
    // ساخت CSV
    // --------------------------------------------------

    function createCsv(students, fields) {

        const rows = [];

        // Header

        const headers =
            fields.map(field =>
                escapeCsvValue(field.label)
            );

        rows.push(
            headers.join(",")
        );


        // Data

        students.forEach(student => {

            const row =
                fields.map(field => {

                    return escapeCsvValue(
                        student[field.key]
                    );

                });

            rows.push(
                row.join(",")
            );

        });


        // BOM برای نمایش صحیح فارسی در Excel

        return "\uFEFF" + rows.join("\r\n");
    }


    // --------------------------------------------------
    // دانلود فایل
    // --------------------------------------------------

    function downloadFile(
        content,
        fileName,
        mimeType
    ) {

        const blob =
            new Blob(
                [content],
                {
                    type: mimeType
                }
            );

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;
        link.download = fileName;

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);
    }


    // --------------------------------------------------
    // استخراج دانش‌آموزان
    // --------------------------------------------------

    function extractStudents(config) {

        if (!isStudentSearchPage()) {

            console.log(
                "[MeduX] صفحه studentSearch نیست."
            );

            return;
        }


        const grid = getGrid();

        if (!grid) {

            console.error(
                "[MeduX] Kendo Grid پیدا نشد."
            );

            return;
        }


        if (
            !config ||
            !Array.isArray(config.fields) ||
            !config.fields.length
        ) {

            console.error(
                "[MeduX] هیچ فیلدی برای استخراج انتخاب نشده است."
            );

            return;
        }


        const data =
            grid.dataSource.data();


        const students =
            Array.from(data).map(item => {

                if (
                    item &&
                    typeof item.toJSON === "function"
                ) {

                    return item.toJSON();

                }

                return item;

            });


        // --------------------------------------------------
        // تبدیل key های انتخاب‌شده به ساختار کامل فیلد
        // --------------------------------------------------

        const fields =
            config.fields.map(field => {

                if (
                    typeof field === "string"
                ) {

                    return {
                        key: field,
                        label: field
                    };

                }

                return field;

            });


        console.log(
            "[MeduX] فیلدهای انتخاب‌شده:",
            fields
        );


        console.log(
            `[MeduX] ${students.length} رکورد استخراج شد.`
        );


        // --------------------------------------------------
        // CSV
        // --------------------------------------------------

        if (config.format === "csv") {

            const csv =
                createCsv(
                    students,
                    fields
                );


            const now =
                new Date();


            const fileName =
                `students_${formatFileDate(now)}.csv`;


            downloadFile(
                csv,
                fileName,
                "text/csv;charset=utf-8"
            );


            console.log(
                `[MeduX] فایل CSV ساخته شد: ${fileName}`
            );

            return;
        }


        // --------------------------------------------------
        // فرمت‌های آینده
        // --------------------------------------------------

        if (config.format === "xlsx") {

            const xlsxData = {

                students: students,

                fields: fields

            };


            document.dispatchEvent(
                new CustomEvent(
                    "MEDUX_XLSX_EXPORT",
                    {
                        detail:
                            JSON.stringify(xlsxData)
                    }
                )
            );


            console.log(
                "[MeduX] اطلاعات برای ساخت XLSX ارسال شد."
            );


            return;
        }


        console.error(
            "[MeduX] فرمت خروجی نامعتبر:",
            config.format
        );

    }


    // --------------------------------------------------
    // تاریخ مناسب برای نام فایل
    // --------------------------------------------------

    function formatFileDate(date) {

        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                date.getDate()
            ).padStart(2, "0");

        const hour =
            String(
                date.getHours()
            ).padStart(2, "0");

        const minute =
            String(
                date.getMinutes()
            ).padStart(2, "0");

        const second =
            String(
                date.getSeconds()
            ).padStart(2, "0");


        return `${year}-${month}-${day}_${hour}-${minute}-${second}`;

    }


    // --------------------------------------------------
    // دریافت درخواست استخراج از Dialog
    // --------------------------------------------------

    document.addEventListener(
        "MEDUX_START_EXPORT",
        function (event) {

            if (!event.detail) {

                console.error(
                    "[MeduX] تنظیمات استخراج دریافت نشد."
                );

                return;
            }


            let config;

            try {

                config =
                    typeof event.detail === "string"
                        ? JSON.parse(event.detail)
                        : event.detail;

            } catch (error) {

                console.error(
                    "[MeduX] خطا در خواندن تنظیمات استخراج:",
                    error
                );

                return;
            }


            console.log(
                "[MeduX] شروع استخراج:",
                config
            );


            extractStudents(config);

        }
    );


    console.log(
        "[MeduX] student-extractor.js loaded"
    );

})();