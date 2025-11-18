const AboutUs = () => {
    return (
        <section className="text-gray-600 body-font p-4 -mt-12">
            <div className="container px-5 py-24 mx-auto">
                {/* Motto Section */}
                <div className="flex flex-col text-center w-full mb-28 mt-8">
                    <h2 className="text-3xl font-semibold title-font mb-4 text-gray-900">Our Motto</h2>
                    <p className="lg:w-2/3 mx-auto leading-relaxed text-base italic">
                        At Herbal Harmony, our mission is to make people aware of herbal plants and their benefits.
                        Even if everyone cannot access a physical garden, we provide a virtual garden experience where
                        users can simulate the garden experience and gain insights about them.
                    </p>
                </div>

                <div className="flex flex-col text-center w-full mb-20">
                    <h1 className="text-3xl font-semibold title-font mb-4 text-gray-900 tracking-widest">OUR TEAM</h1>
                </div>
                <div className="flex flex-wrap mx-16 -m-12">
                    {/* Backend Developer - Meehir */}
                    <div className="p-4 lg:w-1/2">
                        <div
                            className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                            <img alt="team"
                                className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4"
                                src="https://media.licdn.com/dms/image/v2/D5603AQF2Mm9PzCcXWg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1714393817273?e=1732147200&v=beta&t=eH8iWw7FU-nWXSHDAW7eCtXWAq198o6IXZKp3wgIprM" />
                            <div className="flex-grow sm:pl-8">
                                <h2 className="title-font font-medium text-lg text-gray-900">Meehir Lokhande</h2>
                                <h3 className="text-gray-500 mb-3">Backend Developer</h3>
                                <p className="mb-4">Specialized in building robust APIs with Node.js and Express.</p>
                            </div>
                        </div>
                    </div>

                    {/* Frontend Developer - Rajiv */}
                    <div className="p-4 lg:w-1/2">
                        <div
                            className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                            <img alt="team"
                                className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4"
                                src="https://media.licdn.com/dms/image/v2/D5603AQH2rCVjO2Tp6A/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1725821926159?e=1732147200&v=beta&t=ICeHpe-JHWl3V83O-RmNxkKdvwsPHx6Uq5FxJKdJtSg" />
                            <div className="flex-grow sm:pl-8">
                                <h2 className="title-font font-medium text-lg text-gray-900">Rajiv Kumar Singh</h2>
                                <h3 className="text-gray-500 mb-3">Frontend Developer</h3>
                                <p className="mb-4">Skilled in crafting user interfaces with React and TailwindCSS.</p>
                            </div>
                        </div>
                    </div>

                    {/* Fullstack Developer - Monal Aditya */}
                    <div className="p-4 lg:w-1/2">
                        <div
                            className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                            <img alt="team"
                                className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4"
                                src="https://via.placeholder.com/200x200/10B981/ffffff?text=MA" />
                            <div className="flex-grow sm:pl-8">
                                <h2 className="title-font font-medium text-lg text-gray-900">Monal Aditya</h2>
                                <h3 className="text-gray-500 mb-3">Fullstack Developer</h3>
                                <p className="mb-4">Expert in both frontend and backend development with MERN stack.</p>
                            </div>
                        </div>
                    </div>

                    {/* Data Scientist - Samiksha */}
                    <div className="p-4 lg:w-1/2">
                        <div
                            className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                            <img alt="team"
                                className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4"
                                src="https://via.placeholder.com/200x200/3B82F6/ffffff?text=S" />
                            <div className="flex-grow sm:pl-8">
                                <h2 className="title-font font-medium text-lg text-gray-900">Samiksha</h2>
                                <h3 className="text-gray-500 mb-3">Data Scientist</h3>
                                <p className="mb-4">Expert in data analysis, machine learning, and predictive modeling.</p>
                            </div>
                        </div>
                    </div>

                    {/* Fullstack Developer - Jagdeep Kaur */}
                    <div className="p-4 lg:w-1/2">
                        <div
                            className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                            <img alt="team"
                                className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4"
                                src="https://via.placeholder.com/200x200/8B5CF6/ffffff?text=JK" />
                            <div className="flex-grow sm:pl-8">
                                <h2 className="title-font font-medium text-lg text-gray-900">Jagdeep Kaur</h2>
                                <h3 className="text-gray-500 mb-3">Fullstack Developer</h3>
                                <p className="mb-4">Proficient in building end-to-end web applications with modern technologies.</p>
                            </div>
                        </div>
                    </div>

                    {/* Fullstack Developer - Kriti */}
                    <div className="p-4 lg:w-1/2">
                        <div
                            className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left">
                            <img alt="team"
                                className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4"
                                src="https://via.placeholder.com/200x200/EC4899/ffffff?text=K" />
                            <div className="flex-grow sm:pl-8">
                                <h2 className="title-font font-medium text-lg text-gray-900">Kriti</h2>
                                <h3 className="text-gray-500 mb-3">Fullstack Developer</h3>
                                <p className="mb-4">Skilled in creating seamless full-stack solutions with React and Node.js.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default AboutUs;
