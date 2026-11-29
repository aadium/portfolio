import Introduction from "./components/intro.jsx";
import About from "./components/about.jsx";
import Header from "./components/header.jsx";
import Jobs from "./components/jobs.jsx";
import Projects from "./components/projects.jsx";
import Footer from "./components/footer.jsx";
import Chat from "./components/chat.jsx";

export default function App() {
    return (
        <div className="site">
            <Header />
            <main className="site-main">
                <section className="page-section" id="home">
                    <Introduction />
                </section>
                <section className="page-section" id="about">
                    <About />
                </section>
                <section className="page-section" id="jobs">
                    <Jobs />
                </section>
                <section className="page-section projects-section" id="projects">
                    <Projects />
                </section>
                <section className="page-section" id="chat">
                    <Chat />
                </section>
            </main>
            <Footer />
        </div>
    );
}
