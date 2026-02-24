import { useState } from "react"

function Post() {
    const [post, setPost] = useState(null);
    const [singlePost, setSinglePost] = useState(null);
    const [searchId, setSearchId] = useState("");
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const handlePost = async (e) => {
        e.preventDefault();
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            body: JSON.stringify({ 
                title: title, 
                body: body, 
                userId: id 
            }),
            headers: { "Content-Type": "application/json;charset=UTF-8" },
        });
        const data = await res.json();
        console.log(data);
        setSinglePost(data);
    };

    const handleGet = async (e) => {
        e.preventDefault();
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${searchId}`);
        const data = await res.json();
        console.log(data);
        setPost(data);
    };

    return (
        <>
            <form className="flex flex-col w-90 gap-4 mb-10" onSubmit={handlePost}>
                <input placeholder="Enter UserId" className="border" onChange={(e) => setId(e.target.value)} />
                <input placeholder="Enter title" className="border" onChange={(e) => setTitle(e.target.value)} />
                <input placeholder="Enter body" className="border" onChange={(e) => setBody(e.target.value)} />
                <button type="submit" className="border bg-amber-300">Submit</button>
            </form>

            <hr />

            <form className="mt-10 flex flex-col gap-5 w-90" onSubmit={handleGet}>
                <input placeholder="Enter userID for Show That Data" className="border" onChange={(e) => setSearchId(e.target.value)} />
                <button type="submit" className="border bg-amber-300">Submit</button>
            </form>

            {singlePost && (
                <div className="flex flex-col gap-2 mt-5 border p-3">
                    <h1>Created Post:</h1>
                    <h1>ID: {singlePost.id}</h1>
                    <h1>Title: {singlePost.title}</h1>
                    <h1>Body: {singlePost.body}</h1>
                </div>
            )}

            {post && (
                <div className="flex flex-col gap-2 mt-5 border p-3">
                    <h1>Fetched Post:</h1>
                    <h1>ID: {post.id}</h1>
                    <h1>Title: {post.title}</h1>
                    <h1>Body: {post.body}</h1>
                </div>
            )}
        </>
    )
}

export default Post