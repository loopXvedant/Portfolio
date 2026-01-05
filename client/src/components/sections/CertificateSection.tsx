import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CertificateSection() {
  const [selectedCert, setSelectedCert] = useState<null | {
    title: string;
    image: string;
    issued: string;
  }>(null);

  const certificates = [
    {
      title: "CEH V13",
      issued: "EC-Council",
      image: "/certs/CEH.png",
    },
    {
      title: "Try Hack Me Top 1%",
      issued: "TryHackMe",
      image: "/certs/top 1.png",
    },
    {
      title: "TryHackMe All India Top 7",
      issued: "TryHackMe",
      image: "/certs/7.png",
    },
    {
      title: "TryHackMe Advent Of Cyber 2025",
      issued: "TryHackMe",
      image: "/certs/THM AOC.png",
    },
    {
      title: "JCOE CTF",
      issued: "Jaihind College of Engineering",
      image: "/certs/JCOE .jpg",
    },
    {
      title: "Root Cipher CTF",
      issued: "ThunderCipher",
      image: "/certs/RootCipher .jpg",
    },
    {
      title: "Zero Day CTF",
      issued: "Cybercell JGEC",
      image: "/certs/ZeroDay.png",
    },
    {
      title: "TATA",
      issued: "Tata Cybersecurity Security Analyst Job Simulation on Forage",
      image: "/certs/Tata.png",
    },
    {
      title: "MasterCard",
      issued: "Mastercard Cybersecurity virtual experience program on Forage",
      image: "/certs/Mastercard.png",
    },
  ];

  return (
    <section id="certificates" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Section Title */}
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-mono">
            <span className="text-primary">./</span>certificates
          </h2>
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              onClick={() => setSelectedCert(cert)}
              className="cursor-pointer bg-card/50 backdrop-blur-sm border border-border/30 rounded-md p-4 
              hover:bg-card/70 hover:scale-[1.02] transition"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="rounded-md border border-border/30 w-full h-40 object-cover"
              />

              <h3 className="mt-4 font-mono text-lg text-foreground">
                {cert.title}
              </h3>

              <p className="text-sm text-muted-foreground font-mono">
                {cert.issued}
              </p>
            </div>
          ))}
        </div>

        {/* Fullscreen Modal with Animation */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
              onClick={() => setSelectedCert(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                className="bg-card/80 border border-border/40 rounded-md p-4 max-w-3xl mx-auto"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="rounded-md w-full mb-4 object-contain max-h-[80vh]"
                />

                <h3 className="text-xl font-mono text-foreground">
                  {selectedCert.title}
                </h3>

                <p className="text-sm text-muted-foreground font-mono">
                  {selectedCert.issued}
                </p>

                <button
                  className="mt-4 px-4 py-2 border border-primary/50 rounded-md font-mono text-primary hover:bg-primary/20 transition"
                  onClick={() => setSelectedCert(null)}
                >
                  close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
