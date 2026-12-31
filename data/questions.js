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
  }
];
