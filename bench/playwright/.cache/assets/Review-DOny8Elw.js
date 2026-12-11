import { n as require_jsx_runtime, t as cx } from "./cx-8aT31ASs.js";
import { Body } from "./Body-BkRiMu1o.js";
//#region src/components/Review/Review.tsx
var import_jsx_runtime = require_jsx_runtime();
var getReviewLabel = (rating) => {
	if (!rating) return "No reviews yet";
	let label = "Very poor";
	if (rating >= 2 && rating < 4) label = "Adequate";
	else if (rating >= 4 && rating < 5) label = "Very good";
	else if (rating >= 5) label = "Excellent";
	return `★ ${rating.toFixed(1)} ${label}`;
};
/**
* A star-rating and text line — "★ 4.5 Very good" or "No reviews yet" — for a
* restaurant tile, an item card, or an order summary.
*/
var Review = ({ rating, color, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	"data-part": "root",
	className: cx("droppy-Review", className),
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
		"data-part": "text",
		size: "S",
		type: "span",
		color,
		className: "droppy-Review-text",
		children: getReviewLabel(rating)
	})
});
//#endregion
export { Review };

//# sourceMappingURL=Review-DOny8Elw.js.map