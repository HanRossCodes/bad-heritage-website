import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import NavLogo from "@/components/NavLogo";

export default function Home() {
  return (
    <div className="w-full min-h-screen font-sans bg-black text-white">
      <div className="relative z-50 w-full flex flex-col items-center py-4">
        <NavLogo />
        <Nav />
      </div>

      {/* full-screen hero section */}
      <Hero />

      <section
        id="main-content"
        className="relative z-10 w-full min-h-screen bg-zinc-950 px-6 py-16 md:px-24 md:py-24"
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold tracking-wider mb-8 uppercase text-zinc-100">
            DUMMY CONTENT
          </h1>

          <p className="text-zinc-400 leading-relaxed text-base md:text-lg space-y-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since 1966, when designers at Letraset and James Mosley, the
            librarian at St Bride Printing Library in London, took a 1914 Cicero
            translation and scrambled it to make dummy text for Letraset's Body
            Type sheets. It has survived not only many decades, but also the
            leap into electronic typesetting, remaining essentially unchanged.
            It was popularised thanks to these sheets and more recently with
            desktop publishing software like Aldus PageMaker and Microsoft Word
            including versions of Lorem Ipsum.
          </p>

          <p className="text-zinc-400 leading-relaxed text-base md:text-lg mt-6">
            Why do we use it? It is a long established fact that a reader will
            be distracted by the readable content of a page when looking at its
            layout. The point of using Lorem Ipsum is that it has a more-or-less
            normal distribution of letters, as opposed to using 'Content here,
            content here', making it look like readable English. Many desktop
            publishing packages and web page editors now use Lorem Ipsum as
            their default model text, and a search for 'lorem ipsum' will
            uncover many web sites still in their infancy. Various versions have
            evolved over the years, sometimes by accident, sometimes on purpose
            (injected humour and the like).
          </p>

          <p className="text-zinc-400 leading-relaxed text-base md:text-lg mt-6">
            Where does it come from? Contrary to popular belief, Lorem Ipsum is
            not simply random text. It has roots in a piece of classical Latin
            literature from 45 BC, making it over 2000 years old. Richard
            McClintock, a Latin professor at Hampden-Sydney College in Virginia,
            looked up one of the more obscure Latin words, consectetur, from a
            Lorem Ipsum passage, and going through the cites of the word in
            classical literature, discovered the undoubtable source. Lorem Ipsum
            comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et
            Malorum" (The Extremes of Good and Evil) by Cicero, written in 45
            BC.
          </p>
        </div>
      </section>
    </div>
  );
}
