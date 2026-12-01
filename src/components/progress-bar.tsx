const progressSteps = ["1/3", "2/3", "3/3", "1/2", "2/2"] as const;

export type ProgressStep = (typeof progressSteps)[number];

type ProgressBarProps = {
  step?: ProgressStep;
};

export function ProgressBar({ step = "1/3" }: ProgressBarProps) {
  const [current, total] = step.split("/").map(Number);

  return (
    <div
      role="progressbar"
      aria-label={`${current}/${total}`}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={total}
      className="flex h-1 w-full items-start"
    >
      {Array.from({ length: total }, (_, index) => (
        <div
          key={index}
          className={`h-full min-w-0 flex-1 ${
            index < current ? "bg-[#0066ff]" : "bg-[#70737c14]"
          }`}
        />
      ))}
    </div>
  );
}
