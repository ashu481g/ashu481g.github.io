// ─────────────────────────────────────────────────────────────
//  Placement videos — edit this file to add or change videos.
//
//  Each video needs a title and ONE playable source:
//    driveId : Google Drive file ID (share as "Anyone with the link")
//              e.g. drive.google.com/file/d/<THIS PART>/view
//    youtube : YouTube video ID
//    mp4     : direct link to an .mp4 file
//
//  zoom    : original Zoom link, kept for reference. Zoom does not let
//            recordings play inside other sites, so a Zoom-only video
//            shows "Drive copy needed" until you add its driveId.
// ─────────────────────────────────────────────────────────────
window.PLACEMENT = [
  {
    id: "csc",
    name: "CSC",
    videos: [
      {
        id: "pricing-abstract",
        title: "Pricing and Abstract",
        driveId: "",
        zoom: "https://iiml-ac-in.zoom.us/rec/share/amyas28g9e5wM5Ub-cS6rjlUxC5ZX5tc-mbCndlcuJne5DKfLJ-B6rj9YxonStk.K7V1rQcYVSQ9tuL0"
      },
      {
        id: "pevc-ma",
        title: "PE/VC and M&A",
        driveId: "",
        zoom: "https://iiml-ac-in.zoom.us/rec/share/4LqVx-0Dj-WbhZeLkqc8dvdoQDhHhXzDbD8FrU58ceFyBCbPu5wC6iBUVD0AIM7m.bcOu0YOdi-LvIefs"
      },
      {
        id: "guesstimates-market-entry",
        title: "Guesstimates and Market Entry",
        driveId: "",
        zoom: "https://iiml-ac-in.zoom.us/rec/share/909PgYOv2vXybW1wTS48dHR_g5F38utvKi7hQYKFVPFb0d2U6uDDqBvahR8ojknH.XZ7Rha9vL2EImzds"
      },
      {
        id: "profitability-growth",
        title: "Profitability and Growth",
        driveId: "1AH1eHqz86bJ76b2CdPY_8IpilPLWjHT4"
      }
    ]
  },
  {
    id: "sigfi",
    name: "SigFi",
    videos: [
      { id: "fra",               title: "Financial Reporting & Analysis (FRA) Primer", driveId: "1m8oEAbTxixkx7rYgGIOW9ELsR-rp31nM" },
      { id: "corporate-finance", title: "Corporate Finance Primer",                    driveId: "1XGGO14vbe_CnEo3lVGo7fnYVP6WxQo7O" },
      { id: "portfolio-mgmt",    title: "Portfolio Management Primer",                 driveId: "1b0naiocA2pkBT_MEItxHwacV5ObDmT9j" },
      { id: "derivatives",       title: "Derivatives Primer",                          driveId: "1nCcfCBnCeor313swJ7EE7lmavSaHitzp" },
      { id: "valuations",        title: "Valuations Primer",                           driveId: "18rHHSnT3pYdjwBu0V3lVZPXnvsEjMt_M" },
      { id: "fixed-income",      title: "Fixed Income Primer",                         driveId: "1oxPRSCp52S9CqqP2UpPjgSz6MeLWmcRg" },
      { id: "markets",           title: "Markets Primer",                              driveId: "1ceW8f3beaI9KY0CpgyGLvhFbWfao7c1k" }
    ]
  },
  {
    id: "biztek",
    name: "BizTek",
    videos: [
      { id: "demystifying-pm",   title: "Demystifying Product Management",                      driveId: "1eeaZpZuaPiYBUVpcXpjFi32SqVVRfw3D" },
      { id: "pm102-rca-gtm",     title: "PM102: RCA, Moonshot and GTM",                         driveId: "1nY7JW1l6dr3KxIj5IfT57Z-N8CQfSdRH" },
      { id: "pm102-pd-pi-app",   title: "PM102: Product Design, Product Improvement and App Analysis", driveId: "13FyQPd0P-6unfmINJoI3vP9Xb04jstKk" },
      { id: "ai-for-pms",        title: "Product Domain Preparation: AI for PMs",               driveId: "16PBgNrcSdF7QjXqxAM6Dtg8XHIwGI2HV" }
    ]
  },
  {
    id: "disha",
    name: "Disha",
    videos: [
      { id: "profitability", title: "Profitability",              driveId: "1iLkWUFXvvc-O3rUAbCSw3cB_8Uaj2KbK" },
      { id: "growth",        title: "Growth",                     driveId: "1Eb4wI5QhzeYyl5c8cmHWPUpFklECScQB" },
      { id: "market-entry",  title: "Market Entry",               driveId: "1sSH1jAxbhvaUTMEpXiBbXFHE3kRQWxJ1" },
      { id: "pricing",       title: "Pricing",                    driveId: "1rsQ5FY9H4ny7fUEUWe76154TPnQSlPR5" },
      { id: "ma-dd-pevc",    title: "M&A, Due Diligence and PE/VC", driveId: "1S7XKBZhlz3r2zGyErsM4XBhE_gyx2t4u" },
      { id: "abstract-case", title: "Abstract Case",              driveId: "1RmjYE3-y4LQiULUrGCkdENmREGST1GRZ" }
    ]
  }
];
