import Link from "next/link";
import { adminMenu } from "@/data/adminMenu";

export default function Sidebar() {
  return (
    <div className="fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-5 flex flex-col">

      <h2 className="text-2xl font-bold mb-8 text-center">
        🐻 Admin Panel
      </h2>

      <div className="flex flex-col gap-2 flex-1">
        {adminMenu.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="block py-2.5 px-4 rounded-lg hover:bg-gray-700 hover:pl-6 transition-all text-gray-300 hover:text-white"
          >
            {item.label}
          </Link>
          
        ))}
      </div>

    </div>
  );
}