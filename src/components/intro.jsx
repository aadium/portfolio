import FacebookIcon from '@mui/icons-material/Facebook';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import { useEffect, useState } from "react";
import myImage from '../assets/myImage.jpg';

function Introduction() {
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        }
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        }
    });

    return (
        <div className="flex flex-col lg:flex-row overflow-hidden bg-white shadow-lg rounded-xl mt-4 w-full mx-2 md:w-4/6">
            <div className="flex flex-col bg-gray-800 border-b-2 border-rose-600 lg:border-0">
                {screenWidth > 1024 && (
                    <img
                        className="h-full object-center border-b-2 border-rose-600"
                        src={myImage}
                        alt="Aadi Umrani"
                    />
                )}
                <div className="flex flex-row bg-gray-800 my-4 mx-3 justify-evenly">
                    <GitHubIcon
                        className="text-white hover:cursor-pointer hover:text-rose-400"
                        onClick={() => {
                            window.open("https://github.com/aadium", "_blank");
                        }}
                    />
                    <LinkedInIcon
                        className="text-white hover:cursor-pointer hover:text-rose-400"
                        onClick={() => {
                            window.open("https://www.linkedin.com/in/aadi-umrani/", "_blank");
                        }}
                    />
                    <InstagramIcon
                        className="text-white hover:cursor-pointer hover:text-rose-400"
                        onClick={() => {
                            window.open("https://www.instagram.com/aadixum/", "_blank");
                        }}
                    />
                    <FacebookIcon
                        className="text-white hover:cursor-pointer hover:text-rose-400"
                        onClick={() => {
                            window.open("https://www.facebook.com/aadxxum.2004/", "_blank");
                        }}
                    />
                    <XIcon
                        className="text-white hover:cursor-pointer hover:text-rose-400"
                        onClick={() => {
                            window.open("https://twitter.com/um_aadi", "_blank");
                        }}
                    />
                </div>
            </div>
            <div className="w-full text-gray-800 flex flex-col justify-evenly">
                <div className="h-full flex flex-col justify-evenly px-8 mt-8 lg:mt-0">
                    <div>
                        <h1 className="font-bold text-gray-800 text-3xl">Hi, I am Aadi Umrani</h1>
                        <h4 className="font-semibold text-lg my-2 text-rose-600 lg:mt-6">
                            I am a 4<sup>th</sup> year Biomedical Engineering student at the University of Waterloo
                        </h4>
                    </div>
                    <p className="text-base my-4 lg:mt-0 mt-4 space-y-5">
                        <p>
                            I have a strong interest in medical device design, clinical engineering, and human-centered technology. My work blends engineering, biology, and software, whether I'm building assistive devices, designing embedded systems, or developing full-stack applications.
                        </p>
                        <p>
                            I enjoy solving real-world problems through a mix of hardware prototyping, signal processing, and software development. I've built tools ranging from EMG-controlled rehabilitation devices to AI-powered web applications, and I'm always exploring new technologies to expand my capabilities.
                        </p>
                        <p>
                            Beyond engineering, I value clear communication, teamwork, and user-focused design. I'm eager to contribute to innovative projects in biomedical engineering, robotics, or full-stack development, and to continue learning through hands-on, impactful work.
                        </p>
                    </p>
                </div>
                <div className="flex flex-row mt-4 lg:mt-0 w-full">
                    <p className="text-base text-white uppercase tracking-wide font-semibold mt-2 hover:cursor-pointer bg-rose-600 hover:bg-rose-700 px-6 py-4 w-4/6 border-t-2 border-x-2 border-t-rose-600 border-x-transparent hover:border-x-rose-600 text-center transition"
                        onClick={
                            () => {
                                window.location.href = "/#chat";
                            }
                        }>
                        Hire Me
                    </p>
                    <p className="text-base text-white uppercase tracking-wide font-semibold mt-2 hover:cursor-pointer bg-gray-800 hover:bg-gray-700 px-6 py-4 w-4/5 border-t-2 border-rose-600 text-center transition"
                        onClick={
                            () => {
                                window.location.href = "/#about";
                            }
                        }>
                        Explore this site
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Introduction;