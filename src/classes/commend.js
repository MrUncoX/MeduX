function removeButton(BUTTON_ID) {
    const button = document.getElementById(BUTTON_ID);
    if (button) {
        button.remove();
    }
}

function toConstantCase(str) {
    return str
        .replace(/-/g, "_")
        .toUpperCase();
}

function isPage(path = "") {
    return window.location.hash === path;
}

function createButton(BUTTON_ID = "", name = "", path, callback) {

    if (!isPage(path)) {
        removeButton(BUTTON_ID);
        return;
    }

    if (document.getElementById(BUTTON_ID)) {
        return;
    }


    const pager = document.querySelector('.main-grid > .k-pager-wrap:has(.k-pager-sizes)');
    if (!pager) {
        return;
    }
    const button = document.createElement("button");

    button.id = BUTTON_ID;
    button.type = "button";
    button.textContent = name;
    button.classList.add("medux-btn");
    button.classList.add("medux-btn-primary");
    button.onclick = callback;
    pager.appendChild(button);

}

async function loadTemplate(name) {
    const datasetName = name.charAt(0).toLowerCase() +
        name.slice(1) + "Template";
    const url = document.documentElement.dataset[datasetName];
    // اگر Template در dataset وجود نداشت 
    if (!url) return "";
    try {
        const response = await fetch(url);
        if (!response.ok)
            return "";
        return await response.text();
    } catch (error) {
        console.error(`Template "${name}" load error:`, error);
        return "";
    }
}

function fillDataInTemplate(template, student) {

    return template.replace(
        /##\s*([^#]+?)\s*##/g,
        (match, key) => {
            return student[key.trim()] ?? "";
        }
    );
}

async function createStudentCards(students) {
    const template = await loadTemplate("studentCard");
    const container = document.createElement("div");
    container.className = "student-cards";
    const info = getInfo();
    students.forEach((student, index) => {

        const studentData = {
            ...student,
            seatNumber: index + 1,
            startYear: info.startYear,
            endYear: info.endYear,
            schoolName: info.schoolName,
            level: info.level,
            EFL: student.gradeTypeId > 9 ? "رشته" : "تاریخ تولد",
            EFV: student.gradeTypeId > 9 ? student.majorTitle : student.birthDate,
            ETS: getPersianDateParts(student.dateTimeNow).month < 10 ? " آزمون نوبت اول " : " آزمون نوبت دوم "
        };

        const html = fillDataInTemplate(
            template,
            studentData
        );

        const wrapper = document.createElement("div");
        wrapper.innerHTML = html;
        container.appendChild(
            wrapper.firstElementChild
        );

    });
    return container;
}

async function creatingMonthlyShedule(students = [], options = {}) {


    const {
        number_weeks = 4,
    } = options;

    const template = await loadTemplate("monthlySchedule");

    if (!template)
        return document.createElement("div");

    const days = [
        "شنبه",
        "یکشنبه",
        "دوشنبه",
        "سه شنبه",
        "چهار شنبه",
        "پنج شنبه"
    ];

    const repeatedDays = Array(number_weeks).fill(days).flat();

    const daysHtml = repeatedDays
        .map((day, index) =>
            `<td class="p-rows ${(index + 1) % 4 === 0 ? "b-l" : ""}"></td>`) // ${day}
        .join("");


    const rowsHtml = students.map((student, index) => {
        return `
                <tr class="${index % 2 !== 0 ? "p-alternating-rows" : ""}">

                    <td class="p-rows col-input b-l">
                        ${index + 1}
                    </td>

                    <td class="p-rows col-1">
                        ${student.firstName || ""}
                    </td>

                    <td class="p-rows col-2">
                        ${student.lastName || ""}
                    </td>

                    <td class="p-rows col-1 b-l">
                        ${student.studentId || ""}
                    </td>

                    ${repeatedDays.map((day, index) =>
            `<td class="p-rows col-input ${(index + 1) % 4 === 0 ? "b-l" : ""}">
                        </td>`).join("")
            }

                </tr>
            `;
    }).join("");

    const inf = getInfo();
    var t = " لیست دانش آموزان ";

    const html = fillDataInTemplate(template, {
        days: daysHtml,
        title: `${inf?.level || ""} ${inf?.schoolName || ""}`.trim(),
        class: `${t} ${getClassName() || ""} `.trim(),
        rows: rowsHtml
    });


    const wrapper = document.createElement("div");

    wrapper.innerHTML = html.trim();

    const result = wrapper.firstElementChild;

    return result;
}

function getInfo() {

    const label = document.querySelector(
        'label[ng-bind-html="getInfoUserLogin()"]'
    );

    if (!label) {
        return null;
    }

    const parts = [...label.childNodes]
        .filter(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                return node.tagName === "SPAN";
            }

            return (
                node.nodeType === Node.TEXT_NODE &&
                node.textContent.trim()
            );
        })
        .map(node => node.textContent.trim());

    // اطلاعات کاربر
    const user = parts[1] || "";

    const userMatch = user.match(/^(\d+)(.+)$/);

    const schoolCode = userMatch?.[1] || "";
    const schoolName = userMatch?.[2]?.trim() || "";

    // سال تحصیلی
    const year = parts[7] || "";

    const yearMatch = year.match(/(\d{4})-(\d{4})/);

    const startYear = yearMatch?.[2] || "";
    const endYear = yearMatch?.[1] || "";

    return {
        schoolCode: schoolCode,
        schoolName: schoolName,
        role: parts[3] || "",
        level: parts[5] || "",
        startYear: startYear,
        endYear: endYear,
        regionCode: parts[9] || ""
    };
}

function creatingWeeklySchedule2(students = null, options = {}) {

    const {
        tableClass = "p-table-m",
        number_weeks = 4,
    } = options;

    var title = ["#", ' نام ', ' نام خانوادگی ', ' کد ملی ', ' شنبه ', ' یکشنبه ', ' دوشنبه ', ' سه شنبه ', ' چهار شنبه ', ' پنج شنبه '];

    const table = document.createElement("table");
    table.className = tableClass;

    const head1 = table.insertRow();
    const head2 = table.insertRow();
    const head3 = table.insertRow();
    var head1_th = [];
    var head2_th = [];
    var head3_th = [];
    head1.classList.add('head1');
    head2.classList.add('head2');
    head3.classList.add('head3');

    const bell = [' اول ', ' دوم ', ' سوم ', ' چهارم '];
    const bells = Array(6).fill(bell).flat();

    title.forEach(function (item, index) {
        head1_th[index] = head1.insertCell();
        head1_th[index].classList.add("first_row");
        if (index === 1) {
            head1_th[index].classList.add('col-input')
        }
        if (index === 2) {
            head1_th[index].classList.add('col-2')
        }
        if (index === 3) {
            head1_th[index].classList.add('col-1')
        }
        if (index < 4) {
            head1_th[index].rowSpan = 3;
        } else {
            head1_th[index].colSpan = 4;
        }

        head2_th[index] = head2.insertCell();
        if (index <= 5) {

            head2_th[index].colSpan = 4;
            head2_th[index].className = 'first_row'
            head2_th[index].appendChild(document.createTextNode("........./........./........."));
        }

        head1_th[index].appendChild(document.createTextNode(item));

    });


    bells.forEach(function (item, index) {
        head3_th[index] = head3.insertCell();
        head3_th[index].classList.add('first_row');
        head3_th[index].appendChild(document.createTextNode(item));
    });

    students.forEach(function (student, index) {
        const row = table.insertRow();
        const cell = [];
        for (let i = 1; i <= bells.length + 4; i++) {
            cell[i] = row.insertCell();
            cell[i].classList.add("p-rows");

            if (i === 1)
                cell[i].classList.add("col-input");
            if (i === 2 || i === 4)
                cell[i].classList.add("col-1");
            if (i === 3)
                cell[i].classList.add("col-2");
            if (i === 1 || i % 4 === 0 || i === bells.length)
                cell[i].classList.add('b-l');
        }

        if (index % 2 !== 0)
            row.classList.add("p-alternating-rows");


        cell[1].appendChild(document.createTextNode(index + 1));
        cell[2].appendChild(document.createTextNode(student.firstName));
        cell[3].appendChild(document.createTextNode(student.lastName));
        cell[4].appendChild(document.createTextNode(student.studentId));
        for (let i = 5; i < bells.length; i++) {
            cell[i].classList.add("col-input");
        }

    });

    return table;
}

function getClassName() {
    return document.querySelector("input.comboBox-main")?.value || "";
}

function getManagerName() {
    return document.getElementsByClassName("header-user-title ng-binding")[0].textContent;
}

function printHTML(page = "") {

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("WINDOW OPEN FAILED");
        return;
    }

    const doc = printWindow.document;

    const html = doc.createElement("html");
    const head = doc.createElement("head");
    const body = doc.createElement("body");

    // CSS
    const cssUrl =
        document.documentElement.dataset.printCss;

    if (cssUrl) {
        const link = doc.createElement("link");

        link.rel = "stylesheet";
        link.href = cssUrl;

        head.appendChild(link);
    }

    // صفحه چاپ
    if (page && page.nodeType === 1) {

        const printPage =
            doc.createElement(
                page.tagName.toLowerCase()
            );

        // کلاس‌ها
        printPage.className =
            page.className;

        // محتوای جدول
        printPage.innerHTML =
            page.innerHTML;

        body.appendChild(printPage);

    } else {

        alert("PAGE IS NOT VALID");
        return;
    }

    html.appendChild(head);
    html.appendChild(body);

    doc.replaceChild(
        html,
        doc.documentElement
    );

    printWindow.focus();

    setTimeout(() => {
        printWindow.print();
    }, 500);
}

async function creatingWeeklySchedule(students = [], options = {}) {

    const {
        number_weeks = 1,
    } = options;

    const template = await loadTemplate("weeklySchedule");

    if (!template)
        return document.createElement("div");


    // -----------------------------
    // Days
    // -----------------------------

    const days = [
        "شنبه",
        "یکشنبه",
        "دوشنبه",
        "سه شنبه",
        "چهار شنبه",
        "پنج شنبه"
    ];

    const repeatedDays = Array(number_weeks)
        .fill(days)
        .flat();


    // -----------------------------
    // Bells
    // -----------------------------

    const bell = [
        "اول",
        "دوم",
        "سوم",
        "چهارم"
    ];

    const bells = Array(repeatedDays.length)
        .fill(bell)
        .flat();


    // -----------------------------
    // Days HTML
    // -----------------------------

    const daysHtml = repeatedDays
        .map((day, index) => {

            return `
                <th
                    class="first_row"
                    colspan="4"
                >
                    ${day}
                </th>
            `;

        })
        .join("");


    // -----------------------------
    // Dates HTML
    // -----------------------------

    const datesHtml = repeatedDays
        .map(() => {

            return `
                <th
                    class="first_row"
                    colspan="4"
                >
                    ........./........./.........
                </th>
            `;

        })
        .join("");


    // -----------------------------
    // Bells HTML
    // -----------------------------

    const bellsHtml = bells
        .map((item, index) => {

            return `
                <th class="first_row">
                    ${item}
                </th>
            `;

        })
        .join("");


    // -----------------------------
    // Rows HTML
    // -----------------------------

    const rowsHtml = students
        .map((student, index) => {

            const cellsHtml = bells
                .map((bell, bellIndex) => {

                    return `
                        <td class="p-rows col-input ${(bellIndex + 1) % 4 === 0
                            ? "b-l"
                            : ""
                        }"></td>
                    `;

                })
                .join("");


            return `
                <tr class="${index % 2 !== 0
                    ? "p-alternating-rows"
                    : ""
                }">

                    <td class="p-rows col-input b-l">
                        ${index + 1}
                    </td>

                    <td class="p-rows col-1">
                        ${student.firstName || ""}
                    </td>

                    <td class="p-rows col-2">
                        ${student.lastName || ""}
                    </td>

                    <td class="p-rows col-1 b-l">
                        ${student.studentId || ""}
                    </td>

                    ${cellsHtml}

                </tr>
            `;

        })
        .join("");


    // -----------------------------
    // Info
    // -----------------------------

    const inf = getInfo();

    const title =
        `${inf?.level || ""} ${inf?.schoolName || ""}`.trim();

    const className =
        `لیست دانش آموزان ${getClassName() || ""}`.trim();


    // -----------------------------
    // Fill Template
    // -----------------------------

    const html = fillDataInTemplate(template, {

        days: daysHtml,

        dates: datesHtml,

        bells: bellsHtml,

        title: title,

        class: className,

        rows: rowsHtml

    });


    // -----------------------------
    // Create DOM Object
    // -----------------------------

    const wrapper = document.createElement("div");

    wrapper.innerHTML = html.trim();

    const result = wrapper.firstElementChild;

    return result;
}

function getPersianDateParts(date) {
    const [year, month, day] = date.split("/").map(Number);

    return {
        year,
        month,
        day
    };
}