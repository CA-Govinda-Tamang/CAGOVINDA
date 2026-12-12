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
   - Banking: { from: "<exact CAP III Act name>", area: "..." } copies that CAP III
     card (video, Nepali link, English, summary). Update the CAP III card and the
     Banking card updates by itself. Compilations are not shown in Banking.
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

// ------------------------------ Banking Exams ------------------------------
// "from" = copy the CAP III card with exactly this name (video, Nepali link, English, summary).
// New Acts: same fields as other cards, but no "comp" line (no compilation in Banking).
window.BANK_ACTS = [
  { from: "Nepal Rastra Bank Act, 2058",                 area: "Banking" },
  { from: "Banks and Financial Institutions Act, 2073",  area: "Banking" },
  { from: "Money Laundering Prevention Act, 2064",       area: "Compliance" },
  { from: "Banking Offence and Punishment Act, 2064",    area: "Banking" },
  {
    name:    "Electronic Transactions Act, 2063",
    area:    "Payments & Instruments",
    soon:    true,
    video:   null,
    bareNp:  { link: "https://lawcommission.gov.np/content/13397/electronic--electronic--traded-international-act--2063/" },
    bareEn:  { file: "files/banking/english/Electronic_Transactions_Act_2063_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: null
  },
  {
    name:    "Negotiable Instruments Act, 2034",
    area:    "Payments & Instruments",
    soon:    true,
    video:   null,
    bareNp:  { link: "https://lawcommission.gov.np/content/12209/12209-negotiable-instruments-act-20/" },
    bareEn:  { file: "files/banking/english/Negotiable_Instruments_Act_2034_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: null
  },
  {
    name:    "Payment and Settlement Act, 2075",
    area:    "Payments & Instruments",
    video:   { link: "https://youtu.be/_HvKjrvdS-Q", date: "2026-12-12" },
    bareNp:  { link: "https://lawcommission.gov.np/content/12215/12215-payment-and-settlement-act-20/" },
    bareEn:  { file: "files/banking/english/Payment_and_Settlement_Act_2075_English.pdf", version: "v1.0", date: "2026-11-22" },
    summary: { file: "files/banking/summary/Payment_and_Settlement_Act_2075_Summary.pdf", version: "v1.0", date: "2026-12-12" }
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
// Newest first. Shown on the home page (latest 5).
window.NOTICES = [
  { date: "2026-12-12", title: "New: Payment and Settlement Act, 2075 (Banking Exams)",
    text: "Video lecture and summary slides (PDF) on the Payment and Settlement Act, 2075 are now available.",
    link: "#banking", linkText: "Open Banking Exams" },
  { date: "2026-12-05", title: "New: CAP II Employment / Labour Related Acts",
    text: "Labour Act, Social Security Act, EPF Act, CIT Act and Bonus Act in one video, with the summary slides (PDF) to download.",
    link: "#cap-ii", linkText: "Open CAP II" },
  { date: "2026-11-29", title: "New: CAP III Punishments and Penalties – All 19 Acts",
    text: "Every offence, fine, imprisonment term and regulator's administrative fine across all 19 Acts, with exam frequency for each Act. Watch the video and download the slides (PDF) from the CAP III Exam corner.",
    link: "#cap-iii", linkText: "Open CAP III" },
  { date: "2026-11-22", title: "New: CAP II / Application Level Last Minute Revision",
    text: "All 12 Acts of Applied Law in one video, with the summary deck and a compilation of detailed suggested answers. Also added: Act-wise suggested answers compilations for CAP II, the Cooperatives Act summary for CAP III and English translations of 4 banking Acts.",
    link: "#cap-ii", linkText: "Open CAP II" },
  { date: "2026-11-16", title: "📌 Correction: NCA Act – Disciplinary Committee (Rule 67)",
    text: "A member's term is one year, and the member MAY be nominated again after the term ends. The notes and slides on the website have been updated: Last Minute Revision summary deck and compilation, and the NCA Act compilation (now v1.1). Thanks to Binayak Regmi for pointing this out 🙏",
    link: "#cap-iii", linkText: "Open CAP III" }
];

// ------------------------------ Playlists ----------------------------------
window.PLAYLISTS = {
  cap3: "https://www.youtube.com/playlist?list=PLoyZ6N3iLkfJv2ojMu_MmMD-ppHW6R5bi",
  cap2: "https://www.youtube.com/playlist?list=PLRZMF96kcNnU"
};
