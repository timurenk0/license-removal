import Header from "./Header";

export default function Layout({children}: { children: React.ReactNode }) {
  return (
    <main>
        <Header />

        <section className="p-4 flex flex-col gap-4">
            { children }
        </section>
    </main>
  )
}
