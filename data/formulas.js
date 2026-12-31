// Công thức cốt lõi & Thẻ Flashcard lý thuyết ôn thi PH1120 (ĐHBK Hà Nội)

window.FORMULA_DATA = [
  {
    id: "f-01",
    chapter: 1,
    chapterTitle: "Chương 1: Điện trường tĩnh",
    title: "Định luật Coulomb & Nguyên lý chồng chất",
    formula: "$$\\vec{F} = \\frac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r^2}\\vec{u}_r, \\qquad \\vec{E} = \\sum_{i=1}^n \\vec{E}_i$$",
    meaning: "Cường độ điện trường do điện tích điểm $q$ gây ra: $E = \\dfrac{k|q|}{\\varepsilon r^2}$. Lực điện tác dụng lên $q_0$: $\\vec{F} = q_0\\vec{E}$.",
    trap: "Nhớ quy tắc dấu: nếu $q_0 > 0$ thì $\\vec{F} \\uparrow\\uparrow \\vec{E}$; nếu $q_0 < 0$ thì $\\vec{F} \\uparrow\\downarrow \\vec{E}$."
  },
  {
    id: "f-02",
    chapter: 1,
    chapterTitle: "Chương 1: Điện trường tĩnh",
    title: "Định lý Ostrogradski–Gauss (Điện trường)",
    formula: "$$\\Phi_e = \\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum q_{\\text{in}} \\quad \\left(\\text{Chân không: } \\oint \\vec{E}\\cdot d\\vec{S} = \\frac{\\sum q_{\\text{in}}}{\\varepsilon_0}\\right)$$",
    meaning: "Với $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$. Dùng cực nhanh cho mặt phẳng vô hạn, hình trụ dài, mặt cầu/khối cầu đối xứng.",
    trap: "Mặt phẳng vô hạn 1 lớp: $E = \\dfrac{\\sigma}{2\\varepsilon_0\\varepsilon}$. Tụ phẳng 2 bản trái dấu: $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$."
  },
  {
    id: "f-03",
    chapter: 1,
    chapterTitle: "Chương 1: Điện trường tĩnh",
    title: "Điện thế & Liên hệ giữa $\\vec{E}$ và $V$",
    formula: "$$V_M = \\int_M^\\infty \\vec{E}\\cdot d\\vec{l}, \\qquad \\vec{E} = -\\operatorname{grad} V, \\qquad E_s = -\\frac{dV}{ds}$$",
    meaning: "Trường tĩnh điện là trường thế ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$). Vectơ $\\vec{E}$ luôn vuông góc mặt đẳng thế và hướng theo chiều giảm của điện thế.",
    trap: "Bên trong mặt cầu kim loại rỗng tích điện đều: $E = 0$ nhưng điện thế $V = \\dfrac{kQ}{R} \\neq 0$ (hằng số)!"
  },
  {
    id: "f-04",
    chapter: 2,
    chapterTitle: "Chương 2: Vật dẫn & Tụ điện",
    title: "Điều kiện cân bằng tĩnh điện & Điện dung tụ điện",
    formula: "$$C_{\\text{phẳng}} = \\frac{\\varepsilon_0\\varepsilon S}{d}, \\qquad C_{\\text{cầu}} = \\frac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}, \\qquad U = Ed$$",
    meaning: "Vật dẫn cân bằng tĩnh điện có $\\vec{E}_{\\text{trong}} = \\vec{0}$, điện tích chỉ phân bố trên bề mặt ngoài và $E_{\\text{mặt}} = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$.",
    trap: "Với quả cầu kim loại cô lập bán kính $R$, $V = \\dfrac{kQ}{R} \\implies \\sigma = \\dfrac{Q}{4\\pi R^2} = \\dfrac{\\varepsilon_0 V}{R}$."
  },
  {
    id: "f-05",
    chapter: 2,
    chapterTitle: "Chương 2: Vật dẫn & Tụ điện",
    title: "Năng lượng tụ điện & Mật độ năng lượng điện trường",
    formula: "$$W = \\frac{1}{2}QU = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C}, \\qquad w_e = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\frac{1}{2}\\vec{E}\\cdot\\vec{D}$$",
    meaning: "Năng lượng điện trường định xứ trong không gian có điện trường, với mật độ năng lượng $w_e$ ($\\text{J/m}^3$).",
    trap: "Khi chèn điện môi vào tụ: nếu **ngắt nguồn** thì $Q = \\text{const}$; nếu **nối nguồn** thì $U = \\text{const}$."
  },
  {
    id: "f-06",
    chapter: 3,
    chapterTitle: "Chương 3: Điện môi",
    title: "Vectơ phân cực điện môi & Điện tích liên kết",
    formula: "$$\\vec{P}_e = \\frac{\\sum \\vec{p}_{ei}}{\\Delta V} = \\chi_e\\varepsilon_0\\vec{E} = (\\varepsilon - 1)\\varepsilon_0\\vec{E}, \\qquad \\sigma' = \\vec{P}_e\\cdot\\vec{n}$$",
    meaning: "Momen lưỡng cực điện $\\vec{p}_e = q\\vec{l}$ hướng từ $-q$ sang $+q$. Mật độ điện mặt liên kết trên mặt điện môi bằng hình chiếu của $\\vec{P}_e$ lên pháp tuyến ngoài.",
    trap: "Chú ý $\\vec{P}_e$ hướng từ mặt tích điện liên kết âm sang mặt tích điện liên kết dương."
  },
  {
    id: "f-07",
    chapter: 4,
    chapterTitle: "Chương 4: Dòng điện & Từ trường",
    title: "Định luật Biot–Savart–Laplace & Dây dẫn thẳng",
    formula: "$$d\\vec{B} = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I\\,d\\vec{l}\\times\\vec{r}}{r^3}, \\qquad B_{\\text{đoạn}} = \\frac{\\mu_0\\mu I}{4\\pi d}(\\sin\\alpha_1 + \\sin\\alpha_2)$$",
    meaning: "Dây thẳng dài vô hạn ($\\alpha_1 = \\alpha_2 = 90^\\circ$): $B = \\dfrac{\\mu_0\\mu I}{2\\pi d}$.",
    trap: "Kiểm tra kỹ đề cho **đoạn dây hữu hạn** hay **dây dài vô hạn** để tránh nhầm hệ số $\\sin\\alpha_1 + \\sin\\alpha_2$."
  },
  {
    id: "f-08",
    chapter: 4,
    chapterTitle: "Chương 4: Dòng điện & Từ trường",
    title: "Dòng điện tròn, Solenoid & Định lý Ampère",
    formula: "$$B_{\\text{tròn, tâm}} = \\frac{\\mu_0\\mu I}{2R}, \\qquad B_{\\text{solenoid}} = \\mu_0\\mu\\frac{N}{l}I, \\qquad \\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum I_i$$",
    meaning: "Trên trục vòng dây tròn cách tâm khoảng $h$: $B = \\dfrac{\\mu_0\\mu I R^2}{2(R^2 + h^2)^{3/2}}$. Định lý Ampère chứng tỏ từ trường là trường xoáy.",
    trap: "Cảm ứng từ tại **một đầu** ống solenoid dài bằng một nửa bên trong lòng ống: $B_{\\text{đầu}} = \\dfrac{1}{2}\\mu_0 n I$."
  },
  {
    id: "f-09",
    chapter: 4,
    chapterTitle: "Chương 4: Dòng điện & Từ trường",
    title: "Lực từ Ampère, Lực Lorentz & Quỹ đạo tròn",
    formula: "$$F_{\\text{Ampère}} = ILB\\sin\\alpha, \\qquad \\vec{F}_L = q(\\vec{v}\\times\\vec{B}), \\qquad R = \\frac{mv}{|q|B}$$",
    meaning: "Lực Lorentz luôn vuông góc mặt phẳng $(\\vec{v}, \\vec{B})$ nên **không sinh công**. Trong bộ lọc vận tốc ($\\vec{E}\\perp\\vec{B}$): $v = E/B$.",
    trap: "Khi hạt bay song song dây dẫn thẳng mang dòng $I$, chú ý $\\vec{B}$ vuông góc mặt phẳng chứa dây và điểm đó nên $\\vec{v}\\perp\\vec{B}$ ($\\sin 90^\\circ = 1$), KHÔNG phải $0$!"
  },
  {
    id: "f-10",
    chapter: 4,
    chapterTitle: "Chương 4: Dòng điện & Từ trường",
    title: "Hiệu ứng Hall & Định lý O-G đối với từ trường",
    formula: "$$U_H = \\frac{I B}{n |e| d}, \\qquad \\Phi_m = \\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0$$",
    meaning: "Hiệu điện thế Hall chỉ phụ thuộc độ dày $d$ (kích thước song song với $\\vec{B}$). Định lý O-G từ trường chứng tỏ không tồn tại từ tích độc lập, đường sức từ luôn khép kín.",
    trap: "Nhớ đổi độ dày $d$ từ $\\text{mm}$ sang $\\text{m}$ ($1\\text{ mm} = 10^{-3}\\text{ m}$) khi tính $U_H$."
  },
  {
    id: "f-11",
    chapter: 5,
    chapterTitle: "Chương 5: Cảm ứng điện từ",
    title: "Định luật Faraday–Lenz & Hiện tượng Tự cảm",
    formula: "$$\\mathcal{E}_c = -\\frac{d\\Phi_m}{dt}, \\qquad \\mathcal{E}_{tc} = -L\\frac{dI}{dt}, \\qquad L_{\\text{solenoid}} = \\mu_0\\mu\\frac{N^2 S}{l}$$",
    meaning: "Dấu trừ thể hiện định luật Lenz: dòng cảm ứng có chiều chống lại nguyên nhân sinh ra nó. Năng lượng từ trường ống dây: $W_m = \\dfrac{1}{2}LI^2$, mật độ $w_m = \\dfrac{B^2}{2\\mu_0\\mu}$.",
    trap: "Chú ý đơn vị Henry ($\\text{H}$): $L$ tỉ lệ với $N^2$, không phải $N$."
  },
  {
    id: "f-12",
    chapter: 6,
    chapterTitle: "Chương 6: Trường điện từ (Maxwell)",
    title: "Hai phương trình tích phân Maxwell",
    formula: "$$\\oint \\vec{E}\\cdot d\\vec{l} = -\\int \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}, \\qquad \\oint \\vec{H}\\cdot d\\vec{l} = \\int\\left(\\vec{j} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$$",
    meaning: "Luận điểm 1: từ trường biến thiên sinh điện trường xoáy. Luận điểm 2: điện trường biến thiên (dòng điện dịch $\\vec{j}_d = \\partial\\vec{D}/\\partial t$) sinh từ trường.",
    trap: "Dòng điện dịch tồn tại cả trong chân không và không gây tỏa nhiệt Joule–Lenz như dòng điện dẫn."
  }
];
