export default function About() {
    return (
        <section className="w-full md:w-4/5 mx-auto my-4 px-2">
            <div className="flex flex-col shadow-lg overflow-hidden bg-gray-800 rounded-xl border-t-2 border-rose-600 lg:border-t-0">
                <div className="w-full p-6 md:p-8 flex flex-col items-center">
                    
                    {/* Heading Section */}
                    <div className="w-full text-center mb-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-rose-200">
                            My Tech Stack
                        </h2>
                        <hr className="w-24 border-rose-600 border-t-2 mx-auto mt-3" />
                    </div>

                    {/* 2x2 Tech Stack Grid */}
                    <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Box 1: Languages */}
                        <div className="flex items-center justify-center p-4 rounded-lg bg-gray-900/50 border border-gray-700/50">
                            <img 
                                className="max-w-full h-auto object-contain"
                                src="https://go-skill-icons.vercel.app/api/icons?i=python,cpp,arduino,dart,java,html,css,js,ts" 
                                alt="Languages"
                            />
                        </div>

                        {/* Box 2: Frameworks & Libraries */}
                        <div className="flex items-center justify-center p-4 rounded-lg bg-gray-900/50 border border-gray-700/50">
                            <img 
                                className="max-w-full h-auto object-contain"
                                src="https://go-skill-icons.vercel.app/api/icons?i=flutter,react,next,nodejs,express,spring,tailwind,tensorflow,pytorch" 
                                alt="Frameworks"
                            />
                        </div>

                        {/* Box 3: Databases */}
                        <div className="flex items-center justify-center p-4 rounded-lg bg-gray-900/50 border border-gray-700/50">
                            <img 
                                className="max-w-full h-auto object-contain"
                                src="https://go-skill-icons.vercel.app/api/icons?i=sqlite,mysql,postgres,supabase,mongodb,graphql,firebase,dynamodb,pocketbase,docker" 
                                alt="Databases"
                            />
                        </div>

                        {/* Box 4: Cloud & Hosting */}
                        <div className="flex items-center justify-center p-4 rounded-lg bg-gray-900/50 border border-gray-700/50">
                            <img 
                                className="max-w-full h-auto object-contain"
                                src="https://go-skill-icons.vercel.app/api/icons?i=aws,azure,gcp,vercel,netlify,ubuntu,windows" 
                                alt="Cloud Tools"
                            />
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}