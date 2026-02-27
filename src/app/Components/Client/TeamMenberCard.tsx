"use client";
import { Github, Linkedin, LucideIcon, Mail, Twitter } from "lucide-react";
import { motion } from "motion/react";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    email?: string;
  };
};

type TeamMemberCardProps = {
  member: TeamMember;
  index: number;
};
const SocialIcon = ({
  icon: Icon,
  href,
}: {
  icon: LucideIcon;
  href: string;
}) => (
  <a
    href={href}
    className="text-zinc-400 hover:text-zinc-900 transition-colors duration-200"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Icon size={18} />
  </a>
);

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, index }) => {
  return (
    <motion.div
      // initial={{ opacity: 0, y: 20 }}
      // animate={{ opacity: 1, y: 0 }}
      // transition={{ duration: 0.5, delay: index * 0.1 }}
      className="hover:-translate-y-2 group relative bg-[#ffffff0a] rounded-2xl p-6 shadow-sm border border-[#ffffff0a] hover:shadow-md transition-all duration-300"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#ffffff0a] shadow-inner">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 rounded-full border border-black/5 pointer-events-none" />
        </div>

        <h3 className="text-xl font-semibold text-zinc-400 mb-1 tracking-tight">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-[#c9a84c] mb-4 uppercase tracking-wider">
          {member.role}
        </p>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-[240px]">
          {member.bio}
        </p>

        <div className="flex items-center gap-4 pt-4 border-t border-[#ffffff0a] w-full justify-center">
          {member.socials.twitter && (
            <SocialIcon icon={Twitter} href={member.socials.twitter} />
          )}
          {member.socials.linkedin && (
            <SocialIcon icon={Linkedin} href={member.socials.linkedin} />
          )}
          {member.socials.github && (
            <SocialIcon icon={Github} href={member.socials.github} />
          )}
          {member.socials.email && (
            <SocialIcon icon={Mail} href={`mailto:${member.socials.email}`} />
          )}
        </div>
      </div>
    </motion.div>
  );
};
export default TeamMemberCard;
