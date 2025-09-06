import { InputHTMLAttributes } from "react";
import clsx from "clsx";

export const Input = (props: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input
      className={clsx(
        "border rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
      )}
      {...props}
    />
  );
};
