import { useEffect, useRef, useState } from 'react';

import { Outlet } from 'react-router';
import SideBar from './navigationBar/SiderBar';
import TopBar from './navigationBar/TopBar';
import BreadCrumb from '../BreadCrumb';
import { navLink } from './Navlink';
import { useGetCurrentUserQuery } from '../../redux/features/auth/auth';




const DashboardLayout = () => {
   
    const [isOpen, setIsOpen] = useState(false)
    const [isShort, setIsShort] = useState(true)
    const [user,setUser] =useState(null)

    const navRef = useRef<HTMLDivElement>(null);
    const {data:info} =useGetCurrentUserQuery({})
    console.log(info)


    useEffect(() => {

        if(info?.data){
            setUser(info.data)

        }

        function handleClickOutside(event: MouseEvent) {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setIsOpen(false)
                // setIsShort(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [navRef,info?.data])


    return (
        <div className='flex'>
            <div className='max-h-screen h-full sticky top-0 z-50 '>
                <SideBar dark={false} setIsShort={setIsShort} additionalRoutes={null} navLink={navLink} isOpen={isOpen} isShort={isShort} navRef={navRef} />
            </div>
            <div className='w-full'>
                <div className='sticky top-0 z-40'>
                    <TopBar dark={false} setIsOpen={setIsOpen} isOpen={isOpen} user={user} />
                </div>
                <div className='py-4 px-3 md:px-[48px] min-h-screen space-y-2 bg-background-dash'>
                    <BreadCrumb />
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;