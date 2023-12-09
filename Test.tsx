import { useState } from "react";

const Test = () => {
    // const [firstName, setFirstName] = useState('');
    // const [lastName, setLastName] = useState('');

    const [isVisible, setVisibility] = useState(false);

    const [person, setPerson] = useState({
        firstName: 'Aaaa',
        lastName: 'Bbbb'
    })

    const handleChanged = () =>{
        //way: 01 (worst)
        // const newPerson = {
        //     firstName: 'Cccc',
        //     lastName: 'Bbbb'
        // };
        // setPerson(newPerson);

        //way: 02 (better)
        // const newPerson = {
        //     ...person,
        //     firstName: 'Cccc'
        // };
        // setPerson(newPerson);
        
        //way: 03 (best)
        setPerson({...person, firstName:'Cccc'});
    }

    const [personTwo, setPersonTwo] = useState({
        firstName: 'Aaaa',
        lastName: 'Bbbb',
        address:{
            street: 'percival hill',
            zipCode: 4100
        }
    })

    const handleChangedForPersontwo = ()=>{
        setPersonTwo({...personTwo, address: {...personTwo.address, zipCode: 4101}});
        //if there is more than one objects then use ternary operator for update
    }

    const [emotion, setEmotion] = useState(['happy', 'cheerful']);

    const handleChangeForEmotion = () =>{
        //add
        setEmotion([...emotion, 'exiting']);

        //remove
        setEmotion(emotion.filter(emo => emo !== 'happy'));

        //update
        setEmotion(emotion.map(emo => emo==='happy'? 'happiness':emo));
    }

    return (
        <div>
            {/* {person.firstName + ' ' + person.lastName}
            <br/>
            <button onClick={handleChanged}>Show Updated Name</button> */}

            {personTwo.firstName + ' ' + personTwo.lastName}
            <br/>
            {personTwo.address.zipCode}
            <br/>
            <button onClick={handleChangedForPersontwo}>Show Updated ZipCode</button>
        </div>
    );
};

export default Test;