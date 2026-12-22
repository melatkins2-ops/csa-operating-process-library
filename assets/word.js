// Builds one procedure as a Word document. Needs docx-lib.js loaded first.
// docx-lib.js is docx 9.8.1 and jszip.min.js is JSZip, both under the MIT license.
function buildWord(m, logo) {
  const d = docx, NAVY = '0B3A66', OR = 'C74E0E', GR = '4D6478', LINE = 'C9D5DF', F = 'Calibri';
  const T = (t, o = {}) => new d.TextRun({ text: t, font: F, size: 22, ...o });
  // Names, codes, emails and phone numbers that Word's dictionary does not know
  const NAMES = /(\S+@[\w.]+\w|(?:https?:\/\/)?[\w-]+(?:\.[\w-]+)*\.(?:org|edu|com|gov)\b(?:\/[\w\/-]+)?|\(\d{3}\) \d{3}-\d{4}|\b(?:Allowability|CAILs?|ILTs?|MiMTSS|MiPSE|Nexsys|Network180|PALs?|ParentVUE|StudentVUE|SchoolLinks|McKinney-Vento|KSSN|Wayfinder|Xello|MICIP|RFPs?|FATT|PBIS\+(?:\/SEL)?|designee|walkthroughs?|waitlist(?:ed|s)?|schoolwide|homebound|screeners?|keycard|walk-throughs?|epurchasing|ICHAT|FAFSA|iPads?|Chromebooks?)(?!\w))/;
  const X = (t, o = {}) => String(t).split(NAMES).filter(Boolean).map(x => T(x, NAMES.test(x) ? { ...o, noProof: true } : o));
  const Pg = (c, o = {}) => new d.Paragraph({ children: [].concat(c), spacing: { after: 120, line: 276 }, ...o });
  const H = t => new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, children: [new d.TextRun(t)] });
  const none = { style: d.BorderStyle.NONE, size: 0, color: 'auto' }, thin = { style: d.BorderStyle.SINGLE, size: 4, color: LINE };
  const cell = (c, w, o = {}) => new d.TableCell({ width: { size: w, type: d.WidthType.DXA }, margins: { top: 90, bottom: 90, left: 110, right: 110 }, borders: { top: thin, bottom: thin, left: none, right: none }, children: [].concat(c), ...o });
  const tight = { spacing: { after: 0, line: 264 } };
  const table = (widths, rows) => new d.Table({ width: { size: 9360, type: d.WidthType.DXA }, columnWidths: widths, borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none }, layout: d.TableLayoutType.FIXED, rows });
  const when = m.steps.some(s => s.when), W = when ? [760, 2300, 4900, 1400] : [760, 2500, 6100];
  const meta = [['Department', m.dept], ['Type', m.type], ['Number', m.id], ['Status', m.status]];
  const head = ['Step', 'Who', 'What to do', 'When'].slice(0, W.length);
  const bul = c => Pg(c, { numbering: { reference: 'b', level: 0 }, spacing: { after: 70, line: 264 } });
  return new d.Document({
    title: m.title, creator: 'GRPS Community & Student Affairs', description: m.why,
    styles: { default: {
      document: { run: { font: F, size: 22, language: { value: 'en-US' } } },
      title: { run: { font: F, size: 44, bold: true, color: NAVY }, paragraph: { spacing: { before: 200, after: 100 }, keepNext: true } },
      heading1: { run: { font: F, size: 28, bold: true, color: NAVY }, paragraph: { spacing: { before: 320, after: 110 }, keepNext: true } } } },
    numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: d.LevelFormat.BULLET, text: '\u2022', alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 460, hanging: 260 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1440, right: 1440 } } },
      footers: { default: new d.Footer({ children: [new d.Paragraph({ border: { top: { style: d.BorderStyle.SINGLE, size: 12, color: 'E8601C', space: 6 } }, tabStops: [{ type: d.TabStopType.RIGHT, position: 9360 }], children: [...X('Community & Student Affairs | ' + m.title, { size: 18, color: GR }), ...['\tPage ', d.PageNumber.CURRENT, ' of ', d.PageNumber.TOTAL_PAGES].map(x => new d.TextRun({ children: [x], font: F, size: 18, color: GR }))] })] }) },
      children: [
        new d.Paragraph({ spacing: { after: 0 }, children: [new d.ImageRun({ type: 'png', data: logo, transformation: { width: 140, height: 80 }, altText: { name: 'GRPS logo', title: 'GRPS logo', description: 'Grand Rapids Public Schools logo' } })] }),
        new d.Paragraph({ heading: d.HeadingLevel.TITLE, children: String(m.title).split(NAMES).filter(Boolean).map(x => new d.TextRun({ text: x, noProof: NAMES.test(x) })) }),
        ...(m.safe ? [Pg(T('In an emergency, call 911 first.', { bold: true, size: 26, color: 'FFFFFF' }), { shading: { type: d.ShadingType.CLEAR, fill: OR, color: 'auto' }, spacing: { before: 120, after: 220 }, indent: { left: 120, right: 120 }, border: Object.fromEntries(['top', 'bottom', 'left', 'right'].map(k => [k, { style: d.BorderStyle.SINGLE, size: 24, color: OR, space: 3 }])) })] : []),
        table([2340, 2340, 2340, 2340], [new d.TableRow({ cantSplit: true, children: meta.map(([a, b]) => cell([Pg(T(a, { size: 18, color: GR }), tight), Pg(T(b, { bold: true, color: NAVY, noProof: a === 'Number' }), tight)], 2340, { shading: { type: d.ShadingType.CLEAR, fill: 'EEF4F9', color: 'auto' }, borders: { top: none, bottom: none, left: none, right: none } })) })]),
        ...(m.hold ? [Pg(X(m.hold, { bold: true, color: NAVY }), { spacing: { before: 200, after: 0 } })] : []),
        H('Purpose'), Pg(X(m.why)), H('Who is involved'), Pg(X(m.who.join(', '))), ...(m.must ? [H('What the meeting must cover'), Pg(X(m.must.intro)), ...m.must.groups.flatMap(g => [Pg(X(g[0], { bold: true, color: NAVY }), { keepNext: true, spacing: { before: 120, after: 60 } }), ...g[1].map(x => bul(X(x)))])] : []),
        H('Steps'),
        table(W, [new d.TableRow({ tableHeader: true, cantSplit: true, children: head.map((h, i) => cell(Pg(T(h, { bold: true, color: 'FFFFFF' }), tight), W[i], { shading: { type: d.ShadingType.CLEAR, fill: NAVY, color: 'auto' } })) }),
          ...m.steps.map((s, i) => new d.TableRow({ cantSplit: true, children: [X(String(i + 1), { bold: true, color: OR }), X(s.who, { bold: true, color: NAVY }), X(s.text), X(s.when, { color: GR })].slice(0, W.length).map((t, j) => cell(Pg(t, tight), W[j])) }))]),
        ...(m.qs.length ? [H('Questions to settle'), ...m.qs.map(q => bul(X(q)))] : []),
        ...(m.docs.length ? [H('Source documents'), ...m.docs.map(([n, u]) => bul(new d.ExternalHyperlink({ link: u, children: [T(n, { color: NAVY, underline: {}, noProof: true })] })))] : [])
      ] }] });
}
