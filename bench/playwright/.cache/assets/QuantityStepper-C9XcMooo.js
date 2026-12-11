import { n as require_jsx_runtime, t as cx } from "./cx-8aT31ASs.js";
import { Body } from "./Body-BkRiMu1o.js";
import { t as Button } from "./Button-DNwK6s7H.js";
//#region src/components/QuantityStepper/QuantityStepper.tsx
var import_jsx_runtime = require_jsx_runtime();
/**
* A minus/plus pair flanking a quantity, for adjusting the count of a single
* item — a food order's line, a cart quantity.
*
* The two buttons disable at `min`/`max` rather than wrapping or clamping
* silently, and the value announces its own changes via `aria-live`, since
* the group has no other way to signal that a click landed.
*/
var QuantityStepper = ({ value, onChange, min = 1, max = 10, "aria-label": ariaLabel = "quantity", className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	"data-part": "root",
	role: "group",
	"aria-label": ariaLabel,
	className: cx("droppy-QuantityStepper", className),
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			"data-part": "decrement",
			"aria-label": "decrease quantity by one",
			round: true,
			clear: true,
			icon: "minus",
			onClick: () => onChange(value - 1),
			disabled: value <= min
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			"data-part": "value",
			type: "span",
			"aria-live": "polite",
			className: "droppy-QuantityStepper-value",
			children: value
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			"data-part": "increment",
			"aria-label": "increase quantity by one",
			round: true,
			clear: true,
			icon: "plus",
			onClick: () => onChange(value + 1),
			disabled: value >= max
		})
	]
});
//#endregion
export { QuantityStepper };

//# sourceMappingURL=QuantityStepper-C9XcMooo.js.map