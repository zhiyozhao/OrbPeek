const isEnglish = document.documentElement.lang === 'en';
const demo = document.querySelector('#window-demo');

if (demo) {
  const stateButtons = [...document.querySelectorAll('[data-demo-state]')];
  const hint = demo.querySelector('.demo-hint');
  const trigger = demo.querySelector('[data-peek-trigger]');
  const playback = document.querySelector('[data-playback]');
  const playbackIcon = playback?.querySelector('[data-playback-icon]');
  const playbackLabel = playback?.querySelector('[data-playback-label]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // The window itself appears and hides immediately, just like the app.
  // Only the illustrated pointer moves between targets.
  const sequence = [
    {
      duration: 1700,
      state: 'peeked',
      pointer: 'work',
      shortcut: true,
      hint: isEnglish ? 'Focus a window. Press ⌃⌘← to dock left.' : '选中窗口，按 ⌃⌘← 贴到左边',
    },
    {
      duration: 1700,
      state: 'docked',
      pointer: 'work',
      shortcut: false,
      hint: isEnglish ? 'Docked. Only a narrow preview remains.' : '窗口贴边，只留下一条窄预览',
    },
    {
      duration: 1400,
      state: 'docked',
      pointer: 'strip',
      shortcut: false,
      hint: isEnglish ? 'Move the pointer to the preview strip…' : '把鼠标移到预览条上…',
    },
    {
      duration: 2500,
      state: 'peeked',
      pointer: 'chat',
      shortcut: false,
      hint: isEnglish ? 'The real window returns, ready to use.' : '真实窗口立即回来，可以直接操作',
    },
    {
      duration: 1400,
      state: 'peeked',
      pointer: 'work',
      shortcut: false,
      hint: isEnglish ? 'Move away when you are done…' : '用完以后，把鼠标移开…',
    },
    {
      duration: 1800,
      state: 'docked',
      pointer: 'work',
      shortcut: false,
      hint: isEnglish ? 'The window hides. Your desktop is clear.' : '窗口收起，桌面重新让出来',
    },
  ];

  let currentStep = 0;
  let paused = motion.matches;
  let inView = true;
  let timer = null;

  const setDemoState = (state, message) => {
    demo.dataset.state = state;
    demo.dataset.shortcut = 'false';
    stateButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.demoState === state));
    });
    if (hint) {
      hint.textContent = message || (state === 'peeked'
        ? (isEnglish ? 'Hover the strip. Use the real window.' : '悬停边条，窗口立即回来')
        : (isEnglish ? 'Only a narrow preview remains.' : '平时，只留下一条窄预览'));
    }
  };

  const renderStep = (step) => {
    setDemoState(step.state, step.hint);
    demo.dataset.pointer = step.pointer;
    demo.dataset.shortcut = String(step.shortcut);
  };

  const updatePlaybackButton = () => {
    if (!playback) return;
    playback.setAttribute('aria-pressed', String(!paused));
    playback.setAttribute('aria-label', paused
      ? (isEnglish ? 'Play automatic demo' : '播放自动演示')
      : (isEnglish ? 'Pause automatic demo' : '暂停自动演示'));
    if (playbackIcon) playbackIcon.textContent = paused ? '▶' : 'Ⅱ';
    if (playbackLabel) playbackLabel.textContent = paused
      ? (isEnglish ? 'Play' : '播放')
      : (isEnglish ? 'Pause' : '暂停');
  };

  const schedule = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
    if (paused || !inView || document.hidden) return;
    timer = window.setTimeout(() => {
      currentStep = (currentStep + 1) % sequence.length;
      renderStep(sequence[currentStep]);
      schedule();
    }, sequence[currentStep].duration);
  };

  const setPaused = (value) => {
    paused = value;
    updatePlaybackButton();
    schedule();
  };

  playback?.addEventListener('click', () => setPaused(!paused));

  stateButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const state = button.dataset.demoState;
      currentStep = state === 'peeked' ? 3 : 1;
      setPaused(true);
      demo.dataset.pointer = state === 'peeked' ? 'chat' : 'work';
      setDemoState(state);
    });
  });

  if (trigger) {
    trigger.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      currentStep = 3;
      setPaused(true);
      demo.dataset.pointer = 'strip';
      setDemoState('peeked');
    });
    trigger.addEventListener('click', () => {
      const state = demo.dataset.state === 'peeked' ? 'docked' : 'peeked';
      currentStep = state === 'peeked' ? 3 : 1;
      setPaused(true);
      demo.dataset.pointer = state === 'peeked' ? 'strip' : 'work';
      setDemoState(state);
    });
  }

  demo.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    currentStep = 1;
    setPaused(true);
    demo.dataset.pointer = 'work';
    setDemoState('docked');
  });

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }, { threshold: 0.2 });
  observer.observe(demo);

  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) setPaused(true);
  });

  renderStep(sequence[0]);
  updatePlaybackButton();
  schedule();
}

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const originalLabel = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = isEnglish ? 'Copied' : '已复制';
    } catch {
      const command = button.parentElement?.querySelector('code');
      if (command) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(command);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      button.textContent = isEnglish ? 'Selected' : '已选中';
    }
    window.setTimeout(() => { button.textContent = originalLabel; }, 1800);
  });
});
