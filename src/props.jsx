import React from "react";


export default function Student({user,hobbies}) {


    let grade;
    if(user.marks >= 90){
        grade = 'A';
    } else if(user.marks >= 80){
        grade = 'B';
    } else {
        grade = 'C';
    }

    return (
        <div>
            <h1>Name: {user.name}</h1>
            <h2>Marks: {grade}</h2>
            <h3>Hobbies:</h3>
            <ul>
                {hobbies.map((hobby, index)=> (<li
                    key = {index}>{hobby}
                </li>))}
            </ul>
            <button onClick={() => alert("Showing alert")}>Alert Button</button>
        </div>
    );
}




