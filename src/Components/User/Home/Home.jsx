import Header from "../../UI/Header/Header";
import Hero from "./_components/Hero";

export default function Home() {
    return (
        <>
            <Header />
            <main className="h-screen">
                <Hero />
            </main>
        </>
    )
}