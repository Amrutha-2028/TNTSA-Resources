/* =========================================================
   FROM THE OFFICIAL EVENT GUIDE · 2027 & 2028
   ---------------------------------------------------------
   Time limits, round structure, key rules, and rating-form
   points for each event, taken from the per-event pages of
   TSA's "High School Competitive Events Guide for the 2027 &
   2028 National TSA Conferences".

   Read from the per-event PDFs posted at
   https://www.pca-tsa.org/HS/ (checked December 18, 2026).
   That folder also holds Coding, Geospatial Technology,
   Senior Solar Sprint, and System Control Technology, but
   those four files are from the older 2025 & 2026 guide and
   are not 2027 events, so they are left out here.

   Fields
   pdf      File name in the folder above
   time     Time limits (in the guide's order)
   rounds   How the event runs at Nationals
   rules    Key regulations: sizes, page limits, materials
   score    Rating form sections: [round, section, points]
   total    Rating form TOTAL (only when the form prints one)
   genai    true = GenAI permitted, false = not permitted
   attire   Only set when it differs from standard TSA attire
   careers  Careers the guide links to the event
   ========================================================= */

const GUIDE_SOURCE = {
    label: "2027 & 2028 HS Competitive Events Guide, per-event pages (PDFs)",
    folder: "https://www.pca-tsa.org/HS/",
    checked: "December 18, 2026"
};

const GUIDE = {

"animatronics": {
    pdf: "HS - Animatronics.pdf",
    time: [
        "Setup: up to 5 minutes (four teams set up at once)",
        "Presentation: up to 5 minutes; the timekeeper stops you at 5:00",
        "Judges’ questions: up to 2 minutes"
    ],
    rounds: [
        "Preliminary: sign up for a time at check-in, then present the device and portfolio. 2–3 team members set up, present, and interview.",
        "Take your portfolio back after judging. You need it again in the semifinal.",
        "12 semifinalists repeat the same presentation/interview. Top 10 finalists are announced at the awards ceremony."
    ],
    rules: [
        "Resting size: no more than 15″ deep × 3′ wide × 4′ high. The device may move beyond the display during the demonstration.",
        "A removable exterior shell or skin is required so judges can see the internal parts. If it isn’t removable, the entry isn’t judged.",
        "At least three separate movements, using fluid power; sound, lights, and sensors; and gears, linkages, and/or cabling.",
        "Control technology must be used during the performance.",
        "No wet cell batteries. AC power is available only during the presentation/interview.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title page (1 page), table of contents, Student Copyright Checklist (1 page), Resources and AI Reflection (max 4 pages)."
    ],
    score: [
        ["Preliminary", "Model appearance", 60],
        ["Preliminary", "Model function", 70],
        ["Preliminary", "Presentation/interview", 30],
        ["Preliminary", "Documentation portfolio", 20]
    ],
    total: 180,
    genai: true,
    careers: ["Amusement park robotics maintenance engineer", "Electronics technician", "Film industry special effects engineer", "Industrial designer", "Toy developer"]
},

"architectural-design": {
    pdf: "HS - Architectural Design.pdf",
    time: [
        "Walk-through video URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Walk-through video: 2 minutes maximum",
        "Semifinal presentation/interview: up to 20 minutes total (3 setup, 10 presentation, 5 questions, 2 breakdown)"
    ],
    rounds: [
        "Video and portfolio are judged first. The top 24 then turn in a study model on site (no more than 2 members check it in); every team must bring a model.",
        "Study models are judged without students or advisors present. 12 semifinalists are posted.",
        "Semifinal: 1–4 members present the study model and interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Study model sits on a site board no larger than 20″ × 20″. Foam core is suggested; ½″ or thicker foam core is recommended for the site board.",
        "Bring a printed portfolio (clear front cover, single-sided) to set with the study model, within the 20″ × 20″ footprint.",
        "Portfolio pages, in order: title page (1); table of contents; design interpretation and merits (max 2); construction systems (max 6); schedule of finish materials (1); drawings (site plan, floor plans, roof plan, elevations, sections, interior views); 3D rendering (1); study model photos (max 3 pages, 4 photos per page); references; consent forms; Resources and AI Reflection (max 4).",
        "The video link must open without permissions or downloads (an unlisted YouTube link works)."
    ],
    score: [
        ["Preliminary", "Tier 1: virtual walk-through video", 60],
        ["Preliminary", "Tier 1: documentation portfolio", 110],
        ["Preliminary", "Tier 2: study model", 100],
        ["Semifinal", "Presentation/interview", 50]
    ],
    total: 320,
    genai: true,
    careers: ["Appraiser", "Architect", "Construction manager", "Interior designer", "Urban and regional planner"]
},

"artificial-intelligence": {
    pdf: "HS - Artificial Intelligence.pdf",
    time: [
        "Preliminary test: 1 hour, taken individually by every member at the same time",
        "Semifinal: 75 minutes to plan and build the solution"
    ],
    rounds: [
        "Every member takes the test alone. The top 12 scorers qualify as semifinalists.",
        "Semifinalists get a problem, criteria, and materials on site and build a solution with a GenAI tool. Solutions are shown to judges when finished or when time runs out.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Test: bring a Wi-Fi laptop or tablet that runs on battery for 2 hours (Chrome preferred), an optional mouse, and two No. 2 pencils.",
        "Semifinal: bring a fully charged Wi-Fi laptop with Edge, Chrome, or Firefox. There are no outlets; a power bank is allowed.",
        "No external keyboards, monitors, or printed references. TSA provides no internet; you may bring a hotspot (connection not guaranteed).",
        "Each participant makes a PDF for each solution that lists the GenAI tools used."
    ],
    score: [
        ["Preliminary", "Test score", 50],
        ["Semifinal", "Testing of solution", 80]
    ],
    total: 130,
    genai: true,
    careers: ["Information & support services", "Web & digital communications", "Cybersecurity engineer"]
},

"audio-podcasting": {
    pdf: "HS - Audio Podcasting.pdf",
    time: [
        "Audio URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Podcast: more than 1 minute and less than 5 minutes, from first sound to last sound",
        "Semifinal: 36 hours from the semifinalist meeting to finish and submit the on-site podcast(s); number and length are announced at that meeting",
        "Going under or over the time limit costs 5 points per 15 seconds"
    ],
    rounds: [
        "Judges score the podcast to pick the top 24 (not posted), then score those portfolios to pick 12 semifinalists, posted on the first full day.",
        "Semifinalists pick up an on-site challenge (competition attire required), record with their own equipment, and submit a link and a Student Copyright Checklist PDF.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "The URL must point straight to the audio file, with no permission requests or software installs.",
        "First names may be used in the podcast, but no last names, school name, or state.",
        "All audio must be the team’s original work from this school year. Free, non-copyrighted sounds and loops are allowed if documented.",
        "Cover art is required: JPEG or PNG, square, 1400 × 1400 pixels.",
        "Portfolio PDF pages: title (1), table of contents, cover art (1), self-evaluation using the Tier 1 criteria (1), voice timeline, outside audio elements, hardware/software/instruments (1), references, Student Copyright Checklist (1), Resources and AI Reflection (max 4).",
        "The guide gives two different under-time penalties: 5 points per 15 seconds (Time Limits) and 5 points per 5 seconds (Regulations). Ask your advisor which applies."
    ],
    score: [
        ["Preliminary", "Tier 1: audio podcast", 70],
        ["Preliminary", "Tier 2: documentation portfolio", 60],
        ["Semifinal", "On-site podcast", 70]
    ],
    total: 200,
    genai: true,
    careers: ["Artist", "Audio designer or engineer", "Audio operator or technician", "Broadcast technician", "Music composer"]
},

"automated-manufacturing-systems": {
    pdf: "HS - Automated Manufacturing Systems.pdf",
    time: [
        "Phase 1, setup: 20 minutes",
        "Phase 2, planning: 25 minutes for analysis, brainstorming, and planning",
        "Phase 3, building: 2.5 hours to build and program the solution",
        "Demonstration plus a 5-minute interview"
    ],
    rounds: [
        "One on-site round: teams get the problem, plan, build, and program their system, then demonstrate it and interview.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "All programs are written on site. Using or editing code, blocks, or subroutines made before the event means disqualification.",
        "No step-by-step build instructions. Reference materials such as syntax guides, wiring diagrams, and datasheets are allowed.",
        "Bring your own laptop and offline programming software; TSA provides no internet. Label the laptop and tool box(es) with team ID, advisor name, and advisor phone number.",
        "Tool boxes together may not exceed 20″ × 20″ × 40″ (laptop, charger, and paper/pencil don’t count).",
        "The kit must include: sensors; motors or servos; lights and a sound device; drive train parts; structural parts; and 12 each of three object types (balls, blocks, cylinders) in three colors. 3D-printed objects are fine.",
        "No cutting tools, power tools, glue, or tape. Bring a surge-protected power strip and an extension cord of 6″ or more.",
        "Judges look for continuous-cycle, autonomous operation and lean design. The guide gives two example problems: a quality inspection conveyor and a roller coaster boarding gate."
    ],
    score: [
        ["Final", "Engineer’s guide (written work)", 20],
        ["Final", "Solution to problem", 60],
        ["Final", "Programming structure", 20],
        ["Final", "Demonstration/interview", 10]
    ],
    total: 110,
    genai: false,
    careers: ["Manufacturing automation engineer", "Mechatronics technician", "PLC programmer", "Robotics engineer", "Systems integrator", "Control systems engineer", "Electro-mechanical technician"]
},

"biotechnology-design": {
    pdf: "HS - Biotechnology Design.pdf",
    time: [
        "Semifinal presentation/interview: up to 10 minutes (1 setup, 7 presentation, 2 questions)"
    ],
    rounds: [
        "Preliminary: the display (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: up to 2 team members present from a battery-powered laptop. Projectors are not allowed. You may point to your display and portfolio.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Free-standing display, portfolio included, may not exceed 15″ deep × 2.5′ wide × 4′ high. A model or prototype is optional but must fit inside.",
        "No AC power. Dry cells or solar cells are allowed but must fit in the display. Switch everything off after setup and post startup instructions for judges.",
        "No harmful or illegal substances, viruses, live plants, animals, dangerous processes, or foul odors.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents, problem (1), chosen and rejected solutions (max 3), real-life scenario (1), supplementary info (max 4), slide printout, at least 3 types of cited resources, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: interactive display", 80],
        ["Preliminary", "Tier 2: documentation portfolio", 60],
        ["Semifinal", "Presentation/interview", 60]
    ],
    total: 200,
    genai: true,
    careers: ["Bioinformatics processor", "Food scientist", "Microbiologist", "Radiographer", "Quality control analyst"]
},

"board-game-design": {
    pdf: "HS - Board Game Design.pdf",
    time: [
        "Semifinal: up to 5 minutes to set up the game and 5 minutes to repackage it",
        "Semifinal demonstration/interview: up to 10 minutes (7 demonstration, 3 interview)",
        "Missing a time limit costs points as shown on the rubric"
    ],
    rounds: [
        "Preliminary: packaging and the game (Tier 1), then the portfolio (Tier 2), are judged. 12 semifinalists are posted.",
        "Semifinal: 2–4 members set up, demonstrate, interview, and repackage.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "The packaged game may not exceed 12″ × 18″ × 3″, or it isn’t judged.",
        "Everything must be original and made by the team. Commercial dice and sand timers are allowed.",
        "A judge must be able to set up the game within 5 minutes of opening it and repackage it within 5 minutes.",
        "Put the instructions in the box and in the portfolio. No weapons or violence. Only your team ID number may appear on the game or portfolio.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents (1), overview (1), audience (1), instructions, creation process (max 2), engineering drawings, cost summary (1), construction photos (max 4), Student Copyright Checklist (1), references (1), consent forms, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: packaging", 30],
        ["Preliminary", "Tier 1: board game", 30],
        ["Preliminary", "Tier 2: documentation portfolio", 80],
        ["Semifinal", "Demonstration/interview", 50]
    ],
    total: 190,
    genai: true,
    careers: ["Product/packaging designer", "Board game designer", "Electronic game designer", "Electronic game technician", "Technical writer"]
},

"cad-architecture": {
    pdf: "HS - CAD Architecture.pdf",
    time: [
        "Setup: 30 minutes",
        "Drawing: 3 hours",
        "Interview: 2 minutes"
    ],
    rounds: [
        "One on-site round: draw the solution, submit it as a PDF, then sign up for a 2-minute interview.",
        "Judges grade the PDF on screen. Top 10 finalists are announced at awards."
    ],
    rules: [
        "You may enter CAD Architecture or CAD Engineering, not both.",
        "Bring one CPU and one monitor (a laptop is recommended), your software, a surge-protected power strip, reference materials (hard copy recommended), and pencils.",
        "Installed CAD software is preferred. Web-based CAD is allowed with your own hotspot; TSA provides no internet.",
        "You need internet to submit the PDF, and TSA won’t provide it. Name the file with only your student ID number (multiple PDFs end in a, b, …).",
        "No sharing solutions, references, hardware, or software. You don’t bring anything to the interview."
    ],
    score: [
        ["Final", "Solution to problem", 40],
        ["Final", "Layout", 60],
        ["Final", "Architectural application", 20],
        ["Final", "Interview", 30]
    ],
    total: 150,
    genai: false,
    careers: ["Architect", "Automobile designer", "CAD professional", "Machine designer"]
},

"cad-engineering": {
    pdf: "HS - CAD Engineering.pdf",
    time: [
        "Setup: 30 minutes",
        "Drawing: 3 hours",
        "Interview: 2 minutes"
    ],
    rounds: [
        "One on-site round: draw the solution, submit it as a PDF, then sign up for a 2-minute interview.",
        "Judges grade the PDF on screen. Top 10 finalists are announced at awards."
    ],
    rules: [
        "You may enter CAD Engineering or CAD Architecture, not both.",
        "Bring one CPU and one monitor (a laptop is recommended), your software, a surge-protected power strip, reference materials (hard copy recommended), and pencils.",
        "Installed CAD software is preferred. Web-based CAD is allowed with your own hotspot; TSA provides no internet.",
        "You need internet to submit the PDF, and TSA won’t provide it. Name the file with only your student ID number (multiple PDFs end in a, b, …).",
        "No sharing solutions, references, hardware, or software. You don’t bring anything to the interview."
    ],
    score: [
        ["Final", "Solution to problem", 70],
        ["Final", "Layout", 50],
        ["Final", "Engineering application", 20],
        ["Final", "Interview", 30]
    ],
    total: 170,
    genai: false,
    careers: ["Engineer", "Automobile designer", "CAD professional", "Machine designer"]
},

"chapter-team": {
    pdf: "HS - Chapter Team.pdf",
    time: [
        "Preliminary: 1-hour parliamentary procedure test",
        "Semifinal: 15 minutes with no penalty, up to 17 minutes with penalty, for setup, parliamentary actions, business items, and presentation",
        "Over 15 minutes costs 5 points per evaluator for each 30 seconds (15:01–15:30 = 5 points, up to 16:31–17:00 = 20 points)",
        "The secretary gets 5 more minutes afterward to write the minutes"
    ],
    rounds: [
        "Preliminary: all six members take the test individually. The team’s average score counts.",
        "Semifinal: the same six members run a chapter business meeting with a call to order, pledge, roll call, order of business, and closing ceremony.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "One team of exactly six per chapter: president, vice president, secretary, treasurer, reporter, and sergeant-at-arms. They don’t need to be elected chapter officers.",
        "Chapter Team has extra attire requirements on top of standard competition attire, in both rounds. See the National TSA Dress Code.",
        "Test: bring a Wi-Fi laptop or tablet that runs on battery for 2 hours (Chrome preferred), an optional mouse, and two No. 2 pencils.",
        "You may not bring written materials into the meeting room. TSA provides the minutes, treasurer’s report, TSA creed, five parliamentary actions, paper, six pens, a calculator, and six 3″ × 5″ cards.",
        "Officers other than the president can earn bonus points for up to three extra motions; harder motions score higher.",
        "Set the table with officer symbols and a gavel: U.S. flag to the right of the president’s rostrum, host state flag to the left.",
        "Don’t mention your school, chapter, city, or state. A state name on a TSA patch is fine."
    ],
    score: [
        ["Preliminary", "Test score (team average)", 50],
        ["Semifinal", "Preparation for meeting", 30],
        ["Semifinal", "Knowledge of TSA", 20],
        ["Semifinal", "Knowledge of parliamentary procedure", 140]
    ],
    total: 240,
    genai: false,
    attire: "TSA competition attire plus the extra Chapter Team requirements in the National TSA Dress Code.",
    careers: []
},

"childrens-stories": {
    pdf: "HS - Childrens Stories.pdf",
    time: [
        "The book should take no more than 10 minutes to read and view (12 minutes maximum, no minimum)",
        "Semifinal presentation: 10 minutes on illustration, design, writing, editing, and book construction",
        "Semifinal interview: 5 minutes"
    ],
    rounds: [
        "Preliminary: the storybook (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: up to 3 members present the book and interview. Everyone should be ready to discuss the illustrations.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "The book may not exceed 12″ × 12″ closed. Any number of inside pages. Written for children 12 and younger.",
        "1,500 words maximum: minus 5 points per 100 words over, and 2,000 or more words is disqualified. Write the word count inside the front cover.",
        "At least 7 original illustrations; the cover can count as one. Computer art must be built from basic lines and shapes. No templates or existing characters.",
        "Everything, including the binding, must be the team’s own work. No professional binding and no copyrighted material.",
        "Authors’ and illustrators’ names may go on the cover.",
        "Run at least two field tests with children in your target age, each signed off by your advisor.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents, purpose (1), construction photos, field test summary (max 2), research summary (1), project summary (1), tools and techniques (1), references (1), consent forms, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: storybook", 130],
        ["Preliminary", "Tier 2: documentation portfolio", 100],
        ["Semifinal", "Presentation and interview", 40]
    ],
    total: 270,
    genai: true,
    careers: ["Writer", "Illustrator", "Educator", "Editor", "Publisher", "Graphic artist"]
},

"cybersecurity": {
    pdf: "HS - Cybersecurity.pdf",
    time: [
        "48 hours from the orientation meeting to complete the online challenge",
        "You must attend orientation to get access to the challenges"
    ],
    rounds: [
        "One online capture-the-flag challenge on the Virginia Tech U.S. Cyber Range platform.",
        "Scores are based on challenges solved and how long each one took. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Register your team on the Virginia Tech U.S. Cyber Range CTF platform before the conference. Teams can’t be set up on site.",
        "Bring your own computers, software, and internet access.",
        "Sharing information with other teams, including on online forums, means automatic disqualification. You may talk within your own team.",
        "Sample categories: web security (SQL injection, command injection, directory traversal, XSS), forensics (disk images, memory dumps, packet captures), cryptography, and reverse engineering (buffer overflows, format strings)."
    ],
    score: [
        ["Final", "Cybersecurity challenge", 55]
    ],
    total: 55,
    genai: true,
    careers: ["Vulnerability assessor", "Chief information security officer", "Forensic expert", "Security architect", "Security director", "Incident responder", "Security manager", "Security auditor", "Cryptographer", "Security engineer", "Security analyst"]
},

"data-science-and-analytics": {
    pdf: "HS - Data Science and Analytics.pdf",
    time: [
        "Portfolio PDF and digital poster PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Preliminary poster presentation: no more than 10 minutes (2 setup, 6 presenting, 2 cleanup)",
        "Semifinal: 2-hour on-site challenge, submitted online"
    ],
    rounds: [
        "Preliminary: the portfolio (Tier 1) and digital poster (Tier 2) are judged, and every entrant presents the poster on site. 12 semifinalists are posted.",
        "Semifinal: you get a data set on a TSA USB drive or link and have 2 hours to make a visualization and write a synopsis of no more than 250 words, with snapshots.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Digital poster: one-page PDF covering purpose, the issue, impacts, supporting information, and research. TSA’s template is optional.",
        "Portfolio PDF pages: title (1), table of contents, introduction and data overview (1), data dictionary (max 2), methods (1), results, conclusions (max 2), next steps (1), appendix of raw analysis, citations, Student Copyright Checklist (1), consent forms, bibliography, Resources and AI Reflection (max 4).",
        "The bibliography must use a professional citation style (MLA, APA, Chicago, IEEE, …) and at least 3 types of resources. Not using a professional style is a 20% rules violation.",
        "Semifinal: bring a laptop, a USB adapter, and your own Wi-Fi; a spare battery, mouse, and power bank are optional. No outlets or internet are provided. Work started before the conference is disqualified.",
        "Any GenAI tool (ChatGPT, Gemini, Copilot, …) may be used in the semifinal."
    ],
    score: [
        ["Preliminary", "Tier 1: documentation portfolio", 80],
        ["Preliminary", "Tier 2: digital poster presentation", 70],
        ["Semifinal", "Visualization and synopsis", 80]
    ],
    total: 230,
    genai: true,
    careers: ["Data scientist", "Data analyst", "Actuary", "Economist", "Epidemiologist", "Forensic accountant", "Market researcher", "Meteorologist", "Operations research analyst", "Quality engineer", "Data engineer"]
},

"debating-technological-issues": {
    pdf: "HS - Debating Technological Issues.pdf",
    time: [
        "Prep: 5 minutes after the topic is announced and sides are drawn",
        "Debate order: Pro speaker 2, Con speaker 2, team conference 1, Pro cross-examines Con 2, Con cross-examines Pro 2, team conference 1, Pro rebuttal 2, Con rebuttal 2 (minutes, maximums)",
        "A “15 seconds” card goes up at 1:45. Speaking over time costs 5 points. A cross-examination answer may run up to 15 seconds over with no penalty."
    ],
    rounds: [
        "Check-in: one member shows the coordinator two copies of the portfolio (or the team is disqualified) and signs up for a time.",
        "Preliminary: report to the prep room 15 minutes early. One team draws Pro or Con; the other takes the opposite side.",
        "12 semifinal teams debate using the same format. Scores reset for the semifinal and are not added to preliminary scores. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Research all three annual topics from both the Pro and Con sides.",
        "Reference list: one 8½″ × 11″ sheet (both sides OK) covering all three topics, typed in 10-point font or larger, in MLA format. URLs alone don’t count. Give the judges a copy, or you can’t debate.",
        "Portfolio (two copies, clear front report cover): title page, table of contents, reference list, Resources and AI Reflection (max 4 pages).",
        "Notes must be handwritten on 3″ × 5″ cards. A 3-ring binder of cited references is allowed. No electronic devices of any kind; only traditional stopwatches.",
        "Both members must speak at the podium at least once. Aggressive behavior, belittling, or shouting means immediate disqualification."
    ],
    score: [
        ["Each round", "Debate", 110],
        ["Each round", "Documentation portfolio", 20]
    ],
    total: 130,
    genai: true,
    careers: ["Broadcast media specialist", "Lawyer", "Motivational speaker", "Public relations executive"]
},

"digital-video-production": {
    pdf: "HS - Digital Video Production.pdf",
    time: [
        "Video URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Video: 5 minutes maximum, no minimum, from first sound to last sound. Going over costs 5 points.",
        "Semifinal interview: up to 10 minutes"
    ],
    rounds: [
        "Preliminary: the video (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Host the video anywhere (an unlisted YouTube link works), as long as it opens directly with no access requests. It must play in VLC on Windows.",
        "All footage, graphics, effects, and audio must be made by the participants. Cite everything else, with written permission for copyrighted material.",
        "No weapons or violence (General Rules, section H).",
        "Portfolio PDF pages: title (1), table of contents, purpose and description (1), self-evaluation using the rating form (1), hand-sketched storyboard (no screenshots), script, hardware/software list (1), references, permission letters, Student Copyright Checklist (1), signed consent forms for everyone in the video, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: digital video", 70],
        ["Preliminary", "Tier 2: documentation portfolio", 40],
        ["Semifinal", "Interview", 40]
    ],
    total: 150,
    genai: true,
    careers: ["Audio/video operator or technician", "Cinematographer", "Film/video editor", "Screen editor"]
},

"dragster-design": {
    pdf: "HS - Dragster Design.pdf",
    time: [
        "Turn in the dragster and portfolio at the time and place in the conference program",
        "Every raceable car makes one qualifying run. Judges then check specs, and the top 16 legal cars go to the final race.",
        "The 16 qualifying builders each have a 5-minute interview"
    ],
    rounds: [
        "Qualifying: one timed run per car, then a spec inspection. Cars outside the specs or tolerances are disqualified.",
        "Final: the top 16 race and sign up for interviews after the list is posted. Construction, portfolio, interview, and race points decide the top 10."
    ],
    rules: [
        "Check Themes & Problems for this year’s “Special Design Challenge Requirements.”",
        "The track is 20 meters from start to finish. TSA provides all CO₂ cartridges.",
        "No repairs or maintenance after check-in. A car that loses a wheel, bearing, or screw eye is out, and damaged wheels can’t be replaced.",
        "Technical drawing: two views (top and side) with metric dimensions, on one sheet no larger than 11″ × 17″ (fold it to fit). Drafting or CAD is fine. The title block shows only your ID number.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents (1), technical drawing (1), materials list (1), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Final", "Dragster construction", 30],
        ["Final", "Documentation portfolio", 50],
        ["Final", "Interview", 20],
        ["Final", "Race", 55]
    ],
    total: 155,
    genai: true,
    careers: ["Aeronautical engineer", "Automotive designer", "Automotive modeler", "Industrial designer", "Industrial engineer", "Mechanical engineer", "Race car engineer"]
},

"drone-challenge": {
    pdf: "HS - Drone Challenge.pdf",
    time: [
        "Pit setup: 10 minutes before your assigned time",
        "Practice: a 30-minute session, rotating 3 minutes at a time in the practice tent; judges do the safety check during this session",
        "Challenge: 10-minute running clock",
        "Semifinal interview: 10 minutes"
    ],
    rounds: [
        "Preliminary: the drone is tested in the challenge (Tier 1), then the portfolio is judged (Tier 2). 12 semifinalists are posted.",
        "Semifinal: 10-minute interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Attire: TSA competition attire plus safety glasses and a safety vest.",
        "The drone must have four motors and four propellers and be built from open-source parts (a buildable kit is fine). No commercial drones such as the Mavic Pro or Mini.",
        "Propellers 4″–8″, motor-to-motor diagonal 6″–14″, guards required, and it must fit an 18″ × 18″ go/no-go box. Propellers must be removable.",
        "It needs magnets or grippers for this year’s theme, adjustable landing gear (magnets and grippers don’t count), and a pilot camera.",
        "Batteries must be commercially available Li-ion or LiPo. Bring two welding blankets (4′ × 6′ minimum) and charge on them. Laptops run on battery only.",
        "Outside the competition tent, remove propellers or the battery. Any drone powered on in the pits while another is flying costs 10 points.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents (1), build photo log, wiring schematics, flight software, engineered drawings (max 4, up to 11″ × 17″), bill of materials (max 2), flight rules at the conference site (max 2), resources, TRUST certificates for each member, Student Copyright Checklist (1), Resources and AI Reflection."
    ],
    score: [
        ["Preliminary", "Tier 1: testing of drone", 60],
        ["Preliminary", "Tier 2: documentation portfolio", 80],
        ["Semifinal", "Interview", 40]
    ],
    total: 180,
    genai: true,
    attire: "TSA competition attire, safety glasses, and a safety vest.",
    careers: []
},

"engineering-design": {
    pdf: "HS - Engineering Design.pdf",
    time: [
        "Semifinal demonstration/presentation/interview: 10 minutes (6 to demonstrate and present, 4 for questions)"
    ],
    rounds: [
        "Preliminary: no more than 2 members check in the portfolio, display, and prototype. Display and prototype scores pick the top 24 (not posted); portfolio scores then pick 12 semifinalists.",
        "Semifinal: up to 3 members demonstrate and present in front of the display. You get a new performance parameter at the conference (for example a target distance or load) and may use portfolio data to set up.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "The free-standing display may not exceed 15″ deep × 2.5′ wide × 4′ high. A physical prototype/model is required and must fit within it.",
        "Power must come from dry cells or solar cells and fit inside the display. Switch it off after setup and give judges startup instructions.",
        "No harmful or illegal substances, viruses, live plants, animals, or dangerous demonstrations.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents, problem (1), information gathering and history (1), three possible solutions (1 page each), visual of the chosen solution, iteration and testing summary (at least 4 pages), how it meets the theme (1), references in a professional style, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: display and prototype/model", 40],
        ["Preliminary", "Tier 2: documentation portfolio", 110],
        ["Semifinal", "Demonstration/presentation/interview", 50]
    ],
    total: 200,
    genai: true,
    careers: ["Engineer", "Environmental scientist", "Health and safety specialist", "Manufacturing consultant", "Mechanical engineer"]
},

"extemporaneous-speech": {
    pdf: "HS - Extemporaneous Speech.pdf",
    time: [
        "Preparation: 15 minutes",
        "Speech: 3–5 minutes, from the first word to the end",
        "Each judge takes 1 point per 10 seconds over 5 minutes or under 3 minutes"
    ],
    rounds: [
        "Preliminary: draw a topic, prepare for 15 minutes, state the topic, and speak.",
        "12 semifinalists follow the same rules; observers may watch if space allows. Top 10 finalists are announced at awards."
    ],
    rules: [
        "No reference materials or devices in the prep room.",
        "You get up to three blank 3″ × 5″ cards, and all notes must be written during prep. Using notes is allowed but can cost points if it hurts delivery.",
        "Don’t mention your name or school (TSA name tags are fine). A podium is available.",
        "Judges score delivery, how well you address the topic, and staying within the time."
    ],
    score: [
        ["Each round", "Speech", 100]
    ],
    total: 100,
    genai: false,
    careers: ["Advertising executive", "Public speaker", "Politician", "Sales and marketing executive", "Teacher"]
},

"fashion-design-and-technology": {
    pdf: "HS - Fashion Design and Technology.pdf",
    time: [
        "Semifinal presentation/interview: 10 minutes (2 setup, 3 presentation, 3 interview, 2 removal)",
        "Going over costs 5 points"
    ],
    rounds: [
        "Preliminary: garments and patterns (Tier 1) and the portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: present the designs and interview. If needed, models must be TSA members from your chapter. No spectators.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Turn in the portfolio, patterns, and garment(s) together in one plastic container no larger than 32 quarts. A cardboard box doesn’t count.",
        "No hangers or dress forms. Only the required garments are judged; accessories may appear only in the semifinal.",
        "Full-size patterns must be student-made on lightweight vellum. No purchased patterns.",
        "Special textiles aren’t required, but the portfolio must discuss textiles. Inappropriate designs are disqualified.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents (1), literature research (max 2), theme interpretation (max 2), design and construction (max 2), hand-drawn sketches (max 5), computer-drawn final designs (max 5), references (max 5), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: garments", 50],
        ["Preliminary", "Tier 1: patterns", 20],
        ["Preliminary", "Tier 2: documentation portfolio", 90],
        ["Semifinal", "Presentation/interview", 70]
    ],
    total: 230,
    genai: true,
    careers: ["Fashion layout editor", "Fashion magazine editor", "Fashion merchandiser", "Model", "Tailor"]
},

"flight-endurance": {
    pdf: "HS - Flight Endurance.pdf",
    time: [
        "Trim flying: 30 minutes (may be extended depending on numbers)",
        "Two official flights, each timed from liftoff until the model first touches the floor or comes to rest against anything"
    ],
    rounds: [
        "Check in the aircraft, portfolio, and safety glasses. Planes are held until your heat.",
        "Pilots’ meeting, trim flying, then two official flights. Hand over your motor for weighing after the second flight.",
        "Flight times and landing bonuses pick the top 16 (not posted). Inspection, placement points, and the portfolio then decide the top 10."
    ],
    rules: [
        "Individual event: no one may help you during trim or official flights, or you are disqualified.",
        "The flight box may not exceed 25 cm × 40 cm × 60 cm (hinges, handles, and wheels aren’t measured). A model or box that fails inspection gets zero flight-ranking points.",
        "Wingspan 40 cm max; wing chord 9 cm max; fixed-pitch propeller 170 mm max diameter; rubber motor 1.50 g max with O-rings; model 8.0 g minimum without the motor.",
        "Two wheels at least 15 mm across that roll freely. No rotary-wing aircraft, lighter-than-air craft, or boron fibers.",
        "Manual or battery winders only (no AC). A winding stooge is allowed, but not a person. Only minor repairs during trim and trials.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), flight log of your last 10 flights, technical attributes and parts, analysis of modifications, technical review of the log (1), assembly drawing, scaled drawings of all structural parts."
    ],
    score: [
        ["Final", "Flight rankings", 60],
        ["Final", "Documentation portfolio", 70]
    ],
    total: 130,
    genai: false,
    careers: ["Aeronautical engineer", "Aircraft systems engineer", "Physics teacher"]
},

"forensic-science": {
    pdf: "HS - Forensic Science.pdf",
    time: [
        "Preliminary test: 1 hour",
        "Semifinal crime scene: 20 minutes to review the scene and gather evidence, starting when everyone is in the room",
        "Semifinal written analysis: another 20 minutes, starting when the team enters the writing room"
    ],
    rounds: [
        "Preliminary: both members take the test individually. The team is ranked by their average score. 12 semifinalists are posted.",
        "Semifinal: process a crime scene, then write an analysis. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Test: bring a Wi-Fi laptop or tablet that runs on battery for 2 hours (Chrome preferred), an optional mouse, and two No. 2 pencils.",
        "Bring your own tool kit; TSA supplies nothing. Allowed items include string, PPE, tape measure, tweezers, scissors, crime scene template, flashlight, markers, pencils, evidence bags, gloves, clipboards, paper, crime scene tape, evidence markers, graph paper, ruler, magnifying glass, and a digital camera.",
        "Cell phones are strictly prohibited, even as cameras. Delete all digital camera photos afterward.",
        "You must survey and process the scene, collect and document evidence (including trace evidence), and make a proportional sketch. It doesn’t have to be to scale.",
        "No reference materials or observers. Put only your team ID in the top right of the analysis."
    ],
    score: [
        ["Preliminary", "Test score (team average)", 50],
        ["Semifinal", "Analysis of crime scene", 70]
    ],
    total: 120,
    genai: false,
    careers: ["Crime scene investigator", "Forensic anthropologist", "Forensic pathologist", "Forensic engineering scientist"]
},

"future-technology-teacher": {
    pdf: "HS - Future Technology and Engineering Teacher.pdf",
    time: [
        "Portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Semifinal: 15 minutes (3 setup, 7 or less for the activity presentation, 3 for questions, 2 for breakdown)",
        "1 point off for each 10 seconds over, for the presentation, setup, or cleanup"
    ],
    rounds: [
        "Preliminary: judges score the portfolio PDF. 12 semifinalists are posted.",
        "Semifinal: walk the judges through your activity as if briefing fellow teachers; judges may act as students. You don’t teach the whole lesson.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Research two educational technologies or applications (physical or digital), one page each, considering cost, age, and feasibility.",
        "The lesson plan must state the grade level and use ITEEA’s Standards for Technological Literacy (iteea.org/stel).",
        "Include a differentiation and adaptation plan (max 3 pages) showing how you’d modify the lesson for different ability levels.",
        "All work must be your own; cite general content in MLA. Use 10-point font or larger.",
        "Bring any audio-visual equipment yourself, including a surge-protected power strip and an extension cord.",
        "Portfolio PDF: title (1), table of contents, research summaries, lesson plan/activity, differentiation plan (max 3), handouts, references, Student Copyright Checklist (1), consent forms, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Documentation portfolio", 90],
        ["Semifinal", "Activity presentation/interview", 100]
    ],
    total: 190,
    genai: true,
    careers: ["Technology education teacher", "STEM teacher", "University professor", "Professional development trainer"]
},

"interior-design": {
    pdf: "HS - Interior Design.pdf",
    time: [
        "Semifinal presentation/interview: 20 minutes (2 setup, 10 presentation, 6 interview, 2 removal)",
        "Going over costs 5 points"
    ],
    rounds: [
        "Preliminary: check in the design boards and portfolio. Judges review them without you present. 12 semifinalists are posted.",
        "Semifinal: up to 2 members present the boards (easels provided) and interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Up to three foam boards, each no larger than 22″ × 30″, that stack flat. Include the project name, a fictitious company (name, contact, logo), a color computer floor plan with room names, sizes, and furniture, the illustrations the problem asks for, material samples, and design images.",
        "The invoice lists your fictitious company, each material (name, description, location, quantity, unit cost, total), 8.5% tax, and the design fee from the problem.",
        "Portfolio PDF pages: title (1), table of contents, design process and inspiration (max 3), mood board (max 5), sketches (max 5), invoice, references, photos of the finished boards (max 3 pages, 2 per page), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: design boards", 80],
        ["Preliminary", "Tier 2: documentation portfolio", 90],
        ["Semifinal", "Presentation/interview", 60]
    ],
    total: 230,
    genai: true,
    careers: ["Interior designer", "Interior decorator", "Architect"]
},

"hybrid-racer-xl": {
    pdf: "HS - Hybrid Racer XL.pdf",
    time: [
        "Turn in all parts of the entry at the time and place in the conference program",
        "Up to two time trials for each car that passes the safety and performance checks",
        "One 3-minute repair window during the time trials or the head-to-head races, not both",
        "Semifinal interview: 5 minutes"
    ],
    rounds: [
        "Before you get batteries, pass an on-site solar test under a solar lamp. All races use two TSA-provided AA batteries, with the solar panel still attached.",
        "The fastest 24 time-trial cars race a seeded head-to-head single-elimination bracket and get display judging. Up to two practice races are allowed first.",
        "Semifinal: a 5-minute interview on solar power and how the car was made, with at least 2 members. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Showcase display, car included: no more than 15″ deep × 30″ wide × 48″ high. Show the car name (no school or chapter), the engineering design process, two-view dimensioned drawings, and a QR code to three solar-only videos of 20-meter runs (90 seconds max each, batteries visibly removed).",
        "Car with panel attached: 60 cm long × 30 cm wide × 30 cm high at most. Materials under $50, not counting the solar panel or documented recycled materials, with receipts. Over $50 is disqualified.",
        "One solar panel (3.2 W max) and one motor (3.0 VDC max), both unmodified. The panel can’t be the chassis or hold the axles or wheels.",
        "A mounted 2×AA holder with the switch-and-button starting setup (READY/SET/GO), a visible 3 cm square for the team ID, and a student-designed guide-wire attachment (a bought screw eye doesn’t count). No radio control.",
        "Lanes are 60 cm wide and 20 m long on a hard indoor floor. Changing lanes is a DNF. No soldering irons or hot glue for repairs. Bring your own tools.",
        "Only 2 members in the race area (one starts, one catches). A coach or parent who interferes, even by helping with the guide wire, gets the team disqualified.",
        "Portfolio (inside the display, clear front cover, single-sided 8½″ × 11″): title (1), table of contents, Supplied Components List, Run Log of at least 5 runs (1), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Showcase display and model", 110],
        ["Preliminary", "Head-to-head race", 80],
        ["Preliminary", "Documentation portfolio", 40],
        ["Semifinal", "Car builder interview", 40]
    ],
    total: 270,
    genai: true,
    careers: ["Energy efficiency technician", "Mechanical engineer", "Solar engineer", "Solar panel installer", "Solar sales consultant"]
},

"manufacturing-prototype": {
    pdf: "HS - Manufacturing Prototype.pdf",
    time: [
        "Semifinal sales pitch: up to 2 minutes"
    ],
    rounds: [
        "Preliminary: prototype and packaging (Tier 1), then the portfolio (Tier 2), are judged. 12 semifinalists are posted.",
        "Semifinal: a 2-minute sales pitch covering cost per unit, materials, and price breaks by quantity. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Use at least two CNC/CIM processes (for example CNC machining, laser engraving, 3D printing, CNC vinyl cutting). Traditional methods may be added.",
        "At least five major manufactured parts, each with a drawing. Plastic, wood, or metal; finished (sanded, painted) as the design needs. Stock fasteners and electronics are allowed.",
        "Product in its package may not exceed 15″ × 15″ × 15″. The package must be original, with only your team ID on it. Submit the prototype inside it.",
        "No electronic devices in the pitch. You may hand judges one double-sided 8½″ × 11″ flyer.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title (1), table of contents (1), research photos (1), brainstorm sketches (1), isometric assembly drawing on folded 11″ × 17″ (1), detail drawings of each part, construction photos (max 2), testing photos with captions (max 2, real photos not renderings), bill of materials (1), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: prototype", 80],
        ["Preliminary", "Tier 1: packaging", 20],
        ["Preliminary", "Tier 2: documentation portfolio", 110],
        ["Semifinal", "Sales pitch/demonstration", 50]
    ],
    total: 260,
    genai: true,
    careers: ["Commercial and industrial designer", "Engineer", "Mechanical engineer", "CNC programmer or operator"]
},

"music-production": {
    pdf: "HS - Music Production.pdf",
    time: [
        "Music URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Piece: more than 1 minute and less than 3 minutes, from first sound to last. Outside that range is a 20% rules violation.",
        "Semifinal interview: up to 10 minutes"
    ],
    rounds: [
        "Preliminary: the musical piece (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "The URL must point straight to the file, with no permission requests or software installs.",
        "Original work from this school year. Royalty-free loops and samples are OK if credited, marked on the track list, and explained. Lyrics are optional.",
        "Include DAW screenshots (arrangement or multitrack view) showing track names, clips, automation, and song structure.",
        "Portfolio PDF pages: title (1), table of contents, self-evaluation of composition and mixing (1), lyrics (optional), DAW screenshots, sample manipulation log, production inventory (1), references, Student Copyright Checklist (1), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: musical piece", 60],
        ["Preliminary", "Tier 2: documentation portfolio", 50],
        ["Semifinal", "Interview", 30]
    ],
    total: 140,
    genai: true,
    careers: ["Artist", "Audio designer or engineer", "Audio operator or technician", "Broadcast technician", "Music composer"]
},

"on-demand-video": {
    pdf: "HS - On Demand Video.pdf",
    time: [
        "36 hours from the orientation meeting to finish the whole production",
        "Video: 60 seconds or less. Longer videos are disqualified."
    ],
    rounds: [
        "One on-site round: get the challenge at orientation, film and edit at the conference, and submit a link plus a Student Copyright Checklist PDF.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Film only at approved conference locations. Not in sleeping rooms, restrooms, restaurants, service areas, or on elevators or escalators. Don’t disturb any conference function.",
        "All footage is filmed by the team during the event. Anyone prominent in the video must be a registered conference attendee. Competition attire isn’t required on camera.",
        "Bring your own editing equipment and internet. TSA provides none.",
        "The link must open directly. If the thumbnail shows over 1:00, make sure the player page shows 1:00 or less. Ads added by YouTube aren’t penalized.",
        "Leaving out the Student Copyright Checklist PDF means disqualification. No copyrighted material; cite everything else."
    ],
    score: [
        ["Final", "Production", 100]
    ],
    total: 100,
    genai: false,
    careers: ["Actor", "Audio/video operator or technician", "Cinematographer", "Film/video editor", "Screen editor", "Script writer"]
},

"photographic-technology": {
    pdf: "HS - Photographic Technology.pdf",
    time: [
        "Photo portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Semifinal: 2 hours to shoot, edit, and build a challenge portfolio, with all editing done in the challenge room",
        "Semifinal presentation and interview: 5 minutes each, after 2 untimed minutes to open your presentation"
    ],
    rounds: [
        "Preliminary: judges score the photo portfolio. 12 semifinalists are posted.",
        "Semifinal: an on-site photo challenge, then present your thought process and interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Five images unified by the annual theme: one color, one black-and-white, one macro, one still life, one student choice. Sepia or any tint counts as color.",
        "Each photo is 5″ × 7″ to 8″ × 10″ on the page, 1500–2000 pixels on the longest side, JPEG or PNG at 72–150 DPI.",
        "Each photo gets its own statement page in 12-point Times New Roman: camera make and model, f-stop, exposure time, ISO, focal length, and a description of how it meets the challenge and what you edited.",
        "No cell phones, tablets, or drones unless the theme allows them. You must take and edit everything yourself. Include the originals of any composite image.",
        "Semifinal: bring your camera, a charged laptop with editing software, and a card reader; a tripod, speedlight, mouse, and power bank are optional. No outlets or internet.",
        "Portfolio PDF: title (1), table of contents, theme summary, the five photos with statement pages, resources (1), Student Copyright Checklist (1), consent forms, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Photographic portfolio", 90],
        ["Semifinal", "Semifinal portfolio/interview", 80]
    ],
    total: 170,
    genai: true,
    careers: ["Advertising or public relations executive", "Graphic designer", "Photographer"]
},

"prepared-presentation": {
    pdf: "HS - Prepared Presentation.pdf",
    time: [
        "Setup: 1 minute maximum",
        "Presentation: 3–5 minutes. A “one minute remaining” card goes up at 4:00.",
        "1 point off per 10 seconds over or under, for both setup and speaking"
    ],
    rounds: [
        "Preliminary: hand the judges your portfolio when you walk in, then present. No observers.",
        "12 semifinalists follow the same rules; observers may watch if space allows. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Respond to the annual STEM prompt for the audience the theme names, or for a general high-school-educated audience if none is given.",
        "Use a digital slide deck of at least 5 slides, with only your ID number as identification.",
        "Bring one charged, battery-powered laptop; it sits on the judges’ table. No projectors. A podium is available.",
        "Bring two identical portfolios, one per round (clear front report cover): title page, table of contents, a one-page reference list, Resources and AI Reflection (max 4 pages)."
    ],
    score: [
        ["Each round", "Presentation", 30],
        ["Each round", "Stage presence", 30],
        ["Each round", "Organization of the presentation", 40],
        ["Each round", "Documentation portfolio", 30]
    ],
    total: 130,
    genai: true,
    careers: ["Broadcast media specialist", "Lawyer", "Management consultant", "Motivational speaker", "Public relations executive"]
},

"promotional-design": {
    pdf: "HS - Promotional Design.pdf",
    time: [
        "Portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Semifinal: 15 minutes to set up, then 1 hour to complete, save, and submit the on-site challenge"
    ],
    rounds: [
        "Preliminary: judges score the portfolio and its four design items. 12 semifinalists are posted.",
        "Semifinal: an on-site layout and design challenge, submitted as a PDF. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Design the four items listed under Themes & Problems. You may use the TSA logo if you follow the TSA Branding Guide.",
        "Each item gets up to 3 pages of supporting documentation: how it meets the criteria, software used, process, what’s original, and citations.",
        "Submit one PDF named “Promotional Design Portfolio” plus your student ID: title (1), each item (1 page) followed by its documentation (max 3), Student Copyright Checklist (1), consent forms if needed, Resources and AI Reflection (max 4).",
        "Semifinal: bring a charged laptop, pencils or pens, and paper; a mouse and power bank are optional. No outlets. Internet is allowed but not provided.",
        "Clip art is allowed on site (bring your own library), but templates are not. On-site work must be original."
    ],
    score: [
        ["Preliminary", "Promotional design portfolio", 50],
        ["Preliminary", "Promotional design elements", 60],
        ["Semifinal", "Semifinal problem", 50]
    ],
    total: 160,
    genai: true,
    careers: ["Advertising executive", "Graphic designer", "Marketing manager", "Printer", "Public relations manager"]
},

"robotics": {
    pdf: "HS - Robotics.pdf",
    time: [
        "Challenge: 10-minute running clock",
        "Semifinal interview: 10 minutes"
    ],
    rounds: [
        "Preliminary: the robot runs this year’s challenge (see Themes & Problems). The top 12 scoring teams are posted as semifinalists.",
        "Semifinal: a 10-minute interview with 2–6 team members. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Use standard off-the-shelf electronics. Kits are OK if you can change the hardware and rewrite the software (for example VEX or TETRIX).",
        "The robot must start inside 16″ × 16″ × 16″ and may expand once the challenge starts. It must stay one piece: no split-off parts, mini-bots, or detachable units.",
        "One sealed, non-spillable battery pack, 12 V nominal max, securely mounted. No wet cells or damaged packs. Lithium batteries need a commercial hard plastic or metal case; no soft pouch cells.",
        "Any mobility system (wheels, omni wheels, tracks, legs) for varied surfaces. Cameras are allowed. Any safe structural material; no lead, glass, or combustible chemicals.",
        "Eye protection is required in the pits and on the field the whole time. No tools that throw sparks or material, such as a Dremel."
    ],
    score: [
        ["Preliminary", "Robot challenge", 60],
        ["Semifinal", "Interview", 40]
    ],
    total: 100,
    genai: false,
    careers: []
},

"software-development": {
    pdf: "HS - Software Development.pdf",
    time: [
        "Code (repository URL or PDF) and the Resources and AI Reflection PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Presentation: up to 7 minutes, plus 3 minutes for questions"
    ],
    rounds: [
        "Preliminary: sign up for a time, then present and demonstrate. 12 semifinalists are posted.",
        "The semifinal repeats the preliminary format. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Submit executable raw code as a link to a repository (such as GitHub) or to a PDF of all the code. Check it against the rubric.",
        "Bring all demo hardware: a battery-powered laptop and/or mobile devices. Setup may not exceed 2′ × 2′ × 2′.",
        "TSA provides no Wi-Fi. A hotspot is OK, but have a backup plan.",
        "Only 3 members may present. Judges may ask you to explain any part of your code. Cover the design process, end users, a demo, and design details."
    ],
    score: [
        ["Each round", "Project solution", 100],
        ["Each round", "Presentation/interview", 60]
    ],
    total: 160,
    genai: true,
    careers: ["Graphic designer", "Software engineer"]
},

"stem-mass-media": {
    pdf: "HS - STEM Mass Media.pdf",
    time: [
        "Video URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "News broadcast: 4 minutes maximum. Longer is disqualified.",
        "Semifinal: 10-minute briefing, a 30-minute press conference with a professional, then 24 hours to write the news story"
    ],
    rounds: [
        "Preliminary: judges score the news broadcast video and portfolio. 12 semifinalists are posted.",
        "Semifinal: read a briefing on a business or industry professional, interview them at a press conference, and write an original digital news article. Top 10 finalists are announced at awards."
    ],
    rules: [
        "The broadcast covers this year’s scientific headline: introduce it, summarize it, and explain future implications. All audio and visuals by the team (cited royalty-free media OK). Cite in MLA.",
        "First names may appear, but no last names, school, or state.",
        "Portfolio PDF: title (1), table of contents, Student Copyright Checklist (1), references, consent forms, Resources and AI Reflection (max 4).",
        "Press conference: audio recording only, no video. Off-the-record remarks can’t be used.",
        "Article: 500 words max, not counting title and works cited (over 500 is a 20% violation); 2 pages max, two columns, ½″–1″ margins. Combine it with a new Copyright Checklist and an MLA references page into one PDF named with your team ID."
    ],
    score: [
        ["Preliminary", "News broadcast", 110],
        ["Preliminary", "Documentation portfolio", 20],
        ["Semifinal", "Digital news story", 90]
    ],
    total: 220,
    genai: true,
    careers: ["News anchor", "Scientific journalist", "Researcher/corresponding author", "Field reporter"]
},

"structural-design-and-engineering": {
    pdf: "HS - Structural Design and Engineering.pdf",
    time: [
        "Semifinal: one 3-hour window for design and construction, usually 30 minutes to plan and sketch and 2½ hours to build. Structures must be started, finished, and checked in within it.",
        "Time conflicts: give the coordinator a written explanation at least 1 hour before construction time"
    ],
    rounds: [
        "Preliminary: 1–2 members check in the pre-built structure (labeled with the team number only) and portfolio in one plastic box. Structures are destructively tested without spectators; 20 semifinalist teams are posted.",
        "Semifinal: the 20 teams build a variation of the pre-conference problem on site from a TSA materials packet. Those structures are tested, with spectators allowed, to decide the top 10."
    ],
    rules: [
        "Score = efficiency: failure weight × 4.54 ÷ structure weight in grams, to three decimals. Highest efficiency wins; ties go to the greater weight held.",
        "Breaking any regulation subtracts 20% of the competition’s greatest weight held from your failure weight. Ignoring coordinator directions after one warning costs 20% of the on-site score.",
        "Wear safety eyewear during the on-site phase. Prescription glasses need side shields; sunglasses don’t count. A second infraction removes the team.",
        "The storage box for structure and portfolio may not exceed 12″ tall × 16″ wide × 18″ long.",
        "Semifinal tool box: no larger than 20″ × 10″ × 10″, labeled with school name, address, and advisor cell number. No electric cutters and no aerosol or electric adhesive applicators. A cutting surface and wax paper are required.",
        "Portfolio (clear front report cover, single-sided 8½″ × 11″): title page; a three-view (front, top, right end) drawing on paper up to 11″ × 17″; cut parts list; Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Each round", "Documentation portfolio (subjective criteria)", 30]
    ],
    scoreNote: "Ranking is decided by structural efficiency from destructive testing. The rating form’s only point section is the 30-point portfolio, scored after all testing.",
    genai: true,
    careers: ["Architect", "Civil engineer", "Engineering technician", "Mathematician", "Structural engineer", "Structural iron and steel work technician"]
},

"technology-bowl": {
    pdf: "HS - Technology Bowl.pdf",
    time: [
        "Preliminary test: 1 hour, taken by all three members at the same time",
        "Semifinal: all three members must be available at the scheduled oral competition time"
    ],
    rounds: [
        "Preliminary: each member takes the test individually. The team average picks 16 semifinalist teams.",
        "Semifinal: head-to-head buzzer rounds. Late teams forfeit, and leaving the holding room early means elimination.",
        "Places 9–10 go to the highest test scores among first-round losers, and 5–8 to the highest among second-round losers. Top 10 are announced at awards."
    ],
    rules: [
        "Same three members in both rounds.",
        "Test: bring a Wi-Fi laptop or tablet that runs on battery for 2 hours (Chrome preferred), an optional mouse, and two No. 2 pencils.",
        "Each round has 12 questions. Questions 1–11: +10 correct, −5 wrong. Question 12 (bonus): 15 points, no penalty. A correct bonus earns one extra 5-point question the team may discuss.",
        "Buzz in and answer within 5 seconds, no discussion. If nobody buzzes within 10 seconds of the full question, it moves on. Buzzing early means giving the exact printed answer.",
        "Ties: three more questions, repeated until the tie breaks. No prompting and no recording or transmitting devices."
    ],
    score: [],
    scoreNote: "The test average picks the 16 semifinalists. After that, oral buzzer rounds decide the placings.",
    genai: false,
    careers: []
},

"technology-problem-solving": {
    pdf: "HS - Technology Problem Solving.pdf",
    time: [
        "90 minutes to design and build the solution"
    ],
    rounds: [
        "One on-site round: TSA gives each team the problem and materials. All work happens in the event area.",
        "Solutions are measured objectively (time, distance, strength, …). Ties are broken by another measure such as completion time or weight. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Use only the materials TSA issues, plus glue and masking tape from your tool box. Masking tape is the only tape allowed as building material.",
        "Bring a tool box no larger than 20″ × 10″ × 10″, labeled with school name, address, and advisor cell number. It must hold a table-safe cutting surface and safety glasses for each member. Without a tool box you can’t compete.",
        "No electric cutters and no aerosol or electric glue applicators. Uncure or Debonder and wax paper (about 11″ × 48″) are suggested.",
        "Wear safety eyewear from check-in until you leave. Prescription glasses need side shields; sunglasses don’t count. A second infraction removes the team.",
        "Another team (or a judge) checks your tool box against the verification sheet when you enter. No sharing between teams."
    ],
    score: [
        ["Final", "Testing of solution", 60]
    ],
    total: 60,
    genai: false,
    careers: ["Computer software engineer", "Mathematician", "Criminal investigator", "Air traffic controller"]
},

"transportation-modeling": {
    pdf: "HS - Transportation Modeling.pdf",
    time: [
        "Semifinal interview: up to 5 minutes"
    ],
    rounds: [
        "Preliminary: the model and display (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "The display, model included, may not exceed 16″ × 16″ × 16″. The portfolio sits beside it. No outlets; dry cells are OK inside the display space.",
        "Scale model of this year’s problem, at least 6″ long, made this school year from wood, urethane modeling foam, or 3D printing. CNC parts are allowed. State the scale in the portfolio.",
        "No store-bought body parts (hoods, fenders, wings, propellers, frames). Pre-made tires, wheels, canopies, mirrors, lights, windshields, and similar parts are allowed if secure; no glass or liquids.",
        "No student name, chapter, or state anywhere. Cite in MLA.",
        "Portfolio (clear front report cover): title (1), table of contents, vehicle description and scale (1), inspiration photos (1), concept sketches or CAD on 11″ × 17″ (max 2), mock-up photos (1), orthographic illustrations on 11″ × 17″ (max 2), production photos (1), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: model and display", 50],
        ["Preliminary", "Tier 2: documentation portfolio", 80],
        ["Semifinal", "Interview", 30]
    ],
    total: 160,
    genai: true,
    careers: ["Automotive designer", "Automotive engineer", "Digital modeling technician", "Industrial designer", "Industrial engineer"]
},

"virtual-reality-simulation": {
    pdf: "HS - VR.pdf",
    time: [
        "Simulation URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Simulation recording: 2–3 minutes, from first image or sound to last. 5 points off for every 15 seconds short or over.",
        "Semifinal: up to 4 minutes to set up, 6 minutes of viewing (3 per judge), and a 4-minute interview"
    ],
    rounds: [
        "Preliminary: the simulation (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: judges view the simulation on VR hardware you provide, then interview you. Top 10 finalists are announced at awards."
    ],
    rules: [
        "No purchased content at all, including textures, models, and royalty-free music. No apps that sell assets (such as Animaker or Powtoon), no PowerPoint, and no live action or whiteboard video.",
        "It must play automatically once started (a splash screen with a visible PLAY is fine) and must have sound. A voiceover describing the simulation doesn’t count as the sound.",
        "Links must open without logins or passwords. Entries become TSA’s property. Suggested tools include Unity, Blender, Maya, 3DS Max, and Adobe Animate.",
        "Portfolio PDF pages: title (1), table of contents, purpose and audience (1), hand-sketched storyboard with notes, references (“Fair Use” isn’t a citation), permission letters, software and hardware list (1), Student Copyright Checklist (1), Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: simulation", 90],
        ["Preliminary", "Tier 2: documentation portfolio", 50],
        ["Semifinal", "Presentation/interview", 60]
    ],
    total: 200,
    genai: true,
    careers: ["Computer animator", "Game designer", "Instructional technologist", "Software engineer"]
},

"video-game-design": {
    pdf: "HS - Video Game Design.pdf",
    time: [
        "Game URL, demo video URL, and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Game: more than 3 minutes of interactive play, timed from the first image or sound. Under 3 minutes costs 5 points.",
        "Demo video: under 5 minutes. Over costs 5 points.",
        "Semifinal: 15 minutes (5 for the presentation, 10 for the interview)"
    ],
    rounds: [
        "Preliminary: judges play the first three levels and score the demo video and portfolio. 12 semifinalists are posted.",
        "Semifinal: present the game and interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "The game must be a direct link that plays in any computer or browser. No downloads, .exe files, or access requests. It must stay playable from the deadline through the end of Nationals.",
        "Judges must be able to reach level 3. Instructions must be clear. Original work only, with documentation for anything you didn’t make.",
        "No weapons or violence (General Rules, section H).",
        "Demo video: a tutorial, at least one level of play, and the code, scripts, files, and engine used. Only your team ID as identification.",
        "Judges may add up to 10 bonus points for exceptional features or strong educational and social value.",
        "Portfolio PDF pages: title (1), purpose, audience, and how to play with controls (max 2), hand-drawn storyboard, Student Copyright Checklist (1), permission letters if needed, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Game design", 70],
        ["Preliminary", "Demo video and documentation portfolio", 50],
        ["Semifinal", "Presentation and interview", 60]
    ],
    total: 180,
    scoreNote: "Judges may add up to 10 bonus points in the preliminary round.",
    genai: true,
    careers: ["Animator", "Computer programmer", "Electronic game designer", "Electronic game technician", "Writer"]
},

"vlogging": {
    pdf: "HS - Vlogging.pdf",
    time: [
        "Playlist URL and portfolio PDF due by 11:59 p.m. ET on a set date in mid-May",
        "Vlog series: 6 minutes maximum for all videos combined, from the first sound of the first video to the last sound of the last",
        "Semifinal: 36 hours from the orientation meeting to finish the whole production; number and length of videos are announced there"
    ],
    rounds: [
        "Preliminary: the vlog series (Tier 1) and portfolio (Tier 2) are judged. 12 semifinalists are posted.",
        "Semifinal: pick up the on-site challenge (competition attire required), film at approved conference locations with one camera, edit, and submit a link plus a Student Copyright Checklist PDF.",
        "Top 10 finalists are announced at awards."
    ],
    rules: [
        "Submit one playlist link (such as an unlisted YouTube playlist). Separate video links not in a playlist aren’t judged.",
        "All footage is filmed by the team. Copyright procedures must be followed or the entry isn’t judged.",
        "On site: no filming in sleeping rooms, restrooms, restaurants, or on elevators or escalators. Everyone visible must be a registered attendee. Bring your own editing equipment; TSA provides no Wi-Fi.",
        "Portfolio PDF pages: title (1), table of contents, purpose (1), overview of each video (max 2), hand-sketched storyboard (no screenshots), hardware/software (1), self-evaluation using the Tier 1 criteria (1), references, Student Copyright Checklist (1), signed consent forms, Resources and AI Reflection (max 4)."
    ],
    score: [
        ["Preliminary", "Tier 1: vlog series", 80],
        ["Preliminary", "Tier 2: documentation portfolio", 40],
        ["Semifinal", "On-site challenge", 70]
    ],
    total: 190,
    genai: true,
    careers: ["Audio/video operator or technician", "Cinematographer", "Film/video editor", "Screen editor"]
},

"webmaster": {
    pdf: "HS - Webmaster.pdf",
    time: [
        "Website URL due by 11:59 p.m. ET on a set date in mid-May. Changes after the deadline aren’t judged.",
        "Semifinal interview: up to 10 minutes"
    ],
    rounds: [
        "Preliminary: judges score the live website. 12 semifinalists are posted.",
        "Semifinal: up to 6 members interview. Top 10 finalists are announced at awards."
    ],
    rules: [
        "Host the site on a server reachable 24/7, linked to its main page. No logins or passwords.",
        "All pages must be built this school year and work in current Edge, Firefox, and Chrome.",
        "Frameworks such as React, Vue.js, Next.js, Django, and Flask are allowed if listed on the reference page.",
        "No site builders or CMSs: Wix, Squarespace, Webflow, WordPress, Joomla, and Drupal are rules violations.",
        "The reference page must list every source, document permissions for copyrighted material, and include the Student Copyright Checklist PDF (1 page) and the Resources and AI Reflection PDF (max 4 pages)."
    ],
    score: [
        ["Preliminary", "Website", 150],
        ["Semifinal", "Interview", 50]
    ],
    total: 200,
    genai: true,
    careers: ["Computer engineer", "Webmaster", "Website designer", "Web technician"]
}

};
