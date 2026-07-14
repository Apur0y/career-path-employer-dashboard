import type { IconType } from "react-icons";

export type NavLink = {
  name: string;
  href: string;
  icon?: IconType; // Using IconType from react-icons
  subItems?: NavLink[]; // Optional array of sub-items
};
export type User = {
   id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePic: string;
  role: string;
  iat: number;
  exp: number;
  fullName?:string
  isVerified?: boolean;
};

