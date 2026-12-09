import SafeImg from "./SafeImg";

export default function Avatar({
  src,
  name = "",
  size = 36,
}: {
  src?: string;
  name?: string;
  size?: number;
}) {
  const initials =
    name
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  const box = { width: size, height: size };

  if (src) {
    return (
      <span
        className="inline-block shrink-0 overflow-hidden rounded-full"
        style={box}
      >
        <SafeImg src={src} alt={name} className="h-full w-full object-cover" />
      </span>
    );
  }

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700"
      style={{ ...box, fontSize: size / 2.5 }}
    >
      {initials}
    </span>
  );
}
