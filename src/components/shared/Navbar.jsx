import React from 'react';
import Container from './Container';
import  Image from 'next/image';
import logo from "./../../assets/image 7.png"

const Navbar = () => {
    return (
        <Container>
            <div className='py-[19px] bg-White'>
            <div className='flex justify-between items-center'>
           <div>
            <Image src={logo} alt="logo" />
           </div>
           <button className=' text-[#FFF] rounded-md bg-[#3BA334] px-[26px] py-[10px]'> Get Started</button>
            </div>
            </div>

        </Container>
    );
};

export default Navbar;