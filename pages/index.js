export default function Home() {
  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Welcome to CRM</h1>
      <p className="lead">
        Go to{' '}
        <a href="/login" className="btn btn-primary">
          Login
        </a>
      </p>
    </div>
  );
}
