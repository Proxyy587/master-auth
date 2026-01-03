"use client"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth-client"
import { redirect } from "next/navigation"


const ProfilePage = () => {
    const {data: user} = authClient.useSession()
    console.log(user)
    if (!user?.session) {
        return redirect("/auth/login")
    }   
 
    return (
        <div>
            <h1 className="text-2xl font-bold">{user?.user.name} Profile</h1>
            <p className="text-sm text-gray-500">{user?.session.userId}</p>
            
            {user?.session.userAgent && <p className="text-sm text-gray-500">User Agent: {user?.session.userAgent}</p>}
            {user?.session.ipAddress && <p className="text-sm text-gray-500">IP Address: {user?.session.ipAddress}</p>}
            {user?.session.expiresAt && <p className="text-sm text-gray-500">Expires At: {user?.session.expiresAt.toISOString()}</p>}
            {user?.session.createdAt && <p className="text-sm text-gray-500">Created At: {user?.session.createdAt.toISOString()}</p>}
            {user?.session.updatedAt && <p className="text-sm text-gray-500">Updated At: {user?.session.updatedAt.toISOString()}</p>}
            {user?.session.token && <p className="text-sm text-gray-500">Token: {user?.session.token}</p>}
            {user?.session.id && <p className="text-sm text-gray-500">ID: {user?.session.id}</p>}
            {user?.session.userId && <p className="text-sm text-gray-500">User ID: {user?.session.userId}</p>}

            <Button onClick={() => authClient.signOut({
                query: {
                    redirectTo: "/auth/sign-in",
                },
            })}>Sign Out</Button>
        </div>
    )
}

export default ProfilePage