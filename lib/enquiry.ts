export type EnquiryMode = "hiring" | "candidate";
export type EnquiryDetail = { mode: EnquiryMode; role?: string };

export const ENQUIRY_EVENT = "savinexa:enquiry";

/** Ask the on-page contact section to switch mode, prefill and scroll into view. */
export function openEnquiry(detail: EnquiryDetail) {
  window.dispatchEvent(new CustomEvent<EnquiryDetail>(ENQUIRY_EVENT, { detail }));
}
