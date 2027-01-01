// Toàn bộ 25 câu Lý thuyết Tự luận Cuối kỳ PH1120 (theo đúng khung Đề cương idquiz.vn)
// Kết hợp barem chấm điểm từ Tự luận VLDC02.pdf và đối chiếu các đề thi cuối kỳ HUST.

window.THEORY_DATA = [
  // ==================== PHẦN 1: ĐIỆN (CÂU 1 - 10) ====================
  {
    id: "lt-01",
    number: 1,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Định luật Coulomb, điện trường & nguyên lý chồng chất",
    question: "Phát biểu định luật Coulomb. Định nghĩa điện trường. Nêu đặc điểm của véctơ cường độ điện trường. Phát biểu nguyên lý chồng chất điện trường.",
    examRef: "Nền tảng Chương 1 — Điện trường tĩnh",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Phát biểu định luật Coulomb",
        bullets: [
          "Lực tương tác tĩnh điện giữa hai điện tích điểm $q_1$ và $q_2$ đặt cách nhau khoảng $r$ trong môi trường đồng chất, đẳng hướng có hằng số điện môi $\\varepsilon$:",
          "**Phương:** Nằm trên đường thẳng nối hai điện tích $q_1$ và $q_2$.",
          "**Chiều:** Đẩy nhau nếu $q_1, q_2$ cùng dấu ($q_1 q_2 > 0$); hút nhau nếu $q_1, q_2$ trái dấu ($q_1 q_2 < 0$).",
          "**Độ lớn:** Tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách $r$, phụ thuộc môi trường xung quanh: $$F = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon}\\frac{|q_1 q_2|}{r^2} = k\\frac{|q_1 q_2|}{\\varepsilon r^2}$$ (với $\\varepsilon_0 = 8{,}85\\cdot 10^{-12}\\text{ F/m}$, $k = 9\\cdot 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$)."
        ]
      },
      {
        heading: "2. Định nghĩa điện trường",
        bullets: [
          "Điện trường là một **dạng vật chất** tồn tại trong không gian xung quanh điện tích và gắn liền với điện tích.",
          "Đặc trưng cơ bản của điện trường là gây ra **lực điện** tác dụng lên mọi vật tích điện khác đặt trong nó."
        ]
      },
      {
        heading: "3. Đặc điểm của véctơ cường độ điện trường tĩnh $\\vec{E}$",
        bullets: [
          "Định nghĩa: $\\vec{E} = \\dfrac{\\vec{F}}{q_0}$ (điện trường do điện tích điểm $Q$ gây ra tại điểm $M$ cách $Q$ khoảng $r$).",
          "**Điểm đặt:** Tại điểm $M$ đang xét.",
          "**Phương:** Trùng với phương lực điện tác dụng lên điện tích thử dương $q_0$ đặt tại $M$ (đường thẳng nối $Q$ và $M$).",
          "**Chiều:** Hướng **ra xa $Q$** nếu $Q > 0$; hướng **về phía $Q$** nếu $Q < 0$.",
          "**Độ lớn:** $$E = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon}\\frac{|Q|}{r^2} = k\\frac{|Q|}{\\varepsilon r^2} \\quad (\\text{đơn vị: V/m hay N/C})$$"
        ]
      },
      {
        heading: "4. Nguyên lý chồng chất điện trường",
        bullets: [
          "Véctơ cường độ điện trường tổng hợp tại điểm $M$ do một hệ điện tích điểm gây ra bằng **tổng các véctơ** cường độ điện trường do từng điện tích điểm gây ra tại $M$: $$\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\sum_{i=1}^{n} \\vec{E}_i$$"
        ]
      }
    ]
  },
  {
    id: "lt-02",
    number: 2,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Cách xác định $\\vec{E}$ & áp dụng (lưỡng cực, dây, vành, đĩa)",
    question: "Nêu cách xác định véctơ cường độ điện trường của điện tích điểm, hệ điện tích điểm phân bố gián đoạn và hệ điện tích phân bố liên tục. Áp dụng cho lưỡng cực điện, dây dẫn thẳng dài (vô hạn), vành tròn, đĩa tròn tích điện đều.",
    examRef: "Liên quan TL Câu 9 (lưỡng cực) & bài tập TL Câu 4, 5, 6",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Điện tích điểm $q$",
        bullets: [
          "Tại điểm $M$ xác định bởi véctơ vị trí $\\vec{r}$ hướng từ $q$ đến $M$: $$\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon}\\frac{q}{r^2}\\frac{\\vec{r}}{r}$$"
        ]
      },
      {
        heading: "2. Hệ điện tích điểm phân bố gián đoạn $q_1, q_2, \\dots, q_n$",
        bullets: [
          "Bước 1: Xác định véctơ $\\vec{E}_i$ do từng điện tích $q_i$ gây ra tại $M$ (chiều ra xa nếu $q_i > 0$, hướng vào nếu $q_i < 0$).",
          "Bước 2: Áp dụng nguyên lý chồng chất, cộng véctơ toàn bộ các thành phần: $$\\vec{E} = \\sum_{i=1}^{n} \\vec{E}_i = \\sum_{i=1}^{n} \\frac{1}{4\\pi\\varepsilon_0\\varepsilon}\\frac{q_i}{r_i^2}\\frac{\\vec{r}_i}{r_i}$$"
        ]
      },
      {
        heading: "3. Hệ điện tích phân bố liên tục",
        bullets: [
          "Chia vật tích điện thành vô số phần tử nhỏ mang điện tích $dq$ (xem như điện tích điểm: $dq = \\lambda\\,dl$, $\\sigma\\,dS$, hoặc $\\rho\\,dV$).",
          "Tính điện trường nguyên tố $d\\vec{E}$ rồi lấy tích phân trên toàn bộ vật: $$\\vec{E} = \\int d\\vec{E} = \\int \\frac{1}{4\\pi\\varepsilon_0\\varepsilon}\\frac{dq}{r^2}\\frac{\\vec{r}}{r}$$"
        ]
      },
      {
        heading: "4. Kết quả áp dụng cho 4 hệ kinh điển",
        bullets: [
          "**Lưỡng cực điện** ($+q, -q$ cách nhau $\\vec{l}$, momen $\\vec{p}_e = q\\vec{l}$ hướng từ $-q$ sang $+q$): Tổng quát $\\vec{E} = \\vec{E}_+ + \\vec{E}_-$. Khi $r \\gg l$: trên trục $E_{\\parallel} = \\dfrac{2k p_e}{\\varepsilon r^3}$ (cùng chiều $\\vec{p}_e$); trên trung trực $E_{\\perp} = \\dfrac{k p_e}{\\varepsilon r^3}$ (ngược chiều $\\vec{p}_e$).",
          "**Dây thẳng dài vô hạn** mật độ dài $\\lambda$, cách dây khoảng $r$: $$E = \\frac{|\\lambda|}{2\\pi\\varepsilon_0\\varepsilon r} \\quad (\\vec{E} \\perp \\text{dây})$$",
          "**Vành tròn bán kính $R$**, điện tích $Q$, trên trục cách tâm khoảng $x$: $$E = \\frac{k|Q|x}{\\varepsilon(R^2 + x^2)^{3/2}} \\quad (\\text{dọc trục; tại tâm } x = 0 \\Rightarrow E = 0)$$",
          "**Đĩa tròn bán kính $R$**, mật độ mặt $\\sigma$, trên trục cách tâm khoảng $x$: $$E = \\frac{|\\sigma|}{2\\varepsilon_0\\varepsilon}\\left(1 - \\frac{x}{\\sqrt{R^2 + x^2}}\\right) \\xrightarrow{R \\to \\infty} \\frac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$$"
        ]
      }
    ]
  },
  {
    id: "lt-03",
    number: 3,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Định lý Ostrogradski–Gauss (Điện trường) & 4 ứng dụng",
    question: "Phát biểu và chứng minh định lý Ostrogradski-Gauss (Định luật Gauss). Áp dụng cho trường hợp mặt cầu mang điện đều, mặt phẳng vô hạn mang điện đều, hai mặt phẳng mang điện tích đối nhau, mặt trụ thẳng dài vô hạn mang điện đều.",
    examRef: "TL Câu 1 (1,0đ) & TL Câu 2 (1,0đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 1 (1,0đ): Định nghĩa đường cảm ứng điện (0,25đ) · Chiều quy ước (0,25đ) · Công thức $\\Phi = \\int D\\,dS\\cos\\alpha$ (0,25đ) · Vẽ hình, tính ra $\\Phi = q$ (0,25đ).",
      "TL Câu 2 (1,0đ): Phát biểu định lý O-G (0,25đ) · Viết biểu thức (0,25đ) · Chứng minh $\\Phi = 0$ khi $q$ nằm ngoài mặt Gauss (0,50đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Đường cảm ứng điện & Điện thông (bổ trợ TL Câu 1)",
        bullets: [
          "**Đường cảm ứng điện:** Đường cong vẽ trong điện trường sao cho tiếp tuyến tại mỗi điểm trùng phương véctơ cảm ứng điện $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$; chiều quy ước trùng chiều $\\vec{D}$ (đi ra từ điện tích dương, đi vào điện tích âm).",
          "**Thông lượng cảm ứng điện (điện thông) qua mặt $(S)$:** $$\\Phi_e = \\int_{(S)} \\vec{D}\\cdot d\\vec{S} = \\int_{(S)} D\\,dS\\cos\\alpha$$",
          "**Qua mặt cầu bán kính $R$ bao quanh điện tích điểm $q$:** Trên mặt cầu $D = \\dfrac{|q|}{4\\pi R^2}$, $\\vec{D} \\parallel \\vec{n} \\implies \\Phi_e = \\pm D \\cdot 4\\pi R^2 = q$."
        ]
      },
      {
        heading: "2. Phát biểu & biểu thức định lý Ostrogradski–Gauss",
        bullets: [
          "**Phát biểu:** Điện thông (thông lượng cảm ứng điện) gửi qua một mặt kín $(S)$ bất kỳ bằng tổng đại số các điện tích nằm bên trong mặt kín đó.",
          "**Biểu thức:** $$\\Phi_e = \\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\sum_{i} q_i \\qquad \\left(\\text{Chân không: } \\oint_{(S)} \\vec{E}\\cdot d\\vec{S} = \\frac{1}{\\varepsilon_0}\\sum_i q_i\\right)$$"
        ]
      },
      {
        heading: "3. Chứng minh định lý O-G",
        bullets: [
          "**Trường hợp 1 ($q$ nằm trong mặt kín $S$):** Phần tử $dS$ nhìn từ $q$ dưới góc khối $d\\Omega = \\dfrac{dS\\cos\\alpha}{r^2} \\implies d\\Phi_e = \\dfrac{q}{4\\pi}d\\Omega$. Tích phân trên toàn mặt kín ($\\oint d\\Omega = 4\\pi$) cho $\\Phi_e = q$.",
          "**Trường hợp 2 ($q$ nằm ngoài mặt kín $S$ — trọng tâm TL Câu 2):** Vẽ hình nón nguyên tố đỉnh $q$ góc khối $d\\Omega$ cắt $(S)$ tại hai phần tử $dS_1$ (mặt vào, góc tù $\\alpha_1 > 90^\\circ \\Rightarrow d\\Phi_1 = -\\dfrac{q}{4\\pi}d\\Omega$) và $dS_2$ (mặt ra, góc nhọn $\\alpha_2 < 90^\\circ \\Rightarrow d\\Phi_2 = +\\dfrac{q}{4\\pi}d\\Omega$). Do đó $d\\Phi_1 + d\\Phi_2 = 0 \\implies \\Phi_e = 0$.",
          "**Hệ nhiều điện tích:** Áp dụng nguyên lý chồng chất thu được $\\Phi_e = \\sum q_{\\text{in}}$."
        ]
      },
      {
        heading: "4. Áp dụng cho 4 cấu hình đối xứng",
        bullets: [
          "**Mặt cầu bán kính $R$ mang điện đều $Q$:** Mặt Gauss cầu đồng tâm bán kính $r$: ngoài mặt cầu ($r > R$) $E = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}$; trong mặt cầu ($r < R$) $E = 0$.",
          "**Mặt phẳng vô hạn mang điện đều $\\sigma$:** Mặt Gauss hình trụ vuông góc mặt phẳng, hai đáy $\\Delta S$ đối xứng: $2D\\Delta S = \\sigma\\Delta S \\implies E = \\dfrac{|\\sigma|}{2\\varepsilon_0\\varepsilon}$ (điện trường đều, không phụ thuộc khoảng cách).",
          "**Hai mặt phẳng song song vô hạn mang điện trái dấu ($+\\sigma, -\\sigma$):** Trong khoảng giữa hai bản $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$; ở ngoài hai bản $E = 0$.",
          "**Mặt trụ thẳng dài vô hạn bán kính $R$, mật độ dài $\\lambda$:** Mặt Gauss trụ đồng trục bán kính $r$, dài $l$: ngoài trụ ($r > R$) $D\\cdot 2\\pi r l = \\lambda l \\implies E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r}$; trong trụ ($r < R$) $E = 0$."
        ]
      }
    ]
  },
  {
    id: "lt-04",
    number: 4,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Công lực tĩnh điện & chứng minh trường thế",
    question: "Tính công của lực tĩnh điện. Từ đó chứng tỏ trường tĩnh điện là một trường thế.",
    examRef: "TL Câu 4 (1,25đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 4 (1,25đ): Dẫn ra công thức tính công của lực tĩnh điện (1,0đ) · Giải thích tại sao trường tĩnh điện là trường thế (0,25đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Thiết lập công thức tính công của lực tĩnh điện",
        bullets: [
          "Xét điện tích điểm $q_0$ dịch chuyển từ $M$ đến $N$ (cách $q$ các khoảng $r_M, r_N$) trong điện trường của điện tích điểm $q$.",
          "Công nguyên tố trên đoạn dịch chuyển $d\\vec{s}$ (với $ds\\cos\\alpha = dr$ là hình chiếu lên phương bán kính): $$dA = \\vec{F}\\cdot d\\vec{s} = q_0\\vec{E}\\cdot d\\vec{s} = \\frac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r^2}\\,ds\\cos\\alpha = \\frac{q q_0}{4\\pi\\varepsilon_0\\varepsilon}\\frac{dr}{r^2}$$",
          "Công toàn phần khi dịch chuyển $q_0$ từ $M$ đến $N$: $$A_{MN} = \\int_{r_M}^{r_N} \\frac{q q_0}{4\\pi\\varepsilon_0\\varepsilon}\\frac{dr}{r^2} = \\frac{q q_0}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\frac{1}{r_M} - \\frac{1}{r_N}\\right)$$"
        ]
      },
      {
        heading: "2. Chứng tỏ trường tĩnh điện là trường thế",
        bullets: [
          "Mở rộng cho điện trường của hệ $n$ điện tích điểm $q_1, \\dots, q_n$ theo nguyên lý chồng chất: $$A_{MN} = \\sum_{i=1}^{n} \\frac{q_0 q_i}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\frac{1}{r_{iM}} - \\frac{1}{r_{iN}}\\right)$$",
          "Công của lực tĩnh điện **không phụ thuộc vào hình dạng đường đi**, mà chỉ phụ thuộc vị trí điểm đầu $M$ và điểm cuối $N$.",
          "Hệ quả: công dọc theo mọi đường cong kín bất kỳ đều bằng không: $$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = 0$$ Vậy **trường tĩnh điện là một trường thế**."
        ]
      }
    ]
  },
  {
    id: "lt-05",
    number: 5,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Thế năng, điện thế, hiệu điện thế & mặt đẳng thế",
    question: "Dẫn ra công thức tính thế năng của điện tích trong điện trường. Nêu định nghĩa, ý nghĩa của điện thế và hiệu điện thế. Nêu định nghĩa và các tính chất của mặt đẳng thế.",
    examRef: "TL Câu 6 (1,25đ) & TL Câu 8 (1,5đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 6 (1,25đ): Biểu thức thế năng hệ hai điện tích (0,50đ) · Chọn mốc thế năng (0,25đ) · Thế năng hệ điện tích điểm (0,25đ) · Định nghĩa thế năng trong điện trường bất kỳ (0,25đ).",
      "TL Câu 8 (1,5đ): Định nghĩa & ý nghĩa điện thế (0,50đ) · Điện thế hệ điện tích rời rạc (0,50đ) · Điện thế trong điện trường bất kỳ (0,50đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Thế năng của điện tích trong điện trường",
        bullets: [
          "Do lực tĩnh điện là lực thế, công bằng độ giảm thế năng: $A_{MN} = W_M - W_N = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r_M} - \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r_N} \\implies W(r) = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r} + C$.",
          "**Chọn mốc thế năng:** Quy ước ở vô cực $W_\\infty = 0 \\Rightarrow C = 0 \\Rightarrow W = \\dfrac{q q_0}{4\\pi\\varepsilon_0\\varepsilon r}$.",
          "**Hệ $n$ điện tích điểm:** $W = \\displaystyle\\sum_{i=1}^n \\frac{q_0 q_i}{4\\pi\\varepsilon_0\\varepsilon r_i}$.",
          "**Điện trường bất kỳ:** Thế năng $W_M$ của $q_0$ tại $M$ bằng công lực tĩnh điện dịch chuyển $q_0$ từ $M$ ra xa vô cực: $W_M = A_{M\\infty} = \\displaystyle\\int_M^\\infty q_0\\vec{E}\\cdot d\\vec{l}$."
        ]
      },
      {
        heading: "2. Điện thế và Hiệu điện thế",
        bullets: [
          "**Định nghĩa điện thế:** $V_M = \\dfrac{W_M}{q_0} = \\dfrac{A_{M\\infty}}{q_0}$ (đặc trưng cho điện trường về mặt năng lượng, không phụ thuộc $q_0$).",
          "**Ý nghĩa điện thế:** Về trị số bằng công lực tĩnh điện dịch chuyển $+1\\text{ C}$ từ điểm $M$ ra vô cực.",
          "**Công thức:** Hệ rời rạc $V_M = \\displaystyle\\sum_{i=1}^n \\frac{q_i}{4\\pi\\varepsilon_0\\varepsilon r_i}$; điện trường bất kỳ $V_M = \\displaystyle\\int_M^\\infty \\vec{E}\\cdot d\\vec{l}$.",
          "**Hiệu điện thế:** $U_{MN} = V_M - V_N = \\dfrac{A_{MN}}{q_0} = \\displaystyle\\int_M^N \\vec{E}\\cdot d\\vec{l}$ — về trị số bằng công lực tĩnh điện dịch chuyển $+1\\text{ C}$ từ $M$ đến $N$."
        ]
      },
      {
        heading: "3. Mặt đẳng thế và tính chất",
        bullets: [
          "**Định nghĩa:** Mặt đẳng thế là quỹ tích tất cả các điểm có cùng điện thế ($V = \\text{const}$).",
          "**Tính chất 1:** Các mặt đẳng thế **không bao giờ cắt nhau** (tại mỗi điểm chỉ có một giá trị điện thế duy nhất).",
          "**Tính chất 2:** Công lực tĩnh điện khi dịch chuyển điện tích **trên cùng một mặt đẳng thế** bằng không ($A = q(V_M - V_N) = 0$).",
          "**Tính chất 3:** Véctơ $\\vec{E}$ tại mọi điểm luôn **vuông góc** với mặt đẳng thế đi qua điểm đó và hướng theo chiều **giảm** của điện thế."
        ]
      }
    ]
  },
  {
    id: "lt-06",
    number: 6,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Mối liên hệ $\\vec{E} = -\\operatorname{grad} V$ & 3 ứng dụng",
    question: "Trình bày về mối liên hệ giữa cường độ điện trường và điện thế. Áp dụng cho hai mặt phẳng song song vô hạn mang điện đều, trái dấu; mặt cầu mang điện đều; mặt trụ thẳng dài vô hạn mang điện đều.",
    examRef: "TL Câu 7 (1,0đ) · Đề tham khảo PH1120-26 Mã đề 01 (Bài 1a)",
    barem: [
      "TL Câu 7 (1,0đ): Thiết lập $E_s = -dV/ds$ và phát biểu kết luận (0,50đ) · Viết $\\vec{E} = -\\operatorname{grad} V$ (0,25đ) · Suy ra $U = \\sigma d/(\\varepsilon_0\\varepsilon)$ (0,25đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Thiết lập mối liên hệ giữa $\\vec{E}$ và $V$",
        bullets: [
          "Xét dịch chuyển vô cùng nhỏ $d\\vec{s}$ của điện tích $q_0$: $dA = q_0\\vec{E}\\cdot d\\vec{s} = q_0 E_s\\,ds$, đồng thời $dA = -q_0\\,dV$.",
          "So sánh hai biểu thức: $$E_s = -\\frac{dV}{ds}, \\qquad \\vec{E} = -\\operatorname{grad} V = -\\left(\\frac{\\partial V}{\\partial x}\\vec{i} + \\frac{\\partial V}{\\partial y}\\vec{j} + \\frac{\\partial V}{\\partial z}\\vec{k}\\right)$$",
          "**Kết luận:** Hình chiếu của $\\vec{E}$ lên phương $s$ bằng độ giảm điện thế trên một đơn vị chiều dài theo phương đó; $\\vec{E}$ luôn vuông góc mặt đẳng thế và hướng theo chiều **giảm** điện thế."
        ]
      },
      {
        heading: "2. Ba trường hợp áp dụng",
        bullets: [
          "**Hai mặt phẳng song song vô hạn trái dấu ($+\\sigma, -\\sigma$, cách nhau $d$):** Điện trường đều $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$ nên $$U = V_1 - V_2 = \\int_0^d E\\,ds = E d = \\frac{\\sigma d}{\\varepsilon_0\\varepsilon} \\iff E = \\frac{V_1 - V_2}{d}$$",
          "**Mặt cầu bán kính $R$ mang điện đều $Q$:** Ngoài mặt cầu ($r > R$): $V = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r} \\Rightarrow E = -\\dfrac{dV}{dr} = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2}$. Trong mặt cầu ($r < R$): $V = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon R} = \\text{const} \\Rightarrow E = 0$.",
          "**Mặt trụ thẳng dài vô hạn mật độ dài $\\lambda$ ($r > R$):** $E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon r} \\implies V_A - V_B = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{r_B}{r_A}$, suy ra $V(r) = \\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{1}{r} + C$."
        ]
      }
    ]
  },
  {
    id: "lt-07",
    number: 7,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Vật dẫn cân bằng tĩnh điện & điện dung vật dẫn cô lập",
    question: "Nêu điều kiện cân bằng tĩnh điện và tính chất của vật dẫn tích điện. Nêu định nghĩa và công thức tính điện dung của vật dẫn cô lập.",
    examRef: "TL Câu 10 (1,0đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 10 (1,0đ): Nêu điều kiện cân bằng tĩnh điện (0,25đ) · Chứng tỏ điện tích chỉ phân bố trên bề mặt của vật dẫn (0,75đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Điều kiện cân bằng tĩnh điện của vật dẫn",
        bullets: [
          "Véctơ cường độ điện trường tại mọi điểm **bên trong** vật dẫn bằng không: $\\vec{E}_{\\text{trong}} = \\vec{0}$.",
          "Thành phần tiếp tuyến của $\\vec{E}$ trên bề mặt vật dẫn bằng không ($E_t = 0$), tức $\\vec{E}$ tại mọi điểm ngay sát bề mặt vật dẫn phải **vuông góc với bề mặt** ($\\vec{E} = \\vec{E}_n$, độ lớn $E = \\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}$)."
        ]
      },
      {
        heading: "2. Tính chất của vật dẫn tích điện cân bằng",
        bullets: [
          "**Vật dẫn là một khối đẳng thế** (mọi điểm bên trong và trên bề mặt có cùng điện thế $V = \\text{const}$).",
          "**Điện tích chỉ phân bố trên bề mặt ngoài (chứng minh cho TL Câu 10):** Xét mặt Gauss $(S)$ bất kỳ nằm hoàn toàn bên trong vật dẫn. Do $\\vec{E}_{\\text{trong}} = \\vec{0} \\Rightarrow \\vec{D} = \\vec{0}$ trên $(S)$, định lý O-G cho $\\sum q_{\\text{in}} = \\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = 0$. Vậy bên trong không có điện tích tự do; điện tích chỉ nằm trên bề mặt ngoài (tập trung dày hơn ở chỗ cong nhọn).",
          "**Lỗ rỗng trong vật dẫn (không có điện tích đặt trong lỗ):** Điện trường và điện tích trong lỗ rỗng và trên thành trong đều bằng $0$ (màn chắn tĩnh điện / lồng Faraday)."
        ]
      },
      {
        heading: "3. Điện dung của vật dẫn cô lập",
        bullets: [
          "**Định nghĩa:** Tỉ số không đổi giữa điện tích $Q$ và điện thế $V$ của một vật dẫn cô lập (đặt rất xa mọi vật khác).",
          "**Công thức:** $$C = \\frac{Q}{V} \\quad (\\text{đơn vị: Farad, F})$$ (Ví dụ quả cầu kim loại cô lập bán kính $R$: $C = 4\\pi\\varepsilon_0\\varepsilon R$.)"
        ]
      }
    ]
  },
  {
    id: "lt-08",
    number: 8,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Hiện tượng điện hưởng, tụ điện & điện dung tụ phẳng/trụ/cầu",
    question: "Định nghĩa hiện tượng điện hưởng. Thế nào là điện hưởng một phần, điện hưởng toàn phần? Định nghĩa tụ điện. Tính điện dung của tụ phẳng, tụ trụ, và tụ cầu.",
    examRef: "TL Câu 3 (1,25đ) · TL Câu 5 (1,0đ) · Đề PH1120-26 Mã đề 02 (Bài 1a)",
    barem: [
      "TL Câu 5 (1,0đ): Định nghĩa điện hưởng (0,25đ) · Hai phần tử tương ứng (0,25đ) · Định lý các phần tử tương ứng (0,25đ) · Điện hưởng một phần & toàn phần (0,25đ).",
      "TL Câu 3 (1,25đ): Định nghĩa tụ điện (0,25đ) · Điện dung tụ phẳng (0,50đ) · Điện dung tụ cầu (0,50đ)."
    ],
    note: "Đã hiệu đính lỗi thiếu hằng số $\\varepsilon_0$ và lỗi gõ mẫu số ở công thức tụ điện trụ trong PDF idquiz gốc (đúng là $C = \\frac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}$).",
    sections: [
      {
        heading: "1. Hiện tượng điện hưởng & Định lý các phần tử tương ứng",
        bullets: [
          "**Hiện tượng điện hưởng:** Xuất hiện các điện tích cảm ứng trái dấu trên bề mặt vật dẫn trung hòa điện khi đặt trong điện trường ngoài.",
          "**Hai phần tử tương ứng:** Hai phần tử diện tích $dS_1$ (trên vật mang điện) và $dS_2$ (trên vật bị điện hưởng) bị cắt bởi cùng một ống cảm ứng điện.",
          "**Định lý các phần tử tương ứng:** Điện tích trên hai phần tử tương ứng có độ lớn bằng nhau và trái dấu: $dq_1 = -dq_2$.",
          "**Điện hưởng một phần:** Chỉ một phần đường cảm ứng từ vật mang điện kết thúc trên vật bị điện hưởng ($|q'| < |q|$).",
          "**Điện hưởng toàn phần:** Toàn bộ đường cảm ứng từ vật mang điện kết thúc trên vật bị điện hưởng — vật ngoài bao bọc kín vật trong ($|q'| = |q|$)."
        ]
      },
      {
        heading: "2. Định nghĩa tụ điện",
        bullets: [
          "Tụ điện là hệ gồm hai vật dẫn (hai bản tụ) ngăn cách bởi lớp điện môi và ở trạng thái **điện hưởng toàn phần** (tích điện $+Q$ và $-Q$); điện dung $C = \\dfrac{Q}{U}$."
        ]
      },
      {
        heading: "3. Điện dung của 3 loại tụ điện",
        bullets: [
          "**Tụ điện phẳng** (diện tích $S$, khoảng cách $d$, điện môi $\\varepsilon$): $E = \\dfrac{Q}{\\varepsilon_0\\varepsilon S} \\Rightarrow U = Ed = \\dfrac{Qd}{\\varepsilon_0\\varepsilon S} \\implies$ $$C = \\frac{\\varepsilon_0\\varepsilon S}{d}$$",
          "**Tụ điện trụ** (hai mặt trụ đồng trục dài $l$, bán kính $R_1 < R_2$, điện môi $\\varepsilon$): Định lý O-G cho $E = \\dfrac{Q}{2\\pi\\varepsilon_0\\varepsilon l r} \\Rightarrow U = \\displaystyle\\int_{R_1}^{R_2} E\\,dr = \\frac{Q}{2\\pi\\varepsilon_0\\varepsilon l}\\ln\\frac{R_2}{R_1} \\implies$ $$C = \\frac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}$$",
          "**Tụ điện cầu** (hai mặt cầu đồng tâm bán kính $R_1 < R_2$, điện môi $\\varepsilon$): $E = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon r^2} \\Rightarrow U = \\dfrac{Q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right) \\implies$ $$C = \\frac{4\\pi\\varepsilon_0\\varepsilon R_1 R_2}{R_2 - R_1}$$"
        ]
      }
    ]
  },
  {
    id: "lt-09",
    number: 9,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Năng lượng tương tác, vật dẫn, tụ điện & mật độ $w_e$",
    question: "Chứng minh công thức tính năng lượng tương tác điện của hệ điện tích điểm, vật dẫn cô lập tích điện, năng lượng tụ điện phẳng và năng lượng điện trường.",
    examRef: "TL Câu 11 (1,0đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 11 (1,0đ): Công thức năng lượng tương tác hệ hai điện tích điểm + giải thích ký hiệu (0,25đ) · Suy ra năng lượng tụ phẳng (0,25đ) · Suy ra mật độ năng lượng điện trường (0,50đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Năng lượng tương tác của hệ điện tích điểm",
        bullets: [
          "Với hai điện tích điểm $q_1, q_2$ cách nhau $r_{12}$: $$W = \\frac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r_{12}} = \\frac{1}{2}(q_1 V_1 + q_2 V_2)$$ (với $V_1$ là điện thế do $q_2$ gây tại $q_1$; $V_2$ là điện thế do $q_1$ gây tại $q_2$).",
          "Mở rộng cho hệ $n$ điện tích điểm: $$W = \\frac{1}{2}\\sum_{i=1}^{n} q_i V_i$$"
        ]
      },
      {
        heading: "2. Năng lượng của vật dẫn cô lập tích điện",
        bullets: [
          "Chia vật dẫn đẳng thế $V$ thành các phần tử $dq$: $$W = \\frac{1}{2}\\int V\\,dq = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$$"
        ]
      },
      {
        heading: "3. Năng lượng tụ điện phẳng & Mật độ năng lượng điện trường",
        bullets: [
          "Tụ điện có hai bản $+Q$ (điện thế $V_1$) và $-Q$ (điện thế $V_2$), $U = V_1 - V_2$: $$W = \\frac{1}{2}\\big[QV_1 + (-Q)V_2\\big] = \\frac{1}{2}QU = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C}$$",
          "Thay $C = \\dfrac{\\varepsilon_0\\varepsilon S}{d}$ và $U = Ed$ (thể tích khoảng giữa hai bản $\\Delta V = Sd$): $$W = \\frac{1}{2}\\left(\\frac{\\varepsilon_0\\varepsilon S}{d}\\right)(Ed)^2 = \\left(\\frac{1}{2}\\varepsilon_0\\varepsilon E^2\\right)\\Delta V$$",
          "**Mật độ năng lượng điện trường:** $$w_e = \\frac{dW}{dV} = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\frac{1}{2}\\vec{E}\\cdot\\vec{D} \\quad (\\text{J/m}^3)$$ Năng lượng điện trường bất kỳ: $W = \\displaystyle\\int_{(V)} w_e\\,dV$."
        ]
      }
    ]
  },
  {
    id: "lt-10",
    number: 10,
    part: 1,
    partTitle: "Phần 1: Điện",
    shortTitle: "Phân cực điện môi, $\\vec{P}_e$, $\\sigma'$ & $\\vec{E}, \\vec{D}$ trong điện môi",
    question: "Sự phân cực điện môi là gì? Giải thích hiện tượng phân cực điện môi. Định nghĩa và công thức tính độ lớn của véctơ phân cực điện môi. Trình bày về mối liên hệ giữa véctơ phân cực điện môi và mật độ điện mặt của các điện tích liên kết. Nêu công thức tính cường độ điện trường và điện cảm trong điện môi.",
    examRef: "TL Câu 9 (1,25đ) & TL Câu 12 (1,5đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 9 (1,25đ): Định nghĩa lưỡng cực điện (0,25đ) · Hướng & độ lớn $\\vec{p}_e$ (0,25đ) · Phân cực phân tử không phân cực (0,50đ) · Giải thích lưỡng cực đàn hồi (0,25đ).",
      "TL Câu 12 (1,5đ): Hiện tượng phân cực điện môi (0,50đ) · Định nghĩa $\\vec{P}_e$ (0,25đ) · Mối liên hệ giữa $\\vec{P}_e$ và $\\sigma'$ (0,75đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Hiện tượng phân cực điện môi & Giải thích (kèm lưỡng cực đàn hồi)",
        bullets: [
          "**Khái niệm:** Là hiện tượng xuất hiện các **điện tích liên kết** trái dấu trên các bề mặt giới hạn của khối điện môi khi đặt trong điện trường ngoài (khi ngắt điện trường, điện tích liên kết biến mất).",
          "**Giải thích với điện môi phân tử phân cực:** Các phân tử đã có momen lưỡng cực tự nhiên $\\vec{p}_e = q\\vec{l}$ (hướng từ $-q$ sang $+q$); dưới tác dụng điện trường ngoài $\\vec{E}$, chúng chịu momen ngẫu lực quay định hướng dọc theo $\\vec{E}$.",
          "**Giải thích với điện môi phân tử không phân cực (TL Câu 9):** Trọng tâm điện tích dương và âm bị kéo lệch ngược chiều nhau thành lưỡng cực cảm ứng $\\vec{p}_e = \\varepsilon_0\\alpha\\vec{E}$. Lực hút nội phân tử kéo về tỉ lệ độ lệch $l$ giống lực đàn hồi lò xo $\\Rightarrow$ gọi là **lưỡng cực đàn hồi**."
        ]
      },
      {
        heading: "2. Véctơ phân cực điện môi $\\vec{P}_e$",
        bullets: [
          "**Định nghĩa:** Bằng tổng véctơ momen lưỡng cực điện của các phân tử trong một đơn vị thể tích chất điện môi: $$\\vec{P}_e = \\frac{\\sum \\vec{p}_{ei}}{\\Delta V} \\quad (\\text{C/m}^2)$$",
          "Với điện môi đồng chất, đẳng hướng, tuyến tính: $\\vec{P}_e = \\chi_e\\varepsilon_0\\vec{E} = (\\varepsilon - 1)\\varepsilon_0\\vec{E}$."
        ]
      },
      {
        heading: "3. Liên hệ giữa $\\vec{P}_e$ và mật độ điện mặt liên kết $\\sigma'$",
        bullets: [
          "Xét khối trụ điện môi song song $\\vec{P}_e$, đường sinh $l$, đáy $\\Delta S$ nghiêng góc $\\alpha = (\\vec{P}_e, \\vec{n})$: thể tích $\\Delta V = l\\,\\Delta S\\cos\\alpha$.",
          "Cân bằng tổng momen điện: $P_e\\Delta V = (\\sigma'\\Delta S)l \\implies P_e l\\Delta S\\cos\\alpha = \\sigma'\\Delta S l \\implies$ $$\\sigma' = P_e\\cos\\alpha = P_{en} = \\vec{P}_e\\cdot\\vec{n}$$"
        ]
      },
      {
        heading: "4. Điện trường và Điện cảm trong điện môi",
        bullets: [
          "Cường độ điện trường tổng hợp: $\\vec{E} = \\vec{E}_0 + \\vec{E}'$ (với điện môi đẳng hướng đồng nhất: $E = E_0 / \\varepsilon$).",
          "Véctơ điện cảm: tổng quát $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e$; với điện môi đẳng hướng $\\vec{D} = \\varepsilon_0(1 + \\chi_e)\\vec{E} = \\varepsilon_0\\varepsilon\\vec{E}$."
        ]
      }
    ]
  },

  // ==================== PHẦN 2: TỪ & TRƯỜNG ĐIỆN TỪ (CÂU 11 - 25) ====================
  {
    id: "lt-11",
    number: 11,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Véctơ mật độ dòng $\\vec{j}$, định luật Ohm vi phân & nguồn điện",
    question: "Nêu định nghĩa, đặc điểm, ý nghĩa vật lý của véctơ mật độ dòng điện. Chứng minh công thức định luật Ohm dạng vi phân. Tìm biểu thức suất điện động của nguồn điện trong trường hợp tổng quát.",
    examRef: "TL Câu 13 (1,0đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 13 (1,0đ): Thiết lập và công thức định luật Ohm dạng vi phân $\\vec{j} = \\sigma\\vec{E}$ (0,50đ) · Khái niệm và biểu thức suất điện động $\\mathcal{E} = \\oint \\vec{E}_l\\cdot d\\vec{l}$ (0,50đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Véctơ mật độ dòng điện $\\vec{j}$",
        bullets: [
          "**Định nghĩa & Ý nghĩa:** Đặc trưng cho dòng điện tại từng điểm trong không gian, có trị số bằng cường độ dòng điện chạy qua một đơn vị diện tích vuông góc với chiều dòng: $j = \\dfrac{dI}{dS_\\perp}$ ($\\text{A/m}^2$), hay $I = \\displaystyle\\int_{(S)} \\vec{j}\\cdot d\\vec{S}$.",
          "**Phương, chiều:** Cùng phương dòng điện, chiều theo chiều chuyển động của hạt mang điện dương."
        ]
      },
      {
        heading: "2. Chứng minh định luật Ohm dạng vi phân",
        bullets: [
          "Xét ống dòng hình trụ vô cùng nhỏ dài $dl$, tiết diện $dS$, điện trở suất $\\rho$ (điện dẫn suất $\\sigma = 1/\\rho$).",
          "Ta có $dR = \\rho\\dfrac{dl}{dS}$, $dU = E\\,dl$, $dI = j\\,dS$.",
          "Theo định luật Ohm: $dI = \\dfrac{dU}{dR} \\Rightarrow j\\,dS = \\dfrac{E\\,dl}{\\rho\\frac{dl}{dS}} \\Rightarrow j = \\dfrac{1}{\\rho}E = \\sigma E$.",
          "Dạng véctơ: $$\\vec{j} = \\sigma\\vec{E} = \\frac{1}{\\rho}\\vec{E}$$"
        ]
      },
      {
        heading: "3. Nguồn điện và Suất điện động tổng quát",
        bullets: [
          "**Nguồn điện:** Thiết bị tạo ra **lực lạ** $\\vec{F}_l$ (bản chất hóa học, cơ học, quang học...) đẩy hạt mang điện ngược chiều lực tĩnh điện bên trong nguồn để duy trì dòng điện lâu dài. Cường độ trường lực lạ: $\\vec{E}_l = \\dfrac{\\vec{F}_l}{q}$.",
          "**Suất điện động $\\mathcal{E}$:** Bằng công của lực lạ dịch chuyển $+1\\text{ C}$ đi một vòng kín dọc theo mạch: $$\\mathcal{E} = \\frac{A_l}{q} = \\oint_{(C)} \\vec{E}_l\\cdot d\\vec{l} = \\int_{(-)}^{(+)} \\vec{E}_l\\cdot d\\vec{l}$$"
        ]
      }
    ]
  },
  {
    id: "lt-12",
    number: 12,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Tương tác từ, định luật Ampère, từ trường & cảm ứng từ $\\vec{B}$",
    question: "Tương tác từ là gì? Nêu nội dung của định luật Ampere. Định nghĩa từ trường. Nêu đặc điểm của véctơ cảm ứng từ.",
    examRef: "Nền tảng Chương 4 · Định luật Biot–Savart–Laplace (TL Câu 14)",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Tương tác từ & Định luật Ampère",
        bullets: [
          "**Tương tác từ:** Lực tương tác hút hoặc đẩy giữa hai dòng điện, hai nam châm, hoặc giữa dòng điện và nam châm.",
          "**Định luật Ampère:** Lực từ $d\\vec{F}$ do phần tử dòng $I\\,d\\vec{l}$ tác dụng lên phần tử dòng $I_0\\,d\\vec{l}_0$ cách nhau $\\vec{r}$ trong môi trường độ từ thẩm $\\mu$: $$d\\vec{F} = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I_0\\,d\\vec{l}_0 \\times (I\\,d\\vec{l}\\times\\vec{r})}{r^3} \\qquad (\\mu_0 = 4\\pi\\cdot 10^{-7}\\text{ T}\\cdot\\text{m/A})$$"
        ]
      },
      {
        heading: "2. Định nghĩa từ trường",
        bullets: [
          "Từ trường là dạng vật chất tồn tại xung quanh dòng điện (hạt mang điện chuyển động) hoặc nam châm, gây ra lực từ tác dụng lên dòng điện, nam châm hay điện tích chuyển động khác đặt trong nó."
        ]
      },
      {
        heading: "3. Đặc điểm véctơ cảm ứng từ $d\\vec{B}$ (Biot–Savart–Laplace)",
        bullets: [
          "Biểu thức véctơ: $$d\\vec{B} = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I\\,d\\vec{l}\\times\\vec{r}}{r^3}$$",
          "**Gốc:** Tại điểm $M$ khảo sát.",
          "**Phương:** Vuông góc với mặt phẳng chứa phần tử dòng $I\\,d\\vec{l}$ và véctơ $\\vec{r}$.",
          "**Chiều:** Theo quy tắc tam diện thuận ($d\\vec{l}, \\vec{r}, d\\vec{B}$) hay quy tắc vặn đinh ốc quay từ $d\\vec{l}$ sang $\\vec{r}$.",
          "**Độ lớn:** $dB = \\dfrac{\\mu_0\\mu}{4\\pi}\\dfrac{I\\,dl\\sin\\theta}{r^2}$ (đơn vị Tesla, $\\text{T}$)."
        ]
      }
    ]
  },
  {
    id: "lt-13",
    number: 13,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Nguyên lý chồng chất từ trường — Dòng thẳng & Dòng tròn",
    question: "Phát biểu nguyên lý chồng chất từ trường. Áp dụng cho dòng điện thẳng, dòng điện tròn.",
    examRef: "TL Câu 14 (1,5đ) & TL Câu 15 (1,5đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 14 (1,5đ): Phát biểu, biểu thức Biot–Savart–Laplace & hình vẽ (0,50đ) · Công thức đoạn thẳng (0,75đ) · Dây thẳng dài vô hạn (0,25đ).",
      "TL Câu 15 (1,5đ): Công thức dòng tròn trên trục $\\vec{B} = \\frac{\\mu_0\\mu I\\vec{S}}{2\\pi(R^2+h^2)^{3/2}}$ (0,75đ) · Hình vẽ (0,25đ) · Giới hạn $h=0$ (0,25đ) · Giới hạn $h\\gg R$ (0,25đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Nguyên lý chồng chất từ trường",
        bullets: [
          "Véctơ cảm ứng từ tổng hợp tại điểm $M$ bằng tổng véctơ các cảm ứng từ do từng phần tử dòng điện hoặc từng dòng điện thành phần gây ra: $$\\vec{B} = \\int d\\vec{B}, \\qquad \\vec{B} = \\sum_{i=1}^{n} \\vec{B}_i$$"
        ]
      },
      {
        heading: "2. Áp dụng cho đoạn dòng điện thẳng & dây thẳng dài vô hạn",
        bullets: [
          "Với điểm $M$ cách dây khoảng vuông góc $r_0$, đặt $l = -r_0\\cot\\theta \\Rightarrow dl = \\dfrac{r_0\\,d\\theta}{\\sin^2\\theta}$, $r = \\dfrac{r_0}{\\sin\\theta}$:",
          "$$B = \\int_{\\theta_1}^{\\theta_2} \\frac{\\mu_0\\mu I}{4\\pi r_0}\\sin\\theta\\,d\\theta = \\frac{\\mu_0\\mu I}{4\\pi r_0}(\\cos\\theta_1 - \\cos\\theta_2) = \\frac{\\mu_0\\mu I}{4\\pi r_0}(\\sin\\varphi_1 + \\sin\\varphi_2)$$",
          "**Trường hợp dây thẳng dài vô hạn** ($\\theta_1 \\to 0, \\theta_2 \\to \\pi$): $$B = \\frac{\\mu_0\\mu I}{2\\pi r_0}$$"
        ]
      },
      {
        heading: "3. Áp dụng cho dòng điện tròn (bán kính $R$, trên trục cách tâm $h$)",
        bullets: [
          "Mỗi phần tử $I\\,d\\vec{l} \\perp \\vec{r}$ ($r = \\sqrt{R^2 + h^2}$). Do đối xứng trụ, thành phần vuông góc trục triệt tiêu, chỉ còn thành phần dọc trục $dB_\\parallel = dB\\dfrac{R}{r}$:",
          "$$B = \\oint \\frac{\\mu_0\\mu I R}{4\\pi r^3}\\,dl = \\frac{\\mu_0\\mu I R^2}{2(R^2 + h^2)^{3/2}} \\implies \\vec{B} = \\frac{\\mu_0\\mu I\\vec{S}}{2\\pi(R^2 + h^2)^{3/2}}$$",
          "**Giới hạn 1 — Tại tâm vòng dây ($h = 0$):** $B_0 = \\dfrac{\\mu_0\\mu I}{2R}$.",
          "**Giới hạn 2 — Rất xa vòng dây ($h \\gg R$):** $\\vec{B} \\approx \\dfrac{\\mu_0\\mu\\vec{p}_m}{2\\pi h^3}$ (với momen từ $\\vec{p}_m = I\\vec{S}$)."
        ]
      }
    ]
  },
  {
    id: "lt-14",
    number: 14,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Đường sức từ, từ thông & định lý O-G đối với từ trường",
    question: "Định nghĩa từ thông. Nêu nội dung định lý Ostrogradski-Gauss (Định luật Gauss) đối với từ trường.",
    examRef: "TL Câu 18 (1,25đ) · Đề PH1120-26 Mã đề 02 (Bài 2a)",
    barem: [
      "TL Câu 18 (1,25đ): Định nghĩa đường sức từ (0,25đ) · Khái niệm từ thông & ý nghĩa (0,50đ) · Phát biểu định lý O-G từ trường & viết công thức $\\Phi = \\oint \\vec{B}\\cdot d\\vec{S} = 0$ (0,50đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Đường sức từ (bổ trợ TL Câu 18)",
        bullets: [
          "Là những đường cong vẽ trong từ trường sao cho tiếp tuyến tại mỗi điểm trùng phương $\\vec{B}$ và chiều trùng chiều $\\vec{B}$. Đường sức từ luôn là các đường cong **khép kín** (hoặc kéo dài vô tận) và không cắt nhau."
        ]
      },
      {
        heading: "2. Định nghĩa và ý nghĩa của từ thông",
        bullets: [
          "Từ thông qua diện tích $(S)$ là thông lượng của véctơ cảm ứng từ $\\vec{B}$ gửi qua diện tích đó: $$\\Phi_m = \\int_{(S)} \\vec{B}\\cdot d\\vec{S} = \\int_{(S)} B\\,dS\\cos\\alpha \\quad (\\text{đơn vị: Weber, Wb})$$",
          "**Ý nghĩa vật lý:** Cho biết **số lượng đường sức từ xuyên qua diện tích $(S)$** nhiều hay ít."
        ]
      },
      {
        heading: "3. Định lý Ostrogradski–Gauss đối với từ trường",
        bullets: [
          "**Phát biểu:** Từ thông toàn phần gửi qua một mặt kín $(S)$ bất kỳ luôn bằng không.",
          "**Biểu thức:** $$\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\qquad (\\text{dạng vi phân: } \\operatorname{div}\\vec{B} = 0)$$",
          "**Ý nghĩa vật lý:** Trong tự nhiên **không tồn tại từ tích (đơn cực từ) độc lập**; đường sức từ luôn khép kín (bao nhiêu đường sức đi vào mặt kín thì bấy nhiêu đường sức đi ra)."
        ]
      }
    ]
  },
  {
    id: "lt-15",
    number: 15,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Định lý Ampère dòng toàn phần — Cuộn xuyến & Solenoid",
    question: "Chứng minh định lý Ampere về dòng điện toàn phần. Áp dụng cho cuộn dây hình xuyến, bên trong ống dây điện thẳng dài vô hạn.",
    examRef: "TL Câu 16 (1,5đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 16 (1,5đ): Phát biểu & viết biểu thức định lý Ampère (0,50đ) · Ý nghĩa (0,25đ) · Cảm ứng từ cuộn dây hình xuyến (0,50đ) · Cảm ứng từ ống dây thẳng dài (0,25đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Phát biểu, Biểu thức & Ý nghĩa định lý Ampère",
        bullets: [
          "**Phát biểu:** Lưu số của véctơ cường độ từ trường $\\vec{H}$ dọc theo một đường cong kín $(C)$ bất kỳ bằng tổng đại số các cường độ dòng điện xuyên qua diện tích giới hạn bởi $(C)$: $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_{i} I_i$$",
          "**Ý nghĩa:** Lưu số dọc đường cong kín khác không chứng tỏ **từ trường là một trường xoáy** (khác điện trường tĩnh là trường thế)."
        ]
      },
      {
        heading: "2. Chứng minh định lý Ampère",
        bullets: [
          "Với một dòng thẳng dài vô hạn $I$: $H = \\dfrac{I}{2\\pi r}$ và $dl\\cos\\alpha = r\\,d\\varphi$.",
          "Nếu $(C)$ bao quanh $I$ theo chiều thuận: $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_0^{2\\pi} \\frac{I}{2\\pi r}r\\,d\\varphi = I$ (ngược chiều cho $-I$; không bao quanh thì $\\Delta\\varphi = 0 \\Rightarrow$ bằng $0$).",
          "Áp dụng nguyên lý chồng chất cho nhiều dòng điện $I_k$: $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\sum_k I_k$."
        ]
      },
      {
        heading: "3. Áp dụng cho cuộn dây hình xuyến & ống dây thẳng dài",
        bullets: [
          "**Cuộn dây hình xuyến** ($N$ vòng, bán kính trung bình $R$, dòng $I$, lõi $\\mu$): Chọn đường cong tròn đồng tâm bán kính $R$ trong lòng xuyến: $$H\\cdot 2\\pi R = N I \\implies H = \\frac{NI}{2\\pi R} \\implies B = \\frac{\\mu_0\\mu N I}{2\\pi R}$$",
          "**Ống dây thẳng dài vô hạn (solenoid)** (mật độ $n_0 = N/l$ vòng/m): Giới hạn cuộn xuyến khi $R \\to \\infty$ (hoặc đường cong Ampère hình chữ nhật): $$H = n_0 I \\implies B = \\mu_0\\mu n_0 I$$"
        ]
      }
    ]
  },
  {
    id: "lt-16",
    number: 16,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Lực từ Ampère, khung dây trong từ trường đều & công lực từ",
    question: "Nêu đặc điểm của lực từ (lực Ampere). Trình bày về tác dụng của từ trường đều lên một mạch điện kín. Tính công của lực từ.",
    examRef: "Đề cương lý thuyết Chương 4 (mới bổ sung đầy đủ từ idquiz)",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Đặc điểm của lực từ Ampère",
        bullets: [
          "Lực từ tác dụng lên phần tử dòng điện $I\\,d\\vec{l}$ trong từ trường $\\vec{B}$: $$d\\vec{F} = I\\,d\\vec{l}\\times\\vec{B}$$",
          "**Điểm đặt:** Tại trung điểm phần tử $I\\,d\\vec{l}$.",
          "**Phương:** Vuông góc với mặt phẳng chứa $I\\,d\\vec{l}$ và $\\vec{B}$.",
          "**Chiều:** Theo quy tắc bàn tay trái (hoặc tam diện thuận $d\\vec{l}, \\vec{B}, d\\vec{F}$).",
          "**Độ lớn:** $dF = I\\,dl\\,B\\sin(d\\vec{l}, \\vec{B})$ (với đoạn dây thẳng dài $L$: $F = ILB\\sin\\alpha$)."
        ]
      },
      {
        heading: "2. Tác dụng của từ trường đều lên mạch điện kín",
        bullets: [
          "Xét khung dây chữ nhật $MNPQ$ mang dòng $I$ trong từ trường đều $\\vec{B}$: tổng hợp lực bằng không ($\\sum \\vec{F}_i = \\vec{0}$) nhưng các lực trên hai cạnh đối tạo thành một **ngẫu lực từ** có momen: $$\\vec{M} = \\vec{p}_m \\times \\vec{B} \\quad (\\vec{p}_m = I\\vec{S}\\text{ là momen từ của khung})$$",
          "Ngẫu lực làm khung quay về vị trí cân bằng bền sao cho $\\vec{p}_m \\uparrow\\uparrow \\vec{B}$ (mặt phẳng khung vuông góc với đường sức từ)."
        ]
      },
      {
        heading: "3. Công của lực từ khi dịch chuyển mạch điện kín $(C)$",
        bullets: [
          "Trên một phần tử $I\\,d\\vec{l}$ dịch chuyển đoạn $d\\vec{x}$: $$d^2A = d\\vec{F}\\cdot d\\vec{x} = (I\\,d\\vec{l}\\times\\vec{B})\\cdot d\\vec{x} = I(d\\vec{x}\\times d\\vec{l})\\cdot\\vec{B} = I\\,\\vec{B}\\cdot d\\vec{S} = I\\,d\\Phi_m$$",
          "Tích phân trên toàn mạch kín $(C)$: $$dA = I\\,d\\Phi_m \\implies A = I(\\Phi_{m2} - \\Phi_{m1}) = I\\,\\Delta\\Phi_m$$"
        ]
      }
    ]
  },
  {
    id: "lt-17",
    number: 17,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Lực Lorentz & chuyển động hạt tích điện trong từ trường đều",
    question: "Nêu đặc điểm của lực Lorentz. Nêu kết quả khảo sát chuyển động của hạt tích điện trong từ trường đều (xét cả trường hợp hạt mang điện bay vào từ trường theo phương không vuông góc với đường sức từ trường đều).",
    examRef: "TL Câu 17 (1,5đ) · Đề PH1120-26 Mã đề 01 (Bài 2a)",
    barem: [
      "TL Câu 17 (1,5đ): $\\vec{F}_L = q\\vec{v}\\times\\vec{B} = m\\frac{d\\vec{v}}{dt}$ (0,25đ) · Giải hệ tìm $v_x, v_y, v_z$ với $\\omega = |q|B/m$ (0,25đ) · Điều kiện đầu (0,25đ) · Tích phân tìm $x(t), y(t)$ & quỹ đạo $x^2+y^2=R^2$ (0,50đ) · Kết luận đường tròn $R = mv/(|q|B)$ (0,25đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Đặc điểm của lực Lorentz",
        bullets: [
          "Biểu thức: $\\vec{F}_L = q(\\vec{v}\\times\\vec{B})$.",
          "**Phương:** Luôn vuông góc với mặt phẳng chứa $\\vec{v}$ và $\\vec{B}$.",
          "**Chiều:** Theo quy tắc bàn tay trái (hoặc tam diện thuận với $q > 0$, ngược lại với $q < 0$).",
          "**Độ lớn:** $F_L = |q|vB\\sin(\\vec{v}, \\vec{B})$.",
          "**Công:** Vì $\\vec{F}_L \\perp \\vec{v}$ nên $dA = \\vec{F}_L\\cdot\\vec{v}\\,dt = 0$ — lực từ Lorentz **không sinh công**, không làm đổi độ lớn vận tốc (động năng) mà chỉ làm đổi hướng chuyển động."
        ]
      },
      {
        heading: "2. Hạt bay vuông góc với từ trường đều ($\\alpha = 90^\\circ$)",
        bullets: [
          "Chọn $\\vec{B} = (0, 0, B)$ dọc $Oz$, phương trình động lực học $m\\dfrac{d\\vec{v}}{dt} = q(\\vec{v}\\times\\vec{B})$ cho $m\\dot{v}_x = qBv_y$, $m\\dot{v}_y = -qBv_x$, $\\dot{v}_z = 0$.",
          "Đặt $\\omega = \\dfrac{|q|B}{m}$, giải hệ với điều kiện đầu $v_{0x} = v, v_{0y} = v_{0z} = 0$ thu được: $$x(t) = R\\sin(\\omega t), \\quad y(t) = R\\cos(\\omega t), \\quad z(t) = 0 \\implies x^2 + y^2 = R^2$$",
          "**Kết luận:** Quỹ đạo là **đường tròn đều** trong mặt phẳng vuông góc $\\vec{B}$ với bán kính $R = \\dfrac{mv}{|q|B}$ và chu kỳ $T = \\dfrac{2\\pi m}{|q|B}$ (không phụ thuộc $v$)."
        ]
      },
      {
        heading: "3. Hạt bay xiên góc với từ trường đều ($\\alpha \\neq 90^\\circ$)",
        bullets: [
          "Phân tích $\\vec{v} = \\vec{v}_\\parallel + \\vec{v}_\\perp$ với $v_\\parallel = v\\cos\\alpha$ (dọc $\\vec{B}$, thẳng đều) và $v_\\perp = v\\sin\\alpha$ (vuông góc $\\vec{B}$, tròn đều).",
          "**Quỹ đạo là đường đinh ốc (xoắn ốc)** với: $$R = \\frac{mv\\sin\\alpha}{|q|B}, \\qquad T = \\frac{2\\pi m}{|q|B}, \\qquad h = v_\\parallel T = \\frac{2\\pi mv\\cos\\alpha}{|q|B}$$"
        ]
      }
    ]
  },
  {
    id: "lt-18",
    number: 18,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Cảm ứng điện từ, Faraday–Lenz, Tự cảm & Hiệu ứng bề mặt",
    question: "Định nghĩa hiện tượng cảm ứng điện từ. Nêu nội dung các định luật về hiện tượng cảm ứng điện từ. Hiện tượng tự cảm là gì? Nêu định nghĩa, công thức tính độ tự cảm; công thức tính suất điện động tự cảm. Giải thích định tính hiệu ứng bề mặt.",
    examRef: "TL Câu 19 (1,5đ) & TL Câu 20 (1,5đ) trong Tự luận VLDC02.pdf",
    barem: [
      "TL Câu 19 (1,5đ): Định nghĩa cảm ứng điện từ (0,50đ) · Phát biểu định luật Lenz (0,50đ) · Thiết lập $\\mathcal{E}_c = -d\\Phi/dt$ (0,50đ).",
      "TL Câu 20 (1,5đ): Định nghĩa tự cảm (0,25đ) · Thiết lập $\\mathcal{E}_{tc} = -L\\frac{dI}{dt}$ (0,50đ) · Độ tự cảm ống dây $L = \\mu_0\\mu\\frac{N^2 S}{l}$ (0,50đ) · Ví dụ ứng dụng (0,25đ)."
    ],
    note: "",
    sections: [
      {
        heading: "1. Hiện tượng cảm ứng điện từ & Hai định luật",
        bullets: [
          "**Định nghĩa:** Khi từ thông qua một mạch kín biến thiên theo thời gian, trong mạch xuất hiện dòng điện cảm ứng (do suất điện động cảm ứng sinh ra).",
          "**Định luật Lenz:** Dòng điện cảm ứng có chiều sao cho từ trường do nó sinh ra có tác dụng **chống lại nguyên nhân đã sinh ra nó**.",
          "**Định luật Faraday–Lenz** (từ bảo toàn năng lượng $dA_{\\text{ng}} = -I\\,d\\Phi_m = \\mathcal{E}_c I\\,dt$): $$\\mathcal{E}_c = -\\frac{d\\Phi_m}{dt} \\quad \\left(N\\text{ vòng dây: } \\mathcal{E}_c = -N\\frac{d\\Phi_m}{dt}\\right)$$"
        ]
      },
      {
        heading: "2. Hiện tượng tự cảm, Độ tự cảm $L$ & Suất điện động tự cảm",
        bullets: [
          "**Hiện tượng tự cảm:** Là hiện tượng cảm ứng điện từ xảy ra trong chính một mạch điện do sự biến thiên của dòng điện trong mạch đó gây ra.",
          "**Độ tự cảm $L$:** $L = \\dfrac{\\Phi}{I}$ (đơn vị Henry, $\\text{H}$), chỉ phụ thuộc hình dạng, kích thước mạch và độ từ thẩm $\\mu$.",
          "**Suất điện động tự cảm:** $\\mathcal{E}_{tc} = -\\dfrac{d\\Phi}{dt} = -L\\dfrac{dI}{dt}$.",
          "**Độ tự cảm ống dây thẳng dài** ($N$ vòng, chiều dài $l$, tiết diện $S$, lõi $\\mu$): $$\\Phi = NBS = \\left(\\mu_0\\mu\\frac{N^2 S}{l}\\right)I \\implies L = \\mu_0\\mu\\frac{N^2 S}{l} = \\mu_0\\mu n_0^2 V$$",
          "*Ứng dụng:* Cuộn lọc nguồn, chấn lưu đèn huỳnh quang, mạch dao động $LC$, bếp từ, hệ thống đánh lửa bugi."
        ]
      },
      {
        heading: "3. Giải thích định tính hiệu ứng bề mặt (Skin effect)",
        bullets: [
          "Khi dòng điện xoay chiều tần số cao chạy trong dây dẫn trụ đặc, từ trường biến thiên bên trong lõi sinh ra các dòng điện xoáy tự cảm **ngược chiều** dòng chính ở gần tâm dây và **cùng chiều** ở sát vỏ ngoài.",
          "Kết quả mật độ dòng điện bị dồn ra lớp bề mặt ngoài dây dẫn, làm giảm tiết diện hiệu dụng và **tăng điện trở** (tăng tổn hao nhiệt). Tần số càng cao hiệu ứng càng mạnh, nên mạch cao tần thường dùng ống đồng rỗng hoặc dây bện nhiều sợi nhỏ."
        ]
      }
    ]
  },
  {
    id: "lt-19",
    number: 19,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Năng lượng từ trường mạch $L$ & mật độ năng lượng $w_m$",
    question: "Dẫn ra công thức tính năng lượng từ trường của mạch điện có độ tự cảm L, năng lượng của từ trường bất kỳ.",
    examRef: "Đề cương lý thuyết Chương 5",
    barem: [],
    note: "Đã hiệu đính lỗi thiếu mẫu $\\mu_0\\mu$ ở dòng cuối Câu 19 trong PDF idquiz gốc (đúng là $W_m = \\frac{B^2}{2\\mu_0\\mu}\\Delta V$).",
    sections: [
      {
        heading: "1. Năng lượng từ trường của mạch có độ tự cảm $L$",
        bullets: [
          "Trong mạch nguồn $\\mathcal{E}_0$, điện trở $R$, cuộn cảm $L$, định luật Kirchhoff II cho: $$\\mathcal{E}_0 - L\\frac{di}{dt} = R i$$",
          "Nhân hai vế với $i\\,dt$: $\\mathcal{E}_0 i\\,dt = Ri^2\\,dt + Li\\,di$. Phần công nguồn $dW_m = Li\\,di$ chuyển hóa thành năng lượng từ trường tích lũy trong cuộn dây.",
          "Tích phân khi dòng tăng từ $0$ đến $I$: $$W_m = \\int_0^I L i\\,di = \\frac{1}{2}L I^2$$"
        ]
      },
      {
        heading: "2. Mật độ năng lượng & Năng lượng từ trường bất kỳ",
        bullets: [
          "Xét ống dây thẳng dài có $L = \\mu_0\\mu\\dfrac{N^2 S}{l}$, $B = \\mu_0\\mu\\dfrac{N}{l}I$, thể tích lòng ống $\\Delta V = Sl$: $$W_m = \\frac{1}{2}\\left(\\mu_0\\mu\\frac{N^2 S}{l}\\right)I^2 = \\frac{1}{2\\mu_0\\mu}\\left(\\mu_0\\mu\\frac{N}{l}I\\right)^2 (Sl) = \\left(\\frac{B^2}{2\\mu_0\\mu}\\right)\\Delta V$$",
          "**Mật độ năng lượng từ trường:** $$w_m = \\frac{B^2}{2\\mu_0\\mu} = \\frac{1}{2}\\vec{B}\\cdot\\vec{H} = \\frac{1}{2}\\mu_0\\mu H^2 \\quad (\\text{J/m}^3)$$",
          "**Năng lượng của từ trường bất kỳ trong thể tích $(V)$:** $$W_m = \\int_{(V)} w_m\\,dV = \\int_{(V)} \\frac{B^2}{2\\mu_0\\mu}\\,dV$$"
        ]
      }
    ]
  },
  {
    id: "lt-20",
    number: 20,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Sự từ hóa, phân loại vật liệu từ & hiệu ứng nghịch từ",
    question: "Sự từ hóa là gì? Phân biệt các loại vật liệu từ. Nêu đặc điểm của mômen từ và mômen động lượng của nguyên tử. Giải thích hiệu ứng nghịch từ.",
    examRef: "Đề cương lý thuyết Chương 4/5 — Vật liệu từ",
    barem: [],
    note: "Đã hiệu đính phần giải thích hiệu ứng nghịch từ trong PDF idquiz gốc (bản gốc mô tả nhầm sang phản sắt từ; đúng là do tuế sai Larmor tạo momen từ cảm ứng ngược chiều $\\vec{B}_0$).",
    sections: [
      {
        heading: "1. Sự từ hóa & Phân loại 3 vật liệu từ",
        bullets: [
          "**Sự từ hóa:** Hiện tượng vật liệu đặt trong từ trường ngoài $\\vec{B}_0$ sinh ra từ trường phụ $\\vec{B}'$, làm cảm ứng từ tổng hợp $\\vec{B} = \\vec{B}_0 + \\vec{B}'$.",
          "**Chất nghịch từ** ($\\mu < 1$, $\\chi_m < 0$ rất nhỏ): $\\vec{B}'$ ngược chiều $\\vec{B}_0 \\Rightarrow B < B_0$ (Bi, Cu, Ag, nước).",
          "**Chất thuận từ** ($\\mu > 1$, $\\chi_m > 0$ rất nhỏ): $\\vec{B}'$ cùng chiều $\\vec{B}_0 \\Rightarrow B > B_0$ (Al, Pt, $\\text{O}_2$).",
          "**Chất sắt từ** ($\\mu \\gg 1$, cỡ $10^2 \\div 10^5$): $\\vec{B}'$ cùng chiều và lớn hơn rất nhiều so với $\\vec{B}_0$ (Fe, Co, Ni)."
        ]
      },
      {
        heading: "2. Momen từ & Momen động lượng nguyên tử",
        bullets: [
          "Electron chuyển động trên quỹ đạo (và tự quay spin) tạo nên **momen từ $\\vec{p}_m$** (xác định theo chiều dòng điện) và **momen động lượng $\\vec{L}$** (xác định theo chiều chuyển động electron).",
          "Liên hệ quỹ đạo: $$\\vec{p}_m = -\\frac{|e|}{2m_e}\\vec{L}$$ Do electron mang điện âm, $\\vec{p}_m$ và $\\vec{L}$ luôn **ngược chiều nhau**."
        ]
      },
      {
        heading: "3. Giải thích hiệu ứng nghịch từ",
        bullets: [
          "Khi đặt nguyên tử vào từ trường ngoài $\\vec{B}_0$, lực Lorentz tác dụng lên các electron quỹ đạo làm biến đổi chuyển động của chúng (xuất hiện chuyển động tuế sai Larmor với tần số $\\omega_L = \\dfrac{|e|B_0}{2m_e}$).",
          "Theo định luật Lenz, chuyển động phụ này luôn sinh ra một **momen từ cảm ứng $\\Delta\\vec{p}_m$ ngược chiều với $\\vec{B}_0$**, tạo từ trường phụ $\\vec{B}'$ chống lại $\\vec{B}_0$. Hiệu ứng xảy ra ở mọi chất nhưng chỉ biểu hiện rõ ở chất nghịch từ (vốn không có momen từ tự phát)."
        ]
      }
    ]
  },
  {
    id: "lt-21",
    number: 21,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Véctơ từ độ, nghịch/thuận từ, sắt từ (Curie, từ trễ, Ferit) & thuyết Weiss",
    question: "Nêu đặc điểm của véctơ từ độ. Giải thích định tính hiện tượng nghịch từ và thuận từ. Nêu các tính chất của vật liệu sắt từ (nhiệt độ Curie, hiện tượng từ trễ, Ferit từ). Trình bày sơ lược về thuyết miền từ hóa tự nhiên.",
    examRef: "Đề cương lý thuyết — Vật liệu từ & Sắt từ",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Đặc điểm véctơ từ độ $\\vec{J}$ (hay $\\vec{M}$)",
        bullets: [
          "Là đại lượng véctơ đặc trưng cho mức độ từ hóa của vật liệu, bằng tổng véctơ momen từ trong một đơn vị thể tích: $$\\vec{J} = \\frac{\\sum \\vec{p}_{mi}}{\\Delta V} \\quad (\\text{A/m})$$",
          "Với chất thuận/nghịch từ đẳng hướng: $\\vec{J} = \\chi_m\\vec{H}$ (cùng chiều $\\vec{H}$ nếu thuận từ $\\chi_m > 0$, ngược chiều nếu nghịch từ $\\chi_m < 0$); cảm ứng từ $\\vec{B} = \\mu_0(\\vec{H} + \\vec{J}) = \\mu_0\\mu\\vec{H}$."
        ]
      },
      {
        heading: "2. Giải thích định tính thuận từ và nghịch từ",
        bullets: [
          "**Thuận từ:** Nguyên tử có momen từ riêng $\\neq 0$, bình thường định hướng hỗn loạn do chuyển động nhiệt (tổng bằng $0$). Khi có $\\vec{B}_0$, các momen từ quay định hướng **cùng chiều** $\\vec{B}_0$ (lấn át hiệu ứng nghịch từ yếu).",
          "**Nghịch từ:** Nguyên tử không có momen từ tự phát; khi có $\\vec{B}_0$ chỉ xuất hiện hiệu ứng cảm ứng Larmor tạo từ trường phụ nhỏ **ngược chiều** $\\vec{B}_0$."
        ]
      },
      {
        heading: "3. Tính chất vật liệu sắt từ & Thuyết miền từ hóa tự nhiên (Weiss)",
        bullets: [
          "**Nhiệt độ Curie ($T_C$):** Khi nung nóng vượt quá $T_C$ (ví dụ sắt $\\approx 770^\\circ\\text{C}$), vật liệu sắt từ mất tính sắt từ và chuyển sang trạng thái **thuận từ**.",
          "**Hiện tượng từ trễ (hysteresis):** Khi giảm $H$ từ bão hòa về $0$, độ từ hóa không về $0$ mà còn giữ lại **từ dư** ($B_r \\neq 0$); muốn khử từ phải đặt từ trường ngược bằng **lực kháng từ $H_c$**, tạo thành chu trình từ trễ khép kín.",
          "**Ferit từ:** Vật liệu gốm sắt từ (oxit sắt + kim loại), có điện trở suất rất lớn (gần như cách điện) nên giảm tối đa tổn hao dòng điện xoáy ở tần số cao.",
          "**Thuyết miền từ hóa tự nhiên (Đômen Weiss):** Dưới $T_C$, tương tác nội tại tự sắp xếp các spin song song bão hòa trong từng vùng vi mô gọi là **đômen**. Khi $H = 0$, các đômen hướng hỗn loạn nên tổng momen bằng $0$. Khi đặt từ trường ngoài nhỏ, các đômen thuận chiều $\\vec{H}$ lớn lên và quay theo $\\vec{H}$, tạo từ hóa cực mạnh."
        ]
      }
    ]
  },
  {
    id: "lt-22",
    number: 22,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Hai luận điểm Maxwell — Pt Maxwell–Faraday & Maxwell–Ampère",
    question: "Nêu định nghĩa và đặc điểm của điện trường xoáy. Phát biểu luận điểm I của Maxwell. Thành lập phương trình Maxwell-Faraday. Nêu định nghĩa và biểu thức của dòng điện dịch. Phát biểu luận điểm II của Maxwell. Thành lập phương trình Maxwell-Ampere.",
    examRef: "TL Câu 21 (1,25đ) · TL Câu 22 (1,25đ) · Đề thi thật HK 2023.2 (Câu 17) & HK 2024.1 (Câu 16)",
    barem: [
      "TL Câu 21 (1,25đ): Luận điểm I (0,25đ) · Phân biệt điện trường tĩnh & xoáy (0,50đ) · Thiết lập pt Maxwell–Faraday (0,50đ).",
      "TL Câu 22 (1,25đ): Luận điểm II (0,25đ) · Khái niệm dòng điện dịch (0,25đ) · So sánh dòng dịch & dòng dẫn (0,25đ) · Thiết lập pt Maxwell–Ampère (0,50đ).",
      "Đề thi thật HK 2023.2 & HK 2024.1 (4,0đ): Yêu cầu suy ra thêm DẠNG VI PHÂN bằng định lý Stokes và phát biểu nội dung + ý nghĩa phương trình!"
    ],
    note: "Câu SIÊU TRỌNG TÂM — ra trực tiếp ở cả 2 đề thi cuối kỳ HUST 2023.2 (Maxwell–Ampère) và 2024.1 (Maxwell–Faraday)!",
    sections: [
      {
        heading: "1. Điện trường xoáy & Luận điểm I của Maxwell",
        bullets: [
          "**Luận điểm I:** Bất kỳ từ trường nào biến thiên theo thời gian cũng sinh ra trong không gian xung quanh nó một **điện trường xoáy** (kể cả khi không có dây dẫn).",
          "**Đặc điểm & So sánh với điện trường tĩnh:** Điện trường tĩnh do điện tích đứng yên sinh ra, đường sức **hở**, là trường thế ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$). Điện trường xoáy do từ trường biến thiên sinh ra, đường sức **khép kín**, là trường xoáy ($\\oint \\vec{E}\\cdot d\\vec{l} \\neq 0$)."
        ]
      },
      {
        heading: "2. Thành lập phương trình Maxwell–Faraday (tích phân & vi phân)",
        bullets: [
          "Xét đường cong kín cố định $(C)$ giới hạn mặt $(S)$: $\\mathcal{E}_c = \\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{l}$ và theo Faraday $\\mathcal{E}_c = -\\dfrac{d\\Phi_m}{dt} = -\\displaystyle\\int_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$.",
          "**Dạng tích phân:** $$\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S}$$",
          "**Suy ra dạng vi phân** (áp dụng định lý Stokes $\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = \\int_{(S)} \\operatorname{rot}\\vec{E}\\cdot d\\vec{S}$): $$\\operatorname{rot}\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$$",
          "**Nội dung & Ý nghĩa:** Lưu số của $\\vec{E}$ dọc theo đường cong kín $(C)$ bằng tốc độ giảm từ thông qua mặt $(S)$ tựa lên $(C)$; thể hiện định lượng mối liên hệ giữa từ trường biến thiên và điện trường xoáy."
        ]
      },
      {
        heading: "3. Dòng điện dịch & Luận điểm II của Maxwell",
        bullets: [
          "**Luận điểm II:** Bất kỳ điện trường nào biến thiên theo thời gian cũng sinh ra một **từ trường**; về phương diện sinh ra từ trường, điện trường biến thiên tương đương với một dòng điện gọi là **dòng điện dịch**.",
          "**Biểu thức:** $$\\vec{j}_d = \\frac{\\partial\\vec{D}}{\\partial t} = \\varepsilon_0\\varepsilon\\frac{\\partial\\vec{E}}{\\partial t}, \\qquad I_d = \\int_{(S)} \\frac{\\partial\\vec{D}}{\\partial t}\\cdot d\\vec{S}$$",
          "**So sánh dòng điện dịch và dòng điện dẫn:** Giống nhau là đều sinh từ trường và ghép thành dòng toàn phần luôn khép kín. Khác nhau: dòng dẫn là chuyển động hạt tải tự do và tỏa nhiệt Joule–Lenz; dòng dịch gắn với $\\partial\\vec{E}/\\partial t$, tồn tại cả trong chân không và không tỏa nhiệt Joule–Lenz trong chân không."
        ]
      },
      {
        heading: "4. Thành lập phương trình Maxwell–Ampère (tích phân & vi phân)",
        bullets: [
          "Mở rộng định lý Ampère cho dòng điện toàn phần $\\vec{j}_{\\text{tp}} = \\vec{j} + \\vec{j}_d = \\vec{j} + \\dfrac{\\partial\\vec{D}}{\\partial t}$:",
          "**Dạng tích phân:** $$\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} \\left(\\vec{j} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S}$$",
          "**Suy ra dạng vi phân** (định lý Stokes): $$\\operatorname{rot}\\vec{H} = \\vec{j} + \\frac{\\partial\\vec{D}}{\\partial t}$$",
          "**Nội dung & Ý nghĩa:** Lưu số của $\\vec{H}$ dọc theo $(C)$ bằng tổng cường độ dòng điện dẫn và dòng điện dịch qua mặt $(S)$; khẳng định cả dòng dẫn và điện trường biến thiên đều là nguồn sinh ra từ trường."
        ]
      }
    ]
  },
  {
    id: "lt-23",
    number: 23,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Trường điện từ, hệ 4 phương trình Maxwell & năng lượng",
    question: "Trường điện từ là gì? Viết hệ phương trình Maxwell. Trình bày về năng lượng của trường điện từ.",
    examRef: "Đề cương lý thuyết Chương 6",
    barem: [],
    note: "Đã hiệu đính lỗi gõ nhầm $\\vec{E}$ thành $\\vec{H}$ ở phương trình 4 (Maxwell–Ampère dạng tích phân) trong PDF idquiz gốc.",
    sections: [
      {
        heading: "1. Khái niệm trường điện từ",
        bullets: [
          "Điện trường biến thiên sinh từ trường biến thiên và ngược lại; hai trường gắn bó mật thiết thành một trường thống nhất gọi là **trường điện từ**, có thể lan truyền trong không gian dưới dạng sóng điện từ."
        ]
      },
      {
        heading: "2. Hệ 4 phương trình Maxwell (Tích phân & Vi phân)",
        bullets: [
          "**1. Định luật Gauss cho điện trường:** $\\displaystyle\\oint_{(S)} \\vec{D}\\cdot d\\vec{S} = \\int_{(V)} \\rho\\,dV \\iff \\operatorname{div}\\vec{D} = \\rho$",
          "**2. Định luật Gauss cho từ trường:** $\\displaystyle\\oint_{(S)} \\vec{B}\\cdot d\\vec{S} = 0 \\iff \\operatorname{div}\\vec{B} = 0$",
          "**3. Phương trình Maxwell–Faraday:** $\\displaystyle\\oint_{(C)} \\vec{E}\\cdot d\\vec{l} = -\\int_{(S)} \\frac{\\partial\\vec{B}}{\\partial t}\\cdot d\\vec{S} \\iff \\operatorname{rot}\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$",
          "**4. Phương trình Maxwell–Ampère:** $\\displaystyle\\oint_{(C)} \\vec{H}\\cdot d\\vec{l} = \\int_{(S)} \\left(\\vec{j} + \\frac{\\partial\\vec{D}}{\\partial t}\\right)\\cdot d\\vec{S} \\iff \\operatorname{rot}\\vec{H} = \\vec{j} + \\frac{\\partial\\vec{D}}{\\partial t}$",
          "*(Các phương trình liên hệ vật liệu: $\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$, $\\vec{B} = \\mu_0\\mu\\vec{H}$, $\\vec{j} = \\sigma\\vec{E}$.)*"
        ]
      },
      {
        heading: "3. Năng lượng của trường điện từ",
        bullets: [
          "Mật độ năng lượng trường điện từ bằng tổng mật độ năng lượng điện trường và từ trường: $$w = w_e + w_m = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 + \\frac{B^2}{2\\mu_0\\mu} = \\frac{1}{2}(\\vec{E}\\cdot\\vec{D} + \\vec{B}\\cdot\\vec{H}) \\quad (\\text{J/m}^3)$$",
          "Năng lượng toàn phần trong thể tích $(V)$: $W = \\displaystyle\\int_{(V)} w\\,dV$."
        ]
      }
    ]
  },
  {
    id: "lt-24",
    number: 24,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Dao động điện từ điều hòa, tắt dần & cưỡng bức",
    question: "Trình bày về dao động điện từ điều hòa, dao động điện từ tắt dần, và dao động điện từ cưỡng bức.",
    examRef: "Đề cương lý thuyết Chương 6",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Dao động điện từ điều hòa (mạch $LC$ lý tưởng, $R = 0$)",
        bullets: [
          "Phương trình vi phân: $\\dfrac{d^2 q}{dt^2} + \\omega_0^2 q = 0$ với tần số góc riêng $\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, chu kỳ $T_0 = 2\\pi\\sqrt{LC}$.",
          "Điện tích, điện áp và dòng điện biến thiên điều hòa theo hàm sin/cosin; năng lượng điện từ toàn phần **bảo toàn**, chuyển hóa qua lại giữa tụ điện và cuộn cảm: $W = \\dfrac{q^2}{2C} + \\dfrac{1}{2}Li^2 = \\text{const}$."
        ]
      },
      {
        heading: "2. Dao động điện từ tắt dần (mạch $RLC$ tự do, $R > 0$)",
        bullets: [
          "Do tiêu hao năng lượng tỏa nhiệt Joule–Lenz trên điện trở $R$: $\\dfrac{d^2 q}{dt^2} + 2\\beta\\dfrac{dq}{dt} + \\omega_0^2 q = 0$ với hệ số tắt dần $\\beta = \\dfrac{R}{2L}$.",
          "Khi $\\beta < \\omega_0$, biên độ giảm dần theo hàm mũ $q_0 e^{-\\beta t}$, tần số $\\omega = \\sqrt{\\omega_0^2 - \\beta^2}$. Điện trở $R$ càng lớn tắt dần càng nhanh; nếu $\\beta \\ge \\omega_0$ không còn dao động."
        ]
      },
      {
        heading: "3. Dao động điện từ cưỡng bức (mạch $RLC$ có nguồn xoay chiều $u = U_0\\cos\\Omega t$)",
        bullets: [
          "Ở chế độ ổn định, dòng điện dao động điều hòa với **tần số bằng tần số $\\Omega$ của nguồn ngoài**: $i = I_0\\cos(\\Omega t - \\varphi)$ với: $$I_0 = \\frac{U_0}{\\sqrt{R^2 + \\left(\\Omega L - \\dfrac{1}{\\Omega C}\\right)^2}}, \\qquad \\tan\\varphi = \\frac{\\Omega L - \\dfrac{1}{\\Omega C}}{R}$$",
          "**Cộng hưởng điện:** Khi $\\Omega = \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$ thì $Z_{\\min} = R$, $I_{0,\\max} = \\dfrac{U_0}{R}$ và $i$ cùng pha với $u$ ($\\varphi = 0$)."
        ]
      }
    ]
  },
  {
    id: "lt-25",
    number: 25,
    part: 2,
    partTitle: "Phần 2: Từ & Điện từ trường",
    shortTitle: "Sóng điện từ, sóng phẳng đơn sắc, năng lượng & năng thông",
    question: "Định nghĩa sóng điện từ. Nêu các tính chất tổng quát của sóng điện từ. Nêu đặc điểm, phương trình của sóng điện từ phẳng, đơn sắc. Trình bày về năng lượng và năng thông sóng điện từ.",
    examRef: "Đề cương lý thuyết Chương 6",
    barem: [],
    note: "",
    sections: [
      {
        heading: "1. Định nghĩa & Tính chất tổng quát của sóng điện từ",
        bullets: [
          "**Định nghĩa:** Sóng điện từ là quá trình lan truyền của điện từ trường biến thiên trong không gian theo thời gian.",
          "**Truyền trong chân không** với vận tốc $c = \\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\approx 3\\cdot 10^8\\text{ m/s}$, trong môi trường với $v = \\dfrac{c}{\\sqrt{\\varepsilon\\mu}}$.",
          "**Là sóng ngang:** $\\vec{E} \\perp \\vec{v}$, $\\vec{B} \\perp \\vec{v}$, $\\vec{E} \\perp \\vec{B}$ và ba véctơ $(\\vec{E}, \\vec{B}, \\vec{v})$ lập thành **tam diện vuông thuận**.",
          "**Đồng pha & Tỉ lệ:** $\\vec{E}$ và $\\vec{B}$ dao động cùng pha với $\\sqrt{\\varepsilon_0\\varepsilon}\\,E = \\sqrt{\\mu_0\\mu}\\,H$."
        ]
      },
      {
        heading: "2. Sóng điện từ phẳng, đơn sắc",
        bullets: [
          "**Đặc điểm:** Mặt sóng là các mặt phẳng song song vuông góc phương truyền sóng; $\\vec{E}$ và $\\vec{B}$ dao động điều hòa với tần số $f$ không đổi.",
          "**Phương trình truyền sóng:** $$\\frac{\\partial^2 \\psi}{\\partial x^2} = \\frac{1}{v^2}\\frac{\\partial^2 \\psi}{\\partial t^2} \\quad (\\psi \\text{ là } E \\text{ hoặc } H)$$",
          "**Biểu thức (truyền theo $+Ox$):** $E = E_0\\cos(\\omega t - kx + \\varphi_0)$, $H = H_0\\cos(\\omega t - kx + \\varphi_0)$ (với $k = \\omega/v = 2\\pi/\\lambda$)."
        ]
      },
      {
        heading: "3. Năng lượng và Năng thông sóng điện từ (Véctơ Poynting)",
        bullets: [
          "Năng lượng phân bố đều giữa điện trường và từ trường ($w_e = w_m$): $$w = \\frac{1}{2}\\left(\\varepsilon_0\\varepsilon E^2 + \\frac{B^2}{\\mu_0\\mu}\\right) = \\varepsilon_0\\varepsilon E^2 = \\frac{B^2}{\\mu_0\\mu} = \\sqrt{\\frac{\\varepsilon_0\\varepsilon}{\\mu_0\\mu}}\\,EB$$",
          "**Năng thông:** Năng lượng điện từ truyền qua một mặt trong một đơn vị thời gian.",
          "**Mật độ năng thông — Véctơ Poynting $\\vec{P}$:** Năng lượng truyền qua một đơn vị diện tích vuông góc phương truyền trong một đơn vị thời gian: $$\\vec{P} = \\vec{E}\\times\\vec{H}, \\qquad P = w v = E H = \\frac{EB}{\\mu_0\\mu} \\quad (\\text{W/m}^2)$$"
        ]
      }
    ]
  }
];
