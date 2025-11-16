import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState, type FormEvent } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext.tsx";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);

  const {login} = useAuth();
  const navigate = useNavigate();
  
  // show password
  const togglePassword = () => {
    setVisible(prev => !prev);
  }

  // send api request to server
  const handleFormSubmit = async (e : FormEvent<HTMLFormElement>) =>{
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;
  
      if(password.length < 8){
        setErrorMessage('Password is too short');
        return;
      }
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).+$/;
      if(!passwordRegex.test(password)){
        console.log(password);
        setErrorMessage('Password must contain atleast 1 small, 1 capital and 1 special character');
        return;
      }
  

      try{
        setIsLoading(true);
        await login(email, password);
        navigate('/');
      } catch(error){
        setErrorMessage((error as Error).message);
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleFormSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <div className="flex relative">
                  <Input className="overflow-hidden" id="password" name="password" 
                  type={visible ? "text" : "password"} required />
                  <span className="flex items-center justify-center absolute right-0 w-10 h-full">
                    {visible ? <EyeOff size={20} onClick={togglePassword}/> : <Eye size={20} onClick={togglePassword}/>}
                  </span>
                </div>
              </Field>
              <Field>
                {errorMessage && (<p className="my-2 text-sm text-red-500 text-center">{errorMessage}</p>)}
                <Button type="submit" disabled={isLoading}>Login</Button>
                {/* <Button variant="outline" type="button">
                  Login with Google
                </Button> */}
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="/signup">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
