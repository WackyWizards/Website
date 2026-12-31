import {
  FaGithub,
  FaGitlab,
  FaYoutube,
  FaTwitch,
  FaInstagram,
  FaTiktok,
  FaReddit,
  FaFacebook,
  FaLinkedin,
  FaSteam,
  FaTwitter,
  FaPatreon,
  FaGlobe,
} from 'react-icons/fa';
import { SiBluesky, SiKofi } from 'react-icons/si';

export type TeamMember = {
  name: string;
  role: string;
  avatar: string;
  country?: string; // Country code (ISO 3166-1 alpha-2)
  socialLinks?: SocialLink[];
  pronouns?: string;
};

export type SocialLink = {
  media: SocialMedia;
  url: string;
};

export enum SocialMedia {
  Website = 'Website',
  GitHub = 'GitHub',
  GitLab = 'GitLab',
  YouTube = 'YouTube',
  Twitch = 'Twitch',
  Instagram = 'Instagram',
  TikTok = 'TikTok',
  Reddit = 'Reddit',
  Facebook = 'Facebook',
  LinkedIn = 'LinkedIn',
  Steam = 'Steam',
  Twitter = 'Twitter',
  Bluesky = 'Bluesky',
  Patreon = 'Patreon',
  KoFi = 'Ko-Fi',
}

export type SocialMediaIcon = {
  [key in SocialMedia]: React.ComponentType<{ size?: number }>;
};

// Social media icon mapping
export const socialIcons: SocialMediaIcon = {
  [SocialMedia.Website]: FaGlobe,
  [SocialMedia.GitHub]: FaGithub,
  [SocialMedia.GitLab]: FaGitlab,
  [SocialMedia.YouTube]: FaYoutube,
  [SocialMedia.Twitch]: FaTwitch,
  [SocialMedia.Instagram]: FaInstagram,
  [SocialMedia.TikTok]: FaTiktok,
  [SocialMedia.Reddit]: FaReddit,
  [SocialMedia.Facebook]: FaFacebook,
  [SocialMedia.LinkedIn]: FaLinkedin,
  [SocialMedia.Steam]: FaSteam,
  [SocialMedia.Twitter]: FaTwitter,
  [SocialMedia.Bluesky]: SiBluesky,
  [SocialMedia.Patreon]: FaPatreon,
  [SocialMedia.KoFi]: SiKofi,
};

export const teamMembers: TeamMember[] = [
  {
    name: 'kellie',
    role: 'Founder, Lead Programmer',
    avatar: '/kellie.jpg',
    country: 'FI',
    socialLinks: []
  },
  {
    name: 'AWildErin',
    role: 'Programmer, DevOps Engineer',
    avatar: '/AWildErin.gif',
    country: 'GB',
    socialLinks: []
  },
  {
    name: 'Dutchy42',
    role: 'Service Programmer',
    avatar: '/Dutchy42.png',
    country: 'NL',
    socialLinks: []
  },
];