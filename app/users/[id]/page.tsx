import Image from "next/image";

export default async function DetailUserPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const detailUser = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  const user = await detailUser.json();

  return (
    <div className="p-10 bg-white min-h-screen">
      <h1 className="font-bold text-3xl text-gray-900 text-center mb-8">DETAIL USER</h1>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4 text-gray-600">
        <div className="bg-white p-4 rounded-lg border-none shadow-lg">
          <Image
            className=""
            src="/user.png"
            alt="User Image"
            width={48}
            height={48}
            priority
          />
          <div className="mt-2">
            <p>{user.name}</p>
            <p>{user.username}</p>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.website}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border-none shadow-lg">
          <Image
            className=""
            src="/house.png"
            alt="House Image"
            width={48}
            height={48}
            priority
          />
          <div className="mt-2">
            <p>
              {user.address.street +
                ", " +
                user.address.suite +
                ", " +
                user.address.city}
            </p>
            <p>{user.address.zipcode}</p>
            <p>
              {"Lat : " +
                user.address.geo.lat +
                ", Long : " +
                user.address.geo.lng}
            </p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg border-none shadow-lg">
          <Image
            className=""
            src="/building.png"
            alt="Building Image"
            width={48}
            height={48}
            priority
          />
          <div className="mt-2">
            <p>{user.company.name}</p>
            <p>{user.company.catchPhrase}</p>
            <p>{user.company.bs}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
