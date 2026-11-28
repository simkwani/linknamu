type Props = { name: string; bio: string; image?: string };

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="mt-4 flex flex-col items-center text-center">
      <div className="h-32 w-32 overflow-hidden rounded-full bg-stone-300 ring-4 ring-white shadow-md dark:bg-stone-700 dark:ring-stone-800 sm:h-40 sm:w-40">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-stone-500 dark:text-stone-300">
            {name.slice(0, 1)}
          </div>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-1 text-base text-stone-600 dark:text-stone-400">{bio}</p>
    </section>
  );
}
