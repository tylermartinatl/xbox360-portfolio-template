interface ControllerHintProps {
  button: "A" | "X" | "Y";
  label: string;
}

const badgeStyles: Record<ControllerHintProps["button"], string> = {
  A: "bg-xbox-green text-white",
  X: "bg-blue-500 text-white",
  Y: "bg-yellow-400 text-white",
};

/** Xbox controller button legend — used in the footer and modal actions. */
export default function ControllerHint({ button, label }: ControllerHintProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold shadow ${badgeStyles[button]}`}
      >
        {button}
      </span>
      <span className="text-xs font-medium md:text-sm">{label}</span>
    </span>
  );
}
