

import { CiVideoOn } from 'react-icons/ci';
import {  FaRegIdCard } from 'react-icons/fa';
import { IoChatbubbleEllipsesOutline, IoSettingsOutline } from 'react-icons/io5';
import {  LiaClipboardListSolid } from 'react-icons/lia';
import { RiDashboardFill } from 'react-icons/ri';

export const navLink = [
  {
    name: "Overview",
    href: "/dashboard/overview",
    icon: RiDashboardFill,
  },
  {
    name: "Job Posting",
    href: "/dashboard/job-posting",
    icon: LiaClipboardListSolid,
  },
  {
    name: "Candidates",
    href: "/dashboard/candidates-list",
    icon: FaRegIdCard,
    
  },
  {
    name: "Video Interview",
    href: "/dashboard/interview-list",
    icon: CiVideoOn ,
    
  },
  {
    name: "Chat",
    href: "/dashboard/chat",
    icon: IoChatbubbleEllipsesOutline ,
    
  },
  {
    name: "Profile",
    href: "/dashboard/profile",
    icon: IoSettingsOutline,
    
  },
];
