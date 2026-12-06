/* ==========================================================================
   Ta Eis Heauton — Personal Portfolio of Thought
   Bilingual (EN / VI) Renderer, Constellation Canvas & Living Journal
   ========================================================================== */

(function () {
  'use strict';

  const GITHUB_REPO = {
    owner: 'leonpack',
    name: 'archive',
    branch: 'main',
    entriesDir: 'entries'
  };

  const STORAGE_KEYS = {
    theme: 'taEisHeauton.portfolioTheme.v1',
    lang: 'taEisHeauton.lang.v1',
    questionNotes: 'taEisHeauton.questionNotes.v1',
    localEntries: 'taEisHeauton.localEntries.v1'
  };

  const I18N = {
    en: {
      pageTitle: 'Ta Eis Heauton — A Portfolio of Thought',
      nav: {
        about: 'About',
        worldview: 'Worldview',
        ai: 'On AI',
        thinking: 'How I Think',
        questions: 'Questions',
        journal: 'Journal'
      },
      mobileNav: {
        about: 'About & Voice',
        worldview: 'Worldview',
        ai: 'Thoughts on AI',
        thinking: 'How I Think',
        questions: 'Open Questions',
        journal: 'Living Journal'
      },
      actions: {
        writeNote: 'Write Note',
        writeDatedNote: '+ Write a dated note',
        menu: 'Menu',
        light: 'Light',
        dark: 'Dark'
      },
      dock: {
        about: 'Voice',
        worldview: 'Views',
        ai: 'AI',
        thinking: 'Mind',
        questions: '10 Qs',
        write: 'Note'
      },
      mobile: {
        swipeExplore: 'Swipe to explore',
        swipeHabits: 'Swipe through 6 habits',
        swipeQuestions: 'Swipe 4 core questions',
        swipeThreads: 'Swipe 5 threads'
      },
      hero: {
        kickerPrefix: 'Living Portfolio · Snapshot',
        headline: 'A record of an <em>evolving mind</em>,<br />not a declaration of final answers.',
        ctaPrimary: 'Explore how I think',
        ctaSecondary: '10 open questions',
        pillar1: 'Imperfection as beauty',
        pillar2: 'Intelligence beyond imitation',
        pillar3: 'Curiosity without dogma',
        scroll: 'Scroll'
      },
      about: {
        eyebrow: '01 — About & Voice',
        heading: 'Why this exists,<br /><em>in my own words.</em>',
        directTag: 'Direct Voice',
        recordedPrefix: 'Recorded'
      },
      quote: {
        attributionPrefix: 'Original thought · Recorded'
      },
      worldview: {
        eyebrow: '02 — Current Worldview',
        heading: 'How I look at humanity<br /><em>&amp; other minds.</em>',
        intro: 'Not a fixed ideology — just what feels clearest today, held lightly enough to evolve tomorrow.',
        cardPrefix: 'Perspective'
      },
      ai: {
        eyebrow: '03 — Featured Inquiry',
        heading: 'Why does AI need to<br /><em>look and sound human?</em>',
        intro: 'Questioning the assumption that advanced intelligence must wear a human face, voice, or personality to be worth understanding.',
        assumptionKicker: 'The Assumption Worth Questioning',
        possibilityKicker: 'Possibility to Explore',
        humanLabel: 'Human Presence',
        aiLabel: 'Non-Human Intelligence',
        workingThoughtLabel: 'Working Thought'
      },
      thinking: {
        eyebrow: '04 — Way of Thinking',
        heading: 'How I tend to<br /><em>approach questions.</em>',
        lensesKicker: 'Philosophical Lenses · Current Direction, Not a Fixed Identity',
        lensesHeading: 'Ideas I think <em>with</em>, not labels I wear.',
        lensBadge: 'Lens · Not a fixed doctrine',
        workingInterp: 'Working interpretation'
      },
      questions: {
        eyebrow: '05 — Open Inquiries',
        heading: 'Ten questions<br /><em>worth keeping open.</em>',
        intro: 'A personal philosophy shouldn’t just collect conclusions. Click any question to sit with it or leave a dated reflection in the margin.',
        publishGitHub: 'Publish reflections to GitHub ↗',
        export: 'Download .md',
        reflect: 'Reflect',
        reflectionOne: '1 reflection',
        reflectionMany: '{n} reflections',
        placeholder: 'Leave a dated thought, contradiction, or tentative answer without closing the question…',
        savedHint: 'Saved privately in your browser',
        keepBtn: 'Keep reflection',
        removeBtn: 'Remove',
        exportTitle: 'Reflections on Open Questions'
      },
      journal: {
        eyebrow: '06 — Living Journal',
        heading: 'Dated fragments,<br /><em>revisits &amp; shifts.</em>',
        intro: 'Thoughts evolve. Rather than silently rewriting old pages, new entries are added with dates so contradictions and growth stay visible.',
        addBtn: '+ Add dated fragment',
        localDraft: 'Local draft',
        revisitsPrefix: 'Revisits',
        publishMd: 'Publish on GitHub ↗',
        downloadMd: 'Download .md',
        removeDraft: 'Remove draft'
      },
      ethos: {
        kicker: 'How I Keep This Site',
        heading: 'Seven personal<br /><em>ground rules.</em>'
      },
      footer: {
        dedicationLabel: 'Dedication',
        dedicationText: 'With love to my family, and to everyone I have loved — and everyone I have hurt along the way.',
        creditLabel: 'Website Credit',
        creditText: 'This website was created by <strong>99% AI</strong> and <strong>1% of my thoughts</strong>.',
        editorialLabel: 'Editorial Note · Transparency',
        synced: '99% AI · 1% my thoughts — hosted on <a href="https://github.com/leonpack/archive" target="_blank" rel="noopener noreferrer">leonpack/archive</a>',
        draftBtn: '+ Draft entry',
        backToTop: 'Back to top ↑'
      },
      composer: {
        kicker: 'Living Journal · New Entry',
        title: 'Write a dated fragment',
        note: 'Write naturally — fragments, open questions, and contradictions are welcome. Clicking <strong>Publish on GitHub</strong> opens a pre-filled file in <code>leonpack/archive/entries/</code>; just tap <strong>Commit</strong> and GitHub Pages updates automatically.',
        date: 'Date',
        kind: 'Kind',
        entryTitle: 'Title',
        titlePlaceholder: 'e.g., On why memory limits shape meaning',
        voice: 'Voice',
        fileLang: 'File language',
        revisits: 'Revisits (optional)',
        standalone: 'Standalone note',
        bodyLabel: 'Thought (Markdown supported)',
        bodyPlaceholder: 'Write naturally. Use > for quotes or blank lines between paragraphs.',
        publish: 'Publish on GitHub ↗',
        saveDraft: 'Save draft',
        download: 'Or download .md locally'
      },
      kinds: {
        snapshot: 'Snapshot',
        fragment: 'Fragment',
        reflection: 'Reflection',
        contradiction: 'Contradiction',
        revisit: 'Revisit',
        question: 'Open Question'
      },
      voices: {
        direct: 'My own words',
        interpretation: 'Working thought',
        lens: 'Philosophical lens'
      },
      revisitTargets: [
        { id: 'about', label: 'About & Personal Statement' },
        { id: 'worldview', label: 'Worldview' },
        { id: 'ai', label: 'Thoughts on Artificial Intelligence' },
        { id: 'thinking', label: 'How I Think & Philosophical Lenses' },
        { id: 'questions', label: 'Ten Open Questions' }
      ],
      toasts: {
        noteSaved: 'Reflection kept on this question.',
        noteRemoved: 'Reflection removed.',
        noNotesToExport: 'No reflections saved yet — click any question to add one.',
        exportedNotes: 'Exported reflections as Markdown.',
        openingGitHub: 'Opening GitHub — tap Commit changes to publish live in ~20s.',
        entrySaved: 'Draft saved locally in your browser.',
        draftRemoved: 'Draft removed.',
        fillBeforeDownload: 'Add a title and thought first.',
        downloaded: 'Downloaded {file}'
      }
    },

    vi: {
      pageTitle: 'Ta Eis Heauton — Hồ Sơ Tư Duy Cá Nhân',
      nav: {
        about: 'Về tôi',
        worldview: 'Thế giới quan',
        ai: 'Về AI',
        thinking: 'Cách tư duy',
        questions: 'Câu hỏi mở',
        journal: 'Ghi chép'
      },
      mobileNav: {
        about: 'Về tôi & Tiếng nói',
        worldview: 'Thế giới quan',
        ai: 'Suy nghĩ về AI',
        thinking: 'Cách tôi tư duy',
        questions: 'Câu hỏi đáng giữ mở',
        journal: 'Ghi chép sống'
      },
      actions: {
        writeNote: 'Viết ghi chú',
        writeDatedNote: '+ Viết ghi chú mới',
        menu: 'Danh mục',
        light: 'Sáng',
        dark: 'Tối'
      },
      dock: {
        about: 'Tôi',
        worldview: 'Góc nhìn',
        ai: 'AI',
        thinking: 'Tư duy',
        questions: '10 câu',
        write: 'Ghi chú'
      },
      mobile: {
        swipeExplore: 'Vuốt để khám phá',
        swipeHabits: 'Vuốt qua 6 thói quen',
        swipeQuestions: 'Vuốt 4 câu hỏi trọng tâm',
        swipeThreads: 'Vuốt 5 mạch tư duy'
      },
      hero: {
        kickerPrefix: 'Hồ Sơ Tư Duy Sống · Lát cắt',
        headline: 'Hồ sơ của một <em>tâm trí đang tiến hóa</em>,<br />không phải tuyên ngôn của đáp án cuối cùng.',
        ctaPrimary: 'Khám phá cách tôi tư duy',
        ctaSecondary: '10 câu hỏi mở',
        pillar1: 'Sự bất toàn mang vẻ đẹp riêng',
        pillar2: 'Trí tuệ vượt ngoài sự bắt chước',
        pillar3: 'Tò mò không giáo điều',
        scroll: 'Cuộn xuống'
      },
      about: {
        eyebrow: '01 — Về tôi & Tiếng nói',
        heading: 'Vì sao nơi này tồn tại,<br /><em>bằng chính lời của tôi.</em>',
        directTag: 'Tiếng nói trực tiếp',
        recordedPrefix: 'Ghi lại ngày'
      },
      quote: {
        attributionPrefix: 'Suy nghĩ nguyên bản · Ghi lại ngày'
      },
      worldview: {
        eyebrow: '02 — Thế giới quan hiện tại',
        heading: 'Cách tôi nhìn nhân loại<br /><em>&amp; những tâm trí khác.</em>',
        intro: 'Không phải hệ tư tưởng cố định — chỉ là những điều rõ ràng nhất hôm nay, được giữ đủ nhẹ để có thể đổi thay vào ngày mai.',
        cardPrefix: 'Góc nhìn'
      },
      ai: {
        eyebrow: '03 — Câu hỏi trọng tâm',
        heading: 'Tại sao AI cứ phải<br /><em>trông và nói như con người?</em>',
        intro: 'Đặt dấu hỏi cho giả định rằng một trí tuệ phát triển phải mang gương mặt, giọng nói hay nhân cách con người mới đáng được thấu hiểu.',
        assumptionKicker: 'Giả định đáng để chất vấn',
        possibilityKicker: 'Khả năng để khám phá',
        humanLabel: 'Dấu ấn con người',
        aiLabel: 'Trí tuệ phi nhân loại',
        workingThoughtLabel: 'Suy nghĩ đang mở'
      },
      thinking: {
        eyebrow: '04 — Cách tôi tư duy',
        heading: 'Cách tôi thường<br /><em>tiếp cận câu hỏi.</em>',
        lensesKicker: 'Lăng kính Triết học · Hướng đi hiện tại, không phải bản sắc cố định',
        lensesHeading: 'Những ý tưởng để tư duy <em>cùng</em>, không phải nhãn dán để khoác lên.',
        lensBadge: 'Lăng kính · Không phải học thuyết cố định',
        workingInterp: 'Diễn giải đang vận động'
      },
      questions: {
        eyebrow: '05 — Những câu hỏi bỏ ngỏ',
        heading: 'Mười câu hỏi<br /><em>đáng để giữ mở.</em>',
        intro: 'Triết học cá nhân không chỉ để thu thập kết luận. Nhấn vào bất kỳ câu hỏi nào để dừng lại cùng nó hoặc lưu một suy ngẫm có đề ngày bên lề.',
        publishGitHub: 'Xuất bản suy ngẫm lên GitHub ↗',
        export: 'Tải .md',
        reflect: 'Suy ngẫm',
        reflectionOne: '1 suy ngẫm',
        reflectionMany: '{n} suy ngẫm',
        placeholder: 'Để lại một suy nghĩ có đề ngày, một mâu thuẫn, hay lời đáp tạm thời mà không vội khép lại câu hỏi…',
        savedHint: 'Lưu riêng tư trên trình duyệt của bạn',
        keepBtn: 'Lưu suy ngẫm',
        removeBtn: 'Xóa',
        exportTitle: 'Suy Ngẫm Về Những Câu Hỏi Mở'
      },
      journal: {
        eyebrow: '06 — Ghi chép sống',
        heading: 'Những mảnh suy nghĩ,<br /><em>lần nhìn lại &amp; chuyển dịch.</em>',
        intro: 'Tư duy luôn vận động. Thay vì âm thầm viết lại những trang cũ, mỗi ghi chép mới đều được đề ngày để mâu thuẫn và trưởng thành luôn hiện hữu.',
        addBtn: '+ Thêm mảnh ghi chép',
        localDraft: 'Bản nháp cục bộ',
        revisitsPrefix: 'Nhìn lại',
        publishMd: 'Xuất bản trên GitHub ↗',
        downloadMd: 'Tải tệp .md',
        removeDraft: 'Xóa bản nháp'
      },
      ethos: {
        kicker: 'Cách Tôi Gìn Giữ Nơi Này',
        heading: 'Bảy nguyên tắc<br /><em>của riêng tôi.</em>'
      },
      footer: {
        dedicationLabel: 'Lời tri ân',
        dedicationText: 'Gửi trọn yêu thương đến gia đình tôi, đến tất cả những người tôi từng yêu thương — và cả những người tôi đã làm tổn thương trên chặng đường này.',
        creditLabel: 'Ghi nhận thực hiện',
        creditText: 'Trang web này được tạo nên từ <strong>99% AI</strong> và <strong>1% những suy nghĩ của tôi</strong>.',
        editorialLabel: 'Ghi chú biên tập · Minh bạch',
        synced: '99% AI · 1% suy nghĩ của tôi — lưu trữ tại <a href="https://github.com/leonpack/archive" target="_blank" rel="noopener noreferrer">leonpack/archive</a>',
        draftBtn: '+ Viết nháp mới',
        backToTop: 'Lên đầu trang ↑'
      },
      composer: {
        kicker: 'Ghi chép sống · Mục mới',
        title: 'Viết một mảnh ghi chép có đề ngày',
        note: 'Mọi mảnh suy nghĩ, câu hỏi dang dở hay mâu thuẫn đều được chào đón. Nhấn <strong>Xuất bản trên GitHub</strong> để mở sẵn tệp trong <code>leonpack/archive/entries/</code> — chỉ cần bấm <strong>Commit</strong> là trang sẽ tự cập nhật.',
        date: 'Ngày',
        kind: 'Loại',
        entryTitle: 'Tiêu đề',
        titlePlaceholder: 'VD: Về việc giới hạn trí nhớ tạo nên ý nghĩa ra sao',
        voice: 'Góc nói',
        fileLang: 'Ngôn ngữ tệp',
        revisits: 'Nhìn lại phần (tùy chọn)',
        standalone: 'Ghi chép độc lập',
        bodyLabel: 'Nội dung (hỗ trợ Markdown)',
        bodyPlaceholder: 'Viết tự nhiên theo suy nghĩ của bạn. Dùng dấu > cho trích dẫn hoặc dòng trống để tách đoạn.',
        publish: 'Xuất bản trên GitHub ↗',
        saveDraft: 'Lưu nháp',
        download: 'Hoặc tải tệp .md về máy'
      },
      kinds: {
        snapshot: 'Lát cắt',
        fragment: 'Mảnh suy nghĩ',
        reflection: 'Suy ngẫm',
        contradiction: 'Mâu thuẫn',
        revisit: 'Nhìn lại',
        question: 'Câu hỏi mở'
      },
      voices: {
        direct: 'Lời của chính tôi',
        interpretation: 'Suy nghĩ đang mở',
        lens: 'Lăng kính triết học'
      },
      revisitTargets: [
        { id: 'about', label: 'Về tôi & Tuyên ngôn cá nhân' },
        { id: 'worldview', label: 'Thế giới quan' },
        { id: 'ai', label: 'Suy nghĩ về Trí tuệ Nhân tạo' },
        { id: 'thinking', label: 'Cách tôi tư duy & Lăng kính triết học' },
        { id: 'questions', label: 'Mười câu hỏi mở' }
      ],
      toasts: {
        noteSaved: 'Đã lưu suy ngẫm cho câu hỏi này.',
        noteRemoved: 'Đã xóa suy ngẫm.',
        noNotesToExport: 'Chưa có suy ngẫm nào — nhấn vào một câu hỏi để thêm.',
        exportedNotes: 'Đã xuất các suy ngẫm ra tệp Markdown.',
        openingGitHub: 'Đang mở GitHub — bấm Commit changes để đăng lên trang sau ~20 giây.',
        entrySaved: 'Đã lưu bản nháp cục bộ trên trình duyệt.',
        draftRemoved: 'Đã xóa bản nháp cục bộ.',
        fillBeforeDownload: 'Vui lòng nhập tiêu đề và nội dung trước.',
        downloaded: 'Đã tải xuống {file}'
      }
    }
  };

  const rawArchive = window.ARCHIVE_DATA;
  if (!rawArchive) {
    console.error('ARCHIVE_DATA missing. Run `npm run build` first.');
    return;
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('lang');
      if (q === 'vi' || q === 'en') return q;
    } catch {
      // Ignore URL errors on file://
    }
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'vi' || saved === 'en') return saved;
    return 'en';
  }

  const state = {
    lang: detectInitialLang(),
    questionNotes: loadJSON(STORAGE_KEYS.questionNotes, {}),
    localEntries: loadJSON(STORAGE_KEYS.localEntries, []),
    openQuestions: new Set()
  };

  /* ------------------------------------------------------------------------
     Locale Accessors & Utilities
     ------------------------------------------------------------------------ */

  function t(pathKey) {
    const parts = pathKey.split('.');
    let cur = I18N[state.lang] || I18N.en;
    for (const p of parts) {
      cur = cur?.[p];
    }
    if (cur !== undefined) return cur;
    let fallback = I18N.en;
    for (const p of parts) fallback = fallback?.[p];
    return fallback ?? pathKey;
  }

  function getLocaleData() {
    if (rawArchive.locales && rawArchive.locales[state.lang]) {
      return rawArchive.locales[state.lang];
    }
    return {
      document: rawArchive.document,
      entries: rawArchive.entries || []
    };
  }

  function findSection(key) {
    const doc = getLocaleData().document;
    return doc.sections.find((s) => s.key === key || s.id === key);
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInline(text) {
    let html = escapeHTML(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    return html;
  }

  function stripQuotes(text) {
    return String(text || '').replace(/^["“]+|["”]+$/g, '').trim();
  }

  function slugify(str) {
    return String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'd')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  function downloadFile(filename, content) {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function parseMarkdownBodyToBlocks(rawBody) {
    const lines = String(rawBody || '').replace(/\r\n/g, '\n').split('\n');
    const blocks = [];
    let i = 0;
    while (i < lines.length) {
      const trimmed = lines[i].trim();
      if (!trimmed) {
        i += 1;
        continue;
      }
      if (trimmed.startsWith('>')) {
        const q = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          q.push(lines[i].trim().replace(/^>\s?/, ''));
          i += 1;
        }
        blocks.push({ type: 'blockquote', text: q.join(' '), isVerbatim: true });
        continue;
      }
      const p = [];
      while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith('>')) {
        p.push(lines[i].trim());
        i += 1;
      }
      if (p.length) blocks.push({ type: 'p', text: p.join(' ') });
    }
    return blocks;
  }

  /* ------------------------------------------------------------------------
     Theme & Language Switching
     ------------------------------------------------------------------------ */

  function updateThemeLabel() {
    const theme = document.documentElement.getAttribute('data-theme') || 'obsidian';
    const label = document.getElementById('theme-label');
    if (label) {
      label.textContent = theme === 'obsidian' ? t('actions.light') : t('actions.dark');
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeLabel();
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    applyTheme(saved || 'obsidian');

    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'obsidian';
        const next = cur === 'obsidian' ? 'gallery' : 'obsidian';
        applyTheme(next);
        localStorage.setItem(STORAGE_KEYS.theme, next);
      });
    }
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (typeof val === 'string') el.innerHTML = val;
    });

    const titleInput = document.getElementById('entry-title');
    if (titleInput) titleInput.placeholder = t('composer.titlePlaceholder');

    const bodyInput = document.getElementById('entry-body');
    if (bodyInput) bodyInput.placeholder = t('composer.bodyPlaceholder');

    // Sync language switcher active buttons
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const active = btn.getAttribute('data-set-lang') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    updateThemeLabel();
    populateRevisitsSelect();
  }

  function setLanguage(lang, isInitial = false) {
    if (lang !== 'en' && lang !== 'vi') return;
    state.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);

    applyStaticTranslations();
    renderHeroAndAbout();
    renderQuoteAndWorldview();
    renderAIShowcase();
    renderThinkingAndLenses();
    renderQuestionsWall();
    renderJournal();
    renderPrinciplesAndFooter();
    initCarousels();
    observeReveals(!isInitial);
  }

  function initLanguageSwitchers() {
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-set-lang');
        if (next && next !== state.lang) {
          setLanguage(next, false);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Portfolio Sections from Localized ARCHIVE_DATA
     ------------------------------------------------------------------------ */

  function renderHeroAndAbout() {
    const { meta, epigraph } = getLocaleData().document;
    const updated = meta.lastUpdated || '2026-12-06';

    const kicker = document.getElementById('hero-kicker');
    const subtitle = document.getElementById('hero-subtitle');
    const aboutEpigraph = document.getElementById('about-epigraph');
    const aboutDate = document.getElementById('about-date');
    const quoteAttr = document.getElementById('quote-attribution-text');

    if (kicker) kicker.textContent = `${t('hero.kickerPrefix')} ${updated}`;
    if (subtitle && meta.subtitle) subtitle.textContent = meta.subtitle;
    if (aboutEpigraph && epigraph) aboutEpigraph.textContent = epigraph;
    if (aboutDate) aboutDate.textContent = `${t('about.recordedPrefix')} ${updated}`;
    if (quoteAttr) quoteAttr.textContent = `${t('quote.attributionPrefix')} ${updated}`;

    // Personal Statement (Section 8)
    const statementSec = findSection('personal-statement');
    const statementEl = document.getElementById('personal-statement-body');
    if (statementEl && statementSec) {
      statementEl.innerHTML = statementSec.intro
        .filter((b) => b.type === 'p')
        .map((b) => `<p>${formatInline(b.text)}</p>`)
        .join('');
    }

    // Purpose context (Section 1)
    const purposeSec = findSection('purpose');
    const purposeEl = document.getElementById('purpose-context');
    if (purposeEl && purposeSec) {
      const nonAnchor = purposeSec.intro.filter(
        (b) => b.type === 'p' && !(b.text.startsWith('**') && b.text.endsWith('**'))
      );
      purposeEl.innerHTML = nonAnchor.map((b) => `<p>${formatInline(b.text)}</p>`).join('');
    }
  }

  function renderQuoteAndWorldview() {
    const worldviewSec = findSection('current-worldview');
    if (!worldviewSec) return;

    const quoteEl = document.getElementById('verbatim-quote-text');
    let foundQuote = null;
    worldviewSec.subsections.forEach((sub) => {
      sub.blocks.forEach((b) => {
        if (b.type === 'blockquote' && !foundQuote) {
          foundQuote = stripQuotes(b.text);
        }
      });
    });
    if (quoteEl && foundQuote) {
      quoteEl.textContent = foundQuote;
    }

    const grid = document.getElementById('worldview-grid');
    if (!grid) return;

    grid.innerHTML = worldviewSec.subsections
      .map((sub, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const bodyHTML = sub.blocks
          .map((b) => {
            if (b.type === 'blockquote') {
              return `<blockquote class="card-inline-quote">${formatInline(b.text)}</blockquote>`;
            }
            return `<p>${formatInline(b.text)}</p>`;
          })
          .join('');

        return `
          <article class="worldview-card reveal" id="${escapeHTML(sub.id)}">
            <div>
              <span class="card-index">${escapeHTML(t('worldview.cardPrefix'))} ${num}</span>
              <h3 class="card-title">${escapeHTML(sub.title)}</h3>
            </div>
            <div class="card-body">${bodyHTML}</div>
          </article>
        `;
      })
      .join('');
  }

  function renderAIShowcase() {
    const aiSec = findSection('thoughts-on-artificial-intelligence');
    const container = document.getElementById('ai-showcase');
    if (!aiSec || !container) return;

    const whySub = aiSec.subsections[0];
    const beyondSub = aiSec.subsections[1];

    const whyParagraphs = (whySub?.blocks || []).filter(
      (b) => b.type === 'p' && !b.text.endsWith(':')
    );
    const whyQuestions = (whySub?.blocks || []).find((b) => b.type === 'ul')?.items || [];

    const beyondParagraphs = [];
    let humansBringText = '';
    let aiBringsText = '';
    let workingThoughtText = '';

    (beyondSub?.blocks || []).forEach((b) => {
      if (b.type !== 'p') return;
      if (
        b.text.startsWith('**Working thought:**') ||
        b.text.startsWith('**Suy nghĩ đang mở:**')
      ) {
        workingThoughtText = b.text.replace(/^\*\*[^*]+:\*\*\s*/, '');
      } else if (b.text.startsWith('Humans bring ')) {
        const splitIdx = b.text.indexOf(' AI may bring ');
        if (splitIdx !== -1) {
          humansBringText = b.text.slice(0, splitIdx).trim();
          aiBringsText = b.text.slice(splitIdx + 1).trim();
        } else {
          beyondParagraphs.push(b.text);
        }
      } else if (b.text.startsWith('Con người mang đến ')) {
        const splitIdx = b.text.indexOf(' AI có thể mang đến ');
        if (splitIdx !== -1) {
          humansBringText = b.text.slice(0, splitIdx).trim();
          aiBringsText = b.text.slice(splitIdx + 1).trim();
        } else {
          beyondParagraphs.push(b.text);
        }
      } else {
        beyondParagraphs.push(b.text);
      }
    });

    container.innerHTML = `
      <div class="ai-split-panel">
        <article class="ai-narrative-card reveal" id="${escapeHTML(whySub?.id || 'why-ai')}">
          <span class="sub-kicker">${escapeHTML(t('ai.assumptionKicker'))}</span>
          <h3>${escapeHTML(whySub?.title || '')}</h3>
          ${whyParagraphs.map((b) => `<p>${formatInline(b.text)}</p>`).join('')}
        </article>

        <div class="ai-questions-col">
          <div class="swipe-cue" aria-hidden="true">
            <span>${escapeHTML(t('mobile.swipeQuestions'))}</span>
            <span class="swipe-arrow">&rarr;</span>
          </div>
          <div class="ai-questions-stack reveal" data-carousel="ai-questions">
            ${whyQuestions
              .map(
                (q, i) => `
                <div class="ai-q-card">
                  <span class="ai-q-num">0${i + 1}</span>
                  <p class="ai-q-text">${formatInline(q)}</p>
                </div>
              `
              )
              .join('')}
          </div>
          <div class="carousel-dots" data-dots-for="ai-questions" aria-hidden="true"></div>
        </div>
      </div>

      <article class="ai-beyond-panel reveal" id="${escapeHTML(beyondSub?.id || 'beyond-imitation')}">
        <div class="beyond-grid">
          <div class="beyond-text">
            <span class="sub-kicker">${escapeHTML(t('ai.possibilityKicker'))}</span>
            <h3>${escapeHTML(beyondSub?.title || '')}</h3>
            ${beyondParagraphs.map((txt) => `<p>${formatInline(txt)}</p>`).join('')}
          </div>

          <div>
            ${
              humansBringText && aiBringsText
                ? `
                <div class="cooperation-columns">
                  <div class="coop-box coop-box-human">
                    <span class="coop-box-label">${escapeHTML(t('ai.humanLabel'))}</span>
                    <p>${formatInline(humansBringText)}</p>
                  </div>
                  <div class="coop-box coop-box-ai">
                    <span class="coop-box-label">${escapeHTML(t('ai.aiLabel'))}</span>
                    <p>${formatInline(aiBringsText)}</p>
                  </div>
                </div>
              `
                : ''
            }
            ${
              workingThoughtText
                ? `
                <div class="working-thought-banner">
                  <span class="working-thought-kicker">${escapeHTML(t('ai.workingThoughtLabel'))}</span>
                  <p>${formatInline(workingThoughtText)}</p>
                </div>
              `
                : ''
            }
          </div>
        </div>
      </article>
    `;
  }

  function renderThinkingAndLenses() {
    const approachSec = findSection('approach');
    const habitsGrid = document.getElementById('habits-grid');
    const disclaimerEl = document.getElementById('thinking-disclaimer');

    if (approachSec && habitsGrid) {
      const list = approachSec.intro.find((b) => b.type === 'ul')?.items || [];
      const closing = approachSec.intro.filter((b) => b.type === 'p').slice(-1)[0];
      if (disclaimerEl && closing) {
        disclaimerEl.textContent = closing.text;
      }

      habitsGrid.innerHTML = list
        .map((item, idx) => {
          const match = item.match(/^\*\*([^*]+):\*\*\s*(.*)$/);
          const title = match ? match[1] : `0${idx + 1}`;
          const desc = match ? match[2] : item;
          return `
            <article class="habit-card reveal">
              <span class="habit-num">0${idx + 1}</span>
              <h3 class="habit-title">${escapeHTML(title)}</h3>
              <p class="habit-desc">${formatInline(desc)}</p>
            </article>
          `;
        })
        .join('');
    }

    const philSec = findSection('philosophy');
    const lensesNote = document.getElementById('lenses-intro-note');
    const lensesDuo = document.getElementById('lenses-duo');
    const emergingPanel = document.getElementById('emerging-panel');

    if (philSec) {
      if (lensesNote && philSec.intro[0]) {
        lensesNote.textContent = philSec.intro[0].text;
      }

      const lensSubs = philSec.subsections.filter((s) => s.voice === 'lens');
      if (lensesDuo) {
        lensesDuo.innerHTML = lensSubs
          .map(
            (sub) => `
            <article class="lens-portrait" id="${escapeHTML(sub.id)}">
              <span class="lens-badge">${escapeHTML(t('thinking.lensBadge'))}</span>
              <h4>${escapeHTML(sub.title)}</h4>
              ${sub.blocks.map((b) => `<p>${formatInline(b.text)}</p>`).join('')}
            </article>
          `
          )
          .join('');
      }

      const emergingSub = philSec.subsections.find((s) => s.voice !== 'lens');
      if (emergingPanel && emergingSub) {
        const items = emergingSub.blocks.find((b) => b.type === 'ul')?.items || [];
        const closing = emergingSub.blocks.filter((b) => b.type === 'p').slice(-1)[0];

        emergingPanel.innerHTML = `
          <div class="emerging-top">
            <h3>${escapeHTML(emergingSub.title)}</h3>
            <span class="emerging-tag">${escapeHTML(closing ? closing.text : t('thinking.workingInterp'))}</span>
          </div>
          <div class="swipe-cue" aria-hidden="true">
            <span>${escapeHTML(t('mobile.swipeThreads'))}</span>
            <span class="swipe-arrow">&rarr;</span>
          </div>
          <ol class="emerging-threads" data-carousel="emerging">
            ${items
              .map(
                (thread, i) => `
                <li>
                  <span class="thread-num">0${i + 1}</span>
                  <span>${formatInline(thread)}</span>
                </li>
              `
              )
              .join('')}
          </ol>
          <div class="carousel-dots" data-dots-for="emerging" aria-hidden="true"></div>
        `;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Interactive 10 Open Questions Wall
     ------------------------------------------------------------------------ */

  function getQuestions() {
    const qSec = findSection('questions');
    return qSec?.intro.find((b) => b.type === 'ol')?.items || [];
  }

  function renderQuestionsWall() {
    const wall = document.getElementById('questions-wall');
    if (!wall) return;
    const questions = getQuestions();

    wall.innerHTML = questions
      .map((q, idx) => {
        const qKey = `q-${idx + 1}`;
        const notes = state.questionNotes[qKey] || [];
        const isOpen = state.openQuestions.has(qKey);
        const num = String(idx + 1).padStart(2, '0');
        let noteLabel = t('questions.reflect');
        if (notes.length === 1) noteLabel = t('questions.reflectionOne');
        else if (notes.length > 1) noteLabel = t('questions.reflectionMany').replace('{n}', notes.length);

        return `
          <div class="question-item ${isOpen ? 'is-open' : ''}" data-qkey="${qKey}">
            <button
              type="button"
              class="question-trigger"
              data-toggle-q="${qKey}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
            >
              <span class="q-index">${num}</span>
              <span class="q-title">${formatInline(q)}</span>
              <span class="q-status">
                <span>${escapeHTML(noteLabel)}</span>
                <span class="q-plus" aria-hidden="true">+</span>
              </span>
            </button>

            <div class="question-drawer" ${isOpen ? '' : 'hidden'}>
              ${
                notes.length
                  ? `
                  <div class="q-notes-list">
                    ${notes
                      .map(
                        (n) => `
                        <div class="q-note-chip">
                          <div class="q-note-head">
                            <span>${escapeHTML(n.date)}</span>
                            <button
                              type="button"
                              class="q-note-del"
                              data-del-q="${qKey}"
                              data-note-id="${escapeHTML(n.id)}"
                            >
                              ${escapeHTML(t('questions.removeBtn'))}
                            </button>
                          </div>
                          <p class="q-note-text">${escapeHTML(n.text)}</p>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                `
                  : ''
              }
              <form class="q-note-form" data-q-form="${qKey}">
                <textarea
                  name="note"
                  placeholder="${escapeHTML(t('questions.placeholder'))}"
                  required
                ></textarea>
                <div class="q-note-form-bar">
                  <span class="q-note-hint">${escapeHTML(t('questions.savedHint'))} · ${todayISO()}</span>
                  <button type="submit" class="btn-subtle btn-compact">${escapeHTML(t('questions.keepBtn'))}</button>
                </div>
              </form>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function bindQuestionsEvents() {
    const wall = document.getElementById('questions-wall');
    if (!wall) return;

    wall.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-toggle-q]');
      if (toggle) {
        const key = toggle.getAttribute('data-toggle-q');
        if (state.openQuestions.has(key)) state.openQuestions.delete(key);
        else state.openQuestions.add(key);
        renderQuestionsWall();
        return;
      }

      const del = e.target.closest('[data-del-q]');
      if (del) {
        const key = del.getAttribute('data-del-q');
        const id = del.getAttribute('data-note-id');
        state.questionNotes[key] = (state.questionNotes[key] || []).filter((n) => n.id !== id);
        if (!state.questionNotes[key].length) delete state.questionNotes[key];
        saveJSON(STORAGE_KEYS.questionNotes, state.questionNotes);
        renderQuestionsWall();
        showToast(t('toasts.noteRemoved'));
      }
    });

    wall.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-q-form]');
      if (!form) return;
      e.preventDefault();
      const key = form.getAttribute('data-q-form');
      const ta = form.querySelector('textarea');
      const text = ta ? ta.value.trim() : '';
      if (!text) return;

      if (!state.questionNotes[key]) state.questionNotes[key] = [];
      state.questionNotes[key].push({
        id: `n-${Date.now()}`,
        date: todayISO(),
        text
      });
      state.openQuestions.add(key);
      saveJSON(STORAGE_KEYS.questionNotes, state.questionNotes);
      renderQuestionsWall();
      showToast(t('toasts.noteSaved'));
    });

    const buildReflectionsPayload = () => {
      const questions = getQuestions();
      const total = Object.values(state.questionNotes).reduce((s, a) => s + a.length, 0);
      if (!total) return null;
      const title = t('questions.exportTitle');
      const lines = [
        '---',
        `date: ${todayISO()}`,
        `title: ${title}`,
        'kind: reflection',
        'voice: direct',
        'revisits: "questions"',
        '---',
        ''
      ];
      questions.forEach((q, idx) => {
        const notes = state.questionNotes[`q-${idx + 1}`];
        if (!notes?.length) return;
        lines.push(`**${String(idx + 1).padStart(2, '0')} — ${q}**`, '');
        notes.forEach((n) => lines.push(`- **${n.date}:** ${n.text}`));
        lines.push('');
      });
      const suffix = state.lang === 'vi' ? '.vi.md' : '.md';
      return {
        filename: `${todayISO()}-question-reflections${suffix}`,
        content: lines.join('\n'),
        title
      };
    };

    const publishNotesBtn = document.getElementById('publish-notes-btn');
    if (publishNotesBtn) {
      publishNotesBtn.addEventListener('click', () => {
        const payload = buildReflectionsPayload();
        if (!payload) {
          showToast(t('toasts.noNotesToExport'));
          return;
        }
        const url = buildGitHubNewFileURL(
          payload.filename,
          payload.content,
          `Add reflections: ${payload.title}`
        );
        window.open(url, '_blank', 'noopener,noreferrer');
        showToast(t('toasts.openingGitHub'));
      });
    }

    const exportBtn = document.getElementById('export-notes-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const payload = buildReflectionsPayload();
        if (!payload) {
          showToast(t('toasts.noNotesToExport'));
          return;
        }
        downloadFile(payload.filename, payload.content);
        showToast(t('toasts.exportedNotes'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     Living Journal, GitHub Publishing & Ground Rules
     ------------------------------------------------------------------------ */

  function buildGitHubNewFileURL(filename, content, commitMessage) {
    const base = `https://github.com/${GITHUB_REPO.owner}/${GITHUB_REPO.name}/new/${GITHUB_REPO.branch}/${GITHUB_REPO.entriesDir}`;
    const params = new URLSearchParams({
      filename,
      value: content,
      message: commitMessage || `Add entry: ${filename}`
    });
    return `${base}?${params.toString()}`;
  }

  function getEntryFilename(entry) {
    const lang = entry.fileLang || state.lang;
    const suffix = lang === 'vi' ? '.vi.md' : '.md';
    return `${entry.date}-${slugify(entry.title) || 'note'}${suffix}`;
  }

  function buildEntryMarkdown(entry) {
    return [
      '---',
      `date: ${entry.date}`,
      `title: ${entry.title}`,
      `kind: ${entry.kind}`,
      `voice: ${entry.voice}`,
      `revisits: "${entry.revisits || ''}"`,
      '---',
      '',
      entry.rawBody ||
        (entry.blocks || [])
          .map((b) => (b.type === 'blockquote' ? `> ${b.text}` : b.text))
          .join('\n\n'),
      ''
    ].join('\n');
  }

  function renderJournal() {
    const grid = document.getElementById('journal-grid');
    if (!grid) return;

    const repoEntries = getLocaleData().entries || [];
    const combined = [...state.localEntries, ...repoEntries].sort((a, b) =>
      String(b.date).localeCompare(String(a.date))
    );

    grid.innerHTML = combined
      .map((entry) => {
        const blocks = entry.blocks || parseMarkdownBodyToBlocks(entry.rawBody);
        const kindKey = entry.kind || 'fragment';
        const kindLabel = t(`kinds.${kindKey}`) || kindKey;
        const bodyHTML = blocks
          .map((b) => {
            if (b.type === 'blockquote') {
              return `<blockquote class="card-inline-quote">${formatInline(b.text)}</blockquote>`;
            }
            return `<p>${formatInline(b.text)}</p>`;
          })
          .join('');

        return `
          <article class="journal-card">
            <div class="journal-meta">
              <div class="journal-meta-left">
                <time class="journal-date" datetime="${escapeHTML(entry.date)}">${escapeHTML(entry.date)}</time>
                <span class="journal-kind">${escapeHTML(kindLabel)}</span>
                ${
                  entry.source === 'local'
                    ? `<span class="journal-draft-tag">${escapeHTML(t('journal.localDraft'))}</span>`
                    : ''
                }
              </div>
              ${entry.filename ? `<span class="q-note-hint">${escapeHTML(entry.filename)}</span>` : ''}
            </div>

            <h3 class="journal-title">${escapeHTML(entry.title)}</h3>

            ${
              entry.revisits
                ? `<p class="journal-revisits">${escapeHTML(t('journal.revisitsPrefix'))} <a href="#${escapeHTML(
                    entry.revisits
                  )}">${escapeHTML(entry.revisitsLabel || entry.revisits)}</a></p>`
                : ''
            }

            <div class="journal-body">${bodyHTML}</div>

            ${
              entry.source === 'local'
                ? `
                <div class="journal-actions">
                  <button type="button" class="text-action" data-publish-entry="${escapeHTML(entry.id)}">${escapeHTML(
                    t('journal.publishMd')
                  )}</button>
                  <button type="button" class="text-action text-action-muted" data-dl-entry="${escapeHTML(entry.id)}">${escapeHTML(
                    t('journal.downloadMd')
                  )}</button>
                  <button type="button" class="q-note-del" data-del-entry="${escapeHTML(entry.id)}">${escapeHTML(
                    t('journal.removeDraft')
                  )}</button>
                </div>
              `
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  function bindJournalEvents() {
    const grid = document.getElementById('journal-grid');
    if (!grid) return;

    grid.addEventListener('click', (e) => {
      const pub = e.target.closest('[data-publish-entry]');
      if (pub) {
        const entry = state.localEntries.find((x) => x.id === pub.getAttribute('data-publish-entry'));
        if (!entry) return;
        const filename = getEntryFilename(entry);
        const url = buildGitHubNewFileURL(
          filename,
          buildEntryMarkdown(entry),
          `Add entry: ${entry.title}`
        );
        window.open(url, '_blank', 'noopener,noreferrer');
        showToast(t('toasts.openingGitHub'));
        return;
      }

      const dl = e.target.closest('[data-dl-entry]');
      if (dl) {
        const entry = state.localEntries.find((x) => x.id === dl.getAttribute('data-dl-entry'));
        if (!entry) return;
        const filename = getEntryFilename(entry);
        downloadFile(filename, buildEntryMarkdown(entry));
        showToast(t('toasts.downloaded').replace('{file}', filename));
        return;
      }

      const del = e.target.closest('[data-del-entry]');
      if (del) {
        const id = del.getAttribute('data-del-entry');
        state.localEntries = state.localEntries.filter((x) => x.id !== id);
        saveJSON(STORAGE_KEYS.localEntries, state.localEntries);
        renderJournal();
        showToast(t('toasts.draftRemoved'));
      }
    });
  }

  function renderPrinciplesAndFooter() {
    const pSec = findSection('principles');
    const listEl = document.getElementById('principles-list');
    if (pSec && listEl) {
      const items = pSec.intro.find((b) => b.type === 'ul')?.items || [];
      listEl.innerHTML = items
        .map(
          (item, i) => `
          <li>
            <span class="ethos-num">0${i + 1}</span>
            <span>${formatInline(item)}</span>
          </li>
        `
        )
        .join('');
    }

    const edSec = findSection('editorial-note');
    const edEl = document.getElementById('footer-editorial');
    if (edSec && edEl) {
      edEl.innerHTML = `
        <span class="footer-editorial-label">${escapeHTML(t('footer.editorialLabel'))}</span>
        ${edSec.intro.map((b) => `<p>${formatInline(b.text)}</p>`).join('')}
      `;
    }
  }

  /* ------------------------------------------------------------------------
     Composer Drawer & Mobile Menu
     ------------------------------------------------------------------------ */

  function populateRevisitsSelect() {
    const select = document.getElementById('entry-revisits');
    if (!select) return;
    const prev = select.value;
    const targets = t('revisitTargets') || [];
    select.innerHTML =
      `<option value="">${escapeHTML(t('composer.standalone'))}</option>` +
      targets.map((item) => `<option value="${item.id}">${escapeHTML(item.label)}</option>`).join('');
    if (prev) select.value = prev;
  }

  function openComposer() {
    const drawer = document.getElementById('composer-drawer');
    const backdrop = document.getElementById('composer-backdrop');
    const dateInput = document.getElementById('entry-date');
    const langSelect = document.getElementById('entry-lang');
    if (dateInput && !dateInput.value) dateInput.value = todayISO();
    if (langSelect) langSelect.value = state.lang;
    if (drawer) drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('sheet-open');
    const titleEl = document.getElementById('entry-title');
    if (titleEl && window.innerWidth > 768) setTimeout(() => titleEl.focus(), 50);
  }

  function closeComposer() {
    const drawer = document.getElementById('composer-drawer');
    const backdrop = document.getElementById('composer-backdrop');
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
    document.body.classList.remove('sheet-open');
  }

  function initComposer() {
    populateRevisitsSelect();

    ['open-composer-btn', 'journal-add-btn', 'footer-add-btn', 'mobile-write-btn', 'dock-write-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          closeMobileMenu();
          openComposer();
        });
      }
    });

    // Mobile bottom-sheet swipe-down gesture on handle
    const handle = document.querySelector('#composer-drawer .sheet-handle');
    if (handle) {
      let startY = 0;
      handle.addEventListener(
        'touchstart',
        (e) => {
          startY = e.touches[0]?.clientY || 0;
        },
        { passive: true }
      );
      handle.addEventListener(
        'touchend',
        (e) => {
          const endY = e.changedTouches[0]?.clientY || 0;
          if (endY - startY > 45) closeComposer();
        },
        { passive: true }
      );
    }

    const closeBtn = document.getElementById('close-composer-btn');
    const backdrop = document.getElementById('composer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeComposer);
    if (backdrop) backdrop.addEventListener('click', closeComposer);

    const readForm = () => {
      const sel = document.getElementById('entry-revisits');
      const rev = sel ? sel.value : '';
      const langSel = document.getElementById('entry-lang');
      return {
        id: `local-${Date.now()}`,
        date: document.getElementById('entry-date').value || todayISO(),
        title: document.getElementById('entry-title').value.trim(),
        kind: document.getElementById('entry-kind').value,
        voice: document.getElementById('entry-voice').value,
        fileLang: langSel ? langSel.value : state.lang,
        revisits: rev,
        revisitsLabel: rev && sel.selectedOptions[0] ? sel.selectedOptions[0].textContent : '',
        rawBody: document.getElementById('entry-body').value.trim(),
        source: 'local'
      };
    };

    const saveLocalPreview = (entry) => {
      entry.blocks = parseMarkdownBodyToBlocks(entry.rawBody);
      state.localEntries.unshift(entry);
      saveJSON(STORAGE_KEYS.localEntries, state.localEntries);
      renderJournal();
    };

    const form = document.getElementById('entry-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const entry = readForm();
        if (!entry.title || !entry.rawBody) {
          showToast(t('toasts.fillBeforeDownload'));
          return;
        }
        const filename = getEntryFilename(entry);
        const url = buildGitHubNewFileURL(
          filename,
          buildEntryMarkdown(entry),
          `Add entry: ${entry.title}`
        );
        saveLocalPreview(entry);
        window.open(url, '_blank', 'noopener,noreferrer');
        form.reset();
        document.getElementById('entry-date').value = todayISO();
        closeComposer();
        showToast(t('toasts.openingGitHub'));
      });
    }

    const saveDraftBtn = document.getElementById('save-local-draft-btn');
    if (saveDraftBtn && form) {
      saveDraftBtn.addEventListener('click', () => {
        const entry = readForm();
        if (!entry.title || !entry.rawBody) {
          showToast(t('toasts.fillBeforeDownload'));
          return;
        }
        saveLocalPreview(entry);
        form.reset();
        document.getElementById('entry-date').value = todayISO();
        closeComposer();
        showToast(t('toasts.entrySaved'));
        const el = document.getElementById('journal');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const dlBtn = document.getElementById('download-entry-md-btn');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        const entry = readForm();
        if (!entry.title || !entry.rawBody) {
          showToast(t('toasts.fillBeforeDownload'));
          return;
        }
        const filename = getEntryFilename(entry);
        downloadFile(filename, buildEntryMarkdown(entry));
        showToast(t('toasts.downloaded').replace('{file}', filename));
      });
    }
  }

  function openMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-toggle');
    if (menu) menu.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const btn = document.getElementById('mobile-menu-toggle');
    if (menu) menu.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function initMobileMenu() {
    const openBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('close-mobile-menu');
    if (openBtn) openBtn.addEventListener('click', openMobileMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeComposer();
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Active Nav & Scroll Reveal
     ------------------------------------------------------------------------ */

  let revealObserver = null;

  function observeReveals(immediateInView = false) {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => {
      if (immediateInView) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.05) {
          el.classList.add('is-visible');
          return;
        }
      }
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  function initScrollBehaviors() {
    const header = document.getElementById('site-header');
    const onScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = ['about', 'worldview', 'ai', 'thinking', 'questions', 'journal'];
    const navLinks = document.querySelectorAll('.site-nav .nav-link');
    const dockLinks = document.querySelectorAll('.touch-dock .dock-item[data-dock-target]');
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (!visible.length) return;
        const activeId = visible[0].target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
        });
        dockLinks.forEach((item) => {
          item.classList.toggle('is-active', item.getAttribute('data-dock-target') === activeId);
        });
      },
      { rootMargin: '-28% 0px -55% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Swipe-Snap Carousel Dot Indicators
     ------------------------------------------------------------------------ */

  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach((track) => {
      const name = track.getAttribute('data-carousel');
      const dotsEl = document.querySelector(`[data-dots-for="${name}"]`);
      if (!dotsEl) return;

      const items = Array.from(track.children);
      if (items.length <= 1) {
        dotsEl.innerHTML = '';
        return;
      }

      dotsEl.innerHTML = items
        .map(
          (_, idx) =>
            `<button type="button" class="carousel-dot ${idx === 0 ? 'is-active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`
        )
        .join('');

      const dots = Array.from(dotsEl.querySelectorAll('.carousel-dot'));

      const setActiveDot = (activeIdx) => {
        dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
      };

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
          const target = items[idx];
          if (!target) return;
          track.scrollTo({
            left: target.offsetLeft - track.offsetLeft,
            behavior: 'smooth'
          });
          setActiveDot(idx);
        });
      });

      if (!track._carouselBound) {
        track._carouselBound = true;
        let rafId = 0;
        track.addEventListener(
          'scroll',
          () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
              const children = Array.from(track.children);
              const curDots = Array.from(dotsEl.querySelectorAll('.carousel-dot'));
              if (!children.length || !curDots.length) return;
              const center = track.scrollLeft + track.clientWidth * 0.38;
              let bestIdx = 0;
              let bestDist = Infinity;
              children.forEach((child, idx) => {
                const pos = child.offsetLeft - track.offsetLeft;
                const dist = Math.abs(pos - center);
                if (dist < bestDist) {
                  bestDist = dist;
                  bestIdx = idx;
                }
              });
              curDots.forEach((d, i) => d.classList.toggle('is-active', i === bestIdx));
            });
          },
          { passive: true }
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     Generative Hero Canvas: Two Distinct Forms of Intelligence in Coexistence
     ------------------------------------------------------------------------ */

  function initMindCanvas() {
    const canvas = document.getElementById('mind-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.65, y: 0.45, tx: 0.65, ty: 0.45 };

    const nodes = [];
    const NODE_COUNT = 38;

    function seedNodes() {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const isOrganic = i < NODE_COUNT / 2;
        nodes.push({
          isOrganic,
          angle: (i / (NODE_COUNT / 2)) * Math.PI * 2,
          radius: isOrganic ? 95 + (i % 5) * 34 : 115 + (i % 4) * 38,
          speed: (isOrganic ? 0.00024 : -0.00019) * (0.7 + (i % 3) * 0.28),
          wobbleAmp: isOrganic ? 18 + (i % 4) * 7 : 5,
          wobbleFreq: isOrganic ? 0.9 + (i % 5) * 0.35 : 0.4,
          size: isOrganic ? 2.1 + (i % 3) * 0.7 : 1.9 + (i % 2) * 0.8,
          phase: i * 1.17
        });
      }
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resize);
    window.addEventListener(
      'mousemove',
      (e) => {
        pointer.tx = e.clientX / Math.max(1, window.innerWidth);
        pointer.ty = e.clientY / Math.max(1, window.innerHeight);
      },
      { passive: true }
    );

    resize();
    seedNodes();

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      const isLight = document.documentElement.getAttribute('data-theme') === 'gallery';
      const warmColor = isLight ? '169, 71, 44' : '212, 106, 73';
      const coolColor = isLight ? '56, 81, 107' : '137, 166, 194';
      const ringAlpha = isLight ? 0.09 : 0.08;

      const shiftX = (pointer.x - 0.5) * 26;
      const shiftY = (pointer.y - 0.5) * 18;

      const cxOrganic = width * (width > 820 ? 0.68 : 0.52) + shiftX * 0.8;
      const cyOrganic = height * 0.42 + shiftY * 0.8;
      const cxGeo = width * (width > 820 ? 0.78 : 0.62) - shiftX * 0.6;
      const cyGeo = height * 0.5 + shiftY * 0.5;

      ctx.strokeStyle = `rgba(${warmColor}, ${ringAlpha})`;
      ctx.lineWidth = 1;
      [125, 205].forEach((r) => {
        ctx.beginPath();
        ctx.ellipse(cxOrganic, cyOrganic, r * 1.15, r * 0.85, 0.25, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.strokeStyle = `rgba(${coolColor}, ${ringAlpha})`;
      [140, 220].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cxGeo, cyGeo, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      const coords = nodes.map((n) => {
        const a = n.angle + time * n.speed;
        const wobble = Math.sin(time * 0.0005 * n.wobbleFreq + n.phase) * n.wobbleAmp;
        const r = n.radius + wobble;
        const cx = n.isOrganic ? cxOrganic : cxGeo;
        const cy = n.isOrganic ? cyOrganic : cyGeo;
        return {
          x: cx + Math.cos(a) * r * (n.isOrganic ? 1.12 : 1),
          y: cy + Math.sin(a) * r * (n.isOrganic ? 0.86 : 1),
          n
        };
      });

      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dx = coords[i].x - coords[j].x;
          const dy = coords[i].y - coords[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 128) {
            const alpha = (1 - dist / 128) * (isLight ? 0.22 : 0.18);
            const sameKind = coords[i].n.isOrganic === coords[j].n.isOrganic;
            const rgb = sameKind
              ? coords[i].n.isOrganic
                ? warmColor
                : coolColor
              : isLight
              ? '140, 101, 40'
              : '201, 166, 107';
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = sameKind ? 0.7 : 0.9;
            ctx.beginPath();
            ctx.moveTo(coords[i].x, coords[i].y);
            ctx.lineTo(coords[j].x, coords[j].y);
            ctx.stroke();
          }
        }
      }

      coords.forEach(({ x, y, n }) => {
        const rgb = n.isOrganic ? warmColor : coolColor;
        ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.65 : 0.72})`;
        if (n.isOrganic) {
          ctx.beginPath();
          ctx.arc(x, y, n.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const s = n.size * 1.25;
          ctx.beginPath();
          ctx.moveTo(x, y - s);
          ctx.lineTo(x + s, y);
          ctx.lineTo(x, y + s);
          ctx.lineTo(x - s, y);
          ctx.closePath();
          ctx.fill();
        }
      });

      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    requestAnimationFrame(drawFrame);
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */

  initTheme();
  initLanguageSwitchers();
  bindQuestionsEvents();
  bindJournalEvents();
  initComposer();
  initMobileMenu();
  initScrollBehaviors();
  setLanguage(state.lang, true);
  initMindCanvas();
})();
