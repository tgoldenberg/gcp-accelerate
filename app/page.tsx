import { prisma } from "@/lib/prisma";

export default async function Home() {
  const users = await prisma.users.findMany({
    orderBy: { created_at: "desc" },
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col gap-8 py-16 px-8 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Users
        </h1>
        <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                  ID
                </th>
                <th className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                  Name
                </th>
                <th className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                  Email
                </th>
                <th className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                  Created At
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {user.id}
                  </td>
                  <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                    {user.name}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {user.email}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                    {user.created_at?.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {users.length} users found
        </p>
      </main>
    </div>
  );
}
