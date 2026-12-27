/* =====================================================================
   MATERIALS LIST – the only file you need to edit to update the website
   ---------------------------------------------------------------------
   HOW TO ADD OR REPLACE A PDF
   1. Upload the PDF into the right folder on GitHub
      (files/cap3/english, files/cap3/summary, files/cap3/compilation,
       files/cap2/..., files/cap3/exam ...).
   2. Find the Act below and fill in the line, for example
        summary: { file: "files/cap3/summary/Companies_Act_2063_Summary.pdf", version: "v1.0", date: "2026-11-20" },
      For a new version, upload the new PDF with the same name and change
      only version and date. The date decides what shows in "Latest uploads".
   3. Commit. The site updates itself in about a minute.

   RULES
   - Dates are written "YYYY-MM-DD".
   - Keep the commas and quotes exactly as in the examples.
   - null means "Coming soon".
   - lawUpTo (optional, on a PDF): use it when a new PDF leaves out a later
     amendment, e.g. lawUpTo: "2025-07-30". The site then says that the change
     is not included. Remove it when the PDF is updated.
   - video: { link: "<YouTube link>", date: "<upload date>" } – the thumbnail
     appears automatically and "Latest videos" on the home page updates.
   - bareNp: { link: "<Law Commission page>" }  – or several links:
       [ { label: "Act, 2053", link: "..." }, { label: "Regulations, 2061", link: "..." } ]
   - more: extra videos for the same Act, shown as "Also watch".
   - Exam corner with several PDFs on one card:
       files: [ { label: "...", file: "files/cap3/exam/X.pdf", version: "v1.0", date: "YYYY-MM-DD" }, ... ]
   - Notices (home page "Notices and corrections"): add a new line at the TOP of
     window.NOTICES, e.g.
       { date: "2026-11-20", title: "...", text: "...", link: "#cap-iii", linkText: "Open CAP III" },
     link and linkText are optional. Notices from the last 7 days show a "New" tag.
     The home page shows only the latest 2; the "Notices" tab shows all of them.
   - Nepal Laws – Beyond CA course (window.BANK_ACTS): Acts outside the current
     CA syllabus. Same fields as other cards, without "comp". Which course each
     Act belongs to (CAP III, Advisory, CAP II, Application) is set in syllabus.js.
     PDFs for these Acts stay in the files/banking/... folders (old folder name is
     kept so existing links and Google results keep working).
   - Amendment tracker (window.AMENDMENTS, at the bottom of this file): see the
     notes just above that list.
   ===================================================================== */

// ------------------------- CAP III / CA Membership -------------------------
// Order = exam weightage (number of exam sessions each Act was asked in, Dec 2003 – Jun 2026)
window.CAP3_ACTS = [
  {
    name:    "Companies Act, 2063",
    area:    "Corporate",
    video:   { link: "https://youtu.be/PSn4jJ627kM", date: "2026-06-27" },
    bareNp:  { link: "https://www.lawcommission.gov.np/content/12157/12157-company-act-2063/" },
    bareEn:  { file: "files/cap3/english/Companies_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Companies_Act_2063_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/Companies_Act_2063_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Banks and Financial Institutions Act, 2073",
    area:    "Banking",
    video:   { link: "https://youtu.be/klY3sqLtUPU", date: "2026-05-30" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12214/12214-bank-and-financial-institution/" },
    bareEn:  { file: "files/cap3/english/BAFIA_2073_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/BAFIA_2073_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/BAFIA_2073_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Nepal Rastra Bank Act, 2058",
    area:    "Banking",
    video:   { link: "https://youtu.be/V2WXKxMfdys", date: "2026-09-19" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12211/12211-nepal-rastra-bank-act-2058/" },
    bareEn:  { file: "files/cap3/english/NRB_Act_2058_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/NRB_Act_2058_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/NRB_Act_2058_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Insurance Act, 2079",
    area:    "Finance",
    video:   { link: "https://youtu.be/ZgcKO0YKwZE", date: "2026-09-12" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12233/12233-insurance-act-2079/" },
    bareEn:  { file: "files/cap3/english/Insurance_Act_2079_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Insurance_Act_2079_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/Insurance_Act_2079_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Nepal Chartered Accountants Act, 2053 & Regulations, 2061",
    area:    "Compliance",
    video:   { link: "https://youtu.be/Zi97iHYT8XA", date: "2026-05-23" },
    bareNp:  [
      { label: "Act, 2053 (Nepali)", link: "https://lawcommission.gov.np/content/13409/nepal-chartered-accountation-act--2053/" },
      { label: "Regulations, 2061 (Nepali)", link: "https://mof.gov.np/content/1589/nepal-chartered-accountants-regulations-regulations--2061/" }
    ],
    bareEn:  [
      { label: "CA Act, 2053", file: "files/cap3/english/NCA_Act_2053_English.pdf", version: "v1.0", date: "2026-11-11" },
      { label: "CA Regulations, 2061", file: "files/cap3/english/CA_Regulations_2061_English.pdf", version: "v1.0", date: "2026-11-11" }
    ],
    summary: { file: "files/cap3/summary/NCA_Act_2053_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/NCA_Act_2053_Suggested_Answers_RTP_PEPT.pdf", version: "v1.1", date: "2026-11-16" }
  },
  {
    name:    "Securities Act, 2063",
    area:    "Finance",
    video:   { link: "https://youtu.be/gIq_mxZ9T-E", date: "2026-06-13" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12228/12228-securities-act-2063/" },
    bareEn:  { file: "files/cap3/english/Securities_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Securities_Act_2063_Summary.pdf", version: "v1.0", date: "2026-12-06" },
    comp:    { file: "files/cap3/compilation/Securities_Act_2063_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Industrial Enterprises Act, 2076",
    area:    "Corporate",
    video:   { link: "https://youtu.be/elfOVISLG6Y", date: "2026-07-11" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12174/12174-industrial-business-act-2076/" },
    bareEn:  { file: "files/cap3/english/Industrial_Enterprises_Act_2076_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Industrial_Enterprises_Act_2076_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/Industrial_Enterprises_Act_2076_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Labour Act, 2074",
    area:    "Compliance",
    video:   { link: "https://youtu.be/SX8Ip2tL7to", date: "2026-08-02" },
    bareNp:  { link: "https://lawcommission.gov.np/content/13309/labor-act--2017/" },
    bareEn:  { file: "files/cap3/english/Labour_Act_2074_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Labour_Act_2074_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/Labour_Act_2074_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Cooperatives Act, 2074",
    area:    "Finance",
    video:   { link: "https://youtu.be/a4FclAh-3uM", date: "2026-07-26" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12756/12756-cooperatives-act-2017/" },
    bareEn:  { file: "files/cap3/english/Cooperatives_Act_2074_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Cooperatives_Act_2074_Summary.pdf", version: "v1.0", date: "2026-11-22" },
    comp:    { file: "files/cap3/compilation/Cooperatives_Act_2074_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Foreign Exchange (Regulation) Act, 2019",
    area:    "Banking",
    video:   { link: "https://youtu.be/JWG2qq0VcLA", date: "2026-06-20" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12208/12208-foreign-exchange-regulation/" },
    bareEn:  { file: "files/cap3/english/FERA_2019_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/FERA_2019_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/FERA_2019_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Foreign Investment and Technology Transfer Act, 2075",
    area:    "Corporate",
    video:   { link: "https://youtu.be/-BHRYCpK6Lo", date: "2026-08-08" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12171/12171-the-foreign-investment-and-tec/" },
    bareEn:  { file: "files/cap3/english/FITTA_2075_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/FITTA_2075_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/FITTA_2075_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "International Financial Transactions Act, 2054",
    area:    "Finance",
    video:   { link: "https://youtu.be/D4vdzmM9XHY", date: "2026-08-15" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12226/12226-international-financial-transa/" },
    bareEn:  { file: "files/cap3/english/IFT_Act_2054_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/IFT_Act_2054_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/IFT_Act_2054_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Audit Act, 2075",
    area:    "Compliance",
    video:   { link: "https://youtu.be/V8LmfMiVOn8", date: "2026-08-22" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12885/12885-the-audit-act-2019/" },
    bareEn:  { file: "files/cap3/english/Audit_Act_2075_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Audit_Act_2075_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/Audit_Act_2075_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Insolvency Act, 2063",
    area:    "Corporate",
    video:   { link: "https://youtu.be/RL39aPSOEfw", date: "2026-07-04" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12158/12158-damashahi-act-2063/" },
    bareEn:  { file: "files/cap3/english/Insolvency_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Insolvency_Act_2063_Summary.pdf", version: "v1.0", date: "2026-12-06" },
    comp:    { file: "files/cap3/compilation/Insolvency_Act_2063_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Money Laundering Prevention Act, 2064",
    area:    "Compliance",
    video:   { link: "https://youtu.be/Dfnc7cL8qIU", date: "2026-05-17" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12229/12229-money-laundering-prevention-ac/" },
    bareEn:  { file: "files/cap3/english/AML_Act_2064_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/AML_Act_2064_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/AML_Act_2064_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Public Procurement Act, 2063",
    area:    "Compliance",
    covers:  "Based on amendments as per Public Procurement (2nd Amendment) Ordinance, 2083",
    video:   { link: "https://youtu.be/geCMJ77-IZ8", date: "2026-05-10" },
    more:    [ { label: "Public Procurement – 2nd Amendment 2083 (amended sections only)", link: "https://youtu.be/XerdT2iDfUk", date: "2026-07-19" } ],
    bareNp:  { link: "https://lawcommission.gov.np/content/12891/12891-public-procurement-act-2063/" },
    bareEn:  { file: "files/cap3/english/Public_Procurement_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: [
      { label: "Act, 2063", file: "files/cap3/summary/Public_Procurement_Act_2063_Summary.pdf", version: "v1.0", date: "2026-11-11" },
      { label: "Second Amendment, 2083", file: "files/cap3/summary/Public_Procurement_Act_2063_2nd_Amendment_2083_Summary.pdf", version: "v1.0", date: "2026-11-11" }
    ],
    comp:    { file: "files/cap3/compilation/Public_Procurement_Act_2063_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Financial Intermediary Societies Act, 2055",
    area:    "Finance",
    video:   { link: "https://youtu.be/NVgj361DLzU", date: "2026-09-05" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12210/12210-financial-intermediation-insti/" },
    bareEn:  { file: "files/cap3/english/FIS_Act_2055_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/FIS_Act_2055_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/FIS_Act_2055_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Banking Offence and Punishment Act, 2064",
    area:    "Banking",
    video:   { link: "https://youtu.be/nT70SGmZwbA", date: "2026-06-06" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12213/12213-banking-offenses-and-punishmen/" },
    bareEn:  { file: "files/cap3/english/BOAP_Act_2064_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/BOAP_2064_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/BOAP_Act_2064_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  },
  {
    name:    "Arbitration Act, 2055",
    area:    "Corporate",
    video:   { link: "https://youtu.be/SBFzKbxqDE8", date: "2026-08-29" },
    bareNp:  { link: "https://lawcommission.gov.np/content/13367/arbitration-act--2055/" },
    bareEn:  { file: "files/cap3/english/Arbitration_Act_2055_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap3/summary/Arbitration_Act_2055_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap3/compilation/Arbitration_Act_2055_Suggested_Answers_RTP_PEPT.pdf", version: "v1.0", date: "2026-11-15" }
  }
];

// Exam corner (CAP III). After uploading: fill in file and date for the PDF,
// and video: { link: "https://youtu.be/...", date: "YYYY-MM-DD" } for the YouTube video.
window.CAP3_EXAM = [
  { type: "Master revision", title: "Last Minute Revision – All 19 Acts",
    desc: "Every section asked in Exam, RTP and PEPT, with frequency badges, Top 10 per Act and memory tricks.",
    video: { link: "https://youtu.be/N4Pu4c9g59M", date: "2026-11-15" },
    files: [
      { label: "Summary deck (slides used in the video)", file: "files/cap3/exam/Last_Minute_Revision_All_19_Acts_Summary.pdf", version: "v1.1", date: "2026-11-16" },
      { label: "Compilation with detailed suggested answers", file: "files/cap3/exam/Last_Minute_Revision_All_19_Acts_Suggested_Answers.pdf", version: "v1.1", date: "2026-11-16" }
    ] },
  { type: "Punishments and penalties", title: "Punishments and Penalties – All 19 Acts",
    desc: "Offences, fines, imprisonment, regulators' fines and appeal rules from the latest Nepali texts.",
    file: "files/cap3/exam/Punishments_and_Penalties_All_19_Acts.pdf", version: "v1.0", date: "2026-11-29",
    video: { link: "https://youtu.be/y-jlOLFCKyA", date: "2026-11-29" } },
  { placeholder: true, type: "Next series", title: "Coming soon", desc: "New revision series will appear here." }
];

// ----------------------- CAP II / Application Level ------------------------
// Order = ICAN Applied Law syllabus areas 1–7 (weighting in %). "area" also drives the filter buttons.
window.CAP2_ACTS = [
  {
    name:    "Chartered Accountants and Audit",
    area:    "1. CA Act & Audit · 10%",
    covers:  "Nepal Chartered Accountants Act, 2053, CA Regulations, 2061 & Audit Act, 2075",
    video:   { link: "https://youtu.be/5nsXHORxvP8", date: "2026-11-04" },
    bareNp:  [
      { label: "CA Act, 2053", link: "https://lawcommission.gov.np/content/13409/nepal-chartered-accountation-act--2053/" },
      { label: "CA Regulations, 2061", link: "https://mof.gov.np/content/1589/nepal-chartered-accountants-regulations-regulations--2061/" },
      { label: "Audit Act, 2075", link: "https://lawcommission.gov.np/content/12885/12885-the-audit-act-2019/" }
    ],
    bareEn:  [
      { label: "CA Act, 2053", file: "files/cap2/english/NCA_Act_2053_English.pdf", version: "v1.0", date: "2026-11-11" },
      { label: "CA Regulations, 2061", file: "files/cap2/english/CA_Regulations_2061_English.pdf", version: "v1.0", date: "2026-11-11" },
      { label: "Audit Act, 2075", file: "files/cap2/english/Audit_Act_2075_English.pdf", version: "v1.0", date: "2026-11-11" }
    ],
    summary: { file: "files/cap2/summary/CA_Act_Regulations_Audit_Act_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    [
      { label: "CA Act, 2053", file: "files/cap2/compilation/CAP_II_Applied_Law_Nepal_Chartered_Accountants_Act_2053_Compilation.pdf", version: "v1.0", date: "2026-11-22" },
      { label: "Audit Act, 2075", file: "files/cap2/compilation/CAP_II_Applied_Law_Audit_Act_2075_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
    ]
  },
  {
    name:    "Companies Act, 2063",
    area:    "2. Industry Related Acts · 30%",
    video:   { link: "https://youtu.be/Ho5VslQqJ0U", date: "2026-09-27" },
    bareNp:  { link: "https://www.lawcommission.gov.np/content/12157/12157-company-act-2063/" },
    bareEn:  { file: "files/cap2/english/Companies_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap2/summary/Companies_Act_2063_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap2/compilation/CAP_II_Applied_Law_Companies_Act_2063_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
  },
  {
    name:    "Industrial Enterprises Act, 2076 & FITTA, 2075",
    area:    "2. Industry Related Acts · 30%",
    covers:  "Industrial Enterprises Act, 2076 & Foreign Investment and Technology Transfer Act, 2075",
    video:   { link: "https://youtu.be/rrXJ6wetRLs", date: "2026-11-11" },
    bareNp:  [
      { label: "Industrial Enterprises Act, 2076", link: "https://lawcommission.gov.np/content/12174/12174-industrial-business-act-2076/" },
      { label: "FITTA, 2075", link: "https://lawcommission.gov.np/content/12171/12171-the-foreign-investment-and-tec/" }
    ],
    bareEn:  [
      { label: "Industrial Enterprises Act, 2076", file: "files/cap2/english/Industrial_Enterprises_Act_2076_English.pdf", version: "v1.0", date: "2026-11-11" },
      { label: "FITTA, 2075", file: "files/cap2/english/FITTA_2075_English.pdf", version: "v1.0", date: "2026-11-11" }
    ],
    summary: { file: "files/cap2/summary/Industrial_Enterprises_Act_2076_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    [
      { label: "Industrial Enterprises Act, 2076", file: "files/cap2/compilation/CAP_II_Applied_Law_Industrial_Enterprises_Act_2076_Compilation.pdf", version: "v1.0", date: "2026-11-22" },
      { label: "FITTA, 2075", file: "files/cap2/compilation/CAP_II_Applied_Law_FITTA_2075_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
    ]
  },
  {
    name:    "Banks and Financial Institutions Act, 2073",
    area:    "3. Finance Related Acts · 30%",
    video:   { link: "https://youtu.be/BqqEPt-6aUE", date: "2026-10-24" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12214/12214-bank-and-financial-institution/" },
    bareEn:  { file: "files/cap2/english/BAFIA_2073_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap2/summary/BAFIA_2073_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap2/compilation/CAP_II_Applied_Law_Banks_and_Financial_Institutions_Act_2073_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
  },
  {
    name:    "Nepal Rastra Bank Act, 2058",
    area:    "3. Finance Related Acts · 30%",
    video:   { link: "https://youtu.be/n62RRDhdwLA", date: "2026-10-18" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12211/12211-nepal-rastra-bank-act-2058/" },
    bareEn:  { file: "files/cap2/english/NRB_Act_2058_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap2/summary/NRB_Act_2058_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap2/compilation/CAP_II_Applied_Law_Nepal_Rastra_Bank_Act_2058_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
  },
  {
    name:    "Insurance Act, 2079",
    area:    "3. Finance Related Acts · 30%",
    video:   { link: "https://youtu.be/AgyouH9x-6g", date: "2026-10-31" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12233/12233-insurance-act-2079/" },
    bareEn:  { file: "files/cap2/english/Insurance_Act_2079_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap2/summary/Insurance_Act_2079_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap2/compilation/CAP_II_Applied_Law_Insurance_Act_2079_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
  },
  {
    name:    "Securities Act, 2063",
    area:    "3. Finance Related Acts · 30%",
    video:   { link: "https://youtu.be/V3BCeCqHcOA", date: "2026-10-28" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12228/12228-securities-act-2063/" },
    bareEn:  { file: "files/cap2/english/Securities_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },
    summary: { file: "files/cap2/summary/Securities_Act_2063_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap2/compilation/CAP_II_Applied_Law_Securities_Act_2063_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
  },
  {
    name:    "Employment / Labour Related Acts",
    area:    "4. Labour & Employment · 10%",
    covers:  "Labour Act, 2074, Contribution-based Social Security Act, 2074, Employee Provident Fund Act, 2019, Citizens Investment Trust Act, 2047 & Bonus Act, 2030",
    video:   { link: "https://youtu.be/demIsvsBR4E", date: "2026-12-05" },
    bareNp:  [
      { label: "Labour Act, 2074", link: "https://lawcommission.gov.np/content/13309/labor-act--2017/" },
      { label: "Contribution-based Social Security Act, 2074", link: "https://lawcommission.gov.np/content/13308/continuous-social-security-act--2074/" },
      { label: "Employee Provident Fund Act, 2019", link: "https://lawcommission.gov.np/content/12223/12223-employee-provident-fund-act-2/" },
      { label: "Citizens Investment Trust Act, 2047", link: "https://lawcommission.gov.np/content/13478/civil-investment-fund-act--2047/" },
      { label: "Bonus Act, 2030", link: "https://lawcommission.gov.np/content/12144/12144-bonus-act-2030/" }
    ],
    bareEn:  [
      { label: "Labour Act, 2074", file: "files/cap2/english/Labour_Act_2074_English.pdf", version: "v1.0", date: "2026-11-11" },
      { label: "Contribution-based Social Security Act, 2074", file: "files/cap2/english/Social_Security_Act_2074_English.pdf", version: "v1.0", date: "2026-11-15" },
      { label: "Employee Provident Fund Act, 2019", file: "files/cap2/english/EPF_Act_2019_English.pdf", version: "v1.0", date: "2026-11-15" },
      { label: "Citizens Investment Trust Act, 2047", file: "files/cap2/english/CIT_Act_2047_English.pdf", version: "v1.0", date: "2026-11-15" },
      { label: "Bonus Act, 2030", file: "files/cap2/english/Bonus_Act_2030_English.pdf", version: "v1.0", date: "2026-11-15" }
    ],
    summary: { file: "files/cap2/summary/Employment_Labour_Acts_Summary.pdf", version: "v1.0", date: "2026-12-05" },
    comp:    [
      { label: "Labour Act, 2074", file: "files/cap2/compilation/CAP_II_Applied_Law_Labour_Act_2074_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
    ]
  },
  {
    name:    "Civil Code, 2074 – Part V",
    area:    "5. National Civil Code · 10%",
    covers:  "Contracts and other liabilities",
    video:   { link: "https://youtu.be/nJIdXfJBNRw", date: "2026-10-03" },
    bareNp:  { link: "https://lawcommission.gov.np/content/13455/civil-code-2074/" },
    bareEn:  { file: "files/cap2/english/Civil_Code_2074_Part_V_English.pdf", version: "v1.0", date: "2026-11-15" },
    summary: { file: "files/cap2/summary/Civil_Code_2074_Part_V_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    { file: "files/cap2/compilation/CAP_II_Applied_Law_National_Civil_Code_2074_Contract_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
  },
  {
    name:    "Acts Related to Social Organizations",
    area:    "6. Social Organizations · 5%",
    covers:  "Associations Registration Act, 2034 & Social Welfare Act, 2049",
    video:   { link: "https://youtu.be/w5zyQFrqSMU", date: "2026-10-10" },
    bareNp:  [
      { label: "Associations Registration Act, 2034", link: "https://lawcommission.gov.np/content/12249/12249-association-registration-act/" },
      { label: "Social Welfare Act, 2049", link: "https://www.lawcommission.gov.np/content/12907/social-welfare-act--2049/" }
    ],
    bareEn:  [
      { label: "Associations Registration Act, 2034", file: "files/cap2/english/Associations_Registration_Act_2034_English.pdf", version: "v1.0", date: "2026-11-15" },
      { label: "Social Welfare Act, 2049", file: "files/cap2/english/Social_Welfare_Act_2049_English.pdf", version: "v1.0", date: "2026-11-15" }
    ],
    summary: { file: "files/cap2/summary/Social_Organizations_Acts_Summary.pdf", version: "v1.0", date: "2026-11-11" },
    comp:    [
      { label: "Social Welfare Act, 2049", file: "files/cap2/compilation/CAP_II_Applied_Law_Social_Welfare_Act_2049_Compilation.pdf", version: "v1.0", date: "2026-11-22" }
    ]
  },
  {
    name:    "Public Procurement Act, 2063",
    area:    "7. Public Procurement · 5%",
    soon:    true,
    video:   null,
    bareNp:  { link: "https://lawcommission.gov.np/content/12891/12891-public-procurement-act-2063/" },
    bareEn:  { file: "files/cap3/english/Public_Procurement_Act_2063_English.pdf", version: "v1.0", date: "2026-11-11" },   // same file as CAP III
    summary: null
    // no compilation: Public Procurement is new to the Application Level syllabus (no past questions yet)
  }
];

// Exam corner (CAP II)
window.CAP2_EXAM = [
  { type: "Master revision", title: "Last Minute Revision – All 12 Acts",
    desc: "All 12 Acts of Applied Law in one video, with the summary slides used in the video and a compilation of detailed suggested answers.",
    video: { link: "https://youtu.be/DhlfnhoRQ-k", date: "2026-11-22" },
    files: [
      { label: "Summary deck (slides used in the video)", file: "files/cap2/exam/Last_Minute_Revision_All_12_Acts_Summary.pdf", version: "v1.0", date: "2026-11-22" },
      { label: "Compilation with detailed suggested answers", file: "files/cap2/exam/Last_Minute_Revision_All_12_Acts_Suggested_Answers.pdf", version: "v1.0", date: "2026-11-22" }
    ] },
  { type: "Revision series · MCQ practice", title: "Applied Law MCQ Practice – Free Web Quiz",
    desc: "Exam-style objective questions for ICAN Application Level (new syllabus) in the 10 × 2 + 10 × 1 pattern, with instant explanations and section references.",
    link: "https://application-level-mcq-ican.netlify.app/", cta: "Start quiz", gc: "quiz-open", size: "Free · no sign-up",
    video: { link: "https://youtu.be/61yngLq0hS8", date: "2026-11-07" } },
  { placeholder: true, type: "Next series", title: "Coming soon", desc: "Revision decks and new series for Application Level will appear here." }
];

// ------------------- Nepal Laws – Beyond CA course ------------------------
// (Shown on the page "#beyond-ca". The list keeps its old name BANK_ACTS so nothing else breaks.)
// Acts outside the current CA syllabus. ETA, Payment and Settlement, PPP and Secured Transactions
// join the Advisory Level syllabus from June 2028. Banking laws (NRB, BAFIA, AML, Banking Offence) are in CAP III.
// Same fields as other cards, but no "comp" line (no compilation in this section).
window.BANK_ACTS = [
  {
    name:    "Electronic Transactions Act, 2063",
    area:    "Advisory from June 2028",
    video:   { link: "https://youtu.be/B1OMM7hMgnM", date: "2026-12-19" },
    bareNp:  { link: "https://lawcommission.gov.np/content/13397/electronic--electronic--traded-international-act--2063/" },
    bareEn:  { file: "files/banking/english/Electronic_Transactions_Act_2063_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: { file: "files/banking/summary/Electronic_Transactions_Act_2063_Summary.pdf", version: "v1.0", date: "2026-12-19" }
  },
  {
    name:    "Payment and Settlement Act, 2075",
    area:    "Advisory from June 2028",
    video:   { link: "https://youtu.be/_HvKjrvdS-Q", date: "2026-12-12" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12215/12215-payment-and-settlement-act-20/" },
    bareEn:  { file: "files/banking/english/Payment_and_Settlement_Act_2075_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: { file: "files/banking/summary/Payment_and_Settlement_Act_2075_Summary.pdf", version: "v1.0", date: "2026-12-12" }
  },
  {
    name:    "Public Private Partnership and Investment Act, 2075",
    area:    "Advisory from June 2028",
    video:   null,
    bareNp:  { link: "https://lawcommission.gov.np/content/12168/12168-public-private-/" },
    // lawUpTo: the text ends with the amending Act of 2082.04.14 (30 July 2025); the ordinance of 8 Dec 2026 is not in it
    bareEn:  { file: "files/banking/english/Public_Private_Partnership_and_Investment_Act_2075_English.pdf", version: "v1.0", date: "2026-12-22", lawUpTo: "2025-07-30" },
    summary: null
  },
  {
    name:    "Secured Transactions Act, 2063",
    area:    "Advisory from June 2028",
    video:   null,
    bareNp:  { link: "https://lawcommission.gov.np/content/12227/12227-secured-transaction-act-2063/" },
    bareEn:  { file: "files/banking/english/Secured_Transactions_Act_2063_English.pdf", version: "v1.0", date: "2026-12-22" },
    summary: null
  },
  {
    name:    "Negotiable Instruments Act, 2034",
    area:    "Banking & Payments",
    video:   { link: "https://youtu.be/Ja7RgoNEq9c", date: "2026-12-26" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12209/12209-negotiable-instruments-act-20/" },
    bareEn:  { file: "files/banking/english/Negotiable_Instruments_Act_2034_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: { file: "files/banking/summary/Negotiable_Instruments_Act_2034_Summary.pdf", version: "v1.0", date: "2026-12-27" }
  },
  {
    name:    "Right to Information Act, 2064",
    area:    "Compliance",
    soon:    true,
    video:   null,
    bareNp:  { link: "https://lawcommission.gov.np/content/13400/rights-of-information-act--2064/" },
    bareEn:  { file: "files/banking/english/Right_to_Information_Act_2064_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: null
  }
];

// ----------------------- Notices and corrections ---------------------------
// Newest first. Home page shows the latest 2; the Notices tab shows all.
window.NOTICES = [
  { date: "2026-12-27", title: "New: Negotiable Instruments Act, 2034 – video and summary",
    text: "The complete section-wise video lecture and infographic summary PDF, including practical examples, are now available under Nepal Laws – Beyond CA. The official Nepali text and unofficial English translation are also available.",
    link: "/acts/negotiable-instruments-act-2034", linkText: "Open Negotiable Instruments Act, 2034" },
  { date: "2026-12-22", title: "New: English translations of the PPP and Investment Act, 2075 and Secured Transactions Act, 2063",
    text: "Unofficial English translations (PDF) of both Acts are now available, with links to the official Nepali text. Videos and summaries are coming soon. Both Acts are part of the Advisory Level syllabus from June 2028. The PPP translation does not include the ordinance of 8 December 2026.",
    link: "#beyond-ca", linkText: "Open Nepal Laws – Beyond CA" },
  { date: "2026-12-19", title: "New: Electronic Transactions Act, 2063 – video and summary",
    text: "The video lecture and the summary slides (PDF) on the Electronic Transactions Act, 2063 are now available. The Act is part of the Advisory Level syllabus from June 2028.",
    link: "#beyond-ca", linkText: "Open Nepal Laws – Beyond CA" },
  { date: "2026-12-19", title: "New: Amendment tracker, syllabus guide and list of English translations",
    text: "Amendments shows the ordinances and bills now before Parliament for the Acts on this site. Syllabus explains the switch to the Application and Advisory Levels, with the Acts and sections in each. Translations lists every unofficial English translation on the site, A–Z. The Banking Exams section is now Nepal Laws – Beyond CA course.",
    link: "#syllabus", linkText: "Open the syllabus guide" },
  { date: "2026-12-12", title: "New: Payment and Settlement Act, 2075 (Nepal Laws – Beyond CA course)",
    text: "Video lecture and summary slides (PDF) on the Payment and Settlement Act, 2075 are now available.",
    link: "#beyond-ca", linkText: "Open Nepal Laws – Beyond CA" },
  { date: "2026-12-05", title: "New: CAP II Employment / Labour Related Acts",
    text: "Labour Act, Social Security Act, EPF Act, CIT Act and Bonus Act in one video, with the summary slides (PDF) to download.",
    link: "#cap-ii", linkText: "Open CAP II" },
  { date: "2026-11-29", title: "New: CAP III Punishments and Penalties – All 19 Acts",
    text: "Every offence, fine, imprisonment term and regulator's administrative fine across all 19 Acts, with exam frequency for each Act. Watch the video and download the slides (PDF) from the CAP III Exam corner.",
    link: "#cap-iii", linkText: "Open CAP III" },
  { date: "2026-11-22", title: "New: CAP II / Application Level Last Minute Revision",
    text: "All 12 Acts of Applied Law in one video, with the summary deck and a compilation of detailed suggested answers. Also added: Act-wise suggested answers compilations for CAP II, the Cooperatives Act summary for CAP III and English translations of 4 banking Acts.",
    link: "#cap-ii", linkText: "Open CAP II" },
  { date: "2026-11-16", title: "Correction: NCA Act – Disciplinary Committee (Rule 67)",
    text: "A member's term is one year, and the member MAY be nominated again after the term ends. The notes and slides on the website have been updated: Last Minute Revision summary deck and compilation, and the NCA Act compilation (now v1.1). Thanks to Binayak Regmi for pointing this out 🙏",
    link: "#cap-iii", linkText: "Open CAP III" }
];

// ------------------------------ Playlists ----------------------------------
window.PLAYLISTS = {
  cap3: "https://www.youtube.com/playlist?list=PLoyZ6N3iLkfJv2ojMu_MmMD-ppHW6R5bi",
  cap2: "https://www.youtube.com/playlist?list=PLRZMF96kcNnU"
};

// ------------------------- Amendment tracker -------------------------------
// Shown on the "Amendments" tab. Only Acts covered on this site. One entry per Act.
//   act:     name shown on the card
//   ids:     syllabus.js ids of the Act(s) – used to show the course tags and to list
//            every other Act under "No bill or ordinance pending"
//   stage:   "bill"  = bill in Parliament        "ord"   = ordinance, awaiting Parliament
//            "force" = amendment in force        "draft" = draft / proposal only
//   events:  newest first. The first is shown in full; older ones go under "Earlier changes".
//     process + done draw the progress bar (done = number of steps finished):
//       "bill"      → Registered, General discussion, Committee, Committee report,
//                     Passed by House of Representatives, Passed by National Assembly, Authenticated
//       "ordinance" → Ordinance issued, Tabled in both Houses, Approved by both Houses, Replacement Act authenticated
//       "act"       → Passed by both Houses, Authenticated, In force
//     issued:   for ordinances, the date of issue (used for the 60-day deadline)
//     status:   status exactly as in the tracker Excel (e.g. "Discussion in Committee")
//     sections: sections added / changed (from the tracker)
//     dateText (optional) replaces the formatted date, e.g. "July 2026".
//     repeal   (optional) true when a bill would repeal the whole Act; asOf (optional) date the status was checked, if later than AMENDMENTS_CHECKED.
//
// 60-DAY RULE: an ordinance lapses unless both Houses approve it within 60 days of the first
// meeting of both Houses after it was issued (Article 114 of the Constitution). When the Houses
// meet, put that date in PARLIAMENT.sitting – every ordinance card then shows its deadline.
window.PARLIAMENT = {
  showDeadline: false, // true = show the 60-day deadline on ordinance cards (needs "sitting")
  sitting: null,      // e.g. "2026-12-23" once both Houses have actually met
  note: "Both Houses have been called to meet on 23 December 2026. The 60-day period starts from the first meeting of both Houses."
};
window.AMENDMENTS_CHECKED = "2026-12-19";
window.AMENDMENTS = [
  {
    act: "Banks and Financial Institutions Act, 2073", ids: ["bafia"], stage: "ord",
    summary: "Tighter rules on bank ownership and related-party lending.",
    events: [
      { date: "2026-12-09", issued: "2026-12-09", title: "Ordinance to Amend Some Nepal Acts relating to Finance, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        sections: "2(cha) – 2% changed to 1%; 2(kana) replaced; 52 replaced; 55 – (2A) added, (3A) replaced, (3B)–(3E) added; 57 – (5A), (8A)–(8D) added; 112 replaced",
        changes: [
          "Significant shareholder threshold lowered from 2% to 1% of a bank's shares",
          "Companies linked to directors, officials and their families treated as related parties; lending to them restricted, with listed exceptions",
          "Banks to keep beneficial-ownership records and report related-party lending to NRB every month",
          "Banks may temporarily step in to run troubled PPP projects they have financed, with the public authority's approval",
          "Transfer of property auctioned by banks cannot be blocked by the previous owner's personal liabilities (government dues on the property still payable)"
        ],
        sources: [
          { label: "Kathmandu Post – 1% significant owners", link: "https://kathmandupost.com/money/2026/12/12/bank-shareholders-with-over-1-percent-stake-deemed-significant-owners" }
        ] }
    ]
  },
  {
    act: "Securities Act, 2063", ids: ["securities"], stage: "ord",
    summary: "New investment products, NRN trading and SEBON powers over IPO eligibility.",
    events: [
      { date: "2026-12-09", issued: "2026-12-09", title: "Ordinance to Amend Some Nepal Acts relating to Finance, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        sections: "2(ta1), 29A, 35A, 75A, 75B and 109A added",
        changes: [
          "Specialised investment funds (private equity, venture capital, hedge funds) defined; foreign investors may invest and repatriate proceeds",
          "Infrastructure investment trusts and exchange-traded funds allowed",
          "Non-resident Nepalis may trade securities in both primary and secondary markets",
          "SEBON may set sector-based eligibility criteria for IPOs, including a 70% scoring threshold"
        ],
        sources: [
          { label: "Kathmandu Post", link: "https://kathmandupost.com/money/2026/12/12/bank-shareholders-with-over-1-percent-stake-deemed-significant-owners" }
        ] }
    ]
  },
  {
    act: "Insurance Act, 2079", ids: ["insurance"], stage: "ord",
    summary: "Premium share issues allowed after a Supreme Court ruling, plus ownership caps and new reinsurance options.",
    events: [
      { date: "2026-12-09", issued: "2026-12-09", title: "Ordinance to Amend Some Nepal Acts relating to Finance, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        sections: "2(ga), 2(sa) replaced; 6(1) – (c1) and (f) added; 6(2)(f) wording; 8(1)(a), 25(3), 27(1)(tha), 34, 35, 45, 46, 49, 50, 57, 59, 62 changed; 81A added; 82, 85, 92, 101 changed",
        changes: [
          "Shares may be issued at face value or at a price approved by SEBON – follows the July 2026 Supreme Court ruling that premium issues were not allowed",
          "An individual, family members and related persons together capped at 15% of a proposed insurer's paid-up capital",
          "Family holdings added together when testing the 1% financial-interest threshold",
          "Non-life insurers may enter co-insurance agreements, use alternative risk tools and accept reinsurance from domestic insurers"
        ],
        sources: [
          { label: "Onlinekhabar", link: "https://english.onlinekhabar.com/insurance-companies-allowed-to-issue-shares-at-premium-founder-shareholding-capped-at-15-per-cent.html" }
        ] },
      { date: "2026-05-04", title: "Ordinance to Amend Some Nepal Acts, 2083 – lapsed",
        summary: "This May 2026 ordinance (20 Acts, including the Insurance Act) lapsed after Parliament did not approve it within 60 days. A bill to reinstate its provisions passed the committee stage on 3 December 2026.",
        sources: [
          { label: "Rising Nepal", link: "https://risingnepaldaily.com/news/89301" }
        ] }
    ]
  },
  {
    act: "Public Procurement Act, 2063", ids: ["ppa"], stage: "ord",
    summary: "Second amendment in force since July 2026; a further ordinance in December 2026 tightens bidding rules.",
    events: [
      { date: "2026-12-08", issued: "2026-12-08", title: "Ordinance to Amend Some Nepal Acts relating to Good Governance, Public Procurement and Investment, for Investment Facilitation and Infrastructure Development, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        sections: "2(jha1); 4A(4) and (5) added; 8, 10, 12, 13, 25, 26, 52B, 55, 57, 59, 65, 66A, 74 changed",
        changes: [
          "Price adjustment allowed for construction materials; independently implementable phases can be tendered separately",
          "5% performance guarantee required",
          "Bidders' existing workload and capacity to be examined",
          "Bids substantially above the estimate, or 30% or more below it, excluded"
        ],
        sources: [
          { label: "Kathmandu Post", link: "https://kathmandupost.com/money/2026/12/09/nepal-eases-investment-rules-targeting-infrastructure-summit" }
        ] },
      { date: "2026-07-10", dateText: "July 2026", title: "Public Procurement (Second Amendment) Act, 2083",
        process: "act", done: 3,
        summary: "The April 2026 ordinance was replaced by an Act certified in July 2026.",
        sources: [
          { label: "Himalayan Times – certified", link: "https://thehimalayantimes.com/nepal/president-paudel-certifies-four-key-bills" }
        ] }
    ]
  },
  {
    act: "Public Private Partnership and Investment Act, 2075", ids: ["ppp"], stage: "ord",
    summary: "Same December 2026 ordinance as the Public Procurement Act. This Act joins the Advisory syllabus from June 2028.",
    events: [
      { date: "2026-12-08", issued: "2026-12-08", title: "Ordinance to Amend Some Nepal Acts relating to Good Governance, Public Procurement and Investment, for Investment Facilitation and Infrastructure Development, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        changes: [
          "Definition of \"infrastructure\" in Section 2 replaced, widening the projects that can be done as PPP",
          "Statutory basis for project licences, lender direct agreements and hybrid annuity financing",
          "Government financial commitments to PPP projects to be assessed"
        ],
        sources: [
          { label: "Niti Partners briefing", link: "https://nitipartners.com/case/nepal-ppp-act-amended-ordinance-2026/" }
        ] }
    ]
  },
  {
    act: "Labour Act, 2074", ids: ["labour"], stage: "ord",
    summary: "Minimum wage and social security extended to part-time and probationary workers.",
    events: [
      { date: "2026-12-08", issued: "2026-12-08", title: "Ordinance to Amend Some Nepal Acts relating to Labour and Foreign Employment, for Investment Facilitation and Infrastructure Development, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        sections: "10A and 13A added; 58, 59 and 131 changed",
        changes: [
          "New Section 10A: minimum wage and social security mandatory for part-time and probationary workers",
          "Social Security Fund enrolment made mandatory for workers in all sectors; labour offices to check enrolment"
        ],
        sources: [
          { label: "Onlinekhabar", link: "https://english.onlinekhabar.com/minimum-wages-social-security-made-mandatory-for-part-time-and-probationary-workers.html" }
        ] }
    ]
  },
  {
    act: "Contribution-based Social Security Act, 2074", ids: ["ssa"], stage: "ord",
    summary: "Part of the Application Level employment Acts (s.3–10).",
    events: [
      { date: "2026-12-08", issued: "2026-12-08", title: "Contribution-Based Social Security (First Amendment) Ordinance, 2083",
        process: "ordinance", done: 1, status: "Authenticated – issued as ordinance, awaiting Parliament",
        changes: [
          "Enrolment in the Social Security Fund mandatory for workers in all sectors",
          "Contribution base set at no less than 60% of remuneration"
        ],
        sources: [
          { label: "Kathmandu Post", link: "https://kathmandupost.com/money/2026/12/09/nepal-eases-investment-rules-targeting-infrastructure-summit" }
        ] }
    ]
  },
  {
    act: "Nepal Rastra Bank Act, 2058", ids: ["nrb"], stage: "bill",
    summary: "Broad rewrite of the central bank law: autonomy, digital currency, shorter terms for the top leadership and a wider supervisory reach.",
    events: [
      { date: "", title: "Nepal Rastra Bank (Third Amendment) Bill, 2083",
        process: "bill", done: 2, status: "Discussion in Committee",
        summary: "Tabled in the House of Representatives in June 2026 and under discussion in the Finance Committee. It still needs votes in both Houses.",
        changes: [
          "Digital currency issued by NRB brought within the legal meaning of currency",
          "Committee version cuts the term of the Governor, Deputy Governors and board directors from five years to three",
          "NRB to issue its monetary policy every year on Shrawan 1",
          "NRB supervision extended to the Citizen Investment Trust, Employees Provident Fund and Social Security Fund"
        ],
        sources: [
          { label: "ShareSansar – committee report", link: "https://www.sharesansar.com/newsdetail/nepal-rastra-bank-act-amendment-bill-report-passed-unanimously-by-finance-committee-2026-09-16" }
        ] }
    ]
  },
  {
    act: "Financial Intermediary Societies Act, 2055", ids: ["fis"], stage: "bill",
    summary: "A bill in Parliament would repeal this Act completely. It stays in force until the bill becomes law. The Act is in the current CAP III syllabus but not in the Advisory syllabus.",
    events: [
      { date: "", title: "Bill to Amend and Repeal Some Nepal Laws relating to Finance, 2083", process: "bill", done: 4,
        repeal: true, status: "Committee report passed", asOf: "2026-12-22",
        summary: "The Finance Committee of the House of Representatives passed its report on 22 December 2026. The bill still needs votes in both Houses and the President's certification.",
        changes: [
          "The whole Act would be repealed, not amended",
          "Reason given: micro-credit is now covered by BAFIA, the Nepal Rastra Bank Act and the Cooperatives Act"
        ],
        sources: [
          { label: "Samaya Post – committee report passed", link: "https://www.samayapost.com/12/486818.html" },
          { label: "Onlinekhabar – reasons for repeal", link: "https://www.onlinekhabar.com/2026/07/1973170/what-are-the-dozen-or-so-acts-that-the-finance-ministry-is-going-to-amend-and-repeal" }
        ] }
    ]
  },
  {
    act: "Payment and Settlement Act, 2075", ids: ["pns"], stage: "bill",
    summary: "Joins the Advisory syllabus from June 2028.",
    events: [
      { date: "", title: "Payment and Settlement (First Amendment) Bill, 2083", process: "bill", done: 2, status: "Discussion in Committee",
        summary: "Under discussion in the parliamentary committee. A summary of the changes will be added." }
    ]
  },
  {
    act: "Employee Provident Fund Act, 2019", ids: ["epf"], stage: "bill",
    summary: "Part of the Application Level employment Acts (s.3, 12–15).",
    events: [
      { date: "", title: "Employees Provident Fund (Tenth Amendment) Bill, 2083", process: "bill", done: 2, status: "Discussion in Committee",
        summary: "Under discussion in the parliamentary committee. A summary of the changes will be added." }
    ]
  },
  {
    act: "Citizens Investment Trust Act, 2047", ids: ["cit"], stage: "bill",
    summary: "Part of the Application Level employment Acts (s.15–19).",
    events: [
      { date: "", title: "Citizen Investment Trust (Third Amendment) Bill, 2083", process: "bill", done: 2, status: "Discussion in Committee",
        summary: "Under discussion in the parliamentary committee. A summary of the changes will be added." }
    ]
  },
  {
    act: "Money Laundering Prevention Act, 2064", ids: ["mlpa"], stage: "force",
    summary: "Third amendment in force since July 2026: wider predicate offences and stronger investigation powers.",
    events: [
      { date: "2026-07-10", dateText: "July 2026", title: "Prevention of Money Laundering (Third Amendment) Act, 2083",
        process: "act", done: 3,
        changes: [
          "Smuggling and insider trading added as offences that can be prosecuted as money laundering",
          "Stronger prosecution of laundering linked to tax offences, market manipulation and foreign-exchange offences",
          "Department of Money Laundering Investigation given authority to investigate financial crimes"
        ],
        sources: [
          { label: "Himalayan Times – certified", link: "https://thehimalayantimes.com/nepal/president-paudel-certifies-four-key-bills" }
        ] }
    ]
  },
  {
    act: "Cooperatives Act, 2074", ids: ["coop"], stage: "force",
    summary: "First amendment in force since July 2026, focused on returning savers' money.",
    events: [
      { date: "2026-07-10", dateText: "July 2026", title: "Cooperatives (First Amendment) Act, 2083",
        process: "act", done: 3,
        changes: [
          "Government funds may be used to return savings, recovered later by selling the cooperative's assets",
          "Definition of family and relatives widened",
          "The regulatory Authority supervises, and may audit, cooperatives mainly doing savings and credit"
        ],
        sources: [
          { label: "Himalayan Times – certified", link: "https://thehimalayantimes.com/nepal/president-paudel-certifies-four-key-bills" }
        ] }
    ]
  }
];
