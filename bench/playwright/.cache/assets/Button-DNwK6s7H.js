import { a as __toESM, i as __exportAll, n as require_react } from "./index-Bc_mQbLI.js";
import { l as useRenderElement, t as theme } from "./theme-eDbm1BZe.js";
import { n as require_jsx_runtime, t as cx } from "./cx-8aT31ASs.js";
import { t as useButton } from "./useButton-DCsgh-2q.js";
/**
* A button component that can be used to trigger actions.
* Renders a `<button>` element.
*
* Documentation: [Base UI Button](https://base-ui.com/react/components/button)
*/
var Button$1 = /*#__PURE__*/ (/* @__PURE__ */ __toESM(require_react(), 1)).forwardRef(function Button(componentProps, forwardedRef) {
	const { render, className, disabled = false, focusableWhenDisabled = false, nativeButton = true, style, ...elementProps } = componentProps;
	const { getButtonProps, buttonRef } = useButton({
		disabled,
		focusableWhenDisabled,
		native: nativeButton
	});
	return useRenderElement("button", componentProps, {
		state: { disabled },
		ref: [forwardedRef, buttonRef],
		props: [elementProps, getButtonProps]
	});
});
//#endregion
//#region src/components/Icon/icons.tsx
var import_jsx_runtime = require_jsx_runtime();
var strokeDefaults = {
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
/**
* Icons are inlined rather than referenced from a sprite sheet: a package
* cannot assume the consuming app serves a given static file, and `<use
* xlink:href>` against a cross-origin sprite fails outright.
*/
var icons = {
	"arrow-right": {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			...strokeDefaults,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "5",
				y1: "12",
				x2: "19",
				y2: "12"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "12 5 19 12 12 19" })]
		})
	},
	"arrow-left": {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			...strokeDefaults,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "19",
				y1: "12",
				x2: "5",
				y2: "12"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "12 19 5 12 12 5" })]
		})
	},
	cross: {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			...strokeDefaults,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "18",
				y1: "6",
				x2: "6",
				y2: "18"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "6",
				y1: "6",
				x2: "18",
				y2: "18"
			})]
		})
	},
	cart: {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			...strokeDefaults,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "9",
					cy: "21",
					r: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "20",
					cy: "21",
					r: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" })
			]
		})
	},
	minus: {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
			...strokeDefaults,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "5",
				y1: "12",
				x2: "19",
				y2: "12"
			})
		})
	},
	plus: {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			...strokeDefaults,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				y1: "5",
				x2: "12",
				y2: "19"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "5",
				y1: "12",
				x2: "19",
				y2: "12"
			})]
		})
	},
	moon: {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
			...strokeDefaults,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
		})
	},
	sun: {
		viewBox: "0 0 24 24",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			...strokeDefaults,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "12",
					r: "5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "12",
					y1: "1",
					x2: "12",
					y2: "3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "12",
					y1: "21",
					x2: "12",
					y2: "23"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "4.22",
					y1: "4.22",
					x2: "5.64",
					y2: "5.64"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "18.36",
					y1: "18.36",
					x2: "19.78",
					y2: "19.78"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "1",
					y1: "12",
					x2: "3",
					y2: "12"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "21",
					y1: "12",
					x2: "23",
					y2: "12"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "4.22",
					y1: "19.78",
					x2: "5.64",
					y2: "18.36"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "18.36",
					y1: "5.64",
					x2: "19.78",
					y2: "4.22"
				})
			]
		})
	},
	star: {
		viewBox: "0 0 20 20",
		content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.947 7.179C19.818 6.801 19.477 6.534 19.079 6.503L13.378 6.05L10.911 0.589C10.75 0.23 10.393 0 9.99998 0C9.60698 0 9.24998 0.23 9.08898 0.588L6.62198 6.05L0.920979 6.503C0.529979 6.534 0.192979 6.791 0.0599788 7.16C-0.0730212 7.529 0.0209789 7.942 0.301979 8.216L4.51498 12.323L3.02498 18.775C2.93298 19.174 3.09398 19.589 3.43098 19.822C3.60298 19.94 3.80098 20 3.99998 20C4.19298 20 4.38698 19.944 4.55498 19.832L9.99998 16.202L15.445 19.832C15.793 20.064 16.25 20.055 16.59 19.808C16.928 19.561 17.077 19.128 16.962 18.726L15.133 12.326L19.669 8.244C19.966 7.976 20.075 7.558 19.947 7.179Z" })
	}
};
Object.keys(icons);
//#endregion
//#region src/components/Icon/Icon.tsx
/**
* Icons from the Droppy brand rendered as inlined SVG, with customizable size and color.
*/
var Icon = ({ name, color, size = "1.5rem", className, style, ...rest }) => {
	const icon = icons[name];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		"data-part": "root",
		className: cx("droppy-Icon", className),
		viewBox: icon.viewBox,
		fill: "none",
		width: size,
		height: size,
		"aria-hidden": "true",
		focusable: "false",
		style: {
			width: size,
			height: size,
			minWidth: size,
			...color && { stroke: color },
			...style
		},
		...rest,
		children: icon.content
	});
};
//#endregion
//#region src/components/Button/Button.tsx
var Button_exports = /* @__PURE__ */ __exportAll({ Button: () => Button });
/**
* The primary action control.
*
* Chrome (fill, radius, focus ring, typeface, disabled state) comes from
* the theme layer; Droppy layers the variants and the icon slot on top.
*/
var Button = ({ children, large = false, clear = false, round = false, icon, iconSize, className, ...rest }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button$1, {
	"data-part": "root",
	type: "button",
	className: cx(theme.Button, "droppy-Button", clear && "droppy-Button--clear", large && "droppy-Button--large", round && "droppy-Button--round", icon && "droppy-Button--withIcon", className),
	...rest,
	children: [icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		"data-part": "icon",
		name: icon,
		size: iconSize
	}), children]
});
//#endregion
export { Button_exports as n, Button as t };

//# sourceMappingURL=Button-DNwK6s7H.js.map