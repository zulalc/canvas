"use client";
import { motion } from "framer-motion";
import { BenefitType, SelectedPage } from "@/utils/types";
import { FaUserGroup } from "react-icons/fa6";
import { HiAcademicCap, HiHomeModern } from "react-icons/hi2";
import Image from "next/image";
import ActionButton from "@/utils/actions";
import BenefitCard from "./BenefitCard";

const benefits: Array<BenefitType> = [
  {
    icon: HiHomeModern,
    title: "State of the Art Facilities",
    description:
      "Modern, fully equipped spaces designed for productivity and comfort — high-speed connectivity, ergonomic workstations, collaborative meeting rooms, advanced AV systems, and flexible layouts to support focused work and team collaboration.",
  },
  {
    icon: FaUserGroup,
    title: "Community and Networking",
    description:
      "Join a vibrant community of professionals, entrepreneurs, and creatives. Engage in networking events, workshops, and social gatherings that foster collaboration, idea exchange, and potential partnerships.",
  },
  {
    icon: HiAcademicCap,
    title: "Professional Development",
    description:
      "Access to exclusive workshops, seminars, and training sessions led by industry experts. Enhance your skills, stay updated with the latest trends, and grow both personally and professionally.",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

type Props = {
  setSelectedPage: (value: SelectedPage) => void;
};

function Benefits({ setSelectedPage }: Props) {
  return (
    <section id="benefits" className="mx-auto min-h-full w-5/6 py-20">
      <motion.div
        onViewportEnter={() => setSelectedPage(SelectedPage.Benefits)}
      >
        <motion.div
          className="md:my-5 md:w-3/5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0 },
          }}
        >
          <h1 className="basis-3/5 font-montserrat text-3xl font-bold">
            MORE THAN JUST ART.
          </h1>
          <p className="my-5 text-sm">
            We celebrate creativity through history, museums, and galleries —
            connecting artists, movements, and masterpieces that shaped the
            world. Discover, learn, and be inspired by the beauty of art in all
            its forms.
          </p>
        </motion.div>

        <motion.div
          className="mt-5 items-center justify-between gap-8 md:flex"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={container}
        >
          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.title}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              setSelectedPage={setSelectedPage}
            />
          ))}
        </motion.div>

        <div className="mt-16 items-center justify-between gap-20 md:mt-28 md:flex">
          <div className="mx-auto ">
            <Image
              src="/assets/mcgill-library-y4PqRPqSako-unsplash.jpg"
              alt="Benefits page graphic"
              width={2500}
              height={2500}
              className="mx-auto"
              priority
            />
          </div>

          <div>
            <div className="relative">
              <div className="before:absolute before:-top-20 before:-left-20 before:z-1 before:content-abstractwaves">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  variants={{
                    hidden: { opacity: 0, x: 50 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <h1 className="basis-3/5 font-montserrat text-3xl font-bold">
                    MILLIONS OF ART LOVERS FINDING{" "}
                    <span className="text-primary-500">INSPIRATION</span>
                  </h1>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <p className="my-5">
                Art connects generations — from ancient cave paintings to modern
                digital masterpieces. Every brushstroke, sculpture, and canvas
                tells a story of human creativity and emotion, reflecting the
                world as it was and as it could be.
              </p>
              <p className="mb-5">
                Explore the artists who changed history, the movements that
                shaped cultures, and the galleries that continue to inspire.
                Discover how art transcends time, inviting us to see beauty in
                new and unexpected ways.
              </p>
            </motion.div>

            <div className="relative mt-16">
              <div className="before:absolute before:-bottom-20 before:right-40 before:z-[-1] before:content-sparkles">
                <ActionButton setSelectedPage={setSelectedPage}>
                  Join Now
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Benefits;
