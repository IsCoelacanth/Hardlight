# Toast

A short report in the corner: a glyph, one sentence, an optional action, and a lit seam along the top.

- Call `Hardlight.toast('Applied 4 changes to auth.ts', { tone: 'done', action: 'Undo', onAction })`. Tones: `done`, `run`, `wait`, `fail`, `info`. It returns `dismiss()`. Auto-dismiss defaults to 5 s, or 8 s when an action is present, and pauses on hover and focus. Pass `ms: 0` to keep it until dismissed.
- The message repeats the verb of the action that caused it, with a number: "Copied 3 lines", "2 tests failed in orders.spec.ts".
- Polite toasts live in a `role="status"` region; `fail` toasts announce in a separate assertive `role="alert"` live region rather than nested inside `role="status"`. Never put the only copy of an error in a toast.
