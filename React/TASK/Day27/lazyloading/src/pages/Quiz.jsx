import { useState } from "react";

const Quiz = () => {

    const questions = [
        {
            question: "Which hook is used to manage state?",
            options: ["useEffect", "useState", "useMemo"],
            answer: "useState"
        },
        {
            question: "Which hook handles side effects?",
            options: ["useEffect", "useContext", "useRef"],
            answer: "useEffect"
        },
        {
            question: "Which hook shares global data?",
            options: ["useMemo", "useState", "useContext"],
            answer: "useContext"
        }
    ];

    const [selected, setSelected] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        setSubmitted(true);
    };

    const score = questions.filter(
        (item, index) => selected[index] === item.answer
    ).length;

    const restartQuiz = () => {
        setSelected({});
        setSubmitted(false);
    };

    return (

        <div className="border p-5 mt-6 rounded-lg">

            <h2 className="text-2xl font-bold mb-5">
                React Quiz
            </h2>

            {questions.map((item, index) => (

                <div key={index} className="mb-5">

                    <h3 className="font-semibold">
                        {index + 1}. {item.question}
                    </h3>

                    {item.options.map(option => (

                        <label
                            key={option}
                            className="block mt-2"
                        >

                            <input
                                type="radio"
                                name={`question-${index}`}
                                value={option}
                                checked={selected[index] === option}
                                disabled={submitted}
                                onChange={() => setSelected({
                                    ...selected,
                                    [index]: option
                                })}
                                className="mr-2"
                            />

                            {option}

                        </label>

                    ))}

                </div>

            ))}

            {!submitted ? (

                <button
                    onClick={handleSubmit}
                    className="bg-blue-600 text-white px-5 py-2 rounded"
                >
                    Submit
                </button>

            ) : (

                <div>

                    <h3 className="font-bold text-lg">
                        Your Score: {score}/{questions.length}
                    </h3>

                    <button
                        onClick={restartQuiz}
                        className="bg-green-600 text-white px-5 py-2 rounded mt-3"
                    >
                        Restart
                    </button>

                </div>

            )}

        </div>
    );
};

export default Quiz;