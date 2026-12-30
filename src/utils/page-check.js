"use strict";

(function () {

    window.MEDUX = window.MEDUX || {};

    window.MEDUX.isStudentSearchPage = function () {
        return window.location.hash === "#/studentSearch";
    };

})();