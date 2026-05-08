const API_URL = "http://localhost:5000/api";

// ================  Login Api calls

export async function login(data: any){
    const response = await fetch (`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return response.json()
    }


    //=============  Signup API call
export  async function signup(data: any) {
        const res = await fetch(`${API_URL}/auth/signup`, {
            method: "POST",
            headers: {"content-Type": "application/json"},
            body: JSON.stringify(data)
        })

        return res.json();
    }

 