# MeduX

**افزونه‌ای برای ساده‌تر کردن برخی کارهای روزمره در سامانه سیدا**  
نسخه: `0.2.1` · مرورگر هدف: Google Chrome · شناسه فنی: Chrome Extension Manifest V3

**مخزن GitHub:** https://github.com/MrUncoX/MeduX  
**دانلود آخرین بسته نصب:** https://github.com/MrUncoX/MeduX/releases/latest  
**صفحه معرفی پروژه:** https://mruncox.github.io/MeduX/

MeduX مجموعه‌ای از ابزارهای کمکی است که پس از نصب، امکاناتی را به بعضی صفحه‌های سامانه سیدا اضافه می‌کند. این افزونه برای کاربران مجاز سامانه طراحی شده است و جایگزین امکانات رسمی یا سامانه اصلی نیست.

> **نکته مهم:** افزونه در نسخه فعلی فقط برای نشانی `https://sida.medu.ir/` تنظیم شده است. اگر از نشانی یا نسخه دیگری از سامانه استفاده می‌کنید، ممکن است افزونه اجرا نشود.

## فهرست

- [امکانات افزونه](#امکانات-افزونه)
- [راهنمای نصب ساده در Chrome](#راهنمای-نصب-ساده-در-chrome)
- [روش استفاده](#روش-استفاده)
- [رفع مشکلات رایج](#رفع-مشکلات-رایج)
- [حریم خصوصی و امنیت اطلاعات](#حریم-خصوصی-و-امنیت-اطلاعات)
- [محدودیت‌ها](#محدودیتها)
- [فناوری‌ها](#فناوریها)
- [توسعه‌دهنده و مجوز](#توسعهدهنده-و-مجوز)

## امکانات افزونه

### ۱. استخراج اطلاعات دانش‌آموزان

در صفحه جست‌وجوی دانش‌آموزان سامانه، دکمه **استخراج** به بخش ابزارهای جدول اضافه می‌شود. با استفاده از آن می‌توانید پنجره خروجی را باز کنید، فیلدهای موردنیاز را انتخاب کنید و اطلاعات رکوردهای در دسترس جدول را دریافت کنید.

### ۲. انتخاب فیلدهای خروجی

لازم نیست تمام اطلاعات موجود در جدول را خروجی بگیرید. در پنجره استخراج، فیلدهایی را که نیاز دارید انتخاب کنید تا فایل نهایی فقط شامل همان ستون‌ها باشد. این قابلیت به مرتب‌تر شدن فایل و کاهش انتشار اطلاعات غیرضروری کمک می‌کند.

### ۳. دریافت خروجی CSV و Excel

اطلاعات انتخاب‌شده در دو قالب قابل دریافت هستند:

- **CSV:** فایل متنی جدولی که با نرم‌افزارهایی مانند Excel قابل باز کردن است. برای سازگاری بهتر با متن فارسی، نشانگر UTF-8 BOM در ابتدای فایل قرار می‌گیرد.
- **XLSX:** فایل استاندارد Excel با عنوان ستون‌ها و تنظیم خودکار عرض ستون‌ها.

نام فایل خروجی به‌صورت خودکار و همراه تاریخ و ساعت ساخته می‌شود.

### ۴. افزایش گزینه تعداد ردیف‌های جدول

در صفحه جست‌وجوی دانش‌آموزان، گزینه‌های **۵۰۰** و **۱۰۰۰** به انتخاب تعداد ردیف‌های قابل نمایش در صفحه اضافه می‌شوند. این گزینه‌ها از کنترل صفحه‌بندی جدول استفاده می‌کنند؛ دریافت واقعی این تعداد رکورد به پشتیبانی و پاسخ سامانه بستگی دارد.

### ۵. ساخت کارت دانش‌آموز و نسخه چاپی

در همان صفحه جست‌وجوی دانش‌آموزان، دکمه **کارت شناسایی** امکان آماده‌سازی کارت‌های دانش‌آموزان موجود در جدول را فراهم می‌کند. کارت‌ها با اطلاعاتی مانند نام و نام خانوادگی، کد ملی، نام پدر، پایه یا رشته و شماره کارت قالب‌بندی می‌شوند و در پنجره چاپ مرورگر نمایش داده می‌شوند. اطلاعاتی که در دسترس نباشند ممکن است در کارت خالی بمانند.

### ۶. تهیه لیست هفتگی کلاس

در صفحه کلاس‌های مدرسه، دکمه **لیست هفتگی** جدولی برای ثبت برنامه یا وضعیت هفتگی دانش‌آموزان کلاس آماده می‌کند. جدول شامل نام دانش‌آموزان، کد ملی، روزهای هفته و چهار نوبت برای هر روز است و برای چاپ آماده می‌شود.

### ۷. تهیه لیست ماهانه کلاس

دکمه **لیست ماهانه** در صفحه کلاس‌ها، جدولی برای ثبت وضعیت دانش‌آموزان در طول چهار هفته آماده می‌کند. جدول شامل مشخصات دانش‌آموزان و خانه‌های خالی برای ثبت اطلاعات روزانه است و از طریق پنجره چاپ مرورگر قابل چاپ خواهد بود.

### ۸. رابط فارسی و راست‌چین

پنجره افزونه و ابزارهای اضافه‌شده با متن فارسی و چیدمان راست‌چین طراحی شده‌اند.

---

## راهنمای نصب ساده در Chrome

نصب این نسخه از افزونه از طریق حالت توسعه‌دهنده Chrome انجام می‌شود. لازم نیست برنامه‌نویس باشید؛ مراحل زیر را به‌ترتیب انجام دهید.

### مرحله اول: دانلود افزونه

۱. به [صفحه انتشارهای MeduX](https://github.com/MrUncoX/MeduX/releases/latest) بروید.  
۲. در بخش **Assets** فایل `MeduX-v0.2.1.zip` را دانلود کنید. این فایل بسته آماده نصب است.  
۳. اگر فایل ZIP در بخش Assets نبود، از صفحه [مخزن GitHub](https://github.com/MrUncoX/MeduX) روی دکمه سبز **Code** کلیک کنید و **Download ZIP** را انتخاب کنید.  
۴. منتظر بمانید فایل ZIP دانلود شود.

### مرحله دوم: خارج کردن فایل از حالت فشرده

۱. پوشه **Downloads** یا «بارگیری‌ها» را در رایانه باز کنید.  
۲. فایل ZIP دانلودشده مربوط به افزونه را پیدا کنید.  
۳. روی فایل راست‌کلیک کنید و گزینه **Extract All...** یا **استخراج همه** را بزنید.  
۴. روی **Extract** یا **استخراج** کلیک کنید.

اکنون یک پوشه معمولی در اختیار دارید. وارد آن شوید. اگر داخل آن پوشه دیگری با نام پروژه وجود دارد، وارد همان پوشه شوید؛ پوشه درست، پوشه‌ای است که فایل `manifest.json` مستقیماً داخل آن قرار دارد.

### مرحله سوم: باز کردن صفحه افزونه‌های Chrome

۱. مرورگر **Google Chrome** را باز کنید.  
۲. روی نوار آدرس بالای مرورگر کلیک کنید.  
۳. عبارت زیر را دقیقاً وارد کنید و کلید Enter را بزنید:

```text
chrome://extensions
```

### مرحله چهارم: فعال کردن Developer mode

در صفحه‌ای که باز می‌شود، گزینه **Developer mode** یا «حالت توسعه‌دهنده» را در قسمت بالای سمت راست صفحه پیدا کنید و کلید آن را روشن کنید.

با روشن شدن این گزینه، چند دکمه جدید در بالای صفحه ظاهر می‌شوند.

### مرحله پنجم: بارگذاری افزونه

۱. روی دکمه **Load unpacked** یا «بارگذاری بسته‌بندی‌نشده» کلیک کنید.  
۲. پنجره انتخاب پوشه باز می‌شود. به محلی بروید که در مرحله دوم فایل ZIP را از حالت فشرده خارج کردید.  
۳. پوشه‌ای را انتخاب کنید که فایل `manifest.json` داخل آن است. خود فایل را انتخاب نکنید؛ باید پوشه را انتخاب کنید.  
۴. روی **Select Folder** یا «انتخاب پوشه» کلیک کنید.

اگر مراحل درست انجام شده باشد، کارت افزونه **MeduX** در صفحه افزونه‌ها نمایش داده می‌شود. نصب تمام شد.

### مرحله ششم: استفاده از افزونه

۱. یک زبانه جدید باز کنید و وارد [سامانه سیدا](https://sida.medu.ir/) شوید.  
۲. با حساب کاربری مجاز خود وارد سامانه شوید.  
۳. به صفحه جست‌وجوی دانش‌آموزان یا صفحه کلاس‌ها بروید.  
۴. دکمه‌های افزوده‌شده توسط افزونه را در بخش ابزارهای جدول پیدا کنید.

**توجه:** افزونه فقط روی صفحه‌های پشتیبانی‌شده در دامنه سیدا فعال می‌شود. اگر سامانه از قبل باز بوده، پس از نصب صفحه سیدا را یک بار Refresh کنید.

## روش استفاده

### استخراج و دریافت فایل

۱. وارد صفحه جست‌وجوی دانش‌آموزان شوید.  
۲. در صورت نیاز تعداد ردیف‌های جدول را از گزینه‌های موجود تغییر دهید.  
۳. روی **استخراج** کلیک کنید.  
۴. فیلدهایی را که لازم دارید انتخاب کنید.  
۵. قالب CSV یا XLSX را انتخاب و عملیات دریافت خروجی را اجرا کنید.  
۶. فایل دانلودشده را در محل امن نگهداری کنید.

### ساخت کارت دانش‌آموز

۱. وارد صفحه **مشخصات کلی دانش‌آموزان** شوید و اطلاعات کلاس یا دانش‌آموزان موردنظر را در جدول نمایش دهید.
۲. اگر می‌خواهید برای تعداد مشخصی از دانش‌آموزان کارت صادر کنید (برای مثال، فقط دانش‌آموزان کلاس هفتم)، از فیلترهای بالای جدول در صفحه **مشخصات کلی دانش‌آموزان** استفاده کنید تا فقط دانش‌آموزان موردنظر نمایش داده شوند.
۳. روی **کارت شناسایی** کلیک کنید.
۴. پس از آماده شدن صفحه چاپ، چاپگر یا گزینه **Save as PDF** مرورگر را انتخاب کنید.

### ساخت لیست هفتگی یا ماهانه

۱. وارد صفحه کلاس‌های مدرسه شوید.  
۲. کلاس موردنظر را انتخاب کنید تا فهرست دانش‌آموزان آن نمایش داده شود.  
۳. روی **لیست هفتگی** یا **لیست ماهانه** کلیک کنید.  
۴. در پنجره چاپ، چاپگر یا **Save as PDF** را انتخاب کنید.

## رفع مشکلات رایج

**افزونه در صفحه سیدا هیچ دکمه‌ای نشان نمی‌دهد.**

- مطمئن شوید نشانی سامانه `https://sida.medu.ir/` است.
- پس از نصب، صفحه سیدا را Refresh کنید.
- مطمئن شوید افزونه در `chrome://extensions` فعال است.
- وارد صفحه جست‌وجوی دانش‌آموزان یا صفحه کلاس‌ها شوید؛ دکمه‌ها در همه صفحه‌های سامانه نمایش داده نمی‌شوند.

**Chrome پوشه را قبول نمی‌کند یا خطای Manifest می‌دهد.**

- ZIP را کامل Extract کنید؛ فایل ZIP را مستقیماً انتخاب نکنید.
- پوشه‌ای را انتخاب کنید که فایل `manifest.json` مستقیماً درون آن است.
- نام فایل نباید به‌صورت `manifest.json.txt` تغییر کرده باشد.

**خروجی شامل همه دانش‌آموزان مورد انتظار نیست.**

استخراج اطلاعات از داده‌های موجود در جدول فعلی سامانه انجام می‌شود. ابتدا از بارگذاری و نمایش رکوردهای موردنظر در خود سامانه مطمئن شوید. انتخاب ۵۰۰ یا ۱۰۰۰ ردیف نیز تضمین نمی‌کند که سرور حتماً همان تعداد رکورد را برگرداند.

**صفحه چاپ باز نمی‌شود.**

اجازه باز شدن پنجره‌های جدید (Pop-ups) برای سامانه را در تنظیمات Chrome بررسی کنید و دوباره دکمه چاپ را بزنید.

## حریم خصوصی و امنیت اطلاعات

- این افزونه برای کار با اطلاعاتی طراحی شده است که کاربر پس از ورود مجاز به سامانه سیدا در صفحه‌های پشتیبانی‌شده مشاهده می‌کند.
- قابلیت‌های خروجی، داده‌های جدول را در مرورگر پردازش می‌کنند و فایل را برای دانلود به رایانه کاربر می‌سازند. این پروژه برای قابلیت‌های توضیح‌داده‌شده به حساب کاربری جداگانه یا سرور اختصاصی خود نیاز ندارد.
- فایل‌های خروجی ممکن است شامل اطلاعات هویتی و شخصی دانش‌آموزان باشند. آن‌ها را در GitHub عمومی، پیام‌رسان‌ها، فضای ابری عمومی یا رایانه‌های مشترک قرار ندهید؛ مگر آنکه مجوز و سازوکار حفاظت مناسب وجود داشته باشد.
- فقط اطلاعاتی را استخراج کنید که برای انجام وظیفه و با مجوز لازم به آن‌ها نیاز دارید.
- پیش از چاپ، ارسال یا استفاده اداری از خروجی‌ها، صحت اطلاعات را با سامانه اصلی تطبیق دهید.

## محدودیت‌ها

- نسخه فعلی برای Google Chrome و دامنه `sida.medu.ir` تنظیم شده است.
- عملکرد افزونه به ساختار صفحات، جدول‌ها و داده‌هایی وابسته است که سامانه سیدا در اختیار مرورگر قرار می‌دهد. تغییرات سامانه ممکن است باعث از کار افتادن بخشی از قابلیت‌ها شود.
- استخراج، اطلاعات قابل دسترس در جدول فعلی را می‌خواند؛ این کار به معنی دریافت خودکار تمام نتایج جست‌وجو از سرور نیست.
- گزینه‌های ۵۰۰ و ۱۰۰۰ فقط به کنترل تعداد ردیف‌های جدول اضافه می‌شوند و تضمین‌کننده محدودیت یا پاسخ سمت سرور نیستند.
- کیفیت و کامل بودن کارت‌ها و لیست‌های چاپی به کامل بودن اطلاعات نمایش‌داده‌شده در سامانه بستگی دارد.
- این نسخه از افزونه در Chrome Web Store منتشر نشده است و با روش **Load unpacked** نصب می‌شود. پس از حذف پوشه افزونه از رایانه، Chrome دیگر نمی‌تواند آن را بارگذاری کند.
- این پروژه مستقل و غیررسمی است و وابستگی، نمایندگی یا تأیید رسمی وزارت آموزش‌وپرورش یا سامانه سیدا را ادعا نمی‌کند.

## فناوری‌ها

- JavaScript (Vanilla JS / ES6+)
- Chrome Extension Manifest V3
- HTML5 و CSS3
- Kendo UI Grid و jQuery موجود در محیط سامانه سیدا
- SheetJS برای ساخت فایل‌های XLSX
- MutationObserver برای تشخیص تغییرات پویای صفحه

## توسعه‌دهنده و مجوز

**میثاق موسویان (Misagh Mousavian)**  
مدرس و توسعه‌دهنده

نسخه فعلی: `0.2.1`

مجوز استفاده و بازنشر: در این مخزن مجوز متن‌باز مشخصی اعلام نشده است. تا زمان افزودن فایل LICENSE، حقوق قانونی کد و اجزای آن محفوظ است؛ عمومی بودن مخزن به‌تنهایی به معنی مجاز بودن کپی، تغییر یا بازنشر نیست.

---

# MeduX (English)

**A Chrome extension that simplifies selected everyday tasks in the SIDA school management portal.**  
Version: `0.2.1` · Target browser: Google Chrome · Platform: Chrome Extension Manifest V3

**GitHub repository:** https://github.com/MrUncoX/MeduX  
**Latest install package:** https://github.com/MrUncoX/MeduX/releases/latest  
**Project landing page:** https://mruncox.github.io/MeduX/

MeduX adds a set of convenience tools to supported pages of the SIDA portal. It is intended for authorized users and does not replace the official portal or its built-in features.

> **Important:** This version is configured specifically for `https://sida.medu.ir/`. It may not work on a different SIDA address or deployment.

## Table of contents

- [Features](#features)
- [Easy installation in Chrome](#easy-installation-in-chrome)
- [How to use](#how-to-use)
- [Troubleshooting](#troubleshooting)
- [Privacy and data security](#privacy-and-data-security)
- [Limitations](#limitations)
- [Technology](#technology)
- [Developer and license](#developer-and-license)

## Features

### 1. Extract student records

On the SIDA student search page, the extension adds an **Extract** button to the grid tools. It opens an export dialog where you can choose the fields you need and export the records currently available in the grid.

### 2. Choose export fields

You do not have to export every available field. Select only the columns required for your task. The generated file contains the selected fields, helping keep the output focused and reducing unnecessary data sharing.

### 3. Export to CSV and Excel

Selected records can be downloaded in two formats:

- **CSV:** A tabular text file that can be opened in applications such as Microsoft Excel. A UTF-8 BOM is added to improve Persian text compatibility.
- **XLSX:** A standard Excel workbook with column headings and automatically adjusted column widths.

The extension automatically generates a filename containing the date and time.

### 4. Additional grid page-size options

The student search grid receives additional **500** and **1,000** page-size options. These options use the portal's existing grid pagination control. The actual number of returned records depends on the portal and its server response.

### 5. Generate student cards and print them

The **Student Card** button on the student search page prepares printable student cards for records available in the grid. Depending on the available data, cards can include the student's name, national ID, father's name, grade or major, and a card/seat number. The cards are opened in the browser's print view. Missing source data may result in blank fields.

### 6. Generate weekly class lists

On the school classes page, the **Weekly List** button creates a printable table for the selected class. It includes student names, national IDs, weekdays, and four period cells for each day.

### 7. Generate monthly class lists

The **Monthly List** button creates a four-week tracking table for the selected class, including student information and blank cells for daily records. The result can be printed using the browser's print dialog.

### 8. Persian right-to-left interface

The extension popup and injected tools use Persian labels and right-to-left layouts.

---

## Easy installation in Chrome

This version is installed through Chrome's Developer mode. You do not need programming experience. Follow these steps in order.

### Step 1: Download the extension

1. Open the [MeduX Releases page](https://github.com/MrUncoX/MeduX/releases/latest).
2. Under **Assets**, download `MeduX-v0.2.1.zip`. This is the ready-to-install package.
3. If the ZIP is not available under Assets yet, open the [GitHub repository](https://github.com/MrUncoX/MeduX), click the green **Code** button, and select **Download ZIP**.
4. Wait for the ZIP file to finish downloading.

### Step 2: Extract the ZIP file

1. Open your computer's **Downloads** folder.
2. Find the downloaded extension ZIP file.
3. Right-click it and choose **Extract All...**.
4. Click **Extract**.

Open the extracted folder. If it contains another project folder, open that folder too. The correct folder is the one in which `manifest.json` is directly visible.

### Step 3: Open Chrome's Extensions page

1. Open **Google Chrome**.
2. Click the address bar at the top.
3. Type the following address and press Enter:

```text
chrome://extensions
```

### Step 4: Turn on Developer mode

Find the **Developer mode** switch near the top-right corner of the page and turn it on.

Some additional buttons will appear at the top of the page.

### Step 5: Load the extension

1. Click **Load unpacked**.
2. In the folder picker, navigate to the folder where you extracted the ZIP file.
3. Select the folder that directly contains `manifest.json`. Do not select the manifest file itself.
4. Click **Select Folder**.

If the installation succeeds, a **MeduX** card will appear on the Extensions page. The extension is now installed.

### Step 6: Start using it

1. Open a new Chrome tab and visit [SIDA](https://sida.medu.ir/).
2. Sign in with your authorized account.
3. Open the student search page or the school classes page.
4. Look for the additional buttons in the grid tools area.

**Note:** The extension only runs on supported pages under the configured SIDA domain. If SIDA was already open during installation, refresh that tab once.

## How to use

### Export student records

1. Open the student search page.
2. If necessary, change the number of rows displayed in the grid.
3. Click **Extract**.
4. Select the fields you need.
5. Choose CSV or XLSX and start the export.
6. Store the downloaded file securely.

### Generate student cards

1. Open the **Student Overview** page and display the required class or students in the grid.
2. To issue cards for a specific group (for example, only Grade 7 students), use the filters above the grid on the **Student Overview** page so that only the required students are displayed.
3. Click **Student Card**.
4. When the print view opens, select a printer or choose **Save as PDF**.

### Generate weekly or monthly class lists

1. Open the school classes page.
2. Select the required class and wait for its student list to appear.
3. Click **Weekly List** or **Monthly List**.
4. In the print dialog, select a printer or **Save as PDF**.

## Troubleshooting

**No extension buttons appear in SIDA.**

- Make sure the address is `https://sida.medu.ir/`.
- Refresh the SIDA tab after installation.
- Make sure the extension is enabled at `chrome://extensions`.
- Open a supported page. The buttons are not available on every SIDA page.

**Chrome rejects the folder or reports a manifest error.**

- Extract the ZIP file first; do not select the ZIP archive itself.
- Select the folder that directly contains `manifest.json`.
- Make sure the file has not been renamed to `manifest.json.txt`.

**The export does not contain all expected students.**

The exporter reads records available in the current grid. Make sure the required records have been loaded and displayed by SIDA. Choosing 500 or 1,000 rows does not guarantee that the server will return that many records.

**The print page does not open.**

Check whether pop-ups are allowed for the SIDA website in Chrome, then click the print button again.

## Privacy and data security

- The extension is designed to work with information visible to an authorized user on supported SIDA pages.
- The described export features process the grid data in the browser and create downloadable files on the user's computer. The project does not require a separate account or a dedicated project server for these features.
- Exported files may contain students' personal and identifying information. Do not upload them to a public GitHub repository, messaging service, public cloud storage, or shared computer unless appropriate authorization and safeguards are in place.
- Export only the information required for your authorized work.
- Verify generated files against the official portal before printing, sharing, or using them for administrative purposes.

## Limitations

- This version targets Google Chrome and the `sida.medu.ir` domain.
- The extension depends on SIDA's page structure, grids, and data exposed to the browser. Portal updates may affect some features.
- Extraction reads records available in the current grid; it does not automatically retrieve every matching record directly from the server.
- The 500 and 1,000 options add page-size choices but cannot guarantee server-side limits or results.
- The completeness of printable cards and lists depends on the data available in SIDA.
- This version is not distributed through the Chrome Web Store. It is installed using **Load unpacked**. If the extension folder is deleted from your computer, Chrome will no longer be able to load it.
- This is an independent, unofficial project. It is not affiliated with or endorsed by Iran's Ministry of Education or the SIDA portal.

## Technology

- JavaScript (Vanilla JS / ES6+)
- Chrome Extension Manifest V3
- HTML5 and CSS3
- Kendo UI Grid and jQuery provided by the SIDA portal
- SheetJS for XLSX generation
- MutationObserver for detecting dynamic page changes

## Developer and license

**Misagh Mousavian**  
Educator and Developer

Current version: `0.2.1`

License: No open-source license has been declared in this repository. Until a LICENSE file is added, all rights to the code and its components are reserved. Making the repository public does not, by itself, grant permission to copy, modify, or redistribute the project.

## ارتباط با ما

اگر شما از معاونین یا مدیران مدارس هستید و در استفاده از این ابزار با مشکلی روبه‌رو شده‌اید، ایده‌ای برای ساده‌تر شدن فعالیت‌های خود دارید یا مایلید ابزار دیگری به این بخش اضافه شود، لطفاً از طریق کانال‌های ارتباطی زیر با ما در تماس باشید:

- **ایتا:** https://eitaa.com/pars_pardazan
- **تلگرام:** https://t.me/pars_pardazan

## Contact us

If you are a school vice-principal or principal and have encountered an issue, have an idea to make your work easier, or would like another tool to be added to this section, please contact us through the following channels:

- **Eitaa:** https://eitaa.com/pars_pardazan
- **Telegram:** https://t.me/pars_pardazan
