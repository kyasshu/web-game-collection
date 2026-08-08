(() => {
  document.documentElement.classList.add('touch-selection-guard');

  const style = document.createElement('style');
  style.textContent = `
    html.touch-selection-guard,
    html.touch-selection-guard body,
    html.touch-selection-guard body * {
      -webkit-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
      -webkit-tap-highlight-color: transparent !important;
    }
    html.touch-selection-guard img,
    html.touch-selection-guard svg,
    html.touch-selection-guard canvas,
    html.touch-selection-guard video {
      -webkit-user-drag: none !important;
      user-drag: none !important;
    }
    html.touch-selection-guard body *::selection {
      background: transparent !important;
      color: inherit !important;
    }
    html.touch-selection-guard input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]),
    html.touch-selection-guard textarea,
    html.touch-selection-guard [contenteditable="true"],
    html.touch-selection-guard [contenteditable="plaintext-only"],
    html.touch-selection-guard input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]) *,
    html.touch-selection-guard textarea *,
    html.touch-selection-guard [contenteditable="true"] *,
    html.touch-selection-guard [contenteditable="plaintext-only"] * {
      -webkit-user-select: text !important;
      user-select: text !important;
      -webkit-touch-callout: default !important;
    }
    html.touch-selection-guard input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"])::selection,
    html.touch-selection-guard textarea::selection,
    html.touch-selection-guard [contenteditable="true"]::selection,
    html.touch-selection-guard [contenteditable="plaintext-only"]::selection,
    html.touch-selection-guard input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]) *::selection,
    html.touch-selection-guard textarea *::selection,
    html.touch-selection-guard [contenteditable="true"] *::selection,
    html.touch-selection-guard [contenteditable="plaintext-only"] *::selection {
      background: Highlight !important;
      color: HighlightText !important;
    }
    html.touch-selection-guard [data-allow-text-selection="true"],
    html.touch-selection-guard [data-allow-text-selection="true"] * {
      -webkit-user-select: text !important;
      user-select: text !important;
      -webkit-touch-callout: default !important;
    }
    html.touch-selection-guard [data-allow-text-selection="true"]::selection,
    html.touch-selection-guard [data-allow-text-selection="true"] *::selection {
      background: Highlight !important;
      color: HighlightText !important;
    }
    html.touch-selection-guard [data-allow-text-selection="true"] img,
    html.touch-selection-guard [data-allow-text-selection="true"] svg,
    html.touch-selection-guard [data-allow-text-selection="true"] canvas,
    html.touch-selection-guard [data-allow-text-selection="true"] video {
      -webkit-user-select: none !important;
      user-select: none !important;
      -webkit-touch-callout: none !important;
    }
    @media (max-width: 760px) {
      html.touch-selection-guard input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]):not([type="hidden"]),
      html.touch-selection-guard textarea,
      html.touch-selection-guard [contenteditable="true"],
      html.touch-selection-guard [contenteditable="plaintext-only"] {
        font-size: 16px !important;
        -webkit-user-select: text !important;
        user-select: text !important;
        -webkit-touch-callout: default !important;
      }
      html.touch-selection-guard input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]):not([type="hidden"]) {
        min-height: 44px;
      }
      html.touch-selection-guard textarea {
        min-height: 72px;
      }
    }
  `;
  document.head.append(style);

  const editorSelector = 'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, [contenteditable="true"], [contenteditable="plaintext-only"]';
  const selectableRegionSelector = '[data-allow-text-selection="true"]';
  const elementForNode = node => (
    node instanceof Element ? node : node?.parentElement
  );
  const editorForNode = node => elementForNode(node)?.closest(editorSelector) || null;
  const selectableRegionForNode = node => (
    elementForNode(node)?.closest(selectableRegionSelector) || null
  );
  const isTextEditor = target => Boolean(editorForNode(target));
  const isSelectableRegion = target => Boolean(selectableRegionForNode(target));
  const focusedEditor = () => editorForNode(document.activeElement);
  let isComposing = false;
  const clearSelectionOutsideEditor = () => {
    // On iOS/Safari the document Selection can point at body while the real
    // caret is in a textarea. Clearing it dismisses the keyboard and may make
    // newly entered text appear to vanish.
    if (isComposing || focusedEditor()) return;
    const selection = document.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const anchorEditor = editorForNode(selection.anchorNode);
    const focusEditor = editorForNode(selection.focusNode);
    if (anchorEditor && focusEditor && anchorEditor === focusEditor) return;
    const anchorRegion = selectableRegionForNode(selection.anchorNode);
    const focusRegion = selectableRegionForNode(selection.focusNode);
    if (anchorRegion && focusRegion && anchorRegion === focusRegion) return;
    selection.removeAllRanges();
  };
  const blockOutsideEditor = event => {
    if (isComposing || focusedEditor() || isTextEditor(event.target) || isSelectableRegion(event.target)) return;
    event.preventDefault();
    document.getSelection()?.removeAllRanges();
  };
  const clearOnGestureOutsideEditor = event => {
    if (isComposing || focusedEditor()) return;
    if (!isTextEditor(event.target) && !isSelectableRegion(event.target)) {
      document.getSelection()?.removeAllRanges();
    }
  };

  document.addEventListener('compositionstart', () => { isComposing = true; }, true);
  document.addEventListener('compositionend', () => { isComposing = false; }, true);

  document.addEventListener('contextmenu', blockOutsideEditor);
  document.addEventListener('selectstart', blockOutsideEditor);
  document.addEventListener('dragstart', blockOutsideEditor);
  document.addEventListener('pointerdown', clearOnGestureOutsideEditor);
  document.addEventListener('touchstart', clearOnGestureOutsideEditor, { passive: true });
  document.addEventListener('pointermove', clearSelectionOutsideEditor);
  document.addEventListener('touchmove', clearSelectionOutsideEditor, { passive: true });
  document.addEventListener('selectionchange', clearSelectionOutsideEditor);

  const disableImageDrag = root => {
    if (root instanceof HTMLImageElement) root.draggable = false;
    if (root instanceof Element) {
      root.querySelectorAll('img').forEach(image => {
        image.draggable = false;
      });
    }
  };

  disableImageDrag(document.documentElement);
  new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(disableImageDrag);
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
