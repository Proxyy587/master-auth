import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignInCard from '@/components/cards/sign-in';
import SignUpCard from '@/components/cards/sign-up';


const AuthPage = () => {
  return (
    <Tabs defaultValue="signin" className="w-full max-w-sm"> 
        <TabsList>
            <TabsTrigger value="signup">Sign up</TabsTrigger>
            <TabsTrigger value="signin">Login</TabsTrigger>
        </TabsList>
        <TabsContent value="signup" className="w-full flex justify-center items-center">
            <SignUpCard />
        </TabsContent>
        <TabsContent value="signin" className="w-full flex justify-center items-center">
            <SignInCard />
        </TabsContent>
    </Tabs>
  )
}

export default AuthPage