import {React,useState} from "react";
const API='http://localhost:5000/api/books'

export default function Add(){
    const [form,setForm]=useState({
        bookName:"",bookId:"",publName:"",dop:"",noofpages:"",cost:""
    });
    const [data,setData]=useState(null);
    const [msg,setMsg]=useState("");

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const res=await fetch(API,{method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(form)
            });
            const data=await res.json();
            console.log(data);
            setMsg(data.msg);
            setData(data.data);
            console.log(data.data);
        }catch(err){
            setMsg("Error");
            console.log(err);
        }
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input name='bookName' type='text' value={form.bookName} onChange={handleChange} placeholder="Book Name"></input>
            <input name='bookId' type='number' value={form.bookId} onChange={handleChange} placeholder="Enter the BookID"></input>
            <input name='publName' type='text' value={form.publName} onChange={handleChange} placeholder="Publisher Name"></input>
            <input name='dop' type='date' value={form.dop} onChange={handleChange} placeholder="Date of Publication"></input>
            <input name='noofpages' type='number' value={form.noofpages} onChange={handleChange} placeholder="No of Pages"></input>
            <input name='cost' type='number' value={form.cost} onChange={handleChange} placeholder="Cost"></input>
            <button type='submit'>SUBMIT</button>
        </form>
        
        {msg&& <p>{msg}</p>}
        {data&& (
            <div>
                <p>{data.bookName}</p>
                <p>{data.bookId}</p>
                <p>{data.publName}</p>
                <p>{data.dop}</p>
                <p>{data.noofpages}</p>
                <p>{data.cost}</p>
            </div>
        )}
        </>
    )
}