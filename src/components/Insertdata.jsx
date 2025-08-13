import React, { useState } from 'react'
import axios from 'axios'
export default function Insertdata() {
    const [title, setTitle] = useState('');
    const [reps, setReps] = useState('');
    const [load, setLoad] = useState('');
    const sendData = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/workout',
                {
                title,
                reps,
                load
            }
            );
            console.log(response.data)
        } catch (error) {
            console.error(error);
        }
    }
    return (

        <div className='insert'>
            <h1>Inserting Data</h1>
            <form onSubmit={sendData}>
                <label htmlFor="title">Title</label>
                <input type="text" placeholder='Enter title' name='title'
                    onChange={(e) => setTitle(e.target.value)} /><br /><br/> 
                <label htmlFor="reps">Reps</label>
                <input type="text" placeholder='Enter reps' name='reps' onChange={(e) => setReps(e.target.value)} /><br /><br />
                <label htmlFor="load">Load</label>
                <input type="text" placeholder='Enter load' name='load' onChange={(e) => setLoad(e.target.value)} /><br /><br />
                <button type='submit' className='btn'>Submit</button>
            </form>
        </div>
    )
}
