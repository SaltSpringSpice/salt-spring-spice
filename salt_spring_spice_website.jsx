export default function SaltSpringSpiceWebsite() {
  const blends = [
    {
      no: 'No. 1',
      name: 'Canal Side',
      flavor: 'Garlic • Herb • Citrus Salt',
      description:
        'A bright, savory everyday blend inspired by the canal routes that helped carry Salt City goods across New York.',
      use: 'Best on chicken, vegetables, eggs, potatoes, and roasted dishes.',
    },
    {
      no: 'No. 2',
      name: 'Iron Pier',
      flavor: 'Cherry Smoke • Maple • Blackened Spice',
      description:
        'A bold grilling blend with smoke, pepper, and a subtle maple finish designed for steakhouse-style cooking.',
      use: 'Best on steak, burgers, grilled chicken, salmon, and potatoes.',
    },
    {
      no: 'No. 3',
      name: 'Spring House',
      flavor: 'Lemon Salt • Garden Herbs • Roasted Garlic',
      description:
        'A fresh, herb-forward poultry blend with brightness and depth, rooted in spring harvest flavor.',
      use: 'Best on chicken, turkey, roasted vegetables, soups, and sheet-pan meals.',
    },
    {
      no: 'No. 4',
      name: 'Black Forge',
      flavor: 'Cracked Pepper • Garlic • Flake Salt',
      description:
        'A rugged, steakhouse-style blend built for crust, char, and bold savory flavor.',
      use: 'Best on steak, burgers, mushrooms, roasted potatoes, and chops.',
    },
  ];

  const collections = [
    {
      title: 'The Heritage Collection',
      text: 'The debut collection — small-batch blends rooted in Syracuse salt history, Erie Canal grit, and the warmth of Upstate kitchens.',
    },
    {
      title: 'Future Collections',
      text: 'Planned lines inspired by Salt City landmarks, Erie Canal life, local markets, and Upstate campfire cooking.',
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <section className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-b from-stone-100 to-stone-50">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-stone-300 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-amber-100 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-stone-600">
                Salt Spring Spice
              </p>
              <h1 className="max-w-2xl text-5xl font-semibold leading-tight md:text-6xl">
                Small-batch blends rooted in Salt City history.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-stone-700">
                Crafted in East Syracuse and inspired by the city’s historic salt springs,
                canal trade, and industrial heritage. Gourmet flavor with a story behind
                every jar.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#shop"
                  className="rounded-2xl bg-stone-900 px-6 py-3 text-sm font-medium text-stone-50 shadow-sm transition hover:-translate-y-0.5"
                >
                  Shop the Heritage Collection
                </a>
                <a
                  href="#story"
                  className="rounded-2xl border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-900 transition hover:bg-stone-100"
                >
                  Read Our Story
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-stone-600">
                <span>Salt City, NY</span>
                <span>•</span>
                <span>Small Batch</span>
                <span>•</span>
                <span>Spring 2026 Launch</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {blends.slice(0, 4).map((blend) => (
                <div
                  key={blend.name}
                  className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
                    {blend.no}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{blend.name}</h3>
                  <p className="mt-3 text-sm text-stone-700">{blend.flavor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-600">Our Story</p>
            <h2 className="mt-3 text-4xl font-semibold">A spice brand born from Syracuse history.</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
              Syracuse earned the name <span className="font-medium">Salt City</span> because of the salt springs that shaped its identity and economy. Salt Spring Spice carries that story forward through premium blends inspired by local heritage, regional ingredients, and the warmth of gathering around good food.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-700">
              Every collection is designed to honor the spirit of Upstate New York — from canal routes and foundries to farm markets and backyard cookouts.
            </p>
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.25em] text-stone-500">Brand Notes</p>
            <div className="mt-6 space-y-5 text-stone-700">
              <p>Locally inspired ingredients and Salt City storytelling.</p>
              <p>Small-batch craft feel with a clean gourmet presentation.</p>
              <p>Designed for home cooks, grill lovers, gift buyers, and local food fans.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-stone-600">The Heritage Collection</p>
              <h2 className="mt-3 text-4xl font-semibold">The debut lineup.</h2>
            </div>
            <p className="max-w-2xl text-stone-700">
              Four core blends inspired by Syracuse’s industrial grit, canal trade, and culinary heritage.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {blends.map((blend) => (
              <div
                key={blend.name}
                className="flex h-full flex-col rounded-3xl border border-stone-200 bg-stone-50 p-6 shadow-sm"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-stone-500">{blend.no}</p>
                <h3 className="mt-2 text-2xl font-semibold">{blend.name}</h3>
                <p className="mt-3 text-sm font-medium text-stone-800">{blend.flavor}</p>
                <p className="mt-4 text-sm leading-7 text-stone-700">{blend.description}</p>
                <div className="mt-5 rounded-2xl bg-white p-4 text-sm text-stone-600">
                  <span className="font-medium text-stone-900">Best on:</span> {blend.use}
                </div>
                <button className="mt-6 rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-900 transition hover:bg-stone-100">
                  Coming Soon
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          {collections.map((item) => (
            <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-8 text-stone-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-stone-900 text-stone-100">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-stone-400">Stay Connected</p>
              <h2 className="mt-3 text-4xl font-semibold">Follow the first drop.</h2>
              <p className="mt-5 max-w-2xl text-stone-300 leading-8">
                Join us as we build the Heritage Collection, reveal the first jars, and launch Salt Spring Spice in Spring 2026.
              </p>
            </div>
            <div className="rounded-3xl border border-stone-700 bg-stone-800 p-6">
              <div className="grid gap-4">
                <input
                  placeholder="Your email address"
                  className="rounded-2xl border border-stone-600 bg-stone-900 px-4 py-3 text-stone-100 placeholder:text-stone-400 outline-none"
                />
                <button className="rounded-2xl bg-stone-100 px-5 py-3 text-sm font-medium text-stone-900 transition hover:-translate-y-0.5">
                  Join the Waitlist
                </button>
              </div>
              <p className="mt-4 text-sm text-stone-400">
                Salt Spring Spice • East Syracuse, New York
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
