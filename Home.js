import React from 'react'
import {Link} from "react-router-dom";

export default function Home(){
    return (
    <>
    <Link to="/add">ADD BOOK</Link><br></br>
    <Link to="/srch">Search</Link><br></br>
    <Link to="/get">View All</Link>
    </>
    );
}