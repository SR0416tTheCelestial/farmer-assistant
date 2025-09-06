import { FC, ReactNode } from "react";

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
}

export const Select: FC<SelectProps> & {
  Trigger: FC<{ children: ReactNode }>;
  Content: FC<{ children: ReactNode }>;
  Item: FC<{ value: string; children: ReactNode }>;
} = ({ children }) => <div>{children}</div>;

Select.Trigger = ({ children }) => <div>{children}</div>;
Select.Content = ({ children }) => <div>{children}</div>;
Select.Item = ({ children }) => <div>{children}</div>;

// For your code’s import compatibility
export const SelectTrigger = Select.Trigger;
export const SelectContent = Select.Content;
export const SelectItem = Select.Item;
export const SelectValue = ({ children }: { children: ReactNode }) => <span>{children}</span>;

