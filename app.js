(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "ph1120_theme",
    wrongIds: "ph1120_wrong_ids",
    bestScores: "ph1120_best_scores",
    masteredCards: "ph1120_mastered_cards"
  };

  const LETTERS = ["A", "B", "C", "D"];
  const DIFF_LABELS = { basic: "Cơ bản", medium: "Trung bình", hard: "Vận dụng" };

  // ---------- Helpers ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Convert lightweight **bold** and *italic* without touching LaTeX $...$
  function formatInlineMarkdown(text) {
    const parts = String(text).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
    return parts
      .map((part, idx) => {
        if (idx % 2 === 1) return escapeHTML(part);
        return escapeHTML(part)
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\*(.+?)\*/g, "<em>$1</em>");
      })
      .join("");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ---------- App State ----------
  const state = {
    selectedExam: "de01",
    mode: "practice", // "practice" | "exam"
    session: null,
    timerId: null,
    wrongIds: new Set(loadJSON(STORAGE_KEYS.wrongIds, [])),
    bestScores: loadJSON(STORAGE_KEYS.bestScores, {}),
    masteredCards: new Set(loadJSON(STORAGE_KEYS.masteredCards, [])),
    fcIndex: 0
  };

  // ---------- Theme ----------
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(dark ? "dark" : "light");

    $("#themeToggle").addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    $("#themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // ---------- Tabs ----------
  function initTabs() {
    $$(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        $$(".nav-tab").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        $$(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
        if (target === "flashcards") renderFlashcard();
        if (target === "formulas") renderFormulas();
      });
    });
  }

  // ---------- Setup Screen ----------
  function renderExamCards() {
    const grid = $("#examGrid");
    const exams = [
      ...window.EXAM_LIST.map((e) => ({
        ...e,
        count: window.QUIZ_DATA.filter((q) => q.exam === e.id).length
      })),
      {
        id: "all",
        code: "Tổng hợp",
        title: "Tất cả 4 đề ôn tập",
        subtitle: `Toàn bộ ${window.QUIZ_DATA.length} câu trắc nghiệm tổng hợp ôn thi cuối kỳ PH1120`,
        count: window.QUIZ_DATA.length,
        durationMinutes: 90
      }
    ];

    grid.innerHTML = exams
      .map((exam) => {
        const best = state.bestScores[exam.id];
        const bestHTML = best
          ? `<div class="exam-best">🏆 Cao nhất: ${best.score}/${best.total} (${Math.round((best.score / best.total) * 100)}%)</div>`
          : "";
        return `
          <button type="button" class="exam-card ${state.selectedExam === exam.id ? "selected" : ""}" data-exam="${exam.id}">
            <div class="exam-card-top">
              <span class="badge">${exam.code}</span>
              <span class="muted-sm">${exam.count} câu</span>
            </div>
            <h3>${exam.title}</h3>
            <p>${exam.subtitle}</p>
            ${bestHTML}
          </button>
        `;
      })
      .join("");

    $$(".exam-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedExam = card.dataset.exam;
        $$(".exam-card").forEach((c) => c.classList.toggle("selected", c === card));
      });
    });

    updateWrongReviewBtn();
  }

  function updateWrongReviewBtn() {
    const count = state.wrongIds.size;
    $("#wrongCountBadge").textContent = String(count);
    $("#reviewWrongBtn").classList.toggle("hidden", count === 0);
  }

  // ---------- Quiz Engine ----------
  function buildSessionQuestions(rawQuestions, shuffleOpts, shuffleQs) {
    let list = rawQuestions.slice();
    if (shuffleQs) list = shuffleArray(list);

    return list.map((q) => {
      const indices = [0, 1, 2, 3];
      const order = shuffleOpts ? shuffleArray(indices) : indices;
      return {
        raw: q,
        optionOrder: order, // displayIdx -> originalIdx
        correctDisplayIdx: order.indexOf(q.answer),
        selectedDisplayIdx: null
      };
    });
  }

  function startQuiz(examId, customQuestions = null, customLabel = null) {
    const raw =
      customQuestions ||
      (examId === "all"
        ? window.QUIZ_DATA
        : window.QUIZ_DATA.filter((q) => q.exam === examId));

    if (!raw.length) return;

    const shuffleOpts = $("#shuffleOptions").checked;
    const shuffleQs = $("#shuffleQuestions").checked;
    const examMeta = window.EXAM_LIST.find((e) => e.id === examId);

    clearTimer();
    state.session = {
      examId,
      label: customLabel || (examMeta ? examMeta.code : "Cả 2 đề"),
      mode: state.mode,
      submitted: false,
      index: 0,
      items: buildSessionQuestions(raw, shuffleOpts, shuffleQs),
      remainingSec: (examMeta ? examMeta.durationMinutes : 60) * 60
    };

    $("#quizSetup").classList.add("hidden");
    $("#quizSummary").classList.add("hidden");
    $("#quizRunner").classList.remove("hidden");

    $("#activeExamBadge").textContent = state.session.label;
    $("#activeModeBadge").textContent =
      state.session.mode === "practice" ? "Luyện tập · Giải ngay" : "Thi thử · Chấm cuối bài";
    $("#finishExamBtn").classList.toggle("hidden", state.session.mode !== "exam");

    if (state.session.mode === "exam") {
      $("#timerDisplay").classList.remove("hidden");
      startTimer();
    } else {
      $("#timerDisplay").classList.add("hidden");
    }

    renderMath($("#constantsContent"));
    renderCurrentQuestion();
  }

  function startTimer() {
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      if (!state.session || state.session.submitted) {
        clearTimer();
        return;
      }
      state.session.remainingSec = Math.max(0, state.session.remainingSec - 1);
      updateTimerDisplay();
      if (state.session.remainingSec === 0) {
        submitQuiz();
      }
    }, 1000);
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const sec = state.session ? state.session.remainingSec : 0;
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    $("#timerDisplay").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderCurrentQuestion() {
    const sess = state.session;
    if (!sess) return;

    const item = sess.items[sess.index];
    const q = item.raw;
    const revealed =
      (sess.mode === "practice" && item.selectedDisplayIdx !== null) || sess.submitted;

    // Header & Progress
    $("#qProgressText").textContent = `${sess.index + 1} / ${sess.items.length}`;
    const answeredCount = sess.items.filter((it) => it.selectedDisplayIdx !== null).length;
    $("#progressBar").style.width = `${(answeredCount / sess.items.length) * 100}%`;

    const showStats = sess.mode === "practice" || sess.submitted;
    const correctCount = sess.items.filter(
      (it) => it.selectedDisplayIdx !== null && it.selectedDisplayIdx === it.correctDisplayIdx
    ).length;
    const wrongCount = sess.items.filter(
      (it) => it.selectedDisplayIdx !== null && it.selectedDisplayIdx !== it.correctDisplayIdx
    ).length;
    $("#liveCorrect").textContent = showStats ? String(correctCount) : "–";
    $("#liveWrong").textContent = showStats ? String(wrongCount) : "–";

    $("#qNumberTag").textContent = `Câu ${sess.index + 1}`;
    $("#qTopicTag").textContent = q.topic;
    $("#qDiffTag").textContent = DIFF_LABELS[q.difficulty] || q.difficulty;
    $("#qSourceTag").textContent = `${q.examTitle} · Câu gốc #${q.number}`;

    // Context box
    const ctxBox = $("#qContextBox");
    if (q.context) {
      ctxBox.innerHTML = `<strong>Dữ kiện chung:</strong> ${formatInlineMarkdown(q.context)}`;
      ctxBox.classList.remove("hidden");
    } else {
      ctxBox.classList.add("hidden");
    }

    $("#qPrompt").innerHTML = formatInlineMarkdown(q.question);

    // Options
    const optionsEl = $("#optionsList");
    optionsEl.innerHTML = item.optionOrder
      .map((origIdx, dispIdx) => {
        const classes = ["option-btn"];
        if (revealed) {
          if (dispIdx === item.correctDisplayIdx) classes.push("correct");
          else if (dispIdx === item.selectedDisplayIdx) classes.push("wrong");
        } else if (dispIdx === item.selectedDisplayIdx) {
          classes.push("selected");
        }

        return `
          <button type="button" class="${classes.join(" ")}" data-disp="${dispIdx}" ${revealed ? "disabled" : ""}>
            <span class="option-letter">${LETTERS[dispIdx]}</span>
            <span class="option-text">${formatInlineMarkdown(q.options[origIdx])}</span>
          </button>
        `;
      })
      .join("");

    $$(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleSelectOption(Number(btn.dataset.disp)));
    });

    // Solution Box
    const solBox = $("#solutionBox");
    if (revealed) {
      const isCorrect = item.selectedDisplayIdx === item.correctDisplayIdx;
      const verdictEl = $("#solutionVerdict");
      if (item.selectedDisplayIdx === null) {
        verdictEl.className = "solution-verdict err";
        verdictEl.textContent = `⚪ Bạn chưa chọn đáp án — Đáp án đúng là ${LETTERS[item.correctDisplayIdx]}`;
      } else if (isCorrect) {
        verdictEl.className = "solution-verdict ok";
        verdictEl.textContent = `✅ Chính xác! Bạn đã chọn đúng đáp án ${LETTERS[item.correctDisplayIdx]}.`;
      } else {
        verdictEl.className = "solution-verdict err";
        verdictEl.textContent = `❌ Chưa chính xác (Bạn chọn ${LETTERS[item.selectedDisplayIdx]} — Đáp án đúng là ${LETTERS[item.correctDisplayIdx]}).`;
      }

      const chosenFeedbackEl = $("#chosenFeedback");
      if (item.selectedDisplayIdx !== null) {
        const origChosen = item.optionOrder[item.selectedDisplayIdx];
        chosenFeedbackEl.innerHTML = `<strong>Nhận xét lựa chọn ${LETTERS[item.selectedDisplayIdx]} của bạn:</strong> ${formatInlineMarkdown(q.optionNotes[origChosen])}`;
        chosenFeedbackEl.classList.remove("hidden");
      } else {
        chosenFeedbackEl.classList.add("hidden");
      }

      $("#solutionFormula").innerHTML = formatInlineMarkdown(q.formula);
      $("#solutionSteps").innerHTML = q.explanation
        .map((step) => `<li>${formatInlineMarkdown(step)}</li>`)
        .join("");

      $("#allOptionsNotes").innerHTML = item.optionOrder
        .map((origIdx, dispIdx) => {
          const isRight = dispIdx === item.correctDisplayIdx;
          return `<li class="${isRight ? "is-right" : ""}"><strong>Đáp án ${LETTERS[dispIdx]}:</strong> ${formatInlineMarkdown(q.optionNotes[origIdx])}</li>`;
        })
        .join("");

      solBox.classList.remove("hidden");
    } else {
      solBox.classList.add("hidden");
    }

    // Nav buttons
    $("#prevBtn").disabled = sess.index === 0;
    const isLast = sess.index === sess.items.length - 1;
    if (isLast) {
      $("#nextBtn").textContent = sess.submitted ? "Xem bảng tổng kết →" : "Xem kết quả tổng kết →";
    } else {
      $("#nextBtn").textContent = "Câu tiếp theo →";
    }

    renderQuestionGrid();
    renderMath($(".question-card"));
  }

  function handleSelectOption(dispIdx) {
    const sess = state.session;
    if (!sess) return;
    const item = sess.items[sess.index];

    if (sess.mode === "practice" && item.selectedDisplayIdx !== null) return;
    if (sess.submitted) return;

    item.selectedDisplayIdx = dispIdx;

    if (sess.mode === "practice") {
      if (dispIdx === item.correctDisplayIdx) {
        state.wrongIds.delete(item.raw.id);
      } else {
        state.wrongIds.add(item.raw.id);
      }
      saveJSON(STORAGE_KEYS.wrongIds, Array.from(state.wrongIds));
      updateWrongReviewBtn();
    }

    renderCurrentQuestion();
  }

  function renderQuestionGrid() {
    const sess = state.session;
    const showGrade = sess.mode === "practice" || sess.submitted;

    $("#questionGrid").innerHTML = sess.items
      .map((item, idx) => {
        const cls = ["q-pill"];
        if (idx === sess.index) cls.push("current");
        if (item.selectedDisplayIdx !== null) {
          if (showGrade) {
            cls.push(item.selectedDisplayIdx === item.correctDisplayIdx ? "correct" : "wrong");
          } else {
            cls.push("answered");
          }
        }
        return `<button type="button" class="${cls.join(" ")}" data-qidx="${idx}">${idx + 1}</button>`;
      })
      .join("");

    $$(".q-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        sess.index = Number(pill.dataset.qidx);
        renderCurrentQuestion();
      });
    });
  }

  function submitQuiz() {
    const sess = state.session;
    if (!sess) return;
    clearTimer();
    sess.submitted = true;

    let correct = 0;
    const wrongItems = [];
    sess.items.forEach((it) => {
      if (it.selectedDisplayIdx === it.correctDisplayIdx) {
        correct++;
        state.wrongIds.delete(it.raw.id);
      } else {
        wrongItems.push(it.raw);
        state.wrongIds.add(it.raw.id);
      }
    });

    saveJSON(STORAGE_KEYS.wrongIds, Array.from(state.wrongIds));
    updateWrongReviewBtn();

    // Update best score for named exams
    if (sess.examId !== "wrong") {
      const prev = state.bestScores[sess.examId];
      if (!prev || correct > prev.score) {
        state.bestScores[sess.examId] = { score: correct, total: sess.items.length };
        saveJSON(STORAGE_KEYS.bestScores, state.bestScores);
      }
    }

    const total = sess.items.length;
    const pct = Math.round((correct / total) * 100);
    $("#scoreRing").textContent = `${correct}/${total}`;
    $("#summaryTitle").textContent =
      pct >= 80
        ? `Xuất sắc! Bạn đạt ${pct}% (${correct}/${total} câu)`
        : pct >= 50
        ? `Khá tốt! Bạn đạt ${pct}% (${correct}/${total} câu)`
        : `Cần ôn thêm! Bạn đạt ${pct}% (${correct}/${total} câu)`;
    $("#summarySub").textContent = `${sess.label} · Bấm vào bất kỳ câu nào bên dưới để xem ngay lời giải chi tiết.`;

    $("#retryWrongSummaryBtn").classList.toggle("hidden", wrongItems.length === 0);

    $("#summaryBreakdown").innerHTML = sess.items
      .map((it, idx) => {
        const ok = it.selectedDisplayIdx === it.correctDisplayIdx;
        const chosen = it.selectedDisplayIdx !== null ? LETTERS[it.selectedDisplayIdx] : "Bỏ trống";
        return `
          <div class="breakdown-item ${ok ? "ok" : "err"}" data-jump="${idx}">
            <div>
              <strong>Câu ${idx + 1}</strong> <span class="muted-sm">(${it.raw.topic})</span>
              <div class="muted-sm">Chọn: ${chosen} · Đáp án đúng: ${LETTERS[it.correctDisplayIdx]}</div>
            </div>
            <span>${ok ? "✅ Đúng" : "❌ Sai"}</span>
          </div>
        `;
      })
      .join("");

    $$(".breakdown-item").forEach((row) => {
      row.addEventListener("click", () => {
        sess.index = Number(row.dataset.jump);
        $("#quizSummary").classList.add("hidden");
        $("#quizRunner").classList.remove("hidden");
        $("#finishExamBtn").classList.add("hidden");
        renderCurrentQuestion();
      });
    });

    $("#quizRunner").classList.add("hidden");
    $("#quizSummary").classList.remove("hidden");
  }

  // ---------- Flashcards ----------
  function getFilteredFlashcards() {
    const ch = $("#fcChapterFilter").value;
    const onlyUnmastered = $("#fcOnlyUnmastered").checked;
    return window.FORMULA_DATA.filter((card) => {
      if (ch !== "all" && String(card.chapter) !== ch) return false;
      if (onlyUnmastered && state.masteredCards.has(card.id)) return false;
      return true;
    });
  }

  function renderFlashcard() {
    const cards = getFilteredFlashcards();
    $("#fcTotalCount").textContent = String(window.FORMULA_DATA.length);
    $("#fcMasteredCount").textContent = String(state.masteredCards.size);

    const fcEl = $("#flashcard");
    fcEl.classList.remove("flipped");

    if (!cards.length) {
      $("#fcFrontChapter").textContent = "Hoàn thành";
      $("#fcFrontTitle").textContent = "Bạn đã thuộc hết các thẻ trong bộ lọc này! 🎉";
      $("#fcBackFormula").innerHTML = "";
      $("#fcBackMeaning").textContent = "Bỏ chọn 'Chỉ hiện thẻ cần ôn' để ôn lại toàn bộ.";
      $("#fcBackTrap").textContent = "";
      return;
    }

    if (state.fcIndex >= cards.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = cards.length - 1;
    const card = cards[state.fcIndex];

    const masteredBadge = state.masteredCards.has(card.id) ? " · ✅ Đã thuộc" : "";
    $("#fcFrontChapter").textContent = `${card.chapterTitle} (${state.fcIndex + 1}/${cards.length})${masteredBadge}`;
    $("#fcFrontTitle").innerHTML = formatInlineMarkdown(card.title);
    $("#fcBackChapter").textContent = card.title;
    $("#fcBackFormula").innerHTML = formatInlineMarkdown(card.formula);
    $("#fcBackMeaning").innerHTML = formatInlineMarkdown(card.meaning);
    $("#fcBackTrap").innerHTML = `<strong>⚠️ Lưu ý / Bẫy thi:</strong> ${formatInlineMarkdown(card.trap)}`;

    renderMath(fcEl);
  }

  // ---------- Formulas ----------
  function renderFormulas() {
    const query = ($("#formulaSearch").value || "").trim().toLowerCase();
    const ch = $("#formulaChapterSelect").value;

    const filtered = window.FORMULA_DATA.filter((item) => {
      if (ch !== "all" && String(item.chapter) !== ch) return false;
      if (!query) return true;
      const hay = `${item.chapterTitle} ${item.title} ${item.meaning} ${item.trap}`.toLowerCase();
      return hay.includes(query);
    });

    const grid = $("#formulaGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="card"><p class="muted">Không tìm thấy công thức phù hợp với "${escapeHTML(query)}".</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="card formula-card">
          <span class="badge badge-soft">${item.chapterTitle}</span>
          <h3>${formatInlineMarkdown(item.title)}</h3>
          <div class="formula-box">${formatInlineMarkdown(item.formula)}</div>
          <p class="fc-meaning">${formatInlineMarkdown(item.meaning)}</p>
          <div class="fc-trap"><strong>⚠️ Lưu ý:</strong> ${formatInlineMarkdown(item.trap)}</div>
        </article>
      `
      )
      .join("");

    renderMath(grid);
  }

  function populateChapterSelects() {
    const chapters = new Map();
    window.FORMULA_DATA.forEach((f) => chapters.set(f.chapter, f.chapterTitle));
    const optionsHTML =
      `<option value="all">Tất cả các chương (1–6)</option>` +
      Array.from(chapters.entries())
        .map(([num, title]) => `<option value="${num}">${title}</option>`)
        .join("");

    $("#fcChapterFilter").innerHTML = optionsHTML;
    $("#formulaChapterSelect").innerHTML = optionsHTML;
  }

  // ---------- Event Bindings ----------
  function initEvents() {
    // Mode segmented
    $$("#modeSegmented .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        $$("#modeSegmented .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    $("#startQuizBtn").addEventListener("click", () => startQuiz(state.selectedExam));

    $("#reviewWrongBtn").addEventListener("click", () => {
      const wrongList = window.QUIZ_DATA.filter((q) => state.wrongIds.has(q.id));
      state.mode = "practice";
      startQuiz("wrong", wrongList, "Ôn lại câu sai");
    });

    $("#resetProgressBtn").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ thống kê điểm cao nhất, câu sai và thẻ đã thuộc?")) return;
      state.wrongIds.clear();
      state.bestScores = {};
      state.masteredCards.clear();
      localStorage.removeItem(STORAGE_KEYS.wrongIds);
      localStorage.removeItem(STORAGE_KEYS.bestScores);
      localStorage.removeItem(STORAGE_KEYS.masteredCards);
      renderExamCards();
    });

    $("#prevBtn").addEventListener("click", () => {
      if (state.session && state.session.index > 0) {
        state.session.index--;
        renderCurrentQuestion();
      }
    });

    $("#nextBtn").addEventListener("click", () => {
      if (!state.session) return;
      if (state.session.index < state.session.items.length - 1) {
        state.session.index++;
        renderCurrentQuestion();
      } else {
        submitQuiz();
      }
    });

    $("#finishExamBtn").addEventListener("click", () => {
      const unanswered = state.session.items.filter((i) => i.selectedDisplayIdx === null).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa chọn. Nộp bài ngay?`)) return;
      submitQuiz();
    });

    $("#exitQuizBtn").addEventListener("click", () => {
      clearTimer();
      state.session = null;
      $("#quizRunner").classList.add("hidden");
      $("#quizSummary").classList.add("hidden");
      $("#quizSetup").classList.remove("hidden");
      renderExamCards();
    });

    $("#reviewAllBtn").addEventListener("click", () => {
      if (!state.session) return;
      state.session.index = 0;
      $("#quizSummary").classList.add("hidden");
      $("#quizRunner").classList.remove("hidden");
      $("#finishExamBtn").classList.add("hidden");
      renderCurrentQuestion();
    });

    $("#retryWrongSummaryBtn").addEventListener("click", () => {
      if (!state.session) return;
      const wrongQs = state.session.items
        .filter((it) => it.selectedDisplayIdx !== it.correctDisplayIdx)
        .map((it) => it.raw);
      state.mode = "practice";
      startQuiz("wrong", wrongQs, "Làm lại câu sai");
    });

    $("#retryExamBtn").addEventListener("click", () => {
      if (!state.session) return;
      startQuiz(state.session.examId);
    });

    $("#backToSetupBtn").addEventListener("click", () => {
      clearTimer();
      state.session = null;
      $("#quizSummary").classList.add("hidden");
      $("#quizSetup").classList.remove("hidden");
      renderExamCards();
    });

    // Flashcard events
    const fcEl = $("#flashcard");
    fcEl.addEventListener("click", () => fcEl.classList.toggle("flipped"));
    fcEl.addEventListener("keydown", (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        fcEl.classList.toggle("flipped");
      }
    });

    $("#fcChapterFilter").addEventListener("change", () => {
      state.fcIndex = 0;
      renderFlashcard();
    });
    $("#fcOnlyUnmastered").addEventListener("change", () => {
      state.fcIndex = 0;
      renderFlashcard();
    });
    $("#fcPrevBtn").addEventListener("click", () => {
      state.fcIndex--;
      renderFlashcard();
    });
    $("#fcNextBtn").addEventListener("click", () => {
      state.fcIndex++;
      renderFlashcard();
    });
    $("#fcMasteredBtn").addEventListener("click", () => {
      const cards = getFilteredFlashcards();
      if (!cards.length) return;
      state.masteredCards.add(cards[state.fcIndex].id);
      saveJSON(STORAGE_KEYS.masteredCards, Array.from(state.masteredCards));
      state.fcIndex++;
      renderFlashcard();
    });
    $("#fcNeedReviewBtn").addEventListener("click", () => {
      const cards = getFilteredFlashcards();
      if (!cards.length) return;
      state.masteredCards.delete(cards[state.fcIndex].id);
      saveJSON(STORAGE_KEYS.masteredCards, Array.from(state.masteredCards));
      state.fcIndex++;
      renderFlashcard();
    });

    // Formula search
    $("#formulaSearch").addEventListener("input", renderFormulas);
    $("#formulaChapterSelect").addEventListener("change", renderFormulas);

    // Keyboard shortcuts in quiz
    document.addEventListener("keydown", (e) => {
      if (!state.session || $("#quizRunner").classList.contains("hidden")) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      const key = e.key.toUpperCase();
      const idx = LETTERS.indexOf(key);
      if (idx !== -1) {
        handleSelectOption(idx);
      } else if (e.key === "ArrowRight") {
        $("#nextBtn").click();
      } else if (e.key === "ArrowLeft") {
        $("#prevBtn").click();
      }
    });
  }

  // ---------- Boot ----------
  window.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initTabs();
    populateChapterSelects();
    renderExamCards();
    initEvents();

    // Wait briefly for KaTeX deferred scripts if still loading
    window.addEventListener("load", () => {
      renderMath(document.body);
    });
  });
})();
