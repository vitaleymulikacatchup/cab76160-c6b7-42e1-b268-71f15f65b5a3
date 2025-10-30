import React from 'react';
import { Linkedin } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: "Alex Petrov",
      role: "Lead Developer",
      bio: "Full-stack developer with 8+ years of experience in React and Node.js",
      avatar: "/images/team-alex.jpg",
      linkedin: "#"
    },
    {
      name: "Maria Gonzalez",
      role: "UI/UX Designer",
      bio: "Creative designer passionate about user-centered design and modern interfaces",
      avatar: "/images/team-maria.jpg",
      linkedin: "#"
    },
    {
      name: "David Kim",
      role: "Mobile Developer",
      bio: "Mobile app specialist with expertise in React Native and Flutter",
      avatar: "/images/team-david.jpg",
      linkedin: "#"
    },
    {
      name: "Sophie Laurent",
      role: "Project Manager",
      bio: "Experienced PM ensuring smooth project delivery and client satisfaction",
      avatar: "/images/team-sophie.jpg",
      linkedin: "#"
    }
  ];

  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Sargas Team
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Meet the talented individuals behind Sargas who are passionate about 
            creating exceptional digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-600 text-2xl font-semibold">
                  {member.name.split(' ').map(n => n.charAt(0)).join('')}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {member.name}
              </h3>
              <p className="text-primary-600 font-medium mb-3">
                {member.role}
              </p>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {member.bio}
              </p>
              <a 
                href={member.linkedin}
                className="inline-flex items-center justify-center w-10 h-10 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;