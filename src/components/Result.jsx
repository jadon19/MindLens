import { useLocation,useNavigate }
from "react-router-dom";

import { useEffect } from "react";

export default function Result(){

    const location = useLocation();

    const navigate = useNavigate();

    const { score,total } = location.state;

    useEffect(() => {

        const timer = setTimeout(() => {

            navigate("/");

        },6000);

        return () => clearTimeout(timer);

    },[]);

    return(
        <>
            <header>
                <h1>Your   <em>Final Result</em> Let's Go!</h1>
                <h1 style={{fontSize:"16px"}}> Score: {score}/{total} </h1>
                
                <p>Redirecting You to HomePage.</p>
            </header>
            
                

        </>
    
    );
}