import { jsxs as s } from "react/jsx-runtime";
import g from "clsx";
import { cloneElement as b } from "react";
import './assets/Badge.css';const o = "_badge_1u41m_1", e = {
  badge: o,
  "badge__slot--left": "_badge__slot--left_1u41m_98",
  "badge__slot--right": "_badge__slot--right_1u41m_102",
  "badge--yellow": "_badge--yellow_1u41m_18",
  "badge--blue": "_badge--blue_1u41m_23",
  "badge--turq": "_badge--turq_1u41m_28",
  "badge--grey": "_badge--grey_1u41m_33",
  "badge--green": "_badge--green_1u41m_38",
  "badge--red": "_badge--red_1u41m_43",
  "badge--purple": "_badge--purple_1u41m_48",
  "badge--orange": "_badge--orange_1u41m_53",
  "badge--lightBlue": "_badge--lightBlue_1u41m_58",
  "badge--lightGreen": "_badge--lightGreen_1u41m_63",
  "badge--lightRed": "_badge--lightRed_1u41m_68",
  "badge--lightPurple": "_badge--lightPurple_1u41m_73",
  "badge--lightGrey": "_badge--lightGrey_1u41m_78",
  "badge--default": "_badge--default_1u41m_83",
  "badge--rounded": "_badge--rounded_1u41m_87",
  "badge--tag": "_badge--tag_1u41m_91"
};
function h({
  color: l,
  type: u = "default",
  children: t,
  leftIconSlot: _,
  rightIconSlot: a,
  ...d
}) {
  const m = e[`badge--${l}`], r = e[`badge--${u}`];
  return /* @__PURE__ */ s("span", { ...d, className: g(e.badge, m, r, d.className), children: [
    _ ? b(_, { className: g(e["badge__slot--left"], _.props.className) }) : null,
    t,
    a ? b(a, { className: g(e["badge__slot--right"], a.props.className) }) : null
  ] });
}
export {
  h as B
};
