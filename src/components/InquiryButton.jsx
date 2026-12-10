export default function InquiryButton({ topic, prompt, children }) {
  function openInquiry() {
    window.dispatchEvent(new CustomEvent('se:open-inquiry', { detail: { topic, prompt } }));
  }
  return <button type="button" className="sx-text-link" onClick={openInquiry}>{children}</button>;
}
