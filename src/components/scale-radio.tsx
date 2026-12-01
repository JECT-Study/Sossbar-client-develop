"use client";

import { useState } from "react";

const scores = [1, 2, 3, 4, 5] as const;

type Score = (typeof scores)[number];
type ScaleValue = Score | "none";

const textStyle = {
  fontFamily: '"Pretendard JP", sans-serif',
  fontFeatureSettings: '"ss10" 1',
} as const;

const choiceClassName =
  "cursor-pointer border border-solid border-[#70737c38] bg-white text-[#171719] has-[:checked]:border-[#0066ff] has-[:checked]:bg-[#0066ff] has-[:checked]:text-white";

type ScaleRadioProps = {
  legend?: string;
  lowLabel?: string;
  highLabel?: string;
  noneLabel?: string;
  name?: string;
};

export function ScaleRadio({
  legend = "문항",
  lowLabel = "거의 안 했어요",
  highLabel = "거의 항상 했어요",
  noneLabel = "해당 상황이 없었어요",
  name = "scale",
}: ScaleRadioProps) {
  const [value, setValue] = useState<ScaleValue | null>(null);

  return (
    <fieldset className="flex w-full max-w-[335px] flex-col items-start gap-3 border-0 p-0">
      <legend className="w-full p-0" style={textStyle}>
        <span className="mb-3 block text-[15px] leading-[1.467] font-medium tracking-[0.144px] text-[#171719]">
          {legend}
        </span>
      </legend>
      <div className="flex w-full items-start gap-2">
        {scores.map((score) => (
          <label
            key={score}
            className={`${choiceClassName} flex h-12 min-w-0 flex-1 items-center justify-center rounded-[12px] text-[16px] leading-[1.5] font-normal tracking-[0.0912px]`}
            style={textStyle}
          >
            <input
              type="radio"
              name={name}
              value={score}
              checked={value === score}
              className="sr-only"
              onChange={() => setValue(score)}
            />
            {score}
          </label>
        ))}
      </div>
      <div
        className="flex w-full items-start justify-between text-[12px] leading-[1.334] font-normal tracking-[0.3024px] whitespace-nowrap text-[rgba(46,47,51,0.88)]"
        style={textStyle}
      >
        <p>{lowLabel}</p>
        <p>{highLabel}</p>
      </div>
      <label
        className={`${choiceClassName} flex h-10 items-center justify-center rounded-[12px] px-4 text-[14px] leading-[1.429] font-normal tracking-[0.203px]`}
        style={textStyle}
      >
        <input
          type="radio"
          name={name}
          value="none"
          checked={value === "none"}
          className="sr-only"
          onChange={() => setValue("none")}
        />
        {noneLabel}
      </label>
    </fieldset>
  );
}
