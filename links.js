// ALL OF THE LINKS ON THE SITE ARE IN THIS FILE.
//
// To change a link, replace the address between the quotes.
// PDFs that live on this site are in the "files" folder, so their address starts with files/
// To mark something as not ready, leave the quotes empty: "". It shows on the page as "coming soon".
// To add a row, copy a line and change it. Keep the comma at the end.

const LINKS = {

  // ==================== AP CALCULUS AB ====================
  ab: {

    // Start here
    start: [
      { name: "What to Know Before Calculus",
        about: "The algebra, trig, and function skills you need before the course starts.",
        url: "files/sheets/What_to_Know_Before_Calculus.pdf" },
      { name: "Flashcards",
        about: "Quick recall practice online, with quizzes you can print.",
        url: "https://pcox44.github.io/flashcards/" },
      { name: "You Gotta Know Pre-Calc",
        about: "One page of facts to know before Unit 1.",
        url: "files/sheets/You_Gotta_Know_Pre_Calculus.pdf" },
      { name: "You Gotta Know AB",
        about: "One page of facts to memorize for Units 1 to 8.",
        url: "files/sheets/You_Gotta_Know_AB.pdf" },
      { name: "AB Cheat Sheet",
        about: "Rules and formulas for Units 1 to 8 on two pages.",
        url: "files/sheets/AB_Cheat_Sheet_Units_1-8.pdf" },
      { name: "How to Justify",
        about: "What to write to earn the points on justify questions.",
        url: "files/sheets/AB_How_to_Justify_Sheet.pdf" },
      { name: "AB Formula Sheet",
        about: "A longer list of definitions, theorems, and formulas.",
        url: "https://drive.google.com/file/d/1C_yCpbhFZZmDau099B0etnGpUsrMDSx5/view?usp=sharing" },
      { name: "Radians Picture",
        about: "The unit circle quarter turns, to picture pi.",
        url: "files/sheets/Pi_Radians_Picture.pdf" },
    ],

    // Units
    units: [
      { unit: "1", name: "Limits and Continuity", links: [
        ["Packet", "files/ab/AB_Unit_01_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_01_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_01_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_01_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWceAGi1vKuXTXlc_GkIW7OIO"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=xhKf7v2FU_g"],
      ] },
      { unit: "2", name: "Differentiation", links: [
        ["Packet", "files/ab/AB_Unit_02_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_02_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_02_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_02_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfglyGBZU8QK3e_4XkGiqY-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=1_WNBRS2cVg"],
      ] },
      { unit: "3", name: "Derivatives - Composite Functions", links: [
        ["Packet", "files/ab/AB_Unit_03_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_03_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_03_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_03_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdKHyJZAyKEEud_-G-rDyjW"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=MftbWpwHLRI"],
      ] },
      { unit: "4", name: "Applications of Derivatives", links: [
        ["Packet", "files/ab/AB_Unit_04_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_04_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_04_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_04_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdLw5vOJOeNwa2PxsWUkICd"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=Fvg6DIpi0LE"],
      ] },
      { unit: "5", name: "Derivative Analysis", links: [
        ["Packet", "files/ab/AB_Unit_05_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_05_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_05_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_05_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/watch?v=1Hz2h-AAeM8&list=PLxRSX8UqzWccPUnMBBYdxe2v55eOgQxuj"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=vvwo8VFhDkE"],
      ] },
      { unit: "6", name: "Integration", links: [
        ["Packet", "files/ab/AB_Unit_06_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_06_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_06_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_06_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/watch?v=cgDBFQ9GkZw&list=PLxRSX8UqzWcegddqpyKxPAzoHvk5pgldg"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=PTmqdPxxdGs"],
      ] },
      { unit: "7", name: "Differential Equations", links: [
        ["Packet", "files/ab/AB_Unit_07_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_07_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_07_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_07_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfPBOfC_I1rWVN87eoPp6Ta"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=RMYYxOnLgQo"],
      ] },
      { unit: "8", name: "Applications of Integration", links: [
        ["Packet", "files/ab/AB_Unit_08_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_08_Solutions.pdf"],
        ["Practice Problems", "files/ab/AB_Unit_08_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_08_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWccSg2Y2U0E2-xvLPQaXfbK-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=yUWCrbChtAI"],
      ] },
      { unit: "C", name: "Calculator Skills", links: [
        ["Practice Problems", "files/ab/AB_Calculator_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Calculator_Practice_Solutions.pdf"],
      ] },
    ],

    // Practice FRQ tests
    tests: [
      { name: "MP1 Practice Test", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP1.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP1_Solutions.pdf"],
      ] },
      { name: "MP2 Practice Test", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP2.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP2_Solutions.pdf"],
      ] },
      { name: "MP3 Practice Test", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP3.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP3_Solutions.pdf"],
      ] },
      { name: "MP4 Practice Test", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP4.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP4_Solutions.pdf"],
      ] },
      { name: "MP5 Practice Test", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP5.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP5_Solutions.pdf"],
      ] },
    ],

    // AP exam review
    review: [
      { name: "Full practice exams", links: [
        ["2027 format exam", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format.pdf"],
        ["Solutions", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format_Solutions.pdf"],
        ["Short version, no work space", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format_Condensed.pdf"],
        ["What to study from your misses", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format_Missed_Question_Guide.pdf"],
        ["2020 exam", "files/ab/AP_Calculus_AB_Practice_Exam_2020.pdf"],
        ["Solutions", "files/ab/AP_Calculus_AB_Practice_Exam_2020_Solutions.pdf"],
        ["Short version, no work space", "files/ab/AP_Calculus_AB_Practice_Exam_2020_Condensed.pdf"],
        ["What to study from your misses", "files/ab/AP_Calculus_AB_Practice_Exam_2020_Missed_Question_Guide.pdf"],
        ["2012 multiple choice", "https://drive.google.com/file/d/1KmM5oyrU3ssUgeHBPyWCXZ-MvemchBiq/view?usp=drive_link"],
        ["Solutions", "https://drive.google.com/file/d/1moh9kMno5ckv2n_Zp0OpPb2sP6wIrFTa/view?usp=drive_link"],
      ] },
      { name: "Free response", links: [
        ["2022 to 2026 AP FRQs", "files/ab/AB_FRQs_2022-2026_Student.pdf"],
        ["Solutions", "files/ab/AB_FRQs_2022-2026_Answer_Key.pdf"],
        ["Calculator FRQs", "files/ab/AB_Calculator_FRQ_Student.pdf"],
        ["Solutions", "files/ab/AB_Calculator_FRQ_Answer_Key.pdf"],
        ["Super FRQs", "files/ab/AB_Super_FRQ_Student.pdf"],
        ["Solutions", "files/ab/AB_Super_FRQ_Answer_Key.pdf"],
        ["AP FRQ Problems by topic", "https://docs.google.com/document/d/10VOE5yGKk47HrvUYyXUM0ZBUZYDbW2wW7B5VaSl0K_s/edit?usp=drive_link"],
        ["AP Scoring Guidelines", "https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions"],
      ] },
      { name: "Review packets", links: [
        ["Ultimate Review Packet", "files/ab/AB_Ultimate_Review_Packet_Student.pdf"],
        ["Solutions", "files/ab/AB_Ultimate_Review_Packet_Answer_Key.pdf"],
        ["Big 10, MC, and FRQs by unit", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Student.pdf"],
        ["Solutions", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Answer_Key.pdf"],
        ["Final Four and Hopscotch", "files/ab/AB_Final_Four_and_Hopscotch_Student.pdf"],
        ["Solutions", "files/ab/AB_Final_Four_and_Hopscotch_Answer_Key.pdf"],
      ] },
    ],
  },

  // ==================== AP CALCULUS BC ====================
  bc: {

    // Start here
    start: [
      { name: "What to Know Before Calculus",
        about: "The algebra, trig, and function skills you need before the course starts.",
        url: "files/sheets/What_to_Know_Before_Calculus.pdf" },
      { name: "Flashcards",
        about: "Quick recall practice online, with quizzes you can print.",
        url: "https://pcox44.github.io/flashcards/" },
      { name: "You Gotta Know Pre-Calc",
        about: "One page of facts to know before Unit 1.",
        url: "files/sheets/You_Gotta_Know_Pre_Calculus.pdf" },
      { name: "You Gotta Know AB",
        about: "One page of facts to memorize for Units 1 to 8.",
        url: "files/sheets/You_Gotta_Know_AB.pdf" },
      { name: "You Gotta Know BC",
        about: "One page of facts to memorize for the BC topics.",
        url: "files/sheets/You_Gotta_Know_BC.pdf" },
      { name: "BC Pre-Skills Packet",
        about: "Practice with parametric, polar, and series basics before the BC units.",
        url: "files/bc/BC_Pre-Skills_Packet.pdf" },
      { name: "BC Pre-Skills Solutions",
        about: "Worked answers for the Pre-Skills Packet.",
        url: "files/bc/BC_Pre-Skills_Packet_Solutions.pdf" },
      { name: "AB Cheat Sheet",
        about: "Rules and formulas for Units 1 to 8 on two pages.",
        url: "files/sheets/AB_Cheat_Sheet_Units_1-8.pdf" },
      { name: "BC Cheat Sheet",
        about: "Rules and formulas for the BC topics in Units 6 to 10.",
        url: "files/sheets/BC_Cheat_Sheet_Units_6-10.pdf" },
      { name: "How to Justify",
        about: "What to write to earn the points on justify questions.",
        url: "files/sheets/BC_How_to_Justify_Sheet.pdf" },
    ],

    // Units
    units: [
      { unit: "1", name: "Limits and Continuity", links: [
        ["Packet", "files/bc/BC_Unit_01_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_01_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1epZX8KhFUzfvwd4CGJMR8j2b_4bfILAC/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_01_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWceAGi1vKuXTXlc_GkIW7OIO"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=xhKf7v2FU_g"],
      ] },
      { unit: "2", name: "Differentiation", links: [
        ["Packet", "files/bc/BC_Unit_02_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_02_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/17KgxF6GyxLn07S-zz84slLt0uaERuW0c/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_02-03_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfglyGBZU8QK3e_4XkGiqY-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=1_WNBRS2cVg"],
      ] },
      { unit: "3", name: "Derivatives - Composite Functions", links: [
        ["Packet", "files/bc/BC_Unit_03_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_03_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/17KgxF6GyxLn07S-zz84slLt0uaERuW0c/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_02-03_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdKHyJZAyKEEud_-G-rDyjW"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=MftbWpwHLRI"],
      ] },
      { unit: "4", name: "Applications of Derivatives", links: [
        ["Packet", "files/bc/BC_Unit_04_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_04_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1_RbINV_Yta32nN-hexAM1py-8vh655rK/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_04_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdLw5vOJOeNwa2PxsWUkICd"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=Fvg6DIpi0LE"],
      ] },
      { unit: "5", name: "Derivative Analysis", links: [
        ["Packet", "files/bc/BC_Unit_05_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_05_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1szbStrFeJoMNsYq4WUx7fTVCx-2aqDmF/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_05_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/watch?v=1Hz2h-AAeM8&list=PLxRSX8UqzWccPUnMBBYdxe2v55eOgQxuj"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=vvwo8VFhDkE"],
      ] },
      { unit: "6", name: "Integration", links: [
        ["Packet", "files/bc/BC_Unit_06_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_06_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1RIxALCLJiwH3HYZiF10eEy5J7Ve4nQ9M/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_06_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/watch?v=cgDBFQ9GkZw&list=PLxRSX8UqzWcegddqpyKxPAzoHvk5pgldg"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=PTmqdPxxdGs"],
      ] },
      { unit: "7", name: "Differential Equations", links: [
        ["Packet", "files/bc/BC_Unit_07_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_07_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1sjmeYbbVhy2lMQFODCgqWJexwa5D9vbk/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_07_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfPBOfC_I1rWVN87eoPp6Ta"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=RMYYxOnLgQo"],
      ] },
      { unit: "8", name: "Applications of Integration", links: [
        ["Packet", "files/bc/BC_Unit_08_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_08_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1H9pTEiakN7pK8N7p_EKZ_k8AaBIYERz9/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_08_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWccSg2Y2U0E2-xvLPQaXfbK-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=yUWCrbChtAI"],
      ] },
      { unit: "9", name: "Parametric and Polar", links: [
        ["Packet", "files/bc/BC_Unit_09_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_09_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1SMjbNzApXGkMYGalzuV2cAydxC5qyRD3/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_09_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdl-SdkB2e5naj78cQDJ2uZ"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=or54t799MNw"],
      ] },
      { unit: "10A", name: "Series and Convergence Tests", links: [
        ["Packet", "files/bc/BC_Unit_10A_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_10A_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1GFdePs9p6epvzHa_Un1K_-2ki5EYEN5i/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_10A_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/watch?v=cr8QcflluF0&list=PLxRSX8UqzWcfHZ4kGyvTYrdEFw-RhcWJI"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=VZs81fFXnnQ"],
      ] },
      { unit: "10B", name: "Taylor Series", links: [
        ["Packet", "files/bc/BC_Unit_10B_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_10B_Solutions.pdf"],
        ["Practice Problems", "https://drive.google.com/file/d/1myO2PsD09MeLQ06JzuJQHIxGCXmZQDsj/view?usp=drive_link"],
        ["Practice Solutions", "files/bc/BC_Unit_10B_Practice_Solutions.pdf"],
        ["Videos by topic", "https://www.youtube.com/watch?v=cr8QcflluF0&list=PLxRSX8UqzWcfHZ4kGyvTYrdEFw-RhcWJI"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=VZs81fFXnnQ"],
      ] },
      { unit: "C", name: "Calculator Skills", links: [
        ["Packet", "https://drive.google.com/file/d/1VYXf1MmXIzuOTxN_nGDKh0ehGautBbSg/view?usp=drive_link"],
        ["Solutions", "https://drive.google.com/file/d/1sQ0QvYMEFBNkFCHFL4Mkz70vnxuV7ywZ/view?usp=drive_link"],
        ["Desmos File Solutions", "https://www.desmos.com/calculator/hjet2teidn"],
        ["Desmos Tips", "https://www.youtube.com/watch?v=hARq-yhHNxA"],
      ] },
    ],

    // Practice FRQ tests
    tests: [
      { name: "MP1 Practice Test", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP1.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP1_Solutions.pdf"],
      ] },
      { name: "MP2 Practice Test", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP2.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP2_Solutions.pdf"],
      ] },
      { name: "MP3 Practice Test", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP3.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP3_Solutions.pdf"],
      ] },
      { name: "MP4 Practice Test", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP4.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP4_Solutions.pdf"],
      ] },
      { name: "MP5 Practice Test", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP5.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP5_Solutions.pdf"],
      ] },
    ],

    // AP exam review
    review: [
      { name: "Full practice exams", links: [
        ["2027 format exam", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format.pdf"],
        ["Solutions", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format_Solutions.pdf"],
        ["Short version, no work space", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format_Condensed.pdf"],
        ["What to study from your misses", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format_Missed_Question_Guide.pdf"],
        ["2022 exam", "files/bc/AP_Calculus_BC_Practice_Exam_2022.pdf"],
        ["Solutions", "files/bc/AP_Calculus_BC_Practice_Exam_2022_Solutions.pdf"],
        ["Short version, no work space", "files/bc/AP_Calculus_BC_Practice_Exam_2022_Condensed.pdf"],
        ["What to study from your misses", "files/bc/AP_Calculus_BC_Practice_Exam_2022_Missed_Question_Guide.pdf"],
        ["2012 multiple choice", "https://drive.google.com/file/d/1S-PzCXx5wSxB9aWfo46r8KzrgYdDIyEB/view?usp=drive_link"],
        ["Solutions", "https://drive.google.com/file/d/1koqNnaOcYKwWHHlpphGpwsbLlKVhtUJL/view?usp=sharing"],
      ] },
      { name: "Free response", links: [
        ["2022 to 2026 AP FRQs", "files/bc/BC_FRQs_2022-2026_Student.pdf"],
        ["Solutions", "files/bc/BC_FRQs_2022-2026_Answer_Key.pdf"],
        ["Calculator FRQs", "files/bc/BC_Calculator_FRQ_Student.pdf"],
        ["Solutions", "files/bc/BC_Calculator_FRQ_Answer_Key.pdf"],
        ["AB Super FRQs", "files/ab/AB_Super_FRQ_Student.pdf"],
        ["Solutions", "files/ab/AB_Super_FRQ_Answer_Key.pdf"],
        ["AP FRQ Problems by topic", "https://docs.google.com/document/d/13WHDlW51cAb_rmD_SBMw0i80AqDapXRNU4EZSyxPOdY/edit?usp=drive_link"],
        ["AP Scoring Guidelines", "https://apcentral.collegeboard.org/courses/ap-calculus-bc/exam/past-exam-questions"],
      ] },
      { name: "Review packets", links: [
        ["Ultimate Review Packet", "files/bc/BC_Ultimate_Review_Packet_Student.pdf"],
        ["Solutions", "files/bc/BC_Ultimate_Review_Packet_Answer_Key.pdf"],
        ["60 BC Multiple Choice", "files/bc/BC_60_Multiple_Choice_Student.pdf"],
        ["Solutions", "files/bc/BC_60_Multiple_Choice_Answer_Key.pdf"],
        ["Big 10 Review", "https://drive.google.com/file/d/1R1vwLe6ZSODDG53Y4uC202_xEEYgxY07/view?usp=drive_link"],
        ["Solutions", "https://drive.google.com/file/d/1g-AgE4cP5ku9m7ZQmRtBJ8IqCaohiOOQ/view?usp=drive_link"],
        ["BC Final Four and Hopscotch", "files/bc/BC_Final_Four_and_Hopscotch_Student.pdf"],
        ["Solutions", "files/bc/BC_Final_Four_and_Hopscotch_Answer_Key.pdf"],
        ["AB Big 10, MC, and FRQs by unit", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Student.pdf"],
        ["Solutions", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Answer_Key.pdf"],
        ["AB Final Four and Hopscotch", "files/ab/AB_Final_Four_and_Hopscotch_Student.pdf"],
        ["Solutions", "files/ab/AB_Final_Four_and_Hopscotch_Answer_Key.pdf"],
      ] },
    ],
  },

  // ==================== ALGEBRA 2 ====================
  algebra2: {

    // Start here
    start: [
      { name: "You Gotta Know Flashcards",
        about: "Quick reference cards for the facts, formulas, and skills students should know cold.",
        url: "" },
      { name: "Online Flashcard Practice",
        about: "Practice vocabulary, formulas, and core Algebra 2 skills online by topic or mixed review.",
        url: "https://pcox44.github.io/flashcards/" },
      { name: "What to Know by Unit",
        about: "A unit-by-unit checklist so students can see the big ideas and skills for each chapter.",
        url: "" },
      { name: "Algebra 2 Mandos",
        about: "Required practice and mastery materials for keeping foundational Algebra 2 skills sharp.",
        url: "" },
    ],

    // Units
    units: [
      { unit: "1", name: "Functions", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Desmos Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "2", name: "Quadratics", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Desmos Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "3", name: "Polynomials", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Roller Coaster Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "4", name: "Radicals and Rationals", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Animal Species Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "5", name: "Exponentials and Logarithms", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Zombie Project", ""],
        ["Credit Score Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "6", name: "Sequences and Series", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Money Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "7", name: "Trigonometric Functions", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Temperature Project", ""],
        ["Sunlight Project", ""],
        ["Videos by Topic", ""],
      ] },
      { unit: "8", name: "Probability and Statistics", links: [
        ["Packet", ""],
        ["Homework", ""],
        ["Videos by Topic", ""],
      ] },
    ],
  },

  // ==================== COOL MATH STUFF ====================
  cool: [
    { name: "Qu0x", picture: "dice",
      about: "Use 5 numbers and math operations to reach a target number.",
      url: "https://qu0x.com" },
    { name: "Stick Simulation", picture: "sticks",
      about: "Explore expected draws to reach a target sum with a uniform distribution.",
      url: "https://pcox44.github.io/uniform-sum" },
    { name: "Ants on Polygons", picture: "polygon",
      about: "Random walk simulation on a closed polygonal path.",
      url: "https://pcox44.github.io/ants" },
    { name: "Schur Colorings", picture: "schur",
      about: "Try to maximize Schur numbers through coloring strategies.",
      url: "https://pcox44.github.io/schur" },
    { name: "Picking a Porta-Potty", picture: "doors",
      about: "Apply the secretary problem concept in a fun new context.",
      url: "https://pcox44.github.io/porta-potty" },
    { name: "Catching All Pokemon", picture: "collect",
      about: "A Coupon Collector Problem simulation themed with Pokemon.",
      url: "https://pcox44.github.io/pokemon" },
    { name: "Buffon's Needle", picture: "needle",
      about: "Estimate π using a needle-drop simulation with footballs.",
      url: "https://pcox44.github.io/buffon" },
    { name: "Math Dance", picture: "dance",
      about: "Visualize number mappings as beautiful animated patterns.",
      url: "https://pcox44.github.io/mathdance" },
    { name: "Coloring with Numbers", picture: "grid",
      about: "Color the screen based on properties of numbers you select.",
      url: "https://pcox44.github.io/colors" },
    { name: "Game of Life", picture: "life",
      about: "Simulate Conway's Game of Life with cells that live, die, or reproduce each step.",
      url: "https://pcox44.github.io/life" },
    { name: "Barnsley Fern", picture: "fern",
      about: "Generate the Barnsley Fern fractal using iterative function systems.",
      url: "https://pcox44.github.io/barnsley" },
    { name: "Quotient Floor", picture: "floor",
      about: "Divide two numbers, take the floor, and graph the pattern of even and odd results.",
      url: "https://pcox44.github.io/floor" },
  ],
};
