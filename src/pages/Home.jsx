export default function Home() {
  return (
    <section className="text-center mt-10">
      <h2 className="text-3xl font-bold mb-4">Welcome to Go VROOM</h2>
      <p className="text-gray-700 max-w-xl mx-auto">
        A campus ride-sharing app connecting students with verified drivers for safe and affordable transport around campus.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <a href="/signup" className="px-5 py-3 bg-black text-white rounded-lg hover:bg-gray-800">
          Get Started
        </a>
        <a href="/login" className="px-5 py-3 border rounded-lg hover:bg-gray-100">
          Log In
        </a>
      </div>
    </section>
  );
}
