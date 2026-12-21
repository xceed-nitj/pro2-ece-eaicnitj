import { useEffect } from "react";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

// IEEE Delhi Section members who oversee EAIC 2027.
const members = [
  {
    name: "Prof. Vivek Shrivastava",
    roles: [
      "Lead Member Coordinator for EAIC 2027",
      "Vice Chair, IEEE Delhi Section",
      "Member, IEEE Delhi Section STDCOM on T & P Act",
    ],
  },
  { name: "Prof. Arun Kumar Singh", roles: ["Chair, IEEE Delhi Section"] },
  { name: "Dr. Simaranjit Singh", roles: ["Secretary, IEEE Delhi Section"] },
  { name: "Dr. Arun Kishor Johar", roles: ["Treasurer, IEEE Delhi Section"] },
];

function SectionOversightCommittee() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white relative">
      {/* Minimal dotted background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: `radial-gradient(circle, #0d9488 1.5px, transparent 1.5px)`,
          backgroundSize: "20px 20px",
        }}
      />

      <Navbar />

      <div className="pt-20 container mx-auto px-4 sm:px-6 lg:px-8 pb-16 relative z-10">
        <div className="relative p-[2px] rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 shadow-lg">
          <div className="bg-white rounded-xl p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-medium text-teal-800 mb-6">
              Section Oversight Committee (SOC)
            </h1>
            <div className="w-16 h-0.5 bg-teal-500 mb-6" />

            <div className="grid gap-4 sm:grid-cols-2">
              {members.map((member) => (
                <div
                  key={member.name}
                  className="rounded-lg border border-teal-200 bg-teal-50/40 p-5"
                >
                  <h2 className="text-lg font-medium text-teal-900 mb-2">{member.name}</h2>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {member.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SectionOversightCommittee;
