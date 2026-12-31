// ALL OF THE LINKS ON THE SITE ARE IN THIS FILE.
//
// To change a link, replace the address between the quotes.
// PDFs that live on this site are in the "files" folder, so their address starts with files/
// To mark something as not ready, leave the quotes empty: "". It shows on the page as "coming soon".
// In the Units section, links go under Learn, Practice or Watch based on their names.
// To add a row, copy a line and change it. Keep the comma at the end.

const LINKS = {

  // ==================== AP CALCULUS AB ====================
  ab: {

    // The one row at the top
    start: [
      ["What to Know Before Calculus", "files/sheets/What_to_Know_Before_Calculus.pdf"],
      ["You Gotta Know", "files/sheets/You_Gotta_Know_AB_All.pdf"],
      ["Flashcards", "https://pcox44.github.io/flashcards/#ab"],
      ["AB Cheat Sheet", "files/sheets/AB_Cheat_Sheet_Units_1-8.pdf"],
      ["How to Justify", "files/sheets/AB_How_to_Justify_Sheet.pdf"],
      ["Interactive Notes", "ab-lab.html"],
    ],

    // Units
    units: [
      { unit: "1", name: "Limits and Continuity", links: [
        ["Packet", "files/ab/AB_Unit_01_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_01_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#instant"],
        ["Practice Problems", "files/ab/AB_Unit_01_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_01_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWceAGi1vKuXTXlc_GkIW7OIO"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=xhKf7v2FU_g"],
      ] },
      { unit: "2", name: "Differentiation", links: [
        ["Packet", "files/ab/AB_Unit_02_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_02_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#aroc"],
        ["Practice Problems", "files/ab/AB_Unit_02_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_02_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfglyGBZU8QK3e_4XkGiqY-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=1_WNBRS2cVg"],
      ] },
      { unit: "3", name: "Derivatives of Composite Functions", links: [
        ["Packet", "files/ab/AB_Unit_03_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_03_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#chain"],
        ["Practice Problems", "files/ab/AB_Unit_03_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_03_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdKHyJZAyKEEud_-G-rDyjW"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=MftbWpwHLRI"],
      ] },
      { unit: "4", name: "Applications of Derivatives", links: [
        ["Packet", "files/ab/AB_Unit_04_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_04_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#context"],
        ["Practice Problems", "files/ab/AB_Unit_04_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_04_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdLw5vOJOeNwa2PxsWUkICd"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=Fvg6DIpi0LE"],
      ] },
      { unit: "5", name: "Derivative Analysis", links: [
        ["Packet", "files/ab/AB_Unit_05_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_05_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#mvt"],
        ["Practice Problems", "files/ab/AB_Unit_05_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_05_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/watch?v=1Hz2h-AAeM8&list=PLxRSX8UqzWccPUnMBBYdxe2v55eOgQxuj"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=vvwo8VFhDkE"],
      ] },
      { unit: "6", name: "Integration", links: [
        ["Packet", "files/ab/AB_Unit_06_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_06_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#accrue"],
        ["Practice Problems", "files/ab/AB_Unit_06_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_06_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/watch?v=cgDBFQ9GkZw&list=PLxRSX8UqzWcegddqpyKxPAzoHvk5pgldg"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=PTmqdPxxdGs"],
      ] },
      { unit: "7", name: "Differential Equations", links: [
        ["Packet", "files/ab/AB_Unit_07_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_07_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#modelde"],
        ["Practice Problems", "files/ab/AB_Unit_07_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_07_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfPBOfC_I1rWVN87eoPp6Ta"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=RMYYxOnLgQo"],
      ] },
      { unit: "8", name: "Applications of Integration", links: [
        ["Packet", "files/ab/AB_Unit_08_Packet.pdf"],
        ["Solutions", "files/ab/AB_Unit_08_Solutions.pdf"],
        ["Interactive Notes", "ab-lab.html#average"],
        ["Practice Problems", "files/ab/AB_Unit_08_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Unit_08_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWccSg2Y2U0E2-xvLPQaXfbK-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=yUWCrbChtAI"],
      ] },
      { unit: "C", name: "Calculator Skills", links: [
        ["Practice Problems", "files/ab/AB_Calculator_Practice_Problems.pdf"],
        ["Practice Solutions", "files/ab/AB_Calculator_Practice_Solutions.pdf"],
      ] },
    ],

    // Practice FRQ tests
    tests: [
      { name: "MP1", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP1.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP1_Solutions.pdf"],
      ] },
      { name: "MP2", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP2.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP2_Solutions.pdf"],
      ] },
      { name: "MP3", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP3.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP3_Solutions.pdf"],
      ] },
      { name: "MP4", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP4.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP4_Solutions.pdf"],
      ] },
      { name: "MP5", links: [
        ["Practice Test", "files/ab/AB_FRQ_Practice_Test_MP5.pdf"],
        ["Solutions", "files/ab/AB_FRQ_Practice_Test_MP5_Solutions.pdf"],
      ] },
    ],

    // AP exam review
    review: [
      { name: "Full Practice Exams", links: [
        ["2027 Format Exam", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format.pdf"],
        ["Solutions", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format_Solutions.pdf"],
        ["Short Version, No Work Space", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format_Condensed.pdf"],
        ["What to Study from Your Misses", "files/ab/AP_Calculus_AB_Practice_Exam_2027_Format_Missed_Question_Guide.pdf"],
        ["2012 Multiple Choice", "https://drive.google.com/file/d/1KmM5oyrU3ssUgeHBPyWCXZ-MvemchBiq/view?usp=drive_link"],
        ["Solutions", "https://drive.google.com/file/d/1moh9kMno5ckv2n_Zp0OpPb2sP6wIrFTa/view?usp=drive_link"],
      ] },
      { name: "Free Response", links: [
        ["2022 to 2026 AP FRQs", "files/ab/AB_FRQs_2022-2026_Student.pdf"],
        ["Solutions", "files/ab/AB_FRQs_2022-2026_Answer_Key.pdf"],
        ["Calculator FRQs", "files/ab/AB_Calculator_FRQ_Student.pdf"],
        ["Solutions", "files/ab/AB_Calculator_FRQ_Answer_Key.pdf"],
        ["Super FRQs", "files/ab/AB_Super_FRQ_Student.pdf"],
        ["Solutions", "files/ab/AB_Super_FRQ_Answer_Key.pdf"],
        ["AP Scoring Guidelines", "https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions"],
      ] },
      { name: "Review Packets", links: [
        ["Ultimate Review Packet", "files/ab/AB_Ultimate_Review_Packet_Student.pdf"],
        ["Solutions", "files/ab/AB_Ultimate_Review_Packet_Answer_Key.pdf"],
        ["Big 10, MC, and FRQs by Unit", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Student.pdf"],
        ["Solutions", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Answer_Key.pdf"],
        ["Final Four and Hopscotch", "files/ab/AB_Final_Four_and_Hopscotch_Student.pdf"],
        ["Solutions", "files/ab/AB_Final_Four_and_Hopscotch_Answer_Key.pdf"],
      ] },
    ],
  },

  // ==================== AP CALCULUS BC ====================
  bc: {

    // The one row at the top
    start: [
      ["What to Know Before Calculus", "files/sheets/What_to_Know_Before_Calculus.pdf"],
      ["Pre-Skills Packet", "files/bc/BC_Pre-Skills_Packet.pdf"],
      ["Pre-Skills Solutions", "files/bc/BC_Pre-Skills_Packet_Solutions.pdf"],
      ["You Gotta Know", "files/sheets/You_Gotta_Know_BC_All.pdf"],
      ["Flashcards", "https://pcox44.github.io/flashcards/#bc"],
      ["AB Cheat Sheet", "files/sheets/AB_Cheat_Sheet_Units_1-8.pdf"],
      ["BC Cheat Sheet", "files/sheets/BC_Cheat_Sheet_Units_6-10.pdf"],
      ["How to Justify", "files/sheets/BC_How_to_Justify_Sheet.pdf"],
      ["Interactive Notes", "bc-lab.html"],
    ],

    // Units
    units: [
      { unit: "1", name: "Limits and Continuity", links: [
        ["Packet", "files/bc/BC_Unit_01_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_01_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#instant"],
        ["Practice Problems", "files/bc/BC_Unit_01_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_01_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWceAGi1vKuXTXlc_GkIW7OIO"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=xhKf7v2FU_g"],
      ] },
      { unit: "2", name: "Differentiation", links: [
        ["Packet", "files/bc/BC_Unit_02_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_02_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#aroc"],
        ["Practice Problems", "files/bc/BC_Unit_02_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_02_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfglyGBZU8QK3e_4XkGiqY-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=1_WNBRS2cVg"],
      ] },
      { unit: "3", name: "Derivatives of Composite Functions", links: [
        ["Packet", "files/bc/BC_Unit_03_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_03_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#chain"],
        ["Practice Problems", "files/bc/BC_Unit_03_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_03_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdKHyJZAyKEEud_-G-rDyjW"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=MftbWpwHLRI"],
      ] },
      { unit: "4", name: "Applications of Derivatives", links: [
        ["Packet", "files/bc/BC_Unit_04_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_04_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#context"],
        ["Practice Problems", "files/bc/BC_Unit_04_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_04_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdLw5vOJOeNwa2PxsWUkICd"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=Fvg6DIpi0LE"],
      ] },
      { unit: "5", name: "Derivative Analysis", links: [
        ["Packet", "files/bc/BC_Unit_05_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_05_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#mvt"],
        ["Practice Problems", "files/bc/BC_Unit_05_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_05_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/watch?v=1Hz2h-AAeM8&list=PLxRSX8UqzWccPUnMBBYdxe2v55eOgQxuj"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=vvwo8VFhDkE"],
      ] },
      { unit: "6", name: "Integration", links: [
        ["Packet", "files/bc/BC_Unit_06_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_06_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#accrue"],
        ["Practice Problems", "files/bc/BC_Unit_06_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_06_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/watch?v=cgDBFQ9GkZw&list=PLxRSX8UqzWcegddqpyKxPAzoHvk5pgldg"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=PTmqdPxxdGs"],
      ] },
      { unit: "7", name: "Differential Equations", links: [
        ["Packet", "files/bc/BC_Unit_07_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_07_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#modelde"],
        ["Practice Problems", "files/bc/BC_Unit_07_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_07_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcfPBOfC_I1rWVN87eoPp6Ta"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=RMYYxOnLgQo"],
      ] },
      { unit: "8", name: "Applications of Integration", links: [
        ["Packet", "files/bc/BC_Unit_08_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_08_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#average"],
        ["Practice Problems", "files/bc/BC_Unit_08_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_08_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWccSg2Y2U0E2-xvLPQaXfbK-"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=yUWCrbChtAI"],
      ] },
      { unit: "9", name: "Parametric and Polar", links: [
        ["Packet", "files/bc/BC_Unit_09_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_09_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#paramdef"],
        ["Practice Problems", "files/bc/BC_Unit_09_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_09_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/playlist?list=PLxRSX8UqzWcdl-SdkB2e5naj78cQDJ2uZ"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=or54t799MNw"],
      ] },
      { unit: "10A", name: "Series and Convergence Tests", links: [
        ["Packet", "files/bc/BC_Unit_10A_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_10A_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#series"],
        ["Practice Problems", "files/bc/BC_Unit_10A_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_10A_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/watch?v=cr8QcflluF0&list=PLxRSX8UqzWcfHZ4kGyvTYrdEFw-RhcWJI"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=VZs81fFXnnQ"],
      ] },
      { unit: "10B", name: "Taylor Series", links: [
        ["Packet", "files/bc/BC_Unit_10B_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_10B_Solutions.pdf"],
        ["Interactive Notes", "bc-lab.html#center"],
        ["Practice Problems", "files/bc/BC_Unit_10B_Practice_Problems.pdf"],
        ["Practice Solutions", "files/bc/BC_Unit_10B_Practice_Solutions.pdf"],
        ["Videos by Topic", "https://www.youtube.com/watch?v=cr8QcflluF0&list=PLxRSX8UqzWcfHZ4kGyvTYrdEFw-RhcWJI"],
        ["Unit Review Video", "https://www.youtube.com/watch?v=VZs81fFXnnQ"],
      ] },
      { unit: "C", name: "Calculator Skills", links: [
        ["Packet", "files/bc/BC_Unit_C_Packet.pdf"],
        ["Solutions", "files/bc/BC_Unit_C_Solutions.pdf"],
        ["Desmos File Solutions", "https://www.desmos.com/calculator/hjet2teidn"],
        ["Desmos Tips", "https://www.youtube.com/watch?v=hARq-yhHNxA"],
      ] },
    ],

    // Practice FRQ tests
    tests: [
      { name: "MP1", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP1.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP1_Solutions.pdf"],
      ] },
      { name: "MP2", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP2.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP2_Solutions.pdf"],
      ] },
      { name: "MP3", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP3.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP3_Solutions.pdf"],
      ] },
      { name: "MP4", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP4.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP4_Solutions.pdf"],
      ] },
      { name: "MP5", links: [
        ["Practice Test", "files/bc/BC_FRQ_Practice_Test_MP5.pdf"],
        ["Solutions", "files/bc/BC_FRQ_Practice_Test_MP5_Solutions.pdf"],
      ] },
    ],

    // AP exam review
    review: [
      { name: "Full Practice Exams", links: [
        ["2027 Format Exam", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format.pdf"],
        ["Solutions", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format_Solutions.pdf"],
        ["Short Version, No Work Space", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format_Condensed.pdf"],
        ["What to Study from Your Misses", "files/bc/AP_Calculus_BC_Practice_Exam_2027_Format_Missed_Question_Guide.pdf"],
        ["2012 Multiple Choice", "https://drive.google.com/file/d/1S-PzCXx5wSxB9aWfo46r8KzrgYdDIyEB/view?usp=drive_link"],
        ["Solutions", "https://drive.google.com/file/d/1koqNnaOcYKwWHHlpphGpwsbLlKVhtUJL/view?usp=sharing"],
      ] },
      { name: "Free Response", links: [
        ["2022 to 2026 AP FRQs", "files/bc/BC_FRQs_2022-2026_Student.pdf"],
        ["Solutions", "files/bc/BC_FRQs_2022-2026_Answer_Key.pdf"],
        ["Calculator FRQs", "files/bc/BC_Calculator_FRQ_Student.pdf"],
        ["Solutions", "files/bc/BC_Calculator_FRQ_Answer_Key.pdf"],
        ["AB Super FRQs", "files/ab/AB_Super_FRQ_Student.pdf"],
        ["Solutions", "files/ab/AB_Super_FRQ_Answer_Key.pdf"],
        ["AP Scoring Guidelines", "https://apcentral.collegeboard.org/courses/ap-calculus-bc/exam/past-exam-questions"],
      ] },
      { name: "Review Packets", links: [
        ["Ultimate Review Packet", "files/bc/BC_Ultimate_Review_Packet_Student.pdf"],
        ["Solutions", "files/bc/BC_Ultimate_Review_Packet_Answer_Key.pdf"],
        ["60 BC Multiple Choice", "files/bc/BC_60_Multiple_Choice_Student.pdf"],
        ["Solutions", "files/bc/BC_60_Multiple_Choice_Answer_Key.pdf"],
        ["Big 10 Review", "files/bc/BC_Big_10_Review.pdf"],
        ["Solutions", "files/bc/BC_Big_10_Review_Solutions.pdf"],
        ["BC Final Four and Hopscotch", "files/bc/BC_Final_Four_and_Hopscotch_Student.pdf"],
        ["Solutions", "files/bc/BC_Final_Four_and_Hopscotch_Answer_Key.pdf"],
        ["AB Big 10, MC, and FRQs by Unit", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Student.pdf"],
        ["Solutions", "files/ab/AB_Big_10_MC_and_FRQ_by_Unit_Answer_Key.pdf"],
        ["AB Final Four and Hopscotch", "files/ab/AB_Final_Four_and_Hopscotch_Student.pdf"],
        ["Solutions", "files/ab/AB_Final_Four_and_Hopscotch_Answer_Key.pdf"],
      ] },
    ],
  },

  // ==================== ALGEBRA 2 ====================
  algebra2: {

    // The one row at the top
    start: [
      ["You Gotta Know", "files/sheets/You_Gotta_Know_Algebra_2.pdf"],
      ["Algebra 2 Cheat Sheet", "files/sheets/Algebra_2_Cheat_Sheet.pdf"],
      ["Interactive Notes", "algebra2-lab.html"],
      ["Flashcards", "https://pcox44.github.io/flashcards/#algebra2"],
    ],

    // Units
    units: [
      { unit: "1", name: "Function Characteristics", links: [
        ["Packet", "files/a2/A2_Unit_01_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_01_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#1-1"],
        ["Practice Problems", "files/a2/A2_Unit_01_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_01_Practice_Solutions.pdf"],
      ] },
      { unit: "2", name: "Quadratic Functions", links: [
        ["Packet", "files/a2/A2_Unit_02_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_02_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#2-1"],
        ["Practice Problems", "files/a2/A2_Unit_02_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_02_Practice_Solutions.pdf"],
      ] },
      { unit: "3", name: "Polynomials and Their Features", links: [
        ["Packet", "files/a2/A2_Unit_03_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_03_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#3-1"],
        ["Practice Problems", "files/a2/A2_Unit_03_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_03_Practice_Solutions.pdf"],
      ] },
      { unit: "4", name: "Radical and Rational Functions", links: [
        ["Packet", "files/a2/A2_Unit_04_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_04_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#4-1"],
        ["Practice Problems", "files/a2/A2_Unit_04_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_04_Practice_Solutions.pdf"],
      ] },
      { unit: "5", name: "Exponential and Logarithmic Functions", links: [
        ["Packet", "files/a2/A2_Unit_05_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_05_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#5-1"],
        ["Practice Problems", "files/a2/A2_Unit_05_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_05_Practice_Solutions.pdf"],
      ] },
      { unit: "6", name: "Sequences and Series", links: [
        ["Packet", "files/a2/A2_Unit_06_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_06_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#6-1"],
        ["Practice Problems", "files/a2/A2_Unit_06_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_06_Practice_Solutions.pdf"],
      ] },
      { unit: "7", name: "Trigonometry and Periodic Functions", links: [
        ["Packet", "files/a2/A2_Unit_07_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_07_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#7-1"],
        ["Practice Problems", "files/a2/A2_Unit_07_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_07_Practice_Solutions.pdf"],
      ] },
      { unit: "8", name: "Probability and Statistics", links: [
        ["Packet", "files/a2/A2_Unit_08_Packet.pdf"],
        ["Solutions", "files/a2/A2_Unit_08_Solutions.pdf"],
        ["Interactive Notes", "algebra2-lab.html#8-1"],
        ["Practice Problems", "files/a2/A2_Unit_08_Practice_Problems.pdf"],
        ["Practice Solutions", "files/a2/A2_Unit_08_Practice_Solutions.pdf"],
      ] },
    ],

    // Exam review
    reviewTitle: "Regents Exam Review",
    review: [
      { name: "Full Practice Test", links: [
        ["Practice Test", "files/a2/A2_Regents_Practice_Test.pdf"],
        ["Solutions", "files/a2/A2_Regents_Practice_Test_Solutions.pdf"],
      ] },
    ],
    // Projects
    projects: [
      { name: "Unit 1", links: [
        ["Desmos Building", "files/a2/projects/A2_Unit_01-02_Desmos_Building_Project.pdf"],
      ] },
      { name: "Unit 2", links: [
        ["Desmos Building", "files/a2/projects/A2_Unit_01-02_Desmos_Building_Project.pdf"],
      ] },
      { name: "Unit 3", links: [
        ["Roller Coaster Polynomials", "files/a2/projects/A2_Unit_03_Roller_Coaster_Project.pdf"],
      ] },
      { name: "Unit 4", links: [
        ["Animal Species", "files/a2/projects/A2_Unit_04_Animal_Species_Project.pdf"],
      ] },
      { name: "Unit 5", links: [
        ["Credit Score", "files/a2/projects/A2_Unit_05_Credit_Score_Project.pdf"],
        ["Zombie Exponentials", "files/a2/projects/A2_Unit_05_Zombie_Exponentials_Project.pdf"],
      ] },
      { name: "Unit 6", links: [
        ["Create a Sequence", "files/a2/projects/A2_Unit_06_Create_a_Sequence_Project.pdf"],
        ["Save It or Spend It?", "files/a2/projects/A2_Unit_06_Save_It_or_Spend_It_Project.pdf"],
        ["Stat Sheet Superstar", "files/a2/projects/A2_Unit_06_Stat_Sheet_Superstar_Project.pdf"],
      ] },
      { name: "Unit 7", links: [
        ["Hours of Daylight", "files/a2/projects/A2_Unit_07_Daylight_Project.pdf"],
        ["Periodic Temperature", "files/a2/projects/A2_Unit_07_Temperature_Project.pdf"],
      ] },
      { name: "Unit 8", links: [
        ["Speed Through the Years", "files/a2/projects/A2_Unit_08_Speed_Through_the_Years_Project.pdf"],
        ["Stats from Scratch", "files/a2/projects/A2_Unit_08_Stats_from_Scratch_Project.pdf"],
      ] },
    ],

    // Mandos
    mandos: [
      { name: "Unit 1", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_01.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_01_Solutions.pdf"],
      ] },
      { name: "Unit 2", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_02.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_02_Solutions.pdf"],
      ] },
      { name: "Unit 3", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_03.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_03_Solutions.pdf"],
      ] },
      { name: "Unit 4", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_04.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_04_Solutions.pdf"],
      ] },
      { name: "Unit 5", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_05.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_05_Solutions.pdf"],
      ] },
      { name: "Unit 6", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_06.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_06_Solutions.pdf"],
      ] },
      { name: "Unit 7", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_07.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_07_Solutions.pdf"],
      ] },
      { name: "Unit 8", links: [
        ["Practice", "files/a2/A2_Mando_Practice_Unit_08.pdf"],
        ["Solutions", "files/a2/A2_Mando_Practice_Unit_08_Solutions.pdf"],
      ] },
    ],
  },

  // ==================== COOL MATH STUFF ====================
  // Each section has a heading and its cards
  cool: [
  { section: "Games", cards: [
    { name: "Monty Hall", picture: "monty",
      about: "You pick a door and see a goat. Should you stay or switch?",
      url: "sims/monty-hall.html" },
    { name: "Penney's Game", picture: "penney",
      about: "Pick three coin flips. Can you beat the computer to them?",
      url: "sims/penney.html" },
    { name: "Blackwell's Bet", picture: "bet",
      about: "Which hidden number is bigger? You can win more than half the time.",
      url: "sims/blackwell.html" },
    { name: "Schur Colorings", picture: "schur",
      about: "Color the numbers, but no color can have a + b = c. How far can you get?",
      url: "https://pcox44.github.io/schur" },
  ] },
  { section: "Probability Problems", cards: [
    { name: "Airplane Seats", picture: "plane",
      about: "The first person sits in a random seat. Does the last person get theirs?",
      url: "sims/airplane.html" },
    { name: "100 Prisoners", picture: "boxes",
      about: "Everyone has to find their own number. What plan could work?",
      url: "sims/prisoners.html" },
    { name: "The Birthday Problem", picture: "cal",
      about: "How many people until two share a birthday?",
      url: "sims/birthday.html" },
    { name: "The Drug Test Problem", picture: "bayes",
      about: "The test is 95% right. So what does a positive result mean?",
      url: "sims/bayes.html" },
    { name: "St. Petersburg Paradox", picture: "double",
      about: "The average prize is infinite. What would you pay to play?",
      url: "sims/st-petersburg.html" },
    { name: "Porta-Potty Picker", picture: "doors",
      about: "You can't go back. How many should you skip before you pick?",
      url: "https://pcox44.github.io/porta-potty" },
    { name: "Gotta Catch 'Em All", picture: "collect",
      about: "How many encounters does it take to catch every Pokémon?",
      url: "https://pcox44.github.io/pokemon" },
    { name: "Stick Drop", picture: "sticks",
      about: "Drop random sticks until they pass 1. Why is the average e?",
      url: "https://pcox44.github.io/uniform-sum" },
  ] },
  { section: "Random Experiments", cards: [
    { name: "Galton Board", picture: "galton",
      about: "Balls bounce left or right at random. What shape do they make?",
      url: "sims/galton.html" },
    { name: "π Football Bombs", picture: "needle",
      about: "Throw footballs at a field and find π. It's Buffon's Needle.",
      url: "https://pcox44.github.io/buffon" },
    { name: "Ants on a Polygon", picture: "polygon",
      about: "Two ants wander around a shape. How long until they meet?",
      url: "https://pcox44.github.io/ants" },
    { name: "Barnsley Fern", picture: "fern",
      about: "Follow four random rules and a fern shows up. How?",
      url: "https://pcox44.github.io/barnsley" },
  ] },
  { section: "Patterns", cards: [
    { name: "Collatz Path", picture: "collatz",
      about: "Halve it if it's even. Triple it and add 1 if it's odd. Does it always reach 1?",
      url: "sims/collatz.html" },
    { name: "Abundancy Explorer", picture: "abund",
      about: "Add up a number's divisors. Is it perfect?",
      url: "sims/abundancy.html" },
    { name: "Coloring with Numbers", picture: "grid",
      about: "Color the primes, squares, or multiples. What patterns show up?",
      url: "https://pcox44.github.io/colors" },
    { name: "Quotient Floor", picture: "floor",
      about: "Divide two random numbers and round down. Even or odd?",
      url: "https://pcox44.github.io/floor" },
    { name: "Math Dance", picture: "dance",
      about: "Every dancer follows one rule. When does everyone get home?",
      url: "https://pcox44.github.io/mathdance" },
    { name: "Game of Life", picture: "life",
      about: "Draw some cells and press Play. Who survives?",
      url: "https://pcox44.github.io/life" },
  ] },
  ],
};
