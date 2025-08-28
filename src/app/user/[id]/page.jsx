"use client";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
// Server-side fetch function
async function getUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error('User not found');
  return res.json();
}

// This component gets rendered for /user/1, /user/2, etc.
export default async function SpecificUser({ params }) {
  const user = await getUser(params.id);

  return (
    <div>
      <h1>User Details for ID: {user.id}</h1>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Address:</strong> {user.address.street}, {user.address.city}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company.name}</p>
    </div>
  );
}
