import React from 'react'
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { redirect } from "next/navigation";

export default async function NotesPage() {
  const session = await getServerSession(authOptions);
    if(!session){
      redirect("/signup");
    }
  return (
    <>
    <div className='p-10'>
        <h1 className='text-gray-950'>Notes </h1>

    </div>
    </>
  );

}



