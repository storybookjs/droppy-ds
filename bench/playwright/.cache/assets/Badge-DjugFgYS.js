import { n as require_jsx_runtime, t as cx } from "./cx-8aT31ASs.js";
//#region src/components/Badge/Badge.tsx
var import_jsx_runtime = require_jsx_runtime();
/**
* A short, static label attached to an element, that highlights metadata 
* about the element so users can identify it without parsing the entire content.
*/
var Badge = ({ text, variant = "neutral", className, ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	"data-part": "root",
	className: cx("droppy-Badge", variant === "positive" && "droppy-Badge--positive", className),
	...rest,
	children: text
});
//#endregion
export { Badge };

//# sourceMappingURL=Badge-DjugFgYS.js.map