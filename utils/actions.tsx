"use client";

import Link from "next/link";
import { SelectedPage } from "./types";

type Props = {
  children: React.ReactNode;
  setSelectedPage?: (value: SelectedPage) => void;
};

const ActionButton = ({ children, setSelectedPage }: Props) => {
  return (
    <Link
      href="/contact"
      onClick={() => setSelectedPage?.(SelectedPage.Contact)}
      className="rounded-md bg-secondary-500 px-10 py-2 hover:bg-primary-500 hover:text-teal-400"
    >
      {children}
    </Link>
  );
};

export default ActionButton;
