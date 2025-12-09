
import {React,useState} from "react"
const API="http://localhost:5000/api/books"

export default function Search(){
    const [bookId,setbookid]=useState(0);
    const [msg,setmsg]= useState("");
    const [book,setbook]= useState(null);

    const handleChange=(e)=>{
        setbookid(e.target.value);
    }

    const handleSearch=async(e)=>{
        e.preventDefault();
        try{
            const res=await fetch(`${API}/${bookId}`);
            const data=await res.json();
            console.log(data);
            setbook(data.data[0]);
            setmsg(data.msg);
            setmsg(data.msg || "no book found with the id");
            console.log(data.data[0]);
        }catch(err){
            console.log(err)
            setmsg("Error");
            //console.log("Error");
        }
    }


    return (
        <>
        <form onSubmit={handleSearch}>
            <input name="bookId" type="number" value={bookId} onChange={handleChange} placeholder="Enter the BookID"></input>
            <button type="submit">Search</button>
        </form>
        {msg&&<p>{msg}</p>}
        {book && (
            <div>
                <p>{book.bookName}</p>
                <p>{book.bookId}</p>
                <p>{book.publName}</p>
                <p>{book.dop}</p>
                <p>{book.noofpages}</p>
                <p>{book.cost}</p>
            </div>
        )}
        </>
    )
}

