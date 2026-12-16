export default function PageHero({ title, children }) {
  return (
    <section className="bg-anthracite py-14 md:py-20">
      <div className="wrap">
        <h1 className="text-4xl text-white md:text-6xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-lg text-white/75">{children}</p>}
      </div>
    </section>
  );
}

