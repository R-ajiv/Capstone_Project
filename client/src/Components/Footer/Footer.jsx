import './Footer.css';
import footer_logo from '../../../public/assets/logo.jpg';
import inst_icon from '../../../public/assets/instagram_icon.png';
import whatsapp_icon from '../../../public/assets/whatsapp_icon.png';

const Footer = () => {
    return (
        <div className='w-full bg-[#e8faee] p-4 pt-12 flex flex-col justify-center items-center'>
            <div className="w-full flex justify-evenly gap-16">
                <div className="flex gap-4 justify-center items-center">
                    <img src={footer_logo} alt="" width={80}/>
                    <p className="font-semibold text-3xl">Herbal <br/>Harmony</p>
                </div>

                <div className="flex gap-8 items-center">
                    <img src={inst_icon} alt="Instagram" className="cursor-pointer h-10 w-10"/>
                    <img src={whatsapp_icon} alt="Whatsapp" className="cursor-pointer h-10 w-10"/>
                </div>
            </div>
            <div className="border-t w-4/5 border-slate-500 mx-auto text-center p-4 mt-8">
                <p>Roots and Remedies | Copyright @2024-All Rights Reserved</p>
            </div>
        </div>
    );
}

export default Footer;
