import { n as require_jsx_runtime, t as cx } from "./cx-8aT31ASs.js";
//#region src/components/Body/Body.tsx
var import_jsx_runtime = require_jsx_runtime();
var sizeClassName = {
	S: "droppy-Body--size-s",
	XS: "droppy-Body--size-xs",
	XXS: "droppy-Body--size-xxs"
};
var weightClassName = {
	regular: "",
	medium: "droppy-Body--weight-medium",
	bold: "droppy-Body--weight-bold",
	black: "droppy-Body--weight-black"
};
/**
* Plain-text typography — the body-copy counterpart to `Heading`.
*
* `type` picks the rendered element (`p` by default, or `span`, `label`,
* `figcaption`); `size` and `fontWeight` pick the type-scale step and weight
* independently of it, so any of the four elements can land on the same
* scale.
*/
var Body = ({ size, fontWeight = "regular", type = "p", color, children, className, style, ...rest }) => {
	const Tag = type;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		"data-part": "root",
		className: cx("droppy-Body", size && sizeClassName[size], weightClassName[fontWeight], className),
		style: color ? {
			color,
			...style
		} : style,
		...rest,
		children
	});
};
//#endregion
export { Body };

//# sourceMappingURL=Body-BkRiMu1o.js.map