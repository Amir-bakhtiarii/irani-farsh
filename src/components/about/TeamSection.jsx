import teamMembers from "../../constants/teamMembers";

const TeamSection = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
        اعضای تیم
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="text-center transition-transform duration-300 ease-out hover:scale-105 will-change-transform"
          >
            <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full border-4 border-gray-200 hover:border-gray-300 transition-colors duration-300">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {member.name}
            </h3>
            <p className="text-[#CB1B1B] font-medium mb-2">{member.position}</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              {member.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

TeamSection.displayName = "TeamSection";
export default TeamSection;
