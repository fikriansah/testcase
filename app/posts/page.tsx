import Image from "next/image";

export default async function Page() {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await data.json();

  return (
    <div className="p-10 bg-white">
      <h1 className="text-3xl font-bold mb-10 text-center text-gray-900">
        ARTIKEL
      </h1>
      <ul>
        {posts?.map((post: { id: number; title: string; body: string }) => (
          <li key={post.id}>
            <article className="flex flex-col md:flex-row gap-4 p-4 mb-4 border-none bg-white rounded-lg shadow-md">
              <Image
                className=""
                src="/next.svg"
                alt="Next.js logo"
                width={100}
                height={20}
                priority
              />
              <div>
                <h2 className="text-xl font-bold text-gray-600 mb-2">
                  {post.title}
                </h2>
                <p className="text-gray-600">{post.body}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
