"use client"

import { useState } from "react";

type Member = {
    email: string;
    full_name: string;
    backgroundColor: string;
    role: string;
}

export default function User(){

    const [members, setMembers] = useState<Member[]>([
        {
            email: "ton.eugene1999@gmail.com",
            full_name: "Eugène Ton",
            backgroundColor: "rgba(125,24,66,1)",
            role: "Admin"
        }
    ])

    return <div className="grid gap-4">
        <header>
            <h2 className="text-[36px] font-[700]">Team settings</h2>
        </header>
        <div>
            <div className="border rounded">
                {members.map((member: Member, key: number) => <div key={key}>
                
                </div> )}
            </div>
        </div>
    </div>
}