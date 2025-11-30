import PokeList from "./components/PokeList";

function App() {
    return (
        <>
            <header>Nav</header>
            <main className="text-center max-w-[1440px] mx-auto">
                <PokeList />
            </main>
            <footer>Footer</footer>
        </>
    );
}

export default App;
