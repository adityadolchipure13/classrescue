/** WhatsApp shows *text* in bold, so show it the same way here. */
export default function NoticeText({ text, language }) {
  return (
    <p className="notice-text" lang={language}>
      {text.split("*").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </p>
  );
}
