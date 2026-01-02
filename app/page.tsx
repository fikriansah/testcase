import Link from "next/link";

type User = {
  id: number;
  userId: number;
  name: string;
  username: string;
  email: number;
  address: number;
  street: number;
  suite: number;
  city: number;
  zipcode: number;
  geo: number;
  lat: number;
  lng: number;
  phone: number;
  website: number;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export default async function Page() {
  const data = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await data.json();

  return (
    <div className="relative p-10 bg-white w-full min-h-screen">
      <h1 className="text-3xl font-bold mb-10 text-center text-gray-900">
        DATA USERS
      </h1>

      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-lg rounded-xl border border-default">
        <table className="w-full text-left rtl:text-right text-body">
          <thead>
            <tr className="text-white text-center">
              <th className="py-4 bg-blue-500">Nama</th>
              <th className="py-4 bg-blue-500">Phone</th>
              <th className="py-4 bg-blue-500">Email</th>
              <th className="py-4 bg-blue-500">Detail</th>
            </tr>
          </thead>
          <tbody className="px-4 py-2 text-gray-700">
            {users?.map((user: User) => (
              <tr key={user.id}>
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2 text-center">{user.phone}</td>
                <td className="px-4 py-2 text-center">{user.email}</td>
                <td className="px-4 py-2 text-center">
                  <Link
                    href={`/users/${user.id}`}
                    className="btn btn-xs border-none text-xs font-semibold bg-gradient-to-br from-blue-500 to-purple-500 text-white px-4 py-1 text-center rounded-lg cursor-pointer"
                  >
                    Detail
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
