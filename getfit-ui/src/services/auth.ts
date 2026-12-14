interface LoginPayload {
  username: string;
  password: string;
}
interface LoginResponse {
  access_token: string;
}

export async function loginUser(username: string, password: string): Promise<LoginResponse> {
    const payload: LoginPayload = { username, password };
    const response = await fetch("https://forgevitahq.com/api/findmember", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
    });

    if (!response.ok) {
    throw new Error("Invalid login");
    }

    const data: LoginResponse = await response.json();
    return data;
}
/*
export async function LogoutUser(){

        try {
            

            // delete stored token (UI responsibility stays here)
            localStorage.delItem("getfitusertoken", data.access_token);
            

            navigate("/home");
            setSuccess("Logout successfull!");
        } catch (err) {
        if (err instanceof Error) {
          alert(err.message);
        } else {
          alert("Login failed");
        }
      }



}
*/