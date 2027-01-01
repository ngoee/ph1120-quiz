(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "ph1120_theme",
    wrongIds: "ph1120_wrong_ids",
    bestScores: "ph1120_best_scores",
    masteredCards: "ph1120_mastered_cards",
    masteredTheory: "ph1120_mastered_theory"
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
    masteredTheory: new Set(loadJSON(STORAGE_KEYS.masteredTheory, [])),
    theoryView: "accordion", // "accordion" | "focus"
    theoryFocusIdx: 0,
    theoryRevealed: false,
    theoryOpenIds: new Set(),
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
        if (target === "theory") renderTheoryTab();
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

  // ---------- Theory Essay Study (25 Questions) ----------
  function getFilteredTheory() {
    const part = $("#theoryPartFilter").value;
    const query = ($("#theorySearch").value || "").trim().toLowerCase();
    return (window.THEORY_DATA || []).filter((item) => {
      if (part === "1" && item.part !== 1) return false;
      if (part === "2" && item.part !== 2) return false;
      if (part === "unmastered" && state.masteredTheory.has(item.id)) return false;
      if (part === "barem" && (!item.barem || item.barem.length === 0)) return false;
      if (!query) return true;
      const secText = item.sections.map((s) => `${s.heading} ${s.bullets.join(" ")}`).join(" ");
      const hay = `câu ${item.number} ${item.shortTitle} ${item.question} ${item.examRef} ${secText}`.toLowerCase();
      return hay.includes(query);
    });
  }

  function buildTheoryAnswerHTML(item) {
    const parts = [];
    if (item.note) {
      parts.push(`<div class="theory-note-box"><strong>⚠️ Lưu ý / Hiệu đính:</strong> ${formatInlineMarkdown(item.note)}</div>`);
    }
    if (item.barem && item.barem.length) {
      parts.push(`
        <div class="theory-barem-box">
          <strong>🎯 Barem chấm điểm &amp; Đối chiếu đề thi</strong>
          <ul>${item.barem.map((b) => `<li>${formatInlineMarkdown(b)}</li>`).join("")}</ul>
        </div>
      `);
    }
    item.sections.forEach((sec) => {
      parts.push(`
        <div class="theory-section">
          <h4>${formatInlineMarkdown(sec.heading)}</h4>
          <ul>${sec.bullets.map((line) => `<li>${formatInlineMarkdown(line)}</li>`).join("")}</ul>
        </div>
      `);
    });
    return parts.join("");
  }

  function updateTheoryProgressUI() {
    const total = (window.THEORY_DATA || []).length;
    const mastered = state.masteredTheory.size;
    $("#theoryTotalCount").textContent = String(total);
    $("#theoryMasteredCount").textContent = String(mastered);
    $("#theoryProgressBar").style.width = total ? `${(mastered / total) * 100}%` : "0%";
  }

  function toggleTheoryMastered(id, forceVal = null) {
    const currently = state.masteredTheory.has(id);
    const next = forceVal === null ? !currently : forceVal;
    if (next) state.masteredTheory.add(id);
    else state.masteredTheory.delete(id);
    saveJSON(STORAGE_KEYS.masteredTheory, Array.from(state.masteredTheory));
    updateTheoryProgressUI();
  }

  function renderTheoryTab() {
    updateTheoryProgressUI();
    const isAcc = state.theoryView === "accordion";
    $("#theoryAccordionTools").classList.toggle("hidden", !isAcc);
    $("#theoryAccordionView").classList.toggle("hidden", !isAcc);
    $("#theoryFocusView").classList.toggle("hidden", isAcc);

    if (isAcc) renderTheoryAccordion();
    else renderTheoryFocus();
  }

  function renderTheoryAccordion() {
    const items = getFilteredTheory();
    const total = (window.THEORY_DATA || []).length;
    $("#theoryMatchInfo").textContent = `Đang hiển thị ${items.length} / ${total} câu — bấm vào bất kỳ câu hỏi nào để xem câu trả lời chi tiết`;

    const container = $("#theoryAccordionView");
    if (!items.length) {
      container.innerHTML = `<div class="card"><p class="muted">Không có câu lý thuyết nào khớp với bộ lọc hiện tại.</p></div>`;
      return;
    }

    container.innerHTML = items
      .map((item) => {
        const isOpen = state.theoryOpenIds.has(item.id);
        const isMastered = state.masteredTheory.has(item.id);
        const hasBarem = item.barem && item.barem.length > 0;
        return `
          <article class="theory-item ${isOpen ? "open" : ""} ${isMastered ? "is-mastered" : ""}" data-tid="${item.id}">
            <button type="button" class="theory-item-head" aria-expanded="${isOpen}">
              <div class="theory-head-main">
                <div class="theory-head-meta">
                  <span class="badge">Câu ${item.number}</span>
                  <span class="badge badge-soft">${item.partTitle}</span>
                  ${hasBarem ? `<span class="tag">🎯 Có barem thi</span>` : ""}
                  <span class="tag ${isMastered ? "tag-ok" : ""}">${isMastered ? "✅ Đã thuộc" : "📌 Chưa thuộc"}</span>
                </div>
                <p class="theory-q-text">${formatInlineMarkdown(item.question)}</p>
              </div>
              <span class="theory-chevron">▼</span>
            </button>
            <div class="theory-item-body">
              <div class="theory-answer-body">${buildTheoryAnswerHTML(item)}</div>
              <div class="theory-item-footer">
                <span class="muted-sm">${escapeHTML(item.examRef)}</span>
                <div class="tf-mark-group">
                  <button type="button" class="btn btn-outline btn-sm theory-jump-focus" data-tid="${item.id}">🎯 Ôn riêng câu này</button>
                  <button type="button" class="btn ${isMastered ? "btn-outline" : "btn-primary"} btn-sm theory-toggle-master" data-tid="${item.id}">
                    ${isMastered ? "↩️ Bỏ đánh dấu đã thuộc" : "✅ Đánh dấu đã thuộc"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    $$(".theory-item-head").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".theory-item");
        const id = card.dataset.tid;
        const willOpen = !card.classList.contains("open");
        card.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) {
          state.theoryOpenIds.add(id);
          renderMath(card.querySelector(".theory-item-body"));
        } else {
          state.theoryOpenIds.delete(id);
        }
      });
    });

    $$(".theory-toggle-master").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleTheoryMastered(btn.dataset.tid);
        renderTheoryAccordion();
      });
    });

    $$(".theory-jump-focus").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = (window.THEORY_DATA || []).findIndex((x) => x.id === btn.dataset.tid);
        if (idx !== -1) {
          $("#theoryPartFilter").value = "all";
          $("#theorySearch").value = "";
          state.theoryView = "focus";
          state.theoryFocusIdx = idx;
          state.theoryRevealed = false;
          $$("#theoryViewSegmented .seg-btn").forEach((b) =>
            b.classList.toggle("active", b.dataset.view === "focus")
          );
          renderTheoryTab();
        }
      });
    });

    renderMath(container);
  }

  function renderTheoryFocus() {
    const items = getFilteredTheory();
    const grid = $("#theoryJumpGrid");

    if (!items.length) {
      $("#tfNumberTag").textContent = "Hoàn thành";
      $("#tfPartTag").textContent = "Bộ lọc trống";
      $("#tfStatusTag").textContent = "🎉";
      $("#tfExamRef").textContent = "";
      $("#tfQuestionPrompt").textContent = "Không còn câu lý thuyết nào trong bộ lọc hiện tại! Hãy chuyển về 'Tất cả 25 câu' để xem lại.";
      $("#tfRevealBtn").classList.add("hidden");
      $("#tfAnswerArea").classList.add("hidden");
      grid.innerHTML = "";
      return;
    }

    if (state.theoryFocusIdx >= items.length) state.theoryFocusIdx = 0;
    if (state.theoryFocusIdx < 0) state.theoryFocusIdx = items.length - 1;

    const item = items[state.theoryFocusIdx];
    const isMastered = state.masteredTheory.has(item.id);

    $("#tfNumberTag").textContent = `Câu ${item.number} (${state.theoryFocusIdx + 1}/${items.length})`;
    $("#tfPartTag").textContent = item.partTitle;
    const statusEl = $("#tfStatusTag");
    statusEl.textContent = isMastered ? "✅ Đã thuộc" : "📌 Chưa thuộc";
    statusEl.className = `tag ${isMastered ? "tag-ok" : ""}`;
    $("#tfExamRef").textContent = item.examRef;

    $("#tfQuestionPrompt").innerHTML = formatInlineMarkdown(item.question);

    const revealBtn = $("#tfRevealBtn");
    revealBtn.classList.remove("hidden");
    revealBtn.textContent = state.theoryRevealed
      ? "🙈 Ẩn câu trả lời (tự nhớ lại)"
      : "👁️ Hiện câu trả lời lý thuyết";

    const answerEl = $("#tfAnswerArea");
    if (state.theoryRevealed) {
      answerEl.innerHTML = buildTheoryAnswerHTML(item);
      answerEl.classList.remove("hidden");
    } else {
      answerEl.classList.add("hidden");
    }

    $("#tfPrevBtn").disabled = state.theoryFocusIdx === 0;
    $("#tfNextBtn").disabled = state.theoryFocusIdx === items.length - 1;

    grid.innerHTML = items
      .map((it, idx) => {
        const cls = ["q-pill"];
        if (idx === state.theoryFocusIdx) cls.push("current");
        if (state.masteredTheory.has(it.id)) cls.push("correct");
        return `<button type="button" class="${cls.join(" ")}" data-tfidx="${idx}" title="Câu ${it.number}: ${escapeHTML(it.shortTitle)}">${it.number}</button>`;
      })
      .join("");

    $$("#theoryJumpGrid .q-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.theoryFocusIdx = Number(pill.dataset.tfidx);
        state.theoryRevealed = false;
        renderTheoryFocus();
      });
    });

    renderMath($(".theory-focus-card"));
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
      if (!confirm("Xóa toàn bộ thống kê điểm cao nhất, câu sai, lý thuyết và thẻ đã thuộc?")) return;
      state.wrongIds.clear();
      state.bestScores = {};
      state.masteredCards.clear();
      state.masteredTheory.clear();
      localStorage.removeItem(STORAGE_KEYS.wrongIds);
      localStorage.removeItem(STORAGE_KEYS.bestScores);
      localStorage.removeItem(STORAGE_KEYS.masteredCards);
      localStorage.removeItem(STORAGE_KEYS.masteredTheory);
      renderExamCards();
      updateTheoryProgressUI();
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

    // Theory study events
    $$("#theoryViewSegmented .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theoryView = btn.dataset.view;
        $$("#theoryViewSegmented .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderTheoryTab();
      });
    });

    $("#theoryPartFilter").addEventListener("change", () => {
      state.theoryFocusIdx = 0;
      state.theoryRevealed = false;
      renderTheoryTab();
    });

    $("#theorySearch").addEventListener("input", () => {
      state.theoryFocusIdx = 0;
      state.theoryRevealed = false;
      renderTheoryTab();
    });

    $("#theoryExpandAllBtn").addEventListener("click", () => {
      getFilteredTheory().forEach((it) => state.theoryOpenIds.add(it.id));
      renderTheoryAccordion();
    });

    $("#theoryCollapseAllBtn").addEventListener("click", () => {
      state.theoryOpenIds.clear();
      renderTheoryAccordion();
    });

    $("#tfRevealBtn").addEventListener("click", () => {
      state.theoryRevealed = !state.theoryRevealed;
      renderTheoryFocus();
    });

    $("#tfRandomBtn").addEventListener("click", () => {
      const items = getFilteredTheory();
      if (items.length <= 1) return;
      let next = state.theoryFocusIdx;
      while (next === state.theoryFocusIdx) {
        next = Math.floor(Math.random() * items.length);
      }
      state.theoryFocusIdx = next;
      state.theoryRevealed = false;
      renderTheoryFocus();
    });

    $("#tfPrevBtn").addEventListener("click", () => {
      if (state.theoryFocusIdx > 0) {
        state.theoryFocusIdx--;
        state.theoryRevealed = false;
        renderTheoryFocus();
      }
    });

    $("#tfNextBtn").addEventListener("click", () => {
      const items = getFilteredTheory();
      if (state.theoryFocusIdx < items.length - 1) {
        state.theoryFocusIdx++;
        state.theoryRevealed = false;
        renderTheoryFocus();
      }
    });

    $("#tfMarkMasteredBtn").addEventListener("click", () => {
      const items = getFilteredTheory();
      if (!items.length) return;
      toggleTheoryMastered(items[state.theoryFocusIdx].id, true);
      if (state.theoryFocusIdx < items.length - 1) {
        state.theoryFocusIdx++;
        state.theoryRevealed = false;
      }
      renderTheoryFocus();
    });

    $("#tfMarkReviewBtn").addEventListener("click", () => {
      const items = getFilteredTheory();
      if (!items.length) return;
      toggleTheoryMastered(items[state.theoryFocusIdx].id, false);
      renderTheoryFocus();
    });

    // Keyboard shortcuts (Quiz + Theory Focus Mode)
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;

      // Theory Focus Mode shortcuts
      if ($("#tab-theory").classList.contains("active") && state.theoryView === "focus") {
        if (e.code === "Space") {
          e.preventDefault();
          $("#tfRevealBtn").click();
        } else if (e.key === "ArrowRight") {
          $("#tfNextBtn").click();
        } else if (e.key === "ArrowLeft") {
          $("#tfPrevBtn").click();
        }
        return;
      }

      if (!state.session || $("#quizRunner").classList.contains("hidden")) return;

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
