export default function About() {
    return (
        <section className="panel about-panel">
            <h2 className="section-title">My Tech Stack</h2>
            <div className="skills-grid">
                <div className="skill-box">
                    <img
                        src="https://go-skill-icons.vercel.app/api/icons?i=python,cpp,arduino,dart,java,html,css,js,ts"
                        alt="Languages: Python, C++, Arduino, Dart, Java, HTML, CSS, JavaScript, and TypeScript"
                    />
                </div>
                <div className="skill-box">
                    <img
                        src="https://go-skill-icons.vercel.app/api/icons?i=flutter,react,next,nodejs,express,spring,tailwind,tensorflow,pytorch"
                        alt="Frameworks: Flutter, React, Next.js, Node.js, Express, Spring, Tailwind, TensorFlow, and PyTorch"
                    />
                </div>
                <div className="skill-box">
                    <img
                        src="https://go-skill-icons.vercel.app/api/icons?i=sqlite,mysql,postgres,supabase,mongodb,graphql,firebase,dynamodb,pocketbase,docker"
                        alt="Databases and tools: SQLite, MySQL, PostgreSQL, Supabase, MongoDB, GraphQL, Firebase, DynamoDB, PocketBase, and Docker"
                    />
                </div>
                <div className="skill-box">
                    <img
                        src="https://go-skill-icons.vercel.app/api/icons?i=aws,azure,gcp,vercel,netlify,ubuntu,windows"
                        alt="Cloud and hosting: AWS, Azure, Google Cloud, Vercel, Netlify, Ubuntu, and Windows"
                    />
                </div>
            </div>
        </section>
    );
}
