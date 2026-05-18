const ManagePage = ({ title, description }) => (
  <section>
    <h1 className="font-display text-4xl text-white">{title}</h1>
    <p className="mt-3 max-w-3xl text-white/70">{description}</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article className="glass-card p-4">Create</article>
      <article className="glass-card p-4">Edit</article>
      <article className="glass-card p-4">Delete</article>
    </div>
  </section>
)

export default ManagePage
