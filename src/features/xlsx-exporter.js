"use strict";

//xlsx-exporter.js


(function () {

    console.log(
        "[MeduX] xlsx-exporter.js loaded"
    );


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


    function createXlsx(data) {

        if (!window.XLSX) {

            console.error(
                "[MeduX] SheetJS بارگذاری نشده است."
            );

            return;
        }


        if (
            !window.XLSX.utils ||
            typeof window.XLSX.utils.book_new !== "function"
        ) {

            console.error(
                "[MeduX] XLSX.utils در دسترس نیست."
            );

            return;
        }


        const students =
            Array.isArray(data.students)
                ? data.students
                : [];


        const fields =
            Array.isArray(data.fields)
                ? data.fields
                : [];


        if (!fields.length) {

            console.error(
                "[MeduX] هیچ فیلدی برای XLSX وجود ندارد."
            );

            return;
        }


        console.log(
            `[MeduX] ساخت XLSX با ${students.length} رکورد`
        );


        // ---------------------------------------------
        // ساخت داده‌های جدول
        // ---------------------------------------------

        const rows = [];


        // Header

        rows.push(
            fields.map(
                field => field.label
            )
        );


        // Data

        students.forEach(student => {

            const row =
                fields.map(field => {

                    const value =
                        student[field.key];


                    if (
                        value === null ||
                        value === undefined
                    ) {

                        return "";

                    }


                    return value;

                });


            rows.push(row);

        });


        // ---------------------------------------------
        // Workbook
        // ---------------------------------------------

        const workbook =
            window.XLSX.utils.book_new();


        // ---------------------------------------------
        // Worksheet
        // ---------------------------------------------

        const worksheet =
            window.XLSX.utils.aoa_to_sheet(
                rows
            );


        // ---------------------------------------------
        // عرض ستون‌ها
        // ---------------------------------------------

        worksheet["!cols"] =
            fields.map(field => {

                let maxLength =
                    String(field.label).length;


                students.forEach(student => {

                    const value =
                        student[field.key];


                    if (
                        value !== null &&
                        value !== undefined
                    ) {

                        maxLength =
                            Math.max(
                                maxLength,
                                String(value).length
                            );

                    }

                });


                return {
                    wch: Math.min(
                        Math.max(
                            maxLength + 2,
                            12
                        ),
                        40
                    )
                };

            });


        // ---------------------------------------------
        // اضافه کردن Sheet
        // ---------------------------------------------

        window.XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "دانش‌آموزان"
        );


        // ---------------------------------------------
        // نام فایل
        // ---------------------------------------------

        const fileName =
            `students_${formatFileDate(new Date())}.xlsx`;


        // ---------------------------------------------
        // ساخت فایل
        // ---------------------------------------------

        window.XLSX.writeFile(
            workbook,
            fileName,
            {
                compression: true
            }
        );


        console.log(
            `[MeduX] فایل XLSX ساخته شد: ${fileName}`
        );

    }


    // ---------------------------------------------
    // دریافت درخواست XLSX
    // ---------------------------------------------

    document.addEventListener(
        "MEDUX_XLSX_EXPORT",
        function (event) {

            if (!event.detail) {

                console.error(
                    "[MeduX] اطلاعات XLSX دریافت نشد."
                );

                return;
            }


            let data;


            try {

                data =
                    typeof event.detail === "string"
                        ? JSON.parse(event.detail)
                        : event.detail;

            } catch (error) {

                console.error(
                    "[MeduX] خطا در پردازش اطلاعات XLSX:",
                    error
                );

                return;
            }


            createXlsx(data);

        }
    );

})();