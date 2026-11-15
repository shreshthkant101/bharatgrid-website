import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
// fonts, the stylesheet, the header menu, scroll reveals and the rest of the site's shared behaviour
import "../site/client";
import Academy from "./Academy";

// /academy keeps React in the browser: the stage tabs, and the Apply buttons and deadline, which switch to their
// closed state at the deadline.
hydrateRoot(
  document.getElementById("root")!,
  <StrictMode>
    <Academy />
  </StrictMode>,
);
