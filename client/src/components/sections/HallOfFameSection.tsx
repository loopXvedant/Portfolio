import { Trophy, Star } from "lucide-react";

export function HallOfFameSection() {
  const companies = [
    {
      name: "NIC",
      image: "/hof/nic.png",
      result: "Security Recognition",
    },
    {
      name: "Ameliorate",
      image: "/hof/ameliorate.png",
      result: "Acknowledged & Valid Report",
    },
    {
      name: "Acorns",
      image: "/hof/acorns.png",
      result: "Hall of Fame Mention",
    },
    {
      name: "1 RED",
      image: "/hof/1red.png",
      result: "Vulnerability Confirmed",
    },
        {
      name: "Flow Fuse",
      image: "/hof/flowfuse.png",
      result: "Security Issue Validated",
    },
    {
      name: "Forage",
      image: "/hof/forage.jpg",
      result: "Program Participation & Recognition",
    },
    {
      name: "Powerfin Technology",
      image: "/hof/powerfin.png",
      result: "Reported & Patched",
    },
    {
      name: "Royal Enfield",
      image: "/hof/royal.png",
      result: "Security Issue Acknowledged",
    },
    {
      name: "Tata Motors",
      image: "/hof/tata.png",
      result: "Valid Security Finding",
    },
  ];

  return (
    <section id="halloffame" className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono">
            <span className="text-primary">./</span>hall-of-fame
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {companies.map((c, i) => (
            <a
              key={i}
              target="_blank"
              rel="noopener noreferrer"
              className="group cursor-pointer backdrop-blur-sm bg-card/50 border border-border/40 rounded-md p-6 hover:scale-[1.02] transition"
            >
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-24 object-contain rounded-md mb-4 group-hover:opacity-90"
              />
              <h3 className="font-mono text-lg text-foreground">{c.name}</h3>
              <p className="text-sm text-primary font-mono flex items-center gap-1">
                <Star className="w-4 h-4" /> {c.result}
              </p>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
