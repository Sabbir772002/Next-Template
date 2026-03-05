import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;
        const data = await request.json();

        const response = await fetch("http://localhost:8000/api/v1/gaja-dealers/", {
            method: "POST",
            headers: {  
                "Content-Type": "application/json",
                ...(token && { "Authorization": `Bearer ${token}` }),
            },
            body: JSON.stringify(data),
        });
        if(response.status === 401) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        const result = await response.json();
        return NextResponse.json(result);
    } catch (error) {
        console.error("Error creating Gaja Dealer:", error);
        return NextResponse.json({ error: "Failed to create Gaja Dealer" }, { status: 500 });
    }
}
export async function GET(request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;
        
        // Extract query parameters for pagination
        const { searchParams } = new URL(request.url);
        const page = searchParams.get('page') || '1';
        const pageSize = searchParams.get('page_size') || '10';
        
        const response = await fetch(`http://localhost:8000/api/v1/gaja-dealers/?page=${page}&page_size=${pageSize}`, {
            method: "GET",
            headers: {  
                "Content-Type": "application/json",
                ...(token && { "Authorization": `Bearer ${token}` }),
            },
        });
        if(response.status === 401) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        const result = await response.json();
        return NextResponse.json(result);
    }
    catch (error) {
        console.error("Error fetching Gaja Dealers:", error);
        return NextResponse.json({ error: "Failed to fetch Gaja Dealers" }, { status: 500 });
    }
}