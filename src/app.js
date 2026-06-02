(() => {
      const storageKey = "prompt-node-v0.1";
      const defaultScript = `Hello everyone, welcome back to vonH23rz. This is Prompt Node, and yes, I am absolutely reading this naturally.\n\nToday we are testing Prompt Node: a tiny browser-based teleprompter for creators, makers, homelabbers, and people who are definitely not reading from a script.\n\nThe goal is simple: paste a chapter, press start, and let the words move calmly from bottom to top.\n\nIf this works, I can stop fighting my memory, my English, and the very weird experience of talking to a camera as if it is a living person.\n\nAnd yes, when something goes wrong, we will pretend this was part of the plan. Perfectly realistic, in other words.`;

      const state = {
        running: false,
        speed: 55,
        fontSize: 46,
        lineHeight: 1.45,
        textWidth: 82,
        mirror: false,
        editorHidden: false,
        countdownEnabled: false,
        scrollY: 0,
        lastTime: 0,
        promptLeft: null,
        promptTop: null,
        promptWidth: null,
        promptHeight: null
      };

      const el = {
        body: document.body,
        stage: document.getElementById("stage"),
        scriptInput: document.getElementById("scriptInput"),
        scriptText: document.getElementById("scriptText"),
        prompterWindow: document.getElementById("prompterWindow"),
        prompterViewport: document.getElementById("prompterViewport"),
        prompterMover: document.getElementById("prompterMover"),
        dragHandle: document.getElementById("dragHandle"),
        playPauseBtn: document.getElementById("playPauseBtn"),
        resetBtn: document.getElementById("resetBtn"),
        loadBtn: document.getElementById("loadBtn"),
        demoBtn: document.getElementById("demoBtn"),
        clearBtn: document.getElementById("clearBtn"),
        fileInput: document.getElementById("fileInput"),
        fullscreenBtn: document.getElementById("fullscreenBtn"),
        toggleEditorBtn: document.getElementById("toggleEditorBtn"),
        mirrorBtn: document.getElementById("mirrorBtn"),
        countdownBtn: document.getElementById("countdownBtn"),
        countdown: document.getElementById("countdown"),
        runStatus: document.getElementById("runStatus"),
        speedRange: document.getElementById("speedRange"),
        fontRange: document.getElementById("fontRange"),
        lineRange: document.getElementById("lineRange"),
        widthRange: document.getElementById("widthRange"),
        speedValue: document.getElementById("speedValue"),
        fontValue: document.getElementById("fontValue"),
        lineValue: document.getElementById("lineValue"),
        widthValue: document.getElementById("widthValue")
      };

      function loadSavedState() {
        try {
          const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
          Object.assign(state, saved.settings || {});
          el.scriptInput.value = typeof saved.script === "string" ? saved.script : defaultScript;
        } catch {
          el.scriptInput.value = defaultScript;
        }
      }

      function saveState() {
        const settings = {
          speed: state.speed,
          fontSize: state.fontSize,
          lineHeight: state.lineHeight,
          textWidth: state.textWidth,
          mirror: state.mirror,
          editorHidden: state.editorHidden,
          countdownEnabled: state.countdownEnabled,
          promptLeft: state.promptLeft,
          promptTop: state.promptTop,
          promptWidth: state.promptWidth,
          promptHeight: state.promptHeight
        };
        localStorage.setItem(storageKey, JSON.stringify({ script: el.scriptInput.value, settings }));
      }

      function applySettingsToControls() {
        el.speedRange.value = state.speed;
        el.fontRange.value = state.fontSize;
        el.lineRange.value = state.lineHeight;
        el.widthRange.value = state.textWidth;
        el.speedValue.textContent = `${state.speed}px/s`;
        el.fontValue.textContent = `${state.fontSize}px`;
        el.lineValue.textContent = state.lineHeight.toFixed(2);
        el.widthValue.textContent = `${state.textWidth}%`;
        el.scriptText.style.fontSize = `${state.fontSize}px`;
        el.scriptText.style.lineHeight = state.lineHeight;
        el.scriptText.style.maxWidth = `${state.textWidth}%`;
        el.body.classList.toggle("mirror", state.mirror);
        el.body.classList.toggle("editor-hidden", state.editorHidden);
        el.mirrorBtn.textContent = `Mirror: ${state.mirror ? "on" : "off"}`;
        el.toggleEditorBtn.textContent = state.editorHidden ? "Show editor" : "Hide editor";
        el.countdownBtn.textContent = `Count-in: ${state.countdownEnabled ? "on" : "off"}`;
        if (state.promptLeft !== null) el.prompterWindow.style.left = `${state.promptLeft}px`;
        if (state.promptTop !== null) el.prompterWindow.style.top = `${state.promptTop}px`;
        if (state.promptWidth !== null) el.prompterWindow.style.width = `${state.promptWidth}px`;
        if (state.promptHeight !== null) el.prompterWindow.style.height = `${state.promptHeight}px`;
      }

      function renderScript() {
        const script = el.scriptInput.value.trim() || "Paste your script in the editor, then click Load into prompter.";
        el.scriptText.textContent = script;
        requestAnimationFrame(() => resetScroll(false));
        saveState();
      }

      function resetScroll(alsoPause = true) {
        if (alsoPause) pause();
        state.scrollY = el.prompterViewport.clientHeight;
        updateTransform();
      }

      function updateTransform() {
        el.prompterMover.style.transform = `translateY(${state.scrollY}px)`;
      }

      function setRunning(isRunning) {
        state.running = isRunning;
        el.playPauseBtn.textContent = isRunning ? "Pause" : "Start";
        el.runStatus.textContent = isRunning ? "Running" : "Paused";
        el.runStatus.classList.toggle("status-running", isRunning);
        if (isRunning) {
          state.lastTime = performance.now();
          requestAnimationFrame(tick);
        }
      }

      function pause() {
        setRunning(false);
      }

      function play() {
        setRunning(true);
      }

      function togglePlay() {
        if (state.running) {
          pause();
        } else if (state.countdownEnabled) {
          startCountdownThenPlay();
        } else {
          play();
        }
      }

      function tick(now) {
        if (!state.running) return;
        const deltaSeconds = Math.min((now - state.lastTime) / 1000, 0.08);
        state.lastTime = now;
        state.scrollY -= state.speed * deltaSeconds;
        const endY = -el.scriptText.scrollHeight - 80;
        if (state.scrollY <= endY) {
          state.scrollY = endY;
          updateTransform();
          pause();
          el.runStatus.textContent = "Finished";
          return;
        }
        updateTransform();
        requestAnimationFrame(tick);
      }

      async function startCountdownThenPlay() {
        if (state.running) return;
        for (const number of [3, 2, 1]) {
          el.countdown.textContent = number;
          el.countdown.classList.add("visible");
          await new Promise(resolve => setTimeout(resolve, 650));
        }
        el.countdown.textContent = "Go";
        await new Promise(resolve => setTimeout(resolve, 350));
        el.countdown.classList.remove("visible");
        play();
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      }

      function nudgeSpeed(delta) {
        state.speed = Math.max(10, Math.min(180, state.speed + delta));
        applySettingsToControls();
        saveState();
      }

      function setEditorHidden(hidden) {
        state.editorHidden = hidden;
        applySettingsToControls();
        saveState();
      }

      function clearScript() {
        pause();
        el.scriptInput.value = "";
        renderScript();
      }

      function savePromptWindowLayout() {
        const rect = el.prompterWindow.getBoundingClientRect();
        const stageRect = el.stage.getBoundingClientRect();
        state.promptLeft = rect.left - stageRect.left;
        state.promptTop = rect.top - stageRect.top;
        state.promptWidth = rect.width;
        state.promptHeight = rect.height;
        saveState();
      }

      function makePromptWindowDraggable() {
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let startLeft = 0;
        let startTop = 0;

        el.dragHandle.addEventListener("pointerdown", event => {
          dragging = true;
          el.dragHandle.setPointerCapture(event.pointerId);
          const rect = el.prompterWindow.getBoundingClientRect();
          const stageRect = el.stage.getBoundingClientRect();
          startX = event.clientX;
          startY = event.clientY;
          startLeft = rect.left - stageRect.left;
          startTop = rect.top - stageRect.top;
        });

        el.dragHandle.addEventListener("pointermove", event => {
          if (!dragging) return;
          const stageRect = el.stage.getBoundingClientRect();
          const promptRect = el.prompterWindow.getBoundingClientRect();
          const nextLeft = startLeft + event.clientX - startX;
          const nextTop = startTop + event.clientY - startY;
          const maxLeft = Math.max(0, stageRect.width - promptRect.width);
          const maxTop = Math.max(0, stageRect.height - promptRect.height);
          state.promptLeft = Math.max(0, Math.min(maxLeft, nextLeft));
          state.promptTop = Math.max(0, Math.min(maxTop, nextTop));
          el.prompterWindow.style.left = `${state.promptLeft}px`;
          el.prompterWindow.style.top = `${state.promptTop}px`;
        });

        el.dragHandle.addEventListener("pointerup", event => {
          if (!dragging) return;
          dragging = false;
          el.dragHandle.releasePointerCapture(event.pointerId);
          savePromptWindowLayout();
        });
      }

      function wireEvents() {
        el.playPauseBtn.addEventListener("click", togglePlay);
        el.resetBtn.addEventListener("click", () => resetScroll(true));
        el.loadBtn.addEventListener("click", renderScript);
        el.demoBtn.addEventListener("click", () => { el.scriptInput.value = defaultScript; renderScript(); });
        el.clearBtn.addEventListener("click", clearScript);
        el.fullscreenBtn.addEventListener("click", toggleFullscreen);
        el.toggleEditorBtn.addEventListener("click", () => setEditorHidden(!state.editorHidden));
        el.mirrorBtn.addEventListener("click", () => { state.mirror = !state.mirror; applySettingsToControls(); saveState(); });
        el.countdownBtn.addEventListener("click", () => { state.countdownEnabled = !state.countdownEnabled; applySettingsToControls(); saveState(); });

        el.speedRange.addEventListener("input", () => { state.speed = Number(el.speedRange.value); applySettingsToControls(); saveState(); });
        el.fontRange.addEventListener("input", () => { state.fontSize = Number(el.fontRange.value); applySettingsToControls(); saveState(); });
        el.lineRange.addEventListener("input", () => { state.lineHeight = Number(el.lineRange.value); applySettingsToControls(); saveState(); });
        el.widthRange.addEventListener("input", () => { state.textWidth = Number(el.widthRange.value); applySettingsToControls(); saveState(); });
        el.scriptInput.addEventListener("input", saveState);

        el.fileInput.addEventListener("change", async () => {
          const file = el.fileInput.files?.[0];
          if (!file) return;
          const text = await file.text();
          el.scriptInput.value = text;
          renderScript();
          el.fileInput.value = "";
        });

        window.addEventListener("keydown", event => {
          const active = document.activeElement;
          const typing = active === el.scriptInput || active?.tagName === "INPUT" || active?.tagName === "TEXTAREA";
          if (typing && event.key !== "Escape") return;

          if (event.code === "Space") {
            event.preventDefault();
            togglePlay();
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            nudgeSpeed(5);
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            nudgeSpeed(-5);
          } else if (event.key.toLowerCase() === "r") {
            event.preventDefault();
            resetScroll(true);
          } else if (event.key.toLowerCase() === "f") {
            event.preventDefault();
            toggleFullscreen();
          } else if (event.key.toLowerCase() === "m") {
            event.preventDefault();
            state.mirror = !state.mirror;
            applySettingsToControls();
            saveState();
          } else if (event.key.toLowerCase() === "e") {
            event.preventDefault();
            setEditorHidden(!state.editorHidden);
          } else if (event.key === "Escape") {
            pause();
          }
        });

        const resizeObserver = new ResizeObserver(() => savePromptWindowLayout());
        resizeObserver.observe(el.prompterWindow);

        window.addEventListener("beforeunload", saveState);
      }

      loadSavedState();
      applySettingsToControls();
      renderScript();
      wireEvents();
      makePromptWindowDraggable();
    })();
