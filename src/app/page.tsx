import { links, profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-10 pt-6">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <ul className="mt-8 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
      <footer className="mt-auto pt-10 text-center text-xs text-stone-400 dark:text-stone-500">
        링크나무
      </footer>
    </main>
  );
}
