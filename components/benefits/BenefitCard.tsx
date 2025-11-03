"use client";
import { BenefitType, SelectedPage } from "@/utils/types";
import { motion } from "framer-motion";
import Link from "next/link";
import { IconType } from "react-icons";

const childVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

type Props = {
  icon: IconType;
  title: string;
  description: string;
  setSelectedPage: (value: SelectedPage) => void;
};

function BenefitCard({
  icon: Icon,
  title,
  description,
  setSelectedPage,
}: Props) {
  return (
    <motion.div
      variants={childVariant}
      className="mt-5 rounded-md border-2 border-gray-100 px-5 py-16 text-center md:px-10"
    >
      <div className="mb-4 flex justify-center">
        <div className="rounded-full border-2 border-gray-100 bg-primar-100 p-4">
          <Icon />
        </div>
      </div>

      <h4 className="font-bold">{title}</h4>
      <p className="mt-3">{description}</p>

      <Link
        href="/contact"
        onClick={() => setSelectedPage?.(SelectedPage.Contact)}
      >
        Contact Us
      </Link>
    </motion.div>
  );
}

export default BenefitCard;
