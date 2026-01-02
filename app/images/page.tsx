import Image from "next/image";
import DataImages from "@/data/images.json";
const datas = DataImages;

export default async function Images() {
  return (
    <div className="p-10 bg-white min-h-screen">
      <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4">
        {datas.map((item) => (
          <div key={item.id}>
            <div className="w-full h-full">
              <Image
                key={item.id}
                className="w-full h-full rounded-lg shadow-md"
                src={item.url}
                alt={item.title}
                width={500}
                height={500}
                priority
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
