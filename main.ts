import { writeFileSync as w } from "node:fs";

// The one-liner entry text (variant B, panel winner): an inanimate
// outperformer — the office printer earns a better performance review
// than its human owner, backed by a hyper-specific jam count.
const ONE_LINER =
  "The third-floor printer jammed 214 times this year and still got a better performance review than I did.";

w(process.env["MAKEFUN_OUTPUT_DIR"] + "/entry.txt", ONE_LINER);
