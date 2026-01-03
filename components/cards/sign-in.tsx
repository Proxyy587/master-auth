"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { PasswordInput } from "../ui/password-input"
import { authClient } from "@/lib/auth-client"
import {toast} from "sonner"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export default function SignInCard() {
  const [loading,setLoading] = useState(false);
  const router = useRouter()
    const form = useForm<z.infer<typeof signInSchema>>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const handleSubmit = async (data: z.infer<typeof signInSchema>) => {
      try {
        setLoading(true)
        const resp = await authClient.signIn.email({
          email: data.email,
          password: data.password,
        })

        if (resp.error) {
          toast.error(resp.error.message as string)
        }

        if (resp.data) {
          toast.success("Logged in successfully")
          router.push("/auth/profile")
        }
      } catch (error) {
        toast.error("An error occurred while logging in")
        console.error(error)
      } finally { 
        setLoading(false)
      }
    }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8 w-full max-w-sm">
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
      </CardHeader>
      <CardContent>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">

                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                />
            </div>
            <div className="grid gap-2">
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <PasswordInput {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                />
            </div>
          </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="size-4 animate-spin" /> : "Login"}
        </Button>
        <Button variant="outline" className="w-full">
          Login with Google
        </Button>

        <p className="text-sm text-center text-muted-foreground">
          Don't have an account? <Button variant="link" className="text-primary p-0 m-0">Register</Button>
        </p>
      </CardFooter>
    </Card>
    </form>
    </Form>
  )
}
