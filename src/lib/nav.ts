import type { Messages } from "@/i18n/types";

export function navLinks(t: Messages) {
  return [
    { href: "#story", label: t.nav.story },
    { href: "#zhurong", label: t.nav.zhurong },
    { href: "#editions", label: t.nav.editions },
    { href: "#limited", label: t.nav.limited },
    { href: "#runway", label: t.nav.runway },
    { href: "#details", label: t.nav.details },
  ];
}

/** Labels set wholly in CJK take the serif face; mixed "Three · 祝融" labels do not. */
export function isCjk(label: string) {
  return /[\u4e00-\u9fff]/.test(label) && !label.includes("·");
}
