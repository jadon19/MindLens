import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import QuestionsCard from "./QuestionsCard";

export default function Questions(){

    const navigate = useNavigate();

    const mylocation = useLocation();

    const questionsList = mylocation.state.questions;

    const [score,setScore] = useState(0);

    const [selectedAnswers,setSelectedAnswers] = useState({});

    

    function handleSelectOption(questionIndex,option){

        setSelectedAnswers(prev => ({
            ...prev,
            [questionIndex]: option
        }));
    }

    function handleSubmit(){

        let finalScore = 0;

        questionsList.forEach((question,index) => {

            if(selectedAnswers[index] === question.answer){
                finalScore++;
            }

        });

        navigate("/result", {
            state: {
                score: finalScore,
                total: questionsList.length
            },
            replace: true
        });
    }

    return(
        <>
            {questionsList.map((item,index) => (

                <QuestionsCard
                    key={index}
                    question={item.question}
                    options={item.options}
                    selectedOption={selectedAnswers[index]}
                    onSelectOption={handleSelectOption}
                    questionIndex={index}
                />

            ))}


            <button
                className="submit"
                onClick={handleSubmit}
            >
                Submit
            </button>
        </>
    );
}