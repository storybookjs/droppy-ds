import { a as __toESM, n as require_react } from "./index-Bc_mQbLI.js";
import { n as require_jsx_runtime, t as cx } from "./cx-8aT31ASs.js";
//#region src/components/Heading/Heading.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Display type.
*
* Forwards its ref and the rest of its props so composition wrappers — Base
* UI's `Drawer.Title`, `Dialog.Title` — can wire `aria-labelledby` to the real
* heading element.
*/
var Heading = (0, import_react.forwardRef)(({ level = 1, size, children, className, ...rest }, ref) => {
	const Tag = `h${level}`;
	const visualSize = size ?? level;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		ref,
		"data-part": "root",
		className: cx("droppy-Heading", `droppy-Heading--${visualSize}`, className),
		...rest,
		children
	});
});
Heading.displayName = "Heading";
//#endregion
//#region src/components/TopBanner/TopBanner.tsx
/**
* A full-width band at the top of a page, with a title and either a theme color or hero image.
*/
var TopBanner = ({ title, level = 1, photoUrl, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	"data-part": "root",
	className: cx("droppy-TopBanner", className),
	style: photoUrl ? { backgroundImage: `url("${photoUrl}")` } : void 0,
	children: title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
		"data-part": "title",
		level,
		className: cx("droppy-TopBanner__heading", photoUrl && "droppy-TopBanner__heading--onPhoto"),
		children: title
	})
});
//#endregion
export { TopBanner };

//# sourceMappingURL=TopBanner-Bk5qQAOd.js.map