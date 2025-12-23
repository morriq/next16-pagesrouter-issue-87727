import { jsx as e } from "react/jsx-runtime";
import c from "clsx";
import './assets/Badge.css';const m = "_badge_1u41m_1", o = {
  badge: m
};
function r({
  color: a,
  ...s
}) {
  return /* @__PURE__ */ e("span", { ...s, className: c(o.badge, s.className), children: a });
}
export {
  r as B
};
