// Ngân hàng câu hỏi trắc nghiệm PH1120 — Trích nguyên văn từ PH1120-26.pdf (CLB MST, ĐHBK Hà Nội)
// Gồm 2 mã đề thi cuối kì (Mã đề 01: 15 câu, Mã đề 02: 15 câu), kèm lời giải chi tiết & phân tích từng đáp án.

window.EXAM_LIST = [
  {
    id: "de01",
    code: "Mã đề 01",
    title: "Đề tham khảo cuối kì 2025–2026 — Mã đề 01",
    subtitle: "15 câu trắc nghiệm · Điện trường tĩnh, Tụ điện, Vật dẫn, Từ trường & Lực Lorentz",
    durationMinutes: 45
  },
  {
    id: "de02",
    code: "Mã đề 02",
    title: "Đề tham khảo cuối kì 2025–2026 — Mã đề 02",
    subtitle: "15 câu trắc nghiệm · Định lý Gauss, Năng lượng điện trường, Từ trường & Hiệu ứng Hall",
    durationMinutes: 45
  },
  {
    id: "hk232",
    code: "HK 2023.2 · 11202",
    title: "Đề thi cuối kỳ HUST HK 2023.2 — Mã đề 11202",
    subtitle: "16 câu trắc nghiệm · Điện trường, Tụ cầu, Từ trường dây uốn, Cảm ứng điện từ & Lực Lorentz",
    durationMinutes: 45
  },
  {
    id: "hk241",
    code: "HK 2024.1 · 21201",
    title: "Đề thi cuối kỳ HUST HK 2024.1 — Mã đề 21201",
    subtitle: "15 câu trắc nghiệm · Điện môi, Mặt cầu đồng tâm, Định lý Ampère, Dòng điện dịch & Gió mặt trời",
    durationMinutes: 45
  }
];

window.QUIZ_DATA = [
  // ===================== MÃ ĐỀ 01 =====================
  {
    id: "de01-01",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 1,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "",
    question: "Phát biểu nào sau đây mô tả đúng nhất nguyên lý chồng chất điện trường đối với một hệ các điện tích điểm?",
    options: [
      "Véctơ cường độ điện trường tổng hợp tại một điểm bằng tổng các véctơ cường độ điện trường do từng điện tích điểm gây ra tại điểm đó.",
      "Độ lớn cường độ điện trường tổng hợp tại một điểm bằng tổng đại số các độ lớn cường độ điện trường do từng điện tích điểm gây ra.",
      "Véctơ cường độ điện trường tổng hợp tại một điểm luôn có hướng trùng với véctơ cường độ điện trường của điện tích lớn nhất.",
      "Cường độ điện trường tại một điểm chỉ phụ thuộc vào điện tích điểm nằm gần nó nhất và triệt tiêu tác dụng của các điện tích ở xa."
    ],
    answer: 0,
    formula: "$\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\sum_{i=1}^{n} \\vec{E}_i$",
    explanation: [
      "Cường độ điện trường là một đại lượng **véctơ**. Khi có nhiều điện tích điểm $q_1, q_2, \\dots, q_n$, điện trường do mỗi điện tích gây ra tại điểm $M$ độc lập với sự có mặt của các điện tích khác.",
      "Theo nguyên lý chồng chất điện trường, véctơ cường độ điện trường tổng hợp tại $M$ bằng **tổng véctơ** các cường độ điện trường thành phần: $\\vec{E} = \\sum_{i=1}^{n} \\vec{E}_i$."
    ],
    optionNotes: [
      "Chính xác: cộng theo quy tắc cộng véctơ $\\vec{E} = \\sum \\vec{E}_i$.",
      "Sai: chỉ cộng đại số độ lớn khi tất cả các véctơ $\\vec{E}_i$ cùng phương, cùng chiều; tổng quát phải cộng véctơ.",
      "Sai: hướng của $\\vec{E}$ phụ thuộc vào cả độ lớn lẫn khoảng cách ($E_i \\propto |q_i|/r_i^2$) và hướng của mọi điện tích.",
      "Sai: mọi điện tích trong hệ đều đóng góp vào điện trường tại điểm đang xét, không có sự triệt tiêu mặc định."
    ]
  },
  {
    id: "de01-02",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 2,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "",
    question: "Công thức xác định độ lớn cường độ điện trường do một mặt phẳng vô hạn mang điện đều có mật độ điện mặt $\\sigma$ ($\\sigma > 0$) gây ra tại một điểm cách nó một khoảng $h$ trong môi trường có hằng số điện môi $\\varepsilon$ là",
    options: [
      "$E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$",
      "$E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$",
      "$E = \\dfrac{\\sigma}{4\\pi\\varepsilon_0\\varepsilon h^2}$",
      "$E = \\dfrac{\\sigma}{2\\pi\\varepsilon_0\\varepsilon h}$"
    ],
    answer: 1,
    formula: "$E = \\dfrac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$",
    explanation: [
      "Áp dụng định lý Ostrogradski–Gauss cho mặt trụ kín có trục vuông góc với mặt phẳng mang điện, hai đáy diện tích $S$ đối xứng qua mặt phẳng (mỗi đáy cách mặt phẳng khoảng $h$):",
      "$\\Phi_e = 2 D S = 2\\varepsilon_0\\varepsilon E S = q_{\\text{in}} = \\sigma S$.",
      "Rút gọn $S$ ta thu được $E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$. Điện trường của mặt phẳng vô hạn là **điện trường đều**, không phụ thuộc vào khoảng cách $h$!"
    ],
    optionNotes: [
      "Sai: $\\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$ là điện trường giữa hai bản tụ phẳng (tổng của 2 mặt phẳng trái dấu) hoặc sát mặt ngoài vật dẫn cân bằng tĩnh điện.",
      "Chính xác: mặt phẳng vô hạn có 2 phía đối xứng nên xuất hiện thừa số 2 ở mẫu.",
      "Sai: dạng $\\dfrac{1}{4\\pi\\varepsilon_0\\varepsilon h^2}$ tương tự công thức điện tích điểm, không đúng cho mặt phẳng vô hạn.",
      "Sai: dạng $\\dfrac{1}{2\\pi\\varepsilon_0\\varepsilon h}$ giống cấu trúc dây thẳng dài vô hạn ($E = \\frac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$)."
    ]
  },
  {
    id: "de01-03",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 3,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "Hai điện tích điểm $q_1 = 8{,}0 \\cdot 10^{-9}\\text{ C}$ và $q_2 = -8{,}0 \\cdot 10^{-9}\\text{ C}$ được đặt cố định tại hai điểm $A$ và $B$ cách nhau $10\\text{ cm}$ trong chân không. Gọi $M$ là trung điểm của đoạn thẳng nối $A$ và $B$.",
    question: "Độ lớn cường độ điện trường tổng hợp tại điểm $M$ do hệ hai điện tích gây ra bằng",
    options: [
      "$0\\text{ V/m}$",
      "$28\\,800\\text{ V/m}$",
      "$57\\,600\\text{ V/m}$",
      "$14\\,400\\text{ V/m}$"
    ],
    answer: 2,
    formula: "$\\vec{E}_M = \\vec{E}_1 + \\vec{E}_2$, với $E_i = k\\dfrac{|q_i|}{r_i^2}$",
    explanation: [
      "Khoảng cách từ $M$ đến $A$ và $B$ đều bằng $r_1 = r_2 = \\dfrac{AB}{2} = 5\\text{ cm} = 0{,}05\\text{ m}$.",
      "Xét hướng các véctơ thành phần tại $M$: vì $q_1 > 0$ nên $\\vec{E}_1$ hướng **ra xa $A$** (từ $A$ sang $B$); vì $q_2 < 0$ nên $\\vec{E}_2$ hướng **về phía $B$** (cũng từ $A$ sang $B$). Do đó $\\vec{E}_1 \\uparrow\\uparrow \\vec{E}_2$.",
      "Độ lớn từng thành phần: $E_1 = E_2 = 9\\cdot 10^9 \\cdot \\dfrac{8{,}0\\cdot 10^{-9}}{0{,}05^2} = \\dfrac{72}{0{,}0025} = 28\\,800\\text{ V/m}$.",
      "Cường độ điện trường tổng hợp tại $M$: $E_M = E_1 + E_2 = 2 \\times 28\\,800 = 57\\,600\\text{ V/m}$ (hướng từ $A$ sang $B$)."
    ],
    optionNotes: [
      "Sai: chỉ bằng $0$ khi $q_1$ và $q_2$ **cùng dấu** (hai véctơ ngược chiều triệt tiêu nhau). Ở đây $q_1, q_2$ trái dấu nên hai véctơ cùng chiều.",
      "Sai: $28\\,800\\text{ V/m}$ mới là độ lớn của riêng một điện tích ($E_1$ hoặc $E_2$), quên nhân 2.",
      "Chính xác: $E_M = E_1 + E_2 = 57\\,600\\text{ V/m}$.",
      "Sai: giá trị này nhỏ hơn $E_M$ bốn lần (thường do nhầm $r = AB = 0{,}10\\text{ m}$ thay vì $0{,}05\\text{ m}$)."
    ]
  },
  {
    id: "de01-04",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 4,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "Hai điện tích điểm $q_1 = 8{,}0 \\cdot 10^{-9}\\text{ C}$ và $q_2 = -8{,}0 \\cdot 10^{-9}\\text{ C}$ được đặt cố định tại hai điểm $A$ và $B$ cách nhau $10\\text{ cm}$ trong chân không. Gọi $M$ là trung điểm của đoạn thẳng nối $A$ và $B$.",
    question: "Nếu đặt thêm một điện tích điểm $q_3 = 2{,}0 \\cdot 10^{-9}\\text{ C}$ tại điểm $M$ thì lực điện trường tổng hợp tác dụng lên $q_3$ có độ lớn bằng bao nhiêu và hướng về phía điện tích nào?",
    options: [
      "$1{,}152 \\cdot 10^{-4}\\text{ N}$, hướng về phía $q_2$.",
      "$1{,}152 \\cdot 10^{-4}\\text{ N}$, hướng về phía $q_1$.",
      "$5{,}760 \\cdot 10^{-5}\\text{ N}$, hướng về phía $q_2$.",
      "$0\\text{ N}$, không có hướng."
    ],
    answer: 0,
    formula: "$\\vec{F}_3 = q_3\\vec{E}_M$",
    explanation: [
      "Từ Câu 3, tại trung điểm $M$ ta có $E_M = 57\\,600\\text{ V/m}$ và $\\vec{E}_M$ hướng từ $A$ ($q_1$) sang $B$ ($q_2$).",
      "Độ lớn lực điện tác dụng lên $q_3$: $F_3 = |q_3| E_M = 2{,}0\\cdot 10^{-9} \\times 57\\,600 = 1{,}152\\cdot 10^{-4}\\text{ N}$.",
      "Vì $q_3 = +2{,}0\\cdot 10^{-9}\\text{ C} > 0$, véctơ lực $\\vec{F}_3$ **cùng chiều** với $\\vec{E}_M$, tức hướng về phía $q_2$ (cũng dễ thấy $q_1 > 0$ đẩy $q_3$ và $q_2 < 0$ hút $q_3$ về phía $q_2$)."
    ],
    optionNotes: [
      "Chính xác: $F_3 = 1{,}152\\cdot 10^{-4}\\text{ N}$ và $q_3 > 0$ nên $\\vec{F}_3 \\uparrow\\uparrow \\vec{E}_M$ (hướng về $q_2$).",
      "Sai về chiều: $q_3 > 0$ bị $q_1 > 0$ đẩy ra xa và bị $q_2 < 0$ hút lại gần, nên lực hướng về $q_2$, không phải $q_1$.",
      "Sai về độ lớn: $5{,}760\\cdot 10^{-5}\\text{ N}$ mới là lực do một điện tích tác dụng, thiếu hệ số 2.",
      "Sai: lực chỉ bằng $0$ khi $E_M = 0$, nhưng ở đây hai lực cùng chiều cộng hưởng với nhau."
    ]
  },
  {
    id: "de01-05",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 5,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "basic",
    context: "",
    question: "Hai bản phẳng của một tụ điện phẳng được đặt song song, cách nhau một khoảng $d = 5{,}0\\text{ mm}$ trong chân không. Mật độ điện mặt trên các bản lần lượt là $\\sigma = 1{,}77 \\cdot 10^{-8}\\text{ C/m}^2$ và $-\\sigma$. Bỏ qua hiệu ứng mép. Hiệu điện thế giữa hai bản của tụ điện này có giá trị xấp xỉ bằng",
    options: [
      "$5{,}0\\text{ V}$",
      "$10{,}0\\text{ V}$",
      "$2{,}5\\text{ V}$",
      "$20{,}0\\text{ V}$"
    ],
    answer: 1,
    formula: "$E = \\dfrac{\\sigma}{\\varepsilon_0}$, $U = E d = \\dfrac{\\sigma d}{\\varepsilon_0}$",
    explanation: [
      "Trong khoảng không gian giữa hai bản tụ phẳng đặt trong chân không ($\\varepsilon = 1$), điện trường là đều và có độ lớn bằng tổng điện trường của hai bản: $E = \\dfrac{\\sigma}{2\\varepsilon_0} + \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{\\sigma}{\\varepsilon_0}$.",
      "Tính $E$: $E = \\dfrac{1{,}77\\cdot 10^{-8}}{8{,}85\\cdot 10^{-12}} = 2000\\text{ V/m}$.",
      "Đổi $d = 5{,}0\\text{ mm} = 5{,}0\\cdot 10^{-3}\\text{ m}$. Hiệu điện thế giữa hai bản: $U = E d = 2000 \\times 5{,}0\\cdot 10^{-3} = 10{,}0\\text{ V}$."
    ],
    optionNotes: [
      "Sai: ra $5{,}0\\text{ V}$ nếu dùng nhầm công thức của 1 mặt phẳng đơn lẻ $E = \\frac{\\sigma}{2\\varepsilon_0}$ thay vì tụ điện phẳng $E = \\frac{\\sigma}{\\varepsilon_0}$.",
      "Chính xác: $U = \\dfrac{\\sigma d}{\\varepsilon_0} = 10{,}0\\text{ V}$.",
      "Sai: thiếu hệ số 4 so với kết quả đúng.",
      "Sai: thừa hệ số 2 so với kết quả đúng."
    ]
  },
  {
    id: "de01-06",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 6,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "medium",
    context: "",
    question: "Một quả cầu kim loại cô lập có bán kính $R = 10\\text{ cm}$ được đặt trong chân không. Người ta tích điện cho quả cầu đến khi điện thế trên bề mặt của nó đạt giá trị $V = 900\\text{ V}$. Mật độ điện mặt $\\sigma$ phân bố trên quả cầu này bằng",
    options: [
      "$\\dfrac{10^{-6}}{4\\pi}\\text{ C/m}^2$",
      "$\\dfrac{10^{-6}}{2\\pi}\\text{ C/m}^2$",
      "$\\dfrac{10^{-5}}{4\\pi}\\text{ C/m}^2$",
      "$10^{-6}\\text{ C/m}^2$"
    ],
    answer: 0,
    formula: "$V = \\dfrac{kQ}{R}$, $\\sigma = \\dfrac{Q}{4\\pi R^2} = \\dfrac{\\varepsilon_0 V}{R}$",
    explanation: [
      "Quả cầu kim loại cô lập tích điện đều trên bề mặt, điện thế bề mặt là $V = \\dfrac{kQ}{R}$.",
      "Suy ra tổng điện tích trên quả cầu (với $R = 0{,}10\\text{ m}$): $Q = \\dfrac{VR}{k} = \\dfrac{900 \\times 0{,}10}{9\\cdot 10^9} = 10^{-8}\\text{ C}$.",
      "Mật độ điện mặt trên quả cầu: $\\sigma = \\dfrac{Q}{4\\pi R^2} = \\dfrac{10^{-8}}{4\\pi (0{,}10)^2} = \\dfrac{10^{-6}}{4\\pi}\\text{ C/m}^2$.",
      "*(Mẹo nhanh: $\\sigma = \\varepsilon_0 E_{\\text{mặt}} = \\dfrac{1}{4\\pi k}\\dfrac{V}{R} = \\dfrac{900}{4\\pi \\cdot 9\\cdot 10^9 \\cdot 0{,}1} = \\dfrac{10^{-6}}{4\\pi}\\text{ C/m}^2$.)*"
    ],
    optionNotes: [
      "Chính xác: $\\sigma = \\dfrac{10^{-6}}{4\\pi}\\text{ C/m}^2$.",
      "Sai: nhầm diện tích mặt cầu thành $2\\pi R^2$ thay vì $4\\pi R^2$.",
      "Sai: lệch bậc lũy thừa $10$ (nhầm đổi đơn vị $R = 10\\text{ cm}$).",
      "Sai: quên chia cho $4\\pi$ trong diện tích bề mặt hình cầu $S = 4\\pi R^2$."
    ]
  },
  {
    id: "de01-07",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 7,
    topic: "Điện trường tĩnh",
    difficulty: "medium",
    context: "",
    question: "Ba điện tích điểm $q_A = q_B = 3{,}0 \\cdot 10^{-8}\\text{ C}$ và $q_C = 1{,}0 \\cdot 10^{-8}\\text{ C}$ được đặt cố định tại ba đỉnh $A, B, C$ của một tam giác đều cạnh $a = 10\\text{ cm}$ trong chân không. Độ lớn lực điện trường tổng hợp do $q_A$ và $q_B$ tác dụng lên $q_C$ bằng",
    options: [
      "$2{,}7\\sqrt{3} \\cdot 10^{-4}\\text{ N}$",
      "$2{,}7 \\cdot 10^{-4}\\text{ N}$",
      "$5{,}4 \\cdot 10^{-4}\\text{ N}$",
      "$1{,}35\\sqrt{3} \\cdot 10^{-4}\\text{ N}$"
    ],
    answer: 0,
    formula: "$F_A = F_B = k\\dfrac{|q_A q_C|}{a^2}$, $F_C = 2F_A\\cos\\left(\\dfrac{60^\\circ}{2}\\right) = F_A\\sqrt{3}$",
    explanation: [
      "Do $q_A = q_B > 0$ và $q_C > 0$, cả hai lực $\\vec{F}_{AC}$ và $\\vec{F}_{BC}$ đều là **lực đẩy**, dọc theo hai cạnh $AC$ và $BC$ hướng ra ngoài đỉnh $C$.",
      "Độ lớn mỗi lực thành phần (với $a = 0{,}10\\text{ m}$): $F_{AC} = F_{BC} = 9\\cdot 10^9 \\cdot \\dfrac{3{,}0\\cdot 10^{-8} \\times 1{,}0\\cdot 10^{-8}}{(0{,}10)^2} = 2{,}7\\cdot 10^{-4}\\text{ N}$.",
      "Vì tam giác $ABC$ đều nên góc giữa hai véctơ $\\vec{F}_{AC}$ và $\\vec{F}_{BC}$ là $\\alpha = 60^\\circ$.",
      "Áp dụng quy tắc hình bình hành cho hai véctơ bằng nhau hợp góc $60^\\circ$: $F_C = 2 F_{AC}\\cos 30^\\circ = F_{AC}\\sqrt{3} = 2{,}7\\sqrt{3}\\cdot 10^{-4}\\text{ N}$."
    ],
    optionNotes: [
      "Chính xác: $F_C = F_{AC}\\sqrt{3} = 2{,}7\\sqrt{3}\\cdot 10^{-4}\\text{ N}$.",
      "Sai: đây là độ lớn của riêng một lực thành phần $F_{AC}$ (hoặc kết quả nếu góc giữa hai lực là $120^\\circ$).",
      "Sai: $5{,}4\\cdot 10^{-4}\\text{ N} = 2 F_{AC}$ chỉ đúng khi hai lực cùng chiều (góc $0^\\circ$).",
      "Sai: thiếu hệ số 2 khi cộng hai thành phần chiếu lên phân giác ($F_C = 2 F_{AC}\\cos 30^\\circ$)."
    ]
  },
  {
    id: "de01-08",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 8,
    topic: "Định lý Gauss",
    difficulty: "hard",
    context: "",
    question: "Một khối cầu bằng vật liệu cách điện có bán kính $R = 5{,}0\\text{ cm}$, được tích điện với mật độ điện khối thay đổi theo khoảng cách $r$ tính từ tâm khối cầu theo quy luật $\\rho = ar^2$ (trong đó hằng số $a = 1{,}77 \\cdot 10^{-4}\\text{ C/m}^5$). Cường độ điện trường tại bề mặt của khối cầu cách điện này có độ lớn xấp xỉ bằng",
    options: [
      "$500\\text{ V/m}$",
      "$250\\text{ V/m}$",
      "$1000\\text{ V/m}$",
      "$750\\text{ V/m}$"
    ],
    answer: 0,
    formula: "$E \\cdot 4\\pi R^2 = \\dfrac{Q}{\\varepsilon_0}$, với $Q = \\displaystyle\\int_0^R \\rho(r)\\,4\\pi r^2\\,dr$",
    explanation: [
      "Chia khối cầu thành các lớp cầu mỏng đồng tâm bán kính $r$, bề dày $dr$, có thể tích $dV = 4\\pi r^2\\,dr$.",
      "Tổng điện tích chứa trong khối cầu bán kính $R$: $Q = \\displaystyle\\int_0^R (ar^2)\\,4\\pi r^2\\,dr = 4\\pi a \\int_0^R r^4\\,dr = \\dfrac{4\\pi a R^5}{5}$.",
      "Áp dụng định lý O-G cho mặt cầu Gauss bán kính $R$ trùng với bề mặt khối cầu: $E \\cdot 4\\pi R^2 = \\dfrac{Q}{\\varepsilon_0} = \\dfrac{4\\pi a R^5}{5\\varepsilon_0} \\implies E = \\dfrac{a R^3}{5\\varepsilon_0}$.",
      "Thay số với $R = 0{,}05\\text{ m}$, $a = 1{,}77\\cdot 10^{-4}\\text{ C/m}^5$, $\\varepsilon_0 = 8{,}85\\cdot 10^{-12}\\text{ F/m}$: $E = \\dfrac{1{,}77\\cdot 10^{-4} \\times (0{,}05)^3}{5 \\times 8{,}85\\cdot 10^{-12}} = \\dfrac{2\\cdot 10^7 \\times 1{,}25\\cdot 10^{-4}}{5} = 500\\text{ V/m}$."
    ],
    optionNotes: [
      "Chính xác: tích phân $\\int_0^R r^4\\,dr = R^5/5$ cho $E = \\dfrac{aR^3}{5\\varepsilon_0} = 500\\text{ V/m}$.",
      "Sai: nhỏ hơn một nửa kết quả đúng.",
      "Sai: lớn gấp đôi kết quả đúng.",
      "Sai: lệch hệ số trong tích phân phân bố điện tích."
    ]
  },
  {
    id: "de01-09",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 9,
    topic: "Lực Lorentz",
    difficulty: "basic",
    context: "",
    question: "Phát biểu nào sau đây mô tả đúng nhất về đặc điểm hướng của lực Lorentz do từ trường tác dụng lên một hạt mang điện tích đang chuyển động?",
    options: [
      "Luôn luôn vuông góc với mặt phẳng chứa véctơ vận tốc của hạt và véctơ cảm ứng từ tại điểm đang xét.",
      "Luôn luôn cùng phương và cùng chiều với chiều chuyển động của hạt mang điện dương.",
      "Nằm trong mặt phẳng chứa véctơ vận tốc và véctơ cảm ứng từ, hợp với vận tốc một góc nhọn.",
      "Luôn luôn hướng ngược chiều với véctơ cảm ứng từ, bất kể hạt mang điện tích âm hay dương."
    ],
    answer: 0,
    formula: "$\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$",
    explanation: [
      "Theo định nghĩa tích có hướng của hai véctơ, lực từ Lorentz $\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$ **luôn vuông góc với cả $\\vec{v}$ và $\\vec{B}$**, tức vuông góc với mặt phẳng chứa $\\vec{v}$ và $\\vec{B}$.",
      "Hệ quả quan trọng: vì $\\vec{F}_L \\perp \\vec{v}$ nên công suất tức thời $P = \\vec{F}_L \\cdot \\vec{v} = 0$ — lực từ Lorentz **không sinh công**, chỉ làm đổi hướng vận tốc mà không làm đổi độ lớn vận tốc."
    ],
    optionNotes: [
      "Chính xác: tính chất cơ bản của tích có hướng $\\vec{v} \\times \\vec{B}$.",
      "Sai: đó là đặc điểm của lực **điện** khi hạt đứng yên hoặc chuyển động dọc theo đường sức điện, không phải lực từ Lorentz.",
      "Sai: $\\vec{F}_L$ vuông góc với mặt phẳng $(\\vec{v}, \\vec{B})$, không nằm trong mặt phẳng đó.",
      "Sai: $\\vec{F}_L \\perp \\vec{B}$, không bao giờ cùng phương hay ngược chiều với $\\vec{B}$."
    ]
  },
  {
    id: "de01-10",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 10,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Phát biểu nào sau đây thể hiện đúng đặc điểm và định nghĩa của đường sức từ trường?",
    options: [
      "Đường sức từ là những đường cong khép kín hoặc trải dài ra vô tận, thể hiện tính chất từ trường không có nguồn (không có từ tích độc lập).",
      "Đường sức từ luôn xuất phát từ các cực nam của nam châm và kết thúc ở các cực bắc của nam châm.",
      "Tại một điểm bất kỳ trong không gian có thể vẽ được vô số đường sức từ cắt chéo nhau.",
      "Đường sức từ của dòng điện thẳng là những đường thẳng song song và cách đều nhau."
    ],
    answer: 0,
    formula: "$\\displaystyle\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$",
    explanation: [
      "Theo định lý O-G đối với từ trường ($\\oint \\vec{B}\\cdot d\\vec{S} = 0$), trong tự nhiên **không tồn tại từ tích (đơn cực từ) độc lập**.",
      "Vì vậy đường sức từ không có điểm đầu hay điểm cuối mà luôn là các **đường cong khép kín** (hoặc vô hạn ở hai đầu), đi ra từ cực Bắc và đi vào cực Nam ở bên ngoài nam châm, rồi khép kín từ Nam sang Bắc bên trong nam châm."
    ],
    optionNotes: [
      "Chính xác: đường sức từ luôn khép kín (từ trường là trường xoáy, không có nguồn).",
      "Sai: đường sức từ không \"xuất phát\" hay \"kết thúc\" ở cực nam châm (chúng khép kín qua lõi nam châm), hơn nữa bên ngoài nam châm chiều là từ Bắc sang Nam.",
      "Sai: tại mỗi điểm chỉ có duy nhất một véctơ $\\vec{B}$ xác định nên các đường sức từ **không bao giờ cắt nhau**.",
      "Sai: đường sức từ của dòng điện thẳng dài là các **đường tròn đồng tâm** nằm trong mặt phẳng vuông góc với dây dẫn."
    ]
  },
  {
    id: "de01-11",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 11,
    topic: "Từ trường",
    difficulty: "medium",
    context: "Một đoạn dây dẫn thẳng $AB$ dài $20\\text{ cm}$ mang dòng điện không đổi có cường độ $I = 10\\text{ A}$ được đặt trong chân không. Gọi $M$ là một điểm nằm trên đường trung trực của đoạn dây $AB$ và cách đoạn dây một khoảng $d = 10\\text{ cm}$.",
    question: "Độ lớn cảm ứng từ $\\vec{B}$ do đoạn dây dẫn $AB$ gây ra tại điểm $M$ có giá trị xấp xỉ bằng",
    options: [
      "$14{,}1\\ \\mu\\text{T}$",
      "$20{,}0\\ \\mu\\text{T}$",
      "$10{,}0\\ \\mu\\text{T}$",
      "$28{,}2\\ \\mu\\text{T}$"
    ],
    answer: 0,
    formula: "$B = \\dfrac{\\mu_0 I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2)$",
    explanation: [
      "Vì $M$ nằm trên trung trực của đoạn dây $AB$ dài $L = 20\\text{ cm}$ nên nửa chiều dài là $a = 10\\text{ cm} = d$.",
      "Tam giác vuông tạo bởi trung điểm $H$, đầu $A$ và điểm $M$ là tam giác vuông cân $\\implies \\alpha_1 = \\alpha_2 = 45^\\circ$, hay $\\sin\\alpha_1 = \\sin\\alpha_2 = \\dfrac{\\sqrt{2}}{2}$.",
      "Áp dụng công thức cảm ứng từ của đoạn dòng điện thẳng: $B = \\dfrac{4\\pi\\cdot 10^{-7} \\times 10}{4\\pi \\times 0{,}10}\\left(\\dfrac{\\sqrt{2}}{2} + \\dfrac{\\sqrt{2}}{2}\\right) = 10^{-5}\\sqrt{2}\\text{ T} \\approx 14{,}14\\ \\mu\\text{T}$."
    ],
    optionNotes: [
      "Chính xác: $B = 10\\sqrt{2}\\ \\mu\\text{T} \\approx 14{,}1\\ \\mu\\text{T}$.",
      "Sai: $20{,}0\\ \\mu\\text{T}$ là kết quả khi dùng nhầm công thức dây thẳng **dài vô hạn** $B = \\dfrac{\\mu_0 I}{2\\pi d}$.",
      "Sai: quên thừa số $\\sqrt{2}$ (hoặc chỉ tính cho một nửa đoạn dây rồi nhân nhầm).",
      "Sai: lớn gấp đôi kết quả đúng (nhầm mẫu $2\\pi d$ thay vì $4\\pi d$)."
    ]
  },
  {
    id: "de01-12",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 12,
    topic: "Lực Lorentz",
    difficulty: "medium",
    context: "Một đoạn dây dẫn thẳng $AB$ dài $20\\text{ cm}$ mang dòng điện không đổi có cường độ $I = 10\\text{ A}$ được đặt trong chân không. Gọi $M$ là một điểm nằm trên đường trung trực của đoạn dây $AB$ và cách đoạn dây một khoảng $d = 10\\text{ cm}$.",
    question: "Một hạt electron bay qua điểm $M$ với vận tốc $v = 3{,}0 \\cdot 10^6\\text{ m/s}$, hướng chuyển động của electron song song với đoạn dây $AB$ và cùng chiều với dòng điện $I$. Tại thời điểm hạt bay qua $M$, độ lớn lực Lorentz tác dụng lên electron xấp xỉ bằng",
    options: [
      "$6{,}79 \\cdot 10^{-18}\\text{ N}$",
      "$4{,}80 \\cdot 10^{-18}\\text{ N}$",
      "$9{,}60 \\cdot 10^{-18}\\text{ N}$",
      "$0\\text{ N}$"
    ],
    answer: 0,
    formula: "$F_L = |e| v B \\sin\\alpha$",
    explanation: [
      "Cẩn thận bẫy góc $\\alpha$! Tại $M$, véctơ cảm ứng từ $\\vec{B}$ do dây $AB$ gây ra có phương **vuông góc với mặt phẳng chứa dây $AB$ và điểm $M$**.",
      "Trong khi đó, véctơ vận tốc $\\vec{v}$ của electron song song với dây $AB$ nên nằm **trong** mặt phẳng $(AB, M)$ $\\implies \\vec{v} \\perp \\vec{B}$ ($\\alpha = 90^\\circ$, $\\sin 90^\\circ = 1$).",
      "Sử dụng $B = 10^{-5}\\sqrt{2}\\text{ T}$ từ Câu 11: $F_L = 1{,}6\\cdot 10^{-19} \\times 3{,}0\\cdot 10^6 \\times 10^{-5}\\sqrt{2} = 4{,}8\\sqrt{2}\\cdot 10^{-18} \\approx 6{,}79\\cdot 10^{-18}\\text{ N}$."
    ],
    optionNotes: [
      "Chính xác: $\\vec{v} \\perp \\vec{B}$ nên $F_L = e v B = 6{,}79\\cdot 10^{-18}\\text{ N}$.",
      "Sai: ra $4{,}80\\cdot 10^{-18}\\text{ N}$ nếu lấy nhầm $B = 10\\ \\mu\\text{T}$ từ Câu 11.",
      "Sai: ra $9{,}60\\cdot 10^{-18}\\text{ N}$ nếu lấy nhầm $B = 20\\ \\mu\\text{T}$ (dây dài vô hạn) từ Câu 11.",
      "Sai: bẫy phổ biến — nhầm $\\vec{v} \\parallel \\vec{I}$ thành $\\vec{v} \\parallel \\vec{B}$! Thực tế $\\vec{B}$ vuông góc với dây dẫn nên $\\vec{v} \\perp \\vec{B}$."
    ]
  },
  {
    id: "de01-13",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 13,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Một ống dây thẳng (solenoid) dài $l = 40\\text{ cm}$, gồm $N = 800$ vòng dây quấn sát nhau, lõi không khí. Cho dòng điện không đổi có cường độ $I = 5{,}0\\text{ A}$ chạy qua ống dây. Cảm ứng từ bên trong lòng ống dây (khu vực xa hai đầu ống) có độ lớn bằng",
    options: [
      "$4\\pi \\cdot 10^{-3}\\text{ T}$",
      "$2\\pi \\cdot 10^{-3}\\text{ T}$",
      "$8\\pi \\cdot 10^{-3}\\text{ T}$",
      "$\\pi \\cdot 10^{-3}\\text{ T}$"
    ],
    answer: 0,
    formula: "$B = \\mu_0 n I = \\mu_0 \\dfrac{N}{l} I$",
    explanation: [
      "Đổi $l = 40\\text{ cm} = 0{,}40\\text{ m}$. Mật độ vòng dây trên một đơn vị chiều dài: $n = \\dfrac{N}{l} = \\dfrac{800}{0{,}40} = 2000\\text{ vòng/m}$.",
      "Lõi không khí ($\\mu \\approx 1$), áp dụng công thức cảm ứng từ trong lòng solenoid dài: $B = 4\\pi\\cdot 10^{-7} \\times 2000 \\times 5{,}0 = 4\\pi\\cdot 10^{-3}\\text{ T}$."
    ],
    optionNotes: [
      "Chính xác: $B = 4\\pi\\cdot 10^{-3}\\text{ T}$.",
      "Sai: thiếu hệ số 2 (nhầm sang công thức tại một đầu ống dây $B_{\\text{đầu}} = \\frac{1}{2}\\mu_0 n I$).",
      "Sai: thừa hệ số 2 so với kết quả đúng.",
      "Sai: thiếu hệ số 4 so với kết quả đúng."
    ]
  },
  {
    id: "de01-14",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 14,
    topic: "Từ trường",
    difficulty: "medium",
    context: "",
    question: "Một dây dẫn thẳng rất dài mang dòng điện $I = 10\\text{ A}$ đặt trong chân không. Ở phần giữa của dây, người ta uốn nó tạo thành một vòng tròn khép kín có bán kính $R = 5{,}0\\text{ cm}$ (dòng điện chạy dọc theo phần dây thẳng, tiếp tục chạy một vòng theo đường tròn rồi chạy tiếp ra xa vô cực). Độ lớn cảm ứng từ tổng hợp tại tâm của phần vòng tròn bằng",
    options: [
      "$(4\\pi + 4) \\cdot 10^{-5}\\text{ T}$",
      "$(4\\pi - 4) \\cdot 10^{-5}\\text{ T}$",
      "$4\\pi \\cdot 10^{-5}\\text{ T}$",
      "$4 \\cdot 10^{-5}\\text{ T}$"
    ],
    answer: 0,
    formula: "$\\vec{B} = \\vec{B}_{\\text{tròn}} + \\vec{B}_{\\text{thẳng}}$, $B_{\\text{tròn}} = \\dfrac{\\mu_0 I}{2R}$, $B_{\\text{thẳng}} = \\dfrac{\\mu_0 I}{2\\pi R}$",
    explanation: [
      "Hệ dây tương đương với sự chồng chất của **một dây dẫn thẳng dài vô hạn** tiếp xúc với **một vòng dây tròn** bán kính $R = 0{,}05\\text{ m}$ có cùng dòng điện $I = 10\\text{ A}$.",
      "Áp dụng quy tắc nắm tay phải tại tâm $O$ của vòng tròn: giả sử dây thẳng nằm phía dưới $O$ chạy từ trái sang phải, thì khi uốn trơn lên thành vòng tròn (không xoắn chéo) dòng điện chạy ngược chiều kim đồng hồ $\\implies$ cả $\\vec{B}_{\\text{thẳng}}$ và $\\vec{B}_{\\text{tròn}}$ đều hướng vuông góc ra ngoài mặt phẳng (cùng chiều nhau).",
      "Tính từng thành phần: $B_{\\text{tròn}} = \\dfrac{4\\pi\\cdot 10^{-7}\\times 10}{2\\times 0{,}05} = 4\\pi\\cdot 10^{-5}\\text{ T}$; $B_{\\text{thẳng}} = \\dfrac{4\\pi\\cdot 10^{-7}\\times 10}{2\\pi\\times 0{,}05} = 4\\cdot 10^{-5}\\text{ T}$.",
      "Vì cùng chiều nên $B = B_{\\text{tròn}} + B_{\\text{thẳng}} = (4\\pi + 4)\\cdot 10^{-5}\\text{ T}$."
    ],
    optionNotes: [
      "Chính xác: hai từ trường tại tâm vòng tròn cùng chiều nên cộng lại ra $(4\\pi + 4)\\cdot 10^{-5}\\text{ T}$.",
      "Sai: chỉ trừ đi nếu dây bị xoắn đảo chiều dòng điện trong vòng tròn ngược với chiều đi tiếp của dây thẳng.",
      "Sai: chỉ tính riêng phần vòng tròn, bỏ quên phần dây dẫn thẳng dài vô hạn.",
      "Sai: chỉ tính riêng phần dây dẫn thẳng dài vô hạn, bỏ quên phần vòng tròn."
    ]
  },
  {
    id: "de01-15",
    exam: "de01",
    examTitle: "Mã đề 01",
    number: 15,
    topic: "Lực Lorentz",
    difficulty: "hard",
    context: "",
    question: "Một hạt alpha (có điện tích $q = +2e$, khối lượng $m = 6{,}64 \\cdot 10^{-27}\\text{ kg}$) chuyển động không lệch hướng qua một khe gồm điện trường đều $E = 4{,}0 \\cdot 10^4\\text{ V/m}$ và từ trường đều $B = 0{,}020\\text{ T}$ đặt vuông góc với nhau. Ngay sau khi ra khỏi khe, hạt alpha bay vào vùng không gian rộng lớn chỉ có từ trường $B$ nói trên. Bán kính quỹ đạo tròn của hạt alpha trong vùng từ trường này là",
    options: [
      "$2{,}075\\text{ m}$",
      "$1{,}038\\text{ m}$",
      "$4{,}150\\text{ m}$",
      "$0{,}519\\text{ m}$"
    ],
    answer: 0,
    formula: "$v = \\dfrac{E}{B}$, $R = \\dfrac{mv}{|q|B} = \\dfrac{mE}{|q|B^2}$",
    explanation: [
      "Trong bộ lọc vận tốc (khe có $\\vec{E} \\perp \\vec{B}$), hạt chuyển động thẳng không lệch hướng khi lực điện cân bằng với lực từ Lorentz: $qE = qvB \\implies v = \\dfrac{E}{B} = \\dfrac{4{,}0\\cdot 10^4}{0{,}020} = 2{,}0\\cdot 10^6\\text{ m/s}$.",
      "Khi vào vùng chỉ có từ trường đều $\\vec{B}$ vuông góc $\\vec{v}$, lực Lorentz đóng vai trò lực hướng tâm: $|q|vB = \\dfrac{mv^2}{R} \\implies R = \\dfrac{mv}{|q|B}$.",
      "Với $q = 2e = 2 \\times 1{,}6\\cdot 10^{-19} = 3{,}2\\cdot 10^{-19}\\text{ C}$: $R = \\dfrac{6{,}64\\cdot 10^{-27} \\times 2{,}0\\cdot 10^6}{3{,}2\\cdot 10^{-19} \\times 0{,}020} = \\dfrac{1{,}328\\cdot 10^{-20}}{6{,}4\\cdot 10^{-21}} = 2{,}075\\text{ m}$."
    ],
    optionNotes: [
      "Chính xác: $v = 2{,}0\\cdot 10^6\\text{ m/s} \\implies R = 2{,}075\\text{ m}$.",
      "Sai: nhỏ hơn một nửa kết quả đúng (nhầm chia thêm cho 2).",
      "Sai: $4{,}150\\text{ m}$ là kết quả khi quên hệ số $2$ trong điện tích hạt alpha $q = +2e$ (lấy nhầm $q = e$).",
      "Sai: nhỏ hơn 4 lần kết quả đúng."
    ]
  },

  // ===================== MÃ ĐỀ 02 =====================
  {
    id: "de02-01",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 1,
    topic: "Định lý Gauss",
    difficulty: "basic",
    context: "",
    question: "Phát biểu nào sau đây mô tả đúng nhất nội dung của định lý Ostrogradski–Gauss đối với điện trường trong chân không?",
    options: [
      "Thông lượng điện trường qua một mặt kín bất kỳ luôn luôn bằng không.",
      "Thông lượng điện trường qua một mặt kín bất kỳ tỉ lệ nghịch với tổng đại số các điện tích nằm trong mặt kín đó.",
      "Thông lượng điện trường qua một mặt kín bất kỳ bằng tổng đại số các điện tích nằm trong mặt kín đó chia cho hằng số điện môi chân không.",
      "Cường độ điện trường tại mọi điểm trên một mặt kín tỉ lệ thuận với tổng các điện tích nằm bên trong mặt kín đó."
    ],
    answer: 2,
    formula: "$\\Phi_E = \\displaystyle\\oint_{(S)} \\vec{E}\\cdot d\\vec{S} = \\dfrac{\\sum q_{\\text{in}}}{\\varepsilon_0}$",
    explanation: [
      "Trong chân không ($\\varepsilon = 1$), định lý Ostrogradski–Gauss đối với cường độ điện trường $\\vec{E}$ được viết: $\\Phi_E = \\displaystyle\\oint_{(S)} \\vec{E}\\cdot d\\vec{S} = \\dfrac{1}{\\varepsilon_0}\\sum q_{\\text{in}}$.",
      "Phát biểu bằng lời: Thông lượng điện trường gửi qua một mặt kín bất kỳ bằng tổng đại số các điện tích nằm bên trong mặt kín đó chia cho hằng số điện môi chân không $\\varepsilon_0$."
    ],
    optionNotes: [
      "Sai: thông lượng luôn bằng không là định lý O-G đối với **từ trường** ($\\oint \\vec{B}\\cdot d\\vec{S} = 0$), không phải điện trường.",
      "Sai: thông lượng tỉ lệ **thuận** (không phải tỉ lệ nghịch) với tổng điện tích bên trong mặt kín.",
      "Chính xác: $\\Phi_E = \\dfrac{\\sum q_{\\text{in}}}{\\varepsilon_0}$.",
      "Sai: cường độ điện trường $\\vec{E}$ tại một điểm trên mặt kín còn phụ thuộc cả các điện tích nằm **bên ngoài** mặt kín; chỉ có **thông lượng** qua toàn mặt kín mới phụ thuộc riêng vào $\\sum q_{\\text{in}}$."
    ]
  },
  {
    id: "de02-02",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 2,
    topic: "Năng lượng điện trường",
    difficulty: "basic",
    context: "",
    question: "Gọi $E$ là độ lớn cường độ điện trường, $\\varepsilon_0$ là hằng số điện môi chân không, $\\varepsilon$ là hằng số điện môi của môi trường. Công thức nào sau đây xác định đúng mật độ năng lượng điện trường tại một điểm trong không gian?",
    options: [
      "$w = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2$",
      "$w = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E$",
      "$w = \\dfrac{1}{2}\\dfrac{\\varepsilon E^2}{\\varepsilon_0}$",
      "$w = \\dfrac{1}{2}\\dfrac{E^2}{\\varepsilon_0\\varepsilon}$"
    ],
    answer: 0,
    formula: "$w_e = \\dfrac{1}{2}\\vec{E}\\cdot\\vec{D} = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon}$",
    explanation: [
      "Từ năng lượng tụ điện phẳng $W = \\dfrac{1}{2}CU^2 = \\dfrac{1}{2}\\left(\\dfrac{\\varepsilon_0\\varepsilon S}{d}\\right)(Ed)^2 = \\left(\\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2\\right)(Sd)$.",
      "Chia cho thể tích $V = Sd$ ta được mật độ năng lượng điện trường: $w = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2$ (đơn vị $\\text{J/m}^3$)."
    ],
    optionNotes: [
      "Chính xác: $w = \\dfrac{1}{2}\\varepsilon_0\\varepsilon E^2$.",
      "Sai: thiếu bình phương ở $E$ (sai thứ nguyên).",
      "Sai: $\\varepsilon_0$ phải nằm ở tử số nhân cùng $\\varepsilon E^2$.",
      "Sai: nhầm với biểu thức theo vectơ điện cảm $D$: $w = \\dfrac{D^2}{2\\varepsilon_0\\varepsilon}$."
    ]
  },
  {
    id: "de02-03",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 3,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "Hai điện tích điểm $q_1 = 3{,}0 \\cdot 10^{-9}\\text{ C}$ và $q_2 = -3{,}0 \\cdot 10^{-9}\\text{ C}$ được giữ cố định tại hai điểm $A$ và $B$ trong chân không cách nhau $10\\text{ cm}$. Gọi $M$ là trung điểm của đoạn thẳng $AB$.",
    question: "Độ lớn cường độ điện trường tổng hợp do hai điện tích gây ra tại điểm $M$ bằng",
    options: [
      "$0\\text{ V/m}$",
      "$10\\,800\\text{ V/m}$",
      "$21\\,600\\text{ V/m}$",
      "$5\\,400\\text{ V/m}$"
    ],
    answer: 2,
    formula: "$E_M = E_1 + E_2 = 2\\,k\\dfrac{|q_1|}{r^2}$",
    explanation: [
      "Khoảng cách $r = AM = BM = 5\\text{ cm} = 0{,}05\\text{ m}$.",
      "Vì $q_1 > 0$ và $q_2 < 0$, tại trung điểm $M$ cả $\\vec{E}_1$ (hướng ra xa $A$) và $\\vec{E}_2$ (hướng về phía $B$) đều hướng từ $A$ đến $B$ ($\\vec{E}_1 \\uparrow\\uparrow \\vec{E}_2$).",
      "Độ lớn mỗi thành phần: $E_1 = E_2 = 9\\cdot 10^9 \\cdot \\dfrac{3{,}0\\cdot 10^{-9}}{0{,}05^2} = \\dfrac{27}{0{,}0025} = 10\\,800\\text{ V/m}$.",
      "Cường độ điện trường tổng hợp: $E_M = E_1 + E_2 = 2 \\times 10\\,800 = 21\\,600\\text{ V/m}$."
    ],
    optionNotes: [
      "Sai: chỉ bằng $0$ nếu $q_1, q_2$ cùng dấu; ở đây chúng trái dấu nên hai véctơ $\\vec{E}_1, \\vec{E}_2$ cùng chiều.",
      "Sai: $10\\,800\\text{ V/m}$ mới là cường độ điện trường do một điện tích gây ra, quên cộng cả hai.",
      "Chính xác: $E_M = 21\\,600\\text{ V/m}$ (hướng từ $A$ sang $B$).",
      "Sai: nhỏ hơn 4 lần kết quả đúng (do lấy nhầm $r = AB = 0{,}10\\text{ m}$)."
    ]
  },
  {
    id: "de02-04",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 4,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "Hai điện tích điểm $q_1 = 3{,}0 \\cdot 10^{-9}\\text{ C}$ và $q_2 = -3{,}0 \\cdot 10^{-9}\\text{ C}$ được giữ cố định tại hai điểm $A$ và $B$ trong chân không cách nhau $10\\text{ cm}$. Gọi $M$ là trung điểm của đoạn thẳng $AB$.",
    question: "Nếu đặt thêm một điện tích điểm $q_3 = -1{,}5 \\cdot 10^{-9}\\text{ C}$ tại điểm $M$ thì lực điện trường tổng hợp tác dụng lên $q_3$ có độ lớn bằng bao nhiêu và hướng về phía điểm nào?",
    options: [
      "$3{,}24 \\cdot 10^{-5}\\text{ N}$, hướng về phía $A$.",
      "$3{,}24 \\cdot 10^{-5}\\text{ N}$, hướng về phía $B$.",
      "$1{,}62 \\cdot 10^{-5}\\text{ N}$, hướng về phía $A$.",
      "$1{,}62 \\cdot 10^{-5}\\text{ N}$, hướng về phía $B$."
    ],
    answer: 0,
    formula: "$\\vec{F}_3 = q_3\\vec{E}_M$",
    explanation: [
      "Từ Câu 3, tại $M$ có $E_M = 21\\,600\\text{ V/m}$ và $\\vec{E}_M$ hướng từ $A$ đến $B$.",
      "Độ lớn lực tác dụng lên $q_3$: $F_3 = |q_3| E_M = 1{,}5\\cdot 10^{-9} \\times 21\\,600 = 3{,}24\\cdot 10^{-5}\\text{ N}$.",
      "Vì $q_3 = -1{,}5\\cdot 10^{-9}\\text{ C} < 0$, véctơ lực $\\vec{F}_3$ **ngược chiều** với $\\vec{E}_M$, tức hướng từ $B$ về $A$ (hướng về phía điểm $A$, cũng phù hợp với việc $q_1 > 0$ hút $q_3$ và $q_2 < 0$ đẩy $q_3$)."
    ],
    optionNotes: [
      "Chính xác: $F_3 = 3{,}24\\cdot 10^{-5}\\text{ N}$, và vì $q_3 < 0$ nên $\\vec{F}_3$ ngược chiều $\\vec{E}_M$, hướng về phía $A$.",
      "Sai về chiều: quên dấu âm của $q_3 = -1{,}5\\cdot 10^{-9}\\text{ C}$!",
      "Sai về độ lớn: $1{,}62\\cdot 10^{-5}\\text{ N}$ thiếu hệ số 2 (dùng nhầm $E_1$ thay vì $E_M$).",
      "Sai cả độ lớn lẫn chiều."
    ]
  },
  {
    id: "de02-05",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 5,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "medium",
    context: "",
    question: "Một quả cầu bằng kim loại cô lập có bán kính $R = 20\\text{ cm}$ được đặt trong chân không. Người ta tích điện cho quả cầu cho đến khi điện thế trên bề mặt quả cầu đạt giá trị $V = 1\\,800\\text{ V}$. Mật độ điện mặt $\\sigma$ phân bố trên quả cầu này bằng",
    options: [
      "$\\dfrac{2{,}5 \\cdot 10^{-7}}{\\pi}\\text{ C/m}^2$",
      "$\\dfrac{1{,}0 \\cdot 10^{-7}}{\\pi}\\text{ C/m}^2$",
      "$\\dfrac{2{,}5 \\cdot 10^{-6}}{\\pi}\\text{ C/m}^2$",
      "$\\dfrac{1{,}0 \\cdot 10^{-6}}{\\pi}\\text{ C/m}^2$"
    ],
    answer: 0,
    formula: "$Q = \\dfrac{VR}{k}$, $\\sigma = \\dfrac{Q}{4\\pi R^2} = \\dfrac{V}{4\\pi k R}$",
    explanation: [
      "Đổi $R = 20\\text{ cm} = 0{,}20\\text{ m}$. Điện tích toàn phần trên quả cầu kim loại: $Q = \\dfrac{VR}{k} = \\dfrac{1800 \\times 0{,}20}{9\\cdot 10^9} = 4{,}0\\cdot 10^{-8}\\text{ C}$.",
      "Mật độ điện mặt trên quả cầu: $\\sigma = \\dfrac{Q}{4\\pi R^2} = \\dfrac{4{,}0\\cdot 10^{-8}}{4\\pi (0{,}20)^2} = \\dfrac{10^{-8}}{0{,}04\\pi} = \\dfrac{2{,}5\\cdot 10^{-7}}{\\pi}\\text{ C/m}^2$."
    ],
    optionNotes: [
      "Chính xác: $\\sigma = \\dfrac{10^{-6}}{4\\pi} = \\dfrac{2{,}5\\cdot 10^{-7}}{\\pi}\\text{ C/m}^2$.",
      "Sai: sai hệ số khi chia $1 / 0{,}04 = 25$.",
      "Sai: lệch bậc lũy thừa $10$ khi đổi $R = 20\\text{ cm}$ sang mét.",
      "Sai: quên chia cho $4$ trong diện tích mặt cầu $4\\pi R^2$."
    ]
  },
  {
    id: "de02-06",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 6,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "basic",
    context: "",
    question: "Khoảng không gian giữa hai bản của một tụ điện phẳng trong chân không có cường độ điện trường đều $E = 5\\,000\\text{ V/m}$. Biết khoảng cách giữa hai bản tụ là $d = 4{,}0\\text{ mm}$. Hiệu điện thế giữa hai bản tụ điện có giá trị bằng",
    options: [
      "$20{,}0\\text{ V}$",
      "$1\\,250\\text{ V}$",
      "$12{,}5\\text{ V}$",
      "$200\\text{ V}$"
    ],
    answer: 0,
    formula: "$U = E d$",
    explanation: [
      "Vì điện trường giữa hai bản tụ phẳng là đều và vuông góc với hai bản, hiệu điện thế giữa hai bản là $U = E d$.",
      "Đổi $d = 4{,}0\\text{ mm} = 4{,}0\\cdot 10^{-3}\\text{ m}$.",
      "Thay số: $U = 5\\,000 \\times 4{,}0\\cdot 10^{-3} = 20{,}0\\text{ V}$."
    ],
    optionNotes: [
      "Chính xác: $U = 5000 \\times 4\\cdot 10^{-3} = 20{,}0\\text{ V}$.",
      "Sai: lấy $E / d$ ($5000 / 4$) thay vì nhân $E \\cdot d$.",
      "Sai: nhầm phép chia và đơn vị.",
      "Sai: nhầm đổi $4\\text{ mm}$ thành $0{,}04\\text{ m}$ thay vì $0{,}004\\text{ m}$."
    ]
  },
  {
    id: "de02-07",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 7,
    topic: "Điện trường tĩnh",
    difficulty: "medium",
    context: "",
    question: "Ba điện tích điểm $q_1 = 8{,}0\\ \\mu\\text{C}$, $q_2 = -4{,}0\\ \\mu\\text{C}$ và $q_3 = 2{,}0\\ \\mu\\text{C}$ được đặt dọc theo trục $Ox$ trong chân không lần lượt tại các vị trí $x_1 = 0\\text{ m}$, $x_2 = 0{,}30\\text{ m}$ và $x_3 = 0{,}40\\text{ m}$. Độ lớn lực điện trường tổng hợp tác dụng lên điện tích $q_3$ bằng",
    options: [
      "$6{,}30\\text{ N}$",
      "$8{,}10\\text{ N}$",
      "$7{,}20\\text{ N}$",
      "$0{,}90\\text{ N}$"
    ],
    answer: 0,
    formula: "$\\vec{F}_3 = \\vec{F}_{13} + \\vec{F}_{23}$, $F_{ij} = k\\dfrac{|q_i q_j|}{|x_i - x_j|^2}$",
    explanation: [
      "Lực do $q_1 > 0$ tác dụng lên $q_3 > 0$ là **lực đẩy** hướng theo chiều dương $+Ox$, khoảng cách $r_{13} = 0{,}40\\text{ m}$: $F_{13} = 9\\cdot 10^9 \\cdot \\dfrac{8{,}0\\cdot 10^{-6} \\times 2{,}0\\cdot 10^{-6}}{(0{,}40)^2} = \\dfrac{0{,}144}{0{,}16} = 0{,}90\\text{ N}$.",
      "Lực do $q_2 < 0$ tác dụng lên $q_3 > 0$ là **lực hút** hướng về phía $x_2$ (chiều âm $-Ox$), khoảng cách $r_{23} = 0{,}40 - 0{,}30 = 0{,}10\\text{ m}$: $F_{23} = 9\\cdot 10^9 \\cdot \\dfrac{4{,}0\\cdot 10^{-6} \\times 2{,}0\\cdot 10^{-6}}{(0{,}10)^2} = \\dfrac{0{,}072}{0{,}01} = 7{,}20\\text{ N}$.",
      "Vì $\\vec{F}_{13}$ và $\\vec{F}_{23}$ **ngược chiều nhau**, độ lớn hợp lực là: $F_3 = |F_{23} - F_{13}| = 7{,}20 - 0{,}90 = 6{,}30\\text{ N}$ (hướng theo chiều $-Ox$)."
    ],
    optionNotes: [
      "Chính xác: hai lực ngược chiều nên $F_3 = 7{,}20 - 0{,}90 = 6{,}30\\text{ N}$.",
      "Sai: $8{,}10\\text{ N} = 7{,}20 + 0{,}90$ là lỗi cộng hai độ lớn mà quên xét chiều ngược nhau của lực hút và lực đẩy!",
      "Sai: $7{,}20\\text{ N}$ chỉ là riêng lực $F_{23}$ do $q_2$ tác dụng.",
      "Sai: $0{,}90\\text{ N}$ chỉ là riêng lực $F_{13}$ do $q_1$ tác dụng."
    ]
  },
  {
    id: "de02-08",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 8,
    topic: "Định lý Gauss",
    difficulty: "hard",
    context: "",
    question: "Một hình trụ thẳng dài vô hạn có bán kính $R = 0{,}050\\text{ m}$ được làm bằng vật liệu cách điện. Bên trong hình trụ có phân bố điện tích với mật độ điện khối phụ thuộc vào khoảng cách $r$ tính từ trục hình trụ theo quy luật $\\rho = b \\cdot r^2$ (với hằng số $b = 35{,}4 \\cdot 10^{-4}\\text{ C/m}^5$). Cường độ điện trường tại các điểm nằm ngay trên bề mặt hình trụ có độ lớn bằng",
    options: [
      "$12\\,500\\text{ V/m}$",
      "$25\\,000\\text{ V/m}$",
      "$6\\,250\\text{ V/m}$",
      "$50\\,000\\text{ V/m}$"
    ],
    answer: 0,
    formula: "$E \\cdot 2\\pi R L = \\dfrac{Q_{\\text{in}}}{\\varepsilon_0}$, với $Q_{\\text{in}} = \\displaystyle\\int_0^R \\rho(r)\\,(2\\pi r L\\,dr)$",
    explanation: [
      "Chọn mặt Gauss là mặt trụ đồng trục bán kính $R$, chiều dài $L$. Do đối xứng trụ, $\\vec{E}$ hướng vuông góc với trục và chỉ gửi thông lượng qua mặt xung quanh: $\\Phi_E = E \\cdot 2\\pi R L$.",
      "Tính điện tích chứa bên trong đoạn trụ dài $L$ (chia thành các vỏ trụ mỏng thể tích $dV = 2\\pi r L\\,dr$): $Q_{\\text{in}} = \\displaystyle\\int_0^R (b r^2)\\,2\\pi r L\\,dr = 2\\pi b L \\int_0^R r^3\\,dr = \\dfrac{\\pi b L R^4}{2}$.",
      "Áp dụng định lý O-G: $E \\cdot 2\\pi R L = \\dfrac{\\pi b L R^4}{2\\varepsilon_0} \\implies E = \\dfrac{b R^3}{4\\varepsilon_0}$.",
      "Thay số: $E = \\dfrac{35{,}4\\cdot 10^{-4} \\times (0{,}050)^3}{4 \\times 8{,}85\\cdot 10^{-12}} = \\dfrac{35{,}4\\cdot 10^{-4}}{35{,}4\\cdot 10^{-12}} \\times 1{,}25\\cdot 10^{-4} = 10^8 \\times 1{,}25\\cdot 10^{-4} = 12\\,500\\text{ V/m}$."
    ],
    optionNotes: [
      "Chính xác: tích phân $\\int_0^R r^3\\,dr = R^4/4$ cho $E = \\dfrac{bR^3}{4\\varepsilon_0} = 12\\,500\\text{ V/m}$.",
      "Sai: thừa hệ số 2 (nhầm mẫu $2\\varepsilon_0$ thay vì $4\\varepsilon_0$).",
      "Sai: thiếu hệ số 2 so với kết quả đúng.",
      "Sai: quên chia cho 4 từ tích phân $r^4/4$."
    ]
  },
  {
    id: "de02-09",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 9,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Phát biểu nào sau đây thể hiện đúng định nghĩa về từ trường trong vật lý đại cương?",
    options: [
      "Từ trường là một dạng vật chất tồn tại xung quanh dòng điện hay nam châm, gây ra lực từ tác dụng lên dòng điện hay nam châm khác đặt trong nó.",
      "Từ trường là trường lực chỉ tác dụng lên các điện tích đứng yên đặt trong không gian xung quanh một nam châm vĩnh cửu.",
      "Từ trường là một môi trường đàn hồi truyền sóng điện từ phát ra từ các hạt mang điện tích.",
      "Từ trường là không gian bao quanh các vật dẫn điện, trong đó véctơ cường độ điện trường luôn luôn biến thiên."
    ],
    answer: 0,
    formula: "$\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$, $d\\vec{F} = I\\,d\\vec{l} \\times \\vec{B}$",
    explanation: [
      "Theo định nghĩa chuẩn trong giáo trình Vật lý đại cương II, **từ trường** là một dạng vật chất tồn tại trong không gian xung quanh các hạt mang điện chuyển động (dòng điện) hoặc nam châm, và biểu hiện cơ bản của nó là tác dụng lực từ lên dòng điện, nam châm hoặc hạt mang điện đang chuyển động đặt trong nó."
    ],
    optionNotes: [
      "Chính xác: đúng định nghĩa bản chất vật chất và biểu hiện lực từ của từ trường.",
      "Sai: từ trường **không** tác dụng lực lên điện tích đứng yên ($v = 0 \\implies F_L = 0$); lực tác dụng lên điện tích đứng yên là điện trường.",
      "Sai: sóng điện từ truyền được cả trong chân không, không cần môi trường đàn hồi vật chất.",
      "Sai: dòng điện không đổi sinh ra từ trường dừng, trong đó không nhất thiết có điện trường biến thiên."
    ]
  },
  {
    id: "de02-10",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 10,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Đại lượng từ thông gửi qua một diện tích $S$ mang ý nghĩa vật lý nào sau đây?",
    options: [
      "Biểu thị cho mức độ biến thiên nhanh hay chậm của từ trường tại một điểm trong không gian.",
      "Là đại lượng đo công của lực từ tác dụng lên một dòng điện chạy qua diện tích $S$.",
      "Cho biết số lượng đường sức từ xuyên qua diện tích $S$ đó nhiều hay ít.",
      "Biểu thị cho mật độ dòng điện chạy qua một mặt cắt ngang của vật dẫn."
    ],
    answer: 2,
    formula: "$\\Phi_m = \\displaystyle\\int_{(S)} \\vec{B}\\cdot d\\vec{S} = \\int_{(S)} B\\,dS\\cos\\alpha$",
    explanation: [
      "Theo quy ước vẽ đường sức từ (mật độ đường sức qua một đơn vị diện tích vuông góc với $\\vec{B}$ tỉ lệ với độ lớn $B$), tích phân $\\Phi_m = \\int_{(S)} B\\,dS\\cos\\alpha$ cho biết **số lượng đường sức từ xuyên qua diện tích $S$** nhiều hay ít."
    ],
    optionNotes: [
      "Sai: mức độ biến thiên nhanh hay chậm theo thời gian là đạo hàm $\\partial\\vec{B}/\\partial t$ (hoặc $d\\Phi_m/dt$).",
      "Sai: công của lực từ dịch chuyển mạch điện là $A = I\\,\\Delta\\Phi_m$, không phải bản thân $\\Phi_m$.",
      "Chính xác: từ thông đặc trưng trực tiếp cho số lượng đường sức từ xuyên qua mặt $S$.",
      "Sai: mật độ dòng điện là $\\vec{j}$ ($I = \\int \\vec{j}\\cdot d\\vec{S}$), không phải từ thông."
    ]
  },
  {
    id: "de02-11",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 11,
    topic: "Từ trường",
    difficulty: "medium",
    context: "Một đoạn dây dẫn thẳng có chiều dài $2a = 0{,}60\\text{ m}$ mang dòng điện không đổi cường độ $I = 20\\text{ A}$ được đặt trong chân không. Gọi $M$ là một điểm nằm trên đường trung trực của đoạn dây và cách đoạn dây một khoảng $d = 0{,}40\\text{ m}$.",
    question: "Độ lớn cảm ứng từ $\\vec{B}$ do đoạn dây dẫn này gây ra tại điểm $M$ bằng",
    options: [
      "$6{,}0\\ \\mu\\text{T}$",
      "$10{,}0\\ \\mu\\text{T}$",
      "$8{,}0\\ \\mu\\text{T}$",
      "$12{,}0\\ \\mu\\text{T}$"
    ],
    answer: 0,
    formula: "$B = \\dfrac{\\mu_0 I}{4\\pi d}(2\\sin\\alpha) = \\dfrac{\\mu_0 I}{2\\pi d}\\dfrac{a}{\\sqrt{a^2 + d^2}}$",
    explanation: [
      "Nửa chiều dài đoạn dây: $a = 0{,}30\\text{ m}$; khoảng cách $d = 0{,}40\\text{ m}$.",
      "Khoảng cách từ $M$ đến hai đầu dây: $\\sqrt{a^2 + d^2} = \\sqrt{0{,}30^2 + 0{,}40^2} = 0{,}50\\text{ m}$ (tam giác vuông 3–4–5) $\\implies \\sin\\alpha_1 = \\sin\\alpha_2 = \\dfrac{a}{\\sqrt{a^2+d^2}} = \\dfrac{0{,}30}{0{,}50} = 0{,}6$.",
      "Thay vào công thức: $B = \\dfrac{4\\pi\\cdot 10^{-7} \\times 20}{4\\pi \\times 0{,}40}(0{,}6 + 0{,}6) = 5\\cdot 10^{-6} \\times 1{,}2 = 6{,}0\\cdot 10^{-6}\\text{ T} = 6{,}0\\ \\mu\\text{T}$."
    ],
    optionNotes: [
      "Chính xác: $B = 6{,}0\\ \\mu\\text{T}$.",
      "Sai: $10{,}0\\ \\mu\\text{T}$ là kết quả khi dùng nhầm công thức dây dẫn **dài vô hạn** $B = \\dfrac{\\mu_0 I}{2\\pi d}$.",
      "Sai: ra $8{,}0\\ \\mu\\text{T}$ nếu dùng nhầm $\\cos\\alpha = 0{,}4/0{,}5 = 0{,}8$ thay vì $\\sin\\alpha = 0{,}3/0{,}5 = 0{,}6$!",
      "Sai: thừa hệ số 2 so với kết quả đúng."
    ]
  },
  {
    id: "de02-12",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 12,
    topic: "Lực Lorentz",
    difficulty: "medium",
    context: "Một đoạn dây dẫn thẳng có chiều dài $2a = 0{,}60\\text{ m}$ mang dòng điện không đổi cường độ $I = 20\\text{ A}$ được đặt trong chân không. Gọi $M$ là một điểm nằm trên đường trung trực của đoạn dây và cách đoạn dây một khoảng $d = 0{,}40\\text{ m}$.",
    question: "Một electron bay qua điểm $M$ với vận tốc có độ lớn $v = 5{,}0 \\cdot 10^6\\text{ m/s}$, hướng chuyển động song song với đoạn dây và cùng chiều với dòng điện $I$. Lực Lorentz do từ trường tác dụng lên electron ngay tại thời điểm đó có độ lớn bằng",
    options: [
      "$4{,}8 \\cdot 10^{-18}\\text{ N}$",
      "$8{,}0 \\cdot 10^{-18}\\text{ N}$",
      "$9{,}6 \\cdot 10^{-18}\\text{ N}$",
      "$2{,}4 \\cdot 10^{-18}\\text{ N}$"
    ],
    answer: 0,
    formula: "$F_L = |e| v B \\sin 90^\\circ = e v B$",
    explanation: [
      "Tại $M$, véctơ cảm ứng từ $\\vec{B}$ vuông góc với mặt phẳng chứa dây dẫn và điểm $M$.",
      "Electron chuyển động song song với dây dẫn nên $\\vec{v} \\perp \\vec{B}$ (góc hợp bởi $\\vec{v}$ và $\\vec{B}$ là $90^\\circ$).",
      "Lấy $B = 6{,}0\\cdot 10^{-6}\\text{ T}$ từ Câu 11: $F_L = 1{,}6\\cdot 10^{-19} \\times 5{,}0\\cdot 10^6 \\times 6{,}0\\cdot 10^{-6} = 4{,}8\\cdot 10^{-18}\\text{ N}$."
    ],
    optionNotes: [
      "Chính xác: $F_L = 4{,}8\\cdot 10^{-18}\\text{ N}$.",
      "Sai: ra $8{,}0\\cdot 10^{-18}\\text{ N}$ nếu lấy nhầm $B = 10\\ \\mu\\text{T}$ (dây dài vô hạn) từ Câu 11.",
      "Sai: lớn gấp đôi kết quả đúng.",
      "Sai: nhỏ hơn một nửa kết quả đúng."
    ]
  },
  {
    id: "de02-13",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 13,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Một đoạn dây dẫn thẳng dài $L = 1{,}5\\text{ m}$ mang dòng điện có cường độ $I = 4{,}0\\text{ A}$ được đặt trong một từ trường đều có độ lớn cảm ứng từ $B = 0{,}20\\text{ T}$. Biết góc hợp bởi hướng của dòng điện và đường sức từ trường là $\\alpha = 30^\\circ$. Lực từ tác dụng lên đoạn dây dẫn này có độ lớn bằng",
    options: [
      "$0{,}60\\text{ N}$",
      "$1{,}20\\text{ N}$",
      "$1{,}04\\text{ N}$",
      "$0\\text{ N}$"
    ],
    answer: 0,
    formula: "$F = I L B \\sin\\alpha$",
    explanation: [
      "Áp dụng định luật Ampère cho đoạn dây dẫn thẳng đặt trong từ trường đều: $F = I L B \\sin\\alpha$.",
      "Thay số: $F = 4{,}0 \\times 1{,}5 \\times 0{,}20 \\times \\sin 30^\\circ = 1{,}20 \\times 0{,}5 = 0{,}60\\text{ N}$."
    ],
    optionNotes: [
      "Chính xác: $F = 4{,}0 \\times 1{,}5 \\times 0{,}20 \\times 0{,}5 = 0{,}60\\text{ N}$.",
      "Sai: quên nhân với $\\sin 30^\\circ = 0{,}5$.",
      "Sai: dùng nhầm $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2} \\approx 0{,}866$ ($1{,}20 \\times 0{,}866 \\approx 1{,}04\\text{ N}$).",
      "Sai: lực từ chỉ bằng $0$ khi dây đặt song song với đường sức từ ($\\alpha = 0^\\circ$ hoặc $180^\\circ$)."
    ]
  },
  {
    id: "de02-14",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 14,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Một ống dây điện thẳng dài (solenoid) gồm $N = 1000$ vòng dây quấn sát nhau trên một lõi không khí có chiều dài $L = 0{,}50\\text{ m}$. Cho dòng điện không đổi $I = 3{,}0\\text{ A}$ chạy qua ống dây. Cảm ứng từ bên trong lòng ống dây (khu vực xa hai đầu ống) có độ lớn bằng",
    options: [
      "$2{,}4\\pi\\text{ mT}$",
      "$1{,}2\\pi\\text{ mT}$",
      "$4{,}8\\pi\\text{ mT}$",
      "$6{,}0\\pi\\text{ mT}$"
    ],
    answer: 0,
    formula: "$B = \\mu_0 \\dfrac{N}{L} I$",
    explanation: [
      "Mật độ vòng dây của ống solenoid: $n = \\dfrac{N}{L} = \\dfrac{1000}{0{,}50} = 2000\\text{ vòng/m}$.",
      "Cảm ứng từ trong lòng ống dây (lõi không khí $\\mu \\approx 1$): $B = 4\\pi\\cdot 10^{-7} \\times 2000 \\times 3{,}0 = 2{,}4\\pi\\cdot 10^{-3}\\text{ T} = 2{,}4\\pi\\text{ mT}$."
    ],
    optionNotes: [
      "Chính xác: $B = 2{,}4\\pi\\text{ mT}$.",
      "Sai: thiếu hệ số 2 (nhầm sang công thức tại đầu ống dây $B_{\\text{đầu}} = \\frac{1}{2}\\mu_0 n I$).",
      "Sai: thừa hệ số 2 so với kết quả đúng.",
      "Sai: nhầm phép nhân các tham số $N, L, I$."
    ]
  },
  {
    id: "de02-15",
    exam: "de02",
    examTitle: "Mã đề 02",
    number: 15,
    topic: "Hiệu ứng Hall",
    difficulty: "hard",
    context: "",
    question: "Một dải ruy băng bằng đồng có độ dày $d = 1{,}0\\text{ mm}$ mang dòng điện không đổi $I = 10\\text{ A}$. Dải được đặt trong một từ trường đều có cảm ứng từ $B = 1{,}5\\text{ T}$ hướng vuông góc với mặt phẳng dải ruy băng. Biết mật độ hạt mang điện tự do (electron) của đồng là $n = 8{,}0 \\cdot 10^{28}\\text{ hạt/m}^3$. Độ lớn hiệu điện thế Hall $U_H$ xuất hiện giữa hai mép của dải ruy băng bằng",
    options: [
      "$1{,}17\\ \\mu\\text{V}$",
      "$2{,}34\\ \\mu\\text{V}$",
      "$0{,}59\\ \\mu\\text{V}$",
      "$4{,}68\\ \\mu\\text{V}$"
    ],
    answer: 0,
    formula: "$U_H = \\dfrac{I B}{n |e| d}$",
    explanation: [
      "Khi dòng điện $I$ chạy qua bản dẫn có bề rộng $b$, độ dày $d$ (theo phương song song $\\vec{B}$), vận tốc trôi của electron là $v_d = \\dfrac{I}{n e S} = \\dfrac{I}{n e (b d)}$.",
      "Ở trạng thái cân bằng Hall, lực điện trường ngang cân bằng với lực từ Lorentz: $e E_H = e v_d B \\implies \\dfrac{U_H}{b} = v_d B \\implies U_H = b v_d B = \\dfrac{I B}{n e d}$. (Lưu ý: $U_H$ chỉ phụ thuộc độ dày $d$ song song với $\\vec{B}$, không phụ thuộc bề rộng $b$!)",
      "Đổi $d = 1{,}0\\text{ mm} = 1{,}0\\cdot 10^{-3}\\text{ m}$. Thay số: $U_H = \\dfrac{10 \\times 1{,}5}{8{,}0\\cdot 10^{28} \\times 1{,}6\\cdot 10^{-19} \\times 1{,}0\\cdot 10^{-3}} = \\dfrac{15}{1{,}28\\cdot 10^7} \\approx 1{,}172\\cdot 10^{-6}\\text{ V} \\approx 1{,}17\\ \\mu\\text{V}$."
    ],
    optionNotes: [
      "Chính xác: $U_H = \\dfrac{IB}{ned} \\approx 1{,}17\\ \\mu\\text{V}$.",
      "Sai: lớn gấp đôi kết quả đúng.",
      "Sai: nhỏ hơn một nửa kết quả đúng.",
      "Sai: lớn gấp 4 lần kết quả đúng."
    ]
  },

  // ===================== ĐỀ THI HK 2023.2 — MÃ ĐỀ 11202 (16 CÂU) =====================
  {
    id: "hk232-01",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 1,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Tương tác nào sau đây **không** phải là tương tác từ?",
    options: [
      "Tương tác giữa hai nam châm.",
      "Tương tác giữa hai dòng điện.",
      "Tương tác giữa dòng điện và nam châm.",
      "Tương tác giữa hai điện tích đứng yên."
    ],
    answer: 3,
    formula: "$\\vec{F}_{\\text{Coulomb}} = k\\dfrac{q_1 q_2}{\\varepsilon r^2}\\vec{u}_r$ (tương tác tĩnh điện, không phải tương tác từ)",
    explanation: [
      "Tương tác từ là tương tác giữa các nam châm, giữa các dòng điện (hạt mang điện chuyển động) hoặc giữa dòng điện và nam châm.",
      "Hai điện tích **đứng yên** chỉ tương tác với nhau qua lực **tĩnh điện Coulomb**, không sinh ra từ trường và không có tương tác từ."
    ],
    optionNotes: [
      "Sai: tương tác giữa hai nam châm là tương tác từ.",
      "Sai: tương tác giữa hai dòng điện là tương tác từ (định luật Ampère).",
      "Sai: tương tác giữa dòng điện và nam châm là tương tác từ (thí nghiệm Oersted).",
      "Chính xác: hai điện tích đứng yên tương tác bằng lực tĩnh điện, không phải tương tác từ."
    ]
  },
  {
    id: "hk232-02",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 2,
    topic: "Từ trường",
    difficulty: "medium",
    context: "",
    question: "Điểm $M$ nằm trên trung trực của đoạn dây dẫn thẳng $AB$, cách $AB$ $5\\text{ cm}$ và nhìn $AB$ dưới góc $60^\\circ$. Dòng điện chạy qua $AB$ có cường độ $I = 6{,}28\\text{ A}$. Cường độ từ trường tại $M$ là",
    options: [
      "$10\\text{ A/m}$",
      "$5\\text{ A/m}$",
      "$20\\text{ A/m}$",
      "$15\\text{ A/m}$"
    ],
    answer: 0,
    formula: "$H = \\dfrac{I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2)$",
    explanation: [
      "Chú ý đề hỏi **cường độ từ trường $H$** (đơn vị $\\text{A/m}$), không phải cảm ứng từ $B$: $H = \\dfrac{B}{\\mu_0\\mu} = \\dfrac{I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2)$.",
      "Vì $M$ nằm trên đường trung trực và nhìn $AB$ dưới góc $60^\\circ$, hai góc hợp bởi đường vuông góc và hai đầu dây là $\\alpha_1 = \\alpha_2 = \\dfrac{60^\\circ}{2} = 30^\\circ$ ($\\sin 30^\\circ = 0{,}5$).",
      "Với $d = 5\\text{ cm} = 0{,}05\\text{ m}$ và $I = 6{,}28\\text{ A} = 2\\pi\\text{ A}$: $H = \\dfrac{2\\pi}{4\\pi \\times 0{,}05}(0{,}5 + 0{,}5) = \\dfrac{1}{0{,}10} = 10\\text{ A/m}$."
    ],
    optionNotes: [
      "Chính xác: $H = 10\\text{ A/m}$.",
      "Sai: thiếu hệ số 2 (chỉ cộng một nửa đoạn dây $\\sin 30^\\circ$).",
      "Sai: $20\\text{ A/m}$ là kết quả khi dùng nhầm công thức dây thẳng dài vô hạn $H = \\dfrac{I}{2\\pi d}$.",
      "Sai: lệch hệ số lượng giác."
    ]
  },
  {
    id: "hk232-03",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 3,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "basic",
    context: "",
    question: "Một tụ điện cầu, hai bản tụ là hai mặt cầu kim loại đồng tâm bán kính $R_1 = 5\\text{ cm}$ và $R_2 = 6\\text{ cm}$. Giữa hai bản tụ là không khí. Cho hằng số điện $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$ (lấy $\\pi = 3{,}14$). Điện dung của tụ điện là",
    options: [
      "$33{,}38\\text{ pF}$",
      "$13{,}35\\text{ pF}$",
      "$33{,}38\\text{ nF}$",
      "$8{,}34\\text{ pF}$"
    ],
    answer: 0,
    formula: "$C = \\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$",
    explanation: [
      "Đổi $R_1 = 0{,}05\\text{ m}$, $R_2 = 0{,}06\\text{ m}$; không khí nên $\\varepsilon = 1$.",
      "Áp dụng công thức điện dung tụ cầu: $C = \\dfrac{4 \\times 3{,}14 \\times 8{,}86\\cdot 10^{-12} \\times 0{,}05 \\times 0{,}06}{0{,}06 - 0{,}05} = 4 \\times 3{,}14 \\times 8{,}86\\cdot 10^{-12} \\times 0{,}30 \\approx 33{,}38\\cdot 10^{-12}\\text{ F} = 33{,}38\\text{ pF}$."
    ],
    optionNotes: [
      "Chính xác: $C \\approx 33{,}38\\text{ pF}$.",
      "Sai: sai hệ số tính toán.",
      "Sai bậc đơn vị: $\\text{nF} = 10^{-9}\\text{ F}$, còn kết quả là $10^{-12}\\text{ F} = \\text{pF}$!",
      "Sai: thiếu thừa số 4 (quên số 4 trong $4\\pi\\varepsilon_0$)."
    ]
  },
  {
    id: "hk232-04",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 4,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "",
    question: "Về mặt đẳng thế, phát biểu nào sau đây **không** đúng?",
    options: [
      "Công của lực tĩnh điện khi dịch chuyển một điện tích giữa hai mặt đẳng thế bằng không.",
      "Các mặt đẳng thế không cắt nhau.",
      "Véctơ cường độ điện trường tại một điểm trên mặt đẳng thế vuông góc với mặt đẳng thế tại điểm đó.",
      "Mặt đẳng thế là quỹ tích những điểm có cùng điện thế."
    ],
    answer: 0,
    formula: "$A_{MN} = q(V_M - V_N)$",
    explanation: [
      "Công của lực tĩnh điện chỉ bằng $0$ khi dịch chuyển điện tích **trên cùng một mặt đẳng thế** ($V_M = V_N$).",
      "Khi dịch chuyển điện tích **giữa hai mặt đẳng thế khác nhau** ($V_1 \\neq V_2$) thì công $A = q(V_1 - V_2) \\neq 0$! Do đó phát biểu A sai."
    ],
    optionNotes: [
      "Chính xác (là phát biểu SAI cần chọn): dịch chuyển giữa hai mặt đẳng thế khác nhau có $A = q(V_1 - V_2) \\neq 0$.",
      "Sai (đây là phát biểu đúng): tại mỗi điểm chỉ có một giá trị điện thế duy nhất nên các mặt đẳng thế không bao giờ cắt nhau.",
      "Sai (đây là phát biểu đúng): $\\vec{E} = -\\operatorname{grad} V$ luôn vuông góc với mặt đẳng thế.",
      "Sai (đây là phát biểu đúng): đúng định nghĩa mặt đẳng thế."
    ]
  },
  {
    id: "hk232-05",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 5,
    topic: "Từ trường",
    difficulty: "hard",
    context: "",
    question: "Một dây dẫn dài vô hạn được uốn thành một góc vuông, trên có dòng điện $I = 2\\text{ A}$ chạy qua. Điểm $M$ nằm trên phân giác của góc vuông và cách đỉnh góc vuông $10\\text{ cm}$. Cường độ từ trường tại $M$ là",
    options: [
      "$38{,}65\\text{ A/m}$",
      "$77{,}3\\text{ A/m}$",
      "$7{,}73\\text{ A/m}$",
      "$3{,}86\\text{ A/m}$"
    ],
    answer: 2,
    formula: "$H = 2 \\cdot \\dfrac{I}{4\\pi d}\\left(1 + \\dfrac{\\sqrt{2}}{2}\\right)$ với $d = OM\\sin 45^\\circ = \\dfrac{OM}{\\sqrt{2}}$",
    explanation: [
      "Dây dẫn gồm 2 nửa đường thẳng vuông góc tại đỉnh $O$. Khoảng cách từ điểm $M$ (nằm trên phân giác trong góc vuông, $OM = 0{,}10\\text{ m}$) đến mỗi nhánh dây là $d = OM\\sin 45^\\circ = \\dfrac{0{,}10}{\\sqrt{2}}\\text{ m}$.",
      "Theo quy tắc nắm tay phải, hai nhánh dây gây ra tại $M$ hai véctơ cường độ từ trường **cùng chiều** và bằng nhau về độ lớn. Với mỗi nửa dây, hai góc nhìn là $\\theta_1 = 0$ và $\\theta_2 = 135^\\circ$ ($\\cos 0 - \\cos 135^\\circ = 1 + \\dfrac{\\sqrt{2}}{2}$).",
      "Tổng cường độ từ trường tại $M$: $H = 2 \\cdot \\dfrac{I\\sqrt{2}}{4\\pi\\cdot OM}\\left(1 + \\dfrac{\\sqrt{2}}{2}\\right) = \\dfrac{2(\\sqrt{2} + 1)}{2\\pi \\times 0{,}10} = \\dfrac{2{,}414}{0{,}314} \\approx 7{,}69\\text{ A/m}$ (làm tròn trung gian theo đề thi cho đáp án gần nhất là $7{,}73\\text{ A/m}$)."
    ],
    optionNotes: [
      "Sai: lớn gấp 5 lần kết quả đúng.",
      "Sai: lớn gấp 10 lần (nhầm đổi $OM = 10\\text{ cm}$ thành $1\\text{ cm}$).",
      "Chính xác: $H \\approx 7{,}69\\text{ A/m}$, khớp với phương án $7{,}73\\text{ A/m}$.",
      "Sai: nhỏ hơn một nửa (quên cộng đóng góp của nhánh dây thứ hai)."
    ]
  },
  {
    id: "hk232-06",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 6,
    topic: "Cảm ứng điện từ",
    difficulty: "basic",
    context: "",
    question: "Độ lớn của suất điện động cảm ứng",
    options: [
      "không đổi khi tăng tốc độ biến thiên của từ thông.",
      "giảm khi tăng tốc độ biến thiên của từ thông.",
      "tăng khi giảm tốc độ biến thiên của từ thông.",
      "thay đổi khi tốc độ biến thiên của từ thông thay đổi."
    ],
    answer: 3,
    formula: "$|\\mathcal{E}_c| = \\left|\\dfrac{d\\Phi_m}{dt}\\right|$",
    explanation: [
      "Theo định luật Faraday về cảm ứng điện từ, độ lớn suất điện động cảm ứng tỉ lệ thuận với tốc độ biến thiên của từ thông gửi qua mạch: $|\\mathcal{E}_c| = \\left|\\dfrac{d\\Phi_m}{dt}\\right|$.",
      "Do đó khi tốc độ biến thiên của từ thông thay đổi thì độ lớn suất điện động cảm ứng cũng thay đổi theo."
    ],
    optionNotes: [
      "Sai: tăng tốc độ biến thiên từ thông thì $|\\mathcal{E}_c|$ tăng lên, không phải không đổi.",
      "Sai: $|\\mathcal{E}_c|$ tỉ lệ thuận chứ không tỉ lệ nghịch với $|d\\Phi_m/dt|$.",
      "Sai: giảm tốc độ biến thiên từ thông thì $|\\mathcal{E}_c|$ giảm.",
      "Chính xác: $|\\mathcal{E}_c| = |d\\Phi_m/dt|$ biến thiên tỉ lệ thuận với tốc độ biến thiên từ thông."
    ]
  },
  {
    id: "hk232-07",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 7,
    topic: "Cảm ứng điện từ",
    difficulty: "basic",
    context: "",
    question: "Một ống dây dẫn điện đứng yên được nối với một điện kế tạo thành mạch điện kín. Kim điện kế",
    options: [
      "chỉ số $0$ khi đưa thanh nam châm lại gần ống dây.",
      "chỉ số $0$ khi đưa thanh nam châm ra xa ống dây.",
      "bị lệch đi (so với vạch số $0$) khi thanh nam châm chuyển động so với ống dây.",
      "bị lệch càng nhiều khi đưa thanh nam châm lại càng gần ống dây."
    ],
    answer: 2,
    formula: "$\\mathcal{E}_c = -N\\dfrac{d\\Phi_m}{dt}$",
    explanation: [
      "Khi thanh nam châm **chuyển động tương đối** so với ống dây (lại gần hoặc ra xa), từ thông qua ống dây biến thiên làm xuất hiện dòng điện cảm ứng trong mạch kín, khiến kim điện kế bị lệch khỏi vạch số $0$.",
      "Cẩn thận bẫy đáp án D: độ lệch kim phụ thuộc vào **tốc độ** biến thiên từ thông (chuyển động nhanh hay chậm), nếu nam châm đặt rất gần nhưng **đứng yên** thì kim vẫn chỉ $0$."
    ],
    optionNotes: [
      "Sai: khi đưa nam châm lại gần, từ thông tăng $\\Rightarrow$ có dòng cảm ứng $\\Rightarrow$ kim lệch khỏi số $0$.",
      "Sai: khi đưa nam châm ra xa, từ thông giảm $\\Rightarrow$ có dòng cảm ứng $\\Rightarrow$ kim lệch theo chiều ngược lại.",
      "Chính xác: cứ có chuyển động tương đối làm biến thiên từ thông qua ống dây thì xuất hiện dòng cảm ứng làm lệch kim.",
      "Sai: độ lệch phụ thuộc tốc độ di chuyển (nhanh/chậm), không chỉ riêng vị trí gần hay xa."
    ]
  },
  {
    id: "hk232-08",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 8,
    topic: "Cảm ứng điện từ",
    difficulty: "basic",
    context: "",
    question: "Một máy bay bay với vận tốc $v = 1500\\text{ km/h}$. Khoảng cách giữa hai đầu cánh máy bay là $15\\text{ m}$. Biết thành phần thẳng đứng của cảm ứng từ của từ trường Trái Đất ở độ cao của máy bay là $B = 5\\text{ mT}$. Suất điện động cảm ứng xuất hiện giữa hai đầu cánh máy bay là",
    options: [
      "$15{,}625\\text{ V}$",
      "$31{,}25\\text{ V}$",
      "$62{,}5\\text{ V}$",
      "$3{,}125\\text{ V}$"
    ],
    answer: 1,
    formula: "$|\\mathcal{E}_c| = B l v$",
    explanation: [
      "Đổi vận tốc sang hệ SI: $v = \\dfrac{1500}{3{,}6}\\text{ m/s} = \\dfrac{1250}{3}\\text{ m/s} \\approx 416{,}67\\text{ m/s}$.",
      "Đổi cảm ứng từ: $B = 5\\text{ mT} = 5\\cdot 10^{-3}\\text{ T}$.",
      "Hai đầu cánh máy bay chuyển động cắt vuông góc thành phần thẳng đứng của từ trường Trái Đất, nên: $|\\mathcal{E}_c| = B l v = 5\\cdot 10^{-3} \\times 15 \\times \\dfrac{1250}{3} = 31{,}25\\text{ V}$."
    ],
    optionNotes: [
      "Sai: nhỏ hơn một nửa kết quả đúng (quên hệ số hoặc nhầm $l$).",
      "Chính xác: $|\\mathcal{E}_c| = 31{,}25\\text{ V}$.",
      "Sai: lớn gấp đôi kết quả đúng.",
      "Sai: lệch bậc lũy thừa $10$ khi đổi $\\text{mT}$ sang $\\text{T}$."
    ]
  },
  {
    id: "hk232-09",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 9,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "medium",
    context: "",
    question: "Một mặt cầu tích điện đều có bán kính $R = 4{,}43\\text{ cm}$, điện thế $V = 100\\text{ V}$ đặt trong chân không. Cho hằng số điện $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$. Mật độ điện tích mặt của quả cầu là",
    options: [
      "$2 \\cdot 10^{-6}\\text{ C/m}^2$",
      "$0{,}2 \\cdot 10^{-8}\\text{ C/m}^2$",
      "$4 \\cdot 10^{-6}\\text{ C/m}^2$",
      "$2 \\cdot 10^{-8}\\text{ C/m}^2$"
    ],
    answer: 3,
    formula: "$V = \\dfrac{Q}{4\\pi\\varepsilon_0 R} = \\dfrac{\\sigma R}{\\varepsilon_0} \\implies \\sigma = \\dfrac{\\varepsilon_0 V}{R}$",
    explanation: [
      "Mặt cầu tích điện đều có tổng điện tích $Q = 4\\pi R^2 \\sigma$, nên điện thế trên mặt cầu là $V = \\dfrac{Q}{4\\pi\\varepsilon_0 R} = \\dfrac{\\sigma R}{\\varepsilon_0}$.",
      "Suy ra công thức tính nhanh mật độ điện mặt: $\\sigma = \\dfrac{\\varepsilon_0 V}{R}$.",
      "Thay số với $R = 4{,}43\\text{ cm} = 4{,}43\\cdot 10^{-2}\\text{ m}$: $\\sigma = \\dfrac{8{,}86\\cdot 10^{-12} \\times 100}{4{,}43\\cdot 10^{-2}} = 2 \\times 10^{-8}\\text{ C/m}^2$."
    ],
    optionNotes: [
      "Sai bậc lũy thừa: quên đổi $R = 4{,}43\\text{ cm}$ sang mét ($\\times 10^{-2}$).",
      "Sai: nhỏ hơn 10 lần kết quả đúng.",
      "Sai cả hệ số lẫn bậc lũy thừa.",
      "Chính xác: $\\sigma = 2\\cdot 10^{-8}\\text{ C/m}^2$."
    ]
  },
  {
    id: "hk232-10",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 10,
    topic: "Năng lượng điện trường",
    difficulty: "basic",
    context: "",
    question: "Hai điện tích $q_1 = 3{,}14\\ \\mu\\text{C}$ và $q_2 = -8{,}86\\ \\mu\\text{C}$ đặt tại hai điểm cách nhau $10\\text{ cm}$ trong không khí. Cho hằng số điện $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$ (lấy $\\pi = 3{,}14$). Thế năng tương tác của hệ hai điện tích này là",
    options: [
      "$-2{,}5 \\cdot 10^{-6}\\text{ J}$",
      "$-2{,}5\\text{ J}$",
      "$4 \\cdot 10^{-6}\\text{ J}$",
      "$2{,}5\\text{ J}$"
    ],
    answer: 1,
    formula: "$W = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r}$",
    explanation: [
      "Áp dụng công thức thế năng tương tác của hệ hai điện tích điểm (lưu ý **giữ nguyên dấu đại số** của $q_1, q_2$!): $W = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0 r}$.",
      "Thay số với $r = 0{,}10\\text{ m}$: $W = \\dfrac{(3{,}14\\cdot 10^{-6}) \\times (-8{,}86\\cdot 10^{-6})}{4 \\times 3{,}14 \\times 8{,}86\\cdot 10^{-12} \\times 0{,}10} = \\dfrac{-10^{-12}}{0{,}4\\cdot 10^{-12}} = -2{,}5\\text{ J}$."
    ],
    optionNotes: [
      "Sai bậc lũy thừa: quên nhân $10^{-6}$ của điện tích thứ hai (hoặc nhầm triệt tiêu $10^{-12}$).",
      "Chính xác: hai điện tích trái dấu nên thế năng tương tác âm, $W = -2{,}5\\text{ J}$.",
      "Sai cả dấu lẫn độ lớn.",
      "Sai dấu: quên dấu trừ của $q_2 = -8{,}86\\ \\mu\\text{C}$!"
    ]
  },
  {
    id: "hk232-11",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 11,
    topic: "Định lý Gauss",
    difficulty: "medium",
    context: "",
    question: "Một quả cầu bán kính $a$, hằng số điện môi $\\varepsilon = 1$, tích điện đều với mật độ điện tích khối $\\rho$. Cường độ điện trường tại điểm cách tâm quả cầu một khoảng $r = \\dfrac{a}{2}$ là",
    options: [
      "$E = \\dfrac{\\rho a}{3\\varepsilon_0}$",
      "$E = \\dfrac{\\rho a}{\\varepsilon_0}$",
      "$E = \\dfrac{\\rho a}{6\\varepsilon_0}$",
      "$E = \\dfrac{2\\rho}{3\\varepsilon_0}$"
    ],
    answer: 2,
    formula: "$E(r) = \\dfrac{\\rho r}{3\\varepsilon_0\\varepsilon}$ (với $r \\le a$)",
    explanation: [
      "Chọn mặt cầu Gauss đồng tâm bán kính $r < a$. Điện tích chứa trong mặt Gauss là $q_{\\text{in}} = \\rho \\cdot \\dfrac{4}{3}\\pi r^3$.",
      "Theo định lý O-G: $E \\cdot 4\\pi r^2 = \\dfrac{q_{\\text{in}}}{\\varepsilon_0} = \\dfrac{4\\pi\\rho r^3}{3\\varepsilon_0} \\implies E = \\dfrac{\\rho r}{3\\varepsilon_0}$.",
      "Thay $r = \\dfrac{a}{2}$: $E = \\dfrac{\\rho(a/2)}{3\\varepsilon_0} = \\dfrac{\\rho a}{6\\varepsilon_0}$."
    ],
    optionNotes: [
      "Sai: $\\dfrac{\\rho a}{3\\varepsilon_0}$ là cường độ điện trường ngay tại **bề mặt** quả cầu ($r = a$), quên thay $r = a/2$.",
      "Sai: thiếu thừa số 3 (từ thể tích hình cầu $\\frac{4}{3}\\pi r^3$) và thiếu chia 2.",
      "Chính xác: $E = \\dfrac{\\rho a}{6\\varepsilon_0}$.",
      "Sai: thiếu bán kính $a$ (sai thứ nguyên)."
    ]
  },
  {
    id: "hk232-12",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 12,
    topic: "Điện trường tĩnh",
    difficulty: "medium",
    context: "",
    question: "Hai điện tích điểm $q_1 = 16\\ \\mu\\text{C}$ và $q_2 = 1\\ \\mu\\text{C}$ lần lượt đặt tại hai điểm $A$ và $B$. Điểm có cường độ điện trường bằng không cách $A$ một khoảng $9{,}6\\text{ cm}$. Khoảng cách $AB$ là",
    options: [
      "$16\\text{ cm}$",
      "$18\\text{ cm}$",
      "$19{,}2\\text{ cm}$",
      "$12\\text{ cm}$"
    ],
    answer: 3,
    formula: "$\\vec{E}_1 + \\vec{E}_2 = \\vec{0} \\implies \\dfrac{|q_1|}{r_1^2} = \\dfrac{|q_2|}{r_2^2} \\implies \\dfrac{r_1}{r_2} = \\sqrt{\\dfrac{|q_1|}{|q_2|}}$",
    explanation: [
      "Vì $q_1$ và $q_2$ **cùng dấu** (đều dương), điểm $M$ có $\\vec{E}_1 + \\vec{E}_2 = \\vec{0}$ phải nằm **trong đoạn thẳng $AB$** ($r_1 + r_2 = AB$).",
      "Điều kiện cân bằng độ lớn $E_1 = E_2$: $\\dfrac{r_1}{r_2} = \\sqrt{\\dfrac{q_1}{q_2}} = \\sqrt{\\dfrac{16}{1}} = 4$.",
      "Với $r_1 = MA = 9{,}6\\text{ cm} \\implies r_2 = MB = \\dfrac{9{,}6}{4} = 2{,}4\\text{ cm}$.",
      "Khoảng cách giữa hai điện tích: $AB = r_1 + r_2 = 9{,}6 + 2{,}4 = 12\\text{ cm}$."
    ],
    optionNotes: [
      "Sai: nhầm phép tính cộng hoặc tỉ số căn bậc hai.",
      "Sai: sai tỉ số khoảng cách.",
      "Sai: $19{,}2\\text{ cm} = 2 \\times 9{,}6\\text{ cm}$ (nhầm $M$ là trung điểm).",
      "Chính xác: $r_2 = 2{,}4\\text{ cm} \\implies AB = 9{,}6 + 2{,}4 = 12\\text{ cm}$."
    ]
  },
  {
    id: "hk232-13",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 13,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "",
    question: "Đại lượng đặc trưng cho điện trường về phương diện **tác dụng lực** là",
    options: [
      "cường độ điện trường.",
      "thế năng.",
      "điện thế.",
      "hiệu điện thế."
    ],
    answer: 0,
    formula: "$\\vec{E} = \\dfrac{\\vec{F}}{q_0}$",
    explanation: [
      "Cường độ điện trường $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$ là đại lượng đặc trưng cho điện trường về **phương diện tác dụng lực**.",
      "Còn điện thế $V$ (và hiệu điện thế $U$) là đại lượng đặc trưng cho điện trường về **phương diện năng lượng**."
    ],
    optionNotes: [
      "Chính xác: cường độ điện trường $\\vec{E}$ đặc trưng về phương diện tác dụng lực.",
      "Sai: thế năng liên quan đến phương diện năng lượng (và còn phụ thuộc điện tích thử $q_0$).",
      "Sai: điện thế đặc trưng cho điện trường về phương diện **năng lượng**.",
      "Sai: hiệu điện thế đặc trưng về phương diện **năng lượng** (công dịch chuyển điện tích)."
    ]
  },
  {
    id: "hk232-14",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 14,
    topic: "Cảm ứng điện từ",
    difficulty: "basic",
    context: "",
    question: "Khi có dòng điện tốc độ biến thiên $50\\text{ A/s}$ chạy trong ống dây thẳng thì suất điện động tự cảm trong ống dây là $0{,}32\\text{ V}$. Hệ số tự cảm của ống dây là",
    options: [
      "$3{,}6\\text{ mH}$",
      "$1{,}8\\text{ mH}$",
      "$3{,}2\\text{ mH}$",
      "$6{,}4\\text{ mH}$"
    ],
    answer: 3,
    formula: "$|\\mathcal{E}_{tc}| = L\\left|\\dfrac{dI}{dt}\\right| \\implies L = \\dfrac{|\\mathcal{E}_{tc}|}{|dI/dt|}$",
    explanation: [
      "Áp dụng công thức độ lớn suất điện động tự cảm: $|\\mathcal{E}_{tc}| = L\\left|\\dfrac{dI}{dt}\\right|$.",
      "Suy ra hệ số tự cảm: $L = \\dfrac{0{,}32}{50} = 0{,}0064\\text{ H} = 6{,}4\\text{ mH}$."
    ],
    optionNotes: [
      "Sai: sai phép chia $0{,}32 / 50$.",
      "Sai: sai phép chia.",
      "Sai: $3{,}2\\text{ mH}$ là kết quả bị chia nhầm thêm cho 2.",
      "Chính xác: $L = 6{,}4\\text{ mH}$."
    ]
  },
  {
    id: "hk232-15",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 15,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "basic",
    context: "",
    question: "Với một vật dẫn ở trạng thái cân bằng tĩnh điện:",
    options: [
      "Bên trong vật dẫn, điện tích khác không.",
      "Mặt vật dẫn là một mặt đẳng thế.",
      "Bên trong vật dẫn, điện cảm khác không.",
      "Điện tích phân bố đều trên bề mặt vật dẫn."
    ],
    answer: 1,
    formula: "$\\vec{E}_{\\text{trong}} = \\vec{0} \\implies V = \\text{const}$ trên toàn vật dẫn",
    explanation: [
      "Khi vật dẫn cân bằng tĩnh điện: $\\vec{E}_{\\text{trong}} = \\vec{0}$ (nên $\\vec{D}_{\\text{trong}} = \\vec{0}$ và điện tích bên trong bằng $0$), toàn bộ vật dẫn là một **khối đẳng thế**, do đó bề mặt vật dẫn là một **mặt đẳng thế**.",
      "Cẩn thận bẫy đáp án D: điện tích chỉ phân bố trên bề mặt ngoài nhưng **không nhất thiết phân bố đều** (trừ hình cầu cô lập); ở vật dẫn hình dạng bất kỳ, điện tích tập trung dày hơn ở chỗ có bán kính cong nhỏ (mũi nhọn)."
    ],
    optionNotes: [
      "Sai: theo định lý O-G, bên trong vật dẫn cân bằng tĩnh điện không có điện tích tự do ($\\rho = 0$).",
      "Chính xác: toàn bộ vật dẫn là khối đẳng thế nên bề mặt nó là mặt đẳng thế.",
      "Sai: bên trong vật dẫn $\\vec{E} = \\vec{0} \\implies \\vec{D} = \\varepsilon_0\\varepsilon\\vec{E} = \\vec{0}$.",
      "Sai (bẫy kinh điển!): điện tích chỉ phân bố **đều** trên mặt cầu cô lập; tổng quát điện tích tập trung nhiều ở chỗ cong nhọn hơn."
    ]
  },
  {
    id: "hk232-16",
    exam: "hk232",
    examTitle: "HK 2023.2 · Mã 11202",
    number: 16,
    topic: "Lực Lorentz",
    difficulty: "hard",
    context: "",
    question: "Một proton được gia tốc bởi hiệu điện thế $U = 17{,}25\\text{ V}$ bay vào một từ trường đều có cảm ứng từ $B = 10\\text{ T}$ theo phương hợp với đường sức từ một góc $\\alpha = 30^\\circ$; quỹ đạo của proton là một đường đinh ốc. Biết proton có khối lượng $m = 1{,}67 \\cdot 10^{-27}\\text{ kg}$, điện tích $q = 1{,}6 \\cdot 10^{-19}\\text{ C}$. Bán kính vòng xoắn ốc của proton là",
    options: [
      "$1{,}5\\text{ mm}$",
      "$3\\text{ mm}$",
      "$0{,}03\\text{ mm}$",
      "$6{,}25\\text{ mm}$"
    ],
    answer: 2,
    formula: "$\\dfrac{1}{2}mv^2 = qU$, $R = \\dfrac{mv\\sin\\alpha}{qB} = \\dfrac{\\sin\\alpha}{B}\\sqrt{\\dfrac{2mU}{q}}$",
    explanation: [
      "Định lý động năng trong vùng gia tốc: $\\dfrac{1}{2}mv^2 = qU \\implies v = \\sqrt{\\dfrac{2qU}{m}}$.",
      "Khi bay vào từ trường đều hợp góc $\\alpha = 30^\\circ$, thành phần vận tốc vuông góc đường sức $v_\\perp = v\\sin\\alpha$ tạo chuyển động tròn bán kính: $R = \\dfrac{m v\\sin\\alpha}{qB} = \\dfrac{\\sin\\alpha}{B}\\sqrt{\\dfrac{2mU}{q}}$.",
      "Thay số: $R = \\dfrac{\\sin 30^\\circ}{10}\\sqrt{\\dfrac{2 \\times 1{,}67\\cdot 10^{-27} \\times 17{,}25}{1{,}6\\cdot 10^{-19}}} = 0{,}05 \\times \\sqrt{3{,}601\\cdot 10^{-7}} = 0{,}05 \\times 6{,}00\\cdot 10^{-4} = 3{,}00\\cdot 10^{-5}\\text{ m} = 0{,}03\\text{ mm}$."
    ],
    optionNotes: [
      "Sai bậc lũy thừa: lệch bậc khi lấy căn bậc hai hoặc đổi từ mét sang $\\text{mm}$.",
      "Sai: lớn hơn 100 lần kết quả đúng.",
      "Chính xác: $R = 3{,}00\\cdot 10^{-5}\\text{ m} = 0{,}03\\text{ mm}$.",
      "Sai: sai công thức hoặc thay số."
    ]
  },

  // ===================== ĐỀ THI HK 2024.1 — MÃ ĐỀ 21201 (15 CÂU) =====================
  {
    id: "hk241-01",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 1,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "",
    question: "Điểm $M$ trong môi trường có hằng số điện môi $\\varepsilon$, cách điện tích điểm $q$ một khoảng $r$. Cường độ điện trường gây bởi điện tích $q$ tại $M$ có độ lớn là",
    options: [
      "$\\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$",
      "$\\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r}$",
      "$\\dfrac{|q|}{\\varepsilon_0\\varepsilon r}$",
      "$\\dfrac{|q|}{2\\pi\\varepsilon_0\\varepsilon r^2}$"
    ],
    answer: 0,
    formula: "$E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$",
    explanation: [
      "Từ định luật Coulomb $F = \\dfrac{|q q_0|}{4\\pi\\varepsilon_0\\varepsilon r^2}$ và định nghĩa $E = \\dfrac{F}{|q_0|}$, ta có độ lớn cường độ điện trường của điện tích điểm $q$: $E = \\dfrac{|q|}{4\\pi\\varepsilon_0\\varepsilon r^2}$."
    ],
    optionNotes: [
      "Chính xác: cường độ điện trường tỉ lệ nghịch với $r^2$ và có mẫu $4\\pi\\varepsilon_0\\varepsilon r^2$.",
      "Sai: $\\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon r}$ là biểu thức của **điện thế** $V$, không phải cường độ điện trường $E$!",
      "Sai: thiếu $4\\pi$ và thiếu bình phương ở $r$.",
      "Sai: mẫu phải là $4\\pi$ chứ không phải $2\\pi$."
    ]
  },
  {
    id: "hk241-02",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 2,
    topic: "Điện trường tĩnh",
    difficulty: "basic",
    context: "",
    question: "Lưu số của véctơ cường độ điện trường dọc theo đường cong kín trong trường tĩnh điện",
    options: [
      "bằng không.",
      "dương.",
      "âm.",
      "khác không."
    ],
    answer: 0,
    formula: "$\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = 0$",
    explanation: [
      "Trường tĩnh điện là một **trường thế** (công của lực tĩnh điện không phụ thuộc đường đi), do đó lưu số của véctơ cường độ điện trường dọc theo mọi đường cong kín đều bằng không: $\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = 0$."
    ],
    optionNotes: [
      "Chính xác: đặc trưng cơ bản của trường tĩnh điện (trường thế).",
      "Sai: chỉ có thể khác không đối với điện trường xoáy (khi có từ trường biến thiên).",
      "Sai: trong trường tĩnh điện lưu số kín luôn bằng $0$.",
      "Sai: $\\oint \\vec{E}\\cdot d\\vec{l} \\neq 0$ là tính chất của **điện trường xoáy**, không phải trường tĩnh điện."
    ]
  },
  {
    id: "hk241-03",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 3,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "basic",
    context: "",
    question: "Tại một điểm trên bề mặt của vật dẫn cân bằng tĩnh điện, góc giữa véctơ cường độ điện trường và véctơ **pháp tuyến** của mặt vật dẫn tại điểm đó có độ lớn bằng",
    options: [
      "$60^\\circ$",
      "$0^\\circ$",
      "$45^\\circ$",
      "$90^\\circ$"
    ],
    answer: 1,
    formula: "$\\vec{E} \\perp (S) \\implies \\vec{E} \\parallel \\vec{n} \\implies (\\vec{E}, \\vec{n}) = 0^\\circ$",
    explanation: [
      "Cẩn thận đọc kỹ câu hỏi! Điều kiện cân bằng tĩnh điện trên mặt vật dẫn là $\\vec{E}$ **vuông góc với bề mặt vật dẫn** ($E_t = 0$).",
      "Mà **véctơ pháp tuyến $\\vec{n}$** cũng vuông góc với bề mặt vật dẫn $\\implies \\vec{E}$ và $\\vec{n}$ cùng phương (cùng hướng với pháp tuyến ngoài khi $\\sigma > 0$), nên góc giữa $\\vec{E}$ và véctơ pháp tuyến bằng $0^\\circ$!"
    ],
    optionNotes: [
      "Sai: không có thành phần tiếp tuyến $E_t$ trên bề mặt vật dẫn cân bằng tĩnh điện.",
      "Chính xác: vì $\\vec{E}$ vuông góc bề mặt nên $\\vec{E}$ song song với pháp tuyến $\\vec{n}$ (góc $0^\\circ$).",
      "Sai: thành phần tiếp tuyến phải bằng $0$.",
      "Sai (bẫy đọc lướt!): $90^\\circ$ là góc giữa $\\vec{E}$ và **bề mặt vật dẫn**, còn đề hỏi góc giữa $\\vec{E}$ và **véctơ pháp tuyến**!"
    ]
  },
  {
    id: "hk241-04",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 4,
    topic: "Điện trường tĩnh",
    difficulty: "medium",
    context: "",
    question: "Ba điện tích điểm $q_1 = 14\\text{ nC}$, $q_2 = -26\\text{ nC}$, $q_3 = 21\\text{ nC}$ theo thứ tự nằm cố định tại các điểm $A, O, B$ trên cùng một đường thẳng. Cho $AO = 120\\text{ mm}$, $OB = 160\\text{ mm}$ ($\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$, $\\pi = 3{,}14$). Lực tổng hợp tác dụng lên điện tích $q_2$ có độ lớn là",
    options: [
      "$0{,}04\\text{ mN}$",
      "$0{,}23\\text{ mN}$",
      "$0{,}19\\text{ mN}$",
      "$0{,}42\\text{ mN}$"
    ],
    answer: 0,
    formula: "$F_2 = |F_{12} - F_{32}|$, với $F_{ij} = \\dfrac{|q_i q_j|}{4\\pi\\varepsilon_0 r_{ij}^2}$",
    explanation: [
      "Vì $q_1 > 0$ và $q_3 > 0$ còn $q_2 < 0$ nằm ở giữa ($O$ giữa $A$ và $B$): lực $\\vec{F}_{12}$ hút $q_2$ về phía $A$, còn lực $\\vec{F}_{32}$ hút $q_2$ về phía $B$ $\\implies$ hai lực **ngược chiều nhau**!",
      "Với $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 8{,}986\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$: $F_{12} = k\\dfrac{14\\cdot 10^{-9} \\times 26\\cdot 10^{-9}}{(0{,}12)^2} \\approx 0{,}227\\text{ mN} \\approx 0{,}23\\text{ mN}$.",
      "Tương tự: $F_{32} = k\\dfrac{21\\cdot 10^{-9} \\times 26\\cdot 10^{-9}}{(0{,}16)^2} \\approx 0{,}192\\text{ mN} \\approx 0{,}19\\text{ mN}$.",
      "Hợp lực tác dụng lên $q_2$: $F_2 = |F_{12} - F_{32}| = 0{,}227 - 0{,}192 = 0{,}0355\\text{ mN} \\approx 0{,}04\\text{ mN}$."
    ],
    optionNotes: [
      "Chính xác: hai lực hút ngược chiều nên $F_2 = |F_{12} - F_{32}| \\approx 0{,}04\\text{ mN}$.",
      "Sai: $0{,}23\\text{ mN}$ chỉ là riêng độ lớn lực $F_{12}$ do $q_1$ tác dụng.",
      "Sai: $0{,}19\\text{ mN}$ chỉ là riêng độ lớn lực $F_{32}$ do $q_3$ tác dụng.",
      "Sai: $0{,}42\\text{ mN} = 0{,}23 + 0{,}19$ là lỗi cộng hai lực thay vì trừ (quên rằng hai lực hút về hai phía ngược nhau!)."
    ]
  },
  {
    id: "hk241-05",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 5,
    topic: "Vật dẫn & Tụ điện",
    difficulty: "basic",
    context: "",
    question: "Hai quả cầu kim loại $A$ và $B$ có bán kính lần lượt là $R$ và $2R$ được đặt rất xa nhau sao cho điện trường của quả cầu này không ảnh hưởng tới điện trường của quả cầu kia. Điện tích tổng cộng của hai quả cầu là $Q$. Nối giữa hai quả cầu bằng sợi dây dẫn mảnh (điện tích trên sợi dây không đáng kể). Tỉ số điện tích giữa quả cầu $A$ và điện tích của quả cầu $B$ là",
    options: [
      "$4/5$",
      "$2/7$",
      "$1$",
      "$1/2$"
    ],
    answer: 3,
    formula: "$V_A = V_B \\implies \\dfrac{k Q_A}{R_A} = \\dfrac{k Q_B}{R_B} \\implies \\dfrac{Q_A}{Q_B} = \\dfrac{R_A}{R_B}$",
    explanation: [
      "Khi nối hai quả cầu bằng dây dẫn mảnh, điện tích dịch chuyển cho đến khi hai quả cầu đạt cùng một điện thế: $V_A = V_B$.",
      "Vì đặt rất xa nhau, điện thế mỗi quả cầu là $V_A = \\dfrac{k Q_A}{R}$ và $V_B = \\dfrac{k Q_B}{2R}$.",
      "Từ $V_A = V_B$ suy ra $\\dfrac{Q_A}{Q_B} = \\dfrac{R}{2R} = \\dfrac{1}{2}$."
    ],
    optionNotes: [
      "Sai: điện tích phân bố tỉ lệ thuận với bán kính $R$ (tức điện dung $C = 4\\pi\\varepsilon_0 R$).",
      "Sai: không khớp tỉ số $R / (2R)$.",
      "Sai: $Q_A = Q_B$ chỉ đúng khi hai quả cầu có cùng bán kính.",
      "Chính xác: $\\dfrac{Q_A}{Q_B} = \\dfrac{R}{2R} = \\dfrac{1}{2}$."
    ]
  },
  {
    id: "hk241-06",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 6,
    topic: "Điện môi",
    difficulty: "medium",
    context: "",
    question: "Một tụ điện phẳng có hai bản tụ cách nhau một khoảng $d = 4\\text{ mm}$. Khoảng không gian giữa hai bản tụ được lấp đầy bởi chất điện môi có hằng số điện môi $\\varepsilon = 6$. Tụ điện được tích điện đến hiệu điện thế $U = 1200\\text{ V}$ (cho $\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$). Mật độ điện tích liên kết trên bề mặt chất điện môi là",
    options: [
      "$1{,}33 \\cdot 10^{-5}\\text{ C/m}^2$",
      "$1{,}59 \\cdot 10^{-5}\\text{ C/m}^2$",
      "$1{,}77 \\cdot 10^{-5}\\text{ C/m}^2$",
      "$1{,}30 \\cdot 10^{-5}\\text{ C/m}^2$"
    ],
    answer: 0,
    formula: "$E = \\dfrac{U}{d}$, $\\sigma' = P_e = \\varepsilon_0(\\varepsilon - 1)E$",
    explanation: [
      "Cường độ điện trường bên trong lớp điện môi (với $d = 4\\cdot 10^{-3}\\text{ m}$): $E = \\dfrac{U}{d} = \\dfrac{1200}{4\\cdot 10^{-3}} = 3{,}0\\cdot 10^5\\text{ V/m}$.",
      "Mật độ điện tích mặt liên kết trên bề mặt điện môi vuông góc với $\\vec{E}$: $\\sigma' = P_e = \\chi_e\\varepsilon_0 E = (\\varepsilon - 1)\\varepsilon_0 E$.",
      "Thay số: $\\sigma' = (6 - 1) \\times 8{,}86\\cdot 10^{-12} \\times 3{,}0\\cdot 10^5 = 1{,}329\\cdot 10^{-5} \\approx 1{,}33\\cdot 10^{-5}\\text{ C/m}^2$."
    ],
    optionNotes: [
      "Chính xác: $\\sigma' = \\varepsilon_0(\\varepsilon - 1)\\dfrac{U}{d} \\approx 1{,}33\\cdot 10^{-5}\\text{ C/m}^2$.",
      "Sai (bẫy kinh điển!): $1{,}59\\cdot 10^{-5}\\text{ C/m}^2 = \\varepsilon_0\\varepsilon E$ là mật độ điện tích **tự do** $\\sigma$ trên bản tụ, quên lấy $(\\varepsilon - 1)$ cho điện tích **liên kết** $\\sigma'$!",
      "Sai: nhầm hệ số tính toán.",
      "Sai: sai số làm tròn."
    ]
  },
  {
    id: "hk241-07",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 7,
    topic: "Định lý Gauss",
    difficulty: "medium",
    context: "Cho hai mặt cầu kim loại đồng tâm tại $O$, có các bán kính lần lượt là $R_1 = 2\\text{ cm}$ và $R_2 = 4\\text{ cm}$ mang điện tích tương ứng $Q_1 = 3 \\cdot 10^{-9}\\text{ C}$ và $Q_2 = -3 \\cdot 10^{-9}\\text{ C}$. Khoảng không gian giữa hai mặt cầu là không khí.",
    question: "Cường độ điện trường tại điểm $M$ cách tâm $O$ một khoảng $3\\text{ cm}$ bằng",
    options: [
      "$0\\text{ kV/m}$",
      "$67\\text{ kV/m}$",
      "$30\\text{ kV/m}$",
      "$35\\text{ kV/m}$"
    ],
    answer: 2,
    formula: "$E = \\dfrac{|Q_1|}{4\\pi\\varepsilon_0 r^2}$ (vì $R_1 < r < R_2$)",
    explanation: [
      "Điểm $M$ cách tâm $r = 3\\text{ cm} = 0{,}03\\text{ m}$ nằm **giữa hai mặt cầu** ($R_1 < r < R_2$).",
      "Chọn mặt cầu Gauss đồng tâm bán kính $r = 3\\text{ cm}$: tổng điện tích chứa bên trong mặt Gauss chỉ gồm $Q_1$ (mặt cầu ngoài $Q_2$ nằm bên ngoài nên không gây ra điện trường bên trong nó).",
      "Suy ra $E = \\dfrac{k|Q_1|}{r^2} = \\dfrac{9\\cdot 10^9 \\times 3\\cdot 10^{-9}}{(0{,}03)^2} = \\dfrac{27}{9\\cdot 10^{-4}} = 30\\,000\\text{ V/m} = 30\\text{ kV/m}$."
    ],
    optionNotes: [
      "Sai: $E = 0$ chỉ xảy ra ở vùng $r < R_1$ (trong mặt cầu nhỏ) hoặc $r > R_2$ (vì $Q_1 + Q_2 = 0$), không phải vùng $R_1 < r < R_2$.",
      "Sai: nhầm khoảng cách $r$ hoặc thay $R_1 = 2\\text{ cm}$ ($E(R_1) = 67{,}5\\text{ kV/m}$).",
      "Chính xác: $E = 30\\text{ kV/m}$.",
      "Sai: sai phép tính."
    ]
  },
  {
    id: "hk241-08",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 8,
    topic: "Điện trường tĩnh",
    difficulty: "medium",
    context: "Cho hai mặt cầu kim loại đồng tâm tại $O$, có các bán kính lần lượt là $R_1 = 2\\text{ cm}$ và $R_2 = 4\\text{ cm}$ mang điện tích tương ứng $Q_1 = 3 \\cdot 10^{-9}\\text{ C}$ và $Q_2 = -3 \\cdot 10^{-9}\\text{ C}$. Khoảng không gian giữa hai mặt cầu là không khí.",
    question: "Điện thế tại điểm $M$ (cách tâm $O$ một khoảng $r = 3\\text{ cm}$) bằng",
    options: [
      "$225\\text{ V}$",
      "$750\\text{ V}$",
      "$525\\text{ V}$",
      "$300\\text{ V}$"
    ],
    answer: 0,
    formula: "$V_M = V_1(r) + V_2(r) = \\dfrac{k Q_1}{r} + \\dfrac{k Q_2}{R_2}$",
    explanation: [
      "Áp dụng nguyên lý chồng chất điện thế cho hai mặt cầu tích điện đều:",
      "Điểm $M$ ($r = 3\\text{ cm}$) nằm **ngoài** mặt cầu 1 ($r > R_1$) nên $V_1 = \\dfrac{k Q_1}{r} = \\dfrac{9\\cdot 10^9 \\times 3\\cdot 10^{-9}}{0{,}03} = 900\\text{ V}$.",
      "Điểm $M$ nằm **bên trong** mặt cầu 2 ($r < R_2$) nên điện thế do mặt cầu 2 gây ra bằng điện thế trên bề mặt của nó: $V_2 = \\dfrac{k Q_2}{R_2} = \\dfrac{9\\cdot 10^9 \\times (-3\\cdot 10^{-9})}{0{,}04} = -675\\text{ V}$.",
      "Vậy $V_M = V_1 + V_2 = 900 - 675 = 225\\text{ V}$."
    ],
    optionNotes: [
      "Chính xác: $V_M = 900 - 675 = 225\\text{ V}$.",
      "Sai: nhầm thay $r = 2\\text{ cm}$ hay cộng sai dấu.",
      "Sai: sai công thức điện thế bên trong mặt cầu 2.",
      "Sai: sai phép tính."
    ]
  },
  {
    id: "hk241-09",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 9,
    topic: "Năng lượng điện trường",
    difficulty: "medium",
    context: "Cho hai mặt cầu kim loại đồng tâm tại $O$, có các bán kính lần lượt là $R_1 = 2\\text{ cm}$ và $R_2 = 4\\text{ cm}$ mang điện tích tương ứng $Q_1 = 3 \\cdot 10^{-9}\\text{ C}$ và $Q_2 = -3 \\cdot 10^{-9}\\text{ C}$. Khoảng không gian giữa hai mặt cầu là không khí.",
    question: "Năng lượng điện trường trong khoảng không gian giữa hai mặt cầu bằng",
    options: [
      "$20{,}2 \\cdot 10^{-7}\\text{ J}$",
      "$0\\text{ J}$",
      "$5{,}5 \\cdot 10^{-7}\\text{ J}$",
      "$10{,}1 \\cdot 10^{-7}\\text{ J}$"
    ],
    answer: 3,
    formula: "$W = \\dfrac{Q_1^2}{2C} = \\dfrac{k Q_1^2}{2}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$",
    explanation: [
      "Hệ hai mặt cầu đồng tâm mang điện $+Q_1$ và $-Q_1$ chính là một **tụ điện cầu** có điện dung $C = \\dfrac{4\\pi\\varepsilon_0 R_1 R_2}{R_2 - R_1}$ và toàn bộ điện trường tập trung giữa hai mặt cầu ($R_1 < r < R_2$).",
      "Năng lượng điện trường giữa hai mặt cầu: $W = \\dfrac{Q_1^2}{2C} = \\dfrac{Q_1^2}{8\\pi\\varepsilon_0}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) = \\dfrac{k Q_1^2}{2}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$.",
      "Thay số với $k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 8{,}986\\cdot 10^9$: $W = \\dfrac{8{,}986\\cdot 10^9 \\times (3\\cdot 10^{-9})^2}{2}\\left(\\dfrac{1}{0{,}02} - \\dfrac{1}{0{,}04}\\right) = 4{,}044\\cdot 10^{-8} \\times 25 = 10{,}11\\cdot 10^{-7}\\text{ J} \\approx 10{,}1\\cdot 10^{-7}\\text{ J}$."
    ],
    optionNotes: [
      "Sai: quên thừa số $\\dfrac{1}{2}$ trong công thức năng lượng $W = \\dfrac{Q^2}{2C}$ ($20{,}2\\cdot 10^{-7}\\text{ J}$ lớn gấp đôi).",
      "Sai: điện trường giữa hai mặt cầu khác không ($E \\neq 0$) nên năng lượng dương.",
      "Sai: sai phép tính khoảng cách bán kính.",
      "Chính xác: $W \\approx 10{,}1\\cdot 10^{-7}\\text{ J}$."
    ]
  },
  {
    id: "hk241-10",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 10,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Khi nói về từ trường, phát biểu nào sau đây **sai**?",
    options: [
      "Từ trường là môi trường vật chất bao quanh dòng điện hoặc nam châm.",
      "Cảm ứng từ tại một điểm đặc trưng cho từ trường về mặt tác dụng lực tại điểm đó.",
      "Từ trường tác dụng lực từ lên một dòng điện hay một nam châm đặt trong nó.",
      "Phương của lực từ tại một điểm trùng với phương tiếp tuyến của đường sức từ tại điểm đó."
    ],
    answer: 3,
    formula: "$d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B}$, $\\vec{F}_L = q(\\vec{v}\\times\\vec{B}) \\implies \\vec{F} \\perp \\vec{B}$",
    explanation: [
      "Tiếp tuyến của đường sức từ tại một điểm trùng với phương của **véctơ cảm ứng từ $\\vec{B}$**.",
      "Trong khi đó, cả lực từ Ampère ($I\\,d\\vec{l}\\times\\vec{B}$) lẫn lực từ Lorentz ($q\\vec{v}\\times\\vec{B}$) đều **vuông góc** với $\\vec{B}$, KHÔNG trùng phương tiếp tuyến đường sức từ! (Lực trùng tiếp tuyến đường sức là lực **điện**, không phải lực từ.)"
    ],
    optionNotes: [
      "Sai (đây là phát biểu đúng): đúng định nghĩa từ trường.",
      "Sai (đây là phát biểu đúng): cảm ứng từ $\\vec{B}$ đặc trưng về mặt tác dụng lực.",
      "Sai (đây là phát biểu đúng): biểu hiện cơ bản của từ trường.",
      "Chính xác (là phát biểu SAI cần chọn): lực từ luôn **vuông góc** với $\\vec{B}$ (vuông góc tiếp tuyến đường sức từ)."
    ]
  },
  {
    id: "hk241-11",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 11,
    topic: "Từ trường",
    difficulty: "basic",
    context: "",
    question: "Cảm ứng từ tại một điểm, cách dòng điện thẳng dài vô hạn một khoảng $r$, trong môi trường có độ từ thẩm $\\mu$ được xác định bởi công thức",
    options: [
      "$B = \\mu_0\\mu\\dfrac{I}{4\\pi r}$",
      "$B = \\mu_0\\mu\\dfrac{I}{2\\pi r^2}$",
      "$B = \\dfrac{I}{2\\pi r}$",
      "$B = \\mu_0\\mu\\dfrac{I}{2\\pi r}$"
    ],
    answer: 3,
    formula: "$B = \\mu_0\\mu\\dfrac{I}{2\\pi r}$",
    explanation: [
      "Áp dụng định lý Ampère (hoặc định luật Biot–Savart–Laplace) cho dòng điện thẳng dài vô hạn: $H\\cdot 2\\pi r = I \\implies H = \\dfrac{I}{2\\pi r} \\implies B = \\mu_0\\mu H = \\mu_0\\mu\\dfrac{I}{2\\pi r}$."
    ],
    optionNotes: [
      "Sai: mẫu $4\\pi r$ chỉ là công thức của nửa đường thẳng (một nửa dây dài vô hạn).",
      "Sai: cảm ứng từ của dây thẳng dài tỉ lệ nghịch với $r$, không phải $r^2$.",
      "Sai: $\\dfrac{I}{2\\pi r}$ là **cường độ từ trường $H$**, thiếu $\\mu_0\\mu$ để ra cảm ứng từ $B$!",
      "Chính xác: $B = \\mu_0\\mu\\dfrac{I}{2\\pi r}$."
    ]
  },
  {
    id: "hk241-12",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 12,
    topic: "Định lý Ampère",
    difficulty: "medium",
    context: "Một dây dẫn đặc hình trụ thẳng dài vô hạn có bán kính $a = 3{,}0\\text{ mm}$. Dây dẫn mang dòng điện $I = 25{,}00\\text{ A}$ phân bố đều theo tiết diện thẳng của dây.",
    question: "Cường độ từ trường tại điểm $M$ cách trục của dây một khoảng $r = 1{,}500\\text{ mm}$ là",
    options: [
      "$663\\text{ A/m}$",
      "$1326\\text{ A/m}$",
      "$2653\\text{ A/m}$",
      "$500\\text{ A/m}$"
    ],
    answer: 0,
    formula: "$H(r) = \\dfrac{I r}{2\\pi a^2}$ (với $r \\le a$)",
    explanation: [
      "Vì $r = 1{,}500\\text{ mm} < a = 3{,}0\\text{ mm}$, điểm $M$ nằm **bên trong** dây dẫn đặc.",
      "Chọn đường cong Ampère là đường tròn đồng tâm bán kính $r$: dòng điện xuyên qua đường tròn này tỉ lệ với diện tích tiết diện: $I_{\\text{in}} = I\\dfrac{\\pi r^2}{\\pi a^2} = I\\dfrac{r^2}{a^2}$.",
      "Định lý Ampère: $H\\cdot 2\\pi r = I\\dfrac{r^2}{a^2} \\implies H = \\dfrac{I r}{2\\pi a^2}$.",
      "Thay số: $H = \\dfrac{25{,}00 \\times 1{,}5\\cdot 10^{-3}}{2 \\times 3{,}14 \\times (3{,}0\\cdot 10^{-3})^2} = \\dfrac{25}{4 \\times 3{,}14 \\times 3\\cdot 10^{-3}} \\approx 663\\text{ A/m}$."
    ],
    optionNotes: [
      "Chính xác: $H \\approx 663\\text{ A/m}$ (bằng một nửa cường độ từ trường trên bề mặt dây).",
      "Sai: $1326\\text{ A/m} = \\dfrac{I}{2\\pi a}$ là cường độ từ trường ngay trên **bề mặt** dây ($r = a$).",
      "Sai (bẫy!): $2653\\text{ A/m}$ là kết quả khi dùng nhầm công thức **bên ngoài** dây $H = \\dfrac{I}{2\\pi r}$ cho điểm nằm bên trong dây!",
      "Sai: sai công thức."
    ]
  },
  {
    id: "hk241-13",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 13,
    topic: "Định lý Ampère",
    difficulty: "medium",
    context: "Một dây dẫn đặc hình trụ thẳng dài vô hạn có bán kính $a = 3{,}0\\text{ mm}$. Dây dẫn mang dòng điện $I = 25{,}00\\text{ A}$ phân bố đều theo tiết diện thẳng của dây.",
    question: "Điểm $N$ cách trục dây dẫn một khoảng bằng bao nhiêu nếu cường độ từ trường tại $N$ có độ lớn bằng một nửa cường độ từ trường tại bề mặt của dây dẫn?",
    options: [
      "$6{,}0\\text{ mm}$",
      "$5\\text{ mm}$",
      "$2{,}0\\text{ mm}$",
      "$3{,}0\\text{ mm}$"
    ],
    answer: 0,
    formula: "$H_{\\text{mặt}} = \\dfrac{I}{2\\pi a}$; Bên ngoài ($r > a$): $H = \\dfrac{I}{2\\pi r} = \\dfrac{1}{2}H_{\\text{mặt}} \\implies r = 2a$",
    explanation: [
      "Cường độ từ trường tại bề mặt dây dẫn ($r = a$): $H_{\\text{mặt}} = \\dfrac{I}{2\\pi a}$.",
      "Xét 2 vùng có thể cho $H_N = \\dfrac{1}{2}H_{\\text{mặt}}$: (1) Bên trong dây ($r < a$): $\\dfrac{Ir}{2\\pi a^2} = \\dfrac{1}{2}\\dfrac{I}{2\\pi a} \\implies r_1 = \\dfrac{a}{2} = 1{,}5\\text{ mm}$ (không có trong 4 phương án); (2) Bên ngoài dây ($r > a$): $\\dfrac{I}{2\\pi r} = \\dfrac{1}{2}\\dfrac{I}{2\\pi a} \\implies r_2 = 2a = 2 \\times 3{,}0 = 6{,}0\\text{ mm}$.",
      "Vậy trong 4 phương án đã cho, đáp án đúng là $6{,}0\\text{ mm}$."
    ],
    optionNotes: [
      "Chính xác: bên ngoài dây $H \\propto 1/r$, nên $H$ giảm đi một nửa khi $r = 2a = 6{,}0\\text{ mm}$.",
      "Sai: không thỏa mãn tỉ số $1/2$.",
      "Sai: tại $r = 2{,}0\\text{ mm}$ (bên trong dây), $H = \\dfrac{2}{3}H_{\\text{mặt}}$.",
      "Sai: tại $r = 3{,}0\\text{ mm} = a$, $H = H_{\\text{mặt}}$."
    ]
  },
  {
    id: "hk241-14",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 14,
    topic: "Trường điện từ",
    difficulty: "medium",
    context: "",
    question: "Một tụ điện phẳng với hai bản tụ cách nhau một khoảng $d = 3\\text{ mm}$ được mắc vào nguồn điện có điện áp $u = 220\\cos(100\\pi t)\\text{ V}$. Cho biết khoảng không gian giữa hai bản tụ là không khí ($\\varepsilon_0 = 8{,}86 \\cdot 10^{-12}\\text{ F/m}$, $\\pi = 3{,}14$). Mật độ dòng điện dịch trong tụ có giá trị cực đại là",
    options: [
      "$1{,}5\\text{ mA/m}^2$",
      "$1{,}2\\text{ mA/m}^2$",
      "$0{,}2\\text{ mA/m}^2$",
      "$2{,}51\\text{ mA/m}^2$"
    ],
    answer: 2,
    formula: "$j_d = \\varepsilon_0\\dfrac{\\partial E}{\\partial t} = \\dfrac{\\varepsilon_0}{d}\\dfrac{du}{dt} \\implies j_{d,\\max} = \\dfrac{\\varepsilon_0 U_0 \\omega}{d}$",
    explanation: [
      "Cường độ điện trường giữa hai bản tụ phẳng không khí ($\\varepsilon = 1$): $E(t) = \\dfrac{u(t)}{d} = \\dfrac{220}{d}\\cos(100\\pi t)$.",
      "Mật độ dòng điện dịch theo luận điểm II Maxwell: $j_d = \\dfrac{\\partial D}{\\partial t} = \\varepsilon_0\\dfrac{\\partial E}{\\partial t} = -\\dfrac{\\varepsilon_0 \\cdot 220 \\cdot 100\\pi}{d}\\sin(100\\pi t)$.",
      "Giá trị cực đại (với $d = 3\\cdot 10^{-3}\\text{ m}$): $j_{d,\\max} = \\dfrac{8{,}86\\cdot 10^{-12} \\times 220 \\times 100 \\times 3{,}14}{3\\cdot 10^{-3}} \\approx 2{,}04\\cdot 10^{-4}\\text{ A/m}^2 \\approx 0{,}2\\text{ mA/m}^2$."
    ],
    optionNotes: [
      "Sai: sai số mũ hoặc quên nhân/chia $d$.",
      "Sai: sai phép tính.",
      "Chính xác: $j_{d,\\max} \\approx 0{,}204\\text{ mA/m}^2 \\approx 0{,}2\\text{ mA/m}^2$.",
      "Sai: sai bậc lũy thừa."
    ]
  },
  {
    id: "hk241-15",
    exam: "hk241",
    examTitle: "HK 2024.1 · Mã 21201",
    number: 15,
    topic: "Lực Lorentz",
    difficulty: "hard",
    context: "",
    question: "Gió mặt trời là một luồng hạt điện tích, bao gồm các hạt electron và proton năng lượng cao phát ra từ nhật hoa, vành sáng ngoài cùng của Mặt Trời. Chùm electron có nguồn gốc từ gió mặt trời đi vào khí quyển Trái Đất với các thành phần vận tốc $v_x = 4{,}4 \\cdot 10^6\\text{ m/s}$, $v_y = -3{,}2 \\cdot 10^6\\text{ m/s}$ và $v_z = 0$ tại điểm từ trường Trái Đất có các thành phần cảm ứng từ $B_x = 0$, $B_y = -12\\text{ mT}$ và $B_z = 12\\text{ mT}$. Cho $e = 1{,}6 \\cdot 10^{-19}\\text{ C}$. Lực từ tác dụng lên một electron có độ lớn là",
    options: [
      "$10{,}5 \\cdot 10^{-15}\\text{ N}$",
      "$6{,}1 \\cdot 10^{-15}\\text{ N}$",
      "$8{,}5 \\cdot 10^{-15}\\text{ N}$",
      "$13{,}5 \\cdot 10^{-15}\\text{ N}$"
    ],
    answer: 3,
    formula: "$\\vec{F}_L = q(\\vec{v} \\times \\vec{B})$, $F_L = |e|\\sqrt{(v_y B_z - v_z B_y)^2 + (v_z B_x - v_x B_z)^2 + (v_x B_y - v_y B_x)^2}$",
    explanation: [
      "Tính 3 tọa độ của tích có hướng $\\vec{C} = \\vec{v} \\times \\vec{B}$ (đổi $B_y = -12\\cdot 10^{-3}\\text{ T}$, $B_z = 12\\cdot 10^{-3}\\text{ T}$):",
      "$C_x = v_y B_z - v_z B_y = (-3{,}2\\cdot 10^6)(12\\cdot 10^{-3}) - 0 = -38\\,400\\text{ V/m}$; $C_y = v_z B_x - v_x B_z = 0 - (4{,}4\\cdot 10^6)(12\\cdot 10^{-3}) = -52\\,800\\text{ V/m}$; $C_z = v_x B_y - v_y B_x = (4{,}4\\cdot 10^6)(-12\\cdot 10^{-3}) - 0 = -52\\,800\\text{ V/m}$.",
      "Độ lớn tích có hướng: $|\\vec{v}\\times\\vec{B}| = \\sqrt{38\\,400^2 + 52\\,800^2 + 52\\,800^2} \\approx 83\\,966\\text{ V/m}$ ($\\approx 8{,}4\\cdot 10^4$).",
      "Độ lớn lực Lorentz tác dụng lên electron: $F_L = |e|\\,|\\vec{v}\\times\\vec{B}| = 1{,}6\\cdot 10^{-19} \\times 83\\,966 \\approx 13{,}43\\cdot 10^{-15}\\text{ N} \\approx 13{,}5\\cdot 10^{-15}\\text{ N}$."
    ],
    optionNotes: [
      "Sai: thiếu một thành phần tọa độ khi tính độ lớn tích có hướng.",
      "Sai: chỉ tính riêng thành phần $F_x = e|v_y B_z| \\approx 6{,}14\\cdot 10^{-15}\\text{ N}$!",
      "Sai: chỉ tính riêng thành phần $F_y$ (hoặc $F_z$) $= e|v_x B_z| \\approx 8{,}45\\cdot 10^{-15}\\text{ N}$!",
      "Chính xác: tổng hợp đủ 3 thành phần vuông góc $F = \\sqrt{F_x^2 + F_y^2 + F_z^2} \\approx 13{,}5\\cdot 10^{-15}\\text{ N}$."
    ]
  }
];
