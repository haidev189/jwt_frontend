import Paginate from "@/components/Paginate";
import { getAllUsers } from "@/services/userService";
import Action from "./components/Actions";

export default async function Users() {
  const data = await getAllUsers();
  const users = data.data.DT;

  return (
  <>
    <section className="bg-gray-50 dark:bg-gray-900">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-md shadow-sm">
          <thead className="bg-pink-100 text-pink-800">
            <tr>
              <th className="py-3 px-6 text-left">ID</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">UserName</th>
              <th className="py-3 px-6 text-left">Gender</th>
              <th className="py-3 px-6 text-left">Phone</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
              {users &&
                users.length > 0 &&
                users.map((item: any, index: number) => {
                  return (
                    <tr key={item.id} className="hover:bg-pink-50 cursor-pointer transition-colors">
                      <th className="py-3 px-6 text-left">{index + 1}</th>
                      <th className="py-3 px-6 text-left">{item.email}</th>
                      <th className="py-3 px-6 text-left">{item.username}</th>
                      <th className="py-3 px-6 text-left">{item.sex}</th>
                      <th className="py-3 px-6 text-left">{item.phone}</th>
                      <td className="py-3 px-6 text-center space-x-2">
                        <Action item={item} />
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </section>
    <Paginate
      totalPages={Math.ceil(users.length / 10)}
      currentPage={1}
    />
  </>
  );
}
