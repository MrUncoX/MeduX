"use strict";
document.documentElement.dataset.printCss =
    chrome.runtime.getURL("styles/print.css");
document.documentElement.dataset.studentCardTemplate =
    chrome.runtime.getURL("styles/templates/student-card.html");
document.documentElement.dataset.monthlyScheduleTemplate =
    chrome.runtime.getURL("styles/templates/monthly-schedule.html");
document.documentElement.dataset.weeklyScheduleTemplate =
    chrome.runtime.getURL("styles/templates/weekly-schedule.html");