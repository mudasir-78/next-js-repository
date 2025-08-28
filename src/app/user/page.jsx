"use client";
import Link from "next/link"
import React, { useState, useEffect } from "react";
export default function User() {
    let [user, setUser] = useState([]);
    async function fetchUser() {
        try {
            let user = await fetch("https://jsonplaceholder.typicode.com/users");
            let data = await user.json();
            console.log(data);
            setUser(data)
        }
        catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchUser();
    }, []);
    return (
        <div>
            <Link href="/">Go to main file </Link>
            <h1>This is user list</h1>
            {
                user ? (
                    <div>
                        {user.map((value, index) => (
                            <div key={index}>
                                <hr />
<Link href={`/user/${value.id}`}>
  <button className="bg-amber-500 p-2 rounded">
    <strong>Username:</strong> {value.name}
  </button>
</Link>


                                <p>email: {value.email}</p>
                                <p>id: {value.id}</p>
                                <p>address: {value.address.street}</p>
                                <p>phone: {value.phone}</p>
                                <p>website: {value.website}</p>
                                <hr />
                            </div>
                        ))}
                    </div>
                ) : (<h1>no user found</h1>)
            }
        </div>
    )

}