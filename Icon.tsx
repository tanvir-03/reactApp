import {AiFillAndroid} from 'react-icons/ai';
import { IoLogoGithub } from "react-icons/io";
import { FcLike } from "react-icons/fc";
import { AiFillLike } from "react-icons/ai";
import { useState } from 'react';

interface Props{
    onClick: () => void;
}

const Icon = ({onClick} : Props) => {
    const [colorChange, setColorChange] = useState(false);
    
    // return (
    //     <div>
    //         <AiFillAndroid color='red' size={50}/>
    //         <br/>
    //         <IoLogoGithub color='purple' size={50}/>
    //         <br/>
    //         <FcLike color='white' size={50}/>
    //         <br/>
    //     </div>
    // );

    const toggle = ()=> {
        setColorChange(!colorChange);
        console.log(colorChange);
        onClick();
    }

    // if(colorChange) return <AiFillLike color='purple' size={50} onClick={() => setColorChange(false)}/>
    // return <AiFillLike color='white' size={50} onClick={() => setColorChange(true)}/>

    if(colorChange) return <AiFillLike color='purple' size={50} onClick={toggle}/>
    return <AiFillLike color='white' size={50} onClick={toggle}/>
};

export default Icon;