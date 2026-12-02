// Renders a line of text where some parts are bold: [{ text: "plain " }, { text: "bold", bold: true }]
export default function RichLine({ parts }) {
  return parts.map((part, i) =>
    part.bold ? <strong key={i} className="font-semibold">{part.text}</strong> : <span key={i}>{part.text}</span>
  );
}
