import { useState } from "react";
import produce from "immer";

const Test = () => {
    const [bug, setBug] = useState([
        {id: 1, title: 'B1', fixed: false},
        {id: 2, title: 'B2', fixed: false}
    ]);

    const handleChanged = () =>{
        // way: 01 normal
        // setBug(bug.map(bug => bug.id===1 ? {...bug, fixed: true}: bug));

        // way: 02 using Immer 
        setBug(produce(draft =>{
            const bug = draft.find(bug => bug.id===1);
            if(bug) bug.fixed = true;
        }))
    }

    return (
        <div>
            {bug.map(bug => <p key={bug.id}> {bug.title} {bug.fixed===true ? "Fixed" : "New"} </p>)}
            <button onClick={handleChanged}>Show Updated Bug Status</button>
        </div>
    );
};

export default Test;