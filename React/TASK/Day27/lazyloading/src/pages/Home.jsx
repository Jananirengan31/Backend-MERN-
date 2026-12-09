import { useContext, useState, lazy, Suspense } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Quiz = lazy(() => import("./Quiz"));

const Home = () => {

    const { theme } = useContext(ThemeContext);

    const [showQuiz, setShowQuiz] = useState(false);

    return (

        <div className={`min-h-screen p-8 ${
            theme === "dark"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-900"
        }`}>

            <h1 className="text-3xl font-bold">
                Welcome to React Practice
            </h1>

            <p className="mt-3">
                Learn React concepts through five practical tasks.
            </p>

            <button
                onClick={() => setShowQuiz(true)}
                className="bg-blue-600 text-white px-5 py-2 rounded mt-5"
            >
                Start Quiz
            </button>

            {showQuiz && (

                <Suspense fallback={<p className="mt-5">Loading quiz...</p>}>

                    <Quiz />

                </Suspense>

            )}

        </div>
    );
};

export default Home;