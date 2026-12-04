// ==============================================================================
// KaderGo - Shared OOXML (.xlsx) & Taxpayer Name Utilities
// Ensures strict ECMA-376 compliance across Excel 2007-365, LTSC, LibreOffice & WPS
// ==============================================================================

window.KaderGo = window.KaderGo || {};

(function () {
  'use strict';

  function escapeXml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F\uFFFE\uFFFF]/g, '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function sanitizeFileNamePart(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .replace(/[\\/:*?"<>|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanTaxpayerFullName(taxpayerName) {
    if (!taxpayerName || typeof taxpayerName !== 'string') return '';
    return taxpayerName
      .replace(/^(?:ФОП|ФЛП)\s+/gi, '')
      .replace(/\b(?:ФОП|ФЛП)\b/gi, '')
      .replace(/[«»"']/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractTaxpayerSurname(taxpayerName) {
    const clean = cleanTaxpayerFullName(taxpayerName).replace(/[0-9]/g, '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '';
    const raw = parts[0];
    const titled = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
    return sanitizeFileNamePart(titled);
  }

  const STANDARD_THEME_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme"><a:themeElements><a:clrScheme name="Office"><a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1F497D"/></a:dk2><a:lt2><a:srgbClr val="EEECE1"/></a:lt2><a:accent1><a:srgbClr val="4F81BD"/></a:accent1><a:accent2><a:srgbClr val="C0504D"/></a:accent2><a:accent3><a:srgbClr val="9BBB59"/></a:accent3><a:accent4><a:srgbClr val="8064A2"/></a:accent4><a:accent5><a:srgbClr val="4BACC6"/></a:accent5><a:accent6><a:srgbClr val="F79646"/></a:accent6><a:hlink><a:srgbClr val="0000FF"/></a:hlink><a:folHlink><a:srgbClr val="800080"/></a:folHlink></a:clrScheme><a:fontScheme name="Office"><a:majorFont><a:latin typeface="Cambria"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln><a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln><a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>`;

  function buildContentTypesXml({ hasTheme = true, hasSharedStrings = true } = {}) {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>${hasTheme ? '\n  <Override PartName="/xl/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>' : ''}
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${hasSharedStrings ? '\n  <Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>' : ''}
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;
  }

  function buildRootRelsXml() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
  }

  function buildCorePropsXml() {
    const nowIso = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:creator>KaderGo</dc:creator>
  <cp:lastModifiedBy>KaderGo</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:modified>
</cp:coreProperties>`;
  }

  function buildAppPropsXml(sheetName) {
    const escName = escapeXml(sheetName || 'Sheet1');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>Microsoft Excel</Application>
  <DocSecurity>0</DocSecurity>
  <ScaleCrop>false</ScaleCrop>
  <HeadingPairs>
    <vt:vector size="2" baseType="variant">
      <vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant>
      <vt:variant><vt:i4>1</vt:i4></vt:variant>
    </vt:vector>
  </HeadingPairs>
  <TitlesOfParts>
    <vt:vector size="1" baseType="lpstr">
      <vt:lpstr>${escName}</vt:lpstr>
    </vt:vector>
  </TitlesOfParts>
  <Company>KaderGo</Company>
  <LinksUpToDate>false</LinksUpToDate>
  <SharedDoc>false</SharedDoc>
  <HyperlinksChanged>false</HyperlinksChanged>
  <AppVersion>12.0000</AppVersion>
</Properties>`;
  }

  function buildWorkbookRelsXml({ hasTheme = true, hasSharedStrings = true } = {}) {
    const rels = [
      '  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>'
    ];
    let nextId = 2;
    if (hasTheme) {
      rels.push(`  <Relationship Id="rId${nextId++}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>`);
    }
    rels.push(`  <Relationship Id="rId${nextId++}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`);
    if (hasSharedStrings) {
      rels.push(`  <Relationship Id="rId${nextId++}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>`);
    }
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${rels.join('\n')}
</Relationships>`;
  }

  function buildWorkbookXml(sheetName) {
    const escName = escapeXml(sheetName || 'Sheet1');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <fileVersion appName="xl" lastEdited="4" lowestEdited="4" rupBuild="4505"/>
  <workbookPr defaultThemeVersion="124226"/>
  <bookViews>
    <workbookView xWindow="0" yWindow="0" windowWidth="24000" windowHeight="12000"/>
  </bookViews>
  <sheets>
    <sheet name="${escName}" sheetId="1" r:id="rId1"/>
  </sheets>
  <calcPr calcId="124519" fullCalcOnLoad="1"/>
</workbook>`;
  }

  function createSharedStringsBuilder() {
    const strings = [];
    const indexMap = new Map();
    let totalRefs = 0;

    function add(str) {
      const s = (str === null || str === undefined) ? '' : String(str);
      totalRefs++;
      if (indexMap.has(s)) {
        return indexMap.get(s);
      }
      const idx = strings.length;
      strings.push(s);
      indexMap.set(s, idx);
      return idx;
    }

    function toXml(sheetXml) {
      let refCount = totalRefs;
      if (typeof sheetXml === 'string') {
        const matches = sheetXml.match(/<c\b[^>]*\bt="s"/g);
        refCount = matches ? matches.length : 0;
      }
      const items = strings.map(s => `  <si><t xml:space="preserve">${escapeXml(s)}</t></si>`).join('\n');
      return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${refCount}" uniqueCount="${strings.length}">
${items}
</sst>`;
    }

    return { add, toXml };
  }

  function addCommonPackageParts(zip, { sheetName, stylesXml, sharedStringsXml, sheetXml }) {
    const hasSharedStrings = Boolean(sharedStringsXml);
    zip.addFile('[Content_Types].xml', buildContentTypesXml({ hasTheme: true, hasSharedStrings }));
    zip.addFile('_rels/.rels', buildRootRelsXml());
    zip.addFile('docProps/core.xml', buildCorePropsXml());
    zip.addFile('docProps/app.xml', buildAppPropsXml(sheetName));
    zip.addFile('xl/_rels/workbook.xml.rels', buildWorkbookRelsXml({ hasTheme: true, hasSharedStrings }));
    zip.addFile('xl/workbook.xml', buildWorkbookXml(sheetName));
    zip.addFile('xl/theme/theme1.xml', STANDARD_THEME_XML);
    zip.addFile('xl/styles.xml', stylesXml);
    if (hasSharedStrings) {
      zip.addFile('xl/sharedStrings.xml', sharedStringsXml);
    }
    zip.addFile('xl/worksheets/sheet1.xml', sheetXml);
  }

  window.KaderGo.XlsxUtils = {
    escapeXml,
    sanitizeFileNamePart,
    cleanTaxpayerFullName,
    extractTaxpayerSurname,
    STANDARD_THEME_XML,
    buildContentTypesXml,
    buildRootRelsXml,
    buildCorePropsXml,
    buildAppPropsXml,
    buildWorkbookRelsXml,
    buildWorkbookXml,
    createSharedStringsBuilder,
    addCommonPackageParts
  };
})();
