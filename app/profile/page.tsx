import { getSession } from "@/lib/auth";
import { demoSavedResults } from "@/lib/demo-data";
import { LogoutButton } from "@/components/logout-button";

export default async function ProfilePage() {
  const session = await getSession();
  const profile = {
    name: session?.name ?? "Alex Johnson",
    education: "B.Tech Computer Science",
  };
  const results = demoSavedResults;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-slate-600 dark:text-slate-300">
            {session?.email ?? "alex.demo@futurepath.ai"}
          </p>
        </div>
        <LogoutButton />
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold">User Info</h2>
        <p className="mt-2">Name: {profile.name || session?.name || "Demo User"}</p>
        <p>Education: {profile.education || "Not set"}</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold">Saved Results</h2>
        <div className="mt-3 space-y-2">
          {results.length === 0 && (
            <p className="text-sm">No saved career results yet.</p>
          )}
          {results.map((item) => (
            <div key={item.id} className="rounded-lg border p-3 dark:border-slate-700">
              <p className="font-medium">{item.topCareer}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{item.createdAt}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
