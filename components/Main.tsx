import type { ReactNode } from "react";

type Props = {
  className?: string;
  children: ReactNode;
};

export default function Main({ className, children }: Props) {
  return <main className={className}>{children}</main>;
}
