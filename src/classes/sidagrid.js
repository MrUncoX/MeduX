class SidaGrid {
    constructor(selector = ".main-grid") {
        this.selector = selector;
    }

    /**
     * دریافت Kendo Grid
     */
    getGrid() {
        if (!window.jQuery) {
            return null;
        }

        const gridElement = window.jQuery(this.selector);

        if (!gridElement.length) {
            return null;
        }

        const grid = gridElement.data("kendoGrid");

        if (!grid) {
            return null;
        }

        return grid;
    }

    /**
     * دریافت DataSource Data
     * خروجی اصلی Kendo ممکن است ObservableArray باشد.
     */
    getData() {
        const grid = this.getGrid();

        if (!grid || !grid.dataSource) {
            return null;
        }

        return grid.dataSource.data();
    }

    /**
     * تبدیل هر نوع داده قابل تبدیل به آرایه
     *
     * null / undefined  -> []
     * Array             -> همان Array
     * Kendo ObservableArray -> Array معمولی
     * Object            -> [Object]
     * سایر موارد         -> [value]
     */
    toArray(data) {
        if (data == null) {
            return [];
        }

        if (Array.isArray(data)) {
            return data;
        }

        if (typeof data.toJSON === "function") {
            const jsonData = data.toJSON();

            if (Array.isArray(jsonData)) {
                return jsonData;
            }

            if (jsonData != null) {
                return [jsonData];
            }

            return [];
        }

        if (typeof data[Symbol.iterator] === "function") {
            try {
                return Array.from(data);
            } catch (error) {
                return [data];
            }
        }

        return [data];
    }

    /**
     * دریافت اطلاعات Grid به صورت Array معمولی
     */
    getArray() {
        const data = this.getData();

        if (data == null) {
            return [];
        }

        return this.toArray(data);
    }

    /**
     * تبدیل داده دلخواه به JSON Object
     *
     * توجه:
     * خروجی این متد String نیست.
     * خروجی یک Object یا Array استاندارد JavaScript است.
     */
    toJSON(data) {
        if (data == null) {
            return null;
        }

        if (typeof data.toJSON === "function") {
            return data.toJSON();
        }

        if (Array.isArray(data)) {
            return data.map(item => {
                if (item && typeof item.toJSON === "function") {
                    return item.toJSON();
                }

                return item;
            });
        }

        if (typeof data === "object") {
            try {
                return JSON.parse(JSON.stringify(data));
            } catch (error) {
                return data;
            }
        }

        return data;
    }

    /**
     * دریافت Grid Data به صورت JSON Object/Array
     */
    getJSON() {
        const data = this.getData();

        if (data == null) {
            return null;
        }

        return this.toJSON(data);
    }

    /**
     * تبدیل داده دلخواه به JSON String
     */
    toJSONString(data) {
        if (data == null) {
            return null;
        }

        try {
            return JSON.stringify(data);
        } catch (error) {
            console.error("SidaGrid.toJSONString:", error);
            return null;
        }
    }

    /**
     * دریافت Grid Data به صورت JSON String
     */
    getJSONString() {
        const data = this.getData();

        if (data == null) {
            return null;
        }

        return this.toJSONString(this.toJSON(data));
    }

    /**
     * تعداد داده‌ها
     */
    getCount() {
        const data = this.getData();

        if (data == null) {
            return 0;
        }

        if (typeof data.length === "number") {
            return data.length;
        }

        return this.toArray(data).length;
    }

    /**
     * بررسی وجود داده
     */
    hasData() {
        return this.getCount() > 0;
    }
}