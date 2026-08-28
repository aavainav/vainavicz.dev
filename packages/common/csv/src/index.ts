/** Defines a column used to render an item's value as a field in a CSV export. */
export interface ICsvColumn<TData> {
    readonly title?: string;
    value(item: TData): string;
}

/** Escapes a value for inclusion as a single CSV field, quoting it if it contains a comma, quote, or newline. */
export function escapeCsvField(value: string): string {
    return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, "\"\"")}"` : value;
}

/** Builds the CSV header row from the provided columns. */
export function toCsvHeader<TData>(columns: Array<ICsvColumn<TData>>): string {
    return columns.map(column => escapeCsvField(column.title ?? "")).join(",");
}

/** Builds a single CSV row from an item using the provided columns. */
export function toCsvRow<TData>(item: TData, columns: Array<ICsvColumn<TData>>): string {
    return columns.map(column => escapeCsvField(column.value(item))).join(",");
}

/** Builds a complete CSV document (header + rows) from a set of items and columns. */
export function toCsv<TData>(items: Array<TData>, columns: Array<ICsvColumn<TData>>): string {
    return [toCsvHeader(columns), ...items.map(item => toCsvRow(item, columns))].join("\r\n");
}

/** Triggers a browser download of the given content as a file. */
export function downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/** Triggers a browser download of a CSV document. */
export function downloadCsv(content: string, filename: string): void {
    downloadFile(content, filename, "text/csv;charset=utf-8;");
}
