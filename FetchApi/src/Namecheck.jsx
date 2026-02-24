import React, { useEffect, useState } from 'react'

function Namecheck() {
    const [name, setName] = useState("");
    const [submitname, setSubmitname] = useState("");
    const [gender, setGender] = useState();

    useEffect(() => {
        const FetchGender = () => {
            const path = `https://api.genderize.io?name=${submitname}`;
            setTimeout(async() => {
                 try {
                const fetchGender = await fetch(path);
                const data = await fetchGender.json();
                setGender(data);
            } catch (error) {
                setGender("Error fetching gender:", error);
            }
            }, 1000);
        }
        FetchGender();

    }, [submitname]);


    const handelsubmit = (e) => {
        e.preventDefault();
        setSubmitname(name);
    }

    return (
        <div className='flex flex-col justify-center items-center gap-10 '>
            <form className='flex flex-col gap-5'>
                <input className='w-80 h-8 p-5 border-2 rounded-2xl' value={name} placeholder='Enter the Name' onChange={(e) => {setName(e.target.value) }} />
                <button className=' m-auto w-40 p-2 bg-amber-400 rounded-2xl' type="submit" onClick={handelsubmit}>Submit</button>
            </form>

            {gender ? <h1 className='text-3xl font-medium'>{`${submitname} is ${gender.gender}`}</h1> : <h1>{gender}</h1> }

        </div>
    )
}
    
export default Namecheck
