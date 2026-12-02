import { useState } from "react";
import type { SyntheticEvent, ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";



function NutritionFacts(){

    const [serving, setServing] = useState<string>("");
    const [calories, setCalories] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");
    



    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setError(""); 
        try {
 
            
            setSuccess("Added successfully!");
        } catch (err) {
        if (err instanceof Error) {
          alert(err.message);
        } else {
          alert("Failed to add nutrition facts to your account");
        }
      }
        };


    return(
    <div className="flex justify-center items-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Nutrition Facts</CardTitle>
          <CardDescription>overview of nutrition</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 text-sm text-green-500 bg-green-50 border border-green-200 rounded-md">
                {success}
              </div>
            )}
                <div className="space-y-2">
                <Label htmlFor="serving_size">Serving size</Label>                
                <Input
                id="serving_size"
                type="text"
                placeholder="Serving size in grams"
                value={serving} 
                onChange={(e: ChangeEvent<HTMLInputElement>) => setServing(e.target.value)}
                required
                />
                </div>

                <div className="space-y-2">
                <Label htmlFor="calories">Calories</Label>
                <Input 
                id="calories"
                type="text"
                placeholder="Amount of calories per serving"
                value={calories} 
                onChange={(e: ChangeEvent<HTMLInputElement>) => setCalories(e.target.value)}
                required
                />
                </div> 
  
         
             <Button type="submit" className="w-full mt-2">
              Submit
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Have an account?{" "}
            <Link to="/" className="text-primary font-medium hover:underline">
              Login here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>


    )
}
export default NutritionFacts;