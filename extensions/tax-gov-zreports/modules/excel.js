// ==============================================================================
// KaderGo - Direct Excel (.xlsx) Generator with 1:1 KaderGo Formatting Standard
// Strict ECMA-376 OOXML compliance for universal Excel compatibility
// ==============================================================================

window.KaderGo = window.KaderGo || {};

(function () {
  'use strict';

  function escapeXml(str) {
    if (window.KaderGo.XlsxUtils && typeof window.KaderGo.XlsxUtils.escapeXml === 'function') {
      return window.KaderGo.XlsxUtils.escapeXml(str);
    }
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F\uFFFE\uFFFF]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function colIndexToLetter(idx) {
    let letter = '';
    let temp = idx;
    while (temp >= 0) {
      letter = String.fromCharCode((temp % 26) + 65) + letter;
      temp = Math.floor(temp / 26) - 1;
    }
    return letter;
  }

  const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font>
      <sz val="11"/>
      <color rgb="FF000000"/>
      <name val="Calibri"/>
      <family val="2"/>
    </font>
    <font>
      <b/>
      <sz val="11"/>
      <color rgb="FF000000"/>
      <name val="Calibri"/>
      <family val="2"/>
    </font>
  </fonts>
  <fills count="2">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color auto="1"/></left>
      <right style="thin"><color auto="1"/></right>
      <top style="thin"><color auto="1"/></top>
      <bottom style="thin"><color auto="1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="7">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">
      <alignment horizontal="left" vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">
      <alignment horizontal="right" vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="right" vertical="center"/>
    </xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
  <dxfs count="0"/>
  <tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleLight16"/>
</styleSheet>`;

  function buildXlsxData(data) {
    const { SimpleZip } = window.KaderGo.Zip;
    const XlsxUtils = window.KaderGo.XlsxUtils;
    const { COL_WIDTHS } = window.KaderGo.Config;

    const { headers, rows, periodLabel } = data;
    const numRows = rows.length;
    const lastRow = numRows + 1;
    const summaryRowIndex = numRows + 2;
    const lastColLetter = colIndexToLetter(Math.max(0, headers.length - 1));

    const zip = new SimpleZip();
    const sst = XlsxUtils.createSharedStringsBuilder();

    // Column widths
    let colsXml = '<cols>\n';
    for (let i = 0; i < headers.length; i++) {
      const w = (COL_WIDTHS[i] && COL_WIDTHS[i].width) || 17.86;
      colsXml += `    <col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>\n`;
    }
    colsXml += '  </cols>';

    let sheetDataXml = '<sheetData>\n';

    // Row 1: Headers (ht="45" customHeight="1")
    sheetDataXml += `    <row r="1" ht="45" customHeight="1">\n`;
    for (let c = 0; c < headers.length; c++) {
      const colLetter = colIndexToLetter(c);
      const idx = sst.add(headers[c]);
      sheetDataXml += `      <c r="${colLetter}1" s="1" t="s"><v>${idx}</v></c>\n`;
    }
    sheetDataXml += `    </row>\n`;

    // Track column sums for summary row cached <v> values (cols E.. -> index >= 4)
    const colSums = new Array(headers.length).fill(0);

    // Data rows (ht="15" customHeight="1")
    for (let i = 0; i < rows.length; i++) {
      const rNum = i + 2;
      const r = rows[i];
      sheetDataXml += `    <row r="${rNum}" ht="15" customHeight="1">\n`;
      for (let c = 0; c < r.length; c++) {
        const colLetter = colIndexToLetter(c);
        const val = r[c];
        if (c === 0) {
          const idx = sst.add(val);
          sheetDataXml += `      <c r="${colLetter}${rNum}" s="2" t="s"><v>${idx}</v></c>\n`;
        } else if (c >= 1 && c <= 3) {
          if (typeof val === 'number' && !isNaN(val)) {
            sheetDataXml += `      <c r="${colLetter}${rNum}" s="3"><v>${val}</v></c>\n`;
          } else {
            const idx = sst.add(val);
            sheetDataXml += `      <c r="${colLetter}${rNum}" s="3" t="s"><v>${idx}</v></c>\n`;
          }
        } else {
          const num = typeof val === 'number' ? val : parseFloat(String(val).replace(/\s+/g, '').replace(',', '.'));
          if (!isNaN(num)) {
            colSums[c] += num;
            sheetDataXml += `      <c r="${colLetter}${rNum}" s="4"><v>${num}</v></c>\n`;
          } else {
            const idx = sst.add(val);
            sheetDataXml += `      <c r="${colLetter}${rNum}" s="4" t="s"><v>${idx}</v></c>\n`;
          }
        }
      }
      sheetDataXml += `    </row>\n`;
    }

    // Summary row (A:D merged, SUM formula + cached value)
    const periodLabelIdx = sst.add(periodLabel || 'оборот');
    sheetDataXml += `    <row r="${summaryRowIndex}" ht="15" customHeight="1">\n`;
    sheetDataXml += `      <c r="A${summaryRowIndex}" s="5" t="s"><v>${periodLabelIdx}</v></c>\n`;
    sheetDataXml += `      <c r="B${summaryRowIndex}" s="5"/>\n`;
    sheetDataXml += `      <c r="C${summaryRowIndex}" s="5"/>\n`;
    sheetDataXml += `      <c r="D${summaryRowIndex}" s="5"/>\n`;

    for (let c = 4; c < headers.length; c++) {
      const colLetter = colIndexToLetter(c);
      if (numRows > 0) {
        const roundedSum = Math.round(colSums[c] * 100) / 100;
        sheetDataXml += `      <c r="${colLetter}${summaryRowIndex}" s="6"><f>SUM(${colLetter}2:${colLetter}${lastRow})</f><v>${roundedSum}</v></c>\n`;
      } else {
        sheetDataXml += `      <c r="${colLetter}${summaryRowIndex}" s="6"><v>0</v></c>\n`;
      }
    }
    sheetDataXml += `    </row>\n`;
    sheetDataXml += `  </sheetData>`;

    const mergeXml = `<mergeCells count="1">
    <mergeCell ref="A${summaryRowIndex}:D${summaryRowIndex}"/>
  </mergeCells>`;

    const orientation = numRows > 40 ? 'portrait' : 'landscape';
    const fitToHeight = numRows > 40 ? '0' : '1';

    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="A1:${lastColLetter}${summaryRowIndex}"/>
  <sheetViews>
    <sheetView tabSelected="1" workbookViewId="0">
      <selection activeCell="A1" sqref="A1"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  ${colsXml}
  ${sheetDataXml}
  ${mergeXml}
  <pageMargins left="0.25" right="0.25" top="0.5" bottom="0.5" header="0.3" footer="0.3"/>
  <pageSetup paperSize="9" orientation="${orientation}" fitToWidth="1" fitToHeight="${fitToHeight}" horizontalDpi="300" verticalDpi="300"/>
</worksheet>`;

    XlsxUtils.addCommonPackageParts(zip, {
      sheetName: 'Оборот',
      stylesXml: STYLES_XML,
      sharedStringsXml: sst.toXml(sheetXml),
      sheetXml
    });

    const uint8 = zip.toUint8Array();
    const blob = (typeof Blob !== 'undefined')
      ? new Blob([uint8], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      : null;

    return { uint8, blob };
  }

  window.KaderGo.Excel = {
    escapeXml,
    buildXlsxData
  };
})();
