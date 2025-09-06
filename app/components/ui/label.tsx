import { LabelHTMLAttributes } from "react";
import clsx from "clsx";

export const Label = (props: LabelHTMLAttributes<HTMLLabelElement>) => {
  return <label className={clsx("block font-medium mb-1 text-gray-700")} {...props} />;
};

