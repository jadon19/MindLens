export default function QuestionsCard({
    question,
    options,
    onSelectOption,
    questionIndex,
    selectedOption
}) {

    return (

        <section className="question">

            <h2>{question}</h2>

            {options.map((item, index) => (

                <button
                    key={index}

                    onClick={() =>
                        onSelectOption(
                            questionIndex,
                            item
                        )
                    }

                    className={
                        selectedOption === item
                            ? "options selected"
                            : "options"
                    }
                >
                    {item}
                </button>

            ))}

        </section>
    );
}