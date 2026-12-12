export function GET(request: Request) {
    console.log("Get Requests")
    return Response.json({ hello: "world" })
}