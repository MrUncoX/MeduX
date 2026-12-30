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
        label: "مسیر تصویر دانش‌آموز"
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

const EXTRA_SIZES = ["500", "1000"];

export {OTHER_FIELDS,BASIC_FIELDS,EXTRA_SIZES}