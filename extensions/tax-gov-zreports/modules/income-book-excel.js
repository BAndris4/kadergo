// ==============================================================================
// KaderGo - Income Book (.xlsx) Generator (Книга обліку доходів єдиний)
// 1:1 Replica of official Ukrainian single tax income ledger (strict ECMA-376)
// ==============================================================================

window.KaderGo = window.KaderGo || {};

(function () {
  'use strict';

  const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="_-* #,##0.00_-;\\-* #,##0.00_-;_-* &quot;-&quot;??_-;_-@_-"/><numFmt numFmtId="168" formatCode="_-* #,##0.00\\ _₴_-;\\-* #,##0.00\\ _₴_-;_-* &quot;-&quot;??\\ _₴_-;_-@_-"/></numFmts><fonts count="8"><font><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/><family val="2"/></font><font><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="10"/><color rgb="FF000000"/><name val="Arial"/><family val="2"/></font><font><sz val="10"/><color rgb="FF000000"/><name val="Arial"/><family val="2"/></font><font><b/><sz val="14"/><color rgb="FF000000"/><name val="Calibri"/><family val="2"/></font><font><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><color rgb="FF000000"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><color rgb="FF000000"/><name val="Arial"/><family val="2"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFFF00"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFC000"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF92D050"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="10"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color indexed="64"/></left><right style="thin"><color indexed="64"/></right><top style="thin"><color indexed="64"/></top><bottom style="thin"><color indexed="64"/></bottom><diagonal/></border><border><left/><right style="thin"><color indexed="64"/></right><top style="thin"><color indexed="64"/></top><bottom/><diagonal/></border><border><left/><right style="thin"><color indexed="64"/></right><top/><bottom/><diagonal/></border><border><left/><right style="thin"><color indexed="64"/></right><top/><bottom style="thin"><color indexed="64"/></bottom><diagonal/></border><border><left style="thin"><color indexed="64"/></left><right style="thin"><color indexed="64"/></right><top style="thin"><color indexed="64"/></top><bottom/><diagonal/></border><border><left style="thin"><color indexed="64"/></left><right style="thin"><color indexed="64"/></right><top/><bottom/><diagonal/></border><border><left style="thin"><color indexed="64"/></left><right style="thin"><color indexed="64"/></right><top/><bottom style="thin"><color indexed="64"/></bottom><diagonal/></border><border><left style="thin"><color indexed="64"/></left><right/><top style="thin"><color indexed="64"/></top><bottom style="thin"><color indexed="64"/></bottom><diagonal/></border><border><left/><right style="thin"><color indexed="64"/></right><top style="thin"><color indexed="64"/></top><bottom style="thin"><color indexed="64"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="35"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="2" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="2" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="5" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="6" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="7" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center"/></xf><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="2" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="3" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="4" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" wrapText="1"/></xf><xf numFmtId="164" fontId="4" fillId="3" borderId="8" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf><xf numFmtId="164" fontId="4" fillId="3" borderId="9" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf><xf numFmtId="0" fontId="6" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="2" fontId="6" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="2" fontId="1" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1"/></xf><xf numFmtId="2" fontId="1" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="0" borderId="6" xfId="0" applyFont="1" applyBorder="1"/><xf numFmtId="0" fontId="6" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="2" fontId="6" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf><xf numFmtId="2" fontId="6" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf><xf numFmtId="0" fontId="6" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="164" fontId="6" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="164" fontId="6" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles><dxfs count="0"/><tableStyles count="0" defaultTableStyle="TableStyleMedium2" defaultPivotStyle="PivotStyleLight16"/></styleSheet>`;

  /**
   * Generates a 1:1 replica of "Книга обліку доходів єдиний за {year} рік.xlsx"
   * @param {Object} params
   * @param {number|string} params.year - e.g. 2026
   * @param {Object} params.monthlyData - Map of month number (1..12) to { sales: number, returns: number }
   * @param {boolean} [params.includeQuarters=true]
   * @param {string|number|null} [params.fopGroup=null]
   * @param {string} [params.taxpayerName='']
   * @param {string} [params.taxpayerCode='']
   * @returns {{ uint8: Uint8Array, blob: Blob|null, fileName: string, surname: string }}
   */
  function buildIncomeBookXlsxData({ year, monthlyData = {}, includeQuarters = true, fopGroup = null, taxpayerName = '', taxpayerCode = '' }) {
    const { SimpleZip } = window.KaderGo.Zip;
    const XlsxUtils = window.KaderGo.XlsxUtils;
    const zip = new SimpleZip();
    const strYear = String(year);
    const yrNum = parseInt(strYear, 10) || new Date().getFullYear();

    const sst = XlsxUtils.createSharedStringsBuilder();

    const cleanName = XlsxUtils.cleanTaxpayerFullName(taxpayerName);
    const cleanCode = String(taxpayerCode || '').trim();
    const surname = XlsxUtils.extractTaxpayerSurname(taxpayerName);

    const effectiveGroup = includeQuarters ? '3' : (String(fopGroup) === '1' ? '1' : '2');
    const minWage = yrNum <= 2023 ? 6700 : (yrNum === 2024 ? 7100 : (yrNum === 2025 ? 8000 : 8647));
    const multiplier = effectiveGroup === '1' ? 167 : (effectiveGroup === '2' ? 834 : 1167);
    const limitVal = minWage * multiplier;

    // Static header strings
    const sstApproved = sst.add('ЗАТВЕРДЖЕНО');
    const sstOrder1 = sst.add('Наказ Міністерства фінансів України');
    const sstOrder2 = sst.add('19 червня 2015 року N 579');
    const sstBookTitle = sst.add('Книга обліку доходів');
    const sstSubtitle = sst.add('(для платників єдиного податку першої, другої та третьої груп, які не є платниками податку на додану вартість');
    const sstNum = sst.add('№');
    const sstDateCol = sst.add('Дата запису');
    const sstActIncome = sst.add('Дохід від провадження діяльності*');
    const sstTax15 = sst.add('Дохід, що оподатковується за ставкою 15 %');
    const sstBank = sst.add('По банку');
    const sstSoldGoods = sst.add('вартість проданих товарів, виконаних робіт, наданих послуг');
    const sstFreeGoods = sst.add('вартість безоплатно отриманих товарів (робіт, послуг), грн, коп');
    const sstTotalCol = sst.add('всього, грн, коп.');
    const sstSumGrn = sst.add('сума,\nгрн, коп.');
    const sstReturnsCol = sst.add('сума повернутих коштів за товар (роботи, послуги) та/або передплати, грн, коп.');
    const sstAdjCol = sst.add('скоригована сума доходу, грн, коп.\n(гр. 2 - гр. 3)');
    const sstIncomeType = sst.add('вид доходу**');
    const sstSum15 = sst.add('сума, грн, коп');
    const sstCash = sst.add('в тому ч. готівка');
    const sstCashless = sst.add('в тому ч.  без готівка');
    const sstYearTotal = sst.add(`Оборот за ${strYear} рік`);
    const sstLimitTitle = sst.add(`Ліміт ${effectiveGroup} група`);
    const sstRemainingTitle = sst.add(`Залишилося у ${strYear} році`);

    const sstMonths = [
      'Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень',
      'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'
    ].map(m => sst.add(m));

    // Calculate quarterly amounts and cumulative totals
    const monthNets = {};
    for (let mi = 1; mi <= 12; mi++) {
      const mD = monthlyData[mi] || { sales: 0, returns: 0 };
      const s = Math.round((Number(mD.sales) || 0) * 100) / 100;
      const r = Math.round((Number(mD.returns) || 0) * 100) / 100;
      monthNets[mi] = Math.round((s - r) * 100) / 100;
    }
    const q1 = Math.round(((monthNets[1] || 0) + (monthNets[2] || 0) + (monthNets[3] || 0)) * 100) / 100;
    const q2 = Math.round(((monthNets[4] || 0) + (monthNets[5] || 0) + (monthNets[6] || 0)) * 100) / 100;
    const q3 = Math.round(((monthNets[7] || 0) + (monthNets[8] || 0) + (monthNets[9] || 0)) * 100) / 100;
    const q4 = Math.round(((monthNets[10] || 0) + (monthNets[11] || 0) + (monthNets[12] || 0)) * 100) / 100;
    const cum2 = Math.round((q1 + q2) * 100) / 100;
    const cum3 = Math.round((cum2 + q3) * 100) / 100;
    const cum4 = Math.round((cum3 + q4) * 100) / 100;

    // Build xl/worksheets/sheet1.xml
    let sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="${includeQuarters ? 'A1:M52' : 'A1:J52'}"/>
  <sheetViews><sheetView tabSelected="1" workbookViewId="0"><selection activeCell="A1" sqref="A1"/></sheetView></sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  <cols>
    <col min="1" max="1" width="5" customWidth="1"/>
    <col min="2" max="2" width="23.5703125" bestFit="1" customWidth="1"/>
    <col min="3" max="3" width="10.5703125" bestFit="1" customWidth="1"/>
    <col min="4" max="4" width="12" customWidth="1"/>
    <col min="5" max="5" width="10.5703125" bestFit="1" customWidth="1"/>
    <col min="6" max="6" width="9.5703125" customWidth="1"/>
    <col min="7" max="7" width="9.5703125" bestFit="1" customWidth="1"/>
    <col min="8" max="8" width="11" customWidth="1"/>
    <col min="9" max="9" width="9.5703125" customWidth="1"/>
    <col min="10" max="10" width="9.5703125" bestFit="1" customWidth="1"/>${includeQuarters ? `
    <col min="11" max="11" width="13" customWidth="1"/>
    <col min="12" max="12" width="14" customWidth="1"/>
    <col min="13" max="13" width="14" customWidth="1"/>` : ''}
  </cols>
  <sheetData>
`;

    // Row 1: FOP full name (A1:E1) + ЗАТВЕРДЖЕНО (F1)
    let row1Cells = '';
    if (cleanName) {
      const sstFopName = sst.add(cleanName);
      row1Cells += `<c r="A1" s="33" t="s"><v>${sstFopName}</v></c><c r="B1" s="33"/><c r="C1" s="33"/><c r="D1" s="33"/><c r="E1" s="33"/>`;
    }
    row1Cells += `<c r="F1" s="4" t="s"><v>${sstApproved}</v></c>`;
    sheetXml += `    <row r="1">${row1Cells}</row>\n`;

    // Row 2: FOP IPN (A2:E2) + Наказ Міністерства фінансів України (F2)
    let row2Cells = '';
    if (cleanCode) {
      const sstFopCode = sst.add(`ІПН: ${cleanCode}`);
      row2Cells += `<c r="A2" s="34" t="s"><v>${sstFopCode}</v></c><c r="B2" s="34"/><c r="C2" s="34"/><c r="D2" s="34"/><c r="E2" s="34"/>`;
    }
    row2Cells += `<c r="F2" s="4" t="s"><v>${sstOrder1}</v></c>`;
    sheetXml += `    <row r="2">${row2Cells}</row>\n`;

    sheetXml += `    <row r="3"><c r="F3" s="4" t="s"><v>${sstOrder2}</v></c></row>\n`;
    sheetXml += `    <row r="5"><c r="B5" s="12" t="s"><v>${sstBookTitle}</v></c><c r="C5" s="12"/><c r="D5" s="12"/><c r="E5" s="12"/><c r="F5" s="12"/><c r="G5" s="12"/><c r="H5" s="12"/><c r="I5" s="12"/></row>\n`;
    sheetXml += `    <row r="6" ht="30.75" customHeight="1"><c r="B6" s="13" t="s"><v>${sstSubtitle}</v></c><c r="C6" s="13"/><c r="D6" s="13"/><c r="E6" s="13"/><c r="F6" s="13"/><c r="G6" s="13"/><c r="H6" s="13"/><c r="I6" s="13"/></row>\n`;
    sheetXml += `    <row r="7"><c r="A7" s="14" t="s"><v>${sstNum}</v></c><c r="B7" s="15" t="s"><v>${sstDateCol}</v></c><c r="C7" s="18" t="s"><v>${sstActIncome}</v></c><c r="D7" s="18"/><c r="E7" s="18"/><c r="F7" s="18"/><c r="G7" s="18"/><c r="H7" s="19" t="s"><v>${sstTax15}</v></c><c r="I7" s="19"/><c r="J7" s="9" t="s"><v>${sstBank}</v></c></row>\n`;
    sheetXml += `    <row r="8"><c r="A8" s="14"/><c r="B8" s="16"/><c r="C8" s="10" t="s"><v>${sstSoldGoods}</v></c><c r="D8" s="10"/><c r="E8" s="10"/><c r="F8" s="11" t="s"><v>${sstFreeGoods}</v></c><c r="G8" s="10" t="s"><v>${sstTotalCol}</v></c><c r="H8" s="10" t="s"><v>${sstTax15}</v></c><c r="I8" s="10"/><c r="J8" s="9"/></row>\n`;
    sheetXml += `    <row r="9" ht="135" customHeight="1"><c r="A9" s="14"/><c r="B9" s="17"/><c r="C9" s="5" t="s"><v>${sstSumGrn}</v></c><c r="D9" s="5" t="s"><v>${sstReturnsCol}</v></c><c r="E9" s="5" t="s"><v>${sstAdjCol}</v></c><c r="F9" s="11"/><c r="G9" s="10"/><c r="H9" s="5" t="s"><v>${sstIncomeType}</v></c><c r="I9" s="5" t="s"><v>${sstSum15}</v></c><c r="J9" s="9"/></row>\n`;

    let totalEVal = 0;
    let totalCashVal = 0;

    for (let m = 1; m <= 12; m++) {
      const R = 10 + (m - 1) * 3;
      const monthStrIdx = sstMonths[m - 1];

      const mData = monthlyData[m] || { sales: 0, returns: 0 };
      const sales = Math.round((Number(mData.sales) || 0) * 100) / 100;
      const returns = Math.round((Number(mData.returns) || 0) * 100) / 100;
      const net = Math.round((sales - returns) * 100) / 100;

      totalEVal = Math.round((totalEVal + net) * 100) / 100;
      totalCashVal = Math.round((totalCashVal + net) * 100) / 100;

      // Header row of month (yellow fill)
      sheetXml += `    <row r="${R}">`;
      sheetXml += `<c r="A${R}" s="6"><v>${m}</v></c>`;
      sheetXml += `<c r="B${R}" s="22" t="s"><v>${monthStrIdx}</v></c>`;
      sheetXml += `<c r="C${R}" s="23"><f>C${R + 1}+C${R + 2}</f><v>${sales}</v></c>`;
      sheetXml += `<c r="D${R}" s="23"><f>D${R + 1}+D${R + 2}</f><v>${returns}</v></c>`;
      sheetXml += `<c r="E${R}" s="23"><f>C${R}-D${R}</f><v>${net}</v></c>`;
      sheetXml += `<c r="F${R}" s="23"/>`;
      sheetXml += `<c r="G${R}" s="23"><f>E${R}</f><v>${net}</v></c>`;
      sheetXml += `<c r="H${R}" s="23"/><c r="I${R}" s="23"/><c r="J${R}" s="23"/>`;

      if (includeQuarters) {
        if (m === 3) {
          sheetXml += `<c r="K16" s="27" t="s"><v>${sst.add('I квартал')}</v></c>`;
          sheetXml += `<c r="L16" s="28"><f>E10+E13+E16</f><v>${q1}</v></c>`;
        } else if (m === 6) {
          sheetXml += `<c r="K25" s="27" t="s"><v>${sst.add('II квартал')}</v></c>`;
          sheetXml += `<c r="L25" s="28"><f>E19+E22+E25</f><v>${q2}</v></c>`;
          sheetXml += `<c r="M25" s="29"><f>L16+L25</f><v>${cum2}</v></c>`;
        } else if (m === 9) {
          sheetXml += `<c r="K34" s="27" t="s"><v>${sst.add('III квартал')}</v></c>`;
          sheetXml += `<c r="L34" s="28"><f>E28+E31+E34</f><v>${q3}</v></c>`;
          sheetXml += `<c r="M34" s="29"><f>M25+L34</f><v>${cum3}</v></c>`;
        }
      }
      sheetXml += `</row>\n`;

      // Cash row
      sheetXml += `    <row r="${R + 1}">`;
      sheetXml += `<c r="A${R + 1}" s="7"/>`;
      sheetXml += `<c r="B${R + 1}" s="3" t="s"><v>${sstCash}</v></c>`;
      sheetXml += `<c r="C${R + 1}" s="2"><v>${sales}</v></c>`;
      sheetXml += `<c r="D${R + 1}" s="2">${returns > 0 ? `<v>${returns}</v>` : ''}</c>`;
      sheetXml += `<c r="E${R + 1}" s="2"><f>C${R + 1}-D${R + 1}</f><v>${net}</v></c>`;
      sheetXml += `<c r="F${R + 1}" s="2"/>`;
      sheetXml += `<c r="G${R + 1}" s="2"><f>E${R + 1}</f><v>${net}</v></c>`;
      sheetXml += `<c r="H${R + 1}" s="2"/><c r="I${R + 1}" s="2"/><c r="J${R + 1}" s="2"/>`;
      sheetXml += `</row>\n`;

      // Cashless row
      sheetXml += `    <row r="${R + 2}">`;
      sheetXml += `<c r="A${R + 2}" s="8"/>`;
      sheetXml += `<c r="B${R + 2}" s="3" t="s"><v>${sstCashless}</v></c>`;
      sheetXml += `<c r="C${R + 2}" s="2"><v>0</v></c>`;
      sheetXml += `<c r="D${R + 2}" s="2"/>`;
      sheetXml += `<c r="E${R + 2}" s="2"><f>C${R + 2}-D${R + 2}</f><v>0</v></c>`;
      sheetXml += `<c r="F${R + 2}" s="2"/>`;
      sheetXml += `<c r="G${R + 2}" s="2"><f>E${R + 2}</f><v>0</v></c>`;
      sheetXml += `<c r="H${R + 2}" s="2"/><c r="I${R + 2}" s="2"/><c r="J${R + 2}" s="2"/>`;

      if (includeQuarters && m === 12) {
        sheetXml += `<c r="K45" s="27" t="s"><v>${sst.add('IV квартал')}</v></c>`;
        sheetXml += `<c r="L45" s="28"><f>E37+E40+E43</f><v>${q4}</v></c>`;
        sheetXml += `<c r="M45" s="29"><f>M34+L45</f><v>${cum4}</v></c>`;
      }
      sheetXml += `</row>\n`;
    }

    // Row 46: Оборот за рік (merged C46:D46, amber highlight)
    sheetXml += `    <row r="46" ht="18.75" customHeight="1">`;
    sheetXml += `<c r="B46" s="26" t="s"><v>${sstYearTotal}</v></c>`;
    sheetXml += `<c r="C46" s="20"><f>E10+E13+E16+E19+E22+E25+E28+E31+E34+E37+E40+E43</f><v>${totalEVal}</v></c>`;
    sheetXml += `<c r="D46" s="21"/>`;
    sheetXml += `</row>\n`;

    // Row 47: в тому ч. готівка
    sheetXml += `    <row r="47">`;
    sheetXml += `<c r="B47" s="3" t="s"><v>${sstCash}</v></c>`;
    sheetXml += `<c r="C47" s="1"><f>E44+E41+E38+E35+E32+E29+E26+E23+E20+E17+E14+E11</f><v>${totalCashVal}</v></c>`;
    sheetXml += `</row>\n`;

    // Row 48: в тому ч. без готівка
    sheetXml += `    <row r="48">`;
    sheetXml += `<c r="B48" s="3" t="s"><v>${sstCashless}</v></c>`;
    sheetXml += `<c r="C48" s="1"><f>E45+E42+E39+E36+E33+E30+E27+E24+E21+E18+E15+E12</f><v>0</v></c>`;
    sheetXml += `</row>\n`;

    // Row 50-52: Annual limit block for ALL groups (1, 2 or 3) directly below income summary
    const remainingVal = Math.round((limitVal - totalEVal) * 100) / 100;
    sheetXml += `    <row r="50"/>\n`;

    sheetXml += `    <row r="51">`;
    sheetXml += `<c r="B51" s="27" t="s"><v>${sstLimitTitle}</v></c>`;
    sheetXml += `<c r="C51" s="31"><v>${limitVal}</v></c>`;
    sheetXml += `<c r="D51" s="31"/>`;
    sheetXml += `</row>\n`;

    sheetXml += `    <row r="52">`;
    sheetXml += `<c r="B52" s="30" t="s"><v>${sstRemainingTitle}</v></c>`;
    sheetXml += `<c r="C52" s="32"><f>C51-C46</f><v>${remainingVal}</v></c>`;
    sheetXml += `<c r="D52" s="32"/>`;
    sheetXml += `</row>\n`;

    const mergeCells = [
      'A10:A12',
      'B5:I5',
      'B6:I6',
      'A7:A9',
      'B7:B9',
      'C7:G7',
      'H7:I7',
      'J7:J9',
      'C8:E8',
      'F8:F9',
      'G8:G9',
      'H8:I8',
      'C46:D46',
      'A13:A15',
      'A16:A18',
      'A19:A21',
      'A22:A24',
      'A25:A27',
      'A28:A30',
      'A31:A33',
      'A34:A36',
      'A37:A39',
      'A40:A42',
      'A43:A45',
      'C51:D51',
      'C52:D52'
    ];

    if (cleanName) {
      mergeCells.unshift('A1:E1');
    }
    if (cleanCode) {
      mergeCells.splice(cleanName ? 1 : 0, 0, 'A2:E2');
    }

    sheetXml += `  </sheetData>
  <mergeCells count="${mergeCells.length}">
`;
    for (const ref of mergeCells) {
      sheetXml += `    <mergeCell ref="${ref}"/>\n`;
    }
    sheetXml += `  </mergeCells>
  <pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.3" footer="0.3"/>
  <pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="1" horizontalDpi="300" verticalDpi="300"/>
</worksheet>`;

    XlsxUtils.addCommonPackageParts(zip, {
      sheetName: strYear,
      stylesXml: STYLES_XML,
      sharedStringsXml: sst.toXml(sheetXml),
      sheetXml
    });

    const uint8 = zip.toUint8Array();
    const blob = (typeof Blob !== 'undefined')
      ? new Blob([uint8], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      : null;

    const fileName = surname
      ? `Книга обліку доходів єдиний ${surname} за ${strYear} рік.xlsx`
      : `Книга обліку доходів єдиний за ${strYear} рік.xlsx`;

    return { uint8, blob, fileName, surname };
  }

  window.KaderGo.IncomeBookExcel = {
    buildIncomeBookXlsxData
  };
})();
