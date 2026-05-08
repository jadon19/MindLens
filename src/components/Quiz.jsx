import { replace, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Challenge } from "./quizData";
export default function Quiz() {
    const location = useLocation();
    const { quizTitle } = location.state;
    const totalTime = Challenge[quizTitle].time * 60;
    const [remainingTime, setRemainingTime] = useState(totalTime);
    const navigation = useNavigate();
    function handleClick() {
        navigation("/questions", {
            state: {
                questions: Challenge[quizTitle].questions
            }
    , replace:true});
    }
    useEffect(() => {

        if (remainingTime <= 0) {
            navigation("/questions", {
                state: {
                    questions:
                        Challenge[quizTitle].questions
                },replace:true}
            );
        };
        
    }, [remainingTime]);

    useEffect(() => {
        const timer = setInterval(() => {
            setRemainingTime(prev => {
                if (prev <= 0) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);


    return (
        <><section className="challenge">
            <h2>{quizTitle}</h2>
            <p className="challenge-time">
                {Math.floor(remainingTime / 60)}:
                {String(remainingTime % 60)
                    .padStart(2, "0")}
            </p>
            <p>{Challenge[quizTitle].challenge}</p>
            <p>
                <button onClick={handleClick} >
                    Test Yourself
                </button>
            </p>

        </section>

        </>
    );
}