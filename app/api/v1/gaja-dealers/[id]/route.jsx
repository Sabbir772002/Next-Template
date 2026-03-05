import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function PATCH(request, { params }) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;
        const { id } = await params;
        const data = await request.json();

        const response = await fetch(`http://localhost:8000/api/v1/gaja-dealers/${id}/`, {
            method: "PATCH",
            headers: {  
                "Content-Type": "application/json",
                ...(token && { "Authorization": `Bearer ${token}` }),
            },
            body: JSON.stringify(data),
        });
        if(response.status === 401) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        if(response.status === 404) {
            return NextResponse.json({ error: "Gaja Dealer not found" }, { status: 404 });
        }
        const result = await response.json();
        return NextResponse.json(result);
    } catch (error) {
        console.error("Error updating Gaja Dealer:", error);
        return NextResponse.json({ error: "Failed to update Gaja Dealer" }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;
        const { id } = params;

        const response = await fetch(`http://localhost:8000/api/v1/gaja-dealers/${id}/`, {
            method: "DELETE",
            headers: {  
                "Content-Type": "application/json",
                ...(token && { "Authorization": `Bearer ${token}` }),
            },
        });
        if(response.status === 401) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        if(response.status === 404) {
            return NextResponse.json({ error: "Gaja Dealer not found" }, { status: 404 });
        }
        if(response.status === 204) {
            return NextResponse.json({ message: "Gaja Dealer deleted successfully" });
        }
        const result = await response.json();
        return NextResponse.json(result);
    } catch (error) {
        console.error("Error deleting Gaja Dealer:", error);
        return NextResponse.json({ error: "Failed to delete Gaja Dealer" }, { status: 500 });
    }
}
