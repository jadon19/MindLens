import { replace, useNavigate } from "react-router-dom";
export default function TimerChallenger({title,target,desc}){
    const navigate = useNavigate();
    function handleClick(title){
        navigate("/quiz",{
            state: {
                quizTitle: title
            }
        });
    }
    return(
        <section className="challenge">
            <h2>{title}</h2>
            <p className="challenge-time">
                {target} {target>1?"minutes":"minute"}
            </p>
            <p>
                <button onClick={()=>handleClick(title)}>
                    Start Challenge
                </button>
            </p>
            <p>{desc}</p>
        </section>
    )
}